// ============================================================================
// 🚫 NÚMEROS DE GUÍA INVENTADOS (9-dic)
//
// Caso Estefani: el cliente reclamaba un pedido que nunca quedó registrado. El
// modelo primero le mandó "tu guía: **[Número de Guía]**" (el hueco de una
// plantilla) y, cuando el cliente insistió, le inventó la guía "9876543210".
//
// Una guía falsa es peor que no tener guía: el cliente la busca en la
// transportadora, no aparece, y concluye que lo estafaron.
//
// 🔑 Regla: un número de guía solo puede salir si es la guía REAL de un pedido de
// ese cliente. Cualquier otro número pegado a la palabra "guía", o un hueco tipo
// "[Número de Guía]", se quita y se cambia por una frase que no promete nada.
// ============================================================================

const FRASE_SEGURA =
  "Todavía no tengo un número de guía para compartirte; en cuanto la transportadora la genere te la paso por acá 📦";

// "guía" seguida (en la misma frase) de un número de 6 a 16 dígitos, con o sin
// asteriscos, "#", "No.", ":" o espacios en medio.
const NUMERO_CERCA_DE_GUIA = /gu[ií]a[^.\n!?]{0,40}?(\d[\d\s-]{4,20}\d)/gi;
// Huecos de plantilla: "[Número de Guía]", "[número de guía]", "{guia}", "<guía>".
const HUECO = /[[{<][^\]}>\n]{0,30}gu[ií]a[^\]}>\n]{0,30}[\]}>]/gi;

function soloDigitos(s) {
  return String(s || "").replace(/\D/g, "");
}

/**
 * Parte el texto en frases conservando los saltos de línea, para poder quitar
 * solo la frase que tiene la guía falsa y dejar el resto del mensaje.
 */
function frases(texto) {
  return String(texto).match(/[^.!?\n]*(?:[.!?]+|\n|$)/g).filter((f) => f !== "");
}

/**
 * Revisa una respuesta y quita las guías que no son de este cliente.
 *
 * @param {string} texto respuesta del modelo
 * @param {string[]} guiasReales guías de los pedidos de este cliente
 * @returns {{ texto: string, cambios: string[] }}
 */
function corregir(texto, guiasReales = []) {
  const reales = new Set((guiasReales || []).map(soloDigitos).filter(Boolean));
  const original = String(texto || "");
  const cambios = [];

  const partes = frases(original).map((f) => {
    let mala = false;
    if (HUECO.test(f)) mala = true;
    HUECO.lastIndex = 0;
    for (const m of f.matchAll(NUMERO_CERCA_DE_GUIA)) {
      const num = soloDigitos(m[1]);
      if (num.length >= 6 && !reales.has(num)) mala = true;
    }
    if (mala) {
      cambios.push(f.trim());
      return f.endsWith("\n") ? "\n" : "";
    }
    return f;
  });

  if (!cambios.length) return { texto: original, cambios };

  let nuevo = partes.join("").replace(/[ \t]+\n/g, "\n").replace(/\n{3,}/g, "\n\n").trim();
  if (!/no tengo (un )?n[uú]mero de gu[ií]a|cuando la transportadora la genere/i.test(nuevo)) {
    nuevo = nuevo ? `${nuevo}\n\n${FRASE_SEGURA}` : FRASE_SEGURA;
  }
  return { texto: nuevo, cambios };
}

module.exports = { corregir, FRASE_SEGURA };
