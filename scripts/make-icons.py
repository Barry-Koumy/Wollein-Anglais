"""Génère le logo « Wollein » (un W dont la dernière branche monte : A → B → C) et toutes les icônes.

Usage : python scripts/make-icons.py
Produit :
  branding/logo-1024.png, branding/logo.svg, public/favicon.svg
  icônes Android (mipmap-*), écrans de démarrage (drawable*/splash.png)
  play-store/icon-512.png
Les icônes Windows se génèrent ensuite avec : npx tauri icon branding/logo-1024.png
"""
from pathlib import Path
from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parent.parent
RES = ROOT / 'android/app/src/main/res'
BG_TOP, BG_BOTTOM = (49, 46, 129), (30, 27, 75)  # indigo #312e81 → #1e1b4b
BG_HEX = '#1E1B4B'
COLORS = [(250, 204, 21), (251, 146, 60), (244, 63, 94)]  # jaune, orange, corail
SS = 4  # suréchantillonnage pour des bords lisses

# Géométrie en fraction du côté : un W épais dont la dernière branche monte plus haut
# (progression A → C), dans la zone sûre de l'icône adaptative.
W_POINTS = [(0.25, 0.33), (0.37, 0.69), (0.50, 0.45), (0.63, 0.69), (0.76, 0.27)]
STROKE = 0.095


def points(scale: float = 1.0):
    return [(0.5 + (x - 0.5) * scale, 0.5 + (y - 0.5) * scale) for x, y in W_POINTS]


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
    # Masque du W (trait épais, joints et bouts arrondis), rempli d'un dégradé horizontal.
    mask = Image.new('L', (big, big), 0)
    md = ImageDraw.Draw(mask)
    pts = [(x * big, y * big) for x, y in points(scale)]
    width = round(STROKE * scale * big)
    md.line(pts, fill=255, width=width, joint='curve')
    r = width / 2
    for x, y in (pts[0], pts[-1]):
        md.ellipse([x - r, y - r, x + r, y + r], fill=255)
    fill = Image.new('RGBA', (big, big))
    fd = ImageDraw.Draw(fill)
    x_min, x_max = pts[0][0] - r, pts[-1][0] + r
    for x in range(big):
        t = min(1, max(0, (x - x_min) / (x_max - x_min))) * (len(COLORS) - 1)
        i = min(int(t), len(COLORS) - 2)
        f = t - i
        c = tuple(round(a + (b - a) * f) for a, b in zip(COLORS[i], COLORS[i + 1]))
        fd.line([(x, 0), (x, big)], fill=c + (255,))
    img.paste(fill, (0, 0), mask)
    if shape != 'square':
        mask = Image.new('L', (big, big), 0)
        md = ImageDraw.Draw(mask)
        if shape == 'round':
            md.ellipse([0, 0, big - 1, big - 1], fill=255)
        else:  # 'rounded' : carré aux coins arrondis
            md.rounded_rectangle([0, 0, big - 1, big - 1], radius=big * 0.22, fill=255)
        img.putalpha(mask)
    return img.resize((size, size), Image.LANCZOS)


def svg(size: int = 1024) -> str:
    pts = ' '.join(f'{x * size:.0f},{y * size:.0f}' for x, y in points())
    x0, x1 = W_POINTS[0][0] * size, W_POINTS[-1][0] * size
    stops = ''.join(f'<stop offset="{i / (len(COLORS) - 1)}" stop-color="#{c[0]:02x}{c[1]:02x}{c[2]:02x}"/>' for i, c in enumerate(COLORS))
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {size} {size}">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#312e81"/><stop offset="1" stop-color="#1e1b4b"/></linearGradient>
    <linearGradient id="w" gradientUnits="userSpaceOnUse" x1="{x0:.0f}" y1="0" x2="{x1:.0f}" y2="0">{stops}</linearGradient>
  </defs>
  <rect width="{size}" height="{size}" rx="{size * 0.22:.0f}" fill="url(#bg)"/>
  <polyline points="{pts}" fill="none" stroke="url(#w)" stroke-width="{STROKE * size:.0f}" stroke-linecap="round" stroke-linejoin="round"/>
</svg>
'''


def splash(w: int, h: int) -> Image.Image:
    img = Image.new('RGB', (w, h), BG_BOTTOM)
    s = round(min(w, h) * 0.45)
    logo = draw_logo(s, background=False)
    img.paste(logo, ((w - s) // 2, (h - s) // 2), logo)
    return img


def main():
    (ROOT / 'branding').mkdir(exist_ok=True)
    (ROOT / 'play-store').mkdir(exist_ok=True)
    draw_logo(1024).save(ROOT / 'branding/logo-1024.png')
    draw_logo(512).convert('RGB').save(ROOT / 'play-store/icon-512.png')  # Play : carré plein, Google arrondit lui-même
    (ROOT / 'branding/logo.svg').write_text(svg(), encoding='utf-8')
    (ROOT / 'public/favicon.svg').write_text(svg(), encoding='utf-8')

    for name, px in {'mdpi': 48, 'hdpi': 72, 'xhdpi': 96, 'xxhdpi': 144, 'xxxhdpi': 192}.items():
        folder = RES / f'mipmap-{name}'
        draw_logo(px, shape='rounded').save(folder / 'ic_launcher.png')
        draw_logo(px, shape='round').save(folder / 'ic_launcher_round.png')
        # Avant-plan adaptatif : 108 dp, le système masque ~1/3 des bords → on agrandit le dessin.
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
