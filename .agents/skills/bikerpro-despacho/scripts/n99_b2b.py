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


def quote_payload(p, carrier, ins, branch_id):
    """Payload de POST /api/dev/v1/quotes. `p` trae: city_code, w, dims, total,
    anticipado, es_oficina, nombre, tel, direccion, content (producto exacto)."""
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
