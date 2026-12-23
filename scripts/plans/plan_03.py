from carte import *

ID = 'act-i--the-refuge'
c = Carte('Puits-Maigre', 36, 26, echelle='5 m dans le village', graine=41, exterieur=True)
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


def touffe(x, y, s=.2):
    for a in (-.5, 0, .5):
        c.trait([(x + a * .3 * s, y), (x + a * s, y - s)], 1.1, '#8a8a55', amp=0)


def champ(x, y, w, h, a=0):
    g = affinity.rotate(rect(x, y, w, h), a)
    c.masque.append(g)
    c.forme(g, '#e9ddb2', 1.4, TERRE)
    o = g.centroid
    n = int(h / .3)
    for i in range(1, n):
        l = affinity.rotate(LineString([(x + .15, y + h * i / n), (x + w - .15, y + h * i / n)]), a, origin=(x + w / 2, y + h / 2))
        c.trait(list(l.coords), 1.3, '#8a8a55', '3 5', amp=.02)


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
piste = lisse([(8.6, 15.4), (8, 17.4), (5.2, 19.4), (4.2, 22), (4.6, 24.4), (4.2, 26.8)])
for pts, l in ((rue, 1.35), (haltevoie, 1.1), (sentinelle, 1.1), (piste, .75)):
    c.route(pts, l)
place = Polygon(lisse([(5.9, 11.4), (9, 10.3), (12.2, 10.8), (12.9, 13), (11.8, 15.4), (9, 16), (6.4, 15.3), (5.6, 13.3), (5.9, 11.4)], 3))
passage = LineString([(5.75, 11.6), (5.55, 9), (6, 6.8)]).buffer(.42)
cour = poly((5.1, 4.2), (13.1, 4.2), (13.1, 7.1), (5.1, 7.1))
sol = unary_union([place, passage, cour])
c.masque.append(sol)
c._add(f'<path d="{c._path(place.union(passage).buffer(.02))}" fill="#eadbb4"/>', False, True)
c._add(f'<path d="{c._path(cour)}" fill="#eadbb4"/>', False, True)
for _ in range(150):      # pavés de la place
    q = Point(R.uniform(5.8, 12.8), R.uniform(10.4, 15.9))
    if place.buffer(-.25).contains(q):
        c._add(f'<path d="M{c._p(q.x - .09, q.y)}q3.6,-3 7.2,0" fill="none" stroke="{TERRE}" stroke-width="1" opacity=".55"/>')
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
c.texte(30.9, 4.75, 'gros rocher', 14, italique=True)
# cloche sur son poteau
c.forme(cercle(33.3, 9.75, .3), '#d9b878', 2); c.forme(cercle(33.3, 9.75, .1), ENCRE, 1)
c.texte(33.3, 10.35, 'cloche', 13, italique=True)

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
for x, y, a in ((6.4, 2.7, 20), (7.6, 2.1, -30), (8.2, 3.2, 160), (11.2, 2.3, 200), (11.7, 3.2, 40), (10.2, 3.3, 10)):
    bete(x, y, a, R.choice(('#b8a07a', '#d8c8a2', '#8f7a55')))
c.forme(rect(10.7, 1.6, 1.1, .3), EAU, 1.5)

# ---------- place ----------
c.puits(9.2, 13.1, .62)
c.trait([(8.35, 13.1), (10.05, 13.1)], 2.6, amp=0)
c.trait([(9, 14.85), (9.9, 14.85)], 4, amp=0)
c.trait([(9.05, 14.85), (9.05, 15.15)], 2, amp=0); c.trait([(9.85, 14.85), (9.85, 15.15)], 2, amp=0)
c.forme(rect(9.2, 14.6, .22, .22), SOL, 1.1); c.forme(rect(9.5, 14.6, .2, .22), '#fffaf0', 1.1)
for x, y in ((11.7, 14.4), (6.9, 14.6)):      # étals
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
c.texte(25.55, 15.35, 'charbon', 13, italique=True)

# ---------- maisons ----------
for m in ((26.7, 7.6, 2.1, 1.5, -12), (24, 8.4, 1.8, 1.7, -14, (-.9, 0, 1, 1)), (21, 9.4, 2.2, 1.5, -10), (18.3, 9.7, 1.6, 1.8, -8),
          (15.7, 10.6, 1.9, 1.5, -14), (26.6, 5.1, 1.6, 1.6, 6), (22.2, 5.9, 2.2, 1.4, -6, (0, 1.4, 1, .8)), (18.4, 6.4, 1.8, 1.5, 4),
          (30.6, 10.9, 2, 1.5, -5), (27.9, 11.8, 1.9, 1.7, -8), (25.7, 12.4, 1.4, 1.5, -12), (18.3, 13.8, 2, 1.6, -12, (1, 1.6, 1, .8)),
          (15.6, 14.7, 1.7, 1.7, -14), (13.4, 16.2, 1.8, 1.4, 6), (10.7, 17.3, 1.8, 1.3, -4), (4.4, 15.8, 1.9, 1.5, 10), (3.6, 11.9, 1.8, 1.4, 8),
          (28.6, 14.6, 1.8, 1.4, 4), (17.4, 17, 1.7, 1.3, 3), (2.4, 9.3, 1.5, 1.6, -28)):
    maison(*m)
# potagers et murets
champ(23.4, 2.45, 2.9, 1.4, 4); champ(19.2, 3.6, 2.2, 1.5, -4); champ(32, 12, 2.9, 2.2, -4); champ(30.8, 15, 3.4, 1.8, 2); champ(.6, 16.4, 2.4, 2, 8); champ(20, 15.9, 1.6, 1.4, 5)

# ---------- végétation ----------
encarts = box(8.2, 18.6, 36, 26.5)
textes = unary_union([box(8, 0, 12.8, 1.2), box(1.6, 5.8, 1.7, 6), box(3.2, 4.6, 4.9, 6.2), box(.3, 12, 2.7, 13.7), box(.3, 20.4, 4, 21.8), box(24.6, 15, 26.6, 15.8), box(32.3, 8.3, 36, 11.7), box(3.4, 3.7, 5, 6)])
pris = unary_union([g.buffer(.1) for g in c.masque] + [encarts.buffer(.4), textes])
libre = box(.3, .5, 35.7, 25.6).difference(pris.buffer(.36))
def pousse(x, y):
    k = R.random()
    if k < .32: olivier(x, y, R.uniform(.3, .4))
    elif k < .48: palmier(x, y, R.uniform(.42, .55))
    elif k < .6: c.rocher(x, y, R.uniform(.15, .28))
    elif k < .7: buisson(x, y, .24)
    else: touffe(x, y)
semer(libre, .98, pousse, 2600)

# ---------- textes du village ----------
c.texte(3.55, 5.25, 'vers\nHaltevoie', 14, italique=True)
c.texte(1.5, 12.85, 'vers Sentinelle', 14, italique=True)
c.texte(2.2, 21.1, 'piste du sud', 14, italique=True)
c.fleche(34.2, 11.25, 35.7, 11.25)
c.texte(34.1, 10.85, 'vers la ravine', 13, italique=True, ancre='middle')


# ---------- encarts : trois intérieurs ----------
def encart(x, y, w, h, titre):
    c.forme(affinity.translate(rect(x, y, w, h), .1, .12), ENCRE, 0, opacite=.25)
    c.forme(rect(x, y, w, h), PAPIER, 2.8)
    c.forme(rect(x + .13, y + .13, w - .26, h - .26), 'none', 1.1)
    c.texte(x + w / 2, y + .58, titre, 16, gras=True)


def piece(g):
    c.forme(g, SOL, 5)


def ouverture(x, y, l=.8, sens='h'):
    g = rect(x - l / 2, y - .13, l, .26) if sens == 'h' else rect(x - .13, y - l / 2, .26, l)
    c.forme(g, SOL, 1.8)


# le Seau percé (mêmes proportions que sur le plan du village)
encart(8.4, 18.9, 13.6, 6.7, 'L’auberge du Seau percé')
x0, y0 = 9, 19.95
piece(rect(x0, y0, 9.4, 1.75)); piece(rect(x0, y0 + 1.75, 9.4, 3.3)); piece(rect(x0 + 9.4, y0, 2.9, 3.5))
c.texte(x0 + 1.75, y0 + .5, 'salle du fond', 13, italique=True)
c.table(x0 + 4, y0 + .5, 1.5, .7)
for x in (4.2, 5.1):
    for y in (.32, 1.38):
        c.forme(cercle(x0 + x, y0 + y, .12), '#d9c59a', 1.2)
c.lit(x0 + 8.3, y0 + .15, .8, 1.4)
for x, y in ((1.2, 2.75), (3.1, 3.7), (1.35, 4.35), (5, 2.9), (5.2, 4.3)):      # cinq tables
    c.forme(cercle(x0 + x, y0 + y, .36), '#d9c59a', 1.7)
    for k in range(4):
        a = k * math.pi / 2 + .6
        c.forme(cercle(x0 + x + .52 * math.cos(a), y0 + y + .52 * math.sin(a), .1), SOL, 1.1)
c.forme(poly((x0 + 7, y0 + 2.2), (x0 + 7.45, y0 + 2.2), (x0 + 7.45, y0 + 4.2), (x0 + 7, y0 + 4.2)), '#c9a552', 2)
c.texte(x0 + 6.55, y0 + 3.2, 'comptoir', 13, italique=True, angle=-90)
for y in (3.65, 4.2, 4.75):
    c.tonneau(x0 + 9.02, y0 + y)
c.texte(x0 + 10.85, y0 + .45, 'cuisine', 13, italique=True)
c.feu(x0 + 11.8, y0 + 1.3, .3); c.table(x0 + 10.1, y0 + 1.5, 1.1, .6); c.etagere(x0 + 9.8, y0 + 2.95, 2, .35)
ouverture(x0 + 6.6, y0 + 1.75); ouverture(x0 + 3.9, y0 + 5.05, 1.1); ouverture(x0 + 9.4, y0 + 4.05 - 1.15, .7, 'v')
c.trait([(x0 + 1.1, y0 + 5.05), (x0 + 2.3, y0 + 5.05)], 3.5, EAU, amp=0); c.trait([(x0 + 1.1, y0 + 5.12), (x0 + 2.3, y0 + 5.12)], 1, amp=0)
c.fleche(x0 + 3.9, y0 + 5.6, x0 + 3.9, y0 + 4.75)
c.texte(x0 + 4.3, y0 + 5.38, 'la place', 13, italique=True, ancre='start')
c.texte(x0 + 1.7, y0 + 5.38, 'fenêtre', 13, italique=True)
c.numero(x0 + 3.2, y0 + 2.6, 6)

# le sanctuaire : 6 m sur 5, creusé dans la roche
encart(22.4, 18.9, 5.9, 6.7, 'Le sanctuaire')
grotte = Polygon(lisse([(23.4, 20.4), (25.4, 20.3), (27.3, 20.4), (27.45, 22), (27.35, 24), (25.4, 24.1), (23.3, 24), (23.25, 22), (23.4, 20.4)], 1))
for i in range(100):
    p = grotte.exterior.interpolate(i / 100, normalized=True)
    d = math.dist((p.x, p.y), (25.35, 22))
    k = R.uniform(.2, .38)
    c.trait([(p.x, p.y), (p.x + (p.x - 25.35) / d * k, p.y + (p.y - 22) / d * k)], 1.3, amp=0)
piece(grotte)
piece(rect(24.95, 24.05, .8, .6)); c.forme(rect(24.98, 23.9, .74, .3), SOL, 0)
c.forme(rect(24.6, 20.6, 1.5, .55), '#d9c59a', 2)
for x in (24.8, 25.9):
    c.forme(cercle(x, 20.87, .09), '#d9b878', 1.2)
c.trait([(25.35, 20.68), (25.35, 21.06)], 2, amp=0); c.trait([(25.17, 20.83), (25.53, 20.83)], 2, amp=0)
for x in (23.55, 25.95):
    for y in (21.75, 22.9):
        c.lit(x, y, 1.2, .72)
c.numero(25.35, 23.2, 2)
c.texte(25.35, 25.05, 'vers la rue', 13, italique=True)

# la forge
encart(28.7, 18.9, 6.9, 6.7, 'La forge')
piece(rect(29.3, 20.7, 5.7, 3.5))
c.forme(rect(29.6, 20.55, 5.1, .3), SOL, 0)
for x in (29.35, 31.2, 33.1, 34.95):
    c.colonne(x, 20.7, .16)
c.texte(32.15, 20.15, 'ouverte sur la rue', 13, italique=True)
c.forme(rect(33.6, 22.6, 1.2, 1.3), '#b9a57c', 2); c.feu(34.2, 23.3, .34)
c.forme(poly((32.4, 23), (33.5, 23.2), (33.5, 23.4), (32.4, 23.7)), '#c9a552', 1.7); c.trait([(32.4, 23.35), (32, 23.35)], 2.4)
c.forme(poly((31.7, 21.75), (32.8, 21.75), (32.6, 22), (32.55, 22.3), (32, 22.3), (31.95, 22)), '#6d6353', 1.8)
c.etagere(29.5, 21.6, .4, 2.3)
c.trait([(30.3, 24), (31.3, 24)], 2.2); 
for k in (.1, .35, .6, .85):
    c.trait([(30.3 + k, 24), (30.3 + k, 23.4)], 2, amp=.01)
c.tonneau(33.9, 21.5)
c.numero(30.7, 21.9, 3)
c.forme(Polygon(lisse([(30.6, 25), (31.2, 24.55), (32.6, 24.5), (33.4, 25), (32.6, 25.25), (31, 25.25), (30.6, 25)], 2)), '#5b4c3a', 1.8)
c.texte(34.2, 24.9, 'charbon', 13, italique=True)

# ---------- réservé au MJ ----------
c.trait([(10.6, 7.8), (10.4, 5.8), (10.7, 3.8), (9.9, 2.4), (9.9, .85)], 3, ROUGE, '8 7', mj=True)
for x, y in ((9.2, .6), (10.6, .55), (11.2, .85), (8.7, .85)):
    buisson(x, y, .32)
c.fleche(9.9, .9, 9.9, .35, ROUGE, mj=True)
c.forme(rect(x0 + 2.3, y0 + .85, .65, .65), 'none', 2.4, ROUGE, mj=True)
c.trait([(x0 + 2.3, y0 + .85), (x0 + 2.95, y0 + 1.5)], 1.6, ROUGE, mj=True, amp=0)
c.texte(x0 + 1.35, y0 + 1.2, 'trappe', 14, ROUGE, italique=True, mj=True)
c.ennemi(x0 + 6.72, y0 + 4.55, 'M'); c.ennemi(x0 + .4, y0 + 2.1, 'R')
c.trait([(24.48, 20.48), (26.22, 20.48), (26.22, 21.27), (24.48, 21.27), (24.48, 20.48)], 2.4, ROUGE, '6 5', mj=True, amp=0)
c.texte(25.35, 21.5, 'cachette', 14, ROUGE, italique=True, mj=True)
c.piege(32, 24.85)
c.piege(23.2, 15.3)
c.ennemi(10.35, 14.75, 'A')
c.trait([(34.9, 8.2), (32.4, 9.35), (28.6, 9.75), (24.1, 11), (19.1, 11.95), (14.4, 13.2), (12.6, 12.9)], 2.4, ROUGE, '10 7', mj=True)
c.fleche(12.6, 12.9, 11.2, 11.2, ROUGE, mj=True)
c.ennemi(10.75, 10.95, 'T')

# ---------- pastilles ----------
for n, x, y in ((1, 34.9, 9), (2, 32.4, 6.9), (3, 21.9, 13.7), (4, 7.4, 12.7), (5, 8.5, 14.8), (6, 9.2, 9.3), (7, 11.9, 6.3), (8, 14.65, 4.75), (9, 9.4, 2.4 - .05)):
    c.numero(x, y, n)
c.numero(12.1, .75, 10, mj=True)

LEGENDE = [
    (1, 'L’entrée du village', 'La route des collines arrive par l’est et contourne le gros rocher. Keld Orrin y monte la garde, à côté de la cloche.', False),
    (2, 'Le sanctuaire de Mara', 'Une pièce creusée dans le rocher, avec quatre paillasses. Sœur Anara y soigne les malades. La cachette est sous l’autel, sans autre sortie.', False),
    (3, 'La forge de Hadring', 'À mi-pente, à gauche quand on descend. Les douze lances sont cachées sous le tas de charbon, derrière l’atelier.', False),
    (4, 'La place du puits', 'Tout en bas de la rue. Les routes de Haltevoie et de Sentinelle en partent, ainsi qu’une piste vers le sud.', False),
    (5, 'Le panneau d’affichage', 'De l’autre côté du puits, en face de l’auberge. L’avis de recherche y est cloué.', False),
    (6, 'L’auberge du Seau percé', 'La grande salle donne sur la place. La trappe de la cave se trouve dans la salle du fond.', False),
    (7, 'La cour des caravanes', 'Les six chariots de Ra’zzir. On y vient de la place par le passage qui longe l’auberge à l’ouest.', False),
    (8, 'L’écurie', 'Sa porte donne sur la cour.', False),
    (9, 'Le corral', 'L’enclos des bêtes. On peut l’atteindre depuis l’entrée du village par le sentier du nord, sans passer devant Keld.', False),
    (10, 'La sortie de la cave', 'Le passage souterrain de l’auberge débouche dans ces buissons, derrière le corral et hors du village.', True),
]
SIGNES = 'En rouge, visible du MJ seul : pointillé court, le passage souterrain de la cave ; pointillé long, le trajet des faux marchands, qui s’arrêtent en T, devant l’auberge ; A, l’avis de recherche ; M, le muletier au comptoir ; R, la table de Riven Sloane ; croix, les lances sous le charbon. La mule Perle est dans la ravine, à un quart d’heure de marche vers l’est. Les encarts montrent l’intérieur des bâtiments, agrandi.'
