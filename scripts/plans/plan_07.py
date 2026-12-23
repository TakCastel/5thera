from grand import *

ID = 'act-ii--courtesy-of-steel'

# ======================= Dehors : plateau, goulet, éboulis =======================
g = Encart('La sortie de l’Airain creux', 28, 17.6, echelle=None, graine=17, exterieur=True)
PIERRE = '#efe2bf'
g.forme(rect(-1, 13.6, 30, 6), HERBE, 0, dessous=True)
plateau = poly((17.6, 3.6), (29, 3.4), (29, 13.4), (24, 13), (17.6, 13.4))
g.forme(plateau, PIERRE, 0, dessous=True)
nord = poly((-1, -1), (29, -1), (29, 3.4), (23, 3.9), (17.6, 3.6), (17.4, 6.7), (12, 7.4), (6.4, 8.0), (4, 6.0), (-1, 5.2))
est = poly((13.1, 9.5), (17.5, 8.8), (17.6, 13.4), (16.8, 14.6), (14.3, 14.4))
ouest = poly((9.5, 10), (5.8, 10.5), (5.2, 13), (6.2, 14.6), (8.3, 14.5))
for q in (nord, est, ouest):
    g.forme(q, ROCHE, 0, dessous=True)
g.route([(-1, 10.3), (3, 10.2), (6, 9.25), (12, 8.6), (17.4, 7.75), (22.3, 8.4)], 1.3)
# l'éboulis, du goulet à la vallée
pente = poly((9.5, 9.6), (13.1, 9.2), (14.3, 14.4), (14.8, 16.2), (7.7, 16.2), (8.3, 14.5))
g.forme(pente, '#e3d3a8', 0, dessous=True)
libre = [box(8.6, 11.1, 13.7, 13.3), box(10.3, 13.2, 12.1, 16.5)]
for _ in range(150):
    x, y = g.r.uniform(7.7, 14.8), g.r.uniform(10, 16)
    if pente.buffer(-.25).contains(Point(x, y)) and not any(b.contains(Point(x, y)) for b in libre):
        g.rocher(x, y, g.r.uniform(.12, .27))
g.falaise([(-1, 5.2), (4, 6.0), (6.4, 8.0), (12, 7.4), (17.4, 6.7), (17.6, 3.6), (23, 3.9), (29, 3.4)], 1, .4)
g.falaise([(13.1, 9.5), (17.5, 8.8)], -1, .3); g.falaise([(5.8, 10.5), (9.5, 10)], -1, .3)
g.falaise([(13.1, 9.5), (14.3, 14.4)], 1, .3); g.falaise([(9.5, 10), (8.3, 14.5)], -1, .3)
g.falaise([(5.8, 10.5), (5.2, 13), (6.2, 14.6)], 1, .4)
g.trait([(17.5, 8.8), (17.6, 13.4)], 3)
g.falaise([(29, 13.4), (24, 13), (17.6, 13.4)], -1, .7)
# corniche et cailloux
g.forme(poly((7.8, 4.7), (13.6, 4.1), (14.2, 4.8), (13.6, 5.9), (8.0, 6.3)), SOL, 3)
for t in range(9):
    g.rocher(7.6 - .24 * t + (.2 if t % 2 else -.15), 5.5 + .36 * t, .2)
# le puits
g.forme(cercle(22.3, 8.4, 1.5), '#e3d2a6', 2.4); g.forme(cercle(22.3, 8.4, .95), ENCRE, 3)
for q in range(4):
    g.trait([(21.95, 7.95 + .28 * q), (22.65, 7.95 + .28 * q)], 3, SOL, amp=0)
# les mules
for x, y in ((1.9, 8.8), (2.9, 8.6), (3.9, 8.8)):
    g.forme(affinity.scale(cercle(x, y, .33), 1.3, .65), '#a98f63', 1.8, mj=True); g.forme(cercle(x + .5, y + .1, .15), '#a98f63', 1.6, mj=True)
g.foret(poly((-.5, 13), (5, 13.4), (5.6, 15.2), (7, 16), (6.6, 18), (-.5, 18)), .8)
g.foret(poly((15.8, 15.4), (28.5, 14.8), (28.5, 18), (15.8, 18)), .8)
# noms
T = 28
num(g, 25.0, 11.1, 1, 20); nom(g, 25.0, 12.0, 'Plateau', 21)
num(g, 22.3, 10.6, 2, 20); nom(g, 22.3, 11.45, 'Puits', 21)
num(g, 14.6, 8.2, 3, 25); nom(g, 11.5, 8.65, 'Le goulet', T)
num(g, 11.1, 11.7, 4, 25); nom(g, 11.1, 12.75, 'Éboulis', T)
num(g, 1.2, 12.25, 5, 25); nom(g, 3.2, 12.25, 'Replat', T)
num(g, 12.9, 5.1, 6, 25); nom(g, 10.4, 5.3, 'Corniche', T)
note(g, 2.7, 7.6, 'mules', 25, True); note(g, 23.4, 2.2, 'falaise', 22); note(g, 4.0, 3.4, 'falaise', 27)
grande_fleche(g, [(1.6, 10.3), (.4, 10.35)]); note(g, 1.4, 9.55, 'relais', 25)
grande_fleche(g, [(11.1, 13.6), (11.1, 15.2)]); note(g, 11.1, 16.2, 'vallée', 27)
grande_fleche(g, [(20.4, 8.2), (18.7, 7.9)]); note(g, 19.4, 6.95, 'goulet', 21)
# ce que les joueurs ne voient pas
g.forme(poly((11.2, 1.0), (11.7, .5), (13.3, .5), (13.8, 1.0), (13.8, 2.3), (11.2, 2.3)), ENCRE, 3, mj=True)
g.trait([(12.5, .6), (12.5, 2.2)], 2, SOL, mj=True, amp=0)
g.forme(poly((12.1, 2.35), (12.9, 2.35), (12.9, 4.15), (12.1, 4.25)), SOL, 2, mj=True)
for q in range(6):
    g.trait([(12.1, 2.6 + .29 * q), (12.9, 2.6 + .29 * q)], 1.6, mj=True, amp=0)
num(g, 14.7, 1.4, 7, 25, mj=True); nom(g, 8.2, 1.4, 'Grande porte', T, mj=True)
pion(g, 8.6, 5.3, .28); note(g, 10.1, 6.05 + .85, 'Tomas', 26, True)
g.trait([(8.7, 5.6), (9.0, 6.6)], 2.5, ROUGE, mj=True)
pion(g, 4.8, 9.7, .28); note(g, 3.6, 11.15, 'Cassian', 26, True)
num(g, 15.6, 11.2, 8, 25, mj=True); nom(g, 15.85, 12.35, 'Berger', 26, mj=True)
g.trait([(17.35, 7.5), (17.75, 7.9)], 5, ROUGE, mj=True, amp=0); g.trait([(17.75, 7.5), (17.35, 7.9)], 5, ROUGE, mj=True, amp=0)

# ======================= Le relais du col =======================
r = Encart('Le relais du col', 13, 9.4, echelle=None, graine=3)
r.salle(rect(1.1, 1.4, 4, 5.8)); r.salle(rect(5.6, 1.4, 6.3, 5.8))
r.porte(5.35, 5.6, 'v', 1.1); r.porte(3.1, 1.15, 'h', 1.3); r.porte(8.7, 7.45, 'h', 1.5, 'double')
for y in (3.1, 4.3):
    r.trait([(1.1, y), (2.6, y)], 2.6)
for y in (2.5, 3.7):
    r.paille(1.8, y)
r.table(7.9, 2.4, 1.8, .95)
r.forme(cercle(8.8, 2.05, .19), SOL, 1.5); r.forme(cercle(8.8, 3.7, .19), SOL, 1.5)
r.escalier(5.75, 1.5, 1.2, 1.3, 'v')
r.table(6.2, 6.1, .8, .7); r.table(10.3, 6.1, .8, .7)
r.feu(11.3, 2.2, .35)
r.forme(rect(10.1, 7.1, 1.2, .3), EAU, 2)
num(r, 3.75, 3.6, 10, 21); nom(r, 3.4, 4.95, 'Écurie', 21)
num(r, 7.0, 4.95, 9, 21); nom(r, 9.3, 4.95, 'Salle commune', 20)
note(r, 6.35, 3.15, 'étage', 20)
grande_fleche(r, [(3.1, -.1), (3.1, .55)], l=4); note(r, 5.7, .45, 'porte de derrière', 20)
grande_fleche(r, [(8.7, 8.9), (8.7, 8.0)], l=4); note(r, 7.3, 8.5, 'entrée', 20); note(r, 10.9, 8.2, 'fenêtre', 20)
pion(r, 8.8, 2.05, .2); note(r, 10.05, 1.95, 'Cassian', 20, True)
pion(r, 8.8, 3.7, .2); note(r, 10.05, 3.85, 'courrier', 20, True)
r.forme(rect(8.5, 2.7, .6, .4), ROUGE, 2, ROUGE, mj=True)
pion(r, 7.4, 6.2, .2); pion(r, 9.95, 6.2, .2); note(r, 8.7, 6.2, 'soldats', 20, True)

e = Encart('L’étage du relais', 13, 7, echelle=None, graine=5)
e.salle(rect(1.1, 4.4, 10.8, 1.5))
for q in range(3):
    x = 1.1 + 3.7 * q
    e.salle(rect(x, .9, 3.4, 3)); e.porte(x + 1.7, 4.15, 'h', 1.1); e.lit(x + .25, 1.1, 1, 1.9)
    nom(e, x + 1.75, 3.4, 'Chambre', 20)
e.escalier(1.25, 4.5, 1.3, 1.3); note(e, 4.1, 5.15, 'vers la salle', 19); num(e, 7.4, 5.15, 11, 20)

c = planche('Embuscade sous la falaise', 28, 29, [(g, 0, 0, 'La sortie de l’Airain creux'), (r, 0, 19.3, 'Le relais du col'), (e, 14.6, 19.3, 'L’étage du relais')])

LEGENDE = [
    (1, 'Le plateau', 'De la pierre nue entre la falaise et le vide. On n’en part que par le goulet, à gauche.', False),
    (2, 'Le puits', 'La sortie de la ruine. On remonte par des échelons, un par un.', False),
    (3, 'Le goulet', 'Un passage de vingt pas entre deux parois. On y tient à deux de front, pas plus. La croix rouge, à l’entrée, marque le jeton de laiton.', False),
    (4, 'L’éboulis', 'On peut s’enfuir par ici jusqu’à la vallée (DD 12, ou 14 si le berger est en colère).', False),
    (5, 'Le replat', 'Cassian et Linneve attendent ici, près des mules, avec leurs hommes de main. Yara aussi, si elle a été prise.', False),
    (6, 'La corniche', 'Tomas tire de là, six mètres au-dessus du goulet. On y grimpe par les cailloux, à gauche (DD 12).', False),
    (7, 'La grande porte', 'Cassian la croit condamnée. Une rampe descend jusque dans le dos de Tomas.', True),
    (8, 'Le berger', 'Si le groupe lui a dit la vérité, il fait rouler des pierres sur les mercenaires.', True),
    (9, 'La salle commune', 'Cassian et le courrier discutent au fond. La sacoche est sur la table, entre eux. Deux soldats surveillent l’entrée.', False),
    (10, 'L’écurie', 'Le chemin discret. On entre par derrière et une petite porte donne sur la salle.', False),
    (11, 'Les chambres', 'Les compagnons de Cassian y dorment.', False),
]
SIGNES = 'En rouge, ce que les joueurs ne voient pas.'
CIRCULER = 'Il faut sortir de la ruine et rejoindre la borne sept. Cassian tient le goulet. On le traverse, on fuit par l’éboulis, ou on arrive par-dessus grâce à la grande porte.'
SCHEMA = schema(
    {'ruine': (1, 0, 'La ruine\n(départ)'), 'plateau': (.5, 1, 'Le plateau'), 'porte': (2, 1, 'Grande porte', True), 'goulet': (.5, 2, 'Le goulet'),
     'corniche': (2, 2, 'La corniche'), 'replat': (0, 3, 'Le replat'), 'vallee': (1.5, 3, 'La vallée'), 'relais': (0, 4, 'Le relais'), 'borne': (1.5, 5, 'La borne sept\n(arrivée)')},
    [('ruine', 'plateau', 'puits'), ('ruine', 'porte', 'escalier caché', True), ('porte', 'corniche', 'rampe', True), ('plateau', 'goulet', 'sentier'),
     ('goulet', 'corniche', 'cailloux'), ('goulet', 'replat', ''), ('goulet', 'vallee', 'éboulis'), ('replat', 'relais', '2 heures'), ('replat', 'borne', 'retour'),
     ('relais', 'borne', ''), ('vallee', 'borne', '')], pas=(150, 106))
VUES = [
    ('Le plateau', 'On sort du puits, au milieu. Le seul sentier part vers la gauche.', (17, 1.2, 28, 14.2), [1, 2]),
    ('Le goulet', 'On arrive par la droite. Les mercenaires attendent en bas, à gauche, et leur archer est au-dessus.', (0, 0, 18, 17.1), [3, 4, 5, 6, 7, 8]),
    ('Le relais du col', 'À jouer si le groupe veut reprendre ce qu’il a perdu. Il y a deux portes.', (0, -.5, 13, 9.3), [9, 10]),
    ('L’étage du relais', 'L’escalier monte depuis la salle commune.', (0, 0, 13, 6.8), [11]),
]
CARTES = {1: g, 2: g, 3: r, 4: e}
