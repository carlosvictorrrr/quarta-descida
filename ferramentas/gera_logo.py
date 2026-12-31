"""Desenha a marca do jogo em img/: simbolo.svg, icone.svg e logo.svg.

Uso: python3 ferramentas/gera_logo.py SairaExtraCondensed-Black.ttf   (precisa de fonttools)
"""
import os, sys
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen

IMG = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'img')
F = TTFont(sys.argv[1]); GS, MAPA, EM = F.getGlyphSet(), F.getBestCmap(), F['head'].unitsPerEm
ESC, COURO, SOMBRA, LUZ, AM, BR = '#14140f', '#a4461f', '#74300f', '#c86233', '#ffd21f', '#ffffff'

def texto(t, x, y, tam, inc=.16, espaco=.012):
    """Contorno do texto em itálico; devolve o caminho e a largura."""
    e, d, x0 = tam / EM, [], x
    for c in t:
        n = MAPA[ord(c)]; p = SVGPathPen(GS, lambda v: f'{v:.1f}'.rstrip('0').rstrip('.'))
        GS[n].draw(TransformPen(p, (e, 0, inc * e, -e, x, y))); d.append(p.getCommands()); x += GS[n].width * e + tam * espaco
    return ''.join(d), x - x0

# bola deitada e inclinada, em um quadro de 200 x 200
BOLA = 'M2 100C30 42 64 22 100 22s70 20 98 78c-28 58-62 78-98 78S30 158 2 100z'
def simbolo(x0=-4, larg=208):
    costura = ''.join(f'<path d="M{x} {y}h34" />' for x, y in ((104, 54), (104, 72), (104, 90), (104, 148)))
    quatro, barra = 'M107 28h28v142h-28zM107 28h22L70 116H38z', f'M{x0} 106h{larg}v25h-{larg}z'
    return f'''<g transform="rotate(-16 100 100)"><path d="{BOLA}" fill="{ESC}" stroke="{ESC}" stroke-width="13" stroke-linejoin="round"/><path d="{BOLA}" fill="{COURO}"/>
<path d="M2 100c28 58 62 78 98 78s70-20 98-78c-32 34-64 46-98 46S34 134 2 100z" fill="{SOMBRA}"/><path d="M30 70C50 44 74 33 98 33" fill="none" stroke="{LUZ}" stroke-width="7" stroke-linecap="round"/>
<path d="M25 62c13 24 13 52 0 76l15 14c19-32 19-72 0-104zM175 62c-13 24-13 52 0 76l-15 14c-19-32-19-72 0-104z" fill="{BR}"/></g>
<path d="{quatro}{barra}" fill="{ESC}" stroke="{ESC}" stroke-width="14" stroke-linejoin="round"/>
<path d="{quatro}" fill="{BR}"/><g stroke="{ESC}" stroke-width="5" stroke-linecap="round">{costura}</g>
<path d="{barra}" fill="{AM}"/>'''

def grava(n, vb, corpo, titulo='Quarta Descida'):
    open(os.path.join(IMG, n), 'w').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vb}" role="img" aria-label="{titulo}">{corpo}</svg>\n')

grava('simbolo.svg', '-14 6 228 188', simbolo())
grava('icone.svg', '0 0 256 256', f'<defs><clipPath id="c"><rect width="256" height="256" rx="56"/></clipPath></defs><g clip-path="url(#c)"><rect width="256" height="256" fill="#1d6b3a"/><path d="M0 200h256" stroke="#fff" stroke-width="7" opacity=".35"/><g transform="translate(13 13) scale(1.15)">{simbolo(-40, 290)}</g></g>')
# assinatura: "Descida" desce um degrau em relação a "Quarta"
a, la = texto('QUARTA', 0, 0, 150); b, lb = texto('DESCIDA', 0, 0, 150)
def palavra(d, x, y, cor): return f'<g transform="translate({x} {y})"><path d="{d}" fill="{ESC}" stroke="{ESC}" stroke-width="16" stroke-linejoin="round"/><path d="{d}" fill="{cor}"/></g>'
X = 262
grava('logo.svg', f'-12 0 {X + 46 + lb + 34:.0f} 262', f'<g transform="translate(4 7) scale(1.24)">{simbolo()}</g>' + palavra(a, X, 122, BR) + palavra(b, X + 34, 240, AM))
print('ok', la, lb)
