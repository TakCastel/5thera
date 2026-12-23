"""Encarts (petits plans dans un grand plan) et quelques dessins d'extérieur partagés par les plans 04, 05 et 07."""
import re
from carte import *


class Encart(Carte):
    def corps(self, joueurs, cle):
        s = self.svg(joueurs)
        s = s[s.index('<g transform="translate('):s.rindex('</g>') + 4]
        s = s[s.index('>') + 1:s.rindex('</g>')]
        for i in 'cs':
            s = s.replace(f'id="{i}"', f'id="{i}{cle}"').replace(f'url(#{i})', f'url(#{i}{cle})')
        return s


class CarteEncarts(Carte):
    """Carte qui accepte des encarts : c.encart(sous_carte, x, y, titre). La bande de titre ajoute 0,9 case en haut."""

    def encart(self, sous, x, y, titre, k=1.0):
        if not hasattr(self, 'encarts'):
            self.encarts = []
        self.encarts.append((sous, x, y, titre, k))

    def svg(self, joueurs=False):
        s = super().svg(joueurs)
        o = []
        for i, (sous, x, y, titre, k) in enumerate(getattr(self, 'encarts', [])):
            w, h = sous.W * k * C, (sous.H * k + .9) * C
            cle = f'e{i}'
            o.append(f'<g transform="translate({(1.3 + x) * C:.0f} {(2.1 + y) * C:.0f})">'
                     f'<rect x="-5" y="-5" width="{w + 10:.0f}" height="{h + 10:.0f}" fill="{PAPIER}" stroke="{ENCRE}" stroke-width="2.6"/>'
                     f'<rect width="{w:.0f}" height="{h:.0f}" fill="#efe3c4" stroke="{ENCRE}" stroke-width="1"/>'
                     f'<text x="{w / 2:.0f}" y="25" font-family="{SERIF}" font-size="17" font-weight="bold" fill="{ENCRE}" text-anchor="middle">{escape(titre)}</text>'
                     f'<clipPath id="{cle}"><rect y="{.9 * C:.0f}" width="{w:.0f}" height="{h - .9 * C:.0f}"/></clipPath><g clip-path="url(#{cle})">'
                     f'<g transform="translate(0 {.9 * C:.0f}) scale({k})">{sous.corps(joueurs, cle)}</g></g></g>')
        return s.replace('</svg>', ''.join(o) + '</svg>')


# ---------- dessins ----------
def champ(c, g, sens=0, pas=.38, fond='#e6d79c', trait='#9a8a4e'):
    """Champ labouré : une parcelle et ses sillons (sens en degrés)."""
    c.forme(g, fond, 1.6, '#6d5a3f', dessous=True)
    x0, y0, x1, y1 = g.bounds
    cx, cy, r = (x0 + x1) / 2, (y0 + y1) / 2, math.dist((x0, y0), (x1, y1)) / 2
    t = -r
    while t < r:
        l = affinity.rotate(LineString([(cx - r, cy + t), (cx + r, cy + t)]), sens, origin=(cx, cy)).intersection(g.buffer(-.12))
        for q in _l(l):
            c.trait(list(q.coords), 1.1, trait, '7 4', dessous=True, amp=.03)
        t += pas


def _l(g):
    return [] if g.is_empty else [g] if g.geom_type == 'LineString' else [q for q in getattr(g, 'geoms', []) if q.geom_type == 'LineString']


def bateau(c, x, y, l=3, angle=0, mj=False):
    p = Polygon([(-l / 2, -.35), (-l * .3, -.5), (l * .2, -.5), (l / 2, 0), (l * .2, .5), (-l * .3, .5), (-l / 2, .35)])
    f = lambda g: affinity.translate(affinity.rotate(g, angle, origin=(0, 0)), x, y)
    c.forme(f(p), '#d9c59a', 2.2, mj=mj)
    c.forme(f(p.buffer(-.13)), 'none', 1, mj=mj)
    for a in (-l * .22, l * .1):
        c.forme(f(Point(a, 0).buffer(.09)), ENCRE, 1, mj=mj)
        c.trait(list(f(LineString([(a, -.62), (a, .62)])).coords), 2, mj=mj, amp=0)


def etal(c, x, y, w=1, h=.6):
    c.forme(rect(x, y, w, h), '#ecd9ae', 1.6)
    n = max(3, int(w / .22))
    for i in range(n):
        if i % 2:
            c.forme(rect(x + w * i / n, y, w / n, h), '#b9826a', .6)


def chariot(c, x, y, angle=0):
    f = lambda g: affinity.translate(affinity.rotate(g, angle, origin=(0, 0)), x, y)
    for a in (-.38, .3):
        for b in (-.42, .34):
            c.forme(f(rect(a, b, .26, .1)), ENCRE, 1)
    c.forme(f(rect(-.6, -.32, 1.2, .64)), '#e3d0a0', 1.8)
    for a in (-.3, 0, .3):
        c.trait(list(f(LineString([(a, -.32), (a, .32)])).coords), 1.1, amp=0)


def gens(c, pts):
    """Petites silhouettes vues de dessus."""
    for x, y in pts:
        c.forme(affinity.scale(cercle(x, y, .15), 1.25, .8), '#a98f63', 1.3)
        c.forme(cercle(x, y, .08), ENCRE, .5)


def maisons(c, rues, zone, libre, larg=.5):
    """Rangées de maisons le long des rues, dans la zone, en évitant tout ce que contient libre."""
    pris = list(libre)
    axes = [LineString(p).buffer(l / 2 + .06) for p, l in rues]
    for passe in (0, 1):
        for pts, l in rues:
            for (xa, ya), (xb, yb) in zip(pts, pts[1:]):
                L = math.dist((xa, ya), (xb, yb)); ux, uy = (xb - xa) / L, (yb - ya) / L
                for s in (1, -1):
                    t = .1
                    while t < L:
                        w, d = c.r.uniform(.75, 1.35), c.r.uniform(.75, 1.05)
                        base = l / 2 + .12 + passe * 1.25
                        P = lambda u, v: (xa + ux * u - uy * s * v, ya + uy * u + ux * s * v)
                        g = Polygon([P(t, base), P(t + w, base), P(t + w, base + d), P(t, base + d)])
                        if zone.contains(g) and not any(a.intersects(g) for a in axes) and not any(q.distance(g) < .06 for q in pris):
                            pris.append(g)
                            c.batiment(g, c.r.choice(['#dcc79c', '#d5bd8e', '#e2d0a8', '#d9c093']))
                            t += w + c.r.choice([.08, .08, .12, .4])
                        else:
                            t += .2
    return pris


def pastille(c, x, y, t, mj=True):
    """Repère du MJ : une lettre rouge dans un carré."""
    c.forme(rect(x - .32, y - .32, .64, .64), SOL, 2.2, ROUGE, mj=mj)
    c.texte(x, y, t, 17, ROUGE, gras=True, mj=mj)
