from grand import *

ID = 'act-iii--the-weight-of-thrones'
BLANC, OR = '#fbf6e8', '#d9b878'


def tour(m, x, y, r=.38, fond=BLANC, l=2.4):
    m.forme(cercle(x, y, r), fond, l)


def bateau_simple(m, x, y, a=0, k=1.0):
    q = Polygon([(-.8, 0), (-.4, -.3), (.45, -.28), (.8, 0), (.45, .28), (-.4, .3)])
    m.forme(affinity.translate(affinity.rotate(affinity.scale(q, k, k, origin=(0, 0)), a, origin=(0, 0)), x, y), '#d9c59a', 2)


# ======================= La ville =======================
v = Encart('La Cité impériale', 20, 19, echelle=None, graine=8, exterieur=True)
CX, CY, R = 11.2, 8.6, 7.2


def pol(a, r, x=CX, y=CY):
    """0 à l'est, 90 au sud, 180 à l'ouest, 270 au nord."""
    return x + r * math.cos(math.radians(a)), y + r * math.sin(math.radians(a))


def secteur(a0, a1, r0, r1):
    ar = [a0 + (a1 - a0) * i / 14 for i in range(15)]
    return Polygon([pol(a, r1) for a in ar] + [pol(a, r0) for a in reversed(ar)])


terre = unary_union([cercle(CX, CY, R + .8), secteur(112, 156, 6, R + 2.9), poly((-3, -3), (.3, -3), (.6, 5), (.3, 12), (.5, 22), (-3, 22))])
v.eau(box(-4, -4, 24, 23).difference(terre))
for a in (0, 90):
    v.route([pol(a, 2), pol(a, R)], .7)
v.route([(-1, CY), (9, CY)], 1)
v.route([(6.1, 9.0), (6.2, 13.6)], .6)
# maisons, seulement là où il n'y a ni rue ni nom
libre = [box(4, 7.7, 9, 11), box(5.6, 3.6, 10.7, 7), box(13.6, 4.9, 18, 8.1), box(11.6, 11, 16.6, 14.1), cercle(CX, CY, 3.0), box(10.75, 10, 11.65, 16),
         box(9.9, 1.4, 14.3, 4.5), box(5.2, 8, 7, 14.5), box(6, 10.9, 9.5, 12.5), box(11, 8.1, 19, 9.1)]
for r in (6.35, 5.3, 4.2):
    a = 3
    while a < 360:
        d = math.degrees(1.15 / r)
        q = affinity.scale(secteur(a, a + d, r - .4, r + .4).minimum_rotated_rectangle, .92, .92)
        if not any(q.intersects(b) for b in libre):
            v.batiment(q, '#e4d4ae')
        a += d
# remparts, porte, pont
v.forme(cercle(CX, CY, R + .22).difference(cercle(CX, CY, R - .22)), BLANC, 2.6)
for a in range(0, 360, 30):
    if a != 180:
        tour(v, *pol(a, R), .45)
v.forme(rect(CX - R - .4, CY - .5, .8, 1), '#eadbb4', 0)
tour(v, CX - R, CY - .85, .5); tour(v, CX - R, CY + .85, .5)
v.forme(rect(.4, CY - .5, 3.0, 1), '#eadbb4', 3)
# palais
v.forme(cercle(CX, CY, 2.5), '#eadbb4', 0); v.forme(cercle(CX, CY, 2.3), BLANC, 3)
v.forme(cercle(CX, CY - .85, .95), SOL, 3); v.forme(cercle(CX, CY - .85, .5), OR, 2.2)
# grands bâtiments
maison(v, rect(6.4, 4.0, 1.9, 1.1), '#e8c9a0'); maison(v, rect(15.1, 5.6, 2.0, 1.2), '#d9b27f'); v.forme(rect(16.2, 5.05, .35, .8), ENCRE, 1)
maison(v, rect(13.5, 11.4, 2, 1.1), '#d8b083')
# Front de mer
v.forme(cercle(*pol(134, R), .5), '#eadbb4', 2.6)
for a in (118, 125, 140, 147):
    v.batiment(affinity.scale(secteur(a, a + 5.5, R + 1, R + 1.8).minimum_rotated_rectangle, .95, .95), '#d6bd8c')
for a in (117, 128, 139, 150):
    v.forme(LineString([pol(a, R + 2.85), pol(a, R + 3.8)]).buffer(.16, cap_style='flat'), '#cdb486', 2)
for x, y, a in ((2.6, 2.0, -20), (18.4, 17.0, 10), (15.2, 17.9, -8)):
    bateau_simple(v, x, y, a)
# noms
T = 32
num(v, 1.75, 6.2, 1, T); nom(v, 1.75, 7.35, 'Pont', T)
num(v, 5.3, 8.6, 2, T); nom(v, 6.6, 9.75, 'Porte', T)
nom(v, 11.2, 9.4, 'Palais', T); num(v, 12.85, 6.55, 3, T)
num(v, 14.4, 6.2, 4, T); nom(v, 15.9, 7.55, 'Synode', T)
num(v, 9.15, 4.6, 5, T); nom(v, 7.9, 6.1, 'Délégations', T)
num(v, 12.65, 11.95, 6, T); nom(v, 14.1, 13.35, 'Auberges', T)
num(v, 3.3, 17.1, 7, T); nom(v, 3.3, 18.3, 'Front de mer', T)
note(v, 16.9, 1.1, 'Lac Rumare', 31)
# ce que les joueurs ne voient pas
grande_fleche(v, [(5.9, 10.4), (6.1, 12.9), (5.3, 14.0)], ROUGE, True, '10 8'); note(v, 8.0, 11.75, 'espionne', 31, True)
maison(v, rect(10.6, 2.0, 1.9, 1.0), '#d9b27f', mj=True)
num(v, 13.35, 2.65, 16, 32, mj=True); nom(v, 11.7, 3.85, 'Arsenal', 32, mj=True)

# ======================= Le palais, rez-de-chaussée =======================
p = Encart('Le rez-de-chaussée du palais', 15, 15, echelle=None, graine=2, exterieur=True)
X, Y = 7.5, 7.1
p.forme(rect(-1, -1, 17, 17), '#ece0bd', 0, dessous=True)
p.forme(cercle(X, Y, 6.75), SOL, 0)
p.forme(cercle(X, Y, 6.95).difference(cercle(X, Y, 6.6)), BLANC, 2.8)
for a in (20, 65, 115, 160, 215, 250, 290, 335):
    tour(p, *pol(a, 6.78, X, Y), .45)
p.forme(rect(.4, 4.75, 1.2, 1.1), SOL, 0); p.forme(rect(6.9, 13.4, 1.2, .9), SOL, 0)
p.forme(rect(2.1, 4.1, 4.4, 2.4), BLANC, 6); p.forme(rect(2.1, 6.5, 4.4, 2.4), BLANC, 6)
for q in (rect(1.95, 4.85, .3, .9), rect(6.35, 4.85, .3, .9), rect(3.1, 6.35, .9, .3)):
    p.forme(q, SOL, 2.4)
p.forme(cercle(10.2, 6.0, 2.75), BLANC, 6)
p.forme(rect(7.35, 4.9, .3, .9), SOL, 2.4)
p.forme(rect(4.3, 10.5, 6.4, 1.6), '#dcc79c', 4)
num(p, 2.95, 4.75, 8, 24); nom(p, 4.3, 5.75, 'Antichambre', 24)
num(p, 5.6, 7.2, 9, 24); nom(p, 4.3, 8.2, 'Greffier', 24)
num(p, 5.3, 11.3, 10, 24); nom(p, 8.0, 11.3, 'Écuries', 25)
nom(p, 10.2, 4.35, 'Tour\nd’Or Blanc', 23)
p.escalier(9.3, 5.95, 1.8, .8); note(p, 10.2, 7.2, 'salle des Sceaux\net étage', 22)
note(p, 7.4, 9.75, 'cour', 24)
grande_fleche(p, [(.1, 5.3), (1.5, 5.3)]); note(p, 1.45, 1.5, 'entrée', 24); p.trait([(1.1, 2.0), (.6, 4.8)], 2)
grande_fleche(p, [(7.5, 12.9), (7.5, 14.4)]); note(p, 8.75, 14.5, 'ville', 24)

# ======================= Le palais, sous-sol et étage =======================
d = Encart('Les caves et l’étage du palais', 13, 7.6, echelle=None, graine=9)
note(d, 3.3, .35, 'au sous-sol', 21); note(d, 9.5, .35, 'au premier étage', 21)
d.salle(cercle(3.3, 4.1, 2.6)); d.salle(rect(6.9, 1.6, 5.2, 4.6))
d.escalier(3.0, 1.85, .9, .9, 'v')
num(d, 3.3, 3.55, 11, 21); nom(d, 3.3, 4.55, 'Salle\ndes Sceaux', 21)
d.table(9.8, 2.1, 1.7, .9); d.etagere(7.2, 1.7, 1.9, .45)
num(d, 9.5, 3.85, 12, 21); nom(d, 9.5, 4.85, 'Cabinet de Daro', 20.5)
d.porte(9.5, 6.45, 'h', 1.1)

# ======================= Le Front de mer =======================
f = Encart('Le Front de mer', 13, 11, echelle=None, graine=12, exterieur=True)
f.eau(poly((-1, -1), (3.4, -1), (3.4, 12), (-1, 12)))
f.forme(rect(3.4, -1, 11, 14), '#efe2bf', 0, dessous=True)
f.route([(4.5, -1), (4.5, 12)], 1.2); f.route([(4.5, 3.2), (10.6, 3.2)], 1.1)
f.forme(rect(10.6, -1, .9, 14), BLANC, 3); f.forme(rect(10.5, 2.6, 1.1, 1.2), '#eadbb4', 3)
f.escalier(8.9, 2.65, 1.6, 1.1)
for y in (1.5, 5.3, 9.1):
    f.forme(rect(1.3, y, 2.1, .5), '#cdb486', 2.4)
bateau_simple(f, 1.9, 3.1, 0, .95); bateau_simple(f, 2.0, 7.0, 0, .95)
maison(f, rect(5.6, 5.2, 4.2, 1.9), '#e8c9a0'); maison(f, rect(5.6, 7.7, 4.2, 1.9), '#d9b27f')
f.batiment(rect(5.7, .3, 1.6, 1.5)); f.batiment(rect(7.6, .3, 1.6, 1.5))
num(f, 6.2, 6.15, 13, 21); nom(f, 8.3, 6.15, 'Gargote', 21)
num(f, 6.2, 8.65, 14, 21); nom(f, 8.2, 8.65, 'Caves', 21)
note(f, 7.3, 2.2, 'escalier', 20); note(f, 1.7, .5, 'lac', 22); note(f, 1.7, 8.4, 'quais', 21)
grande_fleche(f, [(11.8, 3.2), (12.7, 3.2)], l=4); note(f, 12.25, 2.45, 'ville', 20)
f.texte(12.2, 7.8, 'rempart', 21, italique=True, angle=-90)

# ======================= La province et les cinq chantiers =======================
q = Encart('La province de Cyrodiil', 14, 12.4, echelle=None, graine=21, exterieur=True)
mer = poly((-1, 8.2), (1.2, 8.6), (1.9, 10.2), (3.4, 11.2), (3.8, 14), (-1, 14))
lac = Polygon([pol(a, 2.75 + .15 * math.sin(a / 14), 7, 6.4) for a in range(0, 360, 8)])
sol_p = box(-1, -1, 15, 14).difference(unary_union([mer, lac]))
q.eau(mer); q.eau(lac)
q.forme(sol_p, '#ece8c4', 0, dessous=True)
for x, y, k in ((1.2, 2.2, 1.2), (2.7, 1.9, 1.4), (4.3, 2.1, 1.3), (9.6, 2.1, 1.3), (11.2, 1.9, 1.4), (12.8, 2.2, 1.2)):
    q.forme(poly((x - .75 * k, y), (x, y - 1.1 * k), (x + .75 * k, y)), SOL, 2.4)
    q.trait([(x, y - 1.1 * k), (x + .15 * k, y - .3 * k)], 1.6, amp=.01)
q.trait([(1.9, 9.6), (3.1, 7.8), (4.4, 6.5), (6.2, 6.3)], 3, '#6d5a3f', '7 7'); q.trait([(7.6, 3.4), (9.8, 3.7), (11.6, 4.5)], 3, '#6d5a3f', '7 7')
q.forme(cercle(7, 6.1, .85), BLANC, 3); q.forme(cercle(7, 6.1, .3), OR, 2)
for x, y in ((1.95, 9.55), (11.8, 4.55)):
    q.forme(rect(x - .22, y - .2, .44, .4), '#c9a06a', 2.4)
nom(q, 7, 7.45, 'Cité impériale', 22); nom(q, 3.1, 9.6, 'Anvil', 22); nom(q, 11.9, 5.3, 'Cheydinhal', 22)
note(q, 2.7, 2.8, 'monts Jerall', 21); note(q, 11.2, 9.0, 'lac Rumare', 21); q.trait([(10.0, 8.7), (9.2, 7.8)], 2)
note(q, .85, 11.6, 'mer', 21)
num(q, 7, 1.3, 15, 22, mj=True); nom(q, 7, 2.3, 'Fort', 22, mj=True)
num(q, 6.35, 4.5, 16, 20, mj=True); nom(q, 7.85, 4.5, 'Arsenal', 21, mj=True)
q.forme(cercle(5.35, 5.3, .32), SOL, 2.4, mj=True); num(q, 2.2, 4.5, 17, 22, mj=True); nom(q, 3.3, 4.5, 'Tour', 22, mj=True); q.trait([(3.95, 4.65), (5.0, 5.15)], 2.4, ROUGE, mj=True)
q.falaise([(6.0, 9.3), (7.0, 9.45), (8.0, 9.3)], 1, .4, mj=True); num(q, 6.1, 10.5, 18, 22, mj=True); nom(q, 7.6, 10.5, 'Prison', 22, mj=True)
num(q, 10.55, 6.6, 19, 22, mj=True); nom(q, 12.3, 6.6, 'Comptoir', 22, mj=True)

c = planche('La Cité impériale', 35.8, 38, [(v, 0, 0, 'La ville'), (p, 20.8, 0, 'Le rez-de-chaussée du palais'), (d, 20.8, 16.7, 'Les caves et l’étage du palais'),
                                              (q, 0, 20.8, 'La province de Cyrodiil'), (f, 20.8, 26, 'Le Front de mer')])

LEGENDE = [
    (1, 'Le pont', 'La seule entrée par la terre. Le groupe arrive par là dans l’après-midi.', False),
    (2, 'La porte', 'Caeso attend au pied d’une colonne avec une convocation. L’espionne aux gants fins suit le groupe à partir d’ici (Perception DD 13).', False),
    (3, 'Le palais', 'Au pied de la Tour d’Or Blanc. Serena et Daro reçoivent ici.', False),
    (4, 'L’atelier du Synode', 'Calara y plonge le fragment dans sa cuve. On le reconnaît à sa haute cheminée.', False),
    (5, 'Les délégations', 'Vedran habite ici, un peu au nord de la porte.', False),
    (6, 'Les auberges', 'Le groupe y dort. La dernière nuit, une lettre de Vaelor l’attend sur l’oreiller.', False),
    (7, 'Le Front de mer', 'Hors des remparts, derrière une petite porte. Silene y donne rendez-vous.', False),
    (8, 'L’antichambre', 'Caeso y interroge les personnages un par un. Les papiers de Fort Brisegrès sont chez lui.', False),
    (9, 'Le bureau du greffier', 'Tullus Adrio travaille ici. C’est lui qui vend la liste des visiteurs.', False),
    (10, 'Les écuries', 'Serena reçoit dehors, dans la cour, pendant qu’on selle les chevaux.', False),
    (11, 'La salle des Sceaux', 'Ronde et sans fenêtre, sous la tour. Serena et Daro s’y disputent devant le groupe.', False),
    (12, 'Le cabinet de Daro', 'Le conseiller y offre des poires et demande la tablette.', False),
    (13, 'La gargote', 'Silene est assise au fond, habillée en marchande de poisson.', False),
    (14, 'Les caves', 'On les loue à la semaine et personne ne pose de questions. L’espionne finit par les fouiller si on ne l’a pas semée.', False),
    (15, 'Le fort de Serena', 'Au pied des monts Jerall. Les murs sont bons, le toit est à refaire.', True),
    (16, 'L’arsenal de Daro', 'En pleine ville, contre le rempart nord.', True),
    (17, 'La tour de Calara', 'Une vieille tour de garde sur une île du lac.', True),
    (18, 'La prison de Silene', 'Creusée dans la falaise, au-dessus du lac. C’est humide et personne n’y va.', True),
    (19, 'Le comptoir de Vedran', 'Un comptoir fortifié près de Cheydinhal, à l’est.', True),
]
SIGNES = 'En rouge, ce que les joueurs ne voient pas. La mine inondée, si le groupe refuse tout le monde, se place où vous voulez à une journée de la ville.'
CIRCULER = 'Le premier soir, Caeso mène le groupe jusqu’à la salle des Sceaux. Ensuite les joueurs ont deux jours, avec quatre visites au plus, et vont où ils veulent.'
SCHEMA = schema(
    {'porte': (1, 0, 'Pont et porte\n(départ)'), 'anti': (1, 1, 'Antichambre\nde Caeso'), 'sceaux': (1, 2, 'Salle\ndes Sceaux'), 'auberge': (1, 3, 'L’auberge'),
     'serena': (0, 3, 'Écuries\nSerena'), 'daro': (2, 3, 'Cabinet\nDaro'), 'silene': (0, 4, 'Front de mer\nSilene'), 'calara': (1, 4, 'Synode\nCalara'), 'vedran': (2, 4, 'Délégations\nVedran')},
    [('porte', 'anti', 'le premier soir'), ('anti', 'sceaux', 'escalier'), ('sceaux', 'auberge', 'le lendemain'), ('auberge', 'serena', ''), ('auberge', 'daro', ''),
     ('auberge', 'silene', ''), ('auberge', 'calara', ''), ('auberge', 'vedran', '')], pas=(150, 108))
VUES = [
    ('La ville', 'Une île au milieu du lac. On arrive par le pont, à gauche.', (0, 0, 20, 19), [1, 2, 3, 4, 5, 6, 7, 16]),
    ('Le rez-de-chaussée du palais', 'On entre par la gauche, côté ville. L’escalier de la tour mène au sous-sol et à l’étage.', (0, 0, 15, 15), [8, 9, 10]),
    ('Les caves et l’étage du palais', 'La salle des Sceaux est au sous-sol, le cabinet de Daro au premier étage.', (0, -.2, 13, 7.6), [11, 12]),
    ('Le Front de mer', 'On descend de la ville par un escalier, à droite.', (0, 0, 13, 11), [13, 14]),
    ('Les cinq chantiers', 'Chaque allié propose un endroit pour construire le vaisseau. Les joueurs les découvrent au fil des visites.', (0, 0, 14, 12.4), [15, 16, 17, 18, 19]),
]
CARTES = {1: v, 2: p, 3: d, 4: f, 5: q}
