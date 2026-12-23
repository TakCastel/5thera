import re
from carte import *

ID = 'act-iii--course-to-the-stars'
W, H = 36, 27.2


class Vaisseau(Carte):
    """Un navire n'a pas de nord : la flèche devient « avant »."""

    def svg(self, joueurs=False):
        s = super().svg(joueurs)
        i = s.rfind('<path d="M', 0, s.rfind('>N</text>'))
        x, y = self.W * C + 1.3 * C - 40, C * 1.3
        return s[:i] + (f'<path d="M{x - 62:.0f},{y:.0f}l26,-8l-6,8l6,8z" fill="{ENCRE}"/><text x="{x - 28:.0f}" y="{y + 5:.0f}" font-family="{SERIF}" '
                        f'font-size="16" font-style="italic" fill="{ENCRE}">avant</text></svg>')


c = Vaisseau('L’Espoir de Cyrodiil', W, H, echelle='1 case = 1 m environ, sauf la vue de profil', graine=5)
LAITON, LAITON2, NEUF, PONT = '#d3ab62', '#b98c47', '#f0d99a', '#ecd9ac'
BOIS, CUIVRE, VERRE, BLEU, BLANC = '#d9c59a', '#b5652b', '#bfe0e6', '#4f8fa3', '#fbf6e8'
XA, XB, DEMI = 3.0, 33.0, 3.75     # proue, poupe, demi-largeur
Y1, Y2 = 4.75, 14.35               # axes des deux niveaux


def demi(x):
    t = (x - XA) / (XB - XA)
    if t <= 0 or t >= 1:
        return 0
    a = math.sin(math.pi / 2 * min(1, t / .4)) ** .82
    b = 1 - .42 * max(0, (t - .7) / .3) ** 2
    d = max(0, (t - .965) / .035)
    return DEMI * a * b * math.sqrt(max(0, 1 - .55 * d * d))


def coque(y):
    xs = [XA + (XB - XA) * (i / 90) ** 1.15 for i in range(91)]
    return Polygon([(x, y - demi(x)) for x in xs] + [(x, y + demi(x)) for x in reversed(xs)])


def rivet(x, y, r=2.1, mj=False):
    c._add(f'<circle cx="{x * C:.1f}" cy="{y * C:.1f}" r="{r}" fill="{ENCRE}"/>', mj)


def decoupe(ligne, zone, l, coul=ENCRE, amp=.012, tirets=None):
    for o in _l(ligne.intersection(zone)):
        c.trait(list(o.coords), l, coul, tirets, amp=amp)


def _l(g):
    return [x for x in ([g] if g.geom_type == 'LineString' else getattr(g, 'geoms', [])) if x.geom_type == 'LineString' and x.length > .05]


def _p(g):
    return [x for x in ([g] if g.geom_type == 'Polygon' else getattr(g, 'geoms', [])) if x.geom_type == 'Polygon']


# ---------- fond : gravure céleste très légère ----------
PALE = '#c4ab78'
c._add(f'<clipPath id="ciel"><path d="{c._path(box(-.7, -.6, W + .7, 19.1))}"/></clipPath><g clip-path="url(#ciel)">', dessous=True)
for r in (4.5, 9, 9.25, 13.5, 18, 18.25):
    c._add(f'<circle cx="{18 * C}" cy="{9.4 * C}" r="{r * C}" fill="none" stroke="{PALE}" stroke-width="1.2" opacity=".55"/>', dessous=True)
for a in range(0, 360, 5):
    r0, r1 = (18, 18.25) if a % 15 else (17.6, 18.6)
    t = math.radians(a)
    p, q = (18 + r0 * math.cos(t), 9.4 + r0 * math.sin(t)), (18 + r1 * math.cos(t), 9.4 + r1 * math.sin(t))
    if -.6 < q[0] < 36.6 and -.4 < q[1] < 18.7:
        c.trait([p, q], 1.1, PALE, dessous=True, amp=0)


def etoile(x, y, r, coul, dessous=True):
    pts = [(x + (r if i % 2 == 0 else r * .28) * math.cos(i * math.pi / 4), y + (r if i % 2 == 0 else r * .28) * math.sin(i * math.pi / 4)) for i in range(8)]
    c.forme(Polygon(pts), coul, 0, coul, dessous=dessous)


cadres = [coque(Y1).buffer(.5), coque(Y2).buffer(.5)]
for _ in range(90):
    x, y = c.r.uniform(-.4, 36.4), c.r.uniform(.2, 18.6)
    if all(not k.contains(Point(x, y)) for k in cadres):
        etoile(x, y, c.r.choice([.08, .1, .14, .2]), PALE)
c._add('</g>', dessous=True)


# ---------- coque commune aux deux niveaux ----------
PAS = 1.42


def bordage(y):
    g = coque(y)
    dedans = g.buffer(-.58)
    # ailerons et tuyères de poupe
    for s in (-1, 1):
        ail = Polygon([(29.4, y + s * (demi(29.4) - .1)), (31.2, y + s * 3.95), (33.9, y + s * 4.1), (33.5, y + s * 3.3), (32.4, y + s * (demi(32.4) - .1))])
        c.forme(affinity.translate(ail, .16, .2), ENCRE, 0, opacite=.22); c.forme(ail, LAITON2, 2.6)
        c.trait([(30.3, y + s * 3.35), (33.2, y + s * 3.72)], 1.3)
        c.forme(rect(32.7, y + s * 1.05 - .38, 1.15, .76), LAITON2, 2.4)
        for k in (.35, .65, .95):
            c.trait([(32.8 + k, y + s * 1.05 - .38), (32.8 + k, y + s * 1.05 + .38)], 1.1, amp=0)
    c.forme(affinity.translate(g, .2, .26), ENCRE, 0, opacite=.25)
    c.forme(g, LAITON, 4)
    bande = g.difference(dedans)
    n = 0
    x = XB
    while x > XA + 1.2:
        n += 1
        x0 = x - PAS
        for s, neuves in ((-1, (3, 4, 10, 15)), (1, (2, 8, 9, 13, 17))):
            if n in neuves:
                m = bande.intersection(box(x0, y, x, y + 5) if s > 0 else box(x0, y - 5, x, y))
                for p in _p(m):
                    c.forme(p, NEUF, 1.2)
                    for q in range(14):
                        o = p.buffer(-.1).exterior if not p.buffer(-.1).is_empty and p.buffer(-.1).geom_type == 'Polygon' else None
                        if o:
                            v = o.interpolate(q / 14, normalized=True); rivet(v.x, v.y, 1.5)
            for dx in (-.07, .07):
                if XA + 1 < x + dx < XB - .4:
                    rivet(x + dx * 1.6, y + s * (demi(x) - .18), 1.7); rivet(x + dx * 1.6, y + s * (demi(x) - .42), 1.7)
        decoupe(LineString([(x, y - 5), (x, y + 5)]), bande, 1.6)
        x = x0
    return g, dedans


# ================= NIVEAU HAUT =================
g1, d1 = bordage(Y1)
c.forme(d1, PONT, 3)
for k in range(-7, 8):
    decoupe(LineString([(XA, Y1 + k * .5), (XB, Y1 + k * .5)]), d1, 1, '#a98f5c')
for k in range(-7, 7):
    for x in range(4 + (k % 2), 33, 2):
        decoupe(LineString([(x, Y1 + k * .5), (x, Y1 + k * .5 + .5)]), d1, 1, '#a98f5c')
# rambarde
rail = d1.buffer(-.13)
c.forme(rail, 'none', 1.5)
for i in range(96):
    q = d1.buffer(-.065).exterior.interpolate(i / 96, normalized=True)
    rivet(q.x, q.y, 2.5)
# passerelle à gauche (en bas)
yb = Y1 + demi(14.6)
c.forme(rect(13.95, yb - .82, 1.3, .9), PONT, 0)
c.forme(rect(14.05, yb - .75, 1.1, 2.25), '#d8bd83', 2.4)
for k in range(1, 8):
    c.trait([(14.05, yb - .75 + .28 * k), (15.15, yb - .75 + .28 * k)], 1.2, amp=.01)
for x in (13.95, 15.25):
    c.trait([(x, yb - .7), (x + (.12 if x > 14.5 else -.12), yb + 1.45)], 1.6, tirets='4 4', amp=0); c.colonne(x, yb - .7, .1)
c.texte(16.0, yb + 1.15, 'passerelle', 14, italique=True, ancre='start')


# verre de garde
def verre(x0, x1, s):
    ln = LineString([(x0 + (x1 - x0) * i / 12, Y1 + s * (demi(x0 + (x1 - x0) * i / 12) - .75)) for i in range(13)])
    c.forme(ln.buffer(.17, cap_style='flat'), VERRE, 2, BLEU)
    for i in range(1, 6):
        a = ln.interpolate(i / 6, normalized=True)
        c.trait([(a.x - .1, a.y + .1), (a.x + .1, a.y - .1)], 1.1, BLANC, amp=0)
    for f in (0, 1):
        a = ln.interpolate(f, normalized=True)
        c.forme(rect(a.x - .12, a.y - .24, .24, .48), LAITON2, 1.8)


for s in (-1, 1):
    verre(9.8, 13.0, s); verre(16.8, 20.4, s); verre(23.2, 26.8, s)
# poste de barre
cab = poly((5.75, Y1 - .55), (6.5, Y1 - 1.3), (9.0, Y1 - 1.5), (9.0, Y1 + 1.5), (6.5, Y1 + 1.3), (5.75, Y1 + .55))
c.forme(affinity.translate(cab, .12, .16), ENCRE, 0, opacite=.25)
c.forme(cab, SOL, 5)
for a, b in (((5.75, -.55), (5.75, .55)), ((5.75, -.55), (6.5, -1.3)), ((5.75, .55), (6.5, 1.3)), ((6.5, -1.3), (8.6, -1.47)), ((6.5, 1.3), (8.6, 1.47))):
    c.trait([(a[0], Y1 + a[1]), (b[0], Y1 + b[1])], 4.5, VERRE, amp=0)
for a in ((5.75, -.55), (5.75, .55), (6.5, -1.3), (6.5, 1.3), (7.55, -1.385), (7.55, 1.385)):
    rivet(a[0], Y1 + a[1], 4)
c.forme(rect(8.88, Y1 - .42, .26, .84), PONT, 2)
c.forme(cercle(6.75, Y1, .46), 'none', 3.2, '#7a5a33')
for a in range(0, 180, 45):
    t = math.radians(a)
    c.trait([(6.75 - .62 * math.cos(t), Y1 - .62 * math.sin(t)), (6.75 + .62 * math.cos(t), Y1 + .62 * math.sin(t))], 2, '#7a5a33', amp=0)
c.forme(cercle(6.75, Y1, .13), LAITON, 1.6)
c.forme(rect(7.35, Y1 - 1.22, 1.15, .62), BLANC, 1.8); c.forme(cercle(7.7, Y1 - .91, .2), 'none', 1.1); c.forme(cercle(8.18, Y1 - .97, .11), '#c9765c', 1.1)
c.trait([(7.88, Y1 - .85), (8.08, Y1 - .92)], 1, tirets='2 3', amp=0)
c.numero(8.0, Y1 + .55, 1)


def ecoutille(x, y, n, dx=1.0):
    c.forme(rect(x - .62, y - .62, 1.24, 1.24), LAITON2, 2.6)
    c.forme(rect(x - .45, y - .45, .9, .9), '#4a3b2a', 2)
    for k in (-.17, .17):
        c.trait([(x + k, y - .42), (x + k, y + .42)], 2.4, LAITON, amp=0)
    for k in (-.28, -.09, .1, .29):
        c.trait([(x - .17, y + k), (x + .17, y + k)], 2, LAITON, amp=0)
    for a in (-.54, .54):
        for b in (-.54, .54):
            rivet(x + a, y + b, 1.8)
    c.numero(x + dx, y, n)


ecoutille(10.6, Y1, 3, 1.15); ecoutille(27.0, Y1, 5, -1.15)
# trappe du cœur
c.forme(cercle(18, Y1, 1.18), VERRE, 0, opacite=.7); c.forme(cercle(18, Y1, .98), LAITON2, 3); c.forme(cercle(18, Y1, .76), LAITON, 1.8)
for a in range(0, 360, 30):
    rivet(18 + .87 * math.cos(math.radians(a)), Y1 + .87 * math.sin(math.radians(a)), 2)
for a in range(0, 180, 60):
    t = math.radians(a)
    c.trait([(18 - .74 * math.cos(t), Y1 - .74 * math.sin(t)), (18 + .74 * math.cos(t), Y1 + .74 * math.sin(t))], 1.5, amp=0)
c.forme(cercle(18, Y1, .24), '#4a3b2a', 1.6); c.numero(19.65, Y1, 4)
c.numero(22.4, Y1 - .1, 2)


# cordages
def cordage(x, y, r=.38):
    for k in (1, .7, .4):
        c._add(f'<circle cx="{x * C:.1f}" cy="{y * C:.1f}" r="{r * k * C:.1f}" fill="none" stroke="#7a5a33" stroke-width="3.2"/><circle cx="{x * C:.1f}" cy="{y * C:.1f}" r="{r * k * C:.1f}" fill="none" stroke="#d3b27a" stroke-width="1.4" stroke-dasharray="4 2"/>')
    c.trait([(x + r, y), (x + .75, y)], 2.4, '#7a5a33', amp=0)


def taquet(x, y):
    c.trait([(x - .2, y), (x + .2, y)], 4, amp=0); rivet(x, y, 3)


for x, s in ((14.9, -1), (21.8, -1), (12.0, 1), (21.8, 1), (28.6, -1), (28.6, 1)):
    yy = Y1 + s * (demi(x) - (1.35 if x != 12.0 else 1.5))
    cordage(x, yy); taquet(x + .75, Y1 + s * (demi(x) - 1.02 if x != 12.0 else demi(12) - 1.15))
c.caisse(24.0, Y1 + .95, .6); c.caisse(24.7, Y1 + 1.15, .5); c.tonneau(25.5, Y1 + 1.4)
c.caisse(15.3, Y1 - 1.75, .55); c.tonneau(16.25, Y1 - 1.45)
c.forme(rect(30.5, Y1 - .95, .5, 1.9), BOIS, 1.8); c.trait([(30.5, Y1), (31, Y1)], 1.2)
c.numero(25.0, Y1 - demi(25) + 1.42, 6)
c.texte(5.0, .55, 'Niveau haut : le pont', 19, italique=True)
c.texte(18, .35, 'flanc droit', 15, italique=True); c.texte(23.6, 9.15, 'flanc gauche', 15, italique=True)
c.texte(1.2, Y1, 'avant', 16, italique=True); c.texte(34.75, Y1 + 5.0, 'arrière', 16, italique=True)

# ================= NIVEAU BAS =================
g2, d2 = bordage(Y2)
c.forme(d2, LAITON2, 3)
# membrures visibles dans la proue et la poupe
for x in (4.8, 5.3, 5.8, 30.4, 31.2, 32.0):
    decoupe(LineString([(x, Y2 - 5), (x, Y2 + 5)]), d2, 2)
PLANCHER = '#f3e6c4'


def piece(g):
    c.forme(g, PLANCHER, 0)
    for x in range(0, W):
        decoupe(LineString([(x, 0), (x, H)]), g, 1, GRILLE, 0)
    for y in range(0, 27):
        decoupe(LineString([(0, y + .35), (W, y + .35)]), g, 1, GRILLE, 0)
    c.forme(g, 'none', 5.5)


dd = d2.buffer(-.1)
s7 = dd.intersection(box(6.3, 0, 14.15, 30)); s10 = dd.intersection(box(21.85, 0, 29.7, 30))
s9 = dd.intersection(box(14.6, 0, 21.4, Y2 + 1.62)); s8 = dd.intersection(box(14.6, Y2 + 2.02, 21.4, 30))
for s in (s7, s10, s9, s8):
    piece(s)
ym = Y2 + 2.55
for x in (14.37, 21.62):
    c.forme(rect(x - .32, ym - .42, .64, .84), PLANCHER, 0); c.trait([(x - .24, ym - .42), (x + .24, ym - .42)], 3, amp=0); c.trait([(x - .24, ym + .42), (x + .24, ym + .42)], 3, amp=0)
c.forme(rect(21.45, ym - .42, .34, .84), LAITON, 2.2)
c.forme(rect(18.75, Y2 + 1.52, 1.0, .6), PLANCHER, 0); c.forme(rect(18.75, Y2 + 1.65, 1.0, .34), LAITON, 2.4)


def hamac(x, y):
    c.trait([(x - .85, y), (x - .62, y - .12)], 1.3, amp=0); c.trait([(x - .85, y), (x - .62, y + .12)], 1.3, amp=0)
    c.trait([(x + .85, y), (x + .62, y - .12)], 1.3, amp=0); c.trait([(x + .85, y), (x + .62, y + .12)], 1.3, amp=0)
    c.forme(affinity.scale(cercle(x, y, .66), 1, .4), '#e9d3a6', 1.8)
    c.trait([(x - .45, y), (x + .45, y)], 1, amp=.01); rivet(x - .87, y, 2.6); rivet(x + .87, y, 2.6)


def echelle_bas(x, y):
    c.forme(rect(x - .45, y - .45, .9, .9), '#e2cf9f', 1.6)
    for k in (-.17, .17):
        c.trait([(x + k, y - .4), (x + k, y + .4)], 2.6, '#7a5a33', amp=0)
    for k in (-.28, -.09, .1, .29):
        c.trait([(x - .17, y + k), (x + .17, y + k)], 2, '#7a5a33', amp=0)


# 7 : couchettes
for x, y in ((10.3, -1.75), (12.6, -2.45), (12.6, -1.75), (10.3, 1.75), (12.5, 2.3), (8.2, -1.05), (12.6, -1.05), (8.2, 1.05)):
    hamac(x, Y2 + y)
c.table(12.1, Y2 - .3, 1.35, .75); c.forme(cercle(12.5, Y2 + .08, .1), SOL, 1.1); c.forme(cercle(13.0, Y2 + .05, .1), SOL, 1.1)
for x in (12.4, 13.1):
    c.forme(rect(x - .13, Y2 + .55, .26, .22), SOL, 1.3)
echelle_bas(10.6, Y2); c.numero(9.0, Y2, 7)
c.forme(rect(12.1, Y2 + 1.35, .6, .4), BOIS, 1.6); c.trait([(12.1, Y2 + 1.55), (12.7, Y2 + 1.55)], 1.1, amp=0)
# 9 : le cœur
hx, hy = 18, Y2 - .72
for a, r in ((210, 3.2), (330, 3.2)):
    t = math.radians(a)
    c.trait([(hx + 1.2 * math.cos(t), hy + 1.2 * math.sin(t)), (hx + r * math.cos(t), hy + r * .72 * math.sin(t)), (hx + (3.4 if a == 330 else -3.4), hy - 1.15)], 4.5, CUIVRE, amp=0)
for r, o in ((1.75, .3), (1.5, .4)):
    c.forme(cercle(hx, hy, r), VERRE, 0, opacite=o)
c.forme(cercle(hx, hy, 1.2).difference(cercle(hx, hy, .98)), LAITON, 2.2)
for a in range(0, 360, 20):
    rivet(hx + 1.09 * math.cos(math.radians(a)), hy + 1.09 * math.sin(math.radians(a)), 1.7)
c.cristal(hx, hy, .74); c.trait([(hx - .4, hy - .15), (hx + .4, hy - .15)], 1.1, amp=0); c.trait([(hx + .06, hy - .15), (hx + .2, hy + .7)], 1, amp=0)
for a in range(30, 390, 60):
    t = math.radians(a)
    p = lambda r, d=0: (hx + r * math.cos(t + d), hy + r * math.sin(t + d))
    c.forme(Polygon([p(1.42, -.13), p(1.42, .13), p(.8, .1), p(.5, 0), p(.8, -.1)]), LAITON2, 1.7)
for a in range(0, 360, 45):
    t = math.radians(a + 22.5)
    x, y = hx + 2.35 * math.cos(t), hy + 1.98 * math.sin(t)
    c.forme(affinity.rotate(rect(x - .22, y - .17, .44, .34).buffer(.05), a + 112), '#b98a72', 1.6)
c.numero(15.15, Y2 - 2.45, 9)
c.numero(16.6, ym, 8)
# 10 : la réserve
echelle_bas(27.0, Y2)
c.etagere(22.1, Y2 - 2.98, 3.4, .45)
for x, y in ((22.2, -2.2), (22.2, -1.55), (22.85, -2.15), (26.5, -2.35), (27.15, -2.2)):
    c.caisse(x, Y2 + y, .55)
for x, y in ((24.2, 2.6), (24.8, 2.62), (25.4, 2.55), (24.5, 2.05), (25.1, 2.03)):
    c.tonneau(x, Y2 + y)
c.table(28.65, Y2 - 1.0, .7, 1.9)
for y in (-.7, -.3, .15, .55):
    c.trait([(28.78, Y2 + y), (29.2, Y2 + y + .12)], 2, amp=0)
c.forme(rect(26.6, Y2 + 1.75, .7, .5), '#8b8f94', 2.4); c.forme(rect(26.72, Y2 + 1.87, .46, .26), 'none', 1.2); c.texte(27.95, Y2 + 2.0, 'coffret', 13, italique=True)
c.numero(24.0, Y2, 10)
# machinerie de poupe
c.rouage(30.9, Y2 - 1.1, .62, 11); c.rouage(31.75, Y2 - .1, .55, 10); c.rouage(30.85, Y2 + .85, .6, 11)
c.texte(5.0, 10.6, 'Niveau bas', 19, italique=True)
# correspondances entre les niveaux
for x in (10.6, 27.0):
    c.fleche(x, 8.95, x, 10.15, tirets='5 5')

# ---------- secrets du MJ ----------
c.trait([(34.3, 3.6), (32.0, Y1 + .1), (29.8, Y1), (27.85, Y1)], 3, ROUGE, '9 7', mj=True)
c.fleche(28.3, Y1, 27.8, Y1, ROUGE, mj=True)
c.trait([(26.45, Y2 + .3), (24.6, Y2 + 1.15), (23.0, ym), (19.5, ym), (19.25, Y2 + 2.25)], 3, ROUGE, '9 7', mj=True)
c.fleche(19.25, Y2 + 2.5, 19.25, Y2 + 2.12, ROUGE, mj=True)
c._add(f'<circle cx="{19.25 * C}" cy="{(Y2 + 1.2) * C:.1f}" r="11" fill="{SOL}" stroke="{ROUGE}" stroke-width="2.4"/><path d="M{19.25 * C - 6},{(Y2 + 1.2) * C + 5:.1f}l6,-11l6,11M{19.25 * C - 7},{(Y2 + 1.2) * C - 1:.1f}h14" stroke="{ROUGE}" stroke-width="2" fill="none"/>', True)
dech = Polygon([(35.2, .5), (35.0, 1.5), (35.5, 2.0), (34.7, 3.0), (35.3, 3.7), (34.75, 4.9), (35.4, 5.6), (35.0, 6.8), (35.75, 5.7), (35.55, 4.8), (36.2, 3.8), (35.7, 3.0), (36.1, 1.9), (35.5, 1.4)])
c.forme(dech, '#5a1a10', 2.4, ROUGE, mj=True)
for k in range(9):
    x, y = c.r.uniform(33.0, 34.5), c.r.uniform(.4, 2.9)
    c.trait([(x - .16, y - .08), (x, y + .04), (x + .16, y - .08)], 2, ROUGE, mj=True, amp=0)
c.texte(33.2, -.25, 'déchirure', 15, ROUGE, italique=True, mj=True)
# septième plaque en partant de l'arrière, flanc droit
xp1, xp0 = XB - 6 * PAS, XB - 7 * PAS
plaque = g1.difference(d1).intersection(box(xp0, 0, xp1, Y1))
c.forme(plaque, ROUGE, 2.6, ROUGE, mj=True, opacite=.55)
c.texte((xp0 + xp1) / 2 + .1, .35, '7e plaque', 15, ROUGE, italique=True, mj=True)
for x, y in ((7.7, Y1 - .91), (hx - 1.1, hy - .65), (12.4, Y2 + demi(12.4) - .28)):
    c.piege(x, y)

# ================= VUE DE PROFIL =================
PX, PY, PW, PH = .1, 19.35, 35.8, 7.25
NUIT = '#322c33'
c.forme(rect(PX, PY, PW, PH), NUIT, 3)
c._add(f'<clipPath id="nuit"><path d="{c._path(rect(PX, PY, PW, PH))}"/></clipPath><g clip-path="url(#nuit)">')
for _ in range(150):
    x, y = c.r.uniform(PX, PX + PW), c.r.uniform(PY, PY + PH)
    if c.r.random() < .16:
        etoile(x, y, c.r.uniform(.12, .2), '#e8dabb', False)
    else:
        c._add(f'<circle cx="{x * C:.0f}" cy="{y * C:.0f}" r="{c.r.uniform(.8, 1.9):.1f}" fill="#e8dabb" opacity="{c.r.uniform(.4, 1):.2f}"/>')
def clair(x, y, t, taille):
    c._add(f'<text x="{x * C:.1f}" y="{y * C + taille * .35:.1f}" font-family="{SERIF}" font-size="{taille}" font-style="italic" text-anchor="middle" fill="#f3e6c4">{t}</text>')


# Masser
mx, my, mr = 3.3, 23.2, 4.3
c.forme(cercle(mx, my, mr + .3), '#b5563b', 0, opacite=.18)
c.forme(cercle(mx, my, mr), '#b0593f', 2.6, '#1d181c')
lune = cercle(mx, my, mr - .05)
c.forme(lune.difference(cercle(mx + 1.1, my - .5, mr)), '#5e2a20', 0, opacite=.55)
for x, y, r in ((4.9, 21.7, .7), (3.2, 23.6, .95), (5.7, 23.7, .45), (2.2, 21.2, .5), (4.8, 25.2, .6), (1.6, 24.8, .55), (6.3, 22.4, .25), (3.9, 20.4, .3), (6.2, 24.9, .28)):
    c.forme(cercle(x, y, r), '#8f4430', 1.4, '#4b211a'); c.forme(cercle(x + r * .14, y + r * .14, r * .72), '#bd6a4e', 0)
clair(3.3, 25.95, 'Masser', 19)
# Nirn
nx, ny, nr = 35.0, 27.2, 5.6
c.forme(cercle(nx, ny, nr + .35), '#9ec6d2', 0, opacite=.22)
c.forme(cercle(nx, ny, nr), '#7fa9b0', 2.6, '#1d181c')
for g in (poly((31.2, 24.6), (32.4, 23.6), (33.8, 23.4), (34.3, 24.3), (33.5, 25.1), (33.9, 26.2), (32.6, 26.8), (31.6, 26.0)), poly((34.8, 22.4), (36, 22.6), (36, 24.6), (35.2, 24.1))):
    c.forme(g.buffer(.25).buffer(-.12).intersection(cercle(nx, ny, nr - .1)), '#c3c79b', 1.6)
for q in ([(30.6, 25.6), (31.8, 25.2), (33.2, 25.5)], [(32.6, 23.0), (34.0, 22.8), (35.2, 23.2)], [(33.4, 26.4), (34.6, 26.1), (35.8, 26.3)]):
    c.trait(q, 5, '#f6f1e2', amp=.03)
c._add(f'<text x="{33.0 * C:.0f}" y="{24.6 * C:.0f}" font-family="{SERIF}" font-size="19" font-style="italic" text-anchor="middle" fill="{ENCRE}">Nirn</text>')
# route
c.trait([(29.8, 23.9), (27.4, 23.6)], 2, '#e8dabb', '3 9', amp=0); c.trait([(10.3, 23.2), (8.0, 23.2)], 2, '#e8dabb', '3 9', amp=0)
# le navire de profil, avant à gauche
qx = lambda x: 10.8 + (x - XA) * .53
haut = [(10.6, 21.75), (11.6, 22.1), (13.2, 22.25), (24.5, 22.25), (26.2, 22.1), (26.7, 21.95)]
bas = [(26.6, 22.9), (25.6, 23.75), (23.6, 24.35), (20.0, 24.65), (16.5, 24.55), (13.6, 23.95), (11.7, 23.0)]
prof = Polygon(haut + bas).buffer(.22).buffer(-.22)
for s in (0, 1):
    c.forme(poly((25.0, 22.4 + s * .75), (26.9, 21.15 + s * 2.6), (27.8, 21.05 + s * 2.8), (26.7, 22.75 + s * .35)), LAITON2, 2.2)
c.forme(rect(26.3, 22.55, .75, .42), LAITON2, 2)
c.forme(prof, LAITON, 3)
for k, (a, b) in enumerate(((22.85, 0), (23.45, 0), (24.0, 0))):
    decoupe(LineString([(10, a - .25), (13, a), (20, a + .1), (28, a - .2)]), prof, 1.3)
for i in range(17):
    x = 11.9 + i * .9
    for j, (a, b) in enumerate(((22.1, 22.9), (22.9, 23.5), (23.5, 24.05), (24.05, 24.8))):
        decoupe(LineString([(x + .45 * (j % 2), a), (x + .45 * (j % 2), b)]), prof, 1.1)
for x, y in ((14.2, 22.93), (20.5, 23.55), (22.75, 22.95), (16.9, 23.52)):
    p = rect(x, y, .88, .5).intersection(prof); c.forme(p, NEUF, 1.3)
    for dx in (.12, .44, .76):
        rivet(x + dx, y + .1, 1.3); rivet(x + dx, y + .4, 1.3)
for i in range(9):
    x = 13.4 + i * 1.35
    if i != 4:
        c.forme(cercle(x, 22.62, .14), '#f5d98a', 1.6)
c.forme(cercle(18.8, 23.2, .85), VERRE, 0, opacite=.35); c.forme(cercle(18.8, 23.2, .42), VERRE, 2.2); c.cristal(18.8, 23.2, .27)
# rambarde, cabine et verres de garde
c.trait([(14.7, 21.85), (26.0, 21.8)], 1.8, '#e8dabb', amp=0)
for i in range(24):
    x = 14.7 + i * .49
    c.trait([(x, 21.85), (x, 22.22)], 1.4, '#e8dabb', amp=0)
for x in (15.0, 18.0, 21.4):
    c.forme(rect(x, 21.05, 1.9, 1.12), VERRE, 1.8, '#e8f4f6', opacite=.45); c.trait([(x + .3, 21.95), (x + .75, 21.25)], 1.3, '#f6fbfb', amp=0); c.trait([(x + .6, 21.95), (x + 1.05, 21.25)], 1.3, '#f6fbfb', amp=0)
c.forme(poly((12.3, 22.2), (12.55, 21.35), (13.9, 21.25), (14.0, 22.25)), LAITON2, 2.2)
c.forme(poly((12.55, 21.98), (12.72, 21.5), (13.2, 21.47), (13.2, 21.98)), '#f5d98a', 1.6); c.forme(rect(13.33, 21.46, .44, .52), '#f5d98a', 1.6)
c.forme(poly((12.45, 21.38), (12.9, 21.05), (13.7, 21.02), (14.0, 21.28)), LAITON, 2)
clair(18.8, 20.1, 'De profil, en route vers Masser', 19)
clair(18.8, 25.65, 'le cœur', 16); c.trait([(18.8, 25.3), (18.8, 24.85)], 1.4, '#e8dabb', amp=0)
clair(12.2, 20.5, 'poste de barre', 16); c.trait([(12.8, 20.75), (13.0, 21.0)], 1.4, '#e8dabb', amp=0)
c._add('</g>')
c.forme(rect(PX, PY, PW, PH), 'none', 4)

LEGENDE = [
    (1, 'Le poste de barre', 'Petite cabine vitrée à l’avant. C’est ici qu’on tient le poste « barre ». La carte du ciel est posée à côté de la roue.', False),
    (2, 'Le pont', 'À ciel ouvert, bordé d’une rambarde, avec les cordes et les amarres sur les deux côtés. C’est le poste « pont ». Les diablotins s’y posent d’abord.', False),
    (3, 'L’écoutille avant', 'Une trappe et une échelle, qui descendent aux couchettes (7).', False),
    (4, 'La trappe du cœur', 'Juste au-dessus de la chambre du cœur (9). Elle reste fermée et verrouillée pendant le voyage.', False),
    (5, 'L’écoutille arrière', 'Une trappe et une échelle, qui descendent à la réserve (10). C’est elle qui refuse de se fermer au décollage, et l’officier daedra passera par là.', False),
    (6, 'Les plaques de verre de garde', 'Six, trois de chaque côté, dressées le long de la rambarde. Elles retiennent l’air. Il en manque si le groupe en a cédé ou perdu au Marais noir.', False),
    (7, 'Les couchettes', 'Des hamacs et une table. On en sort par l’échelle ou par la coursive.', False),
    (8, 'La coursive', 'Couloir d’un seul pas de large, le long du flanc gauche. Deux personnes ne peuvent pas s’y croiser. C’est ici qu’on barre la route aux Daedra.', False),
    (9, 'La chambre du cœur', 'La grosse pierre d’éthérium dans son berceau de pinces, avec la bride autour et les coussins des mages en cercle. C’est le poste « tissage », où l’on aide les mages à maintenir le sort qui porte le navire. Une seule porte, sur la coursive.', False),
    (10, 'La réserve', 'Vivres, outils, et le coffret de plomb du fragment si personne ne le porte sur soi.', False),
]
SIGNES = ('Pointillé rouge : le trajet du kynreeve, l’officier daedra qui attaque le navire, depuis la déchirure ouverte dans le Vide jusqu’à la porte du cœur, qu’il atteint au troisième tour. Rond rouge sur cette porte : l’endroit où il grave son glyphe, une marque magique. '
          'Petites ailes rouges : les diablotins, qui arrivent par l’arrière. Plaque rouge : la septième en partant de l’arrière, sur le flanc droit, celle qu’Helvion descend redresser. '
          'Croix rouges : ce que le saboteur a pu abîmer, c’est-à-dire la carte du ciel, une pince du berceau et un signe magique de la coque. '
          'Plaques plus claires : les réparations récentes. Les deux flèches entre les niveaux relient chaque écoutille à son échelle.')
