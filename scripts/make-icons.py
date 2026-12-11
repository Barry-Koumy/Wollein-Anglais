"""Génère le logo « Wollein Anglais » (bulle de dialogue « EN » sur fond bleu marine) et toutes les icônes.

Usage : python scripts/make-icons.py
Produit :
  branding/logo-1024.png, branding/logo.svg, public/favicon.svg
  icônes Android (mipmap-*), écrans de démarrage (drawable*/splash.png)
  play-store/icon-512.png
Les icônes Windows se génèrent ensuite avec : npx tauri icon branding/logo-1024.png
"""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
RES = ROOT / 'android/app/src/main/res'
BG_TOP, BG_BOTTOM = (30, 64, 175), (23, 37, 84)  # bleu #1e40af → marine #172554
BG_HEX = '#172554'
RED = (220, 38, 38)  # #dc2626
WHITE = (255, 255, 255)
FONT = 'C:/Windows/Fonts/ariblk.ttf'  # Arial Black
SS = 4  # suréchantillonnage pour des bords lisses

# Géométrie en fraction du côté (scale = 1 : tient dans la zone sûre de l'icône adaptative).
BUBBLE = (0.25, 0.30, 0.75, 0.64)
RADIUS = 0.09
TAIL = [(0.33, 0.62), (0.35, 0.75), (0.47, 0.62)]
TEXT_Y, TEXT_SIZE = 0.47, 0.20


def sc(v: float, scale: float) -> float:
    return 0.5 + (v - 0.5) * scale


def gradient(size: int) -> Image.Image:
    img = Image.new('RGB', (size, size))
    px = ImageDraw.Draw(img)
    for y in range(size):
        t = y / max(1, size - 1)
        c = tuple(round(a + (b - a) * t) for a, b in zip(BG_TOP, BG_BOTTOM))
        px.line([(0, y), (size, y)], fill=c)
    return img


def draw_logo(size: int, background: bool = True, scale: float = 1.0, shape: str = 'square') -> Image.Image:
    big = size * SS
    img = gradient(big).convert('RGBA') if background else Image.new('RGBA', (big, big), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    x0, y0, x1, y1 = (sc(v, scale) * big for v in BUBBLE)
    d.rounded_rectangle([x0, y0, x1, y1], radius=RADIUS * scale * big, fill=WHITE)
    d.polygon([(sc(x, scale) * big, sc(y, scale) * big) for x, y in TAIL], fill=WHITE)
    font = ImageFont.truetype(FONT, round(TEXT_SIZE * scale * big))
    d.text((0.5 * big, sc(TEXT_Y, scale) * big), 'EN', font=font, fill=RED, anchor='mm')
    if shape != 'square':
        mask = Image.new('L', (big, big), 0)
        md = ImageDraw.Draw(mask)
        if shape == 'round':
            md.ellipse([0, 0, big - 1, big - 1], fill=255)
        else:  # 'rounded' : carré aux coins arrondis
            md.rounded_rectangle([0, 0, big - 1, big - 1], radius=big * 0.22, fill=255)
        img.putalpha(mask)
    return img.resize((size, size), Image.LANCZOS)


def svg(size: int = 1024, scale: float = 1.25) -> str:
    x0, y0, x1, y1 = (sc(v, scale) * size for v in BUBBLE)
    tail = ' '.join(f'{sc(x, scale) * size:.0f},{sc(y, scale) * size:.0f}' for x, y in TAIL)
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {size} {size}">
  <defs><linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1e40af"/><stop offset="1" stop-color="#172554"/></linearGradient></defs>
  <rect width="{size}" height="{size}" rx="{size * 0.22:.0f}" fill="url(#bg)"/>
  <rect x="{x0:.0f}" y="{y0:.0f}" width="{x1 - x0:.0f}" height="{y1 - y0:.0f}" rx="{RADIUS * scale * size:.0f}" fill="#fff"/>
  <polygon points="{tail}" fill="#fff"/>
  <text x="{size / 2:.0f}" y="{sc(TEXT_Y, scale) * size:.0f}" font-family="Arial Black, Arial, sans-serif" font-weight="900" font-size="{TEXT_SIZE * scale * size:.0f}" fill="#dc2626" text-anchor="middle" dominant-baseline="central">EN</text>
</svg>
'''


def splash(w: int, h: int) -> Image.Image:
    img = Image.new('RGB', (w, h), BG_BOTTOM)
    s = round(min(w, h) * 0.45)
    logo = draw_logo(s, background=False, scale=1.25)
    img.paste(logo, ((w - s) // 2, (h - s) // 2), logo)
    return img


def main():
    (ROOT / 'branding').mkdir(exist_ok=True)
    (ROOT / 'play-store').mkdir(exist_ok=True)
    draw_logo(1024, scale=1.25).save(ROOT / 'branding/logo-1024.png')
    draw_logo(512, scale=1.25).convert('RGB').save(ROOT / 'play-store/icon-512.png')  # Play : carré plein, Google arrondit lui-même
    (ROOT / 'branding/logo.svg').write_text(svg(), encoding='utf-8')
    (ROOT / 'public/favicon.svg').write_text(svg(), encoding='utf-8')

    for name, px in {'mdpi': 48, 'hdpi': 72, 'xhdpi': 96, 'xxhdpi': 144, 'xxxhdpi': 192}.items():
        folder = RES / f'mipmap-{name}'
        draw_logo(px, scale=1.25, shape='rounded').save(folder / 'ic_launcher.png')
        draw_logo(px, scale=1.25, shape='round').save(folder / 'ic_launcher_round.png')
        # Avant-plan adaptatif : 108 dp, le système masque ~1/3 des bords : dessin dans la zone sûre.
        draw_logo(round(px * 2.25), background=False, scale=1.0).save(folder / 'ic_launcher_foreground.png')

    (RES / 'values/ic_launcher_background.xml').write_text(
        f'<?xml version="1.0" encoding="utf-8"?>\n<resources>\n    <color name="ic_launcher_background">{BG_HEX}</color>\n</resources>\n',
        encoding='utf-8')

    for f in RES.glob('drawable*/splash.png'):
        w, h = Image.open(f).size
        splash(w, h).save(f, optimize=True)
    print('icônes générées')


if __name__ == '__main__':
    main()
