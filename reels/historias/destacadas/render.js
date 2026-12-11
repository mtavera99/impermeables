#!/usr/bin/env node
/**
 * Renderiza las historias de las destacadas (1080x1920 JPG).
 *   node reels/historias/destacadas/render.js [id]
 * Salida: reels/historias/destacadas/out/<id>.jpg (no versionado).
 */
const fs = require("fs");
const path = require("path");
const { chromium } = require("playwright-core");
const CHROME_PATH = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";

(async () => {
  const lote = JSON.parse(fs.readFileSync(path.join(__dirname, "lote.json"), "utf8"));
  const outDir = path.join(__dirname, "out");
  fs.mkdirSync(outDir, { recursive: true });
  const only = process.argv[2];
  const browser = await chromium.launch({ executablePath: CHROME_PATH, headless: true });
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  for (const h of lote.historias) {
    if (only && h.id !== only) continue;
    await page.goto("file://" + path.join(__dirname, "destacadas.html"), { waitUntil: "networkidle", timeout: 60000 });
    await page.evaluate((d) => window.render(d), h);
    await page.evaluate(() => Promise.all([...document.images].map((i) => (i.complete ? 1 : new Promise((r) => (i.onload = i.onerror = r))))));
    await page.evaluate(() => document.fonts.ready);
    await page.evaluate(() => window.fit());
    const out = path.join(outDir, `${h.id}.jpg`);
    await page.screenshot({ path: out, type: "jpeg", quality: 92 });
    console.log("✅", path.relative(process.cwd(), out));
  }
  await browser.close();
})().catch((e) => { console.error(e); process.exit(1); });
