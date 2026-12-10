#!/usr/bin/env python3
"""
Generador de Reels 2D por código — BikerPro
===========================================
Produce videos verticales 1080x1920 (30 fps) estilo educativo viral:
  - Voz neuronal colombiana (edge-tts: es-CO-GonzaloNeural) con timestamps por palabra
  - Layout 30/70: tercio superior carbón (#0B1014) con subtítulos karaoke palabra por palabra
  - Tarjeta inferior 70% con escenas 2D vectoriales animadas + badges + portadas de 2 colores
  - Exporta .mp4 H.264 yuv420p listo para Instagram Reels / TikTok / Meta Ads

Uso:
  python3 reels/generar_reel.py
"""
import asyncio
import json
import math
import os
import subprocess
import sys
from PIL import Image, ImageDraw, ImageFont
import edge_tts

W, H = 1080, 1920
FPS = 24
VOICE = "es-CO-GonzaloNeural"
RATE = "+8%"

# Paleta inspirada en el formato viral 2D
BG_DARK = (11, 16, 20)
CARD_BG = (22, 30, 38)
ASPHALT = (68, 77, 89)
GRASS = (54, 88, 52)
WHITE = (255, 255, 255)
GRAY_TXT = (148, 163, 184)
ORANGE = (245, 158, 11)
RED = (225, 56, 45)
GREEN = (34, 197, 94)
CYAN = (56, 189, 248)
YELLOW = (234, 179, 8)
DARK_LINE = (30, 41, 59)

OUT_DIR = os.path.dirname(os.path.abspath(__file__))
RENDER_DIR = os.path.join(OUT_DIR, "renders")
os.makedirs(RENDER_DIR, exist_ok=True)

REEL_PROTOTIPO = {
    "slug": "reel05_viento_casco_q58",
    "portada_top": "A 80 km/h el viento",
    "portada_bot": "TE DEJA SORDO",
    "texto": (
        "¿Por qué a más de 80 kilómetros por hora el ruido del viento en el casco "
        "no te deja oír ni a tu parrillero? "
        "Cuando pasas de 80 por hora, el aire choca contra el casco y genera turbulencias "
        "de hasta 95 decibeles, más duro que una licuadora pegada al oído. "
        "Por eso tienes que voltear la cabeza y gritar para hablar, "
        "quitando la vista de la vía por dos segundos peligrosísimos. "
        "La solución no es gritar más fuerte: es usar un intercomunicador con reducción de ruido "
        "que filtra el viento y te pasa la voz y el GPS directo al oído. "
        "Con el Q58 Max hablas casco a casco hasta un kilómetro, con luz LED "
        "y pago contra entrega en toda Colombia. "
        "Comenta Q58 o escríbenos al link del perfil."
    ),
}


def load_font(size, bold=True):
    candidates = (
        [
            "/System/Library/Fonts/Supplemental/Arial Bold.ttf",
            "/System/Library/Fonts/HelveticaNeue.ttc",
            "/System/Library/Fonts/SFNS.ttf",
            "/Library/Fonts/Arial Bold.ttf",
        ]
        if bold
        else [
            "/System/Library/Fonts/Supplemental/Arial.ttf",
            "/System/Library/Fonts/HelveticaNeue.ttc",
        ]
    )
    for p in candidates:
        if os.path.exists(p):
            try:
                return ImageFont.truetype(p, size)
            except Exception:
                pass
    return ImageFont.load_default()


F_PORTADA_1 = load_font(74, True)
F_PORTADA_2 = load_font(94, True)
F_SUB = load_font(66, True)
F_BADGE = load_font(38, True)
F_BADGE_SM = load_font(30, True)
F_BIG = load_font(86, True)
F_MED = load_font(46, True)
F_BRAND = load_font(34, True)


async def synth_voice(text, mp3_path):
    """Genera audio colombiano + lista de palabras con tiempos (start_s, end_s, word)."""
    comm = edge_tts.Communicate(text, VOICE, rate=RATE, boundary="WordBoundary")
    words = []
    with open(mp3_path, "wb") as f:
        async for chunk in comm.stream():
            if chunk["type"] == "audio":
                f.write(chunk["data"])
            elif chunk["type"] == "WordBoundary":
                start_s = chunk["offset"] / 1e7
                dur_s = chunk["duration"] / 1e7
                words.append({"w": chunk["text"], "s": start_s, "e": start_s + dur_s})
    return words


def probe_duration(mp3_path):
    out = subprocess.check_output(
        [
            "ffprobe",
            "-v",
            "error",
            "-show_entries",
            "format=duration",
            "-of",
            "default=noprint_wrappers=1:nokey=1",
            mp3_path,
        ]
    ).decode().strip()
    return float(out)


def group_words(words, per_group=4):
    groups = []
    for i in range(0, len(words), per_group):
        chunk = words[i : i + per_group]
        if not chunk:
            continue
        groups.append({"words": chunk, "s": chunk[0]["s"], "e": chunk[-1]["e"]})
    return groups


def draw_centered_text(draw, y, text, font, fill, shadow=True):
    bbox = draw.textbbox((0, 0), text, font=font)
    tw = bbox[2] - bbox[0]
    x = (W - tw) // 2
    if shadow:
        draw.text((x + 3, y + 3), text, font=font, fill=(0, 0, 0))
    draw.text((x, y), text, font=font, fill=fill)


def draw_pill(draw, cx, cy, text, font, bg, fg=WHITE, pad_x=28, pad_y=14, outline=None):
    bbox = draw.textbbox((0, 0), text, font=font)
    tw, th = bbox[2] - bbox[0], bbox[3] - bbox[1]
    x1, y1 = cx - tw // 2 - pad_x, cy - th // 2 - pad_y
    x2, y2 = cx + tw // 2 + pad_x, cy + th // 2 + pad_y
    draw.rounded_rectangle([x1, y1, x2, y2], radius=22, fill=bg, outline=outline, width=3 if outline else 0)
    draw.text((cx - tw // 2, cy - th // 2 - 4), text, font=font, fill=fg)


def draw_karaoke(draw, t, groups, portada_top, portada_bot):
    # Portada en los primeros 1.9 segundos
    if t < 1.9:
        draw_pill(draw, W // 2, 115, "BIKERPRO · CIENCIA EN RUTA", F_BADGE_SM, (30, 41, 59), ORANGE, pad_x=24, pad_y=10)
        draw_centered_text(draw, 195, portada_top, F_PORTADA_1, WHITE)
        draw_centered_text(draw, 295, portada_bot, F_PORTADA_2, ORANGE)
        return

    # Buscar grupo activo
    active = None
    for g in groups:
        if g["s"] <= t <= g["e"] + 0.35:
            active = g
            break
    if active is None:
        # último grupo anterior
        for g in reversed(groups):
            if t >= g["s"]:
                active = g
                break
    if not active:
        return

    # Dividir en hasta 2 líneas centradas con palabra activa en blanco y resto en gris
    wlist = active["words"]
    mid = max(1, (len(wlist) + 1) // 2)
    lines = [wlist[:mid], wlist[mid:]] if len(wlist) > 2 else [wlist]

    start_y = 205 if len(lines) == 2 else 255
    for li, line in enumerate(lines):
        if not line:
            continue
        # Medir ancho total
        space_w = 20
        widths = []
        for item in line:
            bb = draw.textbbox((0, 0), item["w"], font=F_SUB)
            widths.append(bb[2] - bb[0])
        total_w = sum(widths) + space_w * (len(line) - 1)
        cx = (W - total_w) // 2
        cy = start_y + li * 92
        for idx, item in enumerate(line):
            is_now = item["s"] <= t <= item["e"] + 0.12
            col = WHITE if is_now else GRAY_TXT
            draw.text((cx + 3, cy + 3), item["w"], font=F_SUB, fill=(0, 0, 0))
            draw.text((cx, cy), item["w"], font=F_SUB, fill=col)
            cx += widths[idx] + space_w


def draw_helmet(draw, cx, cy, r=68, color=RED, visor=(30, 41, 59)):
    # Casco estilizado vista lateral
    draw.ellipse([cx - r, cy - r, cx + r, cy + r], fill=color, outline=WHITE, width=4)
    # Visera
    draw.pieslice([cx - r + 6, cy - r + 10, cx + r + 8, cy + r - 10], -35, 25, fill=visor, outline=CYAN, width=3)
    # Intercom module
    draw.rounded_rectangle([cx - 18, cy + 10, cx + 18, cy + 34], radius=7, fill=(15, 23, 42), outline=GREEN, width=3)


def draw_scene_1_wind(draw, t, card_box):
    """Escena 1: Moto a 80+ km/h y ráfagas de viento golpeando el casco."""
    x1, y1, x2, y2 = card_box
    cw, ch = x2 - x1, y2 - y1
    # Cielo nocturno/tarde + asfalto
    draw.rounded_rectangle(card_box, radius=36, fill=(24, 34, 48))
    road_y = y1 + int(ch * 0.62)
    draw.rectangle([x1, road_y, x2, y2], fill=ASPHALT)
    # Línea blanca moviéndose rápido
    offset = int((t * 900) % 220)
    for lx in range(x1 - 220, x2 + 220, 220):
        draw.rectangle([lx - offset, road_y + 110, lx - offset + 110, road_y + 128], fill=WHITE)

    # Moto estilizada lateral
    mx = x1 + int(cw * 0.45)
    my = road_y + 20 + int(math.sin(t * 18) * 3)
    # Ruedas
    for wx in (mx - 150, mx + 150):
        draw.ellipse([wx - 68, my - 20, wx + 68, my + 116], fill=(18, 22, 28), outline=WHITE, width=6)
        draw.ellipse([wx - 34, my + 14, wx + 34, my + 82], fill=(90, 100, 115))
    # Chasis rojo
    draw.polygon([(mx - 150, my + 48), (mx - 40, my - 55), (mx + 95, my - 45), (mx + 150, my + 48)], fill=RED)
    draw.polygon([(mx - 90, my - 55), (mx + 15, my - 55), (mx - 30, my - 10)], fill=(30, 41, 59))
    # Piloto + parrillero con cascos
    draw_helmet(draw, mx + 35, my - 150, r=58, color=(220, 38, 38))
    draw_helmet(draw, mx - 75, my - 165, r=55, color=(51, 65, 85))

    # Líneas de viento golpeando el casco
    for i in range(7):
        wy = my - 230 + i * 38
        wx_start = x2 - int(((t * 1100 + i * 170) % (cw + 200)))
        draw.line([(wx_start, wy), (wx_start + 130, wy)], fill=CYAN, width=5)

    # Badges
    speed = min(92, int(68 + t * 5))
    draw_pill(draw, x1 + 210, y1 + 95, f"{speed} km/h", F_BADGE, (15, 23, 42), ORANGE, outline=ORANGE)
    draw_pill(draw, x2 - 230, y1 + 95, "TURBULENCIA", F_BADGE_SM, (127, 29, 29), WHITE, outline=RED)
    draw_pill(draw, W // 2, y2 - 110, "¿QUÉ DIJISTE?! NO OIGO NADA", F_BADGE, (15, 23, 42), WHITE, outline=ORANGE)


def draw_scene_2_decibels(draw, t, local_t, card_box):
    """Escena 2: Comparativa animada 60 dB vs 95 dB (licuadora)."""
    x1, y1, x2, y2 = card_box
    draw.rounded_rectangle(card_box, radius=36, fill=(20, 27, 36))
    draw_pill(draw, W // 2, y1 + 95, "NIVEL DE RUIDO DENTRO DEL CASCO", F_BADGE_SM, (30, 41, 59), ORANGE)

    prog = min(1.0, local_t / 1.4)
    bars = [
        ("Hablar normal", 60, GREEN, "60 dB"),
        ("Tráfico urbano", 78, YELLOW, "78 dB"),
        ("Viento a 80+ km/h", 95, RED, "95 dB  ! PELIGRO"),
    ]
    base_y = y1 + 230
    for idx, (label, val, col, txt) in enumerate(bars):
        by = base_y + idx * 230
        draw.text((x1 + 60, by), label, font=F_MED, fill=WHITE)
        bar_max = (x2 - x1) - 120
        fill_w = int(bar_max * (val / 100.0) * prog)
        draw.rounded_rectangle([x1 + 60, by + 68, x1 + 60 + bar_max, by + 148], radius=20, fill=(38, 49, 64))
        if fill_w > 24:
            draw.rounded_rectangle([x1 + 60, by + 68, x1 + 60 + fill_w, by + 148], radius=20, fill=col)
        draw.text((x1 + 85, by + 84), txt, font=F_BADGE, fill=WHITE)

    pulse = int(6 * math.sin(t * 10))
    draw_pill(
        draw,
        W // 2,
        y2 - 150 + pulse,
        "95 dB = LICUADORA PEGADA AL OÍDO",
        F_BADGE_SM,
        (127, 29, 29),
        WHITE,
        outline=RED,
    )


def draw_scene_3_topdown(draw, t, local_t, card_box):
    """Escena 3: Vista cenital (top-down) — voltear 2 segundos = 45 metros a ciegas."""
    x1, y1, x2, y2 = card_box
    draw.rounded_rectangle(card_box, radius=36, fill=GRASS)
    road_x1, road_x2 = x1 + 190, x2 - 190
    draw.rectangle([road_x1, y1, road_x2, y2], fill=ASPHALT)
    # Bordes blancos y línea central amarilla
    draw.line([(road_x1 + 14, y1), (road_x1 + 14, y2)], fill=WHITE, width=8)
    draw.line([(road_x2 - 14, y1), (road_x2 - 14, y2)], fill=WHITE, width=8)
    off = int((t * 500) % 140)
    for ly in range(y1 - 140, y2 + 140, 140):
        draw.rectangle([W // 2 - 7, ly + off, W // 2 + 7, ly + off + 70], fill=YELLOW)

    # Carro frenando adelante
    car_y = y1 + 220
    draw.rounded_rectangle([W // 2 + 45, car_y, W // 2 + 205, car_y + 240], radius=26, fill=(203, 213, 225), outline=WHITE, width=4)
    # Luces de freno rojas prendidas
    draw.rectangle([W // 2 + 55, car_y + 226, W // 2 + 95, car_y + 244], fill=RED)
    draw.rectangle([W // 2 + 155, car_y + 226, W // 2 + 195, car_y + 244], fill=RED)

    # Zona roja punteada de peligro
    draw.rounded_rectangle([W // 2 + 30, car_y + 270, W // 2 + 220, y2 - 330], radius=20, fill=(185, 28, 28), outline=ORANGE, width=5)
    draw_centered_text(draw, car_y + 390, "45 METROS", F_MED, WHITE)
    draw_centered_text(draw, car_y + 455, "A CIEGAS", F_MED, ORANGE)

    # Moto vista cenital
    moto_y = y2 - 260
    draw.rounded_rectangle([W // 2 + 100, moto_y, W // 2 + 152, moto_y + 130], radius=18, fill=RED, outline=WHITE, width=4)
    draw.ellipse([W // 2 + 102, moto_y + 32, W // 2 + 150, moto_y + 80], fill=(15, 23, 42), outline=ORANGE, width=4)

    draw_pill(draw, W // 2, y1 + 90, "! VOLTEAR 2 SEGUNDOS = PELIGRO", F_BADGE_SM, (127, 29, 29), WHITE, outline=RED)
    draw_pill(draw, W // 2, y2 - 80, "NUNCA QUITES LA VISTA DE LA VÍA", F_BADGE_SM, (15, 23, 42), ORANGE, outline=ORANGE)


def draw_scene_4_q58_solution(draw, t, local_t, card_box):
    """Escena 4: Solución BikerPro Q58 Max — ondas limpias casco a casco + CTA."""
    x1, y1, x2, y2 = card_box
    draw.rounded_rectangle(card_box, radius=36, fill=(17, 26, 36))
    draw_pill(draw, W // 2, y1 + 95, "SOLUCIÓN: INTERCOMUNICADOR Q58 MAX", F_BADGE_SM, (20, 83, 45), WHITE, outline=GREEN)

    # Dos cascos conectados por ondas verdes animadas
    hy = y1 + 420
    draw_helmet(draw, x1 + 210, hy, r=92, color=RED)
    draw_helmet(draw, x2 - 210, hy, r=92, color=(37, 99, 235))

    # Ondas Bluetooth animadas entre los dos cascos
    for i in range(4):
        phase = (t * 2.5 + i * 0.25) % 1.0
        wx = int((x1 + 330) + phase * ((x2 - 330) - (x1 + 330)))
        r_wave = 14 + int(math.sin(phase * math.pi) * 16)
        draw.ellipse([wx - r_wave, hy - r_wave, wx + r_wave, hy + r_wave], outline=GREEN, width=5)

    draw_pill(draw, W // 2, hy - 140, "REDUCCIÓN DE RUIDO DE VIENTO", F_BADGE_SM, (15, 23, 42), GREEN, outline=GREEN)

    # 3 beneficios limpios
    feats = [
        ("• Hasta 1 km casco a casco", GREEN),
        ("• Luz LED + GPS + Música + Llamadas", CYAN),
        ("• Pago contra entrega en toda Colombia", ORANGE),
    ]
    for idx, (ftxt, col) in enumerate(feats):
        fy = y1 + 640 + idx * 125
        draw_pill(draw, W // 2, fy, ftxt, F_BADGE, (26, 36, 48), WHITE, pad_x=34, pad_y=18, outline=col)

    # CTA final
    draw_pill(draw, W // 2, y2 - 115, "COMENTA 'Q58' · BIKERPRO", F_BADGE, ORANGE, (11, 16, 20), pad_x=42, pad_y=20)


def render_frame(t, duration, groups, spec):
    img = Image.new("RGB", (W, H), BG_DARK)
    draw = ImageDraw.Draw(img)

    # Barra de progreso superior
    prog_w = int(W * min(1.0, t / max(0.1, duration)))
    draw.rectangle([0, 0, prog_w, 10], fill=ORANGE)

    # Tercio superior (0..580): portada o subtítulos karaoke
    draw_karaoke(draw, t, groups, spec["portada_top"], spec["portada_bot"])

    # Tarjeta inferior 70% (595..1870)
    card_box = (36, 595, W - 36, H - 50)
    pct = t / max(0.1, duration)
    if pct < 0.24:
        draw_scene_1_wind(draw, t, card_box)
    elif pct < 0.48:
        draw_scene_2_decibels(draw, t, t - duration * 0.24, card_box)
    elif pct < 0.68:
        draw_scene_3_topdown(draw, t, t - duration * 0.48, card_box)
    else:
        draw_scene_4_q58_solution(draw, t, t - duration * 0.68, card_box)

    return img


def main():
    spec = REEL_PROTOTIPO
    mp3_path = os.path.join(RENDER_DIR, f"{spec['slug']}.mp3")
    mp4_path = os.path.join(RENDER_DIR, f"{spec['slug']}.mp4")

    print("1/3 Generando voz colombiana (es-CO-GonzaloNeural) + timestamps...", flush=True)
    words = asyncio.run(synth_voice(spec["texto"], mp3_path))
    dur = probe_duration(mp3_path) + 0.6
    groups = group_words(words, per_group=4)
    total_frames = int(math.ceil(dur * FPS))
    print(f"    Audio listo: {dur:.2f}s | {len(words)} palabras | {total_frames} frames", flush=True)

    # Guardar 3 previews PNG para inspección visual
    for label, frac in [("01_portada", 0.02), ("02_decibeles", 0.35), ("03_solucion_q58", 0.85)]:
        prev = render_frame(dur * frac, dur, groups, spec)
        prev.save(os.path.join(RENDER_DIR, f"{spec['slug']}_{label}.png"))

    print("2/3 Renderizando video 1080x1920 @ 30fps vía FFmpeg...", flush=True)
    cmd = [
        "ffmpeg",
        "-y",
        "-loglevel", "error",
        "-f", "rawvideo",
        "-vcodec", "rawvideo",
        "-s", f"{W}x{H}",
        "-pix_fmt", "rgb24",
        "-r", str(FPS),
        "-i", "-",
        "-i", mp3_path,
        "-c:v", "libx264",
        "-preset", "veryfast",
        "-crf", "21",
        "-pix_fmt", "yuv420p",
        "-c:a", "aac",
        "-b:a", "192k",
        "-shortest",
        "-movflags", "+faststart",
        mp4_path,
    ]
    proc = subprocess.Popen(cmd, stdin=subprocess.PIPE)
    for fi in range(total_frames):
        t = fi / FPS
        frame = render_frame(t, dur, groups, spec)
        proc.stdin.write(frame.tobytes())
    proc.stdin.close()
    ret = proc.wait()
    if ret != 0:
        print("FFMPEG ERROR code:", ret, file=sys.stderr)
        sys.exit(1)

    mb = os.path.getsize(mp4_path) / (1024 * 1024)
    print(f"3/3 LISTO ✅ {mp4_path} ({mb:.2f} MB · {dur:.1f}s)", flush=True)


if __name__ == "__main__":
    main()
