"""Puits-Maigre. Le nord est en haut. La rue descend du haut du plan (l'entrée, à l'est) jusqu'à la place, en bas.
L'auberge est au nord de la place, puis viennent sa cour, l'enclos des bêtes et les buissons."""
from carte import *

ID = 'act-i--the-refuge'
TERRE = '#6d5a3f'
MURS = ('#e6c777', '#e9cf8a', '#dfbd6c')


def lisse(pts, n=3):
    for _ in range(n):
        out = [pts[0]]
        for a, b in zip(pts, pts[1:]):
            out += [(.75 * a[0] + .25 * b[0], .75 * a[1] + .25 * b[1]), (.25 * a[0] + .75 * b[0], .25 * a[1] + .75 * b[1])]
        pts = out + [pts[-1]]
    return pts


def toit(c, g, fond=None):
    """Maison rougegarde : murs jaunes, toit plat bordé d'un muret."""
    c.masque.append(g)
    c.forme(affinity.translate(g, .1, .13), ENCRE, 0, opacite=.28)
    c.forme(g, fond or c.r.choice(MURS), 2.4)
    c.forme(g.buffer(-.13, join_style='mitre'), 'none', 1.1)


def maison(c, x, y, w, h, a=0):
    toit(c, affinity.rotate(rect(x - w / 2, y - h / 2, w, h), a, origin=(x, y)))
    c.forme(affinity.rotate(rect(x - w / 2 + .3, y - h / 2 + .3, .28, .28), a, origin=(x, y)), '#c9a552', 1.2)


def chariot(c, x, y, a=0, s=1.0):
    f = lambda g: affinity.scale(affinity.rotate(g, a, origin=(x, y)), s, s, origin=(x, y))
    for dx in (-.3, .3):
        for dy in (-.3, .3):
            c.forme(f(rect(x + dx - .12, y + dy - .05, .24, .1)), ENCRE, 1)
    c.forme(f(rect(x - .5, y - .27, 1, .54)), '#efe6cd', 1.7)
    for k in (-.25, 0, .25):
        c.forme(f(LineString([(x + k, y - .27), (x + k, y + .27)])).buffer(.001), 'none', 1)
    c.forme(f(LineString([(x + .5, y), (x + .85, y)])).buffer(.001), 'none', 1.8)


def bete(c, x, y, a=0, k='#b8a07a', s=1.0):
    f = lambda g: affinity.scale(affinity.rotate(g, a, origin=(x, y)), s, s, origin=(x, y))
    c.forme(f(affinity.scale(cercle(x, y, .28), 1, .5)), k, 1.4)
    c.forme(f(cercle(x + .36, y, .11)), k, 1.3)


def palmier(c, x, y, r=.5):
    d = c.r.uniform(0, 1)
    for i in range(8):
        a = d + 2 * math.pi * i / 8
        nx, ny = -math.sin(a) * r * .22, math.cos(a) * r * .22
        mx, my = x + r * .5 * math.cos(a), y + r * .5 * math.sin(a)
        c.forme(Polygon(lisse([(x, y), (mx + nx, my + ny), (x + r * math.cos(a), y + r * math.sin(a)), (mx - nx, my - ny), (x, y)], 2)), '#b5bd86', 1.1)
    c.forme(cercle(x, y, .07), TERRE, 1)


def buisson(c, x, y, r=.34):
    c.forme(unary_union([cercle(x + r * .6 * math.cos(a), y + r * .4 * math.sin(a), r * .5) for a in (0, 1.2, 2.4, 3.6, 4.8)]), '#aeb77f', 1.3)


def cloture(c, pts):
    c.trait(pts, 1.8, TERRE, amp=.01)
    l = LineString(pts)
    n = int(l.length / .6)
    for i in range(n + 1):
        q = l.interpolate(i / n, normalized=True)
        c.forme(cercle(q.x, q.y, .08), ENCRE, 1)


def panneau(c, x, y):
    c.forme(rect(x - .5, y - .12, 1, .24), '#6b5232', 1.8)
    c.forme(rect(x - .15, y + .02, .3, .32), '#fffaf0', 1.3)


def bas(c, T, k):
    """L'auberge et ce qui l'entoure, dans les coordonnées du village ; T et k les agrandissent pour le plan de la place."""
    R = lambda x, y, w, h: box(*T(x, y), *T(x + w, y + h))
    pl = Polygon(lisse([T(*p) for p in ((3.4, 16.9), (6, 16.5), (9.6, 16.3), (11.2, 17.6), (10.4, 20), (7, 20.6), (3.8, 20), (3.4, 16.9))], 3))
    cote = R(8.55, 11.3, 1.1, 6)
    sol = unary_union([pl, cote, R(2.6, 11.3, 6.2, 2.5)])
    c.masque.append(sol)
    c._add(f'<path d="{c._path(sol)}" fill="#eadbb4"/>', False, True)
    enclos = R(2.6, 8.3, 6.2, 2.7)
    c.masque.append(enclos)
    a, b, d, e = T(2.6, 8.3), T(8.8, 8.3), T(8.8, 11), T(2.6, 11)
    cloture(c, [T(6.4, 11), d, b, a, e, T(5, 11)])
    toit(c, R(2.6, 13.8, 5.8, 2.6), '#e9cf8a')
    c.forme(R(5.2, 16.28, .9, .24), SOL, 1.8)
    c.puits(*T(7.4, 18.5), .6 * k)
    return a, b


# ---------- Le village ----------
v = Carte('Puits-Maigre', 16, 21.5, graine=41, exterieur=True)
rue = lisse([(15, -.5), (14.6, 2), (14, 4.6), (12.6, 7), (11.6, 9.5), (11.4, 12), (10.6, 14.6), (9.4, 17)])
v.route(rue, 1.3)
v.route(lisse([(4.4, 18.6), (2.4, 19), (.8, 19.8), (-.5, 20)]), 1.2)
bas(v, lambda x, y: (x, y), 1)
sentier = lisse([(14.5, 1.2), (11, .75), (6, 1.4), (2.4, 3), (1.3, 6), (1.3, 10.4), (2.5, 12.2)])
v.trait(sentier, 2.6, TERRE, '3 9', amp=.02); v.masque.append(LineString(sentier).buffer(.25))
v.texte(5.2, 2.9, 'sentier du nord', 24, italique=True)
# le rocher et le sanctuaire
roc = Polygon(lisse([(9, 4.2), (9.3, 2.5), (11, 1.9), (12.9, 2.2), (13.3, 3.7), (12.6, 5.4), (10.8, 5.9), (9.4, 5.4), (9, 4.2)], 2))
v.masque.append(roc)
v.forme(affinity.translate(roc, .14, .18), ENCRE, 0, opacite=.25); v.forme(roc, '#cfbc8d', 3)
for q in (.35, .7): v.trait(list(roc.buffer(-q).exterior.coords)[:26], 1.2, TERRE, amp=.04)
v.forme(rect(12.45, 3.55, .95, .7), SOL, 2.4)
v.nom(11, 4.35, 'Sanctuaire', 25)
# Keld
v.forme(rect(14.75, 5.2, .35, 1.1), '#d9c59a', 1.8); v.forme(cercle(14.9, 4.5, .28), '#d9b878', 2); v.forme(cercle(14.9, 4.5, .09), ENCRE, 1)
v.nom(14.8, 7, 'Keld', 24); v.texte(14.95, 3.7, 'cloche', 23, italique=True)
# la forge
toit(v, rect(12.9, 10.2, 2.4, 1.9), '#d8c193'); v.forme(rect(12.3, 10.4, .6, 1.4), SOL, 1.6); v.feu(12.6, 11, .22)
v.nom(14.1, 11.15, 'Forge', 25)
tas = Polygon(lisse([(12.9, 13), (13.4, 12.4), (14.5, 12.4), (14.9, 13), (14.2, 13.4), (13.3, 13.4), (12.9, 13)], 2)); v.masque.append(tas)
v.forme(tas, '#5b4c3a', 2); v.texte(14, 13.95, 'charbon', 23, italique=True)
for x, y, w, h, a in ((11.6, 6.9, 0, 0, 0), (10.1, 7.3, 1.6, 1.3, -20), (14.4, 8.8, 1.6, 1.3, -20), (10.1, 9.7, 1.4, 1.5, -8), (6.3, 6, 1.8, 1.4, 6), (3.7, 5.6, 1.6, 1.5, -6),
                      (13.2, 15.3, 1.9, 1.5, -10), (12.7, 17.4, 1.7, 1.5, 8), (14.6, 18.6, 1.6, 1.5, -6), (12.2, 20.2, 1.8, 1.3, 4), (1.4, 14.6, 1.3, 1.6, 4), (1.5, 17, 1.5, 1.4, -6)):
    if w: maison(v, x, y, w, h, a)
# l'auberge et ses abords
v.nom(5.5, 15.1, 'Auberge', 27)
for x, y, a in ((3.4, 11.9, 85), (4.6, 13.1, 5), (7.6, 12.9, -8)): chariot(v, x, y, a)
v.nom(5.9, 12.1, 'Cour', 25)
for x, y, a in ((3.4, 9, 20), (7.9, 8.9, 160), (4.1, 10.3, -20), (7.6, 10.2, 200)): bete(v, x, y, a, v.r.choice(('#b8a07a', '#8f7a55')))
v.nom(5.7, 9.6, 'Enclos', 25)
for x, y in ((3.2, 7.6), (4.05, 7.35), (7.65, 7.4), (8.4, 7.75)): buisson(v, x, y, .4)
v.texte(5.85, 7.55, 'buissons', 23, italique=True)
v.nom(7.4, 19.65, 'Puits', 25); panneau(v, 4.75, 17.7); v.texte(5.1, 18.6, 'panneau', 23, italique=True)
v.fleche(1.9, 19.15, .5, 19.75); v.texte(2.35, 20.8, 'route de l’ouest', 23, italique=True)
v.fleche(14.85, .3, 14.75, 1.3)
for x, y in ((8, 3.2), (.7, 1), (3.6, .8), (7.4, 4.4), (15.3, 15.6), (.7, 8), (9.9, 21), (15.4, 20.7), (.6, 12.6), (8.3, .4)): palmier(v, x, y)

# ---------- L'auberge ----------
a = Carte('Le Seau percé', 14, 13, graine=4)
a.salle(unary_union([rect(1, 5.1, 12, 6), rect(8.2, 1.6, 4.8, 4)]))
a.salle(rect(1, 1.6, 6.7, 3)); a.porte(3.9, 4.85, 'h', 1.2)
a.porte(10.6, 1.35, 'h', 1.2); a.fleche(10.6, 1.1, 10.6, .3); a.texte(12.2, .6, 'la cour', 22, italique=True)
a.porte(7, 11.35, 'h', 1.4, 'double'); a.fleche(7, 12.6, 7, 11.8); a.texte(8.5, 12.4, 'la place', 22, italique=True)
a.nom(5.3, 2.2, 'Salle du fond', 23)
a.table(4.9, 3.1, 1.8, .9)
a.forme(rect(1.3, 2.7, 1.9, 1.5), '#d8a98f', 1.8); a.forme(rect(1.42, 2.82, 1.66, 1.26), 'none', 1); a.texte(2.25, 2.25, 'tapis', 21, italique=True)
a.forme(rect(1.8, 3, .9, .9), '#6b5232', 2.4, ROUGE, mj=True); a.texte(3.95, 3.95, 'trappe', 21, ROUGE, italique=True, mj=True)
# comptoir, dans l'aile de droite
a.forme(rect(9, 3.6, .7, 4.2), '#c9a552', 2.2); a.texte(11.6, 2.5, 'comptoir', 21, italique=True); a.trait([(10.4, 2.75), (9.6, 3.7)], 1.5)
a.nom(11.4, 5.2, 'Mara-Lys', 22)
for x in (11.2, 12): a.tonneau(x, 7.2)
a.nom(7.3, 6, 'Ra’zzir', 22); a.texte(7.35, 7.2, 'muletier', 21, italique=True)
for y in (6, 7.2): a.forme(cercle(8.65, y, .17), SOL, 1.4)


def tabouret(x, y):
    a.forme(cercle(x, y, .55), '#d9c59a', 1.8)
    for k in range(4):
        t = k * math.pi / 2 + .6
        a.forme(cercle(x + .78 * math.cos(t), y + .78 * math.sin(t), .15), SOL, 1.2)


for p in ((2.2, 6.4), (5, 8.2), (2.2, 9.9), (9.9, 9.9), (4.9, 9.95)): tabouret(*p)
a.nom(4.05, 5.75, 'Riven', 22)
a.forme(rect(1.15, 7.7, .6, 1.4), '#d9c59a', 1.8); a.nom(2.75, 8.4, 'S’rifa', 22)
a.forme(rect(9.2, 11, 1.5, .22), '#c6dbe0', 1.8); a.texte(11.7, 10.6, 'fenêtre', 21, italique=True)
a.nom(7.6, 8.95, 'Grande salle', 24)

# ---------- Le sanctuaire ----------
s = Carte('Le sanctuaire', 11, 9.4, graine=6)
s.salle(Polygon(lisse([(1.6, 1.6), (4.5, 1), (8, 1.1), (9.6, 2.6), (9.5, 5.6), (8.6, 7), (5.5, 7.3), (2.2, 7), (1.2, 5), (1.6, 1.6)], 2)))
s.salle(rect(8.8, 4.1, 1.5, 1.3)); s.fleche(10.75, 4.75, 9.75, 4.75); s.texte(10.3, 3.6, 'la rue', 18, italique=True)
s.forme(rect(4.1, 1.7, 2.6, .9), '#d9c59a', 2.4); s.nom(5.4, 2.15, 'Autel', 20)
s.forme(rect(4.6, 2.75, 1.6, .9), '#cdbb92', 2.4, ROUGE, mj=True); s.texte(5.4, 3.2, 'dalle', 18, ROUGE, italique=True, mj=True)
for x, y in ((2, 2.7), (2, 5.1), (4.7, 5.2), (7, 5.2)): s.lit(x, y, .85, 1.6)
s.texte(3.45, 4.75, 'paillasses', 18, italique=True)
s.nom(7.4, 3.7, 'Anara', 20)
for x, y in ((2.42, 6.25), (5.12, 6.35)): s.forme(cercle(x, y, .17), '#d8a98f', 1.4)
s.texte(3.78, 6.3, 'malades', 18, italique=True)

# ---------- La place, à l'arrivée des faux marchands ----------
K = 1.32
T = lambda x, y: ((x - 1.6) * K, (y - 6.4) * K)
p = Carte('La place', 14.5, 19, graine=9, exterieur=True)
p.route([T(12.6, 6), T(11.7, 9.5), T(11.4, 12), T(10.6, 14.6), T(9.4, 17)], 1.7)
p.route([T(4.4, 18.6), T(2.4, 19), T(1, 19.7)], 1.6)
bas(p, T, K)
for x, y, w, h, an in ((13.5, 12.3, 1.7, 2, -10), (13.5, 15.4, 1.8, 2, 6), (11.9, 18, 2, 1.7, 4), (.65, 11, 1.1, 2.1, 3), (.65, 13.9, 1.1, 1.9, -4), (11.1, 3.6, 1.6, 1.9, -8)):
    maison(p, x, y, w, h, an)
p.nom(*T(5.5, 14.75), 'Auberge', 25)
for x, y, an in ((3.4, 11.95, 85), (4.8, 13.1, 5), (7.7, 12.9, -8)): chariot(p, *T(x, y), an, 1.25)
p.nom(*T(6, 12.1), 'Cour', 24)
for x, y, an in ((3.4, 9, 20), (7.9, 8.9, 160), (4.1, 10.3, -20), (7.6, 10.2, 200)): bete(p, *T(x, y), an, '#b8a07a', 1.25)
p.nom(*T(5.7, 9.6), 'Enclos', 24)
for x, y in ((3.4, 7.6), (4.3, 7.4), (7.4, 7.4), (8.2, 7.7)): buisson(p, *T(x, y), .55)
p.texte(*T(5.85, 7.55), 'buissons', 22, italique=True)
p.trait([T(3.2, 14.4), T(3.1, 11), T(3.3, 8.2)], 3.4, ROUGE, '8 8', mj=True); p.fleche(*T(3.3, 8.3), *T(3.35, 7.95), ROUGE, mj=True)
p.nom(*T(7.4, 19.5), 'Puits', 24)
panneau(p, *T(4.3, 17.9)); p.texte(*T(4.5, 18.65), 'panneau', 22, italique=True)
for i, x in enumerate((6.7, 7.4, 8.1)): bete(p, *T(x, 16.85), 90, ('#b8a07a', '#8f7a55', '#d8c8a2')[i], 1.35)
p.texte(*T(9.4, 16.9), 'chevaux', 22, italique=True)
p.ennemi(*T(5.65, 16.75), 'E', mj=False); p.texte(*T(4.35, 16.8), 'Elyndor', 22, ROUGE, gras=True)
p.ennemi(*T(4.95, 17.55), 'É', mj=False); p.ennemi(*T(9, 18.4), 'É', mj=False)
p.texte(*T(9.4, 19.1), 'éclaireur', 22, ROUGE, italique=True); p.texte(5.85, 14.78, 'éclaireur', 22, ROUGE, italique=True)
p.texte(*T(4.95, 8.8), 'passage', 22, ROUGE, italique=True, mj=True)
p.texte(2.3, 18.4, 'route de l’ouest', 22, italique=True)
p.fleche(*T(12.2, 7.9), *T(11.8, 9.3)); p.nom(11.5, 5.6, 'La rue', 23)

PLANS = [
    dict(cle='village', carte=v, titre='Le village de Puits-Maigre', phrase='On arrive en haut à droite, et la rue descend jusqu’à la place. Le sentier du nord fait le tour et rejoint la cour de l’auberge.'),
    dict(cle='auberge', carte=a, titre='L’auberge du Seau percé', phrase='On entre par la place, en bas. La cour des chariots est de l’autre côté.'),
    dict(cle='sanctuaire', carte=s, titre='Le sanctuaire de Mara', phrase='C’est une seule pièce creusée dans le rocher. On y entre par la rue.'),
    dict(cle='place', carte=p, titre='La place à l’arrivée des faux marchands', phrase='Elyndor entre dans l’auberge pendant que les deux éclaireurs surveillent la place. L’enclos et les buissons sont derrière l’auberge, hors de leur vue.'),
]
