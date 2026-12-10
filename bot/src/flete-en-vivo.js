// ============================================================================
// 🚚 FLETE EN VIVO CON LA API B2B DE 99 ENVÍOS (10-dic)
//
// LO QUE PASABA. Para destinos de difícil acceso sin tarifa medida (Inírida,
// Tumaco, Leticia, Guapi…) y para intercomunicadores/radios en cualquier zona
// difícil, el bot contestaba "Dejame confirmarte bien el valor del envío" y
// pausaba el chat. Nadie volvía a escribir: venta perdida.
//
// 🔑 AHORA se cotiza en vivo contra 99 Envíos (POST /api/dev/v1/quotes, solo
// cotiza, no crea guía) con el municipio exacto (código DIVIPOLA), y se cobra el
// precio normal de banda E MÁS lo que ese destino le cuesta de más a 99 frente a
// un pueblo de banda E. Así se conserva el margen de la banda E y nunca se cobra
// menos de lo que se cobraría en un pueblo normal.
//
// Si algo falla (sin llaves, timeout, municipio que no se ubica, homónimo sin
// departamento), devuelve null y el bot sigue escalando como antes.
// ============================================================================
const https = require("https");
const { firmar99, credenciales99 } = require("./radar-99envios");
const MUNICIPIOS = require("./divipola-municipios.json"); // [codigo, NOMBRE, DEPTO]

const N99_HOST = "api.99envios.co";
const QUOTES_PATH = "/api/dev/v1/quotes";
// Sucursal de despacho (bodega Bogotá) que usan las guías reales.
const BRANCH_ID = "473cacae-6056-4498-8c0b-191d91aac3c1";
const TRANSPORTADORAS = ["interrapidisimo", "servientrega", "coordinadora"];
// Lo que 99 cobra (flete + recaudo + sobreflete + seguro BASIC) por el mismo
// paquete a un pueblo de banda E, con la transportadora más barata. Medido el
// 10-dic contra Abejorral: Interrapidísimo $32.956. Es la base sobre la que se
// mide el recargo del destino difícil.
const REFERENCIA_BANDA_E_99 = 32956;
const CACHE_MS = 12 * 60 * 60 * 1000;
const cache = new Map();

function normalizar(s) {
  return String(s == null ? "" : s)
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toUpperCase()
    .replace(/[^A-Z0-9 ]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function contienePalabras(n, nombre) {
  return (` ${n} `).includes(` ${nombre} `);
}

/**
 * Código DIVIPOLA del municipio nombrado en `ciudad`. Gana el nombre más largo
 * contenido en la cadena. Si hay homónimos (varios departamentos) y la cadena no
 * nombra el departamento, null: no se adivina.
 */
// Nombres de uso común que no son el nombre oficial DIVIPOLA.
const ALIAS = {
  TUMACO: ["52835", "SAN ANDRES DE TUMACO", "NARINO"],
  "BOCAS DE SATINGA": ["52490", "OLAYA HERRERA", "NARINO"],
  ISCUANDE: ["52696", "SANTA BARBARA", "NARINO"],
};

function codigoDane(ciudad) {
  const n = normalizar(ciudad);
  if (!n) return null;
  for (const [alias, [codigo, nombre, depto]] of Object.entries(ALIAS)) {
    if (contienePalabras(n, alias)) return { codigo, nombre, depto };
  }
  let largo = 0;
  let hallados = [];
  for (const [codigo, nombre, depto] of MUNICIPIOS) {
    if (!contienePalabras(n, nombre)) continue;
    if (nombre.length > largo) {
      largo = nombre.length;
      hallados = [{ codigo, nombre, depto }];
    } else if (nombre.length === largo) {
      hallados.push({ codigo, nombre, depto });
    }
  }
  if (!hallados.length) return null;
  if (hallados.length === 1) return hallados[0];
  const conDepto = hallados.filter((h) => n.includes(normalizar(h.depto)));
  return conDepto.length === 1 ? conDepto[0] : null;
}

function postQuote(payload, timeoutMs) {
  const { apiKey, secret, configurado } = credenciales99();
  if (!configurado) return Promise.reject(new Error("sin llaves N99"));
  const body = JSON.stringify(payload);
  const { timestamp, signature } = firmar99({ method: "POST", apiPath: QUOTES_PATH, body, secret });
  return new Promise((resolve, reject) => {
    const req = https.request(
      {
        hostname: N99_HOST,
        port: 443,
        path: QUOTES_PATH,
        method: "POST",
        timeout: timeoutMs,
        headers: {
          "X-API-Key": apiKey,
          "X-Timestamp": timestamp,
          "X-Signature": signature,
          "X-Environment": "production",
          "Content-Type": "application/json",
          Accept: "application/json",
          "Content-Length": Buffer.byteLength(body),
        },
      },
      (res) => {
        let raw = "";
        res.on("data", (c) => (raw += c));
        res.on("end", () => {
          try {
            const j = JSON.parse(raw);
            if (res.statusCode >= 200 && res.statusCode < 300 && j && j.data) resolve(j.data);
            else reject(new Error(`99 respondió ${res.statusCode}: ${raw.slice(0, 160)}`));
          } catch (e) {
            reject(new Error(`respuesta ilegible de 99 (${res.statusCode})`));
          }
        });
      }
    );
    req.on("timeout", () => req.destroy(new Error("timeout cotizando en 99")));
    req.on("error", reject);
    req.write(body);
    req.end();
  });
}

function payloadDe(carrier, codigo, { valor, pesoKg, contenido }) {
  return {
    carrier_code: carrier,
    destination_city_code: codigo,
    dimensions: { weight_kg: pesoKg, length_cm: 25, width_cm: 20, height_cm: 12 },
    declared_value: valor,
    applies_cod: true,
    cod_amount: valor,
    insurance_type: "BASIC",
    delivery_type: "OFICINA",
    branch_id: BRANCH_ID,
    recipient: { name: "Cotizacion", phone: "3000000000", address: "Oficina", city_code: codigo },
    items: [{ name: contenido.slice(0, 100), quantity: 1, unit_price: valor }],
    content: contenido,
    observations: `${contenido} · Cotización BikerPro.`,
  };
}

/**
 * Lo que 99 cobra hoy por llevar el paquete a `ciudad`, con la transportadora más
 * barata que lo acepte.
 * @returns {Promise<{codigo, municipio, depto, transportadora, costo99, recargo, dias}|null>}
 */
async function cotizar99(ciudad, { valor = 155000, pesoKg = 1, contenido = "PEDIDO BIKERPRO", timeoutMs = 9000 } = {}) {
  const muni = codigoDane(ciudad);
  if (!muni) return null;
  const clave = `${muni.codigo}|${pesoKg}`;
  const enCache = cache.get(clave);
  if (enCache && Date.now() - enCache.t < CACHE_MS) return enCache.v;

  const resultados = await Promise.allSettled(
    TRANSPORTADORAS.map((c) => postQuote(payloadDe(c, muni.codigo, { valor, pesoKg, contenido }), timeoutMs))
  );
  let mejor = null;
  for (const r of resultados) {
    if (r.status !== "fulfilled") continue;
    const total = Number(r.value && r.value.total_value);
    if (!Number.isFinite(total) || total <= 0) continue;
    if (!mejor || total < mejor.costo99) {
      mejor = {
        transportadora: r.value.carrier || r.value.carrier_code,
        costo99: Math.round(total),
        dias: Number(r.value.estimated_days) || null,
      };
    }
  }
  if (!mejor) return null;
  const v = {
    codigo: muni.codigo,
    municipio: muni.nombre,
    depto: muni.depto,
    ...mejor,
    recargo: Math.max(0, mejor.costo99 - REFERENCIA_BANDA_E_99),
  };
  cache.set(clave, { t: Date.now(), v });
  return v;
}

module.exports = { cotizar99, codigoDane, REFERENCIA_BANDA_E_99 };
