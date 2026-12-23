"""Dessins en gros, lisibles sur un téléphone, partagés par les plans 05, 07 et 08."""
from encarts import *

BLE, HERBE, ROCHE = '#e6d79c', '#dcdcae', '#d3c096'


def num(c, x, y, n, t=24, mj=False):
    """Pastille numérotée dont la taille suit celle des noms."""
    c._add(f'<circle cx="{x * C:.1f}" cy="{y * C:.1f}" r="{t * .74:.1f}" fill="{SOL}" stroke="{ROUGE if mj else ENCRE}" stroke-width="2.8"/>'
           f'<text x="{x * C:.1f}" y="{y * C + t * .33:.1f}" font-family="{SERIF}" font-size="{t * (.95 if len(str(n)) < 2 else .84):.1f}" font-weight="bold" fill="{ROUGE if mj else ENCRE}" text-anchor="middle">{escape(str(n))}</text>', mj)


def nom(c, x, y, t, taille=24, mj=False, ancre='middle'):
    c.texte(x, y, t, taille, couleur=ROUGE if mj else ENCRE, gras=True, mj=mj, ancre=ancre)


def note(c, x, y, t, taille=22, mj=False, ancre='middle'):
    c.texte(x, y, t, taille, couleur=ROUGE if mj else ENCRE, italique=True, mj=mj, ancre=ancre)


def pion(c, x, y, r=.3, mj=True):
    c.forme(cercle(x, y, r), ROUGE, 1.5, SOL, mj=mj)


def grande_fleche(c, pts, couleur=ENCRE, mj=False, tirets=None, l=5):
    """Flèche épaisse le long d'une ligne."""
    c.trait(pts, l, couleur, tirets, mj, amp=.01)
    (x1, y1), (x2, y2) = pts[-2:]
    a = math.atan2(y2 - y1, x2 - x1)
    k = .11 * l
    c.forme(Polygon([(x2 + k * .5 * math.cos(a), y2 + k * .5 * math.sin(a))] + [(x2 + k * math.cos(a + s), y2 + k * math.sin(a + s)) for s in (2.5, -2.5)]), couleur, 1, couleur, mj=mj)


def maison(c, g, fond='#dcc79c', mj=False):
    """Bâtiment vu de dessus, sans faîtage, pour écrire son nom dedans."""
    c.masque.append(g)
    c.forme(affinity.translate(g, .1, .12), ENCRE, 0, opacite=.25, mj=mj)
    c.forme(g, fond, 2.8, mj=mj)


def planche(titre, l, h, panneaux):
    """Le plan entier, à imprimer : tous les morceaux sur une seule feuille. panneaux : (carte, x, y, titre)."""
    p = CarteEncarts(titre, l, h, echelle=None)
    for q in panneaux:
        p.encart(*q)
    return p
