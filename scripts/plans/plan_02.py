"""La nuit dans les collines. Le nord est en haut : on part du fort, à droite, et on descend vers l'ouest, à gauche.
Tous les plans gardent cette orientation."""
from carte import *

ID = 'act-i--the-pursuit'
TERRE = '#6d5a3f'
SABLE = '#e6d3a0'
HERBE = '#6f7a44'


def lisse(pts, n=3):
    for _ in range(n):
        out = [pts[0]]
        for a, b in zip(pts, pts[1:]):
            out += [(.75 * a[0] + .25 * b[0], .75 * a[1] + .25 * b[1]), (.25 * a[0] + .75 * b[0], .25 * a[1] + .75 * b[1])]
        pts = out + [pts[-1]]
    return pts


def sentier(c, pts, l=3.4):
    c.trait(lisse(pts), l, TERRE, '3 9', amp=.01)


def bornes(c, pts, pas=.8, t=1.0, vide=None):
    """La rangée de pierres rouges."""
    ligne, k = LineString(lisse(pts)), .3
    while k < ligne.length:
        q = ligne.interpolate(k)
        if not (vide and vide.contains(q)):
            c.forme(Polygon([(q.x + a * t, q.y + b * t) for a, b in ((-.17, .22), (-.14, -.16), (0, -.28), (.14, -.14), (.18, .22))]), '#b5452c', 1.6)
        k += pas


def herbes(c, zone, pas=.5, t=.32, vide=()):
    """Des touffes d'herbe, sauf là où on écrit."""
    r, pts = c.r, []
    x0, y0, x1, y1 = zone.bounds
    for _ in range(int(zone.area * 40)):
        q = Point(r.uniform(x0, x1), r.uniform(y0, y1))
        if zone.contains(q) and all(q.distance(o) > pas for o in pts) and not any(v.contains(q) for v in vide):
            pts.append(q)
    for q in sorted(pts, key=lambda q: q.y):
        for a in (-.5, -.2, .1, .45):
            c.trait([(q.x + a * .3 * t, q.y), (q.x + a * t, q.y - t * (1.1 - abs(a) * .5))], 1.3, HERBE, amp=0)


def ronces(c, x, y, r=.28, couleur=TERRE, mj=False):
    for _ in range(6):
        a = c.r.uniform(0, 6.3)
        c.trait([(x - r * math.cos(a), y - r * math.sin(a)), (x + r * .3 * math.sin(a), y), (x + r * math.cos(a), y + r * math.sin(a))], 1.5, couleur, mj=mj, amp=.04)


def torche(c, x, y):
    c.trait([(x, y + .2), (x, y + .6)], 3, TERRE, amp=0)
    c.feu(x, y - .15, .34)


def fort(c, x, y, s=1.0):
    """Le fort vu du ciel : quatre murs, des tours, et le feu."""
    c.rempart([(x - s, y - s), (x + s, y - s), (x + s, y + s), (x - s, y + s), (x - s, y - s)], .28 * s)
    for a, b in ((-s, -s), (s, -s), (s, s), (-s, s)):
        c.forme(cercle(x + a, y + b, .3 * s), '#cdbb92', 2)
    c.feu(x - .35 * s, y - .1 * s, .38 * s); c.feu(x + .4 * s, y + .3 * s, .34 * s)


# ---------- Toute la nuit, du fort au village ----------
v = Carte('Les collines', 17, 15, graine=23, exterieur=True)
falaise = lisse([(6.3, -.2), (5.8, 2), (6.4, 4), (6, 6.7)])
falaise2 = lisse([(6, 7.9), (6.4, 10), (5.8, 12.5), (6.2, 15.2)])
v.falaise(falaise, 1, .55); v.falaise(falaise2, 1, .55)
bornes(v, [(10.6, -.2), (10.3, 4), (10.6, 8), (10.3, 12), (10.6, 15.4)], .75, .9)
herbes(v, Polygon(lisse([(7.2, 4.4), (9.7, 4.2), (9.8, 7), (9.7, 10.4), (7.2, 10.2), (7.2, 4.4)])), .52, .3,
       [rect(7, 5.1, 2.9, 1.75), rect(6.8, 7, 3.2, .6), rect(6.9, 8.2, 2.6, .95)])
fort(v, 15.4, 7.2, .95)
sentier(v, [(14.2, 7.3), (13.4, 7.3)])
sentier(v, [(13.4, 7.3), (13, 5), (12, 4), (11, 5.4), (10.5, 7.3)])
sentier(v, [(13.4, 7.3), (10.5, 7.3)])
sentier(v, [(13.4, 7.3), (13, 9.4), (12, 10.2), (11, 9), (10.5, 7.3)])
sentier(v, [(10.5, 7.3), (6, 7.3), (4.8, 7.3)])
sentier(v, [(4.5, 7.7), (4.7, 9), (4.6, 10.2), (4.5, 11.2)])
for x, y in ((1, 10.5), (2.3, 11.6), (.9, 12.2), (3.4, 10.7)):
    v.batiment(rect(x, y, 1, .7))
v.puits(2.2, 10.7, .25)
for x, y in ((1.2, 1.9), (3.6, 1.4), (15.8, 2.3), (12.8, 13.2), (15.4, 12.2), (8.2, 13), (4.4, 13.4)):
    v.colline(x, y, 1, .6)
for x, y in ((2.4, 4.4), (.8, 6.2), (8.4, 1.6), (12.2, 2.6), (14.3, 13.9), (15.9, 14)):
    v.arbre(x, y, .36)
v.nom(15.2, 9.2, 'Fort\nBrisegrès', 26)
v.texte(13, 11.2, 'trois chemins', 25, italique=True)
v.nom(13.2, .9, 'Pierres rouges', 26)
v.nom(8.45, 5.5, 'Hautes\nherbes', 26)
v.nom(4.6, 6.2, 'Goulet', 26)
v.texte(2.25, 7.35, 'creux abrité', 25, italique=True)
v.nom(2.4, 9.6, 'Puits-Maigre', 26)
v.texte(2.6, 3.1, 'LENCLUME', 25, TERRE); v.texte(14.4, 4.2, 'EMPIRE', 25, TERRE)
v.forme(cercle(4.5, 7.3, .3), '#d8c8a2', 2)
ronces(v, 7.4, 8.7, .34, ROUGE, True); v.texte(8.6, 8.7, 'Fenn', 25, ROUGE, italique=True, mj=True)

# ---------- Les trois chemins ----------
t = Carte('Les trois chemins', 16, 17, graine=4, exterieur=True)
D, A = (13.2, 8.4), (2.3, 8.4)
riv = lisse([(12.9, 7.2), (12.4, 5), (11.2, 3.4), (8.6, 2.8), (6.2, 3.5), (4.6, 5.2), (3.4, 7.2)])
bras = lisse([(9, 2.9), (8.2, 2.1), (8.4, .9)])
lit = unary_union([LineString(riv).buffer(.62), LineString(bras).buffer(.45)])
t.forme(lit, SABLE, 2, TERRE)
t.falaise([(7.3, 1.2), (7.6, .5), (8.4, .3), (9.2, .5), (9.5, 1.2)], -1, .3)
rav = lisse([(12.3, 8.5), (10.4, 8), (8.4, 8.7), (6.2, 8.1), (3.8, 8.5)])
for s in (1, -1):
    t.falaise(list(LineString(rav).offset_curve(.62 * s).coords), -s, .3)
for i in range(9):
    q = LineString(rav).interpolate((i + .5) / 9, normalized=True)
    if not 7.1 < q.x < 9.6:
        ronces(t, q.x, q.y, .3)
crete = LineString(lisse([(12.6, 10.9), (12, 12.4), (10.4, 13.4), (7.8, 13.7), (5.4, 12.9), (3.8, 11), (3, 9.4)]))
t.trait(list(crete.coords), 3)
n = int(crete.length / .17)
for i in range(n):
    a, b = crete.interpolate(i / n, normalized=True), crete.interpolate(min(1, i / n + .01), normalized=True)
    w = math.atan2(b.y - a.y, b.x - a.x) + math.pi / 2
    for s in (1, -1):
        k = t.r.uniform(.4, .75)
        t.trait([(a.x + s * .3 * math.cos(w), a.y + s * .3 * math.sin(w)), (a.x + s * (.3 + k) * math.cos(w), a.y + s * (.3 + k) * math.sin(w))], 1.4, TERRE, amp=0)
for x, y in ((11.6, 12.7), (9.1, 13.6), (6.4, 13.4), (4.5, 12)):
    t.rocher(x, y, .32)
bornes(t, [(1.9, -.2), (1.5, 4), (1.8, 8.4), (1.4, 13), (1.8, 17.4)], .85, 1.1)
t.rocher(13.3, 8.4, .75)
fort(t, 14.6, 4.2, .8)
for x, y in ((14.3, 5.75), (15.1, 6.3), (14.5, 7)):
    torche(t, x, y)
for x, y in ((5, 1.2), (11.8, 1), (13.6, 1.3), (7.6, 15.9), (10, 15.8), (12.8, 15.2), (14.6, 13.4), (14.8, 11.6)):
    t.arbre(x, y, .42)
for q in ([(3.4, 7.6), (2.4, 8.2)], [(3.6, 8.5), (2.4, 8.5)], [(2.9, 9.2), (2.4, 8.8)], [(13.1, 9.2), (12.8, 9.9), (12.6, 10.8)]):
    t.trait(q, 3.4, TERRE, '3 9', amp=0)
t.nom(14.4, 2.5, 'Le fort', 26)
t.nom(14, 9.65, 'Le groupe', 25)
t.nom(8.6, 4.6, 'Rivière à sec', 26)
t.texte(11.3, 1.9, 'mur de rocher', 24, italique=True)
t.nom(8.3, 8.4, 'Ravine', 26)
t.nom(8.2, 11.7, 'Crête', 26)
t.nom(4.2, 15.3, 'Pierres rouges', 26)
t.texte(4.2, 16.1, 'la frontière', 24, italique=True)
t.forme(poly((7.5, 7.2), (7.8, 6.4), (8.9, 6.2), (9.7, 6.7), (9.6, 7.3), (8.6, 7.5)), '#d8c8a2', 2.4)
t.ennemi(8.6, 6.85, 'L', mj=True); t.texte(8.6, 5.8, 'Larethil', 25, ROUGE, gras=True, mj=True)

# ---------- Les hautes herbes ----------
h = Carte('Les hautes herbes', 14, 14, graine=9, exterieur=True)
herbes(h, rect(.3, 2.6, 11.2, 9.2), .58, .42,
       [rect(4, 6.3, 4.6, 1.5), rect(3.4, 4.1, 5.6, 1.1), rect(2.6, 9.1, 7, 1), rect(.2, 6.3, 2.9, 1.9)])
bornes(h, [(12.3, -.2), (12.6, 4), (12.2, 8), (12.5, 14.3)], .85, 1.1, rect(11, 6.2, 3, 2.1))
for x in (1.6, 3.7, 5.8, 7.9, 10):
    torche(h, x, 1.7); torche(h, x, 12.1)
for x in (2.6, 9):
    h.fleche(x, 2.3, x, 3.3, ROUGE); h.fleche(x, 11.6, x, 10.6, ROUGE)
h.texte(6, .8, 'soldats avec des torches', 24, ROUGE, italique=True)
h.texte(6, 13.1, 'soldats avec des torches', 24, ROUGE, italique=True)
for x, y in ((5.4, 7.55), (6, 7.75), (6.7, 7.6), (7.3, 7.75)):
    h.forme(cercle(x, y, .17), ENCRE, 1)
h.nom(6.3, 6.85, 'Le groupe', 25)
h.fleche(2.4, 7.7, .9, 7.7); h.texte(1.65, 6.85, 'le goulet', 23, italique=True)
h.texte(12.4, 6.9, 'Pierres\nrouges', 24, gras=True)
h.ennemi(5, 5.2, 'L', mj=True); h.ennemi(7.5, 5.2, 'E', mj=True)
h.texte(4.5, 4.5, 'Larethil', 24, ROUGE, gras=True, mj=True); h.texte(7.8, 4.5, 'Elyndor', 24, ROUGE, gras=True, mj=True)

# ---------- Le goulet ----------
g = Carte('Le goulet', 15, 14, graine=5, exterieur=True)
nord = Polygon([(4.4, -1), (4.2, 2), (4.6, 4.3), (4.3, 5.9), (6, 6.2), (8, 6), (10, 6.3), (10.6, 5.6), (10.2, 3.4), (10.6, 1.4), (10.3, -1)])
sud = Polygon([(4.3, 7.5), (6, 7.4), (8, 7.2), (10, 7.5), (10.5, 8.2), (10.2, 10.6), (10.7, 12.6), (10.4, 15), (4.5, 15), (4.2, 12), (4.6, 9.6)])
for f in (nord, sud):
    g.forme(f, '#d3c194', 3.4)
    b, m = f.exterior, f.centroid
    for i in range(110):
        p = b.interpolate(i / 110, normalized=True)
        d, l = max(.1, math.dist((p.x, p.y), (m.x, m.y))), g.r.uniform(.25, .6)
        g.trait([(p.x, p.y), (p.x + (m.x - p.x) / d * l, p.y + (m.y - p.y) / d * l)], 1.3, TERRE, amp=0)
sentier(g, [(14.8, 7.1), (12.4, 6.9), (10, 6.9), (7, 6.7), (4, 6.8), (3.4, 6.8)], 4)
g.fleche(14.6, 7.9, 12.9, 7.9); g.texte(13.3, 8.6, 'on arrive ici', 23, italique=True)
bloc = poly((9.5, 5.2), (10.1, 4.7), (11.1, 4.9), (11.4, 5.7), (10.9, 6.4), (9.9, 6.45), (9.4, 5.9))
g.forme(affinity.translate(bloc, .14, .2), ENCRE, 0, opacite=.3); g.forme(bloc, '#f0e4c2', 3)
g.trait([(10, 5.3), (10.6, 5.6), (10.5, 6.1)], 1.4)
g.nom(12.8, 3.7, 'Bloc en\néquilibre', 24); g.trait([(12, 4.9), (11.3, 5.3)], 1.8, TERRE, amp=0)
anneau = cercle(12.6, 10.6, 1.15).difference(cercle(12.6, 10.6, .72)).difference(poly((12.6, 10.6), (15, 10), (15, 13), (12.9, 13)))
g.forme(anneau, '#cdbb92', 2.6); g.gravats(13.6, 11.2, .6)
g.nom(12.7, 12.5, 'Tour\nécroulée', 24)
g.nom(7.4, 3.2, 'Falaise', 26); g.nom(7.4, 10.6, 'Falaise', 26)
g.nom(7, 6.8, 'Goulet', 25)
g.texte(7.4, 8.2, 'vingt pas de long', 23, italique=True)
g.falaise(lisse([(3.5, 4.9), (2.4, 4.3), (.9, 4.7), (.4, 6.8), (.9, 9), (2.4, 9.4), (3.5, 8.8)]), -1, .4)
g.nom(2, 6.5, 'Creux\nabrité', 24)
g.fleche(2, 10.2, 1.6, 11.6); g.texte(2.05, 12.2, 'le village', 23, italique=True)
for x, y in ((1.2, 1.4), (2.8, 2.4), (12, 1.2), (13.8, 1.9)):
    g.arbre(x, y, .45)

PLANS = [
    dict(cle='collines', carte=v, titre='Du fort jusqu’au village', phrase='Le groupe part du fort, à droite, et marche toute la nuit vers la gauche. Le goulet est le seul passage dans la falaise.'),
    dict(cle='chemins', carte=t, titre='Les trois chemins', phrase='Les personnages sont à droite, derrière le gros rocher. Les trois chemins mènent aux pierres rouges de la frontière.'),
    dict(cle='herbes', carte=h, titre='Les hautes herbes', phrase='Le groupe arrive des pierres rouges et il est au milieu du champ. Les soldats s’approchent par les deux côtés.'),
    dict(cle='goulet', carte=g, titre='Le goulet', phrase='On arrive par la droite, on passe sous le bloc et on ressort dans le creux abrité.'),
]
