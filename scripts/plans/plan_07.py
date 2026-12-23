"""La sortie de l'Airain creux et le relais du col. Le nord est en haut. Le puits est à l'est, le sentier part vers
l'ouest, la falaise est au nord et la vallée au sud. Tous les plans gardent cette orientation."""
from carte import *

ID = 'act-ii--courtesy-of-steel'
ROCHE, PIERRE, HERBE, CAILLOUX = '#cdbb92', '#efe2bd', '#e6e0b6', '#e3d3a8'


def mule(c, x, y, mj=False):
    c.forme(affinity.scale(cercle(x, y, .34), 1.4, .7), '#a98f63', 1.8, mj=mj)
    c.forme(cercle(x + .55, y - .12, .17), '#a98f63', 1.6, mj=mj)


def pente(c, g, vides, n):
    c.forme(g, CAILLOUX, 0, dessous=True)
    x0, y0, x1, y1 = g.bounds
    for _ in range(n):
        x, y = c.r.uniform(x0, x1), c.r.uniform(y0, y1)
        if g.buffer(-.25).contains(Point(x, y)) and not any(v.contains(Point(x, y)) for v in vides):
            c.rocher(x, y, c.r.uniform(.12, .27))


# ---------- Dehors, vue d'ensemble ----------
d = Carte('La sortie de la ruine', 17, 17, graine=17, exterieur=True)
d.forme(rect(0, 0, 17, 17), HERBE, 0, dessous=True)
nord = [(0, 5), (2.6, 5.4), (3.6, 7.2), (10.6, 7), (11, 4), (13.4, 4.3), (17, 3.9)]
d.forme(poly((0, 0), *nord, (17, 0)), ROCHE, 0, dessous=True)
d.forme(poly((10.6, 7), (11, 4), (13.4, 4.3), (17, 3.9), (17, 11.4), (14, 11.7), (10.7, 11.2)), PIERRE, 0, dessous=True)
d.forme(poly((3.4, 8.9), (5.4, 8.8), (4.9, 11.2), (3.2, 10.8)), ROCHE, 0, dessous=True)
d.forme(poly((8.6, 8.8), (10.6, 8.7), (10.7, 11.2), (9.1, 11.4)), ROCHE, 0, dessous=True)
eb = poly((5.4, 8.6), (8.6, 8.6), (9.1, 11.4), (9.5, 13), (9, 14.1), (7, 14.5), (5, 14.2), (4.4, 13), (4.9, 11.2))
pente(d, eb, [rect(5.3, 10.5, 3.4, 1.2), rect(6.6, 11.6, .9, 3)], 110)
d.route([(0, 8.3), (2.6, 8.1), (5, 8), (9, 7.9), (11.2, 7.8), (12.8, 7.8)], 1.3)
d.falaise(nord, -1, .45)
d.falaise([(3.2, 10.8), (3.4, 8.9), (5.4, 8.8), (4.9, 11.2), (3.2, 10.8)], 1, .3)
d.falaise([(10.7, 11.2), (9.1, 11.4), (8.6, 8.8), (10.6, 8.7)], 1, .3)
d.falaise([(10.7, 11.2), (14, 11.7), (17, 11.4)], 1, .6)
d.trait([(10.6, 8.7), (10.7, 11.2)], 2.6)
d.forme(poly((4, 4.9), (9.7, 4.7), (10, 5.4), (9.6, 6.3), (4.2, 6.4)), SOL, 2.8)
for x, y in ((6.6, 6.55), (7.1, 6.75), (6.7, 7.05), (7.3, 7.2)): d.rocher(x, y, .24)
d.puits(13.8, 7.8, .95); d.forme(cercle(13.8, 7.8, .6), ENCRE, 1)
for x, y in ((1.1, 6.6), (2.3, 6.9)): mule(d, x, y, True)
d.foret(poly((0, 12), (3.4, 12.2), (3.6, 15), (0, 15)), .8); d.foret(poly((10.9, 13), (17, 12.9), (17, 17), (10.9, 17)), .8)
d.foret(rect(0, 15, 4.6, 2), .8)
d.nom(14, 2.2, 'La falaise', 26); d.nom(13.9, 9.5, 'Le puits', 26); d.nom(13.9, 5.5, 'Le plateau', 26)
d.nom(7.6, 8.05, 'Le goulet', 26); d.nom(6.95, 11.1, 'L’éboulis', 26)
d.nom(7.75, 5.15, 'La corniche', 25)
d.fleche(1.5, 8.25, .3, 8.3); d.texte(1.8, 9.5, 'vers le\nrelais', 24, italique=True)
d.fleche(7, 12.4, 7, 14.8); d.nom(7.2, 15.6, 'La vallée', 26)
d.texte(1.7, 5.95, 'mules', 25, ROUGE, italique=True, mj=True)
d.forme(rect(6, 1.6, 1.6, 1.5), '#6b5232', 2.6, mj=True); d.trait([(6.8, 1.65), (6.8, 3.05)], 1.6, SOL, mj=True, amp=0)
d.forme(poly((6.3, 3.1), (7.3, 3.1), (6.1, 4.85), (5, 4.85)), SOL, 2, mj=True)
d.nom(6.8, .9, 'Grande porte', 25, mj=True); d.texte(8, 3.95, 'rampe', 24, ROUGE, italique=True, mj=True)
d.ennemi(4.6, 5.9, 'T', mj=True); d.texte(4.95, 5.9, 'Tomas', 25, ROUGE, gras=True, ancre='start', mj=True)

# ---------- Le goulet ----------
g = Carte('Le goulet', 16, 17, graine=23, exterieur=True)
g.forme(rect(0, 0, 16, 17), ROCHE, 0, dessous=True)
g.forme(poly((0, 6.3), (2.7, 6.6), (13.6, 6.6), (14.2, 5.2), (16, 5), (16, 10.4), (14.2, 10.2), (13.6, 9.2), (2.7, 9.2), (0, 10.8)), PIERRE, 0, dessous=True)
eg = poly((5.8, 9), (10.6, 9), (11.3, 12.6), (12, 17), (4.2, 17), (5, 12.6))
pente(g, eg, [rect(6, 9.1, 4.4, 1.2), rect(5.9, 11.9, 4.6, 1.5), rect(7.5, 13.4, 1.5, 2), rect(5.9, 15.3, 4.6, 1.5)], 170)
g.falaise([(0, 6.3), (2.7, 6.6), (13.6, 6.6), (14.2, 5.2), (16, 5)], -1, .4)
g.falaise([(0, 10.8), (2.7, 9.2), (5.8, 9.2), (5, 12.6), (4.2, 17)], 1, .4)
g.falaise([(12, 17), (11.3, 12.6), (10.6, 9.2), (13.6, 9.2), (14.2, 10.2), (16, 10.4)], 1, .4)
g.forme(poly((2.8, 2.6), (12.6, 2.3), (13, 3.4), (12.6, 4.9), (3, 5)), SOL, 3)
for x, y in ((7.7, 5.05), (8.4, 5.3), (7.8, 5.6), (8.6, 5.85), (7.9, 6.2), (8.7, 6.5), (8.1, 6.85)): g.rocher(x, y, .3)
g.texte(11.35, 5.75, 'on peut grimper', 24, italique=True)
g.rocher(11.6, 3.7, .6); g.texte(9.95, 3.8, 'rocher', 24, italique=True)
g.nom(8.6, 1.6, 'La corniche', 27)
g.fleche(3.6, 1.1, 4, 2.5, ROUGE, mj=True); g.texte(1.9, .6, 'grande porte', 24, ROUGE, italique=True, ancre='start', mj=True)
g.ennemi(5, 3.5, 'T', mj=True); g.texte(5, 4.3, 'Tomas', 25, ROUGE, gras=True, mj=True)
g.ennemi(5.6, 7.5, 'C', mj=False); g.texte(5.6, 8.3, 'Cassian', 25, ROUGE, gras=True)
g.ennemi(3.2, 7.5, 'L', mj=False); g.texte(3.1, 8.3, 'Linneve', 25, ROUGE, gras=True)
for x, y in ((.7, 7.2), (.9, 9.2)): mule(g, x, y)
g.texte(1.1, 8.3, 'mules', 24, italique=True)
g.fleche(15.6, 7.7, 14.1, 7.7); g.nom(11.8, 7.7, 'Le groupe', 26)
g.nom(8.2, 12.6, 'L’éboulis', 27); g.fleche(8.2, 13.7, 8.2, 15.4); g.texte(8.2, 16.1, 'vers la vallée', 25, italique=True)
g.forme(cercle(13.5, 8.7, .17), '#d9b878', 2, mj=True); g.trait([(13.55, 8.9), (13.6, 10.9)], 1.6, ROUGE, mj=True); g.texte(13.6, 11.3, 'jeton', 25, ROUGE, italique=True, mj=True)
g.texte(13.9, 13.4, 'le berger', 25, ROUGE, gras=True, mj=True); g.rocher(13.3, 12.6, .35, mj=True); g.rocher(14.3, 12.5, .3, mj=True)

# ---------- Le relais du col ----------
r = Carte('Le relais du col', 15, 13, graine=3)
r.salle(rect(1, 2, 4.4, 8)); r.salle(rect(5.9, 2, 6.8, 8))
r.porte(5.65, 4.4, 'v', 1.1); r.porte(3.2, 1.75, 'h', 1.4); r.porte(9.3, 10.25, 'h', 1.5, 'double')
for y in (6, 7.4, 8.8): r.trait([(1, y), (2.6, y)], 2.6)
for y in (5.3, 6.7, 8.1): r.paille(1.8, y)
mule(r, 3.5, 7.6); mule(r, 3.5, 8.9)
r.nom(3.2, 3.2, 'L’écurie', 24); r.texte(3.9, 6.6, 'mules', 22, italique=True)
r.table(8.4, 3.2, 2.2, 1); r.forme(rect(9.2, 3.45, .7, .45), '#6b5232', 2)
r.ennemi(9.5, 2.65, 'C', mj=False); r.texte(8, 2.65, 'Cassian', 22, ROUGE, gras=True)
r.ennemi(9.5, 4.75, 'C', mj=False); r.texte(8.1, 4.8, 'courrier', 22, ROUGE, gras=True)
r.texte(11.5, 3.0, 'sacoche', 22, italique=True); r.trait([(10.6, 3.2), (9.95, 3.6)], 1.6)
r.nom(9.3, 6.1, 'La salle commune', 24)
r.escalier(6, 6.6, 1.2, 1.5, 'v'); r.texte(6.65, 8.4, 'étage', 22, italique=True)
r.table(7.6, 9.1, .8, .7); r.table(10.4, 9.1, .8, .7)
r.ennemi(8, 8.6, 'S', mj=False); r.ennemi(10.8, 8.6, 'S', mj=False); r.texte(9.6, 7.8, 'deux soldats', 22, ROUGE, italique=True)
r.forme(rect(12.6, 3.6, .3, 1.5), EAU, 2.4); r.nom(14.25, 2.9, 'Fenêtre', 22)
r.nom(14.25, 6.4, 'La cour', 23)
r.fleche(3.2, .5, 3.2, 1.35); r.texte(6.2, .75, 'porte de derrière', 22, italique=True)
r.fleche(9.3, 12, 9.3, 10.8); r.texte(7.9, 11.7, 'entrée', 22, italique=True)

PLANS = [
    dict(cle='dehors', carte=d, titre='La sortie de la ruine', phrase='On sort par le puits, à droite. Le seul sentier traverse le goulet et repart vers la gauche.'),
    dict(cle='goulet', carte=g, titre='Le goulet', phrase='Le groupe arrive par la droite et Cassian lui barre le chemin. On peut s’enfuir par l’éboulis, en bas, ou grimper sur la corniche, en haut.'),
    dict(cle='relais', carte=r, cadre=(.2, 0, 15.7, 12.4), titre='Le relais du col', phrase='Il y a deux façons d’entrer. La porte principale passe devant les soldats, et l’écurie permet d’arriver près de la table.'),
]
