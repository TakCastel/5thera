from grand import *

ID = 'act-ii--quiet-work-and-sharp-teeth'

# ======================= Le hameau et ses champs =======================
h = Encart('Val-aux-Gerbes', 26, 16, echelle=None, graine=33, exterieur=True)
canal = h.eau(unary_union([LineString([(-1, .75), (12, .75), (14, -1)]).buffer(.4), rect(7.4, .9, .6, 1.8)]))
h.forme(rect(-1, -1, 28, 18).difference(canal), '#ece2b8', 0, dessous=True)
for g, a in ((rect(4, 2.7, 7.4, 3.5), 0), (rect(4, 6.5, 3.5, 4.2), 90), (rect(7.9, 6.5, 3.5, 4.2), 0), (rect(4, 11, 7.4, 4), 0)):
    champ(h, g, a, .5, BLE, '#b5a56a')
# canal et vanne
h.trait([(7, 1.75), (8.4, 1.75)], 7); h.trait([(7.7, 1.35), (7.7, 2.15)], 7)
# chemins et place
h.route([(19.4, 17), (19.4, 9)], 1.1); h.route([(19.4, 8.4), (22.1, 5.4), (22.1, -1)], .9)
h.route([(19.4, 8.4), (16, 8.4)], .8); h.route([(19.4, 8.4), (16.9, 11.8)], .8); h.route([(19.4, 8.4), (19, 4.4)], .8)
h.forme(cercle(19.4, 8.4, 2.05), '#eadbb4', 2, '#6d5a3f')
h.puits(19.4, 7.75, .55)
# maisons
FORT = '#d9b27f'
maison(h, rect(12.2, 2.4, 3.7, 1.8), FORT); maison(h, rect(12.2, 4.2, 3.7, 2), FORT); maison(h, rect(12.2, 7.4, 3.7, 2), FORT)
maison(h, rect(12.4, 11.6, 4.4, 2.6), FORT); maison(h, rect(17, 2.2, 3.7, 2.2), FORT)
for g in (rect(23.3, 6, 1.6, 1.5), rect(23.3, 9, 1.6, 1.7), rect(21.4, 12, 1.8, 1.5), rect(23.6, 13.4, 1.5, 1.6), rect(23.4, 2.6, 1.6, 1.5)):
    h.batiment(g)
# bosquet
h.masque.append(rect(-.2, 8.9, 3.6, 2.2))
h.foret(poly((-.4, 3.4), (2.6, 3.2), (3.3, 6), (3.3, 13.4), (2.4, 15.6), (-.4, 15.8)), .9)
# tiges cassées
h.trait([(3.4, 8), (11.7, 8.2)], 12, '#f6edd6', amp=.02); h.trait([(3.4, 8), (11.7, 8.2)], 3, '#6d5a3f', '6 8', amp=.05)
note(h, 7.7, 7.3, 'tiges cassées', 25)
# noms
num(h, 18.15, 9.15, 1); nom(h, 19.95, 9.15, 'Puits')
num(h, 17.7, 3.3, 2); nom(h, 19.45, 3.3, 'Mira')
num(h, 12.9, 8.4, 3); nom(h, 14.45, 8.4, 'Orsel', 26)
num(h, 12.9, 5.2, 4); nom(h, 14.5, 5.2, 'Odran', 26)
num(h, 12.9, 3.3, 5); nom(h, 14.5, 3.3, 'Étable', 26)
num(h, 13.2, 12.9, 6); nom(h, 15.1, 12.9, 'Grange', 26)
num(h, 6.3, 12.9, 7, 26); nom(h, 8.2, 12.9, 'Champs', 28)
num(h, 1.6, 9.5, 8, 26); nom(h, 1.6, 10.55, 'Bosquet', 27)
num(h, 9.3, 1.9, 9, 24); nom(h, 5.3, 1.95, 'Vanne', 26)
grande_fleche(h, [(20.35, 15.6), (20.35, 13.9)]); note(h, 17.6, 15.3, 'de la ville', 23)
grande_fleche(h, [(22.1, 1.9), (22.1, .5)]); note(h, 19.9, .8, 'montagne', 23)
# ce que les joueurs ne voient pas
pion(h, 13.9 + 1.55, 2.75, .2)
grande_fleche(h, [(3.3, 6.2), (7.6, 5.4), (11.1, 5.2)], ROUGE, True, '10 8'); note(h, 6.6, 4.6, 'cette nuit', 26, True)
pion(h, 9.8, 9.5); note(h, 9.6, 10.15, 'cachette', 24, True)

# ======================= L'auberge =======================
a = Encart('La Lanterne sourde', 12, 10.4, echelle=None, graine=6)
a.salle(rect(1.8, 1, 8, 6.4)); a.porte(1.55, 4, 'v', 1.4, 'double'); a.porte(10.05, 4.9, 'v', 1.2)
a.escalier(6.6, 1.05, 3.1, 1.3)
a.forme(rect(3.1, 6.1, 4.6, .9), '#d9c59a', 2.2)
for x, y in ((3.6, 2.6), (5.3, 4.1)):
    a.forme(cercle(x, y, .55), '#d9c59a', 2)
    for q in range(4):
        a.forme(cercle(x + .8 * math.cos(q * 1.57 + .7), y + .8 * math.sin(q * 1.57 + .7), .16), SOL, 1.5)
a.feu(4.9, 1.6, .35)
a.table(8.1, 4.6, .9, .7); a.forme(cercle(7.85, 4.95, .17), SOL, 1.5)
nom(a, 5.4, 6.55, 'Comptoir', 20)
num(a, 2.6, 5.35, 10, 20); nom(a, 3.8, 5.35, 'Salle', 20)
num(a, 7.3, 3.7, 11, 20); nom(a, 8.7, 3.45, 'Petite\ntable', 19)
note(a, 7.9, 2.7, 'chambres', 19)
grande_fleche(a, [(.1, 4), (.9, 4)], l=4); note(a, .7, 2.85, 'place', 19)
grande_fleche(a, [(10.4, 4.9), (11.4, 4.9)], l=4); note(a, 11.2, 5.75, 'cour', 19)
nom(a, 9.4, 8.35, 'Porte de derrière', 19); a.trait([(9.9, 8.0), (10.05, 5.6)], 1.8)
a.forme(rect(8.5, 1.05, 1.25, 1.3), ROUGE, 2.5, ROUGE, mj=True, opacite=.25)
num(a, 9.1, 1.7, 12, 19, mj=True); nom(a, 9.4, .35, 'Soupente', 19, mj=True)

# ======================= Le col =======================
k = Encart('Le col fermé', 12, 14, echelle=None, graine=4, exterieur=True)
k.forme(poly((-1, -1), (2.2, -1), (2, 15), (-1, 15)), ROCHE, 0, dessous=True)
k.forme(poly((13, -1), (7.5, -1), (7.2, 7), (7.5, 15), (13, 15)), ROCHE, 0, dessous=True)
k.route([(5.4, 15), (5.4, -1)], 1.9)
k.route([(4.9, 11.6), (2.95, 10), (2.95, 3.6), (4.9, 1.9)], .7)
k.falaise([(7.5, -.5), (7.2, 7), (7.5, 14.5)], 1, .5)
k.falaise([(2.05, -.5), (2, 14.5)], -1, -.55)
for x, y, r in ((4.4, 5.6, .5), (5.2, 5.3, .6), (6.1, 5.5, .55), (6.6, 6.1, .5), (4.7, 6.4, .55), (5.6, 6.3, .6), (6.3, 6.7, .45), (4.2, 6.2, .4)):
    k.rocher(x, y, r)
for y in (8.6, 10.5, 12.4):
    k.forme(rect(4.85, y - .7, 1.1, 1.4), '#d9c59a', 2.2)
    for x in (4.7, 5.95):
        for q in (-.45, .25):
            k.forme(rect(x, y + q, .15, .3), ENCRE, 1)
for x, y in ((8, 5.0), (8.1, 6.4), (8.0, 7.7), (10.9, 5.4), (10.9, 7.3)):
    k.rocher(x, y, .45)
num(k, 5.4, 4.2, 13, 20); nom(k, 9.6, 3.3, 'Éboulement', 21); k.trait([(7.6, 3.6), (6.5, 5.0)], 2)
num(k, 2.95, 7.0, 14, 20); k.texte(1.15, 7.0, 'Sentier de chèvres', 21, gras=True, angle=-90)
num(k, 9.5, 5.6, 15, 20); nom(k, 9.6, 6.5, 'Bergers', 21)
nom(k, 9.6, 10.4, 'Trois\nchariots', 21); k.trait([(8.1, 10.6), (6.3, 10.5)], 2)
note(k, .95, 1.2, 'ravin', 20)
grande_fleche(k, [(5.4, 1.7), (5.4, .5)]); note(k, 9.6, .9, 'borne sept', 20)
grande_fleche(k, [(3.4, 12.7), (3.4, 13.6)], l=4); note(k, 3.4, 12.15, 'ville', 20)
num(k, 5.4, 12.4, 16, 19, mj=True); nom(k, 9.6, 12.4, 'Caisse cachée', 19, mj=True); k.trait([(7.6, 12.4), (6.2, 12.4)], 2, ROUGE, mj=True)

c = planche('Les trois affaires', 26, 32.6, [(h, 0, 0, 'Val-aux-Gerbes'), (a, 0, 17.6, 'La Lanterne sourde, l’auberge en ville'), (k, 13.5, 17.6, 'Le col fermé')])

LEGENDE = [
    (1, 'La place et le puits', 'Le milieu du hameau. Le groupe arrive ici par le chemin du sud, dans l’après-midi.', False),
    (2, 'La maison de Mira', 'La doyenne reçoit dans sa cuisine, au milieu des voisins qui n’osent plus dormir chez eux.', False),
    (3, 'La maison des Orsel', 'Le couple a été étranglé dans son lit. Le plancher est arraché.', False),
    (4, 'La maison d’Odran', 'Les pillards viennent ici cette nuit. Le toit est plat, on peut s’y cacher pour les attendre.', False),
    (5, 'L’étable d’Odran', 'Le coffret que tout le monde cherche est sous la mangeoire, au point rouge.', False),
    (6, 'La grange', 'Les pillards y ont pris de la corde, de l’huile et deux poulies. On peut s’y cacher aussi.', False),
    (7, 'Les champs', 'Les tiges cassées montrent par où passent les pillards. Le point rouge est une bonne cachette.', False),
    (8, 'Le bosquet', 'Les cinq pillards en sortent au milieu de la nuit, Ronvek en tête.', False),
    (9, 'La vanne', 'Seulement à Sentinelle. On l’ouvre, le champ est inondé et les pillards pataugent.', False),
    (10, 'La salle commune', 'On entre par la place. Bren tient le comptoir, à droite.', False),
    (11, 'La petite table', 'Kesta s’y assoit tous les soirs et personne ne s’en souvient.', False),
    (12, 'La soupente', 'Kesta dort là, sous l’escalier. Un loquet caché dans la porte de derrière ouvre le panneau.', True),
    (13, 'L’éboulement', 'Les bergers ont fait tomber ces rochers à la pioche. Les chariots ne passent plus.', False),
    (14, 'Le sentier de chèvres', 'Il contourne les rochers par la gauche, au bord du ravin. Il faut attendre la nuit et pousser les chariots à la main.', False),
    (15, 'Les bergers', 'Ils sont cinq derrière de gros blocs, dix mètres au-dessus de la route.', False),
    (16, 'La caisse du Thalmor', 'Elle est sous les épices, dans le troisième chariot.', True),
]
SIGNES = 'En rouge, ce que les joueurs ne voient pas.'
CIRCULER = 'Tout commence à l’auberge. Les joueurs choisissent une affaire, ou deux, et chacune mène à la borne sept. Les jours sont ceux qu’ils perdent sur leur Avance.'
SCHEMA = schema(
    {'depart': (1, 0, 'L’auberge\n(départ)'), 'hameau': (0, 1, 'Les pillards\ndu hameau'), 'vol': (1, 1, 'La voleuse\nde l’auberge'), 'col': (2, 1, 'Les bergers\ndu col'),
     'nuit': (1, 2, 'Dernière\nveillée'), 'borne': (1, 3, 'La borne sept')},
    [('depart', 'hameau', '2 jours'), ('depart', 'vol', '1 jour'), ('depart', 'col', '2 jours'), ('hameau', 'nuit', ''), ('vol', 'nuit', ''), ('col', 'nuit', ''),
     ('nuit', 'borne', 'départ avant l’aube')])
VUES = [
    ('Le hameau', 'On arrive par le bas. Les champs commencent juste à gauche de la maison d’Odran.', (11.95, 0, 25.6, 16), [1, 2, 3, 4, 5, 6]),
    ('Les champs pendant la nuit', 'Les pillards sortent du bosquet, à gauche, et marchent droit vers les maisons.', (0, 0, 16.95, 14.7), [3, 4, 5, 6, 7, 8, 9]),
    ('La Lanterne sourde', 'L’auberge est en ville. On entre par la gauche, et la porte de derrière est tout au fond.', (0, -.2, 12, 9), [10, 11, 12]),
    ('Le col', 'Les chariots montent depuis le bas de l’image. Les rochers leur barrent la route.', (0, 0, 12, 14), [13, 14, 15, 16]),
]
CARTES = {1: h, 2: h, 3: a, 4: k}
