#!/usr/bin/env node
/**
 * Renderizador de Reels 100% ANIMADOS en HTML5 Canvas/SVG + Google Chrome + FFmpeg
 * ===============================================================================
 * Usa `playwright-core` conectado a Google Chrome local para renderizar cada
 * frame de `escena_q58.html` en vivo a 24 fps y lo pipea directo a FFmpeg con
 * la voz neuronal + timestamps palabra por palabra.
 */
const fs = require("fs");
const path = require("path");
const { spawn, execFileSync } = require("child_process");
const { chromium } = require("playwright-core");

const BASE = __dirname;
const RENDER_DIR = path.join(BASE, "renders");
const CHROME_PATH = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const FPS = 30;
const SFX_DIR = path.join(BASE, "sfx");

const SPECS = {
  q58: {
    html: "escena_q58.html",
    slug: "reel05_viento_casco_q58_FULL",
    portada_top: "A 80 km/h el viento",
    portada_bot: "TE DEJA SORDO",
    previews: [["01_moto", 0.04], ["02_cenital", 0.58], ["03_q58", 0.85]],
    texto:
      "¿Por qué a más de 80 kilómetros por hora el ruido del viento en el casco " +
      "no te deja oír ni a tu parrillero? " +
      "Cuando pasas de 80 por hora, el aire choca contra el casco y genera turbulencias " +
      "de hasta 95 decibeles, más duro que una licuadora pegada al oído. " +
      "Por eso tienes que voltear la cabeza y gritar para hablar, " +
      "quitando la vista de la vía por dos segundos peligrosísimos. " +
      "La solución no es gritar más fuerte: es usar un intercomunicador con reducción de ruido " +
      "que filtra el viento y te pasa la voz y el GPS directo al oído. " +
      "Con el Q58 Max hablas casco a casco hasta un kilómetro, con luz LED " +
      "y pago contra entrega en toda Colombia. " +
      "Comenta Q58 o escríbenos al link del perfil.",
  },
  impermeable: {
    html: "escena_impermeable.html",
    slug: "reel07_costuras_impermeable_ELEVEN",
    portada_top: "Un impermeable barato",
    portada_bot: "SE FILTRA EN 15 MIN",
    previews: [["01_lluvia", 0.12], ["02_micro", 0.38], ["03_termo", 0.64], ["04_producto", 0.88]],
    texto:
      "¿Por qué un impermeable nuevo termina mojándote todo el pecho y la entrepierna " +
      "a los quince minutos de aguacero? " +
      "El secreto no está en qué tan grueso se ve el plástico, sino en las costuras. " +
      "Cuando un impermeable es cosido con aguja e hilo normal, " +
      "cada puntada deja miles de huequitos invisibles. " +
      "Con la presión del viento a sesenta por hora, el agua entra por esos huecos directo a tu ropa. " +
      "Para no mojarte de verdad necesitas PVC siliconado calibre ocho con costura termosellada, " +
      "donde las uniones van fundidas sin un solo hueco. " +
      "En BikerPro te llega el conjunto completo de cuatro piezas con zapatones y bolsa " +
      "por cincuenta y nueve mil novecientos más envío, pago contra entrega. " +
      "Comenta LLUVIA y te cotizamos a tu ciudad.",
  },
  // ── Estilo PRO (referencia @moto_aprende + @soy_motologia): escenas por frase + dato gigante ──
  // ════════ LOTE 1 estilo nuevo (dic-2026): portada, transiciones variadas, SFX ════════
  no_te_vi: {
    html: "escena_pro.html",
    slug: "reel21_no_te_vi_cruce_PRO2",
    tempo: 1.1,
    previews: "auto",
    cover: { top: "EL CHOQUE MÁS COMÚN", bottom: "\"NO TE VI\"", color: "#ffd23f", y: 900, scene: 1, at: 0.5 },
    texto:
      "El choque más común entre un carro y una moto no es por velocidad. " +
      "Es este: un carro gira a la izquierda justo frente a ti, y el conductor jura que no te vio. " +
      "Y muchas veces es verdad: la moto es angosta, y si vienes detrás de un bus, desapareces. " +
      "Tres cosas te salvan. Primera: luces encendidas siempre, también de día. " +
      "Segunda: al llegar al cruce, no te escondas detrás de carros grandes. " +
      "Y tercera: no mires al conductor, mira sus llantas delanteras. Si empiezan a girar, frena. " +
      "Mándaselo al parcero que dice que a él siempre lo ven.",
    merge: [[["tres", "cosas"], "3 cosas"]],
    scenes: [
      { type: "intersection", noSub: true },
      { type: "intersection", cue: "gira", turn: true, hit: true, tr: "whip", sfx: [["skid", 0.7, 0.7], ["impact", 1.5, 0.9]], hud: { text: "¡GIRA!", color: "#ff4d4d", size: 110, y: 1700 } },
      { type: "mirror", cue: "jura", face: false, tr: "glitch", sfx: [["buzz", 0.2, 0.6]], hud: { text: "\"NO TE VI\"", color: "#ff4d4d", size: 110, y: 1660 } },
      { type: "intersection", cue: "angosta,", hide: true, tr: "zoom", hud: { text: "DESAPARECES", color: "#ff4d4d", size: 100, y: 1700 } },
      { type: "pov", cue: "3 cosas", pal: "sunset", phone: false, car: true, tr: "slide", sfx: [["riser", 0, 0.6]], hud: { text: "3 COSAS TE SALVAN", color: "#ffd23f", size: 84, y: 640 } },
      { type: "mirror", cue: "Primera:", face: true, tr: "iris", sfx: [["ding", 0.3, 0.6]], hud: { text: "1 · LUCES SIEMPRE", color: "#3ee07a", size: 84, y: 1660 } },
      { type: "besideTruck", cue: "Segunda:", tr: "whip", sfx: [["ding", 0.3, 0.6]], hud: { text: "2 · NO TE ESCONDAS", color: "#3ee07a", size: 80, y: 640 } },
      { type: "intersection", cue: "tercera:", wheels: true, tr: "zoom", focus: [480, 1050], sfx: [["ding", 0.3, 0.6]], hud: { text: "3 · MIRA SUS LLANTAS", color: "#3ee07a", size: 76, y: 1700 } },
      { type: "intersection", cue: "frena.", turn: true, stop: true, tr: "flash", sfx: [["skid", 0.1, 0.5], ["ding", 0.6, 0.7]], hud: { text: "FRENA", color: "#3ee07a", size: 120, y: 1700 } },
      { type: "cta", cue: "Mándaselo", base: "intersection", baseSc: { beam: true }, tr: "zoom" },
    ],
  },
  presion_llanta: {
    html: "escena_pro.html",
    slug: "reel22_presion_llanta_PRO2",
    tempo: 1.1,
    previews: "auto",
    cover: { top: "EL NÚMERO DE TU LLANTA", bottom: "ESTÁ MAL", color: "#ff8a3d", y: 1180, size1: 92, scene: 1, at: 0.8 },
    texto:
      "¿Le pones a tu llanta la presión que dice en el costado? Error. " +
      "Ese número es la presión máxima que aguanta, no la que debes usar. " +
      "La correcta está en el manual o en el sticker de tu moto, y casi siempre es menor. " +
      "Pero ojo, ir bajito es peor: la llanta se aplasta, se calienta, gasta más gasolina y en las curvas se siente como gelatina. " +
      "Mídela en frío, cada quince días, con un medidor, no a ojo. " +
      "Mándaselo al parcero que mide la llanta pateándola.",
    merge: [[["quince", "días"], "15 días"]],
    scenes: [
      { type: "sidewall", noSub: true },
      { type: "sidewall", cue: "Error.", wrong: true, shake: true, tr: "glitch", sfx: [["buzz", 0.05, 0.7]], hud: { text: "ERROR", color: "#ff4d4d", size: 130, y: 1700 } },
      { type: "gauge", cue: "máxima", from: 0, to: 42, tr: "whip", sfx: [["riser", 0, 0.5]], hud: { text: "SOLO EL MÁXIMO", color: "#ff4d4d", size: 90, y: 1700 } },
      { type: "sidewall", cue: "manual", manual: true, tr: "slide", sfx: [["ding", 0.35, 0.7]], hud: { text: "ESTA ES LA TUYA", color: "#3ee07a", size: 90, y: 1720 } },
      { type: "tireSquish", cue: "bajito", low: true, tr: "zoom", sfx: [["pop", 0.3, 0.6]], hud: { text: "BAJITO ES PEOR", color: "#ff4d4d", size: 96, y: 640 } },
      { type: "tireSquish", cue: "calienta,", low: true, heat: true, tr: "flash", hud: { text: "SE CALIENTA", color: "#ff8a3d", size: 100, y: 640 } },
      { type: "tireSquish", cue: "gasolina", low: true, heat: true, tr: "iris", sfx: [["cash", 0.2, 0.6]], hud: { text: "+ GASOLINA", color: "#ffd23f", size: 110, y: 640 } },
      { type: "leanRear", cue: "gelatina.", wobble: true, pal: "sunset", tr: "glitch", hud: { text: "GELATINA", color: "#ff4d4d", size: 110, y: 640 } },
      { type: "gauge", cue: "frío,", from: 42, to: 29, tr: "whip", sfx: [["ding", 0.6, 0.7]], hud: { text: "EN FRÍO", color: "#3ee07a", size: 110, y: 1700 } },
      { type: "tireSquish", cue: "15 días,", tr: "slide", hud: { text: "CADA 15 DÍAS", color: "#3ee07a", size: 100, y: 640 } },
      { type: "gauge", cue: "medidor,", from: 0, to: 29, tr: "zoom", sfx: [["tick", 0.2, 0.6], ["tick", 0.4, 0.6]], hud: { text: "NO A OJO", color: "#ffd23f", size: 110, y: 1700 } },
      { type: "cta", cue: "Mándaselo", base: "tireSquish", tr: "iris" },
    ],
  },
  frenar_curva: {
    html: "escena_pro.html",
    slug: "reel23_frenar_en_curva_PRO2",
    tempo: 1.1,
    previews: "auto",
    cover: { top: "SI FRENAS EN LA CURVA", bottom: "TE SACA", color: "#ff4d4d", y: 1300, size1: 96, scene: 2, at: 0.85 },
    texto:
      "Si frenas fuerte en plena curva, la moto hace algo que nadie te explica: se endereza sola. " +
      "Y al enderezarse, abre la trayectoria, directo al carril contrario. " +
      "Por eso la regla es: frena antes de la curva, en la recta, con la moto derecha. " +
      "Ya inclinado, mira hacia la salida, no al obstáculo, porque la moto se va a donde miras. " +
      "Y acelera suave para mantenerla estable. " +
      "Mándaselo al parcero que entra pasado a todas las curvas.",
    merge: [],
    scenes: [
      { type: "leanRear", noSub: true },
      { type: "leanRear", cue: "endereza", brake: true, shake: true, tr: "whip", sfx: [["skid", 0.2, 0.7]], hud: { text: "SE ENDEREZA", color: "#ff4d4d", size: 100, y: 640 } },
      { type: "curveTop", cue: "abre", mode: "brake", tr: "zoom", sfx: [["impact", 1.6, 0.7]], hud: { text: "CARRIL CONTRARIO", color: "#ff4d4d", size: 84, y: 1720 } },
      { type: "curveTop", cue: "regla", mode: "good", tr: "slide", sfx: [["ding", 0.4, 0.7]], hud: { text: "FRENA EN LA RECTA", color: "#3ee07a", size: 84, y: 1720 } },
      { type: "leanRear", cue: "inclinado,", look: true, tr: "iris", hud: { text: "MIRA LA SALIDA", color: "#ffd23f", size: 96, y: 640 } },
      { type: "curveTop", cue: "porque", mode: "good", look: true, tr: "glitch", hud: { text: "VA A DONDE MIRAS", color: "#ffd23f", size: 86, y: 1720 } },
      { type: "leanRear", cue: "acelera", smooth: true, pal: "sunset", tr: "whip", sfx: [["ding", 0.4, 0.6]], hud: { text: "ACELERA SUAVE", color: "#3ee07a", size: 96, y: 640 } },
      { type: "cta", cue: "Mándaselo", base: "curveTop", baseSc: { mode: "good" }, tr: "zoom" },
    ],
  },
  // ════════ BANCO semana 10–13 dic (estilo v2) ════════
  contramanubrio: {
    html: "escena_pro.html", slug: "reel24_contramanubrio_PRO2", tempo: 1.1, previews: "auto",
    cover: { top: "PARA GIRAR A LA DERECHA", bottom: "EMPUJA LA DERECHA", color: "#ffd23f", y: 760, scene: 2, at: 0.45 },
    texto:
      "Para girar a la derecha en moto, tienes que empujar el manubrio hacia la derecha. Sí, al revés de lo que piensas. " +
      "Empujas hacia adelante el lado derecho, la llanta gira un instante al lado contrario, la moto se inclina, y cruza a la derecha. " +
      "Se llama contramanubrio, y a más de treinta kilómetros por hora lo haces sin darte cuenta. " +
      "Si un carro se te atraviesa, este empujoncito es lo que te hace esquivar rápido. " +
      "Practícalo suave: empuja derecha, vas a la derecha. Empuja izquierda, vas a la izquierda. " +
      "Mándaselo al parcero que gira con todo el cuerpo.",
    merge: [[["treinta", "kilómetros", "por", "hora"], "30 km/h"]],
    scenes: [
      { type: "barsTop", noSub: true },
      { type: "character", expr: "shock", bg: "orange", prop: "?", cue: "revés", tr: "glitch", sfx: [["buzz", 0.05, 0.5]], hud: { text: "¡AL REVÉS!", color: "#ff8a3d", size: 110, y: 640 } },
      { type: "barsTop", cue: "Empujas", push: "right", tr: "whip", sfx: [["pop", 0.3, 0.6]], hud: { text: "EMPUJA LA DERECHA", color: "#3ee07a", size: 76, y: 1790 } },
      { type: "barsTop", cue: "contrario,", push: "right", focus: [540, 870], tr: "zoom", hud: { text: "GIRA AL CONTRARIO", color: "#ff8a3d", size: 76, y: 1790 } },
      { type: "street3d", lean: 0.35, pal: "day", motoX: -120, yaw: -0.9, cue: "inclina,", tr: "whip", hud: { text: "SE INCLINA", color: "#ffd23f", size: 110, y: 640 } },
      { type: "curveTop", cue: "contramanubrio,", mode: "good", tr: "slide", sfx: [["ding", 0.4, 0.7]], hud: { text: "CONTRAMANUBRIO", color: "#3ee07a", size: 90, y: 1720 } },
      { type: "sideRide", pal: "day", speed: 1500, cue: "30 km/h", pal: "dusk", speed: 1500, tr: "iris", hud: { text: "+30 KM/H", color: "#ffd23f", size: 120, y: 640 } },
      { type: "street3d", cross: true, cars: [{ x0: -2600, x1: 1400, z0: 0, rot: Math.PI / 2, col: "#ff8a3d" }], motoX: -150, z0: -1500, z1: -500, lean: -0.3, pal: "pink", pitch: 0.85, dist: 2700, cue: "atraviesa,", turn: true, tr: "glitch", sfx: [["skid", 0.5, 0.6]], hud: { text: "ESQUIVA RÁPIDO", color: "#3ee07a", size: 90, y: 1700 } },
      { type: "character", expr: "happy", bg: "mint", prop: "check", cue: "Practícalo", push: "right", tr: "slide", hud: { text: "DERECHA = DERECHA", color: "#3ee07a", size: 80, y: 640 } },
      { type: "barsTop", cue: "izquierda,", push: "left", col: "#2f6fe0", tr: "whip", sfx: [["ding", 0.3, 0.6]], hud: { text: "IZQUIERDA = IZQUIERDA", color: "#3ee07a", size: 68, y: 1790 } },
      { type: "cta", cue: "Mándaselo", base: "curveTop", baseSc: { mode: "good" }, tr: "zoom" },
    ],
  },
  huecos: {
    html: "escena_pro.html", slug: "reel25_huecos_PRO2", tempo: 1.1, previews: "auto",
    cover: { top: "ASÍ NO SE PASA", bottom: "UN HUECO", color: "#ff8a3d", y: 620, scene: 1, at: 0.75 },
    texto:
      "Si vas a caer en un hueco y frenas justo encima, lo empeoras. " +
      "Al frenar, la suspensión de adelante se hunde, y la llanta pega contra el borde con todo el peso. Así se doblan rines y se revientan llantas. " +
      "Lo correcto: frena antes, en la parte lisa. Justo antes del hueco, suelta el freno, y si puedes, levántate un poco en las pedaleras con las rodillas flojas. " +
      "Y lo más importante: no mires el hueco, mira a dónde quieres salir. " +
      "Mándaselo al parcero que se sabe de memoria todos los huecos de su barrio.",
    merge: [],
    scenes: [
      { type: "pothole", noSub: true },
      { type: "pothole", cue: "encima,", mode: "bad", shake: true, tr: "whip", hud: { text: "LO EMPEORAS", color: "#ff4d4d", size: 100, y: 640 } },
      { type: "brakePhysics", cue: "suspensión", mode: "front", tr: "zoom", hud: { text: "SE HUNDE", color: "#ff4d4d", size: 110, y: 640 } },
      { type: "tireSquish", cue: "rines", low: true, tr: "glitch", sfx: [["impact", 0.1, 0.8]], hud: { text: "RIN DOBLADO", color: "#ff4d4d", size: 100, y: 640 } },
      { type: "street3d", holes: [[-150, 900, 130]], motoX: -150, z0: -1600, z1: 200, pal: "day", yaw: -0.7, cue: "correcto:", pal: "sunset", tr: "slide", sfx: [["ding", 0.3, 0.6]], hud: { text: "FRENA ANTES", color: "#3ee07a", size: 110, y: 640 } },
      { type: "brakePhysics", cue: "suelta", mode: "progressive", tr: "iris", hud: { text: "SUELTA EL FRENO", color: "#3ee07a", size: 90, y: 640 } },
      { type: "pothole", cue: "levántate", mode: "good", pal: "sunset", tr: "zoom", sfx: [["pop", 0.2, 0.6]], hud: { text: "DE PIE, RODILLAS FLOJAS", color: "#3ee07a", size: 64, y: 640 } },
      { type: "character", expr: "think", look: 1, bg: "lavender", prop: "?", cue: "mires", look: true, tr: "whip", hud: { text: "NO MIRES EL HUECO", color: "#ffd23f", size: 80, y: 640 } },
      { type: "street3d", holes: [[-150, 0, 130], [200, 1500, 110]], motoX: 120, z0: -1200, z1: 1000, pal: "mint", lean: 0.15, yaw: 0.5, cue: "salir.", pal: "sunset", tr: "flash", hud: { text: "MIRA A DÓNDE SALES", color: "#3ee07a", size: 80, y: 1700 } },
      { type: "cta", cue: "Mándaselo", base: "pothole", baseSc: { mode: "good" }, tr: "zoom" },
    ],
  },
  puerta_carro: {
    html: "escena_pro.html", slug: "reel26_puerta_carro_PRO2", tempo: 1.1, previews: "auto",
    cover: { top: "EL GOLPE QUE NADIE VE VENIR", bottom: "LA PUERTA", color: "#ff4d4d", y: 620, scene: 1, at: 0.75 },
    texto:
      "Vas pegado a los carros parqueados y de repente: se abre una puerta. " +
      "No alcanzas a frenar, y la puerta te tumba hacia el carril de los carros. " +
      "Este accidente es muy común en ciudad y casi nadie lo ve venir. " +
      "Cómo evitarlo: deja al menos un metro entre tú y los carros parqueados. " +
      "Mira dentro de cada carro: si hay alguien sentado, o se ven luces de freno encendidas, alguien puede abrir. " +
      "Y baja la velocidad en calles estrechas. " +
      "Mándaselo al parcero que va rozando los espejos.",
    merge: [[["un", "metro"], "1 metro"]],
    scenes: [
      { type: "street3d", parked: [-1600, -800, 0, 800, 1600], motoX: 170, z0: -1600, z1: 600, noSub: true },
      { type: "street3d", parked: [-800, 0, 800], door: 0, doorAt: 0.1, motoX: 170, z0: -900, z1: 300, stop: -150, yaw: -1.1, pitch: 0.45, dist: 1500, orbit: 0.05, cue: "puerta.", mode: "close", shake: true, tr: "glitch", sfx: [["impact", 0.9, 0.9]], hud: { text: "¡PUERTA!", color: "#ff4d4d", size: 120, y: 640 } },
      { type: "character", expr: "shock", bg: "pink", prop: "!", cue: "tumba", mode: "close", focus: [610, 1100], tr: "zoom", hud: { text: "TE TUMBA AL CARRIL", color: "#ff4d4d", size: 76, y: 640 } },
      { type: "bigSide", vehicle: "bus", face: "look", moto: true, cue: "común", tr: "whip", hud: { text: "MUY COMÚN EN CIUDAD", color: "#ffd23f", size: 76, y: 640 } },
      { type: "character", expr: "think", look: -1, bg: "lavender", prop: "?", cue: "evitarlo:", tr: "slide", sfx: [["riser", 0, 0.5]], hud: { text: "CÓMO EVITARLO", color: "#ffd23f", size: 90, y: 640 } },
      { type: "doorTop", cue: "1 metro", mode: "safe", tr: "iris", sfx: [["ding", 0.4, 0.7]], hud: { text: "DEJA 1 METRO", color: "#3ee07a", size: 100, y: 640 } },
      { type: "doorTop", cue: "Mira", peek: true, focus: [740, 970], tr: "zoom", hud: { text: "¿HAY ALGUIEN ADENTRO?", color: "#ffd23f", size: 70, y: 640 } },
      { type: "rearBrake", cue: "freno", brake: true, tr: "whip", hud: { text: "LUZ DE FRENO = OJO", color: "#ff8a3d", size: 76, y: 640 } },
      { type: "sideRide", pal: "day", speed: 500, cue: "baja", pal: "dusk", speed: 500, tr: "slide", hud: { text: "BAJA LA VELOCIDAD", color: "#3ee07a", size: 80, y: 640 } },
      { type: "cta", cue: "Mándaselo", base: "doorTop", baseSc: { mode: "safe" }, tr: "zoom" },
    ],
  },
  v3test: {
    html: "escena_pro.html", slug: "v3test", tempo: 1.1, previews: "auto",
    cover: { top: "EL GOLPE QUE NADIE VE VENIR", bottom: "LA PUERTA", color: "#ff4d4d", y: 620, scene: 1, at: 0.75 },
    texto:
      "Vas pegado a los carros parqueados y de repente: se abre una puerta. " +
      "No alcanzas a frenar, y la puerta te tumba hacia el carril de los carros. " +
      "Este accidente es muy común en ciudad y casi nadie lo ve venir. " +
      "Cómo evitarlo: deja al menos un metro entre tú y los carros parqueados. " +
      "Mira dentro de cada carro: si hay alguien sentado, o se ven luces de freno encendidas, alguien puede abrir. " +
      "Y baja la velocidad en calles estrechas. " +
      "Mándaselo al parcero que va rozando los espejos.",
    merge: [[["un", "metro"], "1 metro"]],
    scenes: [
      { type: "street3d", noSub: true, parked: [-1600, -800, 0, 800, 1600], motoX: 170, z0: -1600, z1: 600 },
      { type: "street3d", cue: "puerta.", parked: [-800, 0, 800], door: 0, doorAt: 0.1, motoX: 170, z0: -900, z1: 300, stop: -150, yaw: -1.1, pitch: 0.45, dist: 1500, orbit: 0.05 },
      { type: "character", cue: "tumba", expr: "shock", bg: "pink", prop: "!" },
      { type: "bigSide", cue: "común", vehicle: "bus", face: "look", moto: true },
      { type: "character", cue: "evitarlo:", expr: "think", bg: "lavender", prop: "?", look: -1 },
      { type: "street3d", cue: "1 metro", parked: [-800, 0, 800, 1600], motoX: -160, zone: [-430, 0, "rgba(62,224,122,0.35)"], pal: "mint", yaw: 0.4 },
      { type: "bigSide", cue: "Mira", vehicle: "car", col: "#2f6fe0", face: "look", split: ["#8fd3ff", "#ffd36b"] },
      { type: "street3d", cue: "freno", cross: true, cars: [{ x0: -2600, x1: 2600, z0: 0, rot: Math.PI / 2, col: "#ff8a3d" }], motoX: -150, z0: -1400, z1: -700, pal: "pink", pitch: 0.9, dist: 2800 },
      { type: "character", cue: "baja", people: [{ col: "#e8323c", expr: "happy" }, { col: "#2f6fe0", expr: "wink" }], bg: "mint", prop: "check" },
      { type: "cta", cue: "Mándaselo", base: "street3d", baseSc: {} },
    ],   },
  neutro_bajada: {
    html: "escena_pro.html", slug: "reel27_bajar_en_neutro_PRO2", tempo: 1.1, previews: "auto",
    cover: { top: "¿BAJAS EN NEUTRO", bottom: "PARA AHORRAR?", color: "#ff4d4d", y: 900, scene: 2, at: 0.8 },
    texto:
      "¿Bajas las lomas en neutro para ahorrar gasolina? Para. " +
      "En neutro la moto se suelta, coge cada vez más velocidad, y todo el trabajo se lo dejas a los frenos. " +
      "En una bajada larga se recalientan, y cuando más los necesitas, ya no frenan igual. " +
      "Además, en neutro no tienes con qué acelerar para esquivar. " +
      "Lo correcto: baja en un cambio, segunda o tercera, y deja que el motor te frene. " +
      "Y el ahorro de gasolina es casi nada. " +
      "Mándaselo al parcero que baja la loma en neutro.",
    merge: [],
    scenes: [
      { type: "downhill", mode: "neutral", noSub: true },
      { type: "character", expr: "angry", bg: "orange", prop: "!", cue: "Para.", mode: "neutral", tr: "glitch", sfx: [["buzz", 0.05, 0.7]], hud: { text: "¡PARA!", color: "#ff4d4d", size: 130, y: 640 } },
      { type: "sideRide", pal: "desert", speed: 1900, cue: "suelta,", mode: "neutral", tr: "whip", sfx: [["riser", 0, 0.5]], hud: { text: "+ VELOCIDAD", color: "#ff4d4d", size: 100, y: 1760 } },
      { type: "heatRotor", cue: "frenos.", tr: "zoom", hud: { text: "TODO A LOS FRENOS", color: "#ff8a3d", size: 84, y: 1720 } },
      { type: "gauge", cue: "recalientan,", unit: "°C", max: 500, from: 80, to: 460, okFrom: 1, okTo: 300, tr: "slide", hud: { text: "SE RECALIENTAN", color: "#ff4d4d", size: 90, y: 1720 } },
      { type: "brakePhysics", cue: "frenan", mode: "rearSkid", shake: true, tr: "glitch", sfx: [["skid", 0.1, 0.6]], hud: { text: "YA NO FRENAN IGUAL", color: "#ff4d4d", size: 76, y: 640 } },
      { type: "street3d", cross: true, cars: [{ x0: -2600, x1: 2600, z0: 0, rot: Math.PI / 2, col: "#2f6fe0" }], motoX: -150, z0: -1600, z1: 0, mark: true, pal: "pink", pitch: 0.85, dist: 2700, cue: "esquivar.", turn: true, hit: true, tr: "whip", sfx: [["impact", 1.3, 0.7]], hud: { text: "SIN CÓMO ESQUIVAR", color: "#ff4d4d", size: 80, y: 1700 } },
      { type: "downhill", cue: "correcto:", mode: "gear", tr: "iris", sfx: [["ding", 0.4, 0.7]], hud: { text: "BAJA EN 2ª O 3ª", color: "#3ee07a", size: 100, y: 1760 } },
      { type: "engineCut", cue: "motor", tr: "slide", hud: { text: "FRENO MOTOR", color: "#3ee07a", size: 110, y: 1720 } },
      { type: "character", expr: "wink", bg: "yellow", prop: "money", cue: "ahorro", mode: "gear", pal: "dusk", tr: "whip", sfx: [["cash", 0.2, 0.5]], hud: { text: "AHORRO: CASI CERO", color: "#ffd23f", size: 84, y: 640 } },
      { type: "cta", cue: "Mándaselo", base: "downhill", baseSc: { mode: "gear" }, tr: "zoom" },
    ],
  },
  correa_casco: {
    html: "escena_pro.html", slug: "reel28_correa_casco_PRO2", tempo: 1.1, previews: "auto",
    cover: { top: "TU CASCO NO SIRVE", bottom: "SI LO LLEVAS ASÍ", color: "#ff8a3d", y: 560, scene: 1, at: 0.7 },
    texto:
      "Tu casco puede ser el mejor del mundo, pero si llevas la correa suelta, en un golpe sale volando antes de que tu cabeza toque el piso. " +
      "Y llevarla desabrochada es peor todavía. " +
      "La prueba es fácil: entre la correa y tu mentón deben caber dos dedos, no más. Si caben cuatro, está suelta. " +
      "Y otra prueba: con la correa puesta, intenta quitarte el casco jalándolo hacia adelante. Si sale, está mal ajustado o es de una talla más grande. " +
      "Mándaselo al parcero que lleva el casco de adorno.",
    merge: [[["dos", "dedos"], "2 dedos"], [["cuatro"], "4"]],
    scenes: [
      { type: "strapClose", loose: true, noSub: true },
      { type: "strapClose", cue: "suelta,", loose: true, tr: "whip", hud: { text: "CORREA SUELTA", color: "#ff4d4d", size: 96, y: 1790 } },
      { type: "helmetDrop", cue: "volando", tr: "glitch", sfx: [["impact", 0.5, 0.8]], hud: { text: "SALE VOLANDO", color: "#ff4d4d", size: 100, y: 640 } },
      { type: "character", expr: "shock", bg: "pink", prop: "x", cue: "desabrochada", open: true, tr: "zoom", hud: { text: "DESABROCHADA: PEOR", color: "#ff4d4d", size: 76, y: 640 } },
      { type: "character", expr: "think", bg: "lavender", prop: "?", cue: "prueba", tight: true, tr: "slide", sfx: [["riser", 0, 0.4]], hud: { text: "LA PRUEBA", color: "#ffd23f", size: 110, y: 640 } },
      { type: "strapClose", cue: "2 dedos", tight: true, focus: [560, 1420], tr: "iris", sfx: [["ding", 0.3, 0.7]], hud: { text: "2 DEDOS", color: "#3ee07a", size: 120, y: 1790 } },
      { type: "strapClose", cue: "4", loose: true, tr: "whip", sfx: [["buzz", 0.1, 0.5]], hud: { text: "4 DEDOS = SUELTA", color: "#ff4d4d", size: 84, y: 1790 } },
      { type: "street3d", pal: "day", motoX: -150, helm: "#e8323c", yaw: -0.4, cue: "otra", tr: "glitch", hud: { text: "PRUEBA 2", color: "#ffd23f", size: 110, y: 640 } },
      { type: "helmetDrop", cue: "sale,", still: true, tr: "zoom", hud: { text: "SI SALE: TALLA MAL", color: "#ff4d4d", size: 80, y: 640 } },
      { type: "cta", cue: "Mándaselo", base: "strapClose", baseSc: { tight: true }, tr: "zoom" },
    ],
  },
  cadena: {
    html: "escena_pro.html", slug: "reel29_cadena_PRO2", tempo: 1.1, previews: "auto",
    cover: { top: "TU CADENA TE ESTÁ", bottom: "ROBANDO PLATA", color: "#ffd23f", y: 520, scene: 2, at: 0.6 },
    texto:
      "Una cadena seca o floja te está robando plata. " +
      "Floja, golpea, salta del piñón, y puede bloquear la rueda de atrás. " +
      "Seca, se oxida, chilla, y se come el piñón y la corona. Y cambiar el kit completo cuesta mucho más que cuidarlo. " +
      "Lo que debes hacer: cada quinientos kilómetros, o después de un aguacero, límpiala y lubrícala con la moto apagada. " +
      "Y revisa la holgura: empújala en el centro y compárala con lo que dice el manual. " +
      "Mándaselo al parcero que nunca le ha echado nada a la cadena.",
    merge: [[["quinientos", "kilómetros,"], "500 km"]],
    scenes: [
      { type: "chainClose", slack: "loose", dry: true, noSub: true },
      { type: "chainClose", cue: "Floja,", slack: "loose", tr: "whip", hud: { text: "FLOJA", color: "#ff4d4d", size: 130, y: 1660 } },
      { type: "chainClose", cue: "salta", slack: "loose", shake: true, tr: "zoom", hud: { text: "SALTA DEL PIÑÓN", color: "#ff4d4d", size: 84, y: 1660 } },
      { type: "street3d", pal: "desert", motoX: -150, z0: -800, z1: 200, stop: 0, mark: true, yaw: -0.8, cue: "bloquear", mode: "rearSkid", tr: "glitch", sfx: [["skid", 0.1, 0.7]], hud: { text: "BLOQUEA LA RUEDA", color: "#ff4d4d", size: 80, y: 640 } },
      { type: "chainClose", cue: "Seca,", dry: true, tr: "slide", hud: { text: "SECA", color: "#ff8a3d", size: 130, y: 1660 } },
      { type: "chainClose", cue: "chilla,", dry: true, focus: [540, 760], tr: "zoom", sfx: [["buzz", 0.05, 0.5]], hud: { text: "CHILLA Y SE COME EL PIÑÓN", color: "#ff8a3d", size: 60, y: 1660 } },
      { type: "character", expr: "sad", bg: "yellow", prop: "money", cue: "kit", slack: "loose", dry: true, tr: "glitch", sfx: [["cash", 0.2, 0.6]], hud: { text: "KIT NUEVO = $$$", color: "#ffd23f", size: 96, y: 640 } },
      { type: "chainClose", cue: "500 km", lube: true, tr: "iris", sfx: [["ding", 0.3, 0.7]], hud: { text: "CADA 500 KM", color: "#3ee07a", size: 110, y: 1660 } },
      { type: "sideRide", cue: "aguacero,", wet: true, pal: "rain", tr: "whip", hud: { text: "O DESPUÉS DE LLUVIA", color: "#3ee07a", size: 72, y: 640 } },
      { type: "chainClose", cue: "lubrícala", lube: true, tr: "slide", hud: { text: "LIMPIA + LUBRICA", color: "#3ee07a", size: 90, y: 1660 } },
      { type: "chainClose", cue: "holgura:", slack: "ok", tr: "zoom", focus: [640, 1380], sfx: [["tick", 0.2, 0.6]], hud: { text: "HOLGURA: MIRA EL MANUAL", color: "#3ee07a", size: 64, y: 1660 } },
      { type: "cta", cue: "Mándaselo", base: "chainClose", baseSc: { slack: "ok" }, tr: "zoom" },
    ],
  },
  orilla: {
    html: "escena_pro.html", slug: "reel30_ir_por_la_orilla_PRO2", tempo: 1.1, previews: "auto",
    cover: { top: "IR PEGADO A LA ORILLA", bottom: "ES UN ERROR", color: "#ff4d4d", y: 760, scene: 2, at: 0.6 },
    texto:
      "Ir pegado a la orilla de la vía parece lo más seguro, pero no lo es. " +
      "En la orilla se acumula arena, aceite y huecos, justo donde tu llanta necesita agarre. " +
      "Además, si vas en la orilla, los carros sienten que caben a tu lado y te cierran. " +
      "Lo correcto es ir en la huella de las llantas del carro de adelante, normalmente el tercio izquierdo de tu carril. " +
      "Ahí la vía está más limpia, te ven en el espejo y tienes espacio para esquivar a los dos lados. " +
      "Mándaselo al parcero que va raspando el andén.",
    merge: [],
    scenes: [
      { type: "slip", hazard: "oil", noSub: true },
      { type: "street3d", zone: [280, 440, "rgba(255,77,77,0.55)"], motoX: 360, pal: "day", cue: "arena,", hazard: "oil", tr: "whip", hud: { text: "ARENA, ACEITE, HUECOS", color: "#ff4d4d", size: 66, y: 1700 } },
      { type: "slip", cue: "agarre.", hazard: "oil", slide: true, shake: true, tr: "glitch", sfx: [["skid", 0.2, 0.7]], hud: { text: "SIN AGARRE", color: "#ff4d4d", size: 110, y: 1700 } },
      { type: "street3d", zone: [280, 440, "rgba(255,77,77,0.45)"], cars: [{ x: 120, z0: -2200, z1: 900, col: "#6d597a" }], motoX: 360, mark: true, pal: "pink", yaw: -0.3, cue: "caben", tr: "zoom", hud: { text: "TE CIERRAN", color: "#ff4d4d", size: 110, y: 640 } },
      { type: "street3d", zone: [-430, -150, "rgba(62,224,122,0.6)"], cars: [{ x: -290, z0: 900, z1: 2400, col: "#2f6fe0" }], motoX: -290, pal: "mint", yaw: -0.7, cue: "correcto", car: true, pal: "sunset", tr: "slide", sfx: [["ding", 0.4, 0.7]], hud: { text: "VE EN LA HUELLA", color: "#3ee07a", size: 100, y: 1700 } },
      { type: "rearBrake", cue: "tercio", tr: "iris", hud: { text: "TERCIO IZQUIERDO", color: "#3ee07a", size: 86, y: 640 } },
      { type: "character", expr: "happy", bg: "mint", prop: "check", cue: "limpia,", hazard: "oil", safe: true, tr: "whip", hud: { text: "VÍA MÁS LIMPIA", color: "#3ee07a", size: 96, y: 640 } },
      { type: "mirror", cue: "espejo", face: true, tr: "zoom", hud: { text: "TE VEN EN EL ESPEJO", color: "#3ee07a", size: 72, y: 1660 } },
      { type: "intersection", cue: "esquivar", beam: true, tr: "glitch", hud: { text: "ESPACIO PARA ESQUIVAR", color: "#3ee07a", size: 66, y: 1700 } },
      { type: "cta", cue: "Mándaselo", base: "slip", baseSc: { hazard: "oil", safe: true }, tr: "zoom" },
    ],
  },
  parrillero_v10: {
    html: "escena_pro.html", slug: "reel31_parrillero_v10_PRO2", tempo: 1.1, previews: "auto",
    cover: { top: "DEJEN DE GRITARSE", bottom: "EN LA MOTO", color: "#3ee07a", y: 620, scene: 1, at: 0.6 },
    texto:
      "Si tú y tu parrillero viajan gritándose en cada semáforo, esto es para ustedes. " +
      "Con viento y casco no se escucha nada, y voltear la cabeza para hablar te quita la vista de la vía. " +
      "Con un intercomunicador en cada casco hablan normal en plena vía, escuchas el GPS y contestas llamadas sin tocar el celular. " +
      "El combo V diez dos equis trae dos intercomunicadores por noventa y nueve mil novecientos pesos. " +
      "Ojo: no incluye cascos, y el envío no está incluido, se paga aparte. " +
      "Escríbenos y te lo mandamos.",
    merge: [[["V", "diez", "dos", "equis"], "V10 2X"], [["dos", "intercomunicadores"], "2 intercomunicadores"], [["noventa", "y", "nueve", "mil", "novecientos", "pesos."], "$99.900."]],
    scenes: [
      { type: "duoRide", noSub: true },
      { type: "character", people: [{ col: "#e8323c", expr: "angry" }, { col: "#2f6fe0", expr: "shock" }], bg: "orange", prop: "!", cue: "gritándose", tr: "glitch", sfx: [["buzz", 0.1, 0.6]], hud: { text: "¡¿QUÉ?!", color: "#ff4d4d", size: 130, y: 640 } },
      { type: "sideRide", pal: "day", speed: 1600, cue: "viento", speed: 1600, pal: "dusk", tr: "whip", hud: { text: "NO SE ESCUCHA NADA", color: "#ff4d4d", size: 76, y: 640 } },
      { type: "street3d", pal: "pink", motoX: -150, lean: 0.1, mark: true, cars: [{ x: -150, z0: 1600, z1: 900, col: "#ff8a3d" }], cue: "voltear", car: true, pal: "dusk", tr: "zoom", hud: { text: "OJOS FUERA DE LA VÍA", color: "#ff4d4d", size: 72, y: 1700 } },
      { type: "combo", cue: "intercomunicador", tr: "iris", sfx: [["ding", 0.3, 0.7]], hud: { text: "HABLAN NORMAL", color: "#3ee07a", size: 96, y: 1600 } },
      { type: "povCityGps", cue: "GPS", tr: "slide", hud: { text: "GPS AL OÍDO", color: "#3ee07a", size: 100, y: 1720 } },
      { type: "character", people: [{ col: "#e8323c", expr: "happy" }, { col: "#2f6fe0", expr: "wink" }], bg: "mint", prop: "stars", cue: "llamadas", tr: "whip", hud: { text: "LLAMADAS SIN TOCAR", color: "#3ee07a", size: 76, y: 640 } },
      { type: "priceCard", cue: "V10 2X", tr: "flash", noSub: true, sfx: [["cash", 0.3, 0.7]] },
      { type: "priceCard", cue: "Ojo:", noSub: true, tr: "zoom", hud: { text: "NO INCLUYE CASCOS", color: "#ff8a3d", size: 76, y: 1620 } },
      { type: "priceCard", cue: "envío", noSub: true, tr: "glitch", hud: { text: "ENVÍO SE PAGA APARTE", color: "#ff8a3d", size: 70, y: 1620 } },
      { type: "cta", cue: "Escríbenos", base: "duoRide", tr: "zoom" },
    ],
  },
  calentar_moto: {
    html: "escena_pro.html", slug: "reel32_calentar_moto_PRO2", tempo: 1.1, previews: "auto",
    cover: { top: "¿10 MINUTOS CALENTANDO", bottom: "LA MOTO?", color: "#ff8a3d", y: 560, scene: 1, at: 0.6 },
    texto:
      "¿Dejas la moto prendida diez minutos para calentarla? Estás botando gasolina. " +
      "Las motos modernas de inyección solo necesitan unos treinta segundos a un minuto encendidas. " +
      "Y en la mañana, el motor se calienta mejor andando suave que quieto. " +
      "Lo que sí debes hacer: los primeros cinco minutos, nada de acelerones ni revoluciones altas, mientras el aceite llega a todo el motor. " +
      "Y si tu moto es de carburador y está muy fría, dale un poco más de tiempo. " +
      "Mándaselo al parcero que se toma el tinto mientras la moto se calienta.",
    merge: [[["diez", "minutos"], "10 minutos"], [["treinta", "segundos"], "30 segundos"], [["un", "minuto"], "1 minuto"], [["cinco", "minutos,"], "5 minutos"]],
    scenes: [
      { type: "engineCut", stamp: "", noSub: true },
      { type: "gauge", cue: "botando", unit: "MIN", max: 10, from: 0, to: 10, okFrom: 0.5, okTo: 1, tr: "glitch", sfx: [["cash", 0.3, 0.6]], hud: { text: "GASOLINA BOTADA", color: "#ff4d4d", size: 84, y: 1720 } },
      { type: "street3d", pal: "lavender", motoX: -150, yaw: 0.3, cue: "inyección", tr: "whip", hud: { text: "MOTO DE INYECCIÓN", color: "#ffd23f", size: 80, y: 1720 } },
      { type: "gauge", cue: "30 segundos", unit: "SEG", max: 100, from: 0, to: 45, okFrom: 30, okTo: 60, tr: "zoom", sfx: [["ding", 0.6, 0.7]], hud: { text: "30 SEG A 1 MIN", color: "#3ee07a", size: 90, y: 1720 } },
      { type: "sideRide", pal: "day", speed: 600, cue: "andando", pal: "sunset", speed: 600, tr: "slide", hud: { text: "MEJOR ANDANDO SUAVE", color: "#3ee07a", size: 72, y: 640 } },
      { type: "gauge", cue: "5 minutos", unit: "RPM x1000", max: 10, from: 1, to: 4, okFrom: 0.01, okTo: 5, tr: "iris", hud: { text: "SIN ACELERONES", color: "#3ee07a", size: 96, y: 1720 } },
      { type: "engineCut", stamp: "", cue: "aceite", tr: "glitch", hud: { text: "QUE EL ACEITE LLEGUE", color: "#3ee07a", size: 72, y: 1720 } },
      { type: "character", expr: "think", bg: "orange", prop: "?", cue: "carburador", tr: "whip", hud: { text: "CARBURADOR: + TIEMPO", color: "#ffd23f", size: 70, y: 640 } },
      { type: "cta", cue: "Mándaselo", base: "sideRide", baseSc: { pal: "sunset", speed: 600 }, tr: "zoom" },
    ],
  },
  testigo_llanta: {
    html: "escena_pro.html", slug: "reel33_testigo_llanta_PRO2", tempo: 1.1, previews: "auto",
    cover: { top: "ESTE PUNTICO DE TU LLANTA", bottom: "TE SALVA", color: "#ffd23f", y: 1700, scene: 2, at: 0.6 },
    texto:
      "Tu llanta tiene un punto escondido que te dice cuándo cambiarla, y casi nadie lo revisa. " +
      "Se llama testigo de desgaste. En el costado busca un triangulito, y sigue esa línea hasta los canales de la llanta: ahí hay un tope de caucho. " +
      "Cuando la banda llega a la altura de ese tope, la llanta ya cumplió. " +
      "¿Y por qué importa? Los canales sacan el agua. Sin canales, con lluvia la llanta flota sobre el agua y pierdes el control. " +
      "Mándaselo al parcero que dice que a su llanta todavía le queda.",
    merge: [],
    scenes: [
      { type: "treadClose", noSub: true },
      { type: "character", expr: "think", bg: "lavender", prop: "?", cue: "cambiarla,", focus: [540, 700], tr: "zoom", hud: { text: "¿CUÁNDO CAMBIARLA?", color: "#ffd23f", size: 80, y: 640 } },
      { type: "treadClose", cue: "testigo", tr: "slide", sfx: [["ding", 0.3, 0.7]], hud: { text: "TESTIGO DE DESGASTE", color: "#ffd23f", size: 72, y: 1700 } },
      { type: "sidewall", cue: "triangulito,", text: "▲ TWI ▲", tr: "whip", hud: { text: "BUSCA EL TRIANGULITO", color: "#ffd23f", size: 70, y: 1700 } },
      { type: "treadClose", cue: "tope", focus: [540, 680], tr: "iris", hud: { text: "TOPE DE CAUCHO", color: "#ffd23f", size: 90, y: 1700 } },
      { type: "character", expr: "shock", bg: "pink", prop: "x", cue: "cumplió.", worn: true, shake: true, tr: "glitch", sfx: [["buzz", 0.1, 0.6]], hud: { text: "YA CUMPLIÓ", color: "#ff4d4d", size: 110, y: 640 } },
      { type: "treadClose", cue: "agua.", water: true, tr: "slide", hud: { text: "SACAN EL AGUA", color: "#3ee07a", size: 100, y: 1700 } },
      { type: "treadClose", cue: "flota", worn: true, water: true, tr: "whip", sfx: [["glitch", 0.1, 0.5]], hud: { text: "FLOTA", color: "#ff4d4d", size: 130, y: 1700 } },
      { type: "slip", cue: "control.", hazard: "zebra", slide: true, shake: true, tr: "glitch", sfx: [["skid", 0.1, 0.7]], hud: { text: "PIERDES EL CONTROL", color: "#ff4d4d", size: 76, y: 1700 } },
      { type: "cta", cue: "Mándaselo", base: "treadClose", tr: "zoom" },
    ],
  },
  no_se_cae: {
    html: "escena_pro.html", slug: "reel34_no_se_cae_V4", tempo: 1.08, previews: "auto",
    cover: { top: "¿POR QUÉ LA MOTO", bottom: "NO SE CAE?", color: "#ffd23f", y: 760, scene: 0, at: 0.4 },
    texto:
      "¿Por qué la moto no se cae cuando va andando, pero quieta sí? " +
      "Casi todos dicen que es por las llantas girando, como un trompo. " +
      "Eso ayuda, pero no es lo principal. " +
      "El secreto está en la dirección: la barra va inclinada, y la llanta de adelante toca el piso un poquito detrás de donde apunta la barra. " +
      "Así, cuando la moto se empieza a ir hacia un lado, la llanta gira sola hacia ese mismo lado, y la vuelve a parar. " +
      "Por eso, entre más rápido vas, más estable te sientes. Y quieta, no hay nada que la corrija. " +
      "Comenta si lo sabías, y mándaselo al parcero que dice que es por el trompo.",
    merge: [],
    scenes: [
      { type: "photo", img: "renders/ia/v4_01_rodando.jpg", z0: 1.0, z1: 1.18, fz: [300, 1300], speed: true, noSub: true },
      { type: "photo", cue: "quieta", img: "renders/ia/v4_02_caida.jpg", z0: 1.25, z1: 1.05, tilt: 0.35, shake: true, noSub: true, tr: "glitch", sfx: [["impact", 0.15, 0.9]], hud: { text: "QUIETA: AL PISO", color: "#ff4d4d", size: 96, y: 640 } },
      { type: "photo", cue: "Casi", img: "renders/ia/v4_07_personaje.jpg", z0: 1.0, z1: 1.12, fz: [540, 800], noSub: true, tr: "whip", sfx: [["pop", 0.1, 0.6]], hud: { text: "TODOS DICEN…", color: "#ffd23f", size: 96, y: 1640 } },
      { type: "photo", cue: "trompo.", img: "renders/ia/v4_03_trompo.jpg", z0: 1.0, z1: 1.3, fz: [540, 1250], noSub: true, tr: "zoom", sfx: [["whoosh", 0, 0.6]], hud: { text: "¿EFECTO TROMPO?", color: "#ffd23f", size: 96, y: 640 } },
      { type: "photo", cue: "principal.", img: "renders/ia/v4_03_trompo.jpg", z0: 1.3, z1: 1.45, fz: [540, 1250], noSub: true, tr: "glitch", sfx: [["buzz", 0.05, 0.6]], hud: { text: "AYUDA… PERO NO ES ESO", color: "#ff4d4d", size: 76, y: 640 } },
      { type: "photo", cue: "secreto", img: "renders/ia/v4_04_barra.jpg", z0: 1.0, z1: 1.06, noSub: true, tr: "iris", sfx: [["riser", 0, 0.5]], hud: { text: "EL SECRETO: LA DIRECCIÓN", color: "#3ee07a", size: 72, y: 640 } },
      { type: "photo", cue: "inclinada,", img: "renders/ia/v4_04_barra.jpg", z0: 1.06, z1: 1.12, fz: [500, 1200], noSub: true, tr: "zoom", lines: [{ a: [760, 470], b: [322, 1651], col: "#ffd23f", dash: true, at: 0.05, dur: 0.5 }], hud: { text: "BARRA INCLINADA", color: "#ffd23f", size: 96, y: 640 } },
      { type: "photo", cue: "toca", img: "renders/ia/v4_04_barra.jpg", z0: 1.12, z1: 1.3, fz: [400, 1600], noSub: true, tr: "zoom", sfx: [["ding", 0.5, 0.6]], lines: [{ a: [760, 470], b: [322, 1651], col: "#ffd23f", dash: true, dur: 0.01 }, { a: [150, 1651], b: [620, 1651], col: "#ffffff", w: 6, dur: 0.2 }], dots: [{ p: [322, 1651], col: "#ffd23f", at: 0.15, label: "APUNTA", ly: 80 }, { p: [436, 1651], col: "#3ee07a", at: 0.45, label: "TOCA", ly: -60 }], hud: { text: "TOCA UN POCO ATRÁS", color: "#3ee07a", size: 84, y: 640 } },
      { type: "photo", cue: "lado,", img: "renders/ia/v4_05_inclina.jpg", z0: 1.0, z1: 1.12, fz: [440, 1200], noSub: true, tr: "whip", sfx: [["whoosh", 0, 0.6]], hud: { text: "SE EMPIEZA A IR…", color: "#ff8a3d", size: 90, y: 640 } },
      { type: "photo", cue: "sola", img: "renders/ia/v4_05_inclina.jpg", z0: 1.12, z1: 1.35, fz: [440, 1250], noSub: true, tr: "zoom", arcs: [{ c: [440, 1230], r: 230, a0: -2.6, a1: -0.6, col: "#3ee07a", at: 0.1 }], hud: { text: "LA LLANTA GIRA SOLA", color: "#3ee07a", size: 86, y: 640 } },
      { type: "photo", cue: "parar.", img: "renders/ia/v4_01_rodando.jpg", z0: 1.15, z1: 1.0, fz: [300, 1300], speed: true, noSub: true, tr: "slide", sfx: [["ding", 0.2, 0.6]], hud: { text: "Y LA ENDEREZA", color: "#3ee07a", size: 100, y: 640 } },
      { type: "photo", cue: "rápido", img: "renders/ia/v4_06_autopista.jpg", z0: 1.0, z1: 1.2, fz: [600, 1100], speed: true, noSub: true, tr: "whip", sfx: [["riser", 0, 0.5]], hud: { text: "+ RÁPIDO = + ESTABLE", color: "#3ee07a", size: 84, y: 640 } },
      { type: "photo", cue: "quieta,", img: "renders/ia/v4_02_caida.jpg", z0: 1.05, z1: 1.2, shake: true, noSub: true, tr: "glitch", sfx: [["impact", 0.1, 0.8]], hud: { text: "QUIETA: NADA LA CORRIGE", color: "#ff4d4d", size: 74, y: 640 } },
      { type: "photo", cue: "Comenta", img: "renders/ia/v4_08_personaje_rie.jpg", z0: 1.0, z1: 1.1, fz: [540, 800], follow: true, noSub: true, tr: "zoom", sfx: [["pop", 0.2, 0.7]], hud: { text: "¿LO SABÍAS? COMENTA", color: "#ffd23f", size: 80, y: 1620 } },
      { type: "cta", cue: "Mándaselo", base: "photo", baseSc: { img: "renders/ia/v4_06_autopista.jpg", speed: true }, tr: "zoom" },
    ],
  },
  lluvia: {
    html: "escena_vector.html", slug: "reel35_lluvia_VEC", tempo: 1.05, previews: "auto",
    bed: { file: "lluvia.wav", vol: 0.16 },
    cover: { top: "¿QUÉ LE PASA A TU MOTO", bottom: "BAJO LA LLUVIA?", color: "#ffd23f", y: 640, scene: 0, at: 0.5 },
    texto:
      "¿Sabes qué le pasa a tu moto, y a ti, cada vez que ruedas bajo la lluvia? " +
      "Empecemos por la cadena. El agua le lava la grasa, y si la dejas así dos o tres días, los eslabones se empiezan a oxidar. " +
      "Por eso, después de cada aguacero, sécala y échale lubricante. " +
      "Ahora, los frenos. Con el disco mojado, la pastilla tarda un poquito más en agarrar. Así que frena antes, y suave, nunca de golpe. " +
      "Y ojo con las llantas: en los primeros minutos de lluvia, el agua levanta el aceite del pavimento, y ahí es cuando más se resbala. " +
      "Las líneas blancas y las tapas de alcantarilla, evítalas. " +
      "Pero el que más sufre eres tú. Con la ropa mojada, el viento te roba el calor del cuerpo, se te entumen las manos y reaccionas más lento. " +
      "Por eso un buen impermeable no es un lujo: es seguridad. " +
      "En BikerPro tenemos impermeables para moto. Escríbenos y te asesoramos. " +
      "Y guarda este video, para el próximo aguacero.",
    merge: [],
    scenes: [
      { cam: [540, 1150, 1.1], fx: ["splash"], splashText: "¡BRRUM!", sfx: [["impact", 0.2, 0.5]] },
      { cue: "cadena.", cam: [390, 1390, 2.4], fx: ["drops"], pill: { text: "CADENA", color: "#ffd23f" } },
      { cue: "grasa,", cam: [400, 1410, 2.7], fx: ["drops", "grease"], grease: [1, 0], pill: { text: "SIN GRASA", color: "#ff8a3d" } },
      { cue: "oxidar.", cam: [270, 1420, 3.2], fx: ["drops"], grease: 0, rust: [0, 1], pill: { text: "ÓXIDO", color: "#ff5a5f" } },
      { cue: "sécala", cam: [390, 1390, 2.4], fx: ["rag"], grease: [0, 1], rust: [1, 0], pill: { text: "SECAR + LUBRICAR", color: "#3ee07a" }, sfx: [["ding", 1.2, 0.45]] },
      { cue: "frenos.", cam: [880, 1420, 2.4], fx: ["spray"], pill: { text: "FRENOS", color: "#ffd23f" } },
      { cue: "pastilla", cam: [840, 1380, 3.2], fx: ["spray", "caliper"], pill: { text: "TARDA MÁS EN AGARRAR", color: "#ff8a3d" } },
      { cue: "frena", cam: [960, 1420, 0.8], camT: 1.2, fx: ["stopArrows"], pill: { text: "FRENA ANTES Y SUAVE", color: "#3ee07a" } },
      { cue: "llantas:", cam: [880, 1560, 2.0], fx: ["sheen"], pill: { text: "1ª LLUVIA = ACEITE", color: "#ff8a3d" } },
      { cue: "líneas", cam: [900, 1620, 1.05], fx: ["hazards"], pill: { text: "EVÍTALAS", color: "#ff5a5f" } },
      { cue: "tú.", cam: [580, 860, 1.5], wet: true, pill: { text: "EL QUE MÁS SUFRE", color: "#ffd23f" } },
      { cue: "viento", cam: [600, 860, 1.6], wet: true, cold: 0.6, fx: ["wind", "thermo"], pill: { text: "PIERDES CALOR", color: "#4aa8ff" } },
      { cue: "manos", cam: [720, 930, 2.2], wet: true, cold: 1, pill: { text: "REACCIONAS LENTO", color: "#ff5a5f" } },
      { cue: "impermeable", cam: [560, 960, 1.3], suit: true, pill: { text: "ES SEGURIDAD", color: "#3ee07a" }, sfx: [["riser", 0, 0.4], ["ding", 0.5, 0.5]] },
      { cue: "BikerPro", cam: [540, 1150, 1.0], suit: true, fx: ["logo"], pill: { text: "IMPERMEABLES PARA MOTO", color: "#ffd23f", y: 1520 }, pill2: { text: "ESCRÍBENOS", color: "#3ee07a", y: 1650, at: 1.2 } },
      { cue: "guarda", cam: [540, 1150, 1.05], suit: true, fx: ["save"], pill: { text: "GUÁRDALO", color: "#ffd23f" } },
    ],
  },
  vs_nkd_gn: {
    html: "escena_pro.html",
    slug: "reel18_vs_nkd_gn_PRO",
    tempo: 1.12,
    previews: "auto",
    texto:
      "NKD ciento veinticinco contra GN ciento veinticinco: las dos guerreras que se pelean las calles de Colombia. " +
      "La NKD gana en precio y consigues repuestos hasta en la tienda de la esquina, pero vibra más cuando la pasas de ochenta. " +
      "La GN cuesta más, sí, pero su motor Suzuki es eterno, no te deja botado y la vendes casi al mismo precio años después. " +
      "Una es la reina del bolsillo; la otra, la reina de la durabilidad. " +
      "Ahora dime tú sin mentir: ¿cuál te llevas? Comenta NKD o GN y mándaselo al parcero que defiende la otra.",
    merge: [
      [["ciento", "veinticinco"], "125"],
      [["ochenta"], "80"],
    ],
    scenes: [
      { type: "vsClash", hud: { text: "NKD vs GN", color: "#ffd23f", size: 108, y: 590 } },
      { type: "cityRace", cue: "calles", hud: { text: "GUERRA EN CALLE", color: "#ffd23f", size: 88, y: 590 } },
      { type: "shopParts", cue: "gana", hud: { text: "REPUESTOS BARATOS", color: "#3ee07a", size: 80, y: 580 } },
      { type: "motoShake", cue: "vibra", hud: { text: "VIBRA A +80", color: "#ff4d4d", size: 102, y: 590 } },
      { type: "engineCut", cue: "motor", hud: { text: "MOTOR ETERNO", color: "#38bdf8", size: 96, y: 580 } },
      { type: "sideRide", cue: "botado", pal: "rain", wet: true, col: "#2f7ef5", hud: { text: "NUNCA TE DEJA", color: "#3ee07a", size: 94, y: 620 } },
      { type: "resaleChart", cue: "vendes", hud: { text: "ALTA REVENTA", color: "#3ee07a", size: 98, y: 580 } },
      { type: "splitCrowns", cue: "reina", hud: { text: "2 REINAS", color: "#ffd23f", size: 110, y: 560 } },
      { type: "quizDuel", cue: "dime", hud: { text: "¿CUÁL ELIGES?", color: "#ffd23f", size: 96, y: 590 } },
      { type: "cta", cue: "Comenta", base: "cityRace" },
    ],
  },
  chillido_freno: {
    html: "escena_pro.html",
    slug: "reel19_chillido_freno_PRO",
    tempo: 1.12,
    previews: "auto",
    texto:
      "¿Tu moto suena con un chillido agudo cada vez que frenas? Ojo: no siempre significa que las pastillas estén gastadas. " +
      "Muchas veces la pastilla se cristaliza por calentarse de más y queda lisa como un vidrio, resbalando sobre el disco en vez de morderlo. " +
      "Otra causa común es polvo, barro y agua metidos en la mordaza después de un aguacero. " +
      "Antes de gastar plata cambiando todo, pide que limpien el disco y lijen suave la superficie de la pastilla. " +
      "Guárdalo y mándaselo al parcero al que le suena la moto en cada esquina.",
    scenes: [
      { type: "streetSqueal", hud: { text: "¿ES DAÑO?", color: "#ffd23f", size: 110, y: 590 } },
      { type: "padInspect", cue: "significa", hud: { text: "NO ESTÁ GASTADA", color: "#3ee07a", size: 84, y: 590 } },
      { type: "heatRotor", cue: "calentarse", hud: { text: "SE CRISTALIZA", color: "#ff5247", size: 94, y: 580 } },
      { type: "microGlaze", cue: "vidrio,", hud: { text: "COMO UN VIDRIO", color: "#8fc4ff", size: 92, y: 580 } },
      { type: "mudSplash", cue: "polvo,", hud: { text: "BARRO + AGUA", color: "#ff8a3d", size: 98, y: 590 } },
      { type: "sprayClean", cue: "limpien", hud: { text: "1 · LIMPIAR DISCO", color: "#38bdf8", size: 86, y: 580 } },
      { type: "sandPad", cue: "lijen", hud: { text: "2 · LIJADO SUAVE", color: "#3ee07a", size: 88, y: 580 } },
      { type: "cta", cue: "Guárdalo", pal: "sunset" },
    ],
  },
  mito_intercom: {
    html: "escena_pro.html",
    slug: "reel20_mito_intercom_PRO",
    tempo: 1.12,
    previews: "auto",
    texto:
      "¿Vale la pena pagar ochocientos mil pesos por un intercomunicador, o uno de cien mil hace lo mismo? " +
      "La verdad sin rodeos: si ruedas en grupo de diez motos por autopista a más de un kilómetro, el caro tiene red de malla y batería para todo el día. " +
      "Pero si lo que necesitas es escuchar el GPS, contestar llamadas, oír música y hablar con tu parrillero en ciudad, uno de noventa y nueve mil novecientos hace exactamente lo mismo por ocho veces menos plata. " +
      "En BikerPro llevas el combo de dos V diez con pago al recibir. " +
      "Comenta V diez y te cotizamos a tu ciudad.",
    merge: [
      [["ochocientos", "mil"], "$800.000"],
      [["cien", "mil"], "$100.000"],
      [["noventa", "y", "nueve", "mil", "novecientos"], "$99.900"],
      [["V", "diez"], "V10"],
      [["ocho"], "8"],
      [["diez"], "10"],
    ],
    scenes: [
      { type: "priceSpotlight", hud: { text: "$100K vs $800K", color: "#ffd23f", size: 94, y: 580 } },
      { type: "groupHighway", cue: "grupo", hud: { text: "MALLA 10 MOTOS", color: "#c084fc", size: 90, y: 580 } },
      { type: "rangeRadar", cue: "kilómetro,", hud: { text: "+1 KM EN RUTA", color: "#c084fc", size: 94, y: 590 } },
      { type: "povCityGps", cue: "GPS,", hud: { text: "GPS EN TU OÍDO", color: "#3ee07a", size: 92, y: 580 } },
      { type: "nightCallMusic", cue: "llamadas,", hud: { text: "LLAMADAS + MÚSICA", color: "#38bdf8", size: 80, y: 580 } },
      { type: "duoRide", cue: "parrillero", hud: { text: "CON TU PARRILLERO", color: "#3ee07a", size: 82, y: 590 } },
      { type: "featureBlast", cue: "$99.900", hud: { text: "HACE LO MISMO", color: "#3ee07a", size: 94, y: 580 } },
      { type: "eightVsOne", cue: "8", hud: { text: "8x MENOS PLATA", color: "#ffd23f", size: 90, y: 570 } },
      { type: "combo", cue: "combo", hud: { text: "$99.900", unit: "x2", color: "#ffd23f", label: "COMBO V10 · PAGO AL RECIBIR", y: 1460 } },
      { type: "cta", cue: "Comenta", base: "duoRide" },
    ],
  },
  freno_emergencia: {
    html: "escena_pro.html",
    slug: "reel17_quiz_freno_emergencia_PRO",
    tempo: 1.1,
    previews: "auto",
    texto:
      "Se te atraviesa un carro de golpe. " +
      "¿Cuál freno te detiene más rápido? ¿A, el trasero, o B, el delantero? " +
      "Tres, dos, uno. " +
      "La correcta es la B: el delantero hace hasta el setenta por ciento del frenado. " +
      "Al frenar, todo el peso de la moto se va hacia adelante y aplasta la llanta delantera contra el asfalto, dándole más agarre. " +
      "En cambio, la llanta trasera pierde peso y si la pisas duro se bloquea y colea. " +
      "Ojo: no lo aprietes de golpe; presiónalo progresivo, acompañado del trasero. " +
      "Comenta si acertaste y mándaselo al parcero que solo usa el freno de atrás.",
    merge: [
      [["setenta", "por", "ciento"], "70%"],
    ],
    scenes: [
      { type: "rearBrake", pal: "dusk", hud: { text: "¡FRENÓ DE GOLPE!", color: "#ff4d4d", size: 88, y: 640 } },
      { type: "quizBrake", cue: "freno" },
      { type: "quizBrake", cue: "Tres,", count: true },
      { type: "quizBrake", cue: "correcta", reveal: true },
      { type: "brakePhysics", cue: "70%", mode: "front", pal: "sunset", hud: { from: 0, to: 70, unit: "%", color: "#3ee07a", label: "DEL FRENADO", y: 620, speed: 0.8 } },
      { type: "brakePhysics", cue: "peso", mode: "front", pal: "sunset", hud: { text: "MÁS AGARRE", color: "#ffd23f", size: 96, y: 620 } },
      { type: "brakePhysics", cue: "cambio,", mode: "rearSkid", pal: "dusk", hud: { text: "SE BLOQUEA", color: "#ff4d4d", size: 100, y: 620 } },
      { type: "brakePhysics", cue: "Ojo:", mode: "progressive", pal: "sunset", hud: { text: "PROGRESIVO", color: "#3ee07a", size: 100, y: 580 } },
      { type: "cta", cue: "Comenta", base: "brakePhysics", baseSc: { mode: "front", pal: "sunset" } },
    ],
  },
  encandilado: {
    html: "escena_pro.html",
    slug: "reel16_quiz_encandilado_noche_PRO",
    tempo: 1.1,
    previews: "auto",
    texto:
      "Vas de noche y un carro viene de frente con las luces altas. " +
      "¿A dónde miras? ¿A, a las luces, o B, a la línea blanca de tu derecha? " +
      "Tres, dos, uno. " +
      "La correcta es la B. " +
      "Si miras las luces, puedes quedar encandilado hasta tres segundos. " +
      "Y a sesenta kilómetros por hora, en tres segundos avanzas cincuenta metros sin ver nada. " +
      "En cambio, la línea blanca del borde te mantiene en tu carril mientras el carro pasa. " +
      "Y nunca le respondas con tus altas: así quedan los dos ciegos. " +
      "Comenta si acertaste y mándaselo al parcero que maneja de noche.",
    merge: [
      [["sesenta", "kilómetros", "por", "hora"], "60 km/h"],
      [["tres", "segundos"], "3 segundos"],
      [["cincuenta"], "50"],
    ],
    scenes: [
      { type: "nightGlare", hud: { text: "LUCES ALTAS", color: "#ffd23f", size: 110, y: 640 } },
      { type: "quiz", cue: "miras?" },
      { type: "quiz", cue: "Tres,", count: true },
      { type: "quiz", cue: "correcta", reveal: true },
      { type: "nightGlare", cue: "Si", near: true, hud: { text: "ENCANDILADO", color: "#ff4d4d", size: 100, y: 640 } },
      { type: "nightGlare", cue: "60 km/h", near: true, blind: true, hud: { from: 0, to: 50, unit: "m", color: "#ff4d4d", label: "SIN VER NADA", y: 640, speed: 0.8 } },
      { type: "nightGlare", cue: "cambio,", near: true, line: true, hud: { text: "MIRA LA LÍNEA", color: "#3ee07a", size: 100, y: 640 } },
      { type: "nightGlare", cue: "nunca", near: true, mutual: true, hud: { text: "LOS 2 CIEGOS", color: "#ff4d4d", size: 110, y: 640 } },
      { type: "cta", cue: "Comenta", base: "nightGlare", baseSc: { near: true, line: true } },
    ],
  },
  casco_eps: {
    html: "escena_pro.html",
    slug: "reel15_casco_eps_golpe_PRO",
    tempo: 1.1,
    previews: "auto",
    texto:
      "¿Sabías que un casco que recibió un solo golpe fuerte puede ya no protegerte, aunque por fuera se vea perfecto? " +
      "Por dentro tiene una capa de icopor llamada EPS. " +
      "En un golpe, esa capa se aplasta para frenar tu cabeza, y no vuelve a su forma. " +
      "Por fuera, la carcasa queda brillante. Por dentro, queda un hueco. " +
      "Y en el siguiente golpe, tu cabeza recibe todo el impacto. " +
      "Por eso, si tu casco recibió un golpe fuerte, cámbialo. " +
      "Y aunque nunca se caiga, los fabricantes recomiendan cambiarlo cada cinco años. " +
      "Mándaselo al parcero que tiene el casco desde el colegio.",
    merge: [[["cinco"], "5"]],
    scenes: [
      { type: "helmetDrop", hud: { text: "1 SOLO GOLPE", color: "#ff4d4d", size: 110, y: 640 } },
      { type: "helmetDrop", cue: "perfecto?", still: true, hud: { text: "SE VE PERFECTO", color: "#3ee07a", size: 96, y: 1700 } },
      { type: "helmetCut", cue: "dentro", labels: true, hud: { text: "EPS = ICOPOR", color: "#fff3c4", size: 96, y: 1700 } },
      { type: "helmetCut", cue: "golpe,", hit: true, dent: true, dentAnim: true, hud: { text: "SE APLASTA", color: "#ff8a3d", size: 110, y: 1700 } },
      { type: "helmetCut", cue: "vuelve", dent: true, glow: true, zoom: 0.04, hud: { text: "NO VUELVE", color: "#ff4d4d", size: 110, y: 1700 } },
      { type: "helmetDrop", cue: "fuera,", still: true, hud: { text: "POR FUERA: NUEVO", color: "#3ee07a", size: 86, y: 1700 } },
      { type: "helmetCut", cue: "hueco.", dent: true, glow: true, hud: { text: "POR DENTRO: HUECO", color: "#ff4d4d", size: 80, y: 1700 } },
      { type: "helmetCut", cue: "siguiente", dent: true, glow: true, hit: true, hitHead: true, hud: { text: "TODO EL IMPACTO", color: "#ff4d4d", size: 90, y: 1700 } },
      { type: "helmetDrop", cue: "cámbialo.", still: true, col: "#2f6fe0", hud: { text: "CÁMBIALO", color: "#3ee07a", size: 120, y: 1700 } },
      { type: "calendar", cue: "fabricantes", from: 2021, to: 2026, hud: { text: "CADA 5 AÑOS", color: "#ffd23f", size: 110, y: 1640 } },
      { type: "cta", cue: "Mándaselo", base: "helmetCut", baseSc: { dent: true, glow: true } },
    ],
  },
  puntos_ciegos: {
    html: "escena_pro.html",
    slug: "reel14_puntos_ciegos_camion_PRO",
    tempo: 1.1,
    previews: "auto",
    texto:
      "¿Sabías que al lado de un bus o un camión hay zonas donde, para el conductor, tú simplemente no existes? " +
      "Se llaman puntos ciegos. Uno, pegado a su costado derecho. Dos, justo detrás. Y tres, delante de la trompa. " +
      "Si te metes ahí y el camión gira, te lleva por delante sin siquiera verte. " +
      "La regla es fácil: si tú no ves la cara del conductor en su espejo, él tampoco te ve. " +
      "Pásalo rápido, no te quedes a su lado, y nunca te le metas por la derecha cuando va a girar. " +
      "Mándaselo al parcero que vive zigzagueando entre buses.",
    merge: [
      [["uno"], "1"],
      [["dos"], "2"],
      [["tres"], "3"],
    ],
    scenes: [
      { type: "besideTruck", hud: { text: "¿TE VE?", color: "#ffd23f", size: 120, y: 640 } },
      { type: "mirror", cue: "conductor,", face: false, hud: { text: "NO EXISTES", color: "#ff4d4d", size: 110, y: 1660 } },
      { type: "truckTop", cue: "puntos", zones: ["front", "right", "rear"], hud: { text: "PUNTOS CIEGOS", color: "#ff4d4d", size: 90, y: 1730 } },
      { type: "truckTop", cue: "1", zones: ["right"], moto: [787, 900], hit: true, hud: { text: "1 · COSTADO DERECHO", color: "#ffd23f", size: 72, y: 1730 } },
      { type: "truckTop", cue: "2", zones: ["rear"], moto: [540, 1495], hit: true, hud: { text: "2 · ATRÁS", color: "#ffd23f", size: 90, y: 1730 } },
      { type: "truckTop", cue: "3", zones: ["front"], moto: [540, 520], hit: true, hud: { text: "3 · ADELANTE", color: "#ffd23f", size: 90, y: 1730 } },
      { type: "truckTop", cue: "metes", turn: true, zones: ["right"], moto: [787, 900], hit: true, hud: { text: "¡TE LLEVA!", color: "#ff4d4d", size: 110, y: 1730 } },
      { type: "mirror", cue: "regla", face: true, hud: { text: "¿VES SU CARA?", color: "#3ee07a", size: 90, label: "EN SU ESPEJO", y: 1660 } },
      { type: "mirror", cue: "tampoco", face: false, hud: { text: "ÉL NO TE VE", color: "#ff4d4d", size: 100, y: 1660 } },
      { type: "truckTop", cue: "Pásalo", zones: ["right"], moto: [290, 0], pass: true, hud: { text: "PÁSALO RÁPIDO", color: "#3ee07a", size: 90, y: 1730 } },
      { type: "truckTop", cue: "derecha", turn: true, zones: ["right"], moto: [787, 900], hit: true, hud: { text: "NUNCA POR LA DERECHA", color: "#ff4d4d", size: 70, y: 1730 } },
      { type: "cta", cue: "Mándaselo", base: "truckTop", baseSc: { zones: ["front", "right", "rear"] } },
    ],
  },
  trampas_lluvia: {
    html: "escena_pro.html",
    slug: "reel13_3_trampas_lluvia_PRO",
    tempo: 1.1,
    previews: "auto",
    texto:
      "¿Sabías que en lluvia hay tres lugares donde tu moto se va al piso aunque vayas despacio? " +
      "Uno: las líneas blancas de la cebra. Mojada, esa pintura pierde hasta la mitad del agarre. " +
      "Si frenas encima, la llanta se barre. " +
      "Dos: las tapas de alcantarilla y las placas metálicas. Con agua son como jabón. " +
      "Pásalas derecho, sin frenar y sin acelerar. " +
      "Tres: los primeros minutos del aguacero. El agua levanta el aceite y la mugre del pavimento, " +
      "y la calle queda como una pista de patinaje. " +
      "Si es la primera lluvia del día, baja la velocidad. " +
      "Guárdalo y mándaselo al parcero que maneja en lluvia.",
    merge: [
      [["tres", "lugares"], "3 lugares"],
      [["uno"], "1"],
      [["dos"], "2"],
      [["tres"], "3"],
    ],
    scenes: [
      { type: "crash", hud: { text: "¡AL PISO!", color: "#ff4d4d", size: 110, y: 640 } },
      { type: "trio", cue: "3 lugares" },
      { type: "slip", cue: "1", hazard: "zebra", hud: { text: "1 · LA CEBRA", color: "#ffd23f", size: 100, y: 600 } },
      { type: "slip", cue: "pintura", hazard: "zebra", zoom: 0.03, hud: { from: 100, to: 50, unit: "%", color: "#ff8a3d", label: "DE AGARRE EN PINTURA MOJADA", y: 1560, speed: 0.7 } },
      { type: "slip", cue: "frenas", hazard: "zebra", slide: true, hud: { text: "¡SE BARRE!", color: "#ff4d4d", size: 110, y: 600 } },
      { type: "slip", cue: "2", hazard: "manhole", hud: { text: "2 · TAPAS METÁLICAS", color: "#ffd23f", size: 84, y: 600 } },
      { type: "slip", cue: "jabón", hazard: "manhole", slide: true, hud: { text: "COMO JABÓN", color: "#ff4d4d", size: 110, y: 600 } },
      { type: "slip", cue: "Pásalas", hazard: "manhole", safe: true, hud: { text: "DERECHO", color: "#3ee07a", size: 110, label: "SIN FRENAR · SIN ACELERAR", y: 1560 } },
      { type: "slip", cue: "3", hazard: "oil", hud: { text: "3 · PRIMEROS MINUTOS", color: "#ffd23f", size: 80, y: 600 } },
      { type: "wetTire", cue: "aceite", hud: { text: "ACEITE + AGUA", color: "#ff8a3d", size: 96, y: 1640 } },
      { type: "slip", cue: "pista", hazard: "oil", slide: true, hud: { text: "PISTA DE PATINAJE", color: "#8fc4ff", size: 86, y: 600 } },
      { type: "rearBrake", cue: "primera", pal: "rain", wet: true, gap: true, brake: false, hud: { text: "BAJA LA VELOCIDAD", color: "#3ee07a", size: 80, label: "PRIMERA LLUVIA DEL DÍA", y: 640 } },
      { type: "cta", cue: "Guárdalo", pal: "rain" },
    ],
  },
  frenado: {
    html: "escena_pro.html",
    slug: "reel11_frenado_lluvia_PRO",
    tempo: 1.08,
    previews: "auto",
    texto:
      "¿Sabías que a ochenta kilómetros por hora recorres veintidós metros antes de siquiera tocar el freno? " +
      "Mira. El carro de adelante frena en seco. " +
      "Tus ojos lo ven, tu cerebro reacciona y tu mano aprieta la manigueta. Eso tarda casi un segundo. " +
      "Y en ese segundo la moto sigue a ochenta: veintidós metros. " +
      "Pero con el piso mojado la llanta agarra menos, y necesitas otros cuarenta metros para detenerte. " +
      "En total, más de sesenta metros. Media cuadra entera. " +
      "Por eso, en lluvia, deja mínimo tres segundos de espacio. " +
      "Mándaselo al parcero que anda pegado al bómper.",
    merge: [
      [["ochenta", "kilómetros", "por", "hora"], "80 km/h"],
      [["veintidós"], "22"],
      [["ochenta"], "80"],
      [["cuarenta"], "40"],
      [["sesenta"], "60"],
      [["tres"], "3"],
    ],
    scenes: [
      { type: "sideRide", pal: "sunset", hud: { from: 0, to: 80, unit: "km/h", color: "#ffd23f", y: 640 } },
      { type: "rearBrake", cue: "Mira", pal: "dusk", hud: { text: "¡FRENÓ!", color: "#ff4d4d", size: 110, y: 620 } },
      { type: "xrayHand", cue: "ojos", zoom: 0.05, hud: { from: 0, to: 1, dec: 2, unit: "seg", color: "#ffd23f", label: "TIEMPO DE REACCIÓN", y: 1500, speed: 0.9 } },
      { type: "topDown", cue: "ese", car: false, segs: [{ m: 22, col: "#ffd23f", label: "22 m" }], zoom: 0.03, hud: { from: 0, to: 22, unit: "m", color: "#ffd23f", label: "SIN FRENAR NADA", y: 640, speed: 0.8 } },
      { type: "wetTire", cue: "mojado", hud: { text: "PISO MOJADO", color: "#8fc4ff", size: 96, y: 1640 } },
      { type: "topDown", cue: "otros", wet: true, car: true, fromM: 22, segs: [{ m: 22, col: "#ffd23f", label: "22 m" }, { m: 40, col: "#ff4d4d", label: "+40 m" }], zoom: 0.02, hud: { from: 22, to: 62, unit: "m", color: "#ff4d4d", label: "PARA DETENERTE", y: 1540, speed: 0.8 } },
      { type: "block", cue: "Media", hud: { text: "½ CUADRA", color: "#ff4d4d", size: 110, y: 640 } },
      { type: "rearBrake", cue: "lluvia", pal: "rain", wet: true, gap: true, brake: false, hud: { from: 0, to: 3, unit: "seg", color: "#3ee07a", label: "DE ESPACIO, MÍNIMO", y: 620, speed: 0.7 } },
      { type: "cta", cue: "Mándaselo", pal: "sunset" },
    ],
  },
  celular_v10: {
    html: "escena_pro.html",
    slug: "reel12_celular_manubrio_v10_PRO",
    tempo: 1.12,
    previews: "auto",
    texto:
      "¿Sabías que mirar el GPS dos segundos en moto es como manejar treinta y tres metros con los ojos cerrados? " +
      "A sesenta kilómetros por hora avanzas casi diecisiete metros cada segundo. " +
      "Bajas la mirada al celular, y en esos dos segundos el carro de adelante frena, o se te atraviesa un peatón. " +
      "Y tú ni lo viste. " +
      "Además, el celular en el manubrio te deja regalado en cualquier semáforo. " +
      "La solución es guardarlo en el bolsillo. " +
      "Con el intercomunicador V diez escuchas el GPS directo en el casco y contestas llamadas con un botón, sin soltar el manubrio. " +
      "El combo de dos te sale en noventa y nueve mil novecientos. Ojo: el envío no está incluido, se paga aparte según tu ciudad. Y pagas al recibir. " +
      "Comenta V diez y te cotizamos a tu ciudad.",
    merge: [
      [["treinta", "y", "tres"], "33"],
      [["sesenta", "kilómetros", "por", "hora"], "60 km/h"],
      [["diecisiete"], "17"],
      [["dos"], "2"],
      [["V", "diez"], "V10"],
      [["noventa", "y", "nueve", "mil", "novecientos"], "$99.900"],
    ],
    scenes: [
      { type: "pov", pal: "sunset" },
      { type: "pov", cue: "2", pal: "sunset", look: true, hud: { text: "2 seg", color: "#ffd23f", size: 120, y: 1680 } },
      { type: "topDown", cue: "como", blind: true, segs: [{ m: 33, col: "#b46bff", label: "33 m" }], zoom: 0.03, hud: { from: 0, to: 33, unit: "m", color: "#b46bff", label: "CON LOS OJOS CERRADOS", y: 640, speed: 0.8 } },
      { type: "sideRide", cue: "avanzas", pal: "dusk", hud: { from: 0, to: 17, unit: "m / seg", color: "#ffd23f", y: 1560 } },
      { type: "pov", cue: "Bajas", pal: "sunset", look: true, hud: { from: 0, to: 2, dec: 1, unit: "seg", color: "#ff4d4d", label: "SIN MIRAR LA VÍA", y: 1660, speed: 0.9 } },
      { type: "pov", cue: "frena", pal: "dusk", car: true, ped: true, phone: true, hud: { text: "¡CUIDADO!", color: "#ff4d4d", size: 110, y: 640 } },
      { type: "robo", cue: "Además", hud: { text: "TE LO ROBAN", color: "#ff4d4d", size: 100, y: 640 } },
      { type: "helmet", cue: "intercomunicador", hud: { text: "V10", color: "#3ee07a", size: 130, y: 1700 } },
      { type: "combo", cue: "combo", hud: { text: "$99.900", unit: "x2", color: "#ffd23f", label: "ENVÍO NO INCLUIDO · SE PAGA APARTE", y: 1450 } },
      { type: "combo", cue: "Ojo:", zoom: 0.02, hud: { text: "ENVÍO APARTE", color: "#ff8a3d", size: 104, label: "SEGÚN TU CIUDAD · PAGO AL RECIBIR", y: 1450 } },
      { type: "cta", cue: "Comenta", pal: "sunset" },
    ],
  },
};
Object.assign(SPECS, require("./specs_vectoriales.js")); // estilo vectorial aprobado (dic-2026)
Object.assign(SPECS, require("./specs_ads.js"));
Object.assign(SPECS, require("./specs_parrilla.js")); // parrilla 36–47 (escenas de pantalla completa)
Object.assign(SPECS, require("./specs_img.js")); // reels con imágenes de Gemini (dic-2026)
Object.assign(SPECS, require("./specs_toon.js")); 
Object.assign(SPECS, require("./specs_serie.js")); // serie con personajes El Parce y Don Rigo (dic-2026) // parrilla 48–59 estilo caricatura (dic-2026)
Object.assign(SPECS, require("./specs_s28.js")); // clásicos de la semana 28-dic → 3-ene

// Une palabras habladas en una sola palabra de subtítulo ("ochenta kilómetros por hora" → "80 km/h")
function applyMerges(words, merges) {
  if (!merges || !merges.length) return words;
  const n = (s) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]/g, "");
  const out = [];
  for (let i = 0; i < words.length; ) {
    let done = false;
    for (const [seq, display] of merges) {
      if (i + seq.length > words.length) continue;
      if (seq.every((w, j) => n(words[i + j].w) === n(w))) {
        const last = words[i + seq.length - 1];
        const lead = (words[i].w.match(/^[¿¡]+/) || [""])[0];
        const trail = (last.w.match(/[,.;:?!]+$/) || [""])[0];
        out.push({ w: lead + display + trail, s: words[i].s, e: last.e });
        i += seq.length;
        done = true;
        break;
      }
    }
    if (!done) out.push(words[i++]);
  }
  return out;
}

const ENV_PATH = path.resolve(BASE, "..", ".env");
const ELEVEN_VOICES = {
  adam: "pNInz6obpgDQGcFmaJgB",
  brian: "nPczCjzI2devNBz1zQrb",
  liam: "TX3LPaxmHKxFdv7VOQHJ",
  eric: "cjVigY5qzO86Huf0OWal",
  roger: "CwhRBWXzGAHq8TQ4Fs17",
};

function readEnvKey(name) {
  if (process.env[name]) return process.env[name].trim();
  if (!fs.existsSync(ENV_PATH)) return "";
  const m = fs.readFileSync(ENV_PATH, "utf8").match(new RegExp(`^${name}=(.+)$`, "m"));
  return m ? m[1].trim() : "";
}

function alignmentToWords(alignment) {
  const { characters, character_start_times_seconds: starts, character_end_times_seconds: ends } = alignment;
  const words = [];
  let buf = "";
  let ws = null;
  let we = null;
  for (let i = 0; i < characters.length; i++) {
    const ch = characters[i];
    if (/\s/.test(ch)) {
      if (buf) {
        words.push({ w: buf, s: ws, e: we });
        buf = "";
        ws = null;
        we = null;
      }
    } else {
      if (ws === null) ws = starts[i];
      we = ends[i];
      buf += ch;
    }
  }
  if (buf) words.push({ w: buf, s: ws, e: we });
  return words;
}

async function generarAudioElevenLabs(mp3Path, jsonPath, apiKey, voiceArg, texto) {
  const voiceId = ELEVEN_VOICES[(voiceArg || "adam").toLowerCase()] || voiceArg || ELEVEN_VOICES.adam;
  const res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voiceId}/with-timestamps`, {
    method: "POST",
    headers: { "xi-api-key": apiKey, "Content-Type": "application/json" },
    body: JSON.stringify({
      text: texto,
      model_id: "eleven_multilingual_v2",
      voice_settings: { stability: 0.45, similarity_boost: 0.78, style: 0.25, use_speaker_boost: true },
    }),
  });
  if (!res.ok) throw new Error(`ElevenLabs ${res.status}: ${await res.text()}`);
  const data = await res.json();
  fs.writeFileSync(mp3Path, Buffer.from(data.audio_base64, "base64"));
  const words = alignmentToWords(data.alignment);
  const dur = parseFloat(
    execFileSync("ffprobe", [
      "-v", "error", "-show_entries", "format=duration",
      "-of", "default=noprint_wrappers=1:nokey=1", mp3Path,
    ]).toString().trim()
  );
  const out = { dur, words };
  fs.writeFileSync(jsonPath, JSON.stringify(out));
  return out;
}


// Voz Azure Speech (plan gratis F0: 500.000 caracteres/mes, uso comercial permitido).
// Voces colombianas: es-CO-GonzaloNeural (hombre) y es-CO-SalomeNeural (mujer).
async function generarAudioAzure(mp3Path, jsonPath, key, region, voice, texto, rate) {
  const sdk = require("microsoft-cognitiveservices-speech-sdk");
  const cfg = sdk.SpeechConfig.fromSubscription(key, region);
  cfg.speechSynthesisOutputFormat = sdk.SpeechSynthesisOutputFormat.Audio24Khz96KBitRateMonoMp3;
  const esc = (t) => t.replace(/&/g, "y").replace(/</g, "").replace(/>/g, "");
  const ssml = `<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="es-CO"><voice name="${voice}"><prosody rate="${rate || "+6%"}">${esc(texto)}</prosody></voice></speak>`;
  const synth = new sdk.SpeechSynthesizer(cfg, null);
  const words = [];
  synth.wordBoundary = (_s, e) => {
    if (e.boundaryType !== sdk.SpeechSynthesisBoundaryType.Word) return;
    let w = ssml.substr(e.textOffset, e.wordLength);
    let j = e.textOffset + e.wordLength;
    while (j < ssml.length && /[,.;:?!]/.test(ssml[j])) w += ssml[j++];
    let i = e.textOffset - 1; let lead = "";
    while (i >= 0 && /[¿¡]/.test(ssml[i])) lead = ssml[i--] + lead;
    const st = e.audioOffset / 1e7;
    words.push({ w: lead + w, s: st, e: st + e.duration / 1e7 });
  };
  const result = await new Promise((res, rej) => synth.speakSsmlAsync(ssml, (r) => { synth.close(); res(r); }, (err) => { synth.close(); rej(new Error(err)); }));
  if (result.reason !== sdk.ResultReason.SynthesizingAudioCompleted) throw new Error("Azure TTS: " + (result.errorDetails || result.reason));
  fs.writeFileSync(mp3Path, Buffer.from(result.audioData));
  const dur = parseFloat(execFileSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "default=noprint_wrappers=1:nokey=1", mp3Path]).toString().trim());
  const out = { dur, words };
  fs.writeFileSync(jsonPath, JSON.stringify(out));
  return out;
}

// Voz Gemini TTS (voz "Puck" con acento paisa, elegida por el dueño el 9-dic).
// Gemini no da tiempos por palabra: se transcribe el audio con Azure Speech (STT, plan F0)
// y se alinean las palabras del guion con las reconocidas. Si la voz improvisa o se salta
// palabras, se repite (máx. 3 intentos) y se queda el mejor.
const normW = (w) => w.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9ñ]/g, "");
const silabas = (w) => Math.max(1, (w.toLowerCase().match(/[aeiouáéíóúü]+/g) || []).length);

async function azureSTTWords(wavPath, key, region) {
  // Fast transcription REST (el WebSocket del SDK falla con 1006 en esta red)
  let r = "", j = {};
  for (let intento = 1; intento <= 8; intento++) { // el plan gratis (F0) limita las llamadas: si responde 429, espera y reintenta
    r = execFileSync("curl", ["-sS", "-m", "120", "-H", `Ocp-Apim-Subscription-Key: ${key}`,
      "-F", `audio=@${wavPath}`, "--form-string", 'definition={"locales":["es-CO"]}',
      `https://${region}.api.cognitive.microsoft.com/speechtotext/transcriptions:transcribe?api-version=2024-11-15`]).toString();
    j = JSON.parse(r);
    if (j.phrases || !/"429"|rate limit/i.test(r)) break;
    const espera = 15 + intento * 10 + Math.floor(Math.random() * 10); console.log(`   Azure STT ocupado (429), reintento ${intento} en ${espera} s`);
    execFileSync("sleep", [String(espera)]);
  }
  if (!j.phrases) throw new Error("Azure STT: " + r.slice(0, 200));
  const out = [];
  for (const ph of j.phrases) for (const w of ph.words || []) out.push({ w: w.text, s: w.offsetMilliseconds / 1000, e: (w.offsetMilliseconds + w.durationMilliseconds) / 1000 });
  return out;
}

// Alinea los tokens del guion con las palabras reconocidas (LCS) e interpola los que no casan.
function alinearGuion(texto, rec, dur) {
  const toks = texto.split(/\s+/).filter(Boolean);
  const a = toks.map(normW), b = rec.map((r) => normW(r.w));
  const n = a.length, m = b.length;
  const L = Array.from({ length: n + 1 }, () => new Int16Array(m + 1));
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--)
    L[i][j] = a[i] && a[i] === b[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
  const t = new Array(n).fill(null);
  let i = 0, j = 0, matched = 0;
  while (i < n && j < m) {
    if (a[i] && a[i] === b[j]) { t[i] = { s: rec[j].s, e: rec[j].e }; matched++; i++; j++; }
    else if (L[i + 1][j] >= L[i][j + 1]) i++; else j++;
  }
  // Interpola huecos entre anclas por sílabas
  let k = 0;
  while (k < n) {
    if (t[k]) { k++; continue; }
    let f = k; while (f < n && !t[f]) f++;
    const ini = k > 0 ? t[k - 1].e : 0;
    const fin = f < n ? t[f].s : dur;
    const pesos = toks.slice(k, f).map(silabas); const tot = pesos.reduce((x, y) => x + y, 0);
    let c = ini;
    for (let q = k; q < f; q++) { const d = ((fin - ini) * pesos[q - k]) / tot; t[q] = { s: c, e: c + d }; c += d; }
    k = f;
  }
  const words = toks.map((w, q) => ({ w, s: t[q].s, e: t[q].e }));
  return { words, score: matched / Math.max(1, n), extra: m - matched };
}

let SPEC_MAX_EXTRA = 0, SPEC_VOZ = null;
async function generarAudioGemini(mp3Path, jsonPath, key, voice, texto, azureKey, azureRegion) {
  const perfil = (SPEC_VOZ && SPEC_VOZ.perfil) || "Motociclista joven de Medellín, Colombia. Acento paisa marcado.";
  const estilo = (SPEC_VOZ && SPEC_VOZ.estilo) || "reel viral, energético, cercano, como un parcero contando un truco. Ritmo: rápido.";
  const prompt = "# PERFIL\n" + perfil + "\n" +
    "# NOTAS DEL DIRECTOR\nEstilo: " + estilo + "\n" +
    "Lee en voz alta EXACTAMENTE el texto de TRANSCRIPCIÓN, palabra por palabra: no agregues, quites ni cambies palabras.\n" +
    "# TRANSCRIPCIÓN\n" + texto;
  const model = readEnvKey("GEMINI_TTS_MODEL") || "gemini-3.8-flash-tts";
  let best = null;
  for (let intento = 1; intento <= 6; intento++) {
    const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
      method: "POST", headers: { "Content-Type": "application/json", "x-goog-api-key": key },
      body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }],
        generationConfig: { responseModalities: ["AUDIO"], speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: voice } } } } }),
    });
    const j = await r.json();
    const parte = r.ok && ((j.candidates && j.candidates[0] && j.candidates[0].content && j.candidates[0].content.parts) || []).find((p) => p.inlineData);
    if (!parte) { console.log(`    Gemini intento ${intento}: ${JSON.stringify(j).slice(0, 200)}`); await new Promise((s) => setTimeout(s, 4000 * intento)); continue; }
    const buf = Buffer.from(parte.inlineData.data, "base64");
    const raw = mp3Path + `.try${intento}.raw`, wav = mp3Path + `.try${intento}.wav`, wav16 = mp3Path + `.try${intento}_16k.wav`;
    fs.writeFileSync(raw, buf);
    const entrada = buf.slice(0, 4).toString() === "RIFF" ? ["-i", raw] : ["-f", "s16le", "-ar", "24000", "-ac", "1", "-i", raw];
    execFileSync("ffmpeg", ["-y", "-loglevel", "error", ...entrada, "-af", "silenceremove=start_periods=1:start_threshold=-42dB,areverse,silenceremove=start_periods=1:start_threshold=-42dB,areverse,apad=pad_dur=0.25", "-ar", "24000", "-ac", "1", wav]);
    execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", wav, "-ar", "16000", "-ac", "1", "-c:a", "pcm_s16le", wav16]);
    fs.unlinkSync(raw);
    const dur = parseFloat(execFileSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "default=noprint_wrappers=1:nokey=1", wav]).toString().trim());
    const rec = await azureSTTWords(wav16, azureKey, azureRegion);
    fs.unlinkSync(wav16);
    const al = alinearGuion(texto, rec, dur);
    // Si leyó las notas del director en voz alta, se descarta sí o sí
    const fuga = rec.some((w) => /transcripci|director|perfil|acento|ritmo/.test(normW(w.w))) && !/transcripci|director|acento|ritmo/.test(normW(texto));
    if (fuga || al.extra > (SPEC_MAX_EXTRA || 8)) { console.log(`    Gemini intento ${intento}: ${dur.toFixed(1)}s · descartado (${fuga ? "leyó la instrucción" : "palabras de más " + al.extra})`); fs.unlinkSync(wav); continue; }
    console.log(`    Gemini intento ${intento}: ${dur.toFixed(1)}s · casan ${(al.score * 100).toFixed(0)}% · palabras de más ${al.extra}`);
    if (!best || al.score - al.extra * 0.03 > best.score - best.extra * 0.03) { if (best) fs.unlinkSync(best.wav); best = { ...al, dur, wav }; }
    else fs.unlinkSync(wav);
    if (al.score >= 0.92 && al.extra <= 2) break;
  }
  if (!best) throw new Error("Gemini TTS: ningún intento limpio");
  execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", best.wav, "-b:a", "192k", mp3Path]);
  fs.unlinkSync(best.wav);
  const out = { dur: best.dur, words: best.words, match: best.score, extra: best.extra };
  fs.writeFileSync(jsonPath, JSON.stringify(out));
  return out;
}

function generarAudioEdgeTTS(mp3Path, jsonPath, texto) {
  const py = `
import asyncio, json, subprocess, edge_tts
text = ${JSON.stringify(texto)}
async def go():
    comm = edge_tts.Communicate(text, "es-MX-JorgeNeural", rate="+6%", pitch="-3Hz", boundary="WordBoundary")
    words = []
    with open(${JSON.stringify(mp3Path)}, "wb") as f:
        async for ch in comm.stream():
            if ch["type"] == "audio": f.write(ch["data"])
            elif ch["type"] == "WordBoundary":
                s = ch["offset"] / 1e7
                words.append({"w": ch["text"], "s": s, "e": s + ch["duration"] / 1e7})
    return words
words = asyncio.run(go())
dur = float(subprocess.check_output(["ffprobe","-v","error","-show_entries","format=duration","-of","default=noprint_wrappers=1:nokey=1",${JSON.stringify(mp3Path)}]).decode().strip())
open(${JSON.stringify(jsonPath)}, "w").write(json.dumps({"dur": dur, "words": words}, ensure_ascii=False))
`;
  execFileSync("python3", ["-c", py], { stdio: "inherit" });
  return JSON.parse(fs.readFileSync(jsonPath, "utf8"));
}

function groupWords(words) {
  // Agrupación inteligente por pausas naturales (>0.22s), signos y máx 3 palabras / 22 chars
  const CONECTORES = new Set(["el", "la", "los", "las", "de", "del", "en", "a", "y", "o", "que", "es", "por", "con", "un", "una", "tu", "al", "se", "te", "su"]);
  const groups = [];
  let cur = [];
  let chars = 0;

  for (let i = 0; i < words.length; i++) {
    const w = words[i];
    const prev = cur[cur.length - 1];
    const gap = prev ? w.s - prev.e : 0;
    const prevEndPunct = prev && /[,.;:?!]$/.test(prev.w);
    const shouldBreak =
      cur.length >= 3 ||
      (cur.length >= 2 && chars + w.w.length > 22) ||
      (cur.length > 0 && (gap > 0.22 || prevEndPunct));

    if (shouldBreak) {
      // Evitar dejar un conector corto huérfano al final del bloque anterior
      if (cur.length >= 2 && CONECTORES.has(cur[cur.length - 1].w.toLowerCase().replace(/[^a-záéíóúñ]/g, ""))) {
        const moved = cur.pop();
        groups.push({ words: cur, s: cur[0].s, e: cur[cur.length - 1].e });
        cur = [moved, w];
        chars = moved.w.length + w.w.length;
      } else {
        groups.push({ words: cur, s: cur[0].s, e: cur[cur.length - 1].e });
        cur = [w];
        chars = w.w.length;
      }
    } else {
      cur.push(w);
      chars += w.w.length;
    }
  }
  if (cur.length) groups.push({ words: cur, s: cur[0].s, e: cur[cur.length - 1].e });
  return groups;
}


// ── SFX sintetizados con ffmpeg (sin descargas ni licencias) ──
const SFX_DEFS = {
  whoosh: "anoisesrc=d=0.42:c=pink:a=0.9,highpass=f=350,lowpass=f=5200,afade=t=in:d=0.24:curve=exp,afade=t=out:st=0.24:d=0.18,volume=1.6",
  impact: "aevalsrc='0.95*sin(2*PI*(45+140*exp(-t*22))*t)*exp(-t*5.5)+0.35*(random(0)*2-1)*exp(-t*30)':d=0.9",
  click: "aevalsrc='0.6*sin(2*PI*2400*t)*exp(-t*120)+0.3*(random(1)*2-1)*exp(-t*200)':d=0.06",
  pop: "aevalsrc='0.8*sin(2*PI*(500+900*exp(-t*40))*t)*exp(-t*28)':d=0.18",
  ding: "aevalsrc='0.45*sin(2*PI*1318*t)*exp(-t*4)+0.3*sin(2*PI*1976*t)*exp(-t*5)':d=0.9",
  buzz: "aevalsrc='0.35*(sgn(sin(2*PI*110*t))+0.6*sgn(sin(2*PI*117*t)))*exp(-t*3)':d=0.5",
  tick: "aevalsrc='0.55*sin(2*PI*1700*t)*exp(-t*90)':d=0.06",
  riser: "aevalsrc='0.35*sin(2*PI*(180+700*t*t)*t)*(t/1.1)+0.15*(random(2)*2-1)*(t/1.1)':d=1.1,highpass=f=150",
  glitch: "aevalsrc='0.4*sgn(sin(2*PI*(80+100*mod(floor(t*40),5))*t))*exp(-t*6)':d=0.3,lowpass=f=3000",
  skid: "anoisesrc=d=0.9:c=white:a=0.6,bandpass=f=2600:width_type=h:w=900,afade=t=in:d=0.05,afade=t=out:st=0.4:d=0.5",
  cash: "aevalsrc='0.5*sin(2*PI*2093*t)*exp(-t*10)+0.4*sin(2*PI*2637*(t-0.08))*exp(-(t-0.08)*9)*gte(t,0.08)':d=0.7",
  bed: "aevalsrc='0.9*sin(2*PI*(48+110*exp(-mod(t,0.6)*28))*mod(t,0.6))*exp(-mod(t,0.6)*9)+0.12*(random(3)*2-1)*exp(-mod(t+0.3,0.6)*70)+0.07*(random(4)*2-1)*exp(-mod(t+0.15,0.3)*90)':d=9.6,lowpass=f=9000",
};
function ensureSfx() {
  fs.mkdirSync(SFX_DIR, { recursive: true });
  for (const [name, src] of Object.entries(SFX_DEFS)) {
    const out = path.join(SFX_DIR, `${name}.wav`);
    if (fs.existsSync(out)) continue;
    execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-f", "lavfi", "-i", src, "-ar", "48000", "-ac", "1", out]);
  }
}
// Mezcla voz + base rítmica (con ducking) + SFX en sus tiempos y reemplaza el audio del MP4
function mixAudio(videoPath, voicePath, dur, events, outPath, bed) {
  ensureSfx();
  const bedName = (bed && bed.file) || "bed.wav", bedVol = (bed && bed.vol) || 0.22;
  const args = ["-y", "-loglevel", "error", "-i", videoPath, "-i", voicePath, "-stream_loop", "-1", "-i", path.join(SFX_DIR, bedName)];
  events.forEach(([name]) => args.push("-i", path.join(SFX_DIR, `${name}.wav`)));
  const f = [];
  f.push(`[1:a]aresample=48000,asplit=2[v][vsc]`);
  f.push(`[2:a]atrim=0:${dur.toFixed(2)},volume=${bedVol},afade=t=out:st=${Math.max(0, dur - 1.2).toFixed(2)}:d=1.2[bedraw]`);
  f.push(`[bedraw][vsc]sidechaincompress=threshold=0.02:ratio=6:attack=20:release=300[bed]`);
  const labels = ["[v]", "[bed]"];
  events.forEach(([, t, g], i) => {
    const ms = Math.max(0, Math.round(t * 1000));
    f.push(`[${i + 3}:a]adelay=${ms}|${ms},volume=${g}[s${i}]`);
    labels.push(`[s${i}]`);
  });
  f.push(`${labels.join("")}amix=inputs=${labels.length}:normalize=0:duration=first,alimiter=limit=0.95[aout]`);
  args.push("-filter_complex", f.join(";"), "-map", "0:v", "-map", "[aout]", "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-ar", "48000", "-shortest", "-movflags", "+faststart", outPath);
  execFileSync("ffmpeg", args);
}

async function main() {
  const specFlag = (process.argv.find((a) => a.startsWith("--spec=")) || "").split("=")[1] || "q58";
  const specJson = (process.argv.find((a) => a.startsWith("--spec-json=")) || "").split("=")[1]; // spec suelto (lo usa armar_dialogo.js)
  const SPEC = specJson ? JSON.parse(fs.readFileSync(path.join(__dirname, specJson), "utf8")) : (SPECS[specFlag] || SPECS.q58); SPEC_MAX_EXTRA = SPEC.maxExtra || 0; SPEC_VOZ = SPEC.voz || null;
  const voiceFlag = (process.argv.find((a) => a.startsWith("--voice=")) || "").split("=")[1] || "adam";
  const slugFlag = (process.argv.find((a) => a.startsWith("--slug=")) || "").split("=")[1];
  const slug = slugFlag || SPEC.slug;

  fs.mkdirSync(RENDER_DIR, { recursive: true });
  const mp3Path = path.join(RENDER_DIR, `${slug}.mp3`);
  const tsPath = path.join(RENDER_DIR, `${slug}_words.json`);
  const mp4Path = path.join(RENDER_DIR, `${slug}.mp4`);

  const elevenKey = readEnvKey("ELEVENLABS_API_KEY");
  const azureKey = readEnvKey("AZURE_SPEECH_KEY");
  const azureRegion = readEnvKey("AZURE_SPEECH_REGION") || "eastus";
  const geminiKey = readEnvKey("GEMINI_TTS_KEY");
  if (SPEC.audioFrom && !fs.existsSync(mp3Path)) { // reusar la voz ya grabada de otro reel (0 créditos)
    const src = path.join(RENDER_DIR, SPEC.audioFrom);
    if (fs.existsSync(src + ".mp3") && fs.existsSync(src + "_words.json")) { fs.copyFileSync(src + ".mp3", mp3Path); fs.copyFileSync(src + "_words.json", tsPath); }
  }
  const reuseAudio = process.argv.includes("--reuse-audio") && fs.existsSync(mp3Path) && fs.existsSync(tsPath);
  let audioData;
  if (reuseAudio) {
    console.log("1/3 Reutilizando audio y timestamps existentes (0 créditos)...");
    audioData = JSON.parse(fs.readFileSync(tsPath, "utf8"));
  } else if (geminiKey && azureKey && (voiceFlag.startsWith("gemini") || !elevenKey)) {
    const v = voiceFlag.includes(":") ? voiceFlag.slice(voiceFlag.indexOf(":") + 1) : "Puck";
    console.log(`1/3 Generando audio con Gemini (${v}) + tiempos con Azure STT...`);
    audioData = await generarAudioGemini(mp3Path, tsPath, geminiKey, v, SPEC.texto, azureKey, azureRegion);
  } else if (voiceFlag.startsWith("azure") || (!elevenKey && azureKey)) {
    const v = voiceFlag.includes(":") ? voiceFlag.slice(voiceFlag.indexOf(":") + 1) : "es-CO-GonzaloNeural";
    console.log(`1/3 Generando audio con Azure (${v}) + timestamps...`);
    audioData = await generarAudioAzure(mp3Path, tsPath, azureKey, azureRegion, v, SPEC.texto, SPEC.azureRate);
  } else if (elevenKey && voiceFlag !== "edge") {
    console.log(`1/3 Generando audio con ElevenLabs (${voiceFlag}) + timestamps...`);
    try {
      audioData = await generarAudioElevenLabs(mp3Path, tsPath, elevenKey, voiceFlag, SPEC.texto);
    } catch (e) {
      if (!azureKey || !/quota|401|429/.test(String(e.message))) throw e;
      console.log("    ElevenLabs sin créditos → uso Azure (es-CO-GonzaloNeural)");
      audioData = await generarAudioAzure(mp3Path, tsPath, azureKey, azureRegion, "es-CO-GonzaloNeural", SPEC.texto, SPEC.azureRate);
    }
  } else {
    console.log("1/3 Generando audio (es-MX-JorgeNeural) + timestamps...");
    audioData = generarAudioEdgeTTS(mp3Path, tsPath, SPEC.texto);
  }
  if (process.argv.includes("--solo-voz")) { console.log(`VOZ ✅ ${mp3Path} (${audioData.dur.toFixed(1)}s)`); process.exit(0); } // solo la voz (para armar diálogos)
  let { dur } = audioData;
  let audioIn = mp3Path;
  const tempo = parseFloat((process.argv.find((a) => a.startsWith("--tempo=")) || "").split("=")[1]) || SPEC.tempo || 1;
  let rawWords = audioData.words;
  if (tempo !== 1) {
    audioIn = path.join(RENDER_DIR, `${slug}_x${tempo}.mp3`);
    execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", mp3Path, "-filter:a", `atempo=${tempo}`, audioIn]);
    dur = dur / tempo;
    rawWords = rawWords.map((w) => ({ ...w, s: w.s / tempo, e: w.e / tempo })); // conserva "quien" (diálogos)
    console.log(`    Voz acelerada x${tempo} → ${dur.toFixed(1)}s`);
  }
  const words = applyMerges(rawWords, SPEC.merge);
  const groups = groupWords(words);
  const totalFrames = Math.ceil(dur * FPS);
  console.log(`    Audio listo: ${dur.toFixed(2)}s | ${words.length} palabras | ${totalFrames} frames animados`);

  console.log("2/3 Abriendo Google Chrome headless y renderizando animación 2D real...");
  const browser = await chromium.launch({
    executablePath: CHROME_PATH,
    headless: true,
    args: ["--no-sandbox", "--disable-gpu-sandbox", "--allow-file-access-from-files"],
  });
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  await page.goto("file://" + path.join(BASE, SPEC.html), { waitUntil: "load" });
  const imgs = [...new Set((SPEC.scenes || []).flatMap((sc) => [sc.img, sc.baseSc && sc.baseSc.img]).filter(Boolean))];
  if (imgs.length || SPEC.html === "escena_toon.html") await page.evaluate((l) => window.preloadImgs && window.preloadImgs(l), imgs); // toon: siempre (carga ASSETS, p. ej. fotos reales del producto)

  // Guardar previews PNG directo desde el canvas
  const previews = SPEC.previews === "auto"
    ? (await page.evaluate(({ dur, groups, spec }) => window.sceneMids(dur, groups, spec), { dur, groups, spec: SPEC }))
        .map(([lbl, t], i) => [String(i + 1).padStart(2, "0") + "_" + lbl, t / dur])
    : SPEC.previews;
  const gridN = parseInt((process.argv.find((a) => a.startsWith("--grid=")) || "").split("=")[1] || "0", 10);
  if (gridN) { previews.length = 0; for (let i = 0; i < gridN; i++) previews.push(["g" + String(i).padStart(2, "0"), (i + 0.5) / gridN]); }
  for (const [lbl, frac] of (process.argv.includes("--cover-only") ? [] : previews)) {
    const b64 = await page.evaluate(
      ({ t, dur, groups, spec }) => {
        window.renderAt(t, dur, groups, spec);
        return document.getElementById("c").toDataURL("image/png").split(",")[1];
      },
      { t: dur * frac, dur, groups, spec: SPEC }
    );
    fs.writeFileSync(path.join(RENDER_DIR, `${slug}_${lbl}.png`), Buffer.from(b64, "base64"));
  }

  if (SPEC.cover) {
    const cb64 = await page.evaluate(({ t, dur, groups, spec }) => {
      window.renderAt(t, dur, groups, spec, { cover: true });
      return document.getElementById("c").toDataURL("image/jpeg", 0.93).split(",")[1];
    }, { t: await page.evaluate(({ dur, groups, spec }) => window.coverTime(dur, groups, spec), { dur, groups, spec: SPEC }), dur, groups, spec: SPEC });
    fs.writeFileSync(path.join(RENDER_DIR, `${slug}_cover.jpg`), Buffer.from(cb64, "base64"));
    console.log(`    Portada ✅ ${slug}_cover.jpg`);
  }

  if (process.argv.includes("--previews-only") || process.argv.includes("--cover-only")) {
    await browser.close();
    console.log(`PREVIEWS ✅ ${previews.length} PNG en ${RENDER_DIR} (${slug}_*.png)`);
    return;
  }

  const useSfx = !process.argv.includes("--no-sfx");
  const rawMp4 = path.join(RENDER_DIR, `${slug}_raw.mp4`);
  const sfxEvents = useSfx ? await page.evaluate(({ dur, groups, spec }) => window.scenePlan(dur, groups, spec), { dur, groups, spec: SPEC }) : [];
  const ff = spawn("ffmpeg", [
    "-y", "-loglevel", "error",
    "-f", "image2pipe", "-vcodec", "mjpeg", "-r", String(FPS), "-i", "-",
    "-i", audioIn,
    "-c:v", "libx264", "-preset", "veryfast", "-crf", "20", "-pix_fmt", "yuv420p",
    "-c:a", "aac", "-b:a", "192k",
    "-shortest", "-movflags", "+faststart",
    useSfx ? rawMp4 : mp4Path,
  ]);
  ff.stdin.on("error", () => {});

  for (let fi = 0; fi < totalFrames; fi++) {
    const t = fi / FPS;
    const b64 = await page.evaluate(
      ({ t, dur, groups, spec }) => {
        window.renderAt(t, dur, groups, spec);
        return document.getElementById("c").toDataURL("image/jpeg", 0.92).split(",")[1];
      },
      { t, dur, groups, spec: SPEC }
    );
    const buf = Buffer.from(b64, "base64");
    if (!ff.stdin.writable) break;
    if (!ff.stdin.write(buf)) {
      await new Promise((r) => ff.stdin.once("drain", r));
    }
    if (fi % 120 === 0) console.log(`    frame ${fi}/${totalFrames} (${Math.round((fi / totalFrames) * 100)}%)`);
  }

  ff.stdin.end();
  const code = await new Promise((resolve) => ff.on("close", resolve));
  await browser.close();

  if (code !== 0) {
    console.error("FFmpeg error code:", code);
    process.exit(1);
  }
  if (useSfx) {
    console.log(`    Mezclando voz + base + ${sfxEvents.length} efectos de sonido...`);
    mixAudio(rawMp4, audioIn, dur, sfxEvents, mp4Path, SPEC.bed);
    fs.unlinkSync(rawMp4);
  }
  const mb = (fs.statSync(mp4Path).size / (1024 * 1024)).toFixed(2);
  console.log(`3/3 LISTO ANIMADO ✅ ${mp4Path} (${mb} MB · ${dur.toFixed(1)}s)`);
}

main().catch((e) => { console.error(e); process.exit(1); });
