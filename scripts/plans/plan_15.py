from carte import *
from carte import _lines


class Coupe(Carte):
    """Coupe verticale : le nord est à droite, pas en haut."""

    def svg(self, joueurs=False):
        s = super().svg(joueurs)
        h = s.rindex('<path d=', 0, s.index('stroke-width="1.35"'))  # la teinte de la roche passe sous les hachures
        s = s[:h] + self.roche + s[h:]
        i = s.rindex('<path d="M', 0, s.rindex('>N</text>'))
        x, y = (self.W + 1.3) * C - 20, C * 1.2
        return s[:i] + (f'<path d="M{x + 26},{y}l-26,-8l6,8l-6,8z" fill="{ENCRE}"/><text x="{x - 10}" y="{y + 5}" font-family="{SERIF}" '
                        f'font-size="15" font-weight="bold" fill="{ENCRE}" text-anchor="end">nord</text>'
                        f'<path d="M{1.3 * C},{y}l26,-8l-6,8l6,8z" fill="{ENCRE}"/><text x="{1.3 * C + 36}" y="{y + 5}" font-family="{SERIF}" '
                        f'font-size="15" font-weight="bold" fill="{ENCRE}">sud</text></svg>')


# 1 case = 3 m. Sud à gauche, nord à droite.
ID = 'act-iv--resolution-activation-or-failure'
c = Coupe('Le Bastion des étoiles, de la surface au Pylône', 35, 26, echelle='1 case = 3 m', graine=15, exterieur=True)
PIERRE, LAITON, VERRE, CENDRE, OR = '#d8c8a2', '#d9b878', '#c6dbe0', '#cdb48c', '#d6a23a'
CIEL = '#46525a'
S = 6.2                      # niveau de la plaine
X = 19.3                     # axe de l'observatoire
F = 11.3                     # sol de l'observatoire


def bezier(p0, p1, p2, n=14):
    return [((1 - t) ** 2 * p0[0] + 2 * t * (1 - t) * p1[0] + t * t * p2[0], (1 - t) ** 2 * p0[1] + 2 * t * (1 - t) * p1[1] + t * t * p2[1]) for t in [i / n for i in range(n + 1)]]


def dehors(g, pas=None):
    c._add(g, False, True)


# ---------- le sol de la lune ----------
sol = [(-1, S), (1, S + .05), (5.6, S), (6.3, S - .02), (6.35, S - 1.1), (6.9, S - 1.9), (7.7, S - 2.25), (8.5, S - 1.9), (9.4, S - .9), (10.6, S - .1), (12, S + .35), (15, S + .5),
       (18, S + .42), (22, S + .55), (26, S + .45), (30, S + .6), (36, S + .5)]
sommet = LineString(sol)
lune_ = Polygon(sol + [(36, 27), (-1, 27)])

# ---------- salles (creusées dans la roche) ----------
pente = lambda x: S + (x - 6.4) * (F - S) / (X - 3.2 - 6.4)
cou = [(6.35, pente(6.35) - .95), (6.35, pente(6.35))]
FOSSES = (8.2, 10.7, 13.2)
for x in FOSSES:
    cou += [(x, pente(x)), (x, pente(x) + 1.6), (x + .8, pente(x) + 1.6), (x + .8, pente(x + .8))]
cou += [(X - 3.1, F), (X - 3.1, F - .95)]
c.salle(Polygon(cou))
obs = unary_union([rect(X - 3.33, F - 1, 6.66, 1), affinity.scale(cercle(X, F - 1, 3.33), 1, .72).intersection(rect(X - 4, 5, 8, F - 6))])
c.salle(obs)
# marches et porte ronde
esc = poly((X - .9, F - .1), (X + 1.15, F - .1), (X + 1.15, F + 1.25), (X + .3, F + 1.25), (X + .3, F + .95), (X, F + .95), (X, F + .65), (X - .3, F + .65), (X - .3, F + .35), (X - .6, F + .35), (X - .6, F))
P0, P1, HAUT, BAS = X + 1.5, X + 4.83, F + .42, 25.1
pal = [poly((P0 - .1, HAUT + .85), (P0 + 1.3, HAUT + .85), (P0 + 1.1, HAUT + 1.15), (P0 - .1, HAUT + 1.5)),
       poly((P1 + .1, 18.2), (P1 - 1.3, 18.2), (P1 - 1.1, 18.5), (P1 + .1, 18.85)),
       poly((P1 + .1, 24.2), (P1 - 1.8, 24.2), (P1 - 1.6, 24.5), (P1 + .1, 24.85))]
c.salle(rect(P0, HAUT, P1 - P0, BAS - HAUT).difference(unary_union(pal)))
c.salle(esc); c.salle(rect(X + 1.1, F + .42, .5, .83))
# salle du Pylône
R0, R1, RS = P1 + .55, 34.5, 24.2
RX = (R0 + R1) / 2
c.salle(poly((R0, RS), (R0, 17.6), (R0 + .35, 16), (R0 + 1.2, 14.4), (R0 + 1.6, 13), (R1 - 1.6, 13), (R1 - 1.2, 14.4), (R1 - .35, 16), (R1, 17.6), (R1, RS)))
c.salle(rect(P1 - .1, RS - 1.15, .8, 1.15))
creux = unary_union(c.sols)

# ---------- roche ----------
c.roche = f'<path d="{c._path(lune_)}" fill="#e2d2ab"/>'
libre = lune_.difference(creux.buffer(1.05))
ENCARTS = [cercle(6.9, 19.2, 5.6), rect(13, 13.5, 6.4, 5.4), rect(13, 19.6, 6.4, 5.4)]
for g in ENCARTS:
    libre = libre.difference(g.buffer(.3))
strates = ''
for k in range(26):
    y = S + 1 + k * .8
    l = LineString([(x * .5 - 1, y + .35 * math.sin(x * .16 + k * .35) + .12 * math.sin(x * .5 + k)) for x in range(75)])
    for m in _lines(l.intersection(libre)):
        d, t = 0, c.r.uniform(0, 1)
        while d < m.length:
            e = c.r.uniform(.6, 2.6)
            a = [m.interpolate(min(m.length, d + e * i / 5)) for i in range(6)]
            strates += c._main([(p.x, p.y) for p in a], .02)
            d += e + c.r.uniform(.3, 1.6)
c._add(f'<path d="{strates}" fill="none" stroke="#9c8358" stroke-width="1.3" stroke-linecap="round"/>', dessous=True)
for _ in range(60):
    x, y = c.r.uniform(.3, 34.7), c.r.uniform(8, 25.6)
    if libre.buffer(-.35).contains(Point(x, y)):
        c.rocher(x, y, c.r.uniform(.14, .3))

# ---------- ciel ----------
ciel = Polygon([(-1, -1), (36, -1)] + list(reversed(sol)))
c.forme(ciel, CIEL, 0)
for k in range(14):
    y = .25 + k * .42
    for m in _lines(LineString([(-1, y), (36, y)]).intersection(ciel)):
        c.trait(list(m.coords), 1, '#5d6a72', amp=.025)
NX, NY = 14.6, 2.7
et = []
while len(et) < 95:
    x, y = c.r.uniform(.3, 34.7), c.r.uniform(.2, 6.2)
    if ciel.contains(Point(x, y).buffer(.25)) and math.dist((x, y), (NX, NY)) > 2.5 and not rect(25.6, .2, 9, 4.9).contains(Point(x, y)) and not rect(0, 1.4, 6.6, 5).contains(Point(x, y)):
        et.append((x, y))
        r = c.r.choice((.03, .03, .04, .06))
        c.forme(cercle(x, y, r), SOL, 0)
        if r > .05:
            c.trait([(x - .17, y), (x + .17, y)], 1, SOL, amp=0); c.trait([(x, y - .17), (x, y + .17)], 1, SOL, amp=0)
# Nirn
c.forme(cercle(NX, NY, 2.25), '#7f97a0', 0, opacite=.35)
c.forme(cercle(NX, NY, 2), '#a9c6cd', 2.4)
for pts in (((-1.2, -1), (-.5, -1.35), (.3, -1.2), (.7, -.7), (.35, -.2), (.55, .3), (-.1, .55), (-.6, .2), (-1.25, .25), (-1.55, -.3)), ((.95, .1), (1.5, -.2), (1.65, .4), (1.2, .9), (.8, .65)), ((-.7, 1), (.1, 1.05), (.2, 1.5), (-.5, 1.55))):
    c.forme(Polygon([(NX + a, NY + b) for a, b in pts]), '#c3c79b', 1.4)
c.forme(cercle(NX, NY, 2).difference(cercle(NX - .75, NY - .35, 2.05)), CIEL, 0, opacite=.45)
c.trait(bezier((NX - 1.7, NY - .3), (NX - .6, NY - .75), (NX + .5, NY - .4)), 3, SOL); c.trait(bezier((NX - .9, NY + .85), (NX + .2, NY + .55), (NX + 1.1, NY + 1.1)), 3, SOL)
c.texte(NX + 2.5, NY - 1.3, 'Nirn', 17, SOL, italique=True, ancre='start'); c.dessus[-1] = (False, c.dessus[-1][1].replace(f'stroke="{SOL}" stroke-width="5"', f'stroke="{CIEL}" stroke-width="5"', 1))

# ---------- surface : ligne de sol, vaisseau, crête ----------
c.trait([p for p in sol], 4, amp=.02)
c.forme(Polygon(sol[:4] + [(6.35, S + .55), (3, S + .8), (-1, S + .75)]), CENDRE, 0)
for _ in range(20):
    x = c.r.uniform(.2, 6)
    y = c.r.uniform(S + .15, S + .6)
    c.trait([(x, y), (x + .35, y)], 1, '#8a7447', amp=.01)
for _ in range(26):
    x = c.r.uniform(6.8, 9)
    y0 = sommet.intersection(LineString([(x, 0), (x, 12)])).y
    y = c.r.uniform(y0 + .25, min(y0 + 1.6, S - .85 + (x - 6.4) * .5))
    c.trait([(x, y), (x + c.r.uniform(-.2, .2), y + .3)], 1.3, amp=.01)
# vaisseau vu de profil
VX, VY = 3.1, 3.5
B = S - .1
for q in (0, 1):
    c.forme(poly((VX - 2.1, B - 1.5 + q * .5), (VX - 2.95, B - 2.5 + q * 1.7), (VX - 2.6, B - 2.55 + q * 1.75), (VX - 1.75, B - 1.35 + q * .3)), '#b98c47', 1.8)
flanc = Polygon([(VX - 2.3, B - 1.75), (VX - 1.9, B - 1.6), (VX + 1.9, B - 1.6), (VX + 2.75, B - 1.9), (VX + 2.2, B - .85), (VX + 1.4, B - .2), (VX + .2, B), (VX - 1.2, B - .1), (VX - 2, B - .6)])
c.forme(flanc, '#d3ab62', 2.8)
for y in (B - 1.2, B - .8, B - .4):
    for l in _lines(LineString([(VX - 3, y), (VX + 3, y)]).intersection(flanc)):
        c.trait(list(l.coords), 1.1, amp=0)
for x in (-1.5, -.8, .8, 1.5):
    c.forme(cercle(VX + x, B - 1.38, .1), '#f5d98a', 1.2)
c.forme(cercle(VX, B - .85, .26), '#bfe0e6', 1.8)
c.forme(rect(VX + .9, B - .75, .55, .32), '#f0d99a', 1.2)
c.forme(poly((VX + 1.05, B - 1.6), (VX + 1.05, B - 2.2), (VX + 1.75, B - 2.2), (VX + 1.95, B - 1.62)), '#b98c47', 2)
c.forme(rect(VX + 1.2, B - 2.05, .45, .28), '#f5d98a', 1.2)
for x in (-1.7, -.8, .1):
    c.forme(rect(VX + x, B - 2.35, .75, .72), '#bfe0e6', 1.5, opacite=.55)
c.trait([(VX + 1.9, B - .55), (VX + 2.5, S - .02)], 4, amp=0)
c.numero(.75, 4.6, 1)
# porte d'entrée
c.forme(rect(6.2, S - .97, .3, .97), PIERRE, 2.6); c.trait([(5.5, 7.4), (6.3, S - .1)], 1.4, amp=0); c.numero(5.4, 7.6, 3)
# épave, en vignette
c.forme(rect(25.9, .45, 8.5, 4.35), '#efe3c4', 2.6); c.forme(rect(26.02, .57, 8.26, 4.11), 'none', 1)
c.trait(bezier((26.2, 3.35), (30, 2.95), (34.1, 3.3)), 2)
c.forme(poly((26.1, 3.4), (30, 3.15), (34.2, 3.3), (34.2, 4.6), (26.1, 4.6)), CENDRE, 0)
c.trait(bezier((26.2, 3.38), (30, 3), (34.1, 3.3)), 2)
for k, (a, b) in enumerate(((27.7, 1.55), (28.3, 1.05), (29.1, .8), (30, .8), (30.8, 1.1))):
    c.forme(Polygon(bezier((29.6 + k * .32, 2.75), (a + .55, b + 1.1), (a, b), 8) + bezier((a, b), (a + 1.05, b + .75), (30.1 + k * .32, 2.75), 8)), '#e7c36b', 1.7)
c.forme(Polygon(bezier((27.3, 3.5), (29.4, 1.9), (32, 2.65)) + [(32.6, 2.15), (33, 2.1), (33.55, 2.4), (33, 2.45), (32.75, 3.1)] + bezier((32.4, 3.6), (30, 3.7), (27.3, 3.5))), OR, 2.2)
c.forme(cercle(32.93, 2.27, .06), ENCRE, 0)
c.forme(cercle(30.5, 3, .3), '#f4e3a4', 1.6)
for x, y in ((28.9, 2.85), (31.5, 2.75)):
    c.trait([(x, y), (x + .25, y + .22), (x + .05, y + .5)], 1.8, amp=0)
c.forme(poly((27, 3.55), (28.2, 3.3), (29.8, 3.42), (31.4, 3.3), (32.6, 3.42), (33.4, 3.6), (33.4, 3.9), (27, 3.9)), CENDRE, 0)
c.texte(30.1, 4.3, 'à une heure de marche, à l’ouest', 14, italique=True); c.numero(26.75, 1.25, 2)

# ---------- 4 et 5 ----------
for i, x in enumerate(FOSSES):
    c.forme(rect(x + .04, pente(x) + 1.05, .72, .52), '#5b4a37', 0)
for a in (-70, -35, 35, 70):
    t = math.radians(a - 90)
    c.trait([(X + 3.33 * math.cos(t), F - 1 + 2.4 * math.sin(t)), (X + 2.95 * math.cos(t), F - 1 + 2.1 * math.sin(t))], 1.6, amp=0)
c.trait([(X + 3 * math.cos(math.radians(a)), F - 1 + 2.12 * math.sin(math.radians(a))) for a in range(180, 361, 10)], 1.2, '#8a7447', amp=0)
IY = F - 1.35
for s in (-1, 1):
    c.forme(poly((X + s * 1.05, F), (X + s * .85, F - .5), (X + s * 1.2, F - .5), (X + s * 1.4, F)), PIERRE, 1.8)
c.forme(affinity.scale(cercle(X, IY, 1.25), 1, .72).difference(affinity.scale(cercle(X, IY, 1.05), 1, .68)), PIERRE, 1.8)
c.forme(affinity.rotate(affinity.scale(cercle(X, IY, 1.1), 1, .3).difference(affinity.scale(cercle(X, IY, .95), 1, .2)), -28), LAITON, 1.6)
c.forme(affinity.rotate(affinity.scale(cercle(X, IY, 1.1), 1, .3).difference(affinity.scale(cercle(X, IY, .95), 1, .2)), 32), LAITON, 1.6)
c.forme(cercle(X, IY, .22), LAITON, 1.6)
c.numero(X - 2.35, F - 1.35, 5)
c.forme(rect(X + 1.12, F + .44, .24, .79), PIERRE, 2.2)
c.numero(X - 2.6, F + 1.45, 8); c.trait([(X - 2.22, F + 1.4), (X + 1.1, F + .95)], 1.4, amp=0)
# ---------- 9. le puits ----------
for y, s in ((14.4, 1), (16.3, -1), (20.3, 1), (22, -1)):
    x0 = P0 if s > 0 else P1
    q = lambda d: x0 + s * d
    c.forme(poly((q(.05), y - .22), (q(2.75), y - .09), (q(2.95), y + .13), (q(.05), y + .22)), PIERRE, 1.9)
    c.forme(cercle(q(.2), y, .28), LAITON, 1.7); c.forme(cercle(q(.2), y, .08), ENCRE, 0)
c.numero((P0 + P1) / 2 - .2, 19.2, 9)
# ---------- 10. la salle ----------
c.forme(rect(R0 + 1.3, 12.6, R1 - R0 - 2.6, 1.6), SOL, 0)
c.dessus.pop()
c.forme(poly((RX - .95, RS), (RX - .8, 17), (RX - .7, 13.1), (RX + .7, 13.1), (RX + .8, 17), (RX + .95, RS)), VERRE, 2.8)
salle10 = c.sols[-2]
NOIR = [(.4, 1), (.8, .8), (1.2, .6), (1.65, .42), (2.15, .26), (2.7, .13)]
for x in (-.45, 0, .42):
    c.trait([(RX + x * 1.2, RS - .1), (RX + x, 18), (RX + x * .8, 13.2)], 1.3, amp=.05)
for y in (15.3, 17.6, 19.9):
    c.forme(poly((RX - .84, y), (RX + .84, y - .15), (RX + .86, y + .2), (RX - .86, y + .35)), LAITON, 1.5)
haut = 12.95
for d, o in NOIR:
    c.forme(rect(R0, haut, R1 - R0, 13 + d - haut).intersection(salle10.buffer(.08)), ENCRE, 0, opacite=o)
    haut = 13 + d
for a, b in (((RX - .85, 18.8), (R0 + .1, 17.9)), ((RX + .85, 18.6), (R1 - .1, 19.6)), ((RX - .87, 20.9), (R0 + .1, 21.7)), ((RX + .87, 21), (R1 - .1, 22.1))):
    c.trait([a, b], 7, OR, amp=0); c.dessus[-1] = (False, c.dessus[-1][1].replace('stroke-width', 'stroke-opacity=".35" stroke-width'))
    c.trait([a, b], 2, '#b07a1e', amp=0)
for r, y in ((2.35, 23.35), (1.85, 23.35), (1.35, 23.35)):
    c.forme(affinity.scale(cercle(RX, y, r), 1, .13).difference(affinity.scale(cercle(RX, y, r - .22), 1, .07)), PIERRE, 1.7)
c.forme(poly((RX - 1.75, RS), (RX - 1.75, RS - .5), (RX - 1.2, RS - .5), (RX - 1.2, RS - .95), (RX - 1.0, RS - .95), (RX - .95, RS)), PIERRE, 2)
# image de Nirn au-dessus des anneaux
c.forme(cercle(RX + 2.3, 15.9, .85), '#a9c6cd', 1.8, opacite=.8)
c.forme(Polygon([(RX + 2.3 + a * .42, 15.9 + b * .42) for a, b in ((-1.2, -1), (-.5, -1.35), (.3, -1.2), (.7, -.7), (.35, -.2), (.55, .3), (-.1, .55), (-.6, .2), (-1.25, .25), (-1.55, -.3))]), '#c3c79b', 1.1)
c.forme(cercle(RX + 2.15, 15.8, .09), OR, 1.4)
c.trait(bezier((RX + 2.75, 15.2), (RX + 2.45, 15.9), (RX + 2.75, 16.6)), 2, SOL, amp=0)
c.numero(R0 + 1.6, 19.6, 10)

# ---------- encarts dortoir et serre ----------
def cadre(y, t, n):
    c.forme(rect(13.12, y + .14, 6.4, 5.4), ENCRE, 0, opacite=.25)
    c.forme(rect(13, y, 6.4, 5.4), '#efe3c4', 2.4)
    c.forme(rect(13.35, y + .35, 5.7, 4.2), SOL, 2.8)
    c.texte(16.2, y + 4.98, t, 14, italique=True)
    c.numero(13.35, y + .35, n)


y = 13.5
cadre(y, 'le dortoir, à l’ouest de 5', 6)
c.forme(rect(14.6, y + .7, 3.2, 1.25), '#dba97e', 2)
c.trait([(14.7, y + 1.7), (15.6, y + 1.5), (16.6, y + 1.6), (17.7, y + 1.15)], 1.4)
for x, z in ((14.95, 1.62), (15.6, 1.5), (16.25, 1.56), (16.85, 1.5)):
    c.forme(poly((x, y + z), (x + .1, y + z - .3), (x + .35, y + z - .3), (x + .45, y + z)), '#efe3c4', 1.2)
c.forme(cercle(17.4, y + .98, .16), SOL, 1.2)
c.trait([(13.4, y + 4.05), (19, y + 4.05)], 1.4, '#8a7447')
for x, l, h in ((13.75, 1.2, 1.6), (15.1, 1.2, 1.6), (17.75, 1.05, 1.6), (17.75, 1.05, .75), (13.75, 1.2, .75), (15.1, .75, .75)):
    z = y + 4.3 - h
    c.forme(Polygon(bezier((x, z), (x + l / 2, z + .85), (x + l, z)) + bezier((x + l, z), (x + l / 2, z + .4), (x, z))), '#e3d3ab', 1.6)
for x in (13.75, 14.95, 15.1, 16.3, 17.75, 18.8):
    c.trait([(x, y + 2.45), (x, y + 4.5)], 2.8, amp=0)
c.ennemi(17.05, y + 3.5, 'J')
y = 19.6
cadre(y, 'la serre, à l’est de 5', 7)
for x, z in ((14.2, .4), (15.1, .55), (16, .38), (16.9, .6), (17.8, .42), (18.5, .52)):
    c.forme(poly((x - z * .4, y + .38), (x + z * .4, y + .38), (x + z * .1, y + .38 + z * 1.9)), VERRE, 1.7)
for x in (14.1, 16.4):
    c.forme(rect(x, y + 3.35, 1.9, .5), '#d9c59a', 2)
    for d in (.2, 1.55):
        c.trait([(x + d, y + 3.85), (x + d, y + 4.5)], 3, amp=0)
    for k in range(5):
        c.trait([(x + .25 + k * .35, y + 3.35), (x + .2 + k * .35, y + 3.05), (x + .3 + k * .35, y + 2.9)], 1.2, '#8a7447')
for x, z in ((13.7, .5), (16.18, .42), (18.55, .62), (18.85, .35)):
    c.cristal(x, y + 4.5 - z, z)

# ---------- encart : le pied de la colonne ----------
EX, EY, ER = 6.9, 19.2, 5.3
c.forme(cercle(EX + .15, EY + .18, ER), ENCRE, 0, opacite=.25)
c.forme(cercle(EX, EY, ER), '#efe3c4', 3)
c.forme(cercle(EX, EY, ER - .16), 'none', 1.1)
c._add(f'<clipPath id="e"><path d="{c._path(cercle(EX, EY, ER - .2))}"/></clipPath><g clip-path="url(#e)">')
PY = EY + 2.1
c.forme(rect(EX - 6, PY, 12, 5), PIERRE, 2.4)
for k in range(-6, 7):
    c.trait([(EX + k * .75, PY), (EX + k * 1.35, PY + 3.4)], 1, '#8a7447', amp=0)
for y in (.55, 1.3, 2.2):
    c.trait([(EX - 6, PY + y), (EX + 6, PY + y)], 1, '#8a7447', amp=.02)
c.forme(poly((EX - 2.7, PY + .1), (EX - 2.35, EY - 5.4), (EX + 2.35, EY - 5.4), (EX + 2.7, PY + .1)), VERRE, 3)
for x in (-1.9, -1.1, 1.2, 1.9):
    c.trait([(EX + x, PY), (EX + x * .93, EY - 1), (EX + x * .86, EY - 5.3)], 1.4, amp=.05)
c.forme(poly((EX - 2.5, EY - 3.1), (EX + 2.5, EY - 3.1), (EX + 2.53, EY - 2.6), (EX - 2.53, EY - 2.6)), LAITON, 2)
c.forme(poly((EX - 2.75, PY + .15), (EX - 2.68, PY - .45), (EX + 2.68, PY - .45), (EX + 2.75, PY + .15)), LAITON, 2)
# siège
c.forme(poly((EX - 1.55, PY + .5), (EX - 1.45, EY - 1.7), (EX - 1.1, EY - 2.1), (EX + .1, EY - 2.1), (EX + .45, EY - 1.7), (EX + .55, PY + .5)), '#cdb98f', 2.8)
for i in range(3):
    for j in range(3):
        for k in range(6):
            x = EX - 1.18 + i * .5 + k * .06
            c.trait([(x, EY - 1.55 + j * .5), (x, EY - 1.25 + j * .5)], 1.1, amp=0)
        c.trait([(EX - 1.21 + i * .5, EY - 1.3 + j * .5), (EX - .85 + i * .5, EY - 1.5 + j * .5)], 1.1, amp=0)
c.forme(rect(EX - 1.3, EY + .6, 1.6, .4), '#b89f73', 2.2); c.forme(rect(EX - 1.3, EY + 1, 1.6, 1.75), PIERRE, 2.2)
c.forme(rect(EX - 1.75, EY + .1, .42, 2.65), PIERRE, 2.4); c.forme(rect(EX + .33, EY + .1, .42, 2.65), PIERRE, 2.4)
# étau
for s, x in ((1, EX + 1.15), (-1, EX + 2.45)):
    c.forme(poly((x, EY + 1.1), (x + s * .42, EY + 1.15), (x + s * .5, EY + 1.45), (x + s * .38, EY + 1.7), (x + s * .5, EY + 1.95), (x + s * .4, EY + 2.3), (x, EY + 2.35)), '#8f8571', 2.2)
c.forme(rect(EX + 1.0, EY + 2.35, 1.6, .4), '#8f8571', 2.2)
# encoche
c.forme(rect(EX + 1.45, EY - 1.55, .62, .95), ENCRE, 2); c.cristal(EX + 1.76, EY - 1.07, .4)
c._add('</g>')
c.forme(cercle(EX, EY, ER), 'none', 3)
c.numero(EX - 3.7, EY + 1, 11); c.trait([(EX - 3.32, EY + 1), (EX - 1.5, EY + 1)], 1.4, amp=0)
c.numero(EX + 3.5, EY + 1.5, 12); c.trait([(EX + 3.12, EY + 1.55), (EX + 2.5, EY + 1.7)], 1.4, amp=0)
c.numero(EX + 3.5, EY - 1.1, 13); c.trait([(EX + 3.12, EY - 1.1), (EX + 2.1, EY - 1.08)], 1.4, amp=0)
c.forme(rect(EX - 3.1, EY + 4.75, 6.2, .85), '#efe3c4', 2.2); c.texte(EX, EY + 5.17, 'Le pied de la colonne, vu de l’entrée', 14, italique=True)

# ---------- MJ : la fuite et la fissure ----------
fis = [(35, 22.3), (33.4, 21.9), (31.6, 20.6), (30.9, 17.2), (29, 13.4), (25.4, 12.4), (23.1, 9.2), (20.7, 7.6), (18.2, 6.95), (16.9, 6.62)]
z = []
for a, b in zip(fis, fis[1:]):
    for i in range(4):
        t = i / 4
        z.append((a[0] + (b[0] - a[0]) * t + c.r.uniform(-.16, .16), a[1] + (b[1] - a[1]) * t + c.r.uniform(-.16, .16)))
z.append(fis[-1])
c.trait(z, 6, '#2f6f8f', mj=True, amp=0); c.trait(z, 2, '#d7eef4', mj=True, amp=0)
fuite = [(RX - 2.2, 23.7), (R0 - .3, 23.7), (P1 - 1.2, 23.7), (P1 - 1.7, 21.1), (P1 - .8, 17.7), (P0 + 1.9, 15.4), (P0 + .9, 12.35), (X + .9, F + .75), (X - .5, F - .25), (X - 3, F - .3), (12, pente(12) - .35), (7, pente(7) - .4), (5.4, S - .35)]
c.trait(fuite, 3, ROUGE, '9 7', mj=True, amp=.02)
c.fleche(5.6, S - .36, 5.25, S - .33, ROUGE, mj=True)
c.ennemi(R1 - .6, 23.75, 'V')
c.numero(9.75, pente(9.75) - .47, 4)

LEGENDE = [
    (1, 'L’Espoir de Cyrodiil', 'Posé dans la plaine de cendre. Le réparer coûte un cran de l’horloge et rend 1 point de Coque.', False),
    (2, 'L’épave de l’Oiseau du soleil', 'Le navire de Vaelion, couché dans la cendre à une heure de marche. Ses pièces peuvent servir si le vaisseau du groupe ne repart plus.', False),
    (3, 'La porte d’entrée', 'Au pied du rebord du cratère. C’est la seule sortie vers la surface.', False),
    (4, 'Le couloir en pente', 'Trente mètres et trois fosses à sauter, entre la surface et l’observatoire.', False),
    (5, 'L’observatoire', 'La salle ronde sous sa coupole. Tous les chemins y passent.', False),
    (6, 'Le dortoir', 'La chambre de Jazhira, derrière la porte basse de l’observatoire. Une bonne scène à deux pour dépenser un cran.', False),
    (7, 'La serre', 'Les cristaux de sucrelune, de l’autre côté de l’observatoire.', False),
    (8, 'La porte ronde', 'Au centre de l’observatoire, en bas des marches. Pendant la fuite, Jazhira la retient ouverte.', False),
    (9, 'Le puits', 'Quarante mètres, trois paliers et les lames de pierre. On monte et on descend en sautant.', False),
    (10, 'La salle du Pylône', 'C’est là qu’on discute et qu’on choisit. L’image de Nirn flotte au-dessus des anneaux, avec le point de laiton et la ligne du jour qui avance.', False),
    (11, 'Le siège', 'Face à l’entrée. La personne qui s’y assoit reconfigure la machine et ne quittera plus Masser.', False),
    (12, 'L’étau', 'Deux mâchoires de métal apparues à côté du siège. On y broie le fragment pour détruire la machine.', False),
    (13, 'L’encoche', 'Le fragment d’éthérium s’y trouve encore, du côté est de la colonne.', False),
]
SIGNES = 'V : Vaelion Sul, s’il est vivant. J : Jazhira. Pointillé rouge : le chemin de la fuite si le Pylône est détruit (10, 9, 8, 5, 4, 3, 1). Trait bleu : la fissure qui s’ouvre alors dans la lune. Le plan est une coupe : le sud est à gauche, le nord à droite. La pente du couloir est accentuée pour tenir sur la planche.'
