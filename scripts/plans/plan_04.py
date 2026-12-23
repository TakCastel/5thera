from encarts import *

ID = 'act-ii--city-of-paper-and-quiet-knives'
c = CarteEncarts('La grande ville (Haltevoie ou Sentinelle)', 36, 26, echelle=None, graine=21, exterieur=True)

ENCEINTE = [(4.2, 2.3), (9, 1.3), (14, 1.3), (19.2, 2.6), (21.6, 7.2), (21.7, 14), (19.8, 19.6), (14.6, 22), (8.6, 22), (3, 19.8), (1.3, 14), (1.5, 7)]
ville = Polygon(ENCEINTE)
X = 11.6  # axe de la Grande Rue

# --- routes et rues ---
c.route([(X, 26.2), (X, 22)], 1.3)
c.route([(X, 1.3), (X - .3, .4), (X - 1, -.3)], 1.1)
c.forme(ville, '#efe2bf', 0, dessous=True)
RUES = [
    ([(X, 22), (X, 14.4)], 1.1),                     # Grande Rue
    ([(X, 9.6), (X, 1.4)], .9),                      # vers la porte du nord
    ([(9.6, 9.8), (7.2, 7.6), (5.2, 5.2)], .7),      # Nahla
    ([(5.2, 5.2), (X, 5.2), (19.3, 5.9)], .8),       # rue des Relieurs
    ([(9.2, 12.4), (5.6, 12.6), (2.6, 12.2)], .65),  # ruelle de Lysa
    ([(5.6, 12.6), (5.4, 17.6), (X, 18.3)], .65),
    ([(14, 13.4), (17.6, 13.6), (20.4, 13.2)], .65), # ruelle du dispensaire
    ([(17.6, 13.6), (17, 18.2), (X, 18.3)], .65),
    ([(14, 10), (17.4, 8.8), (19.3, 5.9)], .65),
    ([(5.2, 5.2), (3.4, 8.6), (2.6, 12.2)], .6),
    ([(17.4, 8.8), (20.4, 13.2)], .55),
]
for p, l in RUES:
    c.route(p, l)
place = rect(9.1, 9.5, 5, 5)
c.forme(place, '#eadbb4', 1.8, '#6d5a3f', dessous=True)

# --- bâtiments repérés ---
FORT = '#c79f6c'
auberge = Polygon([(14.35, 10.55), (16.2, 10.55), (16.2, 12.6), (14.35, 12.6)])
cour = rect(16.3, 11.2, 1.15, 1.4)
lysa = rect(7.65, 10.85, 1.2, 1.1)
nahla = affinity.rotate(rect(5.35, 7.35, 1.15, 1.5), -43)
dispensaire = unary_union([rect(18.6, 11.1, 2.3, 1.1), rect(19.2, 10.6, .95, 2.05)])
colline = Point(17, 3.45).buffer(1)
archives = unary_union([rect(15.4, 2.95, 3, .8), rect(15.4, 2.95, .8, 1.35), rect(17.6, 2.95, .8, 1.35)])
marelle = rect(17.2, 6.35, 1.2, 1.15)
face = rect(15.6, 6.2, 1.1, 1.1)
audience = rect(13.2, 3.2, 1.35, .95)
special = [auberge, cour, lysa, nahla, dispensaire, marelle, face, audience]
reserve = special + [place.buffer(.1), box(14.7, 2, 19.2, 5.05), LineString(ENCEINTE + ENCEINTE[:1]).buffer(.55),
                     cercle(7.0, 11.1, .5), cercle(8.25, 7.35, .5), cercle(15.2, 13.2, .45), cercle(18, 10.6, .55), cercle(18.95, 7.1, .5),
                     cercle(4.6, 9.4, .7), box(12.9, 5, 14.2, 6)]
c.colline(16.9, 3.65, 2.35, 1.5)
maisons(c, RUES, ville.buffer(-.45), reserve)
for g in special:
    if g is cour:
        c.forme(g, SOL, 1.6); c.tonneau(17.1, 11.5)
    else:
        c.batiment(g, FORT if g is not face and g is not audience else '#dcc79c')
c.batiment(archives, FORT)
c.forme(cercle(19.68, 11.65, .3), SOL, 1.6)

c.batiment(rect(4.0, 9.45, 1.1, .85))
etal(c, 9.55, 4.87, .8, .38)
# --- la place ---
for x, y in ((9.5, 9.9), (11.0, 9.9), (12.6, 9.9), (9.5, 13.6), (12.6, 13.6), (9.5, 11.6), (9.5, 10.8)):
    etal(c, x, y, 1, .5)
c.puits(X, 12, .55)
gens(c, [(10.9, 11.1), (12.9, 11), (13.2, 12.6), (10.8, 13.4), (12.4, 11.2)])

# --- enceinte, tours, portes ---
def mur(a, b):
    c.rempart([a, b], .42)
i = ENCEINTE
mur((X + .95, 22), i[7]); mur((X - .95, 22), i[8])
mur((X + .8, 1.3), i[2]); mur((X - .8, 1.3), i[1])
for a, b in zip(i, i[1:] + i[:1]):
    if (a, b) not in ((i[1], i[2]), (i[7], i[8])):
        mur(a, b)
for x, y in i:
    c.forme(cercle(x, y, .52), '#cdbb92', 2.4); c.forme(cercle(x, y, .3), '#dccca4', 1.2)
for y, e in ((22, 1.02), (1.3, .87)):
    for s in (-1, 1):
        c.forme(rect(X + s * e - .38, y - .55, .76, 1.1), '#cdbb92', 2.4)
    c.trait([(X - e + .4, y - .3), (X + e - .4, y - .3)], 2, amp=0); c.trait([(X - e + .4, y + .3), (X + e - .4, y + .3)], 2, amp=0)

# --- devant la porte du sud ---
c.table(X + .62, 23.0, .8, .45)
gens(c, [(X + 1.75, 23.2)] + [(X - .12 + .22 * (k % 2), 23.25 + .42 * k) for k in range(7)] + [(X - .3, 25.3)])
champ(c, poly((1, 22.6), (6.2, 23.2), (6, 25.6), (.8, 25.6)), 4)
champ(c, poly((16.8, 23.2), (22, 21.6), (22.2, 25.6), (16.6, 25.6)), -8)
c.batiment(rect(7.4, 23.7, 1.5, .95)); c.batiment(rect(14.4, 24.3, 1.3, .9))
c.foret(poly((0, 0), (8, 0), (3.2, 1.6), (.4, 6.4), (0, 6.4)))
c.foret(poly((13, 0), (22.3, 0), (22.3, 5.6), (20, 1.7), (14, .5)))
c.foret(poly((0, 15.8), (.6, 15.8), (2.3, 20.6), (4, 21.6), (0, 22)))
c.foret(poly((22.2, 15), (22.6, 21), (20.8, 20.6)))
for x, y in ((8.6, 25.3), (9.6, 25.2), (15.9, 23.4)):
    c.arbre(x, y)

# --- textes et numéros ---
c.texte(X, 16.3, 'Grande Rue', 15, italique=True, angle=-90)
c.texte(7.9, 5.2, 'rue des Relieurs', 13, italique=True)
c.texte(16.9, 4.65, 'colline des archives (Haltevoie)', 13, italique=True)
c.numero(X + 1.75, 24.15, 1)
c.numero(X + .1, 13.75, 2)
c.numero(15.2, 13.2, 3)
c.numero(7.0, 11.1, 4)
c.numero(8.25, 7.35, 5)
c.numero(18, 10.6, 6)
c.numero(13.6, 5.35, 7)
c.numero(14.95, 2.55, 8)
c.numero(18.95, 7.1, 9)
c.numero(X + 1.7, .55, 10)

# --- réservé au MJ ---
pastille(c, 16.88, 12.25, 'A')
c.fleche(7.6, 11.65, 6.75, 12.3, ROUGE, mj=True); pastille(c, 6.25, 12.6, 'B')
pastille(c, 4.75, 9.0, 'C')
pastille(c, 13.88, 3.68, 'D')
c.ennemi(10.75, 5.35, 'T'); c.ennemi(16.4, 5.55, 'T'); c.ennemi(18.4, 5.7, 'T')

# ======================= Encart : le quartier nord de Sentinelle =======================
p = Encart('port', 12.6, 6.5, graine=5, exterieur=True)
p.eau(poly((-1, -1), (14, -1), (14, 2.6), (9.9, 2.6), (9.9, 1.0), (9.1, 1.0), (9.1, 2.6), (5.4, 2.6), (5.4, 1.0), (4.6, 1.0), (4.6, 2.6), (2.6, 2.6), (1.5, 1.7), (-1, 1.4)))
p.route([(4.6, 6.6), (4.6, 5.2)], .7); p.route([(-.2, 5.1), (13, 5.1)], .7)
p.route([(1.6, 5.1), (1.5, 3.6), (.6, 2.6), (-.4, 2.2)], .6)
p.route([(2.2, 3.05), (13, 3.05)], .6)
p.route([(8.5, 3.05), (8.5, 5.1)], .5)
comptoir, trois = rect(5.3, 3.5, 2.3, 1), rect(9.7, 3.45, 1.35, 1.25)
maisons(p, [([(0, 5.1), (12.6, 5.1)], .7), ([(2.2, 3.05), (12.6, 3.05)], .6)], box(.1, 3.3, 12.5, 6.4),
        [comptoir, trois, cercle(4.75, 3.95, .5), cercle(9.15, 4.1, .45), cercle(1.4, 4.2, .9), cercle(2.75, 3.95, .55), box(4.1, 5, 5.1, 6.6), cercle(8.5, 4.1, .3), LineString([(1.6, 5.1), (1.5, 3.6), (.6, 2.6)]).buffer(.4)])
p.batiment(comptoir, FORT); p.batiment(trois, FORT)
bateau(p, 3.7, 1.75, 1.9, 90); bateau(p, 7.2, 2.0, 3); bateau(p, 11.6, 1.95, 2.2, 180)
p.texte(7.3, .75, 'la mer', 16, italique=True)
for x in (5.0, 9.5):
    for y in (1.5, 2.1):
        p.trait([(x - .35, y), (x + .35, y)], 1.1, amp=0)
for x, y in ((8.2, 2.68), (10.2, 2.7)):
    p.caisse(x, y, .35)
p.forme(rect(.95, 3.3, .3, .55), '#cdbb92', 2); p.forme(rect(1.85, 3.0, .3, .55), '#cdbb92', 2)
p.numero(2.75, 3.95, 10); p.numero(6.6, 5.1, 7); p.numero(4.75, 3.95, 8); p.numero(9.15, 4.1, 9)
p.ennemi(5.75, 5.1, 'T'); p.ennemi(10.2, 5.1, 'T'); p.ennemi(11.5, 3.05, 'T')
pastille(p, 11.6, 1.95, 'D')
c.encart(p, 23, .3, 'À Sentinelle, le quartier nord est un port')

# ======================= Encart : chez Marelle =======================
m = Encart('marelle', 12.6, 7.2, graine=8)
m.salle(rect(.5, 1, 1.3, 4)); m.trait([(1.6, 1), (1.6, 5)], 1.4)
m.salle(rect(4, .9, 4.4, 3.6)); m.salle(rect(8.9, .9, 3, 3.6)); m.salle(rect(4, 5, 7.9, 1.4))
m.forme(rect(2.15, -.2, 1.45, 8), '#eadbb4', 0)
for x in (2.15, 3.6):
    m.trait([(x, -.2), (x, 7.4)], 1.6, '#6d5a3f', '9 6')
m.texte(2.88, 3, 'rue des Relieurs', 14, italique=True, angle=-90)
m.porte(5.0, 4.75, 'h', 1); m.porte(8.65, 3.2, 'v', 1)
m.forme(rect(3.88, 1.9, .24, 1.3), SOL, 1.8)
m.escalier(9.9, 5.1, 1.9, 1.2); m.texte(5.2, 5.95, 'palier', 14, italique=True)
m.table(5.6, 1.9, 1.7, 1); m.forme(cercle(7, 2.15, .1), '#e9b949', 1.4)
for x, y in ((6, 1.6), (6.9, 1.6), (6, 3.2), (6.9, 3.2)):
    m.forme(cercle(x, y, .17), '#d9c59a', 1.4)
m.etagere(4.15, 1.0, 1.3, .32); m.forme(rect(7.0, .9, 1, .3), '#b99', 1.6)
m.etagere(11.45, 1.1, .35, 2.2); m.lit(9.1, 1.1, .8, 1.5); m.table(10, 3.75, 1.2, .55)
m.texte(6.2, 3.95, 'troisième étage', 13, italique=True)
m.texte(1.0, 3, 'balcon d’en face', 14, italique=True, angle=-90)
m.texte(8.2, 5.7, 'escalier de service', 13, italique=True)
m.ennemi(6, 1.35, 'S'); m.ennemi(6.9, 3.3, 'C'); m.ennemi(6, 3.3, 'M'); m.ennemi(5.0, 4.25, 'V')
m.piege(6.55, 2.55); pastille(m, 7.5, 1.6, 'E')
m.trait([(11.48, 5.4), (11.48, 6.0)], 5, ROUGE, mj=True, amp=0)
c.encart(m, 23, 8.35, '9. À Haltevoie : chez maître Marelle')

# ======================= Encart : l'entrepôt des Trois Jarres =======================
e = Encart('jarres', 12.6, 7.6, graine=9)
e.salle(rect(3.2, .6, 3.6, 2)); e.salle(rect(7.3, .6, 2.2, 2)); e.salle(rect(3.2, 3.1, 6.3, 3.9))
e.porte(4.0, 2.85, 'h', .9); e.porte(7.05, 1.9, 'v', .8); e.porte(6.35, 7.25, 'h', 1.6, 'double')
e.table(4.5, 1.0, 1.4, .75); e.forme(cercle(5.65, 1.2, .1), '#e9b949', 1.4)
e.etagere(9.05, .8, .3, 1.5); e.caisse(7.5, .75); e.caisse(8.1, .75)
e.forme(rect(5.75, 1.85, .7, .6), '#cdb98a', 1.6); e.trait([(5.75, 2.15), (6.45, 2.15)], 1.2, amp=0)
for y in (3.6, 4.7, 5.8):
    e.colonne(5.1, y, .15); e.colonne(7.6, y, .15)
for x, y in ((3.4, 3.5), (3.4, 4.1), (4, 3.5), (8.7, 3.3), (8.7, 3.9), (8.1, 3.3), (3.4, 6.2), (4, 6.2)):
    e.caisse(x, y)
for x, y in ((8.9, 5.6), (8.4, 5.9), (8.9, 6.2), (3.7, 5.1), (3.7, 5.6)):
    e.tonneau(x, y)
gens(e, [(6.1, 4.2), (6.7, 5.2), (5.8, 6.1), (7, 6.3)])
e.texte(6.35, 4.75, 'grande salle', 14, italique=True)
e.trait([(6.15, 1.0), (10, .9)], 1.2); e.forme(rect(5.95, .8, .4, .4), 'none', 1.8)
e.forme(rect(9.95, .5, 2.7, 1.2), '#efe3c4', 0); e.texte(10.1, .9, 'tour à vent,\nsur le toit', 13, italique=True, ancre='start')
e.forme(rect(0, 1.4, 2.4, 1.3), '#efe3c4', 0); e.trait([(2.4, 2.35), (5.75, 2.35)], 1.2); e.texte(2.25, 1.9, 'monte-charge\n(trappe)', 13, italique=True, ancre='end')
e.fleche(1.2, 5.3, 1.2, 4.1); e.texte(1.2, 5.65, 'vers le quai', 14, italique=True); e.fleche(11.4, 4.6, 11.4, 5.8); e.texte(11.4, 4.25, 'vers la rue', 14, italique=True)
e.ennemi(4.65, .95, 'S'); e.ennemi(5.75, 1.6, 'C'); e.ennemi(4.6, 1.75, 'M'); e.ennemi(3.6, 1.5, 'V'); e.piege(5.2, 1.35)
c.encart(e, 23, 17.1, '9. À Sentinelle : l’entrepôt des Trois Jarres')

LEGENDE = [
    (1, 'La porte du sud', 'Oren Hale y inscrit les voyageurs sur son registre. La Grande Rue monte de là jusqu’à la place.', False),
    (2, 'La place du marché', 'Le centre de la ville, avec sa fontaine et ses étals. Toutes les rues y mènent.', False),
    (3, 'La Lanterne sourde', 'L’auberge de Bren Kastor. L’entrée donne sur la place, la porte de derrière sur une petite cour.', False),
    (4, 'La boutique de Lysa Venn', 'Elle rachète les objets volés, à moitié prix. On entre du côté du marché.', False),
    (5, 'La librairie de Nahla', 'Dans une rue étroite au nord-ouest. Le contact y reçoit le groupe, dans l’arrière-boutique.', False),
    (6, 'Le dispensaire de Mara', 'Maren Dusk y soigne les blessés et cache ceux qui en ont besoin. Il est tout contre le rempart.', False),
    (7, 'Le coin de rue de Sera', 'L’apprentie de Marelle attend là, à quelques maisons de chez son maître. L’homme qui la suit est à trente pas.', False),
    (8, 'Là où travaille le contact', 'Les archives, sur leur colline, pour Celinne (Haltevoie). Le comptoir du quai pour Salim (Sentinelle).', False),
    (9, 'Le lieu de la réunion', 'La maison de Marelle à Haltevoie, l’entrepôt des Trois Jarres à Sentinelle. Un petit plan détaille chacun des deux.', False),
    (10, 'La porte du nord', 'Elle mène vers la montagne. Elle ne sert qu’au départ, à la fin du scénario 5, et le Thalmor peut y attendre le groupe.', False),
    ('A', 'La cachette de la voleuse', 'Une soupente sous l’escalier de l’auberge, derrière un panneau, juste à côté de la porte de derrière. Kesta y dort.', True),
    ('B', 'La sortie de derrière de Lysa', 'Cachée par un rideau au fond de la boutique, elle donne sur la ruelle de l’ouest. Lysa la fait payer.', True),
    ('C', 'La cave de rechange', 'Le contact y déplace le rendez-vous si l’Attention a atteint 3.', True),
    ('D', 'Le lieu de l’interrogatoire', 'Pour la scène « Face à l’inquisiteur » : une salle d’audience à côté des archives (Haltevoie), ou la cale d’un bateau à quai (Sentinelle).', True),
    ('E', 'Le conduit de cheminée', 'Il laisse monter les voix jusqu’au grenier, juste au-dessus de la pièce. On peut s’y installer pour écouter.', True),
]
SIGNES = 'T : soldat du Thalmor en civil. Sur les deux petits plans de la réunion, S : Syllandil, V : Vaelor, M : Marelle, C : Cassian Vel. Croix rouge : la liste de paiements, près de la lampe. Trait rouge dans l’escalier de service : la sixième marche, celle qui craque.'
