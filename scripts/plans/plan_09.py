"""Le port d'Anvil. Le nord est en haut et la mer à l'ouest. Du nord au sud, le long du quai : la passe et l'entrepôt,
le quartier, la halle aux filets, la porte du port, la plage. Tous les plans gardent cette orientation."""
from carte import *

ID = 'act-iii--storm-over-cyrodiil'
PIERRE, BOIS, SABLE, BLANC, BRUN = '#e4d7b6', '#d9c59a', '#f1e3b8', '#fbf6e8', '#6b5232'
TEINTES = ['#dcc79c', '#e2d0a8', '#d6bd8c', '#d8b083']


def pose(g, x, y, a=0, k=1.0):
    return affinity.translate(affinity.rotate(affinity.scale(g, k, k, origin=(0, 0)), a, origin=(0, 0)), x, y)


def bateau(c, x, y, a=0, k=1.0, voile=False):
    """Barque ou navire (voile=True) vu de dessus, l'avant à gauche si a=0."""
    coque = Polygon([(-1, 0), (-.72, -.22), (-.2, -.34), (.45, -.32), (.85, -.2), (.85, .2), (.45, .32), (-.2, .34), (-.72, .22)])
    c.forme(pose(coque, x, y, a, k), BOIS, 2)
    c.forme(pose(affinity.scale(coque, .78, .7, origin=(0, 0)), x, y, a, k), SOL, 1)
    if voile:
        for vx, vl in ((-.3, .62), (.3, .72)):
            c.forme(pose(Polygon([(vx, -vl), (vx - .2, -vl * .5), (vx - .26, 0), (vx - .2, vl * .5), (vx, vl)]), x, y, a, k), BLANC, 1.8)


def baliste(c, x, y, a, k=1.0):
    for l, q in (([(-.55, 0), (.6, 0)], 4), ([(.38, -.16), (.6, 0), (.38, .16)], 3), ([(-.08, -.55), (.16, -.3), (.24, 0), (.16, .3), (-.08, .55)], 4), ([(-.08, -.55), (-.4, 0), (-.08, .55)], 1.6)):
        c.trait(list(pose(LineString(l), x, y, a, k).coords), q, ROUGE, amp=0)


def digue(c, pts, l):
    axe = LineString(pts)
    c.forme(axe.buffer(l / 2, cap_style='round'), PIERRE, 2.8)
    n = int(axe.length / .5)
    for i in range(1, n):
        a, b = axe.interpolate(i / n, normalized=True), axe.interpolate(min(1, i / n + .004), normalized=True)
        t = math.atan2(b.y - a.y, b.x - a.x) + math.pi / 2
        d = l / 2 - .05
        c.trait([(a.x - d * math.cos(t), a.y - d * math.sin(t)), (a.x + d * math.cos(t), a.y + d * math.sin(t))], 1, '#a08f6a', amp=.02)


def quai(c, x0, y0, x1, y1):
    c.forme(rect(x0, y0, x1 - x0, y1 - y0), PIERRE, 0, dessous=True)
    c.trait([(x0, y0), (x0, y1)], 4, amp=.01)


def piece(c, x, y, w, h, py, pl):
    """Bâtiment sans son toit, avec une double porte sur le mur ouest, centrée en py."""
    c.forme(affinity.translate(rect(x, y, w, h), .12, .14), ENCRE, 0, opacite=.25)
    c.forme(rect(x, y, w, h), SOL, 7)
    c.forme(rect(x - .14, py - pl / 2, .28, pl), BRUN, 2)
    c.trait([(x - .14, py), (x + .14, py)], 2, SOL, amp=0)


# ---------- Le port entier, vu du ciel ----------
W, H = 17, 21.5
o = Carte('Le port d’Anvil', W, H, graine=23, exterieur=True)
DIG = [(7.3, 18.4), (5.2, 17.6), (4.0, 16), (3.7, 14), (3.7, 5)]
terre = poly((3.4, -2), (3.9, .8), (5.4, 1.7), (7.6, 2.1), (7.6, 17.2), (7.2, 18.3), (6.2, 19.6), (5.6, 24), (30, 24), (30, -2))
o.eau(box(-4, -4, 24, 26).difference(terre))
o.forme(poly((7.6, 17.2), (7.2, 18.3), (6.2, 19.6), (5.6, 24), (30, 24), (30, 17.2)), SABLE, 0, dessous=True)
digue(o, DIG, .9)
for x, y in ((4.3, 1.5), (5.3, 2.0), (3.7, .6)): o.rocher(x, y, .38)
quai(o, 7.6, 2.1, 9, 17)
o.route([(9, 9.2), (17.5, 9.2)], 1.1)
o.rempart([(13.6, -1), (13.6, 8.3)], .7); o.rempart([(13.6, 10.1), (13.6, 23)], .7)
o.rempart([(9.6, 17), (13, 17)], .5)
for x, y, q in ((13.6, 8.2, .55), (13.6, 10.2, .55), (9.4, 17, .42), (7.75, 17, .42)): o.forme(cercle(x, y, q), '#cdbb92', 2.6)
o.forme(rect(8.15, 16.88, .85, .24), BRUN, 2)
o.batiment(rect(9.5, 2.5, 2.6, 1.9), '#cdbb92')
o.batiment(rect(9.5, 12.7, 3.3, 2.3), '#c9a06a')
for i, (x, y, w, h) in enumerate(((9.6, .3, 1.7, 1.1), (11.7, .4, 1.3, 1.1), (9.6, 6.4, 1.5, .9), (11.5, 6.5, 1.5, .9), (9.6, 7.6, 1.5, .8), (11.5, 7.6, 1.5, .8), (9.8, 15.8, 1.4, .9), (11.5, 15.8, 1.5, .9),
                                 (14.7, .8, 1.6, 1.2), (14.5, 3, 1.3, 1.4), (14.8, 11, 1.5, 1.1), (14.6, 13, 1.3, 1.3), (14.7, 15.4, 1.6, 1.1))):
    o.batiment(rect(x, y, w, h), TEINTES[i % 4])
o.batiment(rect(11.2, 10.1, 1.5, 1.1), '#e8c9a0')
o.batiment(rect(14.7, 6.6, 1.6, 1.3), BLANC)
for y in (6.4, 8.2, 13.6): bateau(o, 6.5, y, 0, .8)
o.foret(poly((14.6, 18), (17, 17.8), (17, 21.5), (14.6, 21.5)), .7)
o.texte(1.3, 7, 'La mer', 34, italique=True, angle=-90)
o.nom(1.9, 12.2, 'Digue', 25); o.nom(5.7, 10.9, 'Bassin', 25); o.nom(4.6, 3.3, 'Passe', 25)
o.nom(8.3, 5.4, 'Quai', 25); o.nom(10.9, 5.05, 'Entrepôt 7', 25); o.nom(11.2, 13.9, 'Halle\naux filets', 25)
o.texte(11.3, 9.2, 'quartier du port', 25, italique=True); o.nom(11.4, 11.85, 'Auberge', 24)
o.nom(10.4, 17.95, 'Porte du port', 25); o.nom(9.6, 20, 'Plage', 27)
o.nom(15.4, 9.2, 'Ville', 27); o.nom(15.4, 5.9, 'Chapelle', 24); o.texte(13.65, 13.9, 'remparts', 24, italique=True, angle=-90)

# ---------- La porte du port ----------
p = Carte('La porte du port', 13, 14.5, graine=5, exterieur=True)
p.eau(poly((-3, -3), (2.2, -3), (2.2, 7), (1.6, 8.8), (2.2, 10.8), (1.3, 14), (1.5, 20), (-3, 20)))
p.forme(poly((2.2, 7), (1.6, 8.8), (2.2, 10.8), (1.3, 14), (1.5, 20), (20, 20), (20, 7)), SABLE, 0, dessous=True)
quai(p, 2.2, -2, 6.9, 7)
p.forme(rect(6.9, -2, 14, 9), '#efe2bd', 0, dessous=True)
p.rempart([(2.5, 7), (3.3, 7)], .6); p.rempart([(6.9, 7), (14, 7)], .6)
for x in (3.5, 6.7): p.forme(cercle(x, 7, .48), '#cdbb92', 2.8)
p.forme(rect(3.98, 6.88, 1.05, .24), BRUN, 2)
p.forme(affinity.rotate(rect(6.0, 5.75, .22, 1.05), 8), BRUN, 2)
p.forme(affinity.rotate(rect(5.2, 6.35, .85, 1.35), 12), BOIS, 2.4)
for y in (6.7, 7.05, 7.4): p.trait([(5.25, y), (6, y)], 1.2, amp=0)
for i in range(9):
    a = math.pi * (1.03 + .94 * i / 8)
    p.forme(affinity.scale(cercle(5.1 + 1.95 * math.cos(a), 6.2 + 1.5 * math.sin(a), .3), 1, .7), '#e3d3ab', 2)
p.batiment(rect(7.5, .2, 5, 2.2), '#c9a06a')
p.batiment(rect(7.6, 4.6, 2.3, 2.05), TEINTES[0]); p.batiment(rect(10.3, 4.6, 2.3, 2.05), TEINTES[1])
p.forme(affinity.scale(cercle(9.6, 10.9, .7), 1.6, .55), BOIS, 2.2); p.trait([(8.5, 10.9), (10.7, 10.9)], 1.6, amp=0)
p.nom(10, 1.3, 'Halle aux filets', 22); p.nom(3.3, 1.2, 'Quai', 22)
p.nom(4.8, 3.05, 'L’escouade', 23); p.texte(4.75, 3.85, 'derrière ses sacs', 20, italique=True)
p.texte(10.1, 3.4, 'rue du sud', 21, italique=True); p.nom(10.1, 5.6, 'Toits', 22)
p.nom(7.85, 8.1, 'Charrette de sel', 21); p.trait([(5.95, 7.8), (5.8, 7.45)], 1.6, amp=0)
p.nom(9.7, 11.85, 'Barque retournée', 21); p.nom(3.2, 13.5, 'Plage', 24); p.texte(1, 3.8, 'Bassin', 22, italique=True, angle=-90)
p.forme(rect(4.55, 9.5, .3, 2.1), BRUN, 2, ROUGE, mj=True); p.fleche(4.7, 9.3, 4.7, 8.2, ROUGE, mj=True); p.texte(3.3, 10.9, 'bélier', 21, ROUGE, gras=True, mj=True)
p.ennemi(9.6, 10.1, 'M'); p.texte(8.5, 10.1, 'mage', 21, ROUGE, gras=True, mj=True)
for x in (11.2, 12):
    for d in (0, .35): p.trait([(x + d, 8.6), (x + d, 7)], 2.4, ROUGE, mj=True, amp=0)
    for k in range(5): p.trait([(x, 7.2 + .3 * k), (x + .35, 7.2 + .3 * k)], 2, ROUGE, mj=True, amp=0)
p.texte(11.7, 9.05, 'échelles', 21, ROUGE, gras=True, mj=True)
p.nom(6.7, 12.9, 'Berthe', 21, mj=True); p.forme(affinity.scale(cercle(6.7, 12.35, .2), 1.8, .8), '#d8b083', 1.8, mj=True)

# ---------- La digue ----------
d = Carte('La digue', 13, 15.5, graine=9, exterieur=True)
DD = [(9.4, 13.9), (6.6, 13.5), (5.3, 12.2), (4.9, 10.6), (4.9, -2)]
td = poly((11, -3), (11, 11.6), (9.8, 12.5), (8.8, 13.6), (8.2, 20), (20, 20), (20, -3))
d.eau(box(-4, -4, 20, 22).difference(td))
d.forme(poly((11, 11.6), (9.8, 12.5), (8.8, 13.6), (8.2, 20), (20, 20), (20, 11.6)), SABLE, 0, dessous=True)
quai(d, 11, -2, 14, 11.6)
digue(d, DD, 1.5)
for _ in range(85):
    x, y = 3.3 + d.r.uniform(-.55, .55), d.r.uniform(.6, 12)
    d.trait([(x, y), (x + .14, y - .26), (x + .05, y - .5)], 2, '#5f7043', amp=.02)
for y in (1.7, 5.6, 9.5):
    baliste(d, 4.9, y, math.degrees(math.atan2(11.6 - y, 6.9)), 1.05)
    for dx, dy in ((-.45, .8), (.4, -.75)): d.ennemi(4.9 + dx, y + dy, 'S', mj=False)
for x, y in ((4.6, 7.3), (5.15, 7.3), (4.6, 7.8), (5.15, 7.8)): d.tonneau(x, y)
bateau(d, 9.2, 3.7, 0, 1.15); d.fleche(7.9, 3.7, 6, 3.7)
d.trait([(8.4, 14.95), (5.2, 14.7), (3.9, 13.6), (3.3, 12.4)], 2.6); d.fleche(3.3, 12.4, 3.3, 10.9)
d.nom(6.9, 1.7, 'Baliste', 22); d.nom(6.9, 5.6, 'Baliste', 22); d.nom(6.9, 9.5, 'Baliste', 22)
d.nom(7.75, 7.55, 'Réserve d’huile', 21)
d.nom(9.2, 2.85, 'Barque', 21); d.nom(1.5, 7, 'Banc\nd’algues', 22); d.texte(1.4, 2.2, 'le large', 22, italique=True)
d.texte(9.2, .7, 'Bassin', 22, italique=True); d.nom(12.05, 5.6, 'Quai', 22); d.nom(12.05, 9.9, 'Porte\ndu port', 20)
d.rempart([(12.8, 11.6), (15, 11.6)], .5); d.forme(rect(11.5, 11.48, 1, .24), BRUN, 2)
for x in (11.25, 12.65): d.forme(cercle(x, 11.6, .36), '#cdbb92', 2.6)
d.nom(11.3, 14.5, 'Plage', 23); d.texte(5.6, 15.1, 'à pied', 21, italique=True)

# ---------- Le quai pendant l'incendie ----------
q = Carte('Le quai', 13, 18.5, graine=13, exterieur=True)
tq = poly((1.8, -3), (2.2, .4), (3.6, 1.1), (4.6, 1.3), (4.6, 20), (20, 20), (20, -3))
q.eau(box(-4, -4, 20, 23).difference(tq))
quai(q, 4.6, 1.3, 7.2, 20)
q.forme(rect(7.2, -2, 10, 22), '#efe2bd', 0, dessous=True)
for x, y in ((2.3, .9), (3.3, 1.4)): q.rocher(x, y, .35)
piece(q, 7.4, 1.5, 4.9, 3.9, 3.4, 1.4)
for x, y in ((8, 4.6), (8.7, 4.6), (10.9, 2), (11.5, 2), (11.5, 2.7), (11.5, 4.6), (10.8, 4.6)): q.caisse(x, y)
for i, (x, y, w, h) in enumerate(((7.6, 6.4, 2.1, 1.3), (10.2, 6.4, 2.2, 1.3), (7.6, 8.5, 2.1, 1.3), (10.2, 8.5, 2.2, 1.3))): q.batiment(rect(x, y, w, h), TEINTES[i])
piece(q, 7.4, 10.9, 5, 5.1, 13.4, 1.5)
q.forme(affinity.rotate(rect(7.95, 11.9, .34, 3), 10), BRUN, 2, mj=True)
for x, y, r in ((8.3, 11.5, .4), (9.8, 11.5, .5), (11.7, 11.6, .55), (11.8, 15.2, .5), (10.1, 15.3, .4)): q.feu(x, y, r)
q.rempart([(7.5, 17.4), (14, 17.4)], .55)
for x in (4.8, 7.2): q.forme(cercle(x, 17.4, .42), '#cdbb92', 2.6)
q.forme(affinity.rotate(rect(5.6, 17.0, .8, .8), 12), BOIS, 2)
bateau(q, 3.2, 4.4, 90, 1.25)
q.fleche(2.2, 4.4, 1.1, 2.4, ROUGE)
q.caisse(5.5, 3.1, .6)
for x, y in ((5.2, 2.8), (6.4, 2.8), (5.2, 4), (6.4, 4)): q.ennemi(x, y, 'S', mj=False)
q.ennemi(4.98, 4.9, 'C', mj=False)
q.nom(9.85, 3.3, 'Entrepôt 7', 22); q.nom(6.0, 5.5, 'Voleurs', 21); q.nom(2.6, 6.1, 'Chaloupe', 21); q.texte(1.3, 1.7, 'passe', 21, italique=True)
q.nom(10.25, 12.75, 'Halle aux filets', 21); q.nom(10.35, 13.9, 'Quarante\nhabitants', 20)
q.fleche(5.9, 8.4, 5.9, 6.4); q.fleche(5.9, 10, 5.9, 12.4); q.nom(5.9, 9.2, '200 pas', 22)
q.texte(6.1, 13.4, 'porte', 20, italique=True); q.nom(5.95, 15.8, 'Porte\ndu port', 20)
q.texte(2.2, 11, 'Bassin', 24, italique=True); q.texte(8.55, 15.4, 'poutre', 20, italique=True, mj=True)

PLANS = [
    dict(cle='port', carte=o, titre='Le port d’Anvil', phrase='La mer est à gauche. L’ennemi arrive par la plage, en bas, et l’entrepôt est tout en haut du quai.'),
    dict(cle='porte', carte=p, titre='La porte du port', phrase='L’escouade tient le quai et l’ennemi attaque depuis la plage. En rouge, ce qui arrive pendant les trois vagues.'),
    dict(cle='digue', carte=d, titre='La digue', phrase='On arrive en barque par le bassin, ou à pied par les algues. Les pastilles rouges sont les soldats qui servent les balistes.'),
    dict(cle='quai', carte=q, titre='Le quai pendant l’incendie', phrase='La halle brûle au sud pendant que les voleurs portent la caisse à leur chaloupe, au nord. Leur chef est la pastille C.'),
]
