from carte import *
from encarts import CarteEncarts, Encart

ID = 'act-i--the-pursuit'


class Region(CarteEncarts):
    """Le plan entier porte l'encart du goulet ; les vues d'écran ne le montrent pas."""
    def svg(self, joueurs=False, cadre=True):
        return super().svg(joueurs) if cadre else Carte.svg(self, joueurs, False)


c = Region('Du fort à Puits-Maigre', 36, 24.4, echelle=None, graine=23, exterieur=True)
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


def num(k, x, y, n, r=22):
    """Pastille assez grosse pour une vue large."""
    k._add(f'<circle cx="{x * C:.1f}" cy="{y * C:.1f}" r="{r}" fill="{SOL}" stroke="{ENCRE}" stroke-width="3"/><text x="{x * C:.1f}" y="{y * C + r * .43:.1f}" font-family="{SERIF}" font-size="{r * 1.3:.0f}" font-weight="bold" fill="{ENCRE}" text-anchor="middle">{n}</text>')


# ---------- tracés ----------
choix = (29.2, 8.9)
riviere = lisse([choix, (28.6, 7), (28, 4.4), (25.2, 3), (22.2, 3.6), (21.1, 6), (19.9, 6.9), (18.6, 8.2), (17.6, 8.9)])
bras = lisse([(25.4, 3.2), (24.8, 2.3), (25.2, 1.6), (24.7, 1)])
ravine = lisse([choix, (27.4, 9.4), (25.4, 9), (23.4, 9.7), (21.4, 9.2), (19.8, 9.3), (17.6, 8.9)])
crete = lisse([choix, (28.6, 11.2), (26.8, 12.6), (24.6, 13), (22.4, 12.8), (20.6, 11.8), (19, 10), (17.6, 8.9)])
descente = lisse([(17.6, 8.9), (15.6, 9.1), (13.9, 8.9), (12, 9), (10.6, 9.3), (9, 8.9), (7.2, 9.3), (5.4, 9)])

# lit de la rivière et son bras sans issue
for pts, l in ((bras, .8), (riviere[4:-9], 1.0)):
    c._add(f'<path d="{c._path(LineString(pts).buffer(l / 2, cap_style="round"))}" fill="{SABLE}" stroke="{TERRE}" stroke-width="2.4"/>')
c._add(f'<path d="{c._path(LineString(riviere[4:-9]).buffer(.44))}" fill="{SABLE}"/>')
c._add(f'<path d="{c._path(LineString(bras[2:-2]).buffer(.33))}" fill="{SABLE}"/>')
c.falaise([(23.8, 1.3), (24, .7), (24.7, .4), (25.4, .7), (25.7, 1.3)], -1, .3)

# ravine : deux bords hachurés, des ronces au fond
for cote in (1, -1):
    c.falaise(list(LineString(ravine[5:-10]).offset_curve(.42 * cote).coords), -cote, .24)

# crête : arête rocheuse, pentes hachurées des deux côtés
arete = LineString(crete[7:-9])
n = int(arete.length / .2)
for i in range(n):
    a, b = arete.interpolate(i / n, normalized=True), arete.interpolate(min(1, i / n + .01), normalized=True)
    t = math.atan2(b.y - a.y, b.x - a.x) + math.pi / 2
    for s in (1, -1):
        d0, k = .3, R.uniform(.35, .6)
        c.trait([(a.x + s * d0 * math.cos(t), a.y + s * d0 * math.sin(t)), (a.x + s * (d0 + k) * math.cos(t), a.y + s * (d0 + k) * math.sin(t))], 1.4, TERRE, amp=0)

# routes et sentiers
c.route([(36.5, 8.1), (35.2, 8.5), (33.8, 8.6)], .5)
c.route([(-.5, 6.9), (1.4, 7.8), (2.7, 8.6)], .4)
c.route([(-.5, 10.6), (1.2, 9.9), (2.7, 9.1)], .4)
for p in ([(33, 8.7), (31.6, 9), (30.3, 8.8), choix], crete[2:], ravine[2:], riviere[2:], descente):
    chemin(p, 4)
for i in range(9):
    q = LineString(ravine[6:-10]).interpolate((i + .5) / 9, normalized=True)
    epines(q.x, q.y + (.16 if i % 2 else -.16), .17)
c.fleche(6, 9.05, 5.5, 9)

# barre de falaises : le goulet est le seul passage
c.falaise(lisse([(12.6, -.2), (11.9, 1.6), (12.4, 3.4), (11.7, 5.2), (12.2, 7), (12, 8.5)]), 1, .7)
c.falaise(lisse([(12, 9.5), (12.2, 10.8), (11.7, 12.4), (12.1, 13.8), (11.8, 15.4)]), 1, .7)

# replat du départ, rocher de Larethil
c.rocher(29.6, 8.2, .42)
c.forme(poly((23.1, 10.8), (23.4, 10.35), (26, 10.3), (26.4, 10.8), (26.1, 11.45), (23.4, 11.5)), '#d8c8a2', 2)

# fort en feu, sur le col
c.forme(poly((32.9, 7.5), (35.1, 7.5), (35.1, 8.7), (32.9, 8.7)), '#d9c59a', 2.2)
for x in (32.9, 35.1):
    tour(x, 8.8, .6, 1.8)
tour(34, 7.9, .75, 1.7)
c.forme(rect(33.75, 8.15, .5, .55), ENCRE, 1)
for x, y, r in ((33.35, 7.0, .3), (34.65, 6.95, .34), (34.05, 5.75, .26)):
    c.feu(x, y, r)

# Puits-Maigre
for x, y in ((3.0, 8.0), (3.9, 7.9), (2.8, 9.9), (3.7, 10.0), (4.6, 9.9), (4.7, 8.15)):
    maisonnette(x, y, .55)
c.puits(3.6, 8.75, .22)

# bornes rouges, du nord au sud
borne = LineString(lisse([(20.6, -.2), (20.1, 3), (20.45, 6), (20.1, 9), (20.5, 12), (20.1, 15), (20.4, 19), (20.2, 24.7)]))
k = .3
while k < borne.length:
    q = borne.interpolate(k)
    c.forme(poly((q.x - .15, q.y + .22), (q.x - .12, q.y - .16), (q.x, q.y - .28), (q.x + .13, q.y - .14), (q.x + .16, q.y + .22)), '#b5452c', 1.6)
    k += .8

# herbes hautes
herbes = Polygon(lisse([(19.3, 6.2), (17.4, 5.6), (15.9, 6.5), (15.4, 8.9), (15.8, 11.4), (17.3, 12.2), (19.3, 11.6), (19.5, 9), (19.3, 6.2)]))
c.masque += [LineString(descente).buffer(.25), LineString(riviere).buffer(.6), LineString(ravine).buffer(.5), LineString(crete).buffer(.35)]
libre = unary_union(c.masque)
semer(herbes.difference(libre).difference(box(15.8, 6.4, 19.3, 8.2)).difference(cercle(17.4, 11.1, .8)), .55, touffe, 1600)

# ---------- relief, seulement là où il n'y a rien d'autre ----------
monts = unary_union([box(29.6, .6, 35.6, 4), box(30.6, 15.7, 35.6, 21.8)])
semer(monts.buffer(-.4), 1.7, lambda x, y: montagne(x, y, R.uniform(.8, 1.05)), 1500)
for x, y in ((14.6, 2.6), (14.4, 12.6), (8.9, 5.2), (6.6, 12.8), (22.6, 17), (25.4, 19), (28, 16.9), (23.4, 21.6), (28.4, 21.4)):
    butte(x, y, .7)
for x, y in ((14.2, 5.6), (7.2, 6.6), (9.4, 12.4), (9.9, 4.4), (1.2, 4.8), (24.6, 16.6), (26.6, 21), (22.2, 19.4), (31.6, 12.9)):
    arbre(x, y, .34)

# ---------- noms et pastilles ----------
T, W = 28, 31  # à l'est, à l'ouest (la vue est plus large)
c.texte(4.4, 2.6, 'LENCLUME', 30, TERRE, italique=True)
c.texte(32.6, 14.2, 'CYRODIIL', 30, TERRE, italique=True)
c.nom(33.7, 9.75, 'Fort\nBrisegrès', T); num(c, 33.9, 11.7, 1)
c.nom(31.1, 11.55, 'Replat', T); num(c, 30.3, 10.4, 2)
c.nom(26.2, 14.2, 'Crête', T); num(c, 24.4, 14.2, 3)
c.nom(25.7, 7.8, 'Ravine', T); num(c, 23.7, 7.8, 4)
c.nom(25.2, 5, 'Rivière\nà sec', T); num(c, 23, 5.3, 5)
c.nom(22.35, .8, 'Bornes', T); num(c, 21.5, 1.85, 6)
num(c, 16.3, 2.6, 6); c.nom(18.3, 2.6, 'Bornes', W)
c.nom(17.1, 6.3, 'Herbes\nhautes', W); num(c, 17.4, 11.1, 7)
c.nom(13.75, 7.8, 'Goulet', W); num(c, 13.6, 10.1, 8)
c.nom(9.6, 6.9, 'Creux\nabrité', W); num(c, 9.4, 10.1, 9)
c.nom(3.7, 11.2, 'Puits-Maigre', W); num(c, 6.6, 8, 10)
c.texte(3.2, 6.3, 'vers Haltevoie', 28, italique=True)
c.texte(3.3, 12.5, 'vers Sentinelle', 28, italique=True)
c.trait([(25, 23.4), (33.6, 23.4)], 2.4, amp=0)
for x in (25, 33.6):
    c.trait([(x, 23.2), (x, 23.55)], 2, amp=0)
c.texte(29.3, 22.9, 'une heure de marche', 24)

# ---------- réservé au MJ ----------
for i in range(5):
    c.feu(31.6, 5.6 + i * .75, .24, mj=True)
c.texte(30.9, 4.9, 'torches', 26, ROUGE, italique=True, mj=True)
c.texte(24.75, 10.9, 'Larethil', 26, ROUGE, italique=True, mj=True)
c.fleche(18.2, 13.6, 17.8, 12.1, ROUGE, mj=True); c.fleche(17.5, 4.5, 17.3, 5.4, ROUGE, mj=True)
c.texte(17.6, 14.0, 'soldats', 30, ROUGE, italique=True, mj=True); c.texte(17.6, 4.1, 'soldats', 30, ROUGE, italique=True, mj=True)
epines(14.9, 9.9, .4, ROUGE, True); epines(14.9, 9.9, .35, ROUGE, True)
c.texte(15.2, 10.85, 'Fenn', 30, ROUGE, italique=True, mj=True)

# ---------- le goulet vu de près ----------
g = Encart('goulet', 17.5, 9.4, graine=5, exterieur=True)
nord = Polygon(lisse([(5, 3.6), (5.6, 1.5), (8.5, 1), (11.2, .9), (12.9, 1.6), (13.2, 3.4), (12, 4.1), (9.5, 3.9), (7.2, 4.2), (5, 3.6)], 2))
sud = Polygon(lisse([(4.8, 5.8), (7, 5.4), (9.5, 5.1), (12, 5.3), (13, 5.4), (12.6, 7), (10.6, 7.8), (7.8, 7.9), (5.4, 7.4), (4.8, 5.8)], 2))
for f in (nord, sud):
    g.forme(f, '#d3c194', 3)
    b = f.exterior
    for i in range(70):
        p = b.interpolate(i / 70, normalized=True)
        q = f.centroid
        d, l = math.dist((p.x, p.y), (q.x, q.y)), R.uniform(.25, .5)
        g.trait([(p.x, p.y), (p.x + (q.x - p.x) / d * l, p.y + (q.y - p.y) / d * l)], 1.3, TERRE, amp=0)
g.trait(lisse([(17.2, 4.4), (15.6, 4.9), (13, 4.75), (9.5, 4.5), (6.5, 4.9), (4.2, 4.6)]), 4, ENCRE, '2 9')
g.fleche(4.4, 4.62, 3.9, 4.55)
bloc = poly((12, 4.1), (12.4, 3.6), (13.4, 3.7), (13.7, 4.4), (13.4, 5.2), (12.6, 5.3), (12, 4.9))
g.forme(affinity.translate(bloc, .12, .16), ENCRE, 0, opacite=.3)
g.forme(bloc, '#f0e4c2', 3)
anneau = cercle(15.1, 6.6, .9).difference(cercle(15.1, 6.6, .55)).difference(poly((15.1, 6.6), (17.4, 5.8), (17.4, 8.8), (15.3, 8.8)))
g.forme(anneau, '#cdbb92', 2.6)
g.gravats(16.3, 7.1, .5)
g.falaise(lisse([(4.1, 2.6), (3.2, 2), (1.6, 2), (.7, 3.4), (.7, 5.4), (1.5, 6.8), (3.2, 7), (4.1, 6.4)]), -1, .35)
g.nom(2.3, 4.2, 'Creux\nabrité', T); num(g, 2.3, 3.1, 9)
g.nom(9.6, 2.5, 'Goulet', T); num(g, 7.8, 2.5, 8)
g.texte(8.8, 6.6, 'vingt pas de long', 25, italique=True)
g.nom(15.1, 2.15, 'Bloc en\néquilibre', 26); g.trait([(14.4, 3.4), (13.6, 3.75)], 2, TERRE, amp=0)
g.nom(14.9, 8.3, 'Tour écroulée', 26)
g.texte(2.6, 8.4, 'vers le village', 25, italique=True)
c.encart(g, 1, 15.6, 'Le goulet, vu de près', .8)

LEGENDE = [
    (1, 'Fort Brisegrès', 'Il brûle, en haut du col. La fuite commence ici et descend vers l’ouest.', False),
    (2, 'Le replat', 'Le groupe souffle derrière un gros rocher et choisit son chemin.', False),
    (3, 'La crête', 'À gauche quand on descend. On y va vite, et tout le monde vous voit.', False),
    (4, 'La ravine', 'Un fossé plein d’épines. On y est bien caché, juste sous le rocher de Larethil.', False),
    (5, 'La rivière à sec', 'À droite quand on descend. C’est facile et très long. Le petit bras du haut finit contre un mur.', False),
    (6, 'Les bornes rouges', 'La frontière de Lenclume. Des poursuivants rattrapent le groupe ici. Les légionnaires ne la passent pas.', False),
    (7, 'Les herbes hautes', 'Les soldats les fouillent des deux côtés à la fois. Le groupe se couche et attend.', False),
    (8, 'Le goulet', 'Le seul passage dans la falaise. On y marche un par un, sous un bloc qui tient à peine.', False),
    (9, 'Le creux abrité', 'On y attend le lever du soleil.', False),
    (10, 'Puits-Maigre', 'Le village du scénario suivant, à moins d’une heure de marche.', False),
]
SIGNES = 'Les pointillés noirs sont les chemins. Ce qui est en rouge est réservé au MJ.'
CIRCULER = 'Les trois chemins mènent aux bornes. Après, il n’y a plus qu’une route, et elle passe par le goulet.'
SCHEMA = schema(
    {'replat': (1, 0, 'Replat\n(départ)'), 'crete': (0, 1, 'Crête'), 'ravine': (1, 1, 'Ravine'), 'riviere': (2, 1, 'Rivière\nà sec'),
     'bornes': (1, 2, 'Bornes\nrouges'), 'herbes': (0, 3, 'Herbes\nhautes'), 'goulet': (1, 3, 'Goulet'), 'creux': (2, 3, 'Creux\nabrité'), 'village': (1, 4, 'Puits-Maigre\n(arrivée)')},
    [('replat', 'crete', 'rapide'), ('replat', 'ravine', 'caché'), ('replat', 'riviere', 'facile'),
     ('crete', 'bornes', ''), ('ravine', 'bornes', ''), ('riviere', 'bornes', ''),
     ('bornes', 'herbes', ''), ('herbes', 'goulet', ''), ('goulet', 'creux', ''), ('creux', 'village', 'sentier')], pas=(150, 105))
VUES = [
    ('Trois chemins vers la frontière', 'On part du fort, à droite, et on descend vers la gauche jusqu’aux bornes.', (19.7, .1, 35.9, 14.75), [1, 2, 3, 4, 5, 6]),
    ('De la frontière au village', 'Le groupe arrive par la droite, au milieu des herbes.', (.9, 1.7, 20.7, 14.6), [6, 7, 8, 9, 10]),
    ('Dans le goulet', 'Le même passage, vu de près. On peut y piéger les soldats.', (.1, .1, 17.4, 9.3), [8, 9]),
]
CARTES = {3: g}
