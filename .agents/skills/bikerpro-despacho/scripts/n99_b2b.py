#!/usr/bin/env python3
"""Cliente B2B de 99 Envíos (Developer API) con firma HMAC. Solo stdlib.

Lee N99_API_KEY y N99_HMAC_SECRET del entorno o del .env del repo.
Base: https://api.99envios.co/api/dev/v1 — firma: HMAC_SHA256(secret, "{ts}.{METHOD}.{path}.{body}").
"""
import hashlib
import hmac
import json
import os
import ssl
import time
import urllib.error
import urllib.parse
import urllib.request


def _load_dotenv():
    here = os.path.dirname(os.path.abspath(__file__))
    env_path = os.path.abspath(os.path.join(here, "..", "..", "..", "..", ".env"))
    if os.path.isfile(env_path):
        for line in open(env_path, encoding="utf-8"):
            line = line.strip()
            if line and not line.startswith("#") and "=" in line:
                k, v = line.split("=", 1)
                os.environ.setdefault(k.strip(), v.strip().strip('"').strip("'"))


_load_dotenv()
BASE = "https://api.99envios.co"
API_KEY = os.environ.get("N99_API_KEY", "").strip()
SECRET = os.environ.get("N99_HMAC_SECRET", "").strip()
SSL_CTX = ssl._create_unverified_context()


def call(method, path, payload=None, query=None, env="production", timeout=30):
    """Devuelve (http_status, dict_json). `path` sin query, ej. /api/dev/v1/quotes."""
    if not API_KEY or not SECRET:
        raise RuntimeError("Faltan N99_API_KEY y/o N99_HMAC_SECRET en el .env")
    # Candado de destino: ninguna cotización sale con un código DANE que no
    # pasó por verificar_destino() (ver CANDADO DE DESTINO más abajo).
    if method.upper() == "POST" and path.rstrip("/").endswith("/quotes") and isinstance(payload, dict):
        cc = str(payload.get("destination_city_code") or "")
        if cc not in _VERIFICADOS:
            raise DestinoErrado("Código %s sin verificar: arma la cotización con quote_payload() "
                                "o llama verificar_destino(code, ciudad_pedido) antes" % cc)
    body = json.dumps(payload, separators=(",", ":"), ensure_ascii=False) if payload is not None else ""
    ts = str(int(time.time()))
    msg = "{}.{}.{}.{}".format(ts, method.upper(), path, body).encode("utf-8")
    sig = hmac.new(SECRET.encode("utf-8"), msg, hashlib.sha256).hexdigest()
    url = BASE + path + (("?" + urllib.parse.urlencode(query)) if query else "")
    headers = {
        "X-API-Key": API_KEY,
        "X-Timestamp": ts,
        "X-Signature": sig,
        "X-Environment": env,
    }
    if body:
        headers["Content-Type"] = "application/json"
    req = urllib.request.Request(url, data=body.encode("utf-8") if body else None, method=method.upper(), headers=headers)
    try:
        with urllib.request.urlopen(req, context=SSL_CTX, timeout=timeout) as r:
            return r.status, json.loads(r.read().decode("utf-8"))
    except urllib.error.HTTPError as e:
        raw = e.read().decode("utf-8", errors="replace")
        try:
            return e.code, json.loads(raw)
        except ValueError:
            return e.code, {"raw": raw[:300]}


# ---------------------------------------------------------------------------
# PRODUCTO VISIBLE EN LA ETIQUETA (9-dic)
#
# Coordinadora, TCC e Interrapidísimo imprimen en la etiqueta el campo
# `observations` (en Coordinadora sale como "Observaciones Cliente"), NO
# `content` ni `items`. Los lotes del 7 y 9-dic mandaban solo
# "Pedido BikerPro. Cobrar al recibir." y en bodega no sabían qué empacar.
# Regla: el producto exacto (cantidad, referencia, talla/color) va PRIMERO en
# `observations`, para que no se pierda si la transportadora corta el texto.
# Usar siempre estas funciones al armar la cotización.
# ---------------------------------------------------------------------------
def observaciones(contenido, anticipado=False, oficina=False, largo_max=150):
    """'2 INTERCOMUNICADORES V10 2X · Pedido BikerPro. Cobrar al recibir.'"""
    prod = " ".join(str(contenido or "").split()).upper()
    if not prod:
        raise ValueError("Falta el producto: sin él la bodega no sabe qué empacar")
    cola = "Pedido BikerPro." + (" Reclama en oficina." if oficina else "")
    cola += " Pago anticipado, NO cobrar." if anticipado else " Cobrar al recibir."
    texto = prod + " · " + cola
    if len(texto) > largo_max:  # se recorta la cola, nunca el producto
        texto = (prod + " · " + ("NO COBRAR" if anticipado else "COBRAR AL RECIBIR"))[:largo_max]
    return texto


# ---------------------------------------------------------------------------
# CANDADO DE DESTINO (10-dic)
#
# Entre el 30-nov y el 3-dic salieron 15 guías Interrapidísimo a un municipio
# distinto al del cliente (Bogotá → La Primavera, Medellín → Planadas, Toledo
# N. de Santander → Toledo Antioquia, Arauca Caldas → Arauca Arauca...). El
# script de esos lotes tenía los códigos DANE pegados según la POSICIÓN del
# pedido en el listado, y al reusarlo con otra lista cayeron en otros pedidos.
#
# Regla: `quote_payload` NO arma la cotización si el código DANE no corresponde
# a la ciudad que dijo el cliente. Tiene que recibir `p["ciudad_pedido"]`: el
# texto de ciudad + dirección tal como está en el panel. Se exige:
#   1. que el código exista en DIVIPOLA;
#   2. que el nombre de ese municipio aparezca en el texto del cliente;
#   3. si el municipio tiene homónimos en otro departamento, que el texto
#      nombre el departamento del código;
#   4. que el texto no nombre OTRO departamento distinto al del código.
# Si falla, se lanza DestinoErrado y esa guía no se emite: se revisa a mano.
# Usar `codigo_municipio(mun, dep)` para sacar el código; nunca tablas fijas.
# ---------------------------------------------------------------------------
import re as _re
import unicodedata as _ud

_DIVIPOLA_PATH = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)),
                                              "..", "..", "..", "..", "bot", "src", "divipola-municipios.json"))
_DV = None
_VERIFICADOS = set()


class DestinoErrado(ValueError):
    pass


def _n(s):
    s = _ud.normalize("NFKD", str(s or "")).encode("ascii", "ignore").decode().upper()
    s = _re.sub(r"\bD\.?\s*C\.?\b", " ", s)
    return " ".join(_re.sub(r"[^A-Z0-9 ]", " ", s).split())


def _divipola():
    global _DV
    if _DV is None:
        _DV = [(c, _n(m), _n(d)) for c, m, d in json.load(open(_DIVIPOLA_PATH, encoding="utf-8"))]
    return _DV


_DEPTOS_ALIAS = {"VALLE DEL CAUCA": ["VALLE"], "NORTE DE SANTANDER": ["N SANTANDER", "NTE DE SANTANDER", "NTE SANTANDER"],
                 "ARCHIPIELAGO DE SAN ANDRES PROVIDENCIA Y SANTA CATALINA": ["SAN ANDRES ISLAS", "SAN ANDRES ISLA"],
                 "LA GUAJIRA": ["GUAJIRA"]}
# Nombres de municipio como los dice la gente.
_MUN_ALIAS = {"SANTA CRUZ DE MOMPOX": ["MOMPOS", "MOMPOX"], "VILLA DE SAN DIEGO DE UBATE": ["UBATE"],
              "BOGOTA": ["BOGOTA"], "SAN JOSE DE CUCUTA": ["CUCUTA"], "SANTIAGO DE CALI": ["CALI"],
              "CARTAGENA DE INDIAS": ["CARTAGENA"], "GUADALAJARA DE BUGA": ["BUGA"],
              "SAN ANDRES DE TUMACO": ["TUMACO"], "SANTIAGO DE TOLU": ["TOLU"],
              "SAN JOSE DE TOLUVIEJO": ["TOLUVIEJO", "TOLU VIEJO"], "SAN LUIS DE SINCE": ["SINCE"],
              "SANTA FE DE ANTIOQUIA": ["SANTAFE DE ANTIOQUIA"], "EL SANTUARIO": ["SANTUARIO"],
              "EL CARMEN DE VIBORAL": ["CARMEN DE VIBORAL"], "EL CARMEN DE BOLIVAR": ["CARMEN DE BOLIVAR"]}
# Palabras de dirección: "Calle Bolívar", "Ciudad Bolívar", "Barrio Caldas" no son el departamento.
_PREFIJOS_DIRECCION = ("CALLE", "CL", "CARRERA", "CRA", "KR", "CR", "AV", "AVENIDA", "DIAGONAL", "DG",
                       "TRANSVERSAL", "TV", "BARRIO", "B", "CIUDAD", "URB", "URBANIZACION", "CONJUNTO", "VEREDA",
                       "PARQUE", "PLAZA", "SECTOR", "LOCALIDAD", "SIMON", "COLEGIO", "HOSPITAL")


def _nombres_depto(d):
    return [d] + _DEPTOS_ALIAS.get(d, [])


def _nombres_mun(m):
    return [m] + _MUN_ALIAS.get(m, [])


def _buscar(texto, frase):
    return _re.search(r"(^| )" + _re.escape(frase) + r"( |$)", texto)


def _contiene(texto, frase):
    return _buscar(texto, frase) is not None


def _quitar(texto, frase):
    """Borra la primera aparición de `frase` (palabra completa)."""
    m = _buscar(texto, frase)
    return (texto[:m.start()] + " " + texto[m.end():]).strip() if m else texto


def _deptos_nombrados(texto):
    """Departamentos que el texto nombra, sin contar los que van tras una palabra
    de dirección. Busca primero los nombres largos ("VALLE DEL CAUCA" antes que
    "CAUCA", "NORTE DE SANTANDER" antes que "SANTANDER")."""
    nombres = sorted({(x, d) for _, _, d in _divipola() for x in _nombres_depto(d)}, key=lambda t: -len(t[0]))
    hallados, t = set(), " " + texto + " "
    for x, d in nombres:
        while True:
            m = _re.search(r"(?<= )" + _re.escape(x) + r"(?= )", t)
            if not m:
                break
            antes = t[:m.start()].split()
            if not (antes and antes[-1] in _PREFIJOS_DIRECCION):
                hallados.add(d)
            t = t[:m.start()] + " " * (m.end() - m.start()) + t[m.end():]
    return hallados


def codigo_municipio(municipio, departamento):
    """Código DANE (8 dígitos, como lo pide 99) de un municipio + departamento.
    Lanza DestinoErrado si no hay exactamente uno."""
    m, d = _n(municipio), _n(departamento)
    hits = [c for c, mm, dd in _divipola()
            if m in _nombres_mun(mm) and (d == dd or d in _nombres_depto(dd) or (len(d) > 3 and d in dd))]
    if len(hits) != 1:
        raise DestinoErrado("Municipio no resuelto en DIVIPOLA: %s, %s -> %s" % (municipio, departamento, hits))
    return hits[0] + "000"


def verificar_destino(city_code, ciudad_pedido, depto_confirmado=None):
    """Comprueba que el código DANE corresponde a lo que escribió el cliente
    (`ciudad_pedido` = ciudad + dirección del panel). Lanza DestinoErrado si no.

    `depto_confirmado`: SOLO cuando el municipio tiene homónimos (Armenia,
    Rionegro, Mosquera, San Martín, Toledo...) y el departamento se confirmó
    leyendo el chat del cliente. Nunca adivinarlo por "la ciudad más grande":
    así salieron Toledo y Arauca."""
    if not str(ciudad_pedido or "").strip():
        raise DestinoErrado("Falta p['ciudad_pedido'] (ciudad + dirección del panel): sin eso no se emite")
    code5 = str(city_code)[:5]
    fila = [r for r in _divipola() if r[0] == code5]
    if not fila:
        raise DestinoErrado("Código DANE %s no existe en DIVIPOLA" % city_code)
    _, mun, dep = fila[0]
    texto = _n(ciudad_pedido)
    dicho = next((x for x in _nombres_mun(mun) if _contiene(texto, x)), None)
    if not dicho:
        raise DestinoErrado("El código %s es %s (%s) y el cliente dijo: %r" % (city_code, mun, dep, ciudad_pedido))
    # "Puerto Boyacá" no es Boyacá, "San Andrés de Sotavento" no es San Andrés:
    # si el texto trae un municipio de nombre más largo que contiene el dicho, es ese.
    # Salvo que el departamento dicho sea el del código y no el del nombre largo
    # ("El Peñol, Antioquia" es Peñol, Antioquia, no El Peñol, Nariño).
    nombrados = _deptos_nombrados(texto)
    if depto_confirmado:
        nombrados = nombrados | {d for _, _, d in _divipola() if _n(depto_confirmado) in _nombres_depto(d)}
    for _, mm, dd in _divipola():
        if dep in nombrados and dd not in nombrados:
            continue
        for x in _nombres_mun(mm):
            if x != dicho and len(x) > len(dicho) and _contiene(x, dicho) and _contiene(texto, x):
                raise DestinoErrado("El cliente dijo %s (%s), no %s (%s): %r" % (mm, dd, mun, dep, ciudad_pedido))
    # El nombre del municipio no cuenta como departamento ("Arauca, Caldas").
    sin_mun = texto
    for x in _nombres_mun(mun):
        while _contiene(sin_mun, x):
            sin_mun = _quitar(sin_mun, x)
    # Municipio que se llama como un departamento (Boyacá, Risaralda, Sucre...):
    # en "Samacá, Boyacá" lo dicho es el departamento, no el municipio Boyacá.
    if any(dicho in _nombres_depto(dd) for _, _, dd in _divipola()):
        resto = _quitar(texto, dicho)
        if not _contiene(resto, dicho):
            otro = next((mm for _, mm, dd in _divipola() if mm != mun and dicho in _nombres_depto(dd)
                         and len(mm) > 3 and _contiene(resto, mm)), None)
            if otro:
                raise DestinoErrado("El cliente dijo %s, %s: %s es el departamento, no el municipio (%r)"
                                    % (otro, dicho, dicho, ciudad_pedido))
    deptos = _deptos_nombrados(sin_mun)
    if dep == "BOGOTA" and deptos == {"CUNDINAMARCA"}:
        deptos = set()  # "Bogotá, Cundinamarca" es normal
    if depto_confirmado:
        dc = _n(depto_confirmado)
        if not (dc == dep or dc in _nombres_depto(dep)):
            raise DestinoErrado("Departamento confirmado %s pero el código %s es de %s" % (dc, city_code, dep))
        deptos = deptos | {dep}
    if deptos and dep not in deptos:
        raise DestinoErrado("El cliente nombra %s pero el código %s es %s (%s): %r"
                            % (", ".join(sorted(deptos)), city_code, mun, dep, ciudad_pedido))
    homonimos = {dd for _, mm, dd in _divipola() if dd != dep and dicho in _nombres_mun(mm)}
    if homonimos and dep not in deptos:
        raise DestinoErrado("%s existe también en %s: confirmar departamento (el cliente dijo %r)"
                            % (dicho, ", ".join(sorted(homonimos)), ciudad_pedido))
    _VERIFICADOS.add(str(city_code))
    return True


def quote_payload(p, carrier, ins, branch_id):
    """Payload de POST /api/dev/v1/quotes. `p` trae: city_code, ciudad_pedido
    (ciudad + dirección del panel, OBLIGATORIO), depto_confirmado (solo para
    homónimos confirmados en el chat), w, dims, total, anticipado,
    es_oficina, nombre, tel, direccion, content (producto exacto)."""
    verificar_destino(p["city_code"], p.get("ciudad_pedido"), p.get("depto_confirmado"))
    pay = {
        "carrier_code": carrier,
        "destination_city_code": p["city_code"],
        "dimensions": {"weight_kg": p["w"], "length_cm": p["dims"][0], "width_cm": p["dims"][1], "height_cm": p["dims"][2]},
        "declared_value": p["total"],
        "applies_cod": not p["anticipado"],
        "insurance_type": ins,
        "delivery_type": "OFICINA" if p["es_oficina"] else "DOMICILIO",
        "branch_id": branch_id,
        "recipient": {"name": p["nombre"], "phone": p["tel"], "address": p["direccion"][:200], "city_code": p["city_code"]},
        "items": [{"name": p["content"][:100], "quantity": 1, "unit_price": p["total"]}],
        "content": p["content"],
        "observations": observaciones(p["content"], p["anticipado"], p["es_oficina"]),
    }
    if not p["anticipado"]:
        pay["cod_amount"] = p["total"]
    return pay


# Casos reales que el candado debe frenar (0) o dejar pasar (1).
# Correr: python3 n99_b2b.py --probar-destino
_CASOS_DESTINO = [
    ("TOLEDO", "ANTIOQUIA", "Toledo, Norte de Santander Calle 3", 0),
    ("TOLEDO", "NORTE DE SANTANDER", "Toledo, Norte de Santander Calle 3", 1),
    ("LA PRIMAVERA", "VICHADA", "Bogotá, Cra 10 # 20-30", 0),
    ("PLANADAS", "TOLIMA", "Medellín, Antioquia", 0),
    ("SAN BENITO ABAD", "SUCRE", "Cali, Valle", 0),
    ("ARAUCA", "ARAUCA", "Arauca, Caldas vereda x", 0),
    ("ARAUCA", "ARAUCA", "Arauca, Arauca Calle 20", 1),
    ("SAN MARTIN", "META", "San Martín · Calle 5", 0),
    ("SAN MARTIN", "META", "San Martín, Meta · Calle 5", 1),
    ("BOYACA", "BOYACA", "Samacá, Boyacá", 0),
    ("BOGOTA", "BOGOTA", "Bogotá · Ciudad Bolívar, Calle Sucre 4", 1),
    ("SOACHA", "CUNDINAMARCA", "Soacha, Cundinamarca", 1),
    ("CALI", "VALLE DEL CAUCA", "Cali · Barrio Caldas", 1),
    ("MOMPOS", "BOLIVAR", "Mompós · Calle real", 1),
    ("SANTANDER DE QUILICHAO", "CAUCA", "Santander de Quilichao · Santander de Quilichao centro", 1),
    ("TOPAGA", "BOYACA", "Topagá · Calle 4 #5-04", 1),
    ("PENOL", "ANTIOQUIA", "El Peñol, Antioquia · Oficina Interrapidísimo", 1),
    ("EL PENOL", "NARINO", "El Peñol, Antioquia · Oficina Interrapidísimo", 0),
    ("BOYACA", "BOYACA", "Puerto Boyacá, Boyacá · Oficina", 0),
    ("PUERTO BOYACA", "BOYACA", "Puerto Boyacá, Boyacá · Oficina", 1),
]


if __name__ == "__main__":
    import sys
    if "--probar-destino" in sys.argv:
        fallas = 0
        for mun, dep, texto, esperado in _CASOS_DESTINO:
            try:
                verificar_destino(codigo_municipio(mun, dep), texto)
                r = 1
            except DestinoErrado:
                r = 0
            fallas += r != esperado
            print(("OK  " if r == esperado else "MAL ") + "%s/%s <- %r" % (mun, dep, texto))
        print("fallas: %d" % fallas)
        sys.exit(1 if fallas else 0)
