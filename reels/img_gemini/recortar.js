// Quita el fondo plano (magenta o verde) de una imagen de Gemini → PNG transparente recortado.
// Uso: node img_gemini/recortar.js entrada.png salida.png [maxLado=1400] [umbral bajo,alto = 25,95; más bajo = recorte más duro para halos]
const { chromium } = require("playwright-core"), fs = require("fs");
const [inp, out, maxS = "1400", lim = "25,95"] = process.argv.slice(2); const [LO, HI] = lim.split(",").map(Number);
(async () => {
  const b = await chromium.launch({ executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" });
  const p = await b.newPage();
  const data = "data:image/png;base64," + fs.readFileSync(inp).toString("base64");
  const res = await p.evaluate(async ([data, maxS, LO, HI]) => {
    const im = new Image(); im.src = data; await im.decode();
    const c = document.createElement("canvas"); c.width = im.width; c.height = im.height; const x = c.getContext("2d"); x.drawImage(im, 0, 0);
    const d = x.getImageData(0, 0, c.width, c.height), a = d.data, W = c.width, H = c.height;
    // color de fondo = mediana de las esquinas
    const sm = []; for (const [cx, cy] of [[8, 8], [W - 9, 8], [8, H - 9], [W - 9, H - 9], [W >> 1, 6]]) { const i = (cy * W + cx) * 4; sm.push([a[i], a[i + 1], a[i + 2]]); }
    const bg = [0, 1, 2].map((k) => sm.map((s) => s[k]).sort((m, n) => m - n)[2]);
    const mag = bg[0] > 150 && bg[2] > 150 && bg[1] < 120; // magenta, si no verde
    let x0 = W, y0 = H, x1 = 0, y1 = 0;
    for (let i = 0; i < a.length; i += 4) {
      const r = a[i], g = a[i + 1], bl = a[i + 2];
      const dom = mag ? Math.min(r, bl) - g : g - Math.max(r, bl); // cuánto domina el color de fondo
      let al = dom > HI ? 0 : dom < LO ? 1 : 1 - (dom - LO) / (HI - LO);
      // quitar el tinte del fondo en bordes y reflejos
      if (mag) { const cap = g + Math.max(0, Math.min(r, bl) - g) * 0.25; if (dom > 0) { a[i] = Math.min(r, Math.max(cap, r - dom * 0.8)); a[i + 2] = Math.min(bl, Math.max(cap, bl - dom * 0.8)); } }
      else if (g > (r + bl) / 2 && dom > -60) a[i + 1] = Math.round((r + bl) / 2); // quita el tinte verde (halos amarillos → naranja)
      a[i + 3] = Math.round(al * 255);
      if (al > 0.5) { const px = (i / 4) % W, py = (i / 4 / W) | 0; if (px < x0) x0 = px; if (px > x1) x1 = px; if (py < y0) y0 = py; if (py > y1) y1 = py; }
    }
    x.putImageData(d, 0, 0);
    const pad = 6; x0 = Math.max(0, x0 - pad); y0 = Math.max(0, y0 - pad); x1 = Math.min(W - 1, x1 + pad); y1 = Math.min(H - 1, y1 + pad);
    const cw = x1 - x0 + 1, ch = y1 - y0 + 1, s = Math.min(1, maxS / Math.max(cw, ch));
    const o = document.createElement("canvas"); o.width = Math.round(cw * s); o.height = Math.round(ch * s);
    const ox = o.getContext("2d"); ox.imageSmoothingQuality = "high"; ox.drawImage(c, x0, y0, cw, ch, 0, 0, o.width, o.height);
    return { url: o.toDataURL("image/png"), bg, mag, w: o.width, h: o.height };
  }, [data, +maxS, LO, HI]);
  fs.writeFileSync(out, Buffer.from(res.url.split(",")[1], "base64"));
  console.log(out, res.w + "x" + res.h, res.mag ? "magenta" : "verde", res.bg.join(","));
  await b.close();
})();
