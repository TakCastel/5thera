from encarts import *

ID = 'act-i--the-refuge'


class Village(CarteEncarts):
    """Le plan entier porte les deux intérieurs ; les vues d'écran ont chacune leur carte."""
    def svg(self, joueurs=False, cadre=True):
        return super().svg(joueurs) if cadre else Carte.svg(self, joueurs, False)


c = Village('Puits-Maigre', 36, 27.3, echelle='5 m', graine=41, exterieur=True)
R = c.r
TERRE = '#6d5a3f'
JAUNE = ('#e6c777', '#e9cf8a', '#dfbd6c')


def lisse(pts, n=3):
    for _ in range(n):
        out = [pts[0]]
        for a, b in zip(pts, pts[1:]):
            out += [(.75 * a[0] + .25 * b[0], .75 * a[1] + .25 * b[1]), (.25 * a[0] + .75 * b[0], .25 * a[1] + .75 * b[1])]
        pts = out + [pts[-1]]
    return pts


def toit(g, fond=None, mj=False):
    """Maison rougegarde : murs jaunes, toit-terrasse bordé d'un muret."""
    c.masque.append(g)
    c.forme(affinity.translate(g, .1, .13), ENCRE, 0, opacite=.28, mj=mj)
    c.forme(g, fond or R.choice(JAUNE), 2.4, mj=mj)
    c.forme(g.buffer(-.13, join_style='mitre'), 'none', 1.1, mj=mj)


def maison(x, y, w, h, a=0, aile=None):
    """aile = (dx, dy, w, h) relatif au coin : bâtiment en L."""
    g = rect(x - w / 2, y - h / 2, w, h)
    if aile:
        g = g.union(rect(x - w / 2 + aile[0], y - h / 2 + aile[1], aile[2], aile[3]))
    g = affinity.rotate(g, a, origin=(x, y))
    toit(g)
    # trappe du toit et linge ou jarres
    q = affinity.rotate(rect(x - w / 2 + .3, y - h / 2 + .3, .28, .28), a, origin=(x, y))
    c.forme(q, '#c9a552', 1.2)
    if R.random() < .5:
        for k in range(2):
            t = affinity.rotate(Point(x + w / 2 - .32 - .24 * k, y + h / 2 - .32), a, origin=(x, y))
            c.forme(cercle(t.x, t.y, .09), '#b98a55', 1)


def chariot(x, y, a=0):
    f = lambda g: affinity.rotate(g, a, origin=(x, y))
    for dx in (-.3, .3):
        for dy in (-.3, .3):
            c.forme(f(rect(x + dx - .12, y + dy - .05, .24, .1)), ENCRE, 1)
    c.forme(f(rect(x - .5, y - .27, 1, .54)), '#efe6cd', 1.7)
    for k in (-.25, 0, .25):
        c.forme(f(LineString([(x + k, y - .27), (x + k, y + .27)])).buffer(.001), 'none', 1)
    c.forme(f(LineString([(x + .5, y), (x + .85, y)])).buffer(.001), 'none', 1.8)


def bete(x, y, a=0, k='#b8a07a'):
    f = lambda g: affinity.rotate(affinity.scale(g, 1, .5), a, origin=(x, y))
    c.forme(f(cercle(x, y, .24)), k, 1.3)
    c.forme(affinity.rotate(cercle(x + .28, y, .09), a, origin=(x, y)), k, 1.2)


def palmier(x, y, r=.42):
    n = 8
    d = R.uniform(0, 1)
    for i in range(n):
        a = d + 2 * math.pi * i / n
        px, py = x + r * math.cos(a), y + r * math.sin(a)
        nx, ny = -math.sin(a) * r * .22, math.cos(a) * r * .22
        c.forme(Polygon(lisse([(x, y), (x + r * .5 * math.cos(a) + nx, y + r * .5 * math.sin(a) + ny), (px, py), (x + r * .5 * math.cos(a) - nx, y + r * .5 * math.sin(a) - ny), (x, y)], 2)), '#b5bd86', 1.1)
    c.forme(cercle(x, y, .07), TERRE, 1)


def olivier(x, y, r=.36):
    g = unary_union([cercle(x + r * .5 * math.cos(a), y + r * .5 * math.sin(a), r * .55) for a in (0, 1.05, 2.1, 3.14, 4.2, 5.25)])
    c.forme(affinity.translate(g, .06, .08), ENCRE, 0, opacite=.2)
    c.forme(g, '#c3c79b', 1.4)
    c.trait([(x - .1, y + .05), (x + .08, y + .13)], 1, amp=0)


def buisson(x, y, r=.28, mj=False):
    g = unary_union([cercle(x + r * .6 * math.cos(a), y + r * .4 * math.sin(a), r * .5) for a in (0, 1.2, 2.4, 3.6, 4.8)])
    c.forme(g, '#aeb77f', 1.3, mj=mj)


def champ(x, y, w, h, a=0):
    g = affinity.rotate(rect(x, y, w, h), a)
    c.masque.append(g)
    c.forme(g, '#e9ddb2', 1.4, TERRE)
    o = g.centroid
    n = int(h / .3)
    for i in range(1, n):
        l = affinity.rotate(LineString([(x + .15, y + h * i / n), (x + w - .15, y + h * i / n)]), a, origin=(x + w / 2, y + h / 2))
        c.trait(list(l.coords), 1.3, '#8a8a55', '3 5', amp=.02)


def num(k, x, y, n, r=20, mj=False):
    """Pastille assez grosse pour une vue large."""
    k._add(f'<circle cx="{x * C:.1f}" cy="{y * C:.1f}" r="{r}" fill="{SOL}" stroke="{ENCRE}" stroke-width="3"/><text x="{x * C:.1f}" y="{y * C + r * .43:.1f}" font-family="{SERIF}" font-size="{r * 1.3:.0f}" font-weight="bold" fill="{ENCRE}" text-anchor="middle">{n}</text>', mj)


def semer(zone, pas, f, n=1200):
    pts, b = [], zone.bounds
    for _ in range(n):
        q = Point(R.uniform(b[0], b[2]), R.uniform(b[1], b[3]))
        if zone.contains(q) and all(q.distance(o) > pas for o in pts):
            pts.append(q)
    for q in sorted(pts, key=lambda q: q.y):
        f(q.x, q.y)


# ---------- routes et place ----------
rue = lisse([(36.6, 4.2), (35.2, 5.6), (34.4, 7.6), (32.2, 8.9), (28.5, 9.4), (24, 10.7), (19, 11.6), (14.5, 12.9), (11, 13.2)])
haltevoie = lisse([(7, 12), (4.6, 10.4), (3.2, 7.4), (1.6, 4.6), (-.6, 2.8)])
sentinelle = lisse([(6.5, 13.4), (3.6, 13.6), (1.4, 14.4), (-.6, 14.2)])
piste = lisse([(8.6, 15.4), (8, 17.4), (5.2, 19.4), (4.2, 22), (4.6, 24.4), (4.2, 28)])
for pts, l in ((rue, 1.35), (haltevoie, 1.1), (sentinelle, 1.1), (piste, .75)):
    c.route(pts, l)
place = Polygon(lisse([(5.9, 11.4), (9, 10.3), (12.2, 10.8), (12.9, 13), (11.8, 15.4), (9, 16), (6.4, 15.3), (5.6, 13.3), (5.9, 11.4)], 3))
passage = LineString([(5.75, 11.6), (5.55, 9), (6, 6.8)]).buffer(.42)
cour = poly((5.1, 4.2), (13.1, 4.2), (13.1, 7.1), (5.1, 7.1))
sol = unary_union([place, passage, cour])
c.masque.append(sol)
c._add(f'<path d="{c._path(place.union(passage).buffer(.02))}" fill="#eadbb4"/>', False, True)
c._add(f'<path d="{c._path(cour)}" fill="#eadbb4"/>', False, True)
# sentier qui contourne les maisons par le nord
tour_nord = lisse([(34.5, 7.4), (34.6, 3.2), (31.5, 1.6), (25, 1.7), (18.5, 2.6), (13.2, 2.4)])
c.trait(tour_nord, 2.2, TERRE, '3 9', amp=.02)
c.masque.append(LineString(tour_nord).buffer(.2))

# ---------- le rocher et le sanctuaire ----------
roc = Polygon(lisse([(28.6, 6.3), (29, 4.1), (30.9, 3), (33.1, 3.3), (33.9, 5), (33.5, 7.1), (31.9, 8), (29.5, 7.9), (28.6, 6.3)], 2))
c.masque.append(roc)
c.forme(affinity.translate(roc, .16, .2), ENCRE, 0, opacite=.25)
c.forme(roc, '#cfbc8d', 3)
for k in (.45, .95, 1.4):
    b = roc.buffer(-k)
    if not b.is_empty:
        c.trait(list(b.exterior.coords)[:int(len(b.exterior.coords) * .62)], 1.2, TERRE, amp=.05)
for i in range(46):
    p = roc.exterior.interpolate(i / 46, normalized=True)
    d = math.dist((p.x, p.y), (31.2, 5.6))
    c.trait([(p.x, p.y), (p.x + (31.2 - p.x) / d * R.uniform(.2, .4), p.y + (5.6 - p.y) / d * R.uniform(.2, .4))], 1.2, TERRE, amp=0)
c.forme(rect(30.6, 6.35, 1.25, 1.05), SOL, 2.6)
c.forme(rect(31, 7.35, .45, .65), SOL, 1.4)
c.trait([(31.22, 6.55), (31.22, 6.85)], 2, amp=0); c.trait([(31.07, 6.7), (31.37, 6.7)], 2, amp=0)
# cloche sur son poteau
c.forme(cercle(33.3, 9.75, .3), '#d9b878', 2); c.forme(cercle(33.3, 9.75, .1), ENCRE, 1)

# ---------- auberge, cour, écurie, corral ----------
aub = rect(6.6, 7.2, 5.4, 3).union(rect(12, 7.2, 1.3, 1.9))
toit(aub, '#e9cf8a')
c.trait([(6.75, 8.4), (11.95, 8.4)], 1.1, amp=.01); c.trait([(12, 7.35), (12, 9)], 1.1, amp=.01)
c.forme(rect(8.8, 10.1, .8, .2), SOL, 1.8)
c.forme(rect(12.45, 7.5, .4, .4), '#a58b5a', 1.4)
c.trait([(5.1, 6.9), (5.1, 4.2), (13.1, 4.2)], 4, amp=.02)
c.trait([(6.7, 7.1), (13, 7.1)], 2, amp=.02)
for x, y, a in ((6.1, 5.0, 8), (7.9, 4.9, -5), (9.8, 5.1, 4), (7.1, 6.3, -10), (9.4, 6.35, 6), (11.6, 4.95, 85)):
    chariot(x, y, a)
ecurie = rect(13.4, 4.3, 1.9, 2.9)
toit(ecurie, '#d8c193')
for y in (5, 5.75, 6.5):
    c.trait([(14.2, y), (15.2, y)], 1.4, amp=.01)
c.forme(rect(13.28, 5.4, .24, .8), SOL, 1.7)
# corral : enclos de pieux
corral = lisse([(5.4, 3.95), (5, 2.6), (6.2, 1.5), (9, 1.3), (12, 1.5), (13, 2.6), (12.7, 3.95)], 2)
c.masque.append(Polygon(corral))
c.trait(corral, 1.8, TERRE, amp=.01); c.trait([(x, y + .12) for x, y in corral], 1.2, TERRE, amp=.01)
l = LineString(corral)
for i in range(27):
    q = l.interpolate(i / 26, normalized=True)
    c.forme(cercle(q.x, q.y + .05, .07), ENCRE, 1)
c.forme(rect(8.6, 4.05, 1.3, .3), '#eadbb4', 0)
c.trait([(8.6, 4.2), (9.5, 3.6)], 2.6, amp=0); c.trait([(8.7, 4.05), (9.55, 3.47)], 1.6, amp=0)
for x, y, a in ((7.6, 2.1, -30), (11.2, 2.3, 200), (11.7, 3.2, 40), (10.2, 3.3, 10)):
    bete(x, y, a, R.choice(('#b8a07a', '#d8c8a2', '#8f7a55')))
c.forme(rect(10.7, 1.6, 1.1, .3), EAU, 1.5)

# ---------- place ----------
c.puits(9.2, 13.1, .62)
c.trait([(8.35, 13.1), (10.05, 13.1)], 2.6, amp=0)
c.trait([(9, 14.85), (9.9, 14.85)], 4, amp=0)
c.trait([(9.05, 14.85), (9.05, 15.15)], 2, amp=0); c.trait([(9.85, 14.85), (9.85, 15.15)], 2, amp=0)
c.forme(rect(9.2, 14.6, .22, .22), SOL, 1.1); c.forme(rect(9.5, 14.6, .2, .22), '#fffaf0', 1.1)
for x, y in ((6.7, 14.5),):      # étals
    c.forme(rect(x - .45, y - .28, .9, .56), '#e8d3b0', 1.6)
    for k in (-.25, 0, .25):
        c.trait([(x + k, y - .28), (x + k, y + .28)], 1.8, ROUGE, amp=0)

# ---------- forge ----------
toit(poly((20.4, 13), (23.2, 12.3), (23.7, 14.3), (20.9, 15)), '#d8c193')
c.forme(poly((20.2, 12.35), (23, 11.65), (23.15, 12.25), (20.35, 12.95)), SOL, 1.8)
for x, y in ((20.35, 12.45), (22.95, 11.8)):
    c.colonne(x, y, .09)
c.forme(rect(22.9, 13.2, .4, .4), ENCRE, 1)
c.feu(23.12, 12.75, .2)
c.forme(poly((21.3, 12.5), (21.9, 12.35), (21.95, 12.5), (21.35, 12.65)), ENCRE, 1)
charbon = Polygon(lisse([(22.1, 15.3), (22.8, 14.85), (23.9, 14.8), (24.3, 15.3), (23.4, 15.75), (22.4, 15.7), (22.1, 15.3)], 2))
c.masque.append(charbon)
c.forme(charbon, '#5b4c3a', 2)
for _ in range(14):
    q = Point(R.uniform(22.3, 24.1), R.uniform(14.9, 15.7))
    if charbon.buffer(-.1).contains(q):
        c.trait([(q.x - .07, q.y), (q.x, q.y - .07), (q.x + .08, q.y)], 1.2, '#cdb98a', amp=0)

# ---------- maisons ----------
for m in ((26.7, 7.6, 2.1, 1.5, -12), (24, 8.4, 1.8, 1.7, -14, (-.9, 0, 1, 1)), (21, 9.4, 2.2, 1.5, -10), (18.3, 9.7, 1.6, 1.8, -8),
          (15.7, 10.6, 1.9, 1.5, -14), (26.6, 5.1, 1.6, 1.6, 6), (22.2, 5.9, 2.2, 1.4, -6, (0, 1.4, 1, .8)), (18.4, 6.4, 1.8, 1.5, 4),
          (27.9, 11.8, 1.9, 1.7, -8), (25.7, 12.4, 1.4, 1.5, -12), (18.3, 13.8, 2, 1.6, -12, (1, 1.6, 1, .8)),
          (15.6, 14.7, 1.7, 1.7, -14), (13.4, 16.2, 1.8, 1.4, 6), (4.2, 15.6, 1.9, 1.5, 10), (3.6, 11.9, 1.8, 1.4, 8),
          (17.4, 17, 1.7, 1.3, 3), (2.7, 9.8, 1.5, 1.5, -20)):
    maison(*m)
# potagers et murets
champ(23.4, 2.45, 2.9, 1.4, 4); champ(19.2, 3.6, 2.2, 1.5, -4); champ(30.8, 15, 3.4, 1.8, 2); champ(20, 15.9, 1.6, 1.4, 5)

# ---------- végétation ----------
T, U = 24, 27  # taille des noms à l'ouest, à l'est (la vue est plus large)
NOMS = [box(23.8, 13, 25.2, 14.5), box(.2, 6.7, 3, 8.6), box(.3, 3.3, 4.6, 5.6), box(.2, 12, 3.6, 13.9), box(2, 17, 7, 19), box(26, 1.5, 28.4, 8), box(28.4, 1.6, 35.9, 3), box(31.5, 9, 36, 13), box(19.4, 15, 26.4, 18), box(11.6, 0, 18.3, 2), box(12, 2.6, 18, 4.4), box(4, 2, 5.4, 4.2)]
pris = unary_union([g.buffer(.1) for g in c.masque] + [box(7, 17.8, 36, 27)] + NOMS)
def pousse(x, y):
    k = R.random()
    if k < .5: olivier(x, y, R.uniform(.32, .42))
    elif k < .85: palmier(x, y, R.uniform(.45, .55))
    else: c.rocher(x, y, R.uniform(.2, .3))
semer(box(.3, .5, 35.7, 26.6).difference(pris.buffer(.42)), 2.1, pousse, 2600)

# ---------- réservé au MJ, sous les noms ----------
c.trait([(10.6, 7.8), (10.4, 5.8), (10.7, 3.8), (9.9, 2.4), (9.9, .95)], 4, ROUGE, '8 7', mj=True)
for x, y in ((9.2, .6), (10.6, .6), (8.6, .85)):
    buisson(x, y, .34)
c.trait([(34.9, 8.2), (32.4, 9.35), (28.6, 9.75), (24.1, 11), (19.1, 11.95), (14.4, 13.2), (12.6, 12.9)], 3, ROUGE, '10 7', mj=True)
c.fleche(12.6, 12.9, 11.2, 11, ROUGE, mj=True)

# ---------- noms et pastilles ----------
c.nom(33.6, 11.7, 'Entrée', U); num(c, 31.8, 11.7, 1); c.fleche(35.7, 5, 35, 6.3)
c.texte(33.6, 10.6, 'cloche', 24, italique=True)
c.nom(29.4, 2.25, 'Sanctuaire', U); num(c, 31.2, 5.55, 2)
c.nom(21.7, 13.75, 'Forge', U); num(c, 24.45, 13.75, 3)
c.texte(23.4, 16.4, 'charbon', 24, italique=True)
c.nom(7.4, 12.2, 'Puits', T); num(c, 7.4, 13.2, 4)
c.nom(11.5, 14.8, 'Panneau', T); num(c, 8.3, 14.75, 5)
c.nom(9.5, 9.05, 'Auberge', T); num(c, 7.4, 9.1, 6)
c.nom(8.2, 5.65, 'Cour', T); num(c, 11.9, 6.3, 7)
c.nom(14.8, 7.7, 'Écurie', T); num(c, 14.6, 5.7, 8)
c.nom(7.4, 2.75, 'Corral', T); num(c, 8.9, 2.75, 9)
c.nom(13.9, .75, 'Buissons', T, mj=True); num(c, 11.7, .75, 10, mj=True)
c.texte(1.4, 7.4, 'vers\nHaltevoie', 23, italique=True)
c.texte(2.2, 14, 'vers Sentinelle', 23, italique=True)
c.texte(4.7, 17.05, 'piste du sud', 23, italique=True)
c.texte(16.1, 3.35, 'sentier', 23, italique=True)
c.piege(23.2, 15.3)
c.texte(26.2, 15.3, 'lances', 25, ROUGE, italique=True, mj=True)

# ---------- l'auberge, à l'intérieur ----------
a = Encart('auberge', 14, 10.6, graine=4)
a.salle(rect(1, 1.2, 8, 2.7)); a.salle(rect(1, 4.4, 9, 4.3)); a.salle(rect(10.5, 4.4, 2.8, 4.3))
a.porte(6.8, 4.15, 'h', 1); a.porte(10.25, 7.8, 'v', 1); a.porte(5.2, 8.95, 'h', 1.3)
a.table(5.4, 1.6, 1.6, .8); a.lit(8, 1.4, .8, 1.6)
for x, y in ((2.2, 5.3), (4.9, 5.2), (2.1, 7.7), (3.8, 7.7), (7.1, 7.8)):
    a.forme(cercle(x, y, .4), '#d9c59a', 1.8)
    for k in range(4):
        t = k * math.pi / 2 + .6
        a.forme(cercle(x + .56 * math.cos(t), y + .56 * math.sin(t), .11), SOL, 1.2)
a.forme(rect(8.2, 5, .5, 2.2), '#c9a552', 2)
a.feu(12.7, 5.6, .4); a.table(11, 7.6, 1.4, .7)
a.nom(3.3, 1.75, 'Salle du fond', 22); a.nom(5.2, 6.5, 'Grande salle', 22); a.nom(11.9, 6.7, 'Cuisine', 22)
a.numero(2.85, 6.5, 6)
a.fleche(5.2, 10, 5.2, 9.3); a.texte(6.9, 10, 'la place', 22, italique=True)
a.forme(rect(1.4, 2.7, .8, .8), 'none', 3, ROUGE, mj=True); a.trait([(1.4, 2.7), (2.2, 3.5)], 2, ROUGE, mj=True, amp=0)
a.texte(3.15, 3.15, 'trappe', 22, ROUGE, italique=True, mj=True)

# ---------- le sanctuaire, à l'intérieur ----------
q = Encart('sanctuaire', 10, 8.2, graine=6)
q.salle(poly((2.2, 1.4), (4.9, 1.1), (7.6, 1.3), (8.3, 2.8), (8.1, 5.6), (6.6, 6.2), (3.2, 6.2), (1.8, 5.4), (1.7, 2.7)))
q.salle(rect(4.4, 6.1, 1.2, .9)); q.forme(rect(4.48, 6.93, 1.04, .15), SOL, 0); q.fleche(5, 7.9, 5, 6.6); q.texte(6.2, 7.7, 'la rue', 18, italique=True)
q.forme(rect(4, 1.5, 2, .7), '#d9c59a', 2.2)
for x in (2, 6.5):
    for y in (3, 4.5):
        q.lit(x, y, 1.5, .8)
q.nom(5, 2.6, 'Autel', 18); q.numero(5, 4.5, 2)
q.trait([(3.85, 1.38), (6.15, 1.38), (6.15, 2.3), (3.85, 2.3), (3.85, 1.38)], 3, ROUGE, '6 5', mj=True, amp=0)
q.texte(5, 3.2, 'cachette', 18, ROUGE, italique=True, mj=True)
c.encart(a, 9.4, 18, 'Dans l’auberge du Seau percé', .74)
c.encart(q, 23.4, 18, 'Dans le sanctuaire', .95)

LEGENDE = [
    (1, 'L’entrée du village', 'La route des collines arrive ici. Keld Orrin monte la garde à côté de la cloche.', False),
    (2, 'Le sanctuaire de Mara', 'Une petite pièce creusée dans le rocher. Sœur Anara y soigne les blessés et peut cacher le groupe sous l’autel.', False),
    (3, 'La forge de Hadring', 'Il vend des armes et ouvre les fers. Ses lances sont sous le tas de charbon.', False),
    (4, 'La place du puits', 'Tout en bas de la rue. Les routes de Haltevoie et de Sentinelle partent d’ici.', False),
    (5, 'Le panneau d’affichage', 'L’avis de recherche y est cloué, juste en face de l’auberge.', False),
    (6, 'L’auberge du Seau percé', 'On y mange, et on y entend tout. La trappe de la cave est dans la salle du fond.', False),
    (7, 'La cour des caravanes', 'Les six chariots de Ra’zzir. On y entre par le côté de l’auberge.', False),
    (8, 'L’écurie', 'Sa porte donne sur la cour.', False),
    (9, 'Le corral', 'L’enclos des bêtes. Le sentier du nord y mène sans passer devant Keld.', False),
    (10, 'Les buissons', 'Le passage de la cave ressort ici, hors du village.', True),
]
SIGNES = 'Le petit pointillé rouge est le passage secret de la cave. Le grand montre l’arrivée des faux marchands.'
CIRCULER = 'Une seule rue descend de l’entrée jusqu’à la place. Un sentier contourne les maisons par le nord.'
SCHEMA = schema(
    {'entree': (1, 0, 'Entrée\n(départ)'), 'sanct': (2, 0, 'Sanctuaire'), 'forge': (2, 1, 'Forge'), 'place': (1, 2, 'Place\ndu puits'),
     'corral': (0, 2, 'Corral'), 'cour': (0, 3, 'Cour'), 'auberge': (1, 3, 'Auberge'), 'routes': (2, 3, 'Routes\ndes villes'),
     'buissons': (1, 4, 'Buissons', True)},
    [('entree', 'sanct', ''), ('entree', 'forge', ''), ('entree', 'place', 'la rue'), ('forge', 'place', ''), ('entree', 'corral', 'sentier'),
     ('corral', 'cour', 'barrière'), ('place', 'cour', 'passage'), ('place', 'auberge', ''), ('place', 'routes', 'sortie'), ('auberge', 'buissons', 'cave secrète', True)], pas=(150, 105))
VUES = [
    ('Le haut du village', 'On arrive par la droite. La rue descend vers la gauche.', (18.8, 1.4, 35.9, 17), [1, 2, 3]),
    ('Le bas du village', 'La rue finit sur la place, devant l’auberge.', (.2, 6.98, 13.6, 17.5), [4, 5, 6]),
    ('Derrière l’auberge', 'On y vient de la place, ou de l’entrée par le sentier du nord.', (3.9, .1, 17.7, 10.6), [7, 8, 9, 10]),
    ('Dans l’auberge', 'On entre par la place. Mara-Lys choisit qui va dans la salle du fond.', (.2, .3, 13.9, 10.5), [6]),
    ('Dans le sanctuaire', 'Quatre lits et un autel, à deux pas de l’entrée du village.', (0, .2, 10, 8.1), [2]),
]
CARTES = {4: a, 5: q}
