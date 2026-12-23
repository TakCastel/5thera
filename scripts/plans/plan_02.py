from carte import *
from carte import _polys

ID = 'act-i--the-pursuit'
c = Carte('Du col à Puits-Maigre', 36, 22.5, echelle=None, graine=23, exterieur=True)
R = c.r
TERRE = '#6d5a3f'
SABLE = '#efe3c0'


# ---------- symboles de région, vus de biais comme sur les vieilles cartes ----------
def montagne(x, y, s=1.0):
    g = [(x - s, y + .5 * s), (x - .62 * s, y - .05 * s), (x - .4 * s, y - .2 * s), (x - .12 * s, y - .9 * s),
         (x + .08 * s, y - .98 * s), (x + .32 * s, y - .5 * s), (x + .55 * s, y - .3 * s), (x + 1.05 * s, y + .5 * s)]
    c.forme(Polygon(g), SOL, 0)
    c.trait(g, 2.2, amp=.03)
    c.trait([(x + .05 * s, y - .95 * s), (x - .06 * s, y - .5 * s), (x + .1 * s, y - .2 * s), (x - .02 * s, y + .2 * s)], 1.5, amp=.03)
    for k in range(6):
        t = k / 6
        x0, y0 = x + (.14 + .8 * t) * s, y + (-.8 + 1.1 * t) * s
        c.trait([(x0, y0), (x0 - .16 * s, y0 + (.45 + .1 * R.random()) * s * (1 - .55 * t))], 1.2, TERRE, amp=0)


def butte(x, y, s=1.0):
    g = [(x + s * math.cos(a), y - .62 * s * math.sin(a)) for a in [math.pi * i / 18 for i in range(19)]]
    c.forme(Polygon(g), SOL, 0)
    c._add(f'<path d="{c._path(LineString(g))}" fill="none" stroke="{TERRE}" stroke-width="1.9" stroke-linecap="round"/>')
    for i in range(5):
        a = .15 + i * .22
        px, py = x + s * math.cos(a), y - .62 * s * math.sin(a)
        c.trait([(px - .1 * s, py + .08 * s), (px - .24 * s, py + .3 * s)], 1.1, TERRE, amp=0)


def arbre(x, y, s=.3):
    c.trait([(x, y), (x, y + s * 1.15)], 2.2, TERRE, amp=0)
    c.forme(unary_union([cercle(x + s * .5 * math.cos(a), y + s * .42 * math.sin(a), s * .5) for a in (0, 1.05, 2.1, 3.14, 4.2, 5.25)]), '#c3c79b', 1.6)
    c.trait([(x + s * .05, y + s * .4), (x + s * .5, y + s * .1)], 1.1, amp=0)


def touffe(x, y, s=.3, mj=False):
    for a in (-.55, -.25, 0, .28, .55):
        c.trait([(x + a * .35 * s, y), (x + a * s, y - s * (1.1 - abs(a) * .5))], 1.3, '#6f7a44', mj=mj, amp=0)


def epines(x, y, r=.28, couleur=TERRE, mj=False):
    for _ in range(5):
        a = R.uniform(0, 6.3)
        c.trait([(x - r * math.cos(a), y - r * math.sin(a)), (x + r * .3 * math.sin(a), y), (x + r * math.cos(a), y + r * math.sin(a))], 1.3, couleur, mj=mj, amp=.04)


def tour(x, y, w, h, crenaux=3):
    c.forme(rect(x - w / 2, y - h, w, h), '#d9c59a', 2)
    for i in range(crenaux):
        q = w / (crenaux * 2 - 1)
        c.forme(rect(x - w / 2 + 2 * i * q, y - h - .16, q, .18), '#d9c59a', 1.5)
    c.trait([(x, y - h * .62), (x, y - h * .4)], 3, amp=0)


def maisonnette(x, y, s=.5):
    c.forme(rect(x, y - s * .7, s * 1.2, s * .7), '#e6c980', 1.7)
    c.trait([(x + s * .1, y - s * .82), (x + s * 1.1, y - s * .82)], 1.7, amp=0)
    c.trait([(x + s * .6, y), (x + s * .6, y - s * .35)], 2.2, amp=0)


def semer(zone, pas, f, n=900):
    pts, x0y0 = [], zone.bounds
    for _ in range(n):
        q = Point(R.uniform(x0y0[0], x0y0[2]), R.uniform(x0y0[1], x0y0[3]))
        if zone.contains(q) and all(q.distance(o) > pas for o in pts):
            pts.append(q)
    for q in sorted(pts, key=lambda q: q.y):
        f(q.x, q.y)


def chemin(pts, l=2.6):
    c.trait(pts, l, ENCRE, '2 9', amp=.02)


def lisse(pts, n=3):
    for _ in range(n):
        out = [pts[0]]
        for a, b in zip(pts, pts[1:]):
            out += [(.75 * a[0] + .25 * b[0], .75 * a[1] + .25 * b[1]), (.25 * a[0] + .75 * b[0], .25 * a[1] + .75 * b[1])]
        pts = out + [pts[-1]]
    return pts


# ---------- tracés ----------
choix = (29.2, 8.9)
riviere = lisse([choix, (28.4, 7), (27.4, 4.8), (24.8, 3.6), (22.4, 4.2), (21.2, 6.2), (19.9, 6.9), (18.6, 8.2), (17.6, 8.9)])
bras = lisse([(25.2, 3.7), (24.4, 2.8), (24.9, 1.9), (24.2, 1.2)])
ravine = lisse([choix, (27.4, 9.4), (25.4, 9), (23.4, 9.7), (21.4, 9.2), (19.8, 9.3), (17.6, 8.9)])
crete = lisse([choix, (28.2, 11), (26.8, 12.2), (24.6, 12.6), (22.4, 12.4), (20.6, 11.6), (19, 10), (17.6, 8.9)])
descente = lisse([(17.6, 8.9), (15.6, 9.1), (13.9, 8.9), (12.6, 9), (11.2, 9.3), (9.4, 8.7), (7.2, 9.4), (4.6, 9)])

# lit de la rivière : ruban pâle, bords doubles, galets
for pts, l in ((bras, .75), (riviere[4:-9], 1.0)):
    g = LineString(pts).buffer(l / 2, cap_style='round')
    c._add(f'<path d="{c._path(g)}" fill="{SABLE}" stroke="{TERRE}" stroke-width="2"/>')
c._add(f'<path d="{c._path(LineString(riviere[4:-9]).buffer(.44))}" fill="{SABLE}"/>')
c._add(f'<path d="{c._path(LineString(bras[2:]).buffer(.32))}" fill="{SABLE}"/>')
for pts, w in ((riviere[6:-11], .36), (bras, .25)):
    l = LineString(pts)
    for k in range(int(l.length * 5)):
        q = l.interpolate(R.uniform(0, l.length))
        c.forme(cercle(q.x + R.uniform(-w, w), q.y + R.uniform(-w, w), R.uniform(.03, .07)), '#d8c8a2', .9, TERRE)
c.falaise([(23.2, 1.5), (23.6, .85), (24.3, .6), (25, .8), (25.4, 1.4)], -1, .35)

# ravine : deux lèvres hachurées vers le fond, ronces
for cote in (1, -1):
    bord = LineString(ravine[5:-10]).offset_curve(.42 * cote)
    c.falaise(list(bord.coords), -cote, .24)

# crête : arête rocheuse, pentes hachurées des deux côtés
arete = LineString(crete[7:-9])
n = int(arete.length / .15)
for i in range(n):
    a, b = arete.interpolate(i / n, normalized=True), arete.interpolate(min(1, i / n + .01), normalized=True)
    t = math.atan2(b.y - a.y, b.x - a.x) + math.pi / 2
    for s in (1, -1):
        d0, k = .3, R.uniform(.45, .85) * (1.2 if s < 0 else 1)
        c.trait([(a.x + s * d0 * math.cos(t), a.y + s * d0 * math.sin(t)), (a.x + s * (d0 + k) * math.cos(t), a.y + s * (d0 + k) * math.sin(t))], 1.2, TERRE, amp=0)
for i in range(13):
    q = arete.interpolate((i + .5) / 13, normalized=True)
    c.rocher(q.x + R.uniform(-.05, .05), q.y + (.2 if i % 2 else -.2), R.uniform(.17, .26))

# route du fort et de Cyrodiil, sentier du bas
c.route([(36.5, 8.1), (35.2, 8.5), (33.8, 8.6)], .5)
c.route([(-.5, 6.3), (1.4, 7.6), (2.7, 8.6)], .4)
c.route([(-.5, 10), (1.2, 9.6), (2.7, 9.1)], .4)
c.trait(lisse([(33, 8.7), (31.6, 9), (30.3, 8.7), choix]), 2.6, ENCRE, '2 9')
chemin(crete[2:]); chemin(ravine[2:]); chemin(riviere[2:]); chemin(descente)
for i in range(14):
    q = LineString(ravine[6:-10]).interpolate((i + .5) / 14, normalized=True)
    epines(q.x, q.y + (.16 if i % 2 else -.16), .17)

# barre de falaises : le goulet est le seul passage
c.falaise(lisse([(13.4, -.2), (12.6, 1.6), (13.1, 3.4), (12.3, 5.2), (12.9, 7), (12.7, 8.55)]), 1, .75)
c.falaise(lisse([(12.7, 9.45), (12.9, 10.8), (12.3, 12.4), (12.8, 13.8), (12.4, 15.2)]), 1, .75)

# replat du choix, rocher qui surplombe la ravine
c.forme(poly((23.7, 10.7), (24, 10.25), (25.1, 10.2), (25.5, 10.6), (25.2, 11), (24.1, 11.05)), '#d8c8a2', 2)
c.rocher(29.5, 8.25, .42); c.rocher(29.95, 8.45, .2)

# fort en feu, sur le col
c.forme(poly((32.9, 7.5), (35.1, 7.5), (35.1, 8.7), (32.9, 8.7)), '#d9c59a', 2.2)
for x in (32.9, 35.1):
    tour(x, 8.8, .6, 1.8)
tour(34, 7.9, .75, 1.7)
c.forme(rect(33.75, 8.15, .5, .55), ENCRE, 1)
for x, y, r in ((33.35, 7.0, .3), (34.65, 6.95, .34), (34.05, 5.75, .26)):
    c.feu(x, y, r)

# Puits-Maigre
for x, y in ((3.0, 8.0), (3.9, 7.9), (2.8, 9.9), (3.7, 10.0), (4.6, 9.8), (4.7, 8.15)):
    maisonnette(x, y, .55)
c.puits(3.6, 8.75, .22)

# bornes rouges, du nord au sud
borne = LineString(lisse([(20.6, -.2), (20.1, 3), (20.45, 6), (20.1, 9), (20.5, 12), (20.1, 15), (20.4, 19), (20.2, 22.7)]))
k = .3
while k < borne.length:
    q = borne.interpolate(k)
    c.forme(poly((q.x - .1, q.y + .16), (q.x - .08, q.y - .12), (q.x, q.y - .2), (q.x + .09, q.y - .1), (q.x + .11, q.y + .16)), '#b5452c', 1.4)
    k += .52

# herbes hautes
herbes = Polygon(lisse([(19.3, 6.2), (17.4, 5.6), (15.5, 6.5), (14.9, 8.9), (15.4, 11.4), (17.3, 12.2), (19.3, 11.6), (19.5, 9), (19.3, 6.2)]))
c.masque += [LineString(descente).buffer(.25), LineString(riviere).buffer(.6), LineString(ravine).buffer(.5), LineString(crete).buffer(.35)]
libre = unary_union(c.masque)
semer(herbes.difference(LineString(descente + crete[-6:]).buffer(.22)).difference(box(15.6, 6.75, 18.9, 7.7)).difference(cercle(17.2, 10.2, .55)), .42, touffe, 1600)

# ---------- relief ----------
cadre = box(.6, .9, 35.4, 22)
encart = box(.6, 14.4, 18.6, 22.5)
pris = unary_union([
    libre.buffer(.35), herbes.buffer(.2), borne.buffer(.75), arete.buffer(1.25), LineString(bras).buffer(1.1), encart,
    box(30.6, 4.3, 36, 9.3), box(16.4, 13.1, 18.9, 14.3), box(17, 10.8, 18.7, 13.5), box(20.8, 7.4, 22, 8.7), box(1.6, 6, 6, 12.1), box(11.2, 0, 14.4, 15), box(28.2, 7, 31.4, 11),
    box(9.2, 7.1, 12, 10.2), box(23.2, 9.9, 25.9, 11.4), box(.5, 10.8, 3.4, 11.9), box(22.7, 5.3, 27.6, 9),
    box(22, 13.2, 28.6, 15.3), box(21.4, 1.8, 24, 2.7),   # textes
    box(24.4, 19.3, 32.6, 20.6), box(4.2, 2.5, 10.6, 3.8), box(26.6, 20.8, 36, 22.5)])
monts = unary_union([box(29.6, 0, 36, 5.6), box(29.3, 11.4, 36, 19.5), box(26.6, 0, 30, 2.6)]).difference(pris)
semer(monts.buffer(-.1), 1.35, lambda x, y: montagne(x, y, R.uniform(.72, 1.05)), 1500)
pentes = unary_union([box(20.8, 0, 29.4, 22.3), box(13.9, 0, 20, 14.2)]).difference(pris).difference(monts.buffer(.7))
semer(pentes.buffer(-.15), 1.35, lambda x, y: butte(x, y, R.uniform(.5, .75)) if R.random() < .72 else (arbre(x - .3, y, .26), arbre(x + .25, y + .1, .3)), 1500)
bas = box(.5, .7, 11.6, 14).difference(pris)
semer(bas.buffer(-.1), 1.3, lambda x, y: (butte(x, y, R.uniform(.4, .6)) if x > 6.5 and R.random() < .6 else touffe(x, y, .26) if R.random() < .55 else arbre(x, y, .28)), 1500)

# ---------- textes ----------
c.texte(28.6, 20, 'C Y R O D I I L', 24, TERRE, italique=True)
c.texte(7.3, 3.2, 'L E N C L U M E', 24, TERRE, italique=True)
c.texte(25, 6, 'rivière à sec', 16, italique=True)
c.texte(25, 6.55, 'facile, la plus longue', 13, italique=True)
c.texte(25.1, 7.75, 'ravine', 16, italique=True)
c.texte(25.1, 8.25, 'bien cachée, pleine d’épines', 13, italique=True)
c.texte(25.2, 13.85, 'crête', 16, italique=True)
c.texte(25.2, 14.35, 'rapide, à découvert', 13, italique=True)
c.texte(17.2, 7.2, 'herbes hautes', 15, italique=True)
c.texte(33.95, 9.55, 'Fort Brisegrès', 16, gras=True)
c.texte(3.8, 10.75, 'Puits-Maigre', 16, gras=True)
c.texte(22.7, 2.25, 'bras sans issue', 13, italique=True)
c.texte(2, 6.3, 'vers Haltevoie', 13, italique=True)
c.texte(1.7, 11.4, 'vers Sentinelle', 13, italique=True)
c.texte(10.6, 7.65, 'creux abrité', 13, italique=True)

# barre d'échelle : une heure de marche, environ 3 km
c.trait([(26.6 + .4, 21.6), (35.6, 21.6)], 2.4, amp=0)
for i, x in enumerate((27, 29.87, 32.73, 35.6)):
    c.trait([(x, 21.4), (x, 21.75)], 2, amp=0)
c.texte(31.3, 21.1, 'une heure de marche (3 km)', 15)

# ---------- encart : le goulet vu de près ----------
X, Y = .7, 14.9
c.trait([(12.2, 9.6), (X + .2, Y)], 1.2, TERRE, '3 6', amp=0)
c.trait([(13.4, 9.6), (X + 17.3, Y)], 1.2, TERRE, '3 6', amp=0)
c.forme(rect(12.15, 8.4, 1.3, 1.2), 'none', 1.6, TERRE)
c.forme(rect(X, Y, 17.5, 7.1), PAPIER, 3)
c.forme(rect(X + .15, Y + .15, 17.2, 6.8), SOL, 1.2)
c.texte(X + 8.7, Y + .6, 'Le goulet, vu de près', 17, gras=True)
nord = Polygon(lisse([(5.2, 17.8), (6, 16.4), (8.5, 16.2), (11.2, 16.1), (12.9, 16.6), (13.4, 17.7), (12, 18.25), (9.5, 18.05), (7.4, 18.35), (5.2, 17.8)], 2))
sud = Polygon(lisse([(5, 19.6), (7.2, 19.25), (9.5, 18.95), (12, 19.15), (13.2, 19.2), (12.6, 20.6), (10.6, 21.3), (7.8, 21.4), (5.6, 21), (5, 19.6)], 2))
for g, s in ((nord, 1), (sud, -1)):
    c.forme(g, '#d3c194', 3)
    x0, y0, x1, y1 = g.bounds
    for i in range(24):      # strates : les dalles penchent l'une vers l'autre
        x = x0 + .35 + (x1 - x0 - .7) * i / 23
        t = LineString([(x, y0 - 1), (x + .5 * s, y1 + 1)]).intersection(g.buffer(-.14))
        if t.geom_type == 'LineString' and t.length > .3:
            b, a = (t.coords[-1], t.coords[0]) if s > 0 else (t.coords[0], t.coords[-1])
            q = R.uniform(.35, .75)
            c.trait([b, (b[0] + (a[0] - b[0]) * q, b[1] + (a[1] - b[1]) * q)], 1.2, TERRE, amp=.01)
c.trait(lisse([(18, 17.9), (15.6, 18.9), (13, 18.7), (9.5, 18.5), (6.5, 18.9), (4.6, 18.8)]), 2.6, ENCRE, '2 9')
c.trait([(4.7, 18.8), (4.3, 18.8)], 2.6); c.trait([(4.6, 18.6), (4.3, 18.8), (4.6, 19)], 2.6, amp=0)
# bloc en équilibre au-dessus de l'entrée
bloc = poly((12.35, 18.1), (12.75, 17.75), (13.5, 17.85), (13.75, 18.4), (13.45, 19.05), (12.8, 19.15), (12.3, 18.75))
c.forme(affinity.translate(bloc, .1, .14), ENCRE, 0, opacite=.3)
c.forme(bloc, '#e6d8b0', 2.6)
c.trait([(12.75, 18.15), (13.1, 18.5), (12.95, 18.85)], 1.3); c.trait([(13.1, 18.5), (13.4, 18.35)], 1.3)
# tour écroulée au sud de l'entrée
anneau = cercle(14.7, 19.95, .85).difference(cercle(14.7, 19.95, .55)).difference(poly((14.7, 19.95), (17, 19.2), (17, 22.1), (14.9, 22)))
c.forme(anneau, '#cdbb92', 2.6)
c.gravats(16.1, 20.2, .5)
# creux abrité à l'ouest
c.falaise(lisse([(4.4, 17.3), (3.4, 16.7), (2.1, 16.8), (1.5, 18), (1.45, 19.3), (2.1, 20.5), (3.4, 20.7), (4.3, 20.2)]), -1, .38)
for x, y, r in ((2.2, 17.6, .24), (3.9, 17.6, .2)):
    c.rocher(x, y, r)
for x, y in ((16.6, 16.9), (15.3, 17.3), (17.4, 19.2), (4.7, 16.5), (16.9, 21.4), (1.5, 21.5), (4.6, 21.5)):
    touffe(x, y, .3)
c.texte(2.95, 19.75, 'creux abrité', 14, italique=True)
c.texte(15.1, 16.4, 'bloc en équilibre', 14, italique=True)
c.trait([(14.9, 16.7), (13.6, 17.75)], 1.4, TERRE, amp=0)
c.texte(15.0, 21.3, 'tour écroulée', 14, italique=True)
c.forme(rect(6.7, 19.95, 4.2, .75), '#d3c194', 0)
c.texte(8.8, 20.3, 'une vingtaine de pas', 14, italique=True)
c.trait([(5.5, 19.65), (12.9, 19.65)], 1.6, amp=0)
for x in (5.5, 12.9):
    c.trait([(x, 19.5), (x, 19.8)], 1.6, amp=0)

# ---------- réservé au MJ ----------
for i in range(8):
    c.feu(31.75 + .12 * math.sin(i), 5.8 + i * .75, .19, mj=True)
c.texte(31.75, 5.15, 'torches', 14, ROUGE, italique=True, mj=True)
c.fleche(31.4, 7.2, 30.5, 7.4, ROUGE, mj=True); c.fleche(31.4, 10.3, 30.5, 10, ROUGE, mj=True)
c.ennemi(24.25, 10.6, 'L'); c.ennemi(24.9, 10.6, 'E')
c.ennemi(21.4, 8.05, 'P')
c.fleche(18.1, 13.3, 17.5, 11, ROUGE, mj=True); c.fleche(18.4, 4.6, 17.7, 6.5, ROUGE, mj=True)
c.texte(17.6, 13.7, 'fouille', 14, ROUGE, italique=True, mj=True); c.texte(18.4, 4.2, 'fouille', 14, ROUGE, italique=True, mj=True)
epines(15.1, 8.35, .34, ROUGE, True); epines(15.1, 8.35, .3, ROUGE, True)
c.ennemi(15.1, 7.75, 'F')

# ---------- pastilles ----------
for n, x, y in ((1, 33.95, 10.3), (2, 29.3, 9.75), (3, 26, 11.5), (4, 22.6, 8.4), (5, 28.6, 4.5), (6, 19.75, 1.6), (7, 17.2, 10.2), (8, 14, 8.1), (9, 10.7, 8.4), (10, 5.7, 9.9), (8, 14.75, 18.05), (9, 2.9, 18.6)):
    c.numero(x, y, n)

LEGENDE = [
    (1, 'Fort Brisegrès', 'Il brûle, en haut du col. La fuite commence ici et descend vers l’ouest, donc de droite à gauche sur le plan.', False),
    (2, 'Le replat', 'Le groupe s’arrête derrière ce gros rocher et choisit un chemin. Les trois mènent aux bornes.', False),
    (3, 'La crête', 'À gauche quand on descend, donc au sud. C’est la plus rapide, mais on y est vu de partout.', False),
    (4, 'La ravine', 'Un fossé plein d’épines au pied de la crête. On y est bien caché, juste sous le rocher de Larethil.', False),
    (5, 'La rivière à sec', 'À droite quand on descend, donc au nord. Le terrain est plat et le détour est long. Si le test est raté, le groupe s’engage dans le bras sans issue.', False),
    (6, 'Les bornes rouges', 'La frontière : Cyrodiil à droite, Lenclume à gauche. Les légionnaires s’arrêtent là.', False),
    (7, 'Les herbes hautes', 'C’est ici que les sifflets cessent. Le groupe se couche pendant que les soldats arrivent des deux côtés à la fois.', False),
    (8, 'Le goulet', 'Le seul passage vers le bas. On y passe un par un, sous un bloc qui tient en équilibre. L’encart le montre de près.', False),
    (9, 'Le creux abrité', 'On y attend le lever du jour, juste après le goulet.', False),
    (10, 'Puits-Maigre', 'Le village du scénario 3, à moins d’une heure du creux par le sentier.', False),
]
SIGNES = 'Points noirs : les chemins à pied. En rouge, visible du MJ seul : la ligne de torches qui part du fort au début ; L et E, Larethil et Elyndor sur leur rocher ; P, la patrouille des bornes (quatre légionnaires, ou deux éclaireurs du Thalmor) ; les deux flèches de la fouille ; F, le buisson où se cache Fenn.'
