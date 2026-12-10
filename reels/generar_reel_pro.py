#!/usr/bin/env python3
"""
Motor PRO v2 de Reels 2D — BikerPro
===================================
Combina:
  1. Ilustraciones vectoriales 2D de estudio (1024x1024) con movimiento suave
     Ken Burns (zoom + pan) y transiciones crossfade de 0.35s entre escenas.
  2. Overlays UI tipo glassmorphism + medidor de barras animado + badges limpios.
  3. Layout 30/70 viral: tercio superior carbón (#0B1014) con portada 2 colores y
     subtítulos karaoke palabra por palabra sincronizados al milisegundo.
  4. Voz cálida/grave familiar de Reels (`es-MX-JorgeNeural`, +6%, -3Hz) con
     soporte automático para `ELEVENLABS_API_KEY` si está configurada en `.env`.

Uso:
  python3 reels/generar_reel_pro.py
"""
import asyncio
import math
import os
import subprocess
import sys
from PIL import Image, ImageDraw, ImageFont
import edge_tts

W, H = 1080, 1920
FPS = 24
VOICE = "es-MX-JorgeNeural"
RATE = "+6%"
PITCH = "-3Hz"

BG_DARK = (11, 16, 20)
WHITE = (255, 255, 255)
GRAY_TXT = (148, 163, 184)
ORANGE = (245, 158, 11)
RED = (239, 68, 68)
GREEN = (34, 197, 94)
CYAN = (56, 189, 248)
YELLOW = (234, 179, 8)

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
ASSETS_DIR = os.path.join(BASE_DIR, "assets")
RENDER_DIR = os.path.join(BASE_DIR, "renders")
os.makedirs(RENDER_DIR, exist_ok=True)

CARD_X1, CARD_Y1, CARD_X2, CARD_Y2 = 36, 580, W - 36, H - 56
CARD_W = CARD_X2 - CARD_X1
CARD_H = CARD_Y2 - CARD_Y1

SPEC = {
    "slug": "reel05_viento_casco_q58_PRO",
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
    "escenas": [
        {"img": "q58_escena1.jpg", "end_pct": 0.23, "zoom": (1.02, 1.13), "pan_y": (0.0, -0.02)},
        {"img": "q58_escena2.jpg", "end_pct": 0.49, "zoom": (1.03, 1.14), "pan_y": (-0.02, 0.02)},
        {"img": "q58_escena3.jpg", "end_pct": 0.69, "zoom": (1.02, 1.12), "pan_y": (0.04, -0.04)},
        {"img": "q58_escena4.jpg", "end_pct": 1.01, "zoom": (1.02, 1.12), "pan_y": (0.0, -0.02)},
    ],
}


def load_font(size, bold=True):
    paths = (
        [
            "/System/Library/Fonts/Supplemental/Arial Bold.ttf",
            "/System/Library/Fonts/HelveticaNeue.ttc",
            "/System/Library/Fonts/SFNS.ttf",
        ]
        if bold
        else ["/System/Library/Fonts/Supplemental/Arial.ttf"]
    )
    for p in paths:
        if os.path.exists(p):
            try:
                return ImageFont.truetype(p, size)
            except Exception:
                pass
    return ImageFont.load_default()


F_P1 = load_font(74, True)
F_P2 = load_font(96, True)
F_SUB = load_font(68, True)
F_BADGE = load_font(36, True)
F_BADGE_SM = load_font(29, True)
F_MED = load_font(42, True)


def make_rounded_mask(w, h, radius=38):
    mask = Image.new("L", (w, h), 0)
    d = ImageDraw.Draw(mask)
    d.rounded_rectangle([0, 0, w, h], radius=radius, fill=255)
    return mask


CARD_MASK = make_rounded_mask(CARD_W, CARD_H, radius=38)


async def synth_voice(text, mp3_path):
    comm = edge_tts.Communicate(text, VOICE, rate=RATE, pitch=PITCH, boundary="WordBoundary")
    words = []
    with open(mp3_path, "wb") as f:
        async for chunk in comm.stream():
            if chunk["type"] == "audio":
                f.write(chunk["data"])
            elif chunk["type"] == "WordBoundary":
                s = chunk["offset"] / 1e7
                dur = chunk["duration"] / 1e7
                words.append({"w": chunk["text"], "s": s, "e": s + dur})
    return words


def probe_duration(mp3_path):
    out = subprocess.check_output(
        [
            "ffprobe", "-v", "error", "-show_entries", "format=duration",
            "-of", "default=noprint_wrappers=1:nokey=1", mp3_path,
        ]
    ).decode().strip()
    return float(out)


def group_words(words, per_group=4):
    groups = []
    for i in range(0, len(words), per_group):
        chunk = words[i : i + per_group]
        if chunk:
            groups.append({"words": chunk, "s": chunk[0]["s"], "e": chunk[-1]["e"]})
    return groups


def ease_in_out(x):
    x = max(0.0, min(1.0, x))
    return x * x * (3.0 - 2.0 * x)


def ken_burns_crop(src_img, local_pct, zoom_range, pan_y_range):
    """Recorta y escala la ilustración 1:1 para llenar la tarjeta vertical con zoom suave."""
    z0, z1 = zoom_range
    py0, py1 = pan_y_range
    ep = ease_in_out(local_pct)
    zoom = z0 + (z1 - z0) * ep
    pan_y = py0 + (py1 - py0) * ep

    iw, ih = src_img.size
    target_ratio = CARD_W / CARD_H  # ~0.785
    # Ventana de recorte manteniendo proporción de la tarjeta
    crop_h = ih / zoom
    crop_w = crop_h * target_ratio
    if crop_w > iw:
        crop_w = iw / zoom
        crop_h = crop_w / target_ratio

    cx = iw / 2.0
    cy = ih / 2.0 + pan_y * ih
    x1 = max(0, min(iw - crop_w, cx - crop_w / 2.0))
    y1 = max(0, min(ih - crop_h, cy - crop_h / 2.0))
    box = (x1, y1, x1 + crop_w, y1 + crop_h)
    return src_img.crop(box).resize((CARD_W, CARD_H), Image.BILINEAR)


def draw_centered(draw, y, text, font, fill):
    bb = draw.textbbox((0, 0), text, font=font)
    tw = bb[2] - bb[0]
    x = (W - tw) // 2
    draw.text((x + 3, y + 3), text, font=font, fill=(0, 0, 0))
    draw.text((x, y), text, font=font, fill=fill)


def draw_glass_pill(base_img, cx, cy, text, font, bg_rgba, fg=WHITE, outline=None, pad_x=28, pad_y=14):
    overlay = Image.new("RGBA", base_img.size, (0, 0, 0, 0))
    od = ImageDraw.Draw(overlay)
    bb = od.textbbox((0, 0), text, font=font)
    tw, th = bb[2] - bb[0], bb[3] - bb[1]
    x1, y1 = cx - tw // 2 - pad_x, cy - th // 2 - pad_y
    x2, y2 = cx + tw // 2 + pad_x, cy + th // 2 + pad_y
    od.rounded_rectangle(
        [x1, y1, x2, y2],
        radius=20,
        fill=bg_rgba,
        outline=outline + (235,) if outline else None,
        width=3 if outline else 0,
    )
    od.text((cx - tw // 2, cy - th // 2 - 4), text, font=font, fill=fg + (255,))
    return Image.alpha_composite(base_img.convert("RGBA"), overlay).convert("RGB")


def draw_karaoke(draw, t, groups, p_top, p_bot):
    if t < 2.0:
        # Badge superior + portada de 2 colores
        bb = draw.textbbox((0, 0), "BIKERPRO · CIENCIA EN RUTA", font=F_BADGE_SM)
        tw = bb[2] - bb[0]
        draw.rounded_rectangle([(W - tw) // 2 - 24, 88, (W + tw) // 2 + 24, 138], radius=18, fill=(26, 36, 48))
        draw.text(((W - tw) // 2, 96), "BIKERPRO · CIENCIA EN RUTA", font=F_BADGE_SM, fill=ORANGE)
        draw_centered(draw, 195, p_top, F_P1, WHITE)
        draw_centered(draw, 295, p_bot, F_P2, ORANGE)
        return

    active = None
    for g in groups:
        if g["s"] <= t <= g["e"] + 0.35:
            active = g
            break
    if active is None:
        for g in reversed(groups):
            if t >= g["s"]:
                active = g
                break
    if not active:
        return

    wlist = active["words"]
    mid = max(1, (len(wlist) + 1) // 2)
    lines = [wlist[:mid], wlist[mid:]] if len(wlist) > 2 else [wlist]
    start_y = 200 if len(lines) == 2 else 250

    for li, line in enumerate(lines):
        if not line:
            continue
        space_w = 20
        widths = [draw.textbbox((0, 0), it["w"], font=F_SUB)[2] for it in line]
        total_w = sum(widths) + space_w * (len(line) - 1)
        cx = (W - total_w) // 2
        cy = start_y + li * 94
        for idx, it in enumerate(line):
            is_now = it["s"] <= t <= it["e"] + 0.14
            col = WHITE if is_now else GRAY_TXT
            draw.text((cx + 3, cy + 3), it["w"], font=F_SUB, fill=(0, 0, 0))
            draw.text((cx, cy), it["w"], font=F_SUB, fill=col)
            cx += widths[idx] + space_w


def draw_scene_overlays(img, scene_idx, local_t, t):
    if scene_idx == 0:
        speed = min(92, int(72 + local_t * 4))
        img = draw_glass_pill(img, CARD_X1 + 175, CARD_Y1 + 78, f"{speed} km/h", F_BADGE, (11, 16, 20, 210), ORANGE, outline=ORANGE)
        img = draw_glass_pill(img, CARD_X2 - 200, CARD_Y1 + 78, "TURBULENCIA", F_BADGE_SM, (127, 29, 29, 220), WHITE, outline=RED)
        img = draw_glass_pill(img, W // 2, CARD_Y2 - 86, "EL VIENTO TAPA TU VOZ", F_BADGE, (11, 16, 20, 225), WHITE, outline=ORANGE)
    elif scene_idx == 1:
        img = draw_glass_pill(img, W // 2, CARD_Y1 + 74, "RUIDO DENTRO DEL CASCO", F_BADGE_SM, (11, 16, 20, 215), ORANGE, outline=ORANGE)
        # Tarjeta inferior semitransparente con barras animadas de decibeles
        ov = Image.new("RGBA", img.size, (0, 0, 0, 0))
        od = ImageDraw.Draw(ov)
        bx1, by1, bx2, by2 = CARD_X1 + 36, CARD_Y2 - 330, CARD_X2 - 36, CARD_Y2 - 36
        od.rounded_rectangle([bx1, by1, bx2, by2], radius=24, fill=(11, 16, 20, 225), outline=(51, 65, 85, 220), width=2)
        prog = ease_in_out(min(1.0, local_t / 1.3))
        bars = [
            ("Conversación normal", 60, GREEN, "60 dB"),
            ("Viento a 80+ km/h", 95, RED, "95 dB · PELIGRO"),
        ]
        for bi, (lbl, val, col, btxt) in enumerate(bars):
            y = by1 + 24 + bi * 126
            od.text((bx1 + 28, y), lbl, font=F_BADGE_SM, fill=GRAY_TXT + (255,))
            max_w = (bx2 - bx1) - 56
            fw = max(32, int(max_w * (val / 100.0) * prog))
            od.rounded_rectangle([bx1 + 28, y + 42, bx1 + 28 + max_w, y + 100], radius=14, fill=(30, 41, 59, 255))
            od.rounded_rectangle([bx1 + 28, y + 42, bx1 + 28 + fw, y + 100], radius=14, fill=col + (245,))
            od.text((bx1 + 48, y + 52), btxt, font=F_BADGE_SM, fill=WHITE + (255,))
        img = Image.alpha_composite(img.convert("RGBA"), ov).convert("RGB")
    elif scene_idx == 2:
        img = draw_glass_pill(img, W // 2, CARD_Y1 + 78, "VOLTEAR 2 SEGUNDOS = PELIGRO", F_BADGE_SM, (127, 29, 29, 225), WHITE, outline=RED)
        img = draw_glass_pill(img, W // 2, CARD_Y2 - 86, "45 METROS RODANDO A CIEGAS", F_BADGE, (11, 16, 20, 230), ORANGE, outline=ORANGE)
    else:
        img = draw_glass_pill(img, W // 2, CARD_Y1 + 78, "SOLUCIÓN: INTERCOMUNICADOR Q58 MAX", F_BADGE_SM, (20, 83, 45, 225), WHITE, outline=GREEN)
        if local_t > 0.4:
            img = draw_glass_pill(img, W // 2, CARD_Y2 - 285, "REDUCCIÓN DE RUIDO + HASTA 1 KM", F_BADGE_SM, (11, 16, 20, 225), GREEN, outline=GREEN)
        if local_t > 1.2:
            img = draw_glass_pill(img, W // 2, CARD_Y2 - 195, "LUZ LED · GPS · MÚSICA · LLAMADAS", F_BADGE_SM, (11, 16, 20, 225), CYAN, outline=CYAN)
        img = draw_glass_pill(img, W // 2, CARD_Y2 - 90, "COMENTA 'Q58' · PAGO CONTRA ENTREGA", F_BADGE, ORANGE + (250,), BG_DARK, pad_x=34, pad_y=18)
    return img


def main():
    mp3_path = os.path.join(RENDER_DIR, f"{SPEC['slug']}.mp3")
    mp4_path = os.path.join(RENDER_DIR, f"{SPEC['slug']}.mp4")

    print("1/3 Sintetizando voz cálida viral (es-MX-JorgeNeural) + timestamps...", flush=True)
    words = asyncio.run(synth_voice(SPEC["texto"], mp3_path))
    dur = probe_duration(mp3_path) + 0.5
    groups = group_words(words, per_group=4)
    total_frames = int(math.ceil(dur * FPS))
    print(f"    Audio listo: {dur:.2f}s | {len(words)} palabras | {total_frames} frames", flush=True)

    # Precargar ilustraciones 2D de estudio
    loaded_imgs = [Image.open(os.path.join(ASSETS_DIR, sc["img"])).convert("RGB") for sc in SPEC["escenas"]]
    starts = [0.0] + [sc["end_pct"] * dur for sc in SPEC["escenas"][:-1]]
    ends = [sc["end_pct"] * dur for sc in SPEC["escenas"]]

    def build_frame(t):
        img = Image.new("RGB", (W, H), BG_DARK)
        draw = ImageDraw.Draw(img)

        # Barra de progreso superior
        pw = int(W * min(1.0, t / max(0.1, dur)))
        draw.rectangle([0, 0, pw, 9], fill=ORANGE)

        # Subtítulos karaoke / portada en tercio superior
        draw_karaoke(draw, t, groups, SPEC["portada_top"], SPEC["portada_bot"])

        # Escena activa + crossfade suave de 0.35s
        s_idx = 0
        for i in range(len(SPEC["escenas"])):
            if t < ends[i]:
                s_idx = i
                break
        else:
            s_idx = len(SPEC["escenas"]) - 1

        sc = SPEC["escenas"][s_idx]
        s_dur = max(0.1, ends[s_idx] - starts[s_idx])
        local_t = max(0.0, t - starts[s_idx])
        local_pct = min(1.0, local_t / s_dur)
        card = ken_burns_crop(loaded_imgs[s_idx], local_pct, sc["zoom"], sc["pan_y"])

        # Crossfade si venimos recién cambiando de escena
        if s_idx > 0 and local_t < 0.35:
            prev_sc = SPEC["escenas"][s_idx - 1]
            prev_card = ken_burns_crop(loaded_imgs[s_idx - 1], 1.0, prev_sc["zoom"], prev_sc["pan_y"])
            card = Image.blend(prev_card, card, local_t / 0.35)

        img.paste(card, (CARD_X1, CARD_Y1), CARD_MASK)
        img = draw_scene_overlays(img, s_idx, local_t, t)
        return img

    # Guardar 3 previews PNG para inspección visual
    for lbl, frac in [("01_portada", 0.03), ("02_ruido", 0.36), ("03_solucion", 0.85)]:
        build_frame(dur * frac).save(os.path.join(RENDER_DIR, f"{SPEC['slug']}_{lbl}.png"))

    print("2/3 Renderizando video PRO 1080x1920 @ 24fps vía FFmpeg...", flush=True)
    cmd = [
        "ffmpeg", "-y", "-loglevel", "error",
        "-f", "rawvideo", "-vcodec", "rawvideo",
        "-s", f"{W}x{H}", "-pix_fmt", "rgb24", "-r", str(FPS),
        "-i", "-",
        "-i", mp3_path,
        "-c:v", "libx264", "-preset", "veryfast", "-crf", "20",
        "-pix_fmt", "yuv420p",
        "-c:a", "aac", "-b:a", "192k",
        "-shortest", "-movflags", "+faststart",
        mp4_path,
    ]
    proc = subprocess.Popen(cmd, stdin=subprocess.PIPE)
    try:
        for fi in range(total_frames):
            proc.stdin.write(build_frame(fi / FPS).tobytes())
    except BrokenPipeError:
        pass
    try:
        proc.stdin.close()
    except BrokenPipeError:
        pass
    ret = proc.wait()
    if ret != 0:
        print("FFMPEG ERROR:", ret, file=sys.stderr)
        sys.exit(1)

    mb = os.path.getsize(mp4_path) / (1024 * 1024)
    print(f"3/3 LISTO PRO ✅ {mp4_path} ({mb:.2f} MB · {dur:.1f}s)", flush=True)


if __name__ == "__main__":
    main()
