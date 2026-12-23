"""Petit atelier de cartographie : des plans à la plume, façon jeu de rôle papier.

Coordonnées en cases (1 case = 1,5 m sauf mention contraire), x vers la droite, y vers le bas.
Chaque élément peut être réservé au MJ avec mj=True : il n'apparaît pas sur le plan des joueurs.
"""
import math
import random
from html import escape
from shapely.geometry import LineString, MultiPolygon, Point, Polygon, box
from shapely.ops import unary_union
from shapely import affinity

C = 40  # pixels par case
ENCRE = '#2b2118'
PAPIER = '#e8dabb'
SOL = '#f6edd6'
GRILLE = '#c9b894'
EAU = '#b9cdc9'
ROUGE = '#8c2f1b'
VERT = '#7c8a5a'
SERIF = "Georgia, 'Times New Roman', serif"


def rect(x, y, w, h):
    return box(x, y, x + w, y + h)


def cercle(x, y, r):
    return Point(x, y).buffer(r, 48)


def poly(*pts):
    return Polygon(pts)


def couloir(pts, l=1):
    return LineString(pts).buffer(l / 2, cap_style='flat', join_style='mitre')


def _polys(g):
    if g.is_empty:
        return []
    if g.geom_type == 'Polygon':
        return [g]
    return [p for p in getattr(g, 'geoms', []) if p.geom_type == 'Polygon']


def _lines(g):
    if g.is_empty:
        return []
    if g.geom_type == 'LineString':
        return [g]
    return [l for l in getattr(g, 'geoms', []) if l.geom_type == 'LineString']


class Carte:
    def __init__(self, titre, largeur, hauteur, echelle='1 case = 1,5 m', graine=7, exterieur=False):
        self.titre, self.W, self.H, self.echelle, self.ext = titre, largeur, hauteur, echelle, exterieur
        self.r = random.Random(graine)
        self.sols, self.eaux, self.dessus, self.dessous = [], [], [], []
        self.sols_mj = []  # passages secrets, absents du plan des joueurs
        self.masque = []

    # ---------- outils de tracé ----------
    def _p(self, x, y):
        return f'{x * C:.1f},{y * C:.1f}'

    def _path(self, g, ferme=True):
        d = ''
        for p in _polys(g):
            for ring in [p.exterior, *p.interiors]:
                d += 'M' + 'L'.join(self._p(*c[:2]) for c in ring.coords) + 'Z'
        for l in _lines(g):
            d += 'M' + 'L'.join(self._p(*c[:2]) for c in l.coords)
        return d

    def _main(self, pts, amp=0.035, pas=0.45):
        """Trait légèrement tremblé, comme à main levée."""
        l = LineString(pts)
        n = max(2, int(l.length / pas))
        out = []
        for i in range(n + 1):
            q = l.interpolate(i / n, normalized=True)
            k = 0 if i in (0, n) else amp
            out.append((q.x + self.r.uniform(-k, k), q.y + self.r.uniform(-k, k)))
        return 'M' + 'L'.join(self._p(*p) for p in out)

    def _add(self, svg, mj=False, dessous=False):
        (self.dessous if dessous else self.dessus).append((mj, svg))

    def trait(self, pts, l=2.2, couleur=ENCRE, tirets=None, mj=False, dessous=False, amp=0.03):
        t = f' stroke-dasharray="{tirets}"' if tirets else ''
        self._add(f'<path d="{self._main(pts, amp)}" fill="none" stroke="{couleur}" stroke-width="{l}" stroke-linecap="round" stroke-linejoin="round"{t}/>', mj, dessous)

    def forme(self, g, fond='none', l=2, couleur=ENCRE, mj=False, dessous=False, opacite=1):
        self._add(f'<path d="{self._path(g)}" fill="{fond}" fill-opacity="{opacite}" stroke="{couleur}" stroke-width="{l}" stroke-linejoin="round"/>', mj, dessous)

    # ---------- intérieurs ----------
    def salle(self, g, mj=False):
        """Ajoute un sol (rect, cercle, poly, couloir). Les sols qui se touchent fusionnent."""
        (self.sols_mj if mj else self.sols).append(g)
        return g

    def eau(self, g):
        self.eaux.append(g)
        return g

    def _axe(self, sens):
        return (1, 0) if sens == 'h' else (0, 1)

    def porte(self, x, y, sens='v', l=1.0, type='simple', mj=False):
        """Porte centrée en (x, y). sens='v' : posée sur un mur vertical ; 'h' : sur un mur horizontal.
        type : simple, double, secrete, grille, ouverte, cassee, ronde. Perce le mur (0,5 case)."""
        e = 0.5
        g = box(x - e / 2, y - l / 2, x + e / 2, y + l / 2) if sens == 'v' else box(x - l / 2, y - e / 2, x + l / 2, y + e / 2)
        if type != 'secrete':
            (self.sols_mj if mj else self.sols).append(g.buffer(0.02))
        ep = 0.17
        d = box(x - ep, y - l / 2, x + ep, y + l / 2) if sens == 'v' else box(x - l / 2, y - ep, x + l / 2, y + ep)
        if type in ('simple', 'double'):
            self.forme(d, SOL, 2.2, mj=mj)
            if type == 'double':
                self.trait([(x - ep, y), (x + ep, y)] if sens == 'v' else [(x, y - ep), (x, y + ep)], 2, mj=mj, amp=0)
        elif type == 'cassee':
            self.trait([(x - .25, y - l / 2), (x + .2, y + l / 4)] if sens == 'v' else [(x - l / 2, y - .25), (x + l / 4, y + .2)], 3, mj=mj)
        elif type == 'grille':
            for k in range(5):
                t = -l / 2 + l * k / 4
                px, py = (x, y + t) if sens == 'v' else (x + t, y)
                self._add(f'<circle cx="{px * C:.1f}" cy="{py * C:.1f}" r="3.2" fill="{ENCRE}"/>', mj)
        elif type == 'ronde':
            self._add(f'<circle cx="{x * C:.1f}" cy="{y * C:.1f}" r="{l * C / 2:.1f}" fill="{SOL}" stroke="{ENCRE}" stroke-width="2.4"/><circle cx="{x * C:.1f}" cy="{y * C:.1f}" r="{l * C / 4:.1f}" fill="none" stroke="{ENCRE}" stroke-width="1.4"/>', mj)
        elif type == 'secrete':
            self._add(f'<path d="{self._path(g)}" fill="{SOL}"/>', True)
            self.texte(x, y + .02, 'S', 20, couleur=ROUGE, gras=True, mj=True)

    def escalier(self, x, y, w, h, sens='h', texte=None, mj=False):
        """Marches ; elles se resserrent vers le bas (à droite si 'h', en bas si 'v')."""
        n = max(4, int((w if sens == 'h' else h) / 0.28))
        for i in range(n + 1):
            t = i / n
            k = 0.32 * t
            if sens == 'h':
                self.trait([(x + w * t, y + h * k), (x + w * t, y + h - h * k)], 1.6, mj=mj, amp=0.01)
            else:
                self.trait([(x + w * k, y + h * t), (x + w - w * k, y + h * t)], 1.6, mj=mj, amp=0.01)
        if texte:
            self.texte(x + w / 2, y + h + .32, texte, 13, italique=True, mj=mj)

    def echelle_(self, x, y, mj=False):
        self.trait([(x - .15, y - .4), (x - .15, y + .4)], 2, mj=mj)
        self.trait([(x + .15, y - .4), (x + .15, y + .4)], 2, mj=mj)
        for k in (-.25, 0, .25):
            self.trait([(x - .15, y + k), (x + .15, y + k)], 1.6, mj=mj)

    # ---------- mobilier ----------
    def table(self, x, y, w=1.2, h=.7, mj=False):
        self.forme(rect(x, y, w, h), '#d9c59a', 1.8, mj=mj)

    def lit(self, x, y, w=.8, h=1.6, mj=False):
        self.forme(rect(x, y, w, h), SOL, 1.6, mj=mj)
        self.forme(rect(x + .1, y + .1, w - .2, .35), '#e3d3ab', 1.2, mj=mj)

    def paille(self, x, y, mj=False):
        for _ in range(16):
            a, b, t = self.r.uniform(-.35, .35), self.r.uniform(-.25, .25), self.r.uniform(0, 3.1)
            self.trait([(x + a, y + b), (x + a + .28 * math.cos(t), y + b + .28 * math.sin(t))], 1.1, '#8a7447', mj=mj, amp=0)

    def colonne(self, x, y, r=.28, mj=False):
        self.forme(cercle(x, y, r), ENCRE, 1, mj=mj)

    def tonneau(self, x, y, mj=False):
        self.forme(cercle(x, y, .25), '#d9c59a', 1.6, mj=mj)
        self.trait([(x - .17, y - .1), (x + .17, y - .1)], 1.1, mj=mj, amp=0)
        self.trait([(x - .17, y + .1), (x + .17, y + .1)], 1.1, mj=mj, amp=0)

    def caisse(self, x, y, t=.55, mj=False):
        self.forme(rect(x, y, t, t), '#d9c59a', 1.6, mj=mj)
        self.trait([(x, y), (x + t, y + t)], 1.1, mj=mj, amp=0)
        self.trait([(x + t, y), (x, y + t)], 1.1, mj=mj, amp=0)

    def etagere(self, x, y, w, h, mj=False):
        self.forme(rect(x, y, w, h), '#d9c59a', 1.6, mj=mj)
        n = max(2, int(max(w, h) / .5))
        for i in range(1, n):
            self.trait([(x + w * i / n, y), (x + w * i / n, y + h)] if w > h else [(x, y + h * i / n), (x + w, y + h * i / n)], 1.1, mj=mj, amp=0)

    def feu(self, x, y, r=.4, mj=False):
        d = ''
        for k in range(5):
            a = -.8 + .4 * k
            hh = r * (1.9 if k == 2 else 1.3 if k in (1, 3) else .8)
            d += f'M{self._p(x + a * r - .12, y + r)}Q{self._p(x + a * r - .2, y + r - hh * .6)} {self._p(x + a * r, y + r - hh)}Q{self._p(x + a * r + .2, y + r - hh * .5)} {self._p(x + a * r + .12, y + r)}'
        self._add(f'<path d="{d}" fill="{ROUGE}" fill-opacity=".35" stroke="{ROUGE}" stroke-width="1.8" stroke-linejoin="round"/>', mj)

    def gravats(self, x, y, r=.8, mj=False):
        for _ in range(int(22 * r)):
            a, d, t = self.r.uniform(0, 6.3), r * math.sqrt(self.r.random()), self.r.uniform(.06, .19)
            cx, cy = x + d * math.cos(a), y + d * math.sin(a)
            pts = [(cx + t * math.cos(k + self.r.uniform(-.3, .3)), cy + t * math.sin(k)) for k in (0, 1.3, 2.6, 3.9, 5.2)]
            self.forme(Polygon(pts), '#d8c8a2', 1.2, mj=mj)

    def puits(self, x, y, r=.5, mj=False):
        self.forme(cercle(x, y, r), SOL, 2.4, mj=mj)
        self.forme(cercle(x, y, r * .62), EAU, 1.6, mj=mj)

    def rouage(self, x, y, r=.7, dents=10, mj=False):
        pts = []
        for i in range(dents * 4):
            a = 2 * math.pi * i / (dents * 4)
            q = r if i % 4 in (0, 1) else r * .8
            pts.append((x + q * math.cos(a), y + q * math.sin(a)))
        self.forme(Polygon(pts), '#d9b878', 1.6, mj=mj)
        self.forme(cercle(x, y, r * .3), SOL, 1.4, mj=mj)

    def cristal(self, x, y, r=.5, mj=False):
        p = Polygon([(x, y - r), (x + r * .55, y - r * .2), (x + r * .35, y + r), (x - r * .35, y + r), (x - r * .55, y - r * .2)])
        self.forme(p, '#c6dbe0', 1.8, mj=mj)
        self.trait([(x, y - r), (x - r * .1, y + r)], 1, mj=mj, amp=0)

    def piege(self, x, y, mj=True):
        self.trait([(x - .22, y - .22), (x + .22, y + .22)], 3, ROUGE, mj=mj, amp=0)
        self.trait([(x + .22, y - .22), (x - .22, y + .22)], 3, ROUGE, mj=mj, amp=0)

    def ennemi(self, x, y, lettre='E', mj=True):
        self._add(f'<circle cx="{x * C:.1f}" cy="{y * C:.1f}" r="11" fill="{ROUGE}"/><text x="{x * C:.1f}" y="{y * C + 5:.1f}" font-family="{SERIF}" font-size="14" font-weight="bold" fill="{SOL}" text-anchor="middle">{escape(lettre)}</text>', mj)

    # ---------- extérieurs ----------
    def batiment(self, g, fond='#dcc79c', mj=False):
        """Maison vue de dessus, avec son faîtage."""
        b = g.minimum_rotated_rectangle
        self.masque.append(g)
        self.forme(affinity.translate(g, .1, .12), ENCRE, 0, opacite=.25, mj=mj)
        self.forme(g, fond, 2.4, mj=mj)
        c = list(b.exterior.coords)[:4]
        d1, d2 = math.dist(c[0], c[1]), math.dist(c[1], c[2])
        m = lambda p, q: ((p[0] + q[0]) / 2, (p[1] + q[1]) / 2)
        a, z = (m(c[1], c[2]), m(c[3], c[0])) if d1 >= d2 else (m(c[0], c[1]), m(c[2], c[3]))
        self.trait([a, z], 1.6, mj=mj, amp=0.01)

    def rempart(self, pts, l=.6, mj=False):
        g = LineString(pts).buffer(l / 2, cap_style='square', join_style='mitre')
        self.masque.append(g)
        self.forme(g, '#cdbb92', 2.4, mj=mj)

    def arbre(self, x, y, r=.45, mj=False):
        pts = [(x + (r + (.08 if i % 2 else -.05)) * math.cos(i * math.pi / 7), y + (r + (.08 if i % 2 else -.05)) * math.sin(i * math.pi / 7)) for i in range(14)]
        self.forme(Polygon(pts), '#c3c79b', 1.5, mj=mj)
        self.trait([(x - .12, y + .08), (x + .02, y + .16)], 1.1, mj=mj, amp=0)

    def foret(self, g, densite=1.0, mj=False):
        x0, y0, x1, y1 = g.bounds
        pts = []
        for _ in range(int(g.area * 14 * densite)):
            q = Point(self.r.uniform(x0, x1), self.r.uniform(y0, y1))
            if g.contains(q) and all(q.distance(o) > .72 / densite for o in pts) and not any(m.distance(q) < .5 for m in self.masque):
                pts.append(q)
        for q in sorted(pts, key=lambda q: q.y):
            self.arbre(q.x, q.y, self.r.uniform(.34, .5), mj=mj)

    def rocher(self, x, y, r=.4, mj=False):
        pts = [(x + r * self.r.uniform(.75, 1.1) * math.cos(a), y + r * self.r.uniform(.7, 1) * math.sin(a)) for a in (0, .9, 1.9, 2.8, 3.8, 4.7, 5.6)]
        self.forme(Polygon(pts), '#d8c8a2', 1.8, mj=mj)
        self.trait([(x - r * .3, y - r * .2), (x + r * .1, y + r * .3)], 1.1, mj=mj)

    def falaise(self, pts, cote=1, l=.6, mj=False):
        """Bord de falaise : hachures du côté du vide (cote=1 ou -1)."""
        self.trait(pts, 3, mj=mj)
        ligne = LineString(pts)
        n = int(ligne.length / .16)
        for i in range(n):
            a, b = ligne.interpolate(i / n, normalized=True), ligne.interpolate(min(1, i / n + .01), normalized=True)
            t = math.atan2(b.y - a.y, b.x - a.x) + cote * math.pi / 2
            k = l * self.r.uniform(.5, 1.1)
            self.trait([(a.x, a.y), (a.x + k * math.cos(t), a.y + k * math.sin(t))], 1.2, mj=mj, amp=0)

    def colline(self, x, y, rx=2, ry=1.2, mj=False):
        for i in range(44):
            a = 2 * math.pi * i / 44
            q = self.r.uniform(.6, .72)
            self.trait([(x + rx * q * math.cos(a), y + ry * q * math.sin(a)), (x + rx * math.cos(a), y + ry * math.sin(a))], 1.2, '#6d5a3f', mj=mj, amp=0)

    def route(self, pts, l=.8, mj=False):
        g = LineString(pts).buffer(l / 2, join_style='round')
        self.masque.append(g)
        self._add(f'<path d="{self._path(g)}" fill="#eadbb4"/>', mj, True)
        for k in (l / 2, -l / 2):
            for o in _lines(LineString(pts).offset_curve(k)):
                self.trait(list(o.coords), 1.5, '#6d5a3f', '9 6', mj, True)

    # ---------- textes ----------
    def texte(self, x, y, t, taille=16, couleur=ENCRE, gras=False, italique=False, ancre='middle', angle=0, mj=False):
        rot = f' transform="rotate({angle} {x * C:.1f} {y * C:.1f})"' if angle else ''
        st = (' font-weight="bold"' if gras else '') + (' font-style="italic"' if italique else '')
        lignes = t.split('\n')
        sp = ''.join(f'<tspan x="{x * C:.1f}" dy="{0 if i == 0 else taille * 1.15:.1f}">{escape(l)}</tspan>' for i, l in enumerate(lignes))
        base = f'<text x="{x * C:.1f}" y="{y * C + taille * .35:.1f}" font-family="{SERIF}" font-size="{taille}" text-anchor="{ancre}"'
        # le halo est un texte séparé, pour que tous les lecteurs de SVG l'affichent dessous
        self._add(f'{base} fill="{SOL}" stroke="{SOL}" stroke-width="5" stroke-linejoin="round" aria-hidden="true"{st}{rot}>{sp}</text>{base} fill="{couleur}"{st}{rot}>{sp}</text>', mj)

    def nom(self, x, y, t, taille=21, mj=False):
        """Nom d'un lieu écrit en gros sur le plan (\\n pour deux lignes). (x, y) : centre de la première ligne."""
        self.texte(x, y, t, taille, gras=True, mj=mj)

    def numero(self, x, y, n, mj=False):
        """Pastille numérotée, à relier à la légende."""
        self._add(f'<circle cx="{x * C:.1f}" cy="{y * C:.1f}" r="15" fill="{SOL}" stroke="{ENCRE}" stroke-width="2.4"/><text x="{x * C:.1f}" y="{y * C + 6.5:.1f}" font-family="{SERIF}" font-size="19" font-weight="bold" fill="{ENCRE}" text-anchor="middle">{escape(str(n))}</text>', mj)

    def fleche(self, x1, y1, x2, y2, couleur=ENCRE, mj=False, tirets=None):
        self.trait([(x1, y1), (x2, y2)], 2.6, couleur, tirets, mj)
        a = math.atan2(y2 - y1, x2 - x1)
        for s in (2.6, -2.6):
            self.trait([(x2, y2), (x2 + .32 * math.cos(a + s), y2 + .32 * math.sin(a + s))], 2.6, couleur, mj=mj, amp=0)

    # ---------- rendu ----------
    def _hachures(self, sol):
        """Hachures croisées autour des murs, à la manière des vieux donjons dessinés à la plume."""
        zone = sol.buffer(.5).difference(sol)
        x0, y0, x1, y1 = zone.bounds
        out, pts, grille = [], [], {}
        for _ in range(int((x1 - x0) * (y1 - y0) * 40)):
            x, y = self.r.uniform(x0, x1), self.r.uniform(y0, y1)
            k = (int(x / .34), int(y / .34))
            if any(math.dist((x, y), q) < .34 for i in (-1, 0, 1) for j in (-1, 0, 1) for q in grille.get((k[0] + i, k[1] + j), [])):
                continue
            if zone.contains(Point(x, y)):
                grille.setdefault(k, []).append((x, y))
                pts.append((x, y))
        for x, y in pts:
            t = self.r.uniform(0, math.pi)
            dx, dy = math.cos(t), math.sin(t)
            for k in (-.12, 0, .12):
                cx, cy = x - dy * k, y + dx * k
                q = .22 * self.r.uniform(.8, 1.2)
                out.append(f'M{self._p(cx - dx * q, cy - dy * q)}L{self._p(cx + dx * q, cy + dy * q)}')
        return f'<path d="{"".join(out)}" stroke="#8d7a5c" stroke-width="1.2" stroke-linecap="round" fill="none"/>'

    def vue(self, x0, y0, x1, y1, joueurs=False):
        """Un morceau du plan, pour l'écran d'un téléphone. 9 à 13 cases de large pour rester lisible."""
        s = self.svg(joueurs, cadre=False)
        s = s[s.index('<g transform="translate('):]
        s = s[s.index('>') + 1:]
        s = s[:s.index('<!--fin-->')]
        w, h = (x1 - x0) * C, (y1 - y0) * C
        fond = f'<rect x="{x0 * C:.0f}" y="{y0 * C:.0f}" width="{w:.0f}" height="{h:.0f}" fill="{PAPIER}"/>'
        return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{x0 * C:.0f} {y0 * C:.0f} {w:.0f} {h:.0f}" role="img"><title>{escape(self.titre)}</title>{fond}{s}</svg>'

    def svg(self, joueurs=False, cadre=True):
        marge, haut = 1.3, 2.1
        w, h = (self.W + 2 * marge) * C, (self.H + haut + marge + .5) * C
        graine = self.r.getstate()
        o = [f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w:.0f} {h:.0f}" role="img"><title>{escape(self.titre)}</title>']
        o.append(f'<rect width="100%" height="100%" fill="{PAPIER}"/>')
        tache = random.Random(3)
        for _ in range(26):
            o.append(f'<ellipse cx="{tache.uniform(0, w):.0f}" cy="{tache.uniform(0, h):.0f}" rx="{tache.uniform(30, 160):.0f}" ry="{tache.uniform(20, 110):.0f}" fill="#b99d63" opacity="{tache.uniform(.03, .08):.3f}"/>')
        o.append(f'<rect x="14" y="14" width="{w - 28:.0f}" height="{h - 28:.0f}" fill="none" stroke="{ENCRE}" stroke-width="3"/><rect x="21" y="21" width="{w - 42:.0f}" height="{h - 42:.0f}" fill="none" stroke="{ENCRE}" stroke-width="1"/>')
        o.append(f'<text x="{w / 2:.0f}" y="{C * 1.35:.0f}" font-family="{SERIF}" font-size="30" font-weight="bold" fill="{ENCRE}" text-anchor="middle">{escape(self.titre)}</text>')
        o.append(f'<g transform="translate({marge * C:.0f} {haut * C:.0f})">')
        sols = self.sols + ([] if joueurs else self.sols_mj)
        sol = unary_union(sols) if sols else Polygon()
        if self.ext:
            bord = box(0, 0, self.W, self.H)
            o.append(f'<clipPath id="c"><path d="{self._path(bord)}"/></clipPath><g clip-path="url(#c)"><path d="{self._path(bord)}" fill="{SOL}"/>')
        if self.eaux:
            e = unary_union(self.eaux)
            o.append(f'<path d="{self._path(e)}" fill="{EAU}" stroke="{ENCRE}" stroke-width="2.6"/>')
            for k, op in ((.18, .7), (.42, .45), (.75, .25)):
                o.append(f'<path d="{self._path(e.buffer(-k))}" fill="none" stroke="{ENCRE}" stroke-width="1.2" opacity="{op}"/>')
        if not sol.is_empty:
            o.append(self._hachures(sol))
            o.append(f'<path d="{self._path(sol)}" fill="{SOL}" stroke="{ENCRE}" stroke-width="6" stroke-linejoin="miter" fill-rule="evenodd"/>')
            g = ''.join(f'M{self._p(x, 0)}V{self.H * C}' for x in range(0, int(self.W) + 1)) + ''.join(f'M{self._p(0, y)}H{self.W * C}' for y in range(0, int(self.H) + 1))
            o.append(f'<clipPath id="s"><path d="{self._path(sol)}" clip-rule="evenodd"/></clipPath><path d="{g}" stroke="{GRILLE}" stroke-width="1" clip-path="url(#s)"/>')
        for liste in (self.dessous, self.dessus):
            o += [s for mj, s in liste if not (mj and joueurs)]
        if self.ext:
            o.append(f'</g><path d="{self._path(bord)}" fill="none" stroke="{ENCRE}" stroke-width="2.5"/>')
        o.append('</g>' if cadre else '<!--fin-->')
        bx, by = marge * C, h - C * .95
        if self.echelle:
            o.append(f'<path d="M{bx:.0f},{by - 6:.0f}v6h{C}v-6" fill="none" stroke="{ENCRE}" stroke-width="2"/><text x="{bx + C + 10:.0f}" y="{by:.0f}" font-family="{SERIF}" font-size="16" fill="{ENCRE}">{escape(self.echelle)}</text>')
        nx, ny = w - marge * C - 6, C * 1.45
        o.append(f'<path d="M{nx},{ny - 26}l8,26l-8,-6l-8,6z" fill="{ENCRE}"/><text x="{nx}" y="{ny - 30}" font-family="{SERIF}" font-size="15" font-weight="bold" fill="{ENCRE}" text-anchor="middle">N</text>')
        o.append('</svg>')
        self.r.setstate(graine)
        return ''.join(o)


def schema(noeuds, liens, colonnes=3, pas=(150, 118)):
    """Schéma « comment on circule ». noeuds : {cle: (colonne, ligne, 'Nom', mj)} ; colonnes et lignes peuvent valoir 0.5.
    liens : [(cle, cle, 'par où on passe', mj)]. Lisible sur 390 px : 3 colonnes au maximum."""
    LX, LY = pas
    BW, BH = 124, 52
    def rendu(joueurs):
        N = {k: v for k, v in noeuds.items() if not (joueurs and len(v) > 3 and v[3])}
        h = max(v[1] for v in N.values()) * LY + BH + 24
        w = colonnes * LX
        P = lambda k: (N[k][0] * LX + LX / 2, N[k][1] * LY + BH / 2 + 12)
        o = [f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h:.0f}" role="img"><title>Comment on circule</title><rect width="100%" height="100%" fill="{PAPIER}"/>']
        fin = []
        for l in liens:
            a, b, t = l[:3]
            mj = len(l) > 3 and l[3]
            if a not in N or b not in N or (mj and joueurs):
                continue
            (x1, y1), (x2, y2) = P(a), P(b)
            coul = ROUGE if mj else ENCRE
            o.append(f'<path d="M{x1:.0f},{y1:.0f}L{x2:.0f},{y2:.0f}" stroke="{coul}" stroke-width="3"{' stroke-dasharray="7 6"' if mj else ''}/>')
            if t:
                mx, my = (x1 + x2) / 2, (y1 + y2) / 2
                L = t.split('\n')
                for i, x in enumerate(L):
                    y = my + (i - (len(L) - 1) / 2) * 15 + 5
                    c = f'<text x="{mx:.0f}" y="{y:.0f}" font-family="{SERIF}" font-size="14" font-style="italic" text-anchor="middle"'
                    fin.append(f'{c} fill="{PAPIER}" stroke="{PAPIER}" stroke-width="7" stroke-linejoin="round">{escape(x)}</text>{c} fill="{coul}">{escape(x)}</text>')
        o += fin
        for k, v in N.items():
            x, y = P(k)
            coul = ROUGE if len(v) > 3 and v[3] else ENCRE
            o.append(f'<rect x="{x - BW / 2:.0f}" y="{y - BH / 2:.0f}" width="{BW}" height="{BH}" rx="6" fill="{SOL}" stroke="{coul}" stroke-width="2.4"/>')
            L = v[2].split('\n')
            for i, t in enumerate(L):
                o.append(f'<text x="{x:.0f}" y="{y + (i - (len(L) - 1) / 2) * 18 + 5.5:.0f}" font-family="{SERIF}" font-size="16" font-weight="bold" fill="{coul}" text-anchor="middle">{escape(t)}</text>')
        o.append('</svg>')
        return ''.join(o)
    return rendu
