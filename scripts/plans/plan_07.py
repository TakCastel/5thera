from encarts import *

ID = 'act-ii--courtesy-of-steel'
c = CarteEncarts('Le goulet de l’Airain creux', 35, 25, echelle='1 case = 2 pas environ (goulet et plateau)', graine=17, exterieur=True)
ROC, ROC2 = '#cdb98a', '#bfa877'

# --- les masses de roche ---
nord = poly((-1, -1), (36, -1), (36, 5.0), (31, 5.4), (26, 4.9), (21, 5.5), (17.6, 5.9), (14.5, 7.1), (11, 7.3), (7.6, 7.9), (4.8, 6.6), (2.6, 4.4), (-1, 3.2))
sud1 = poly((17.4, 7.75), (14.6, 8.75), (13.9, 8.85), (13.6, 11), (14.6, 13.6), (17.4, 14.6), (18.4, 12.6), (17.6, 10.4))
sud2 = poly((10.9, 9.05), (7.7, 9.65), (6.2, 11.2), (6.4, 13.6), (8.2, 14.4), (10.2, 13.6), (11.3, 11.4))
vallee = poly((-1, 13.4), (3, 12.7), (6.2, 14.6), (9, 15.3), (15, 15.2), (17.4, 15.5), (36, 14.6), (36, 26), (-1, 26))
c.forme(vallee, '#dcdcae', 0, dessous=True)
plateau = poly((17.6, 5.9), (21, 5.5), (26, 4.9), (31, 5.4), (36, 5), (36, 13.2), (31, 13.9), (26, 13.4), (21, 14), (17.4, 14.6), (18.4, 12.6), (17.6, 10.4), (17.4, 7.75))
c.forme(plateau, '#efe2bf', 0, dessous=True)
for g in (nord, sud1, sud2):
    c.forme(g, ROC, 0, dessous=True); c.masque.append(g)

def roche(g, n):
    x0, y0, x1, y1 = g.bounds
    for _ in range(n):
        x, y = c.r.uniform(x0, x1), c.r.uniform(y0, y1)
        if g.buffer(-.75).contains(Point(x, y)) and not interdit.contains(Point(x, y)):
            for k in range(c.r.randint(3, 5)):
                q = c.r.uniform(.3, .62)
                c.trait([(x + .15 * k, y + .05 * k), (x + .15 * k - .12, y + .05 * k + q)], 1.15, '#7d6946', amp=.01)
interdit = unary_union([box(8.2, 4.4, 16.6, 8), box(20.4, 1.5, 29.6, 3.3), box(9.6, .7, 16.3, 4.8)])

# --- sentier et goulet ---
c.route([(-.5, 11.2), (2.4, 10.2), (5.2, 9.1), (7.6, 8.75), (11, 8.2), (14.5, 7.95), (17.5, 6.85), (19.8, 7.6), (25.4, 9.2)], .62)
# --- éboulis ---
eboulis = poly((11.0, 8.9), (13.7, 8.8), (13.6, 11), (14.4, 13.4), (15.0, 17.4), (15.3, 19.6), (14.2, 20.9), (12.6, 20.6), (11.2, 21.1), (9.4, 20.7), (8.3, 19.5), (9.2, 17.2), (10.3, 13.6), (11.35, 11.4))
c.forme(eboulis, '#e0d0a4', 0, dessous=True)
for _ in range(330):
    y = 9.2 + 11.6 * c.r.random() ** .85; x = c.r.uniform(8.3, 15.2)
    if eboulis.buffer(-.15).contains(Point(x, y)) and not cercle(12.3, 10.9, .62).contains(Point(x, y)) and not box(10.4, 14.4, 13.6, 15.4).contains(Point(x, y)):
        t = c.r.uniform(.06, .2) * (1 + (y - 9) / 22)
        c.forme(Polygon([(x + t * math.cos(a + c.r.uniform(-.3, .3)), y + t * .8 * math.sin(a)) for a in (0, 1.2, 2.5, 3.8, 5.1)]), '#d3c096', 1.1)
# --- bords ---
c.falaise([(-1, 3.2), (2.6, 4.4), (4.8, 6.6), (7.6, 7.9)], 1, .6)
c.falaise([(17.6, 5.9), (21, 5.5), (26, 4.9), (31, 5.4), (36, 5)], 1, .75)
c.falaise([(7.6, 7.9), (11, 7.3), (14.5, 7.1), (17.6, 5.9)], 1, .28)
c.falaise([(13.9, 8.85), (14.6, 8.75), (17.4, 7.75)], -1, .24)
c.falaise([(7.7, 9.65), (10.9, 9.05)], -1, .24)
c.falaise([(13.9, 8.85), (13.6, 11), (14.6, 13.6), (17.4, 14.6)], 1, .4)
c.falaise([(10.9, 9.05), (11.3, 11.4), (10.2, 13.6), (8.2, 14.4), (6.4, 13.6), (6.2, 11.2), (7.7, 9.65)], 1, -.4)
c.falaise([(36, 13.2), (31, 13.9), (26, 13.4), (21, 14), (17.4, 14.6)], -1, .9)
c.trait([(17.4, 7.75), (17.6, 10.4), (18.4, 12.6), (17.4, 14.6)], 2.4)
# --- corniche ---
corniche = poly((8.9, 6.2), (11, 5.75), (14.4, 5.5), (14.8, 6.0), (14.2, 6.55), (11, 6.75), (9.2, 7.0))
c.forme(corniche, SOL, 2.6)
c.falaise([(9.2, 7.0), (11, 6.75), (14.2, 6.55), (14.8, 6.0)], 1, .42)
for _ in range(38):
    t = c.r.random(); x, y = 9.1 - 2.6 * t, 6.55 + 1.55 * t
    c.rocher(x + c.r.uniform(-.25, .25), y + c.r.uniform(-.25, .25), c.r.uniform(.08, .19))
for crete in ([(-.5, 1.3), (1.6, 1.7), (3.2, 1.2), (5.4, 2.3), (7.6, 2.0), (9.2, 2.7)], [(16.8, 1.6), (18.6, 1.0), (20.6, 1.4), (22.6, .7), (25.6, .9), (28, .6), (30.2, 1.5), (32.4, 1.2), (35.5, 1.9)],
              [(5.4, 4.6), (7.0, 4.2), (8.4, 4.7)], [(16.4, 4.0), (18.4, 3.5), (20.2, 3.9)], [(29.8, 3.5), (31.6, 3.1), (33.6, 3.6)], [(14.9, 11.5), (16, 12.2), (17.1, 11.9)], [(7.2, 11.4), (8.6, 11.0), (10.1, 11.5)]):
    c.falaise(crete, 1, .4)
roche(nord, 95); roche(sud1, 16); roche(sud2, 16)

# --- plateau : puits, dalles, rochers ---
c.forme(cercle(25.8, 9.3, 1.75), '#e3d2a6', 2)
for a in range(12):
    q = a * math.pi / 6
    c.trait([(25.8 + 1.1 * math.cos(q), 9.3 + 1.1 * math.sin(q)), (25.8 + 1.75 * math.cos(q), 9.3 + 1.75 * math.sin(q))], 1.4, amp=0)
c.forme(cercle(25.8, 9.3, 1.1), SOL, 3); c.forme(cercle(25.8, 9.3, .8), ENCRE, 1)
for k in range(4):
    c.trait([(25.55, 8.65 + .2 * k), (26.05, 8.65 + .2 * k)], 2.4, SOL, amp=0)
c.forme(cercle(27.25, 8.25, .16), 'none', 2.6)
for p in ([(20, 9.5), (21.5, 10.4), (21.3, 11.7)], [(29.5, 11.2), (31, 10.7), (33.2, 11.6)], [(30.2, 7.2), (31.6, 7.8), (33.6, 7.4)], [(22.3, 12.2), (24, 12.5)], [(21.4, 6.9), (23, 7.2)], [(33.3, 9.2), (34.4, 9.6)]):
    c.trait(p, 1.4, '#6d5a3f', amp=.08)
for x, y in ((20.3, 12.9), (32.8, 12.7), (34.2, 6.4), (28.9, 12.8), (19.2, 9.4)):
    for _ in range(3):
        c.rocher(x + c.r.uniform(-.4, .4), y + c.r.uniform(-.25, .25), c.r.uniform(.1, .22))
c.texte(30.8, 9.4, 'plateau de pierre nue', 15, italique=True)

# --- bas du goulet et vallée ---
for x, y in ((2.6, 7.6), (3.3, 7.3), (4.1, 7.5)):          # mules
    c.forme(affinity.rotate(affinity.scale(cercle(x, y, .3), 1.3, .62), 20), '#a98f63', 1.6); c.forme(cercle(x + .42, y + .15, .13), '#a98f63', 1.4)
c.trait([(2.2, 7.0), (4.5, 6.95)], 2)
c.trait([(-1, 23.2), (3, 22), (7, 22.9), (12, 22.3), (17, 23.0), (20, 22.5)], 24, ENCRE, dessous=True, amp=0); c.trait([(-1, 23.2), (3, 22), (7, 22.9), (12, 22.3), (17, 23.0), (20, 22.5)], 19, EAU, dessous=True, amp=0)
c.foret(poly((-.5, 13.2), (4.6, 12.6), (5.6, 15), (8.4, 17), (7.6, 21), (-.5, 21.2)), .85)
c.foret(poly((-.5, 23.9), (3, 23), (7, 23.8), (12, 23.3), (17.4, 23.9), (17.4, 26), (-.5, 26)), .8)
for x, y in ((15.9, 17), (16.1, 19), (15.7, 20.7), (.6, 5.6), (1.2, 8.9), (5.3, 11.7)):
    c.arbre(x, y)
c.texte(12, 14.9, 'l’éboulis', 15, italique=True); c.fleche(12, 18.9, 11.7, 20.4)
c.texte(12.6, 21.4, 'la vallée', 15, italique=True)
c.texte(2.7, 11.35, 'vers le relais,\ndeux heures de marche', 13, italique=True)
c.texte(24.8, 2.4, 'falaise', 17, italique=True)

# --- numéros ---
c.numero(31.6, 11.9 - .1, 1); c.numero(23.2, 9.9, 2); c.numero(27.8, 2.4, 3); c.numero(16.1, 7.45, 4); c.numero(12.6, 6.12, 5)
c.numero(12.3, 10.9, 6); c.numero(4.6, 8.4 - .1, 7)

# --- réservé au MJ ---
c.forme(poly((11.6, 3.2), (12.0, 2.75), (13.2, 2.75), (13.6, 3.2), (13.6, 4.0), (11.6, 4.0)), ENCRE, 2.4, mj=True)
c.trait([(12.6, 2.85), (12.6, 3.95)], 1.6, SOL, mj=True, amp=0)
c.forme(poly((13.0, 4.05), (13.7, 4.05), (14.5, 5.3), (13.8, 5.5)), SOL, 2, mj=True)
for k in range(5):
    c.trait([(13.05 + .17 * k, 4.3 + .26 * k), (13.72 + .15 * k, 4.24 + .23 * k)], 1.3, mj=True, amp=0)
c.numero(10.9, 3.4, 8, mj=True)
c.ennemi(11.1, 6.25, 'T'); c.ennemi(8.4, 8.6, 'C'); c.ennemi(7.2, 8.85, 'L')
c.ennemi(3.3, 8.5, 'H'); c.ennemi(2.4, 8.8, 'H'); c.ennemi(1.6, 7.5, 'Y')
c.piege(17.9, 6.95)
pastille(c, 15.9, 10.9, 'A')

# ======================= Encart : le relais du col =======================
r = Encart('relais', 17.0, 8.6, graine=3)
r.salle(rect(1.3, 2.2, 3.4, 4.6)); r.salle(rect(5.2, 1.6, 5, 5.2))
r.porte(4.95, 4.6, 'v', .9); r.porte(3, 1.95, 'h', 1.2); r.porte(6.8, 7.05, 'h', 1.2, 'double')
for y in (3.2, 4.3, 5.4):
    r.trait([(1.3, y), (2.7, y)], 2.4)
for y in (2.7, 3.75, 6.1):
    r.paille(1.9, y)
r.forme(affinity.scale(cercle(2.1, 4.85, .3), 1.5, .6), '#a98f63', 1.6)
r.tonneau(4.3, 6.4); r.caisse(3.5, 6.1)
r.table(7.1, 2.4, 1.5, .8)
for x, y in ((7.85, 2.05), (7.85, 3.55), (6.0, 5.75), (6.95, 5.2), (8.9, 5.5)):
    r.forme(cercle(x, y, .16), '#d9c59a', 1.3)
r.table(6.2, 5.0, .55, .55); r.table(9.15, 5.0, .7, .9); r.feu(9.7, 3.6, .3)
r.escalier(5.3, 1.7, 1.2, .75)
r.forme(rect(8.4, 6.68, 1.1, .24), EAU, 1.8)
r.texte(3.75, 5.3, 'écurie', 14, italique=True); r.texte(6.9, 6.5, 'entrée', 13, italique=True); r.texte(9.05, 6.35, 'fenêtre', 13, italique=True)
r.texte(7.7, 4.4, 'salle commune', 14, italique=True); r.texte(3.1, 2.5, 'porte de derrière', 13, italique=True)
r.salle(rect(12, 5.1, 4.6, 1.2))
for k in range(3):
    x = 12 + 1.6 * k
    r.salle(rect(x, 2.0, 1.4, 2.6)); r.porte(x + .7, 4.85, 'h', .7); r.lit(x + .1, 2.1, .65, 1.3)
r.escalier(12.1, 5.2, 1.1, 1)
for k in (0, 1, 2):
    r.table(12 + 1.6 * k + .85, 3.6, .45, .4)
r.forme(rect(12.3, .4, 4, .75), '#efe3c4', 0); r.texte(14.3, .8, 'étage : trois chambres', 14, italique=True); r.texte(14.8, 5.7, 'couloir', 13, italique=True)
r.ennemi(7.85, 2.05, 'C'); r.ennemi(7.85, 3.55, 'K'); r.ennemi(5.75, 6.1, 'S'); r.ennemi(7.9, 6.0, 'S'); r.piege(7.85, 2.8)
c.encart(r, 17.7, 15.3, '9. Le relais du col')

LEGENDE = [
    (1, 'Le plateau', 'De la pierre nue, sans rien pour s’abriter. Le vide de tous les côtés, sauf au nord et à l’ouest.', False),
    (2, 'Le puits de la ruine', 'On en sort un par un, par des échelons. La corde bleue de Yara était attachée à l’anneau, sur le bord.', False),
    (3, 'La falaise', 'Elle ferme le plateau au nord et longe le goulet, à droite quand on descend.', False),
    (4, 'Le goulet', 'Le seul chemin. Il descend vers l’ouest sur vingt pas, et deux personnes seulement y tiennent de front.', False),
    (5, 'La corniche', 'À six mètres au-dessus du goulet. D’en bas, on y monte par son bout ouest, sur des cailloux qui roulent (Athlétisme DD 12).', False),
    (6, 'L’éboulis', 'La paroi de gauche s’est effondrée ici. La pente descend jusqu’à la vallée (DD 12). Si le groupe a menti au berger, il fait rouler des pierres sur eux (DD 14).', False),
    (7, 'Le bas du goulet', 'Un replat où attendent les mules de Cassian. Le sentier continue vers le relais.', False),
    (8, 'La grande porte de la ruine', 'Cassian la croit condamnée. Une rampe descend sur la corniche, dans le dos de l’archer. De là, on rejoint le goulet par les cailloux.', True),
    (9, 'Le relais du col', 'À jouer seulement si le groupe veut reprendre ce qu’il a perdu. La porte de derrière de l’écurie donne sur le chemin du berger.', False),
    ('A', 'Le poste du berger', 'Si le groupe a dit la vérité aux gens du col, il attend ici et fait rouler des pierres sur les mercenaires, une fois.', True),
]
SIGNES = 'T : Tomas, l’archer. C : Cassian Vel. L : Linneve. H : les hommes de main, de zéro à deux selon l’Avance. Y : Yara, seulement si elle a été prise. Croix rouge à l’entrée du goulet : le jeton de laiton. Au relais, K : le courrier, S : ses deux soldats, croix rouge : la sacoche.'
