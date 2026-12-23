from encarts import *

ID = 'act-ii--quiet-work-and-sharp-teeth'
c = CarteEncarts('Val-aux-Gerbes et les environs', 36, 26, echelle='1 case = 8 pas environ (hameau)', graine=33, exterieur=True)

# --- canal (côté Sentinelle) et champs ---
c.eau(LineString([(-1, 3.2), (4.5, 3.0), (9.5, 3.4), (14.4, 3.1), (17.2, 1.9), (18.6, .4), (18.9, -1)]).buffer(.32))
c.eau(LineString([(9.3, 3.4), (9.3, 5.6)]).buffer(.14))
CH = [(rect(3.9, 4.3, 5.1, 3.6), 0), (rect(9.6, 4.3, 4.8, 3.6), 90), (rect(3.7, 8.3, 4.2, 4.6), 90), (rect(8.3, 8.3, 6.2, 4.6), 0),
      (rect(3.9, 13.3, 5.6, 4.4), 0), (rect(9.9, 13.3, 4.6, 3.6), 90), (rect(3.4, 18.1, 4.9, 4.2), 90), (rect(8.7, 18.1, 4.6, 5), 0), (rect(3.2, 22.7, 5.1, 2.6), 0)]
for g, a in CH:
    champ(c, poly(*[(x + c.r.uniform(-.12, .12), y + c.r.uniform(-.12, .12)) for x, y in list(g.exterior.coords)[:4]]), a, fond=c.r.choice(['#e6d79c', '#e9dca9', '#dfcf90']))
champ(c, poly((17.8, 21.3), (20.2, 21), (20.3, 25), (17.8, 25)), 90); champ(c, poly((22.8, 20.9), (26.7, 20.6), (26.7, 24.8), (22.9, 25)), 0)
champ(c, poly((15.8, 3.6), (20.4, 2.5), (20.4, 5), (15.8, 5.6)), -8)

# --- chemins ---
c.route([(21.4, 26.2), (21.6, 21), (21.4, 14.6)], .9)
c.route([(21.4, 11), (21.5, 9.2)], .6)
c.route([(20, 12.7), (17.9, 12.6), (17.4, 12.0), (17.3, 8.8)], .55)
c.route([(23, 13), (26.9, 12.6)], .55); c.route([(22.8, 11.6), (24.6, 9), (24.4, 5.4), (23, 2.4), (22.6, -.2)], .55)
c.route([(20.2, 14), (18.6, 15.8), (17.8, 17.4)], .55); c.route([(22.7, 14), (24.8, 16.6)], .5)
c.forme(cercle(21.4, 12.8, 1.95), '#eadbb4', 1.5, '#6d5a3f', dessous=True)

# --- maisons ---
FORT = '#c79f6c'
mira = rect(20.4, 7.3, 2.2, 1.6)
orsel, odran = rect(15.3, 11.8, 1.6, 1.8), rect(15.3, 8.9, 1.6, 1.7)
etable, grange = rect(15.3, 7.35, 1.6, 1.5), rect(15.0, 17.0, 2.5, 2.4)
for g in (mira, orsel, etable, grange):
    c.batiment(g, FORT)
c.masque.append(odran); c.forme(affinity.translate(odran, .1, .12), ENCRE, 0, opacite=.25); c.forme(odran, FORT, 2.4); c.forme(odran.buffer(-.2), '#d3ad7b', 1.2)
c.trait([(15.35, 10.65), (15.35, 11.75)], 1.6, tirets='3 5')
autres = [rect(24.9, 10.6, 1.6, 1.3), rect(25.2, 13.3, 1.5, 1.4), affinity.rotate(rect(23.0, 15.6, 1.5, 1.2), 25), rect(25.1, 17.1, 1.6, 1.3),
          rect(19.0, 17.0, 1.5, 1.6), rect(22.5, 18.2, 1.6, 1.3), rect(25.2, 7.2, 1.4, 1.5), affinity.rotate(rect(18.3, 14.7, 1.2, 1.2), 0)]
autres[-1] = rect(19.0, 19.2, 1.4, 1.1)
for g in autres:
    c.batiment(g)
for x, y in ((16.95, 12.7), (16.95, 9.8), (16.95, 8.1)):
    c.forme(rect(x - .1, y - .25, .2, .5), SOL, 1.5)
c.forme(rect(21.25, 8.8, .5, .2), SOL, 1.5); c.forme(rect(17.4, 17.7, .2, 1), SOL, 1.6)
c.forme(rect(15.2, 12.45, .18, .5), EAU, 1.3)
c.puits(21.4, 12.8, .55)
for x, y in ((15.6, 20.2), (16.4, 20.4), (16.9, 6.6)):
    c.tonneau(x, y)
chariot(c, 18.4, 18.9 - 3.3, 20)
gens(c, [(20.4, 13.6), (22.5, 12.1), (20.9, 11.5)])

# --- vanne ---
c.trait([(9.3, 2.85), (9.3, 3.95)], 5); c.trait([(8.95, 3.4), (9.65, 3.4)], 3)
c.texte(6.1, 2.35, 'canal (côté Sentinelle)', 14, italique=True)

# --- trajet, bosquet, arbres ---
c.trait([(3.1, 12.1), (15.0, 12.7)], 7, '#f3e9c8', dessous=True); c.trait([(3.1, 12.1), (15.0, 12.7)], 2.4, '#6d5a3f', '5 6', dessous=True, amp=.06)
c.texte(8, 11.75, 'tiges cassées', 14, italique=True)
c.masque.append(box(1.1, 12.9, 2.3, 14.0))
c.foret(poly((-.3, 7.6), (1.8, 8), (3.2, 10.2), (3.2, 14.6), (1.9, 17), (-.3, 17.4)), 1.05)
c.foret(poly((0, 0), (12, 0), (11, 1.4), (0, 1.9)), .8)
c.foret(poly((0, 18), (1.2, 18), (2.6, 21), (2.4, 25.6), (0, 26)), .8)
for x, y in ((18.4, 7.4), (18.7, 10), (23.6, 7.4), (14.3, 22.2), (15.6, 23.6), (16.6, 22.6), (14.2, 24.6), (26.3, 15.9), (20.2, 5.9), (26.2, 5.4), (25.6, 3.4), (20.6, .9), (19.6, 1.7), (22.9, 5.8)):
    c.arbre(x, y)

# --- numéros ---
c.numero(22.7, 23.6 - 3.3, 1); c.numero(22.45, 13.45, 2); c.numero(19.75, 8.2, 3)
c.numero(17.75, 13.5, 4); c.numero(17.95, 9.7, 5); c.numero(17.75, 7.9, 6); c.numero(18.1, 18.3, 7); c.numero(24.1, 14.0, 8)
c.numero(11.4, 10.4, 9); c.numero(1.7, 13.45, 10); c.numero(10.3, 2.4, 11)
c.texte(22.35, 24.6, 'vers la ville', 14, italique=True, angle=-90)

# --- réservé au MJ ---
pastille(c, 16.1, 8.1, 'A'); pastille(c, 16.1, 9.75, 'B'); pastille(c, 16.2, 18.7, 'B'); pastille(c, 10.6, 13.0, 'B')
for i, (x, y) in enumerate(((3.9, 11.2), (4.7, 12.9), (5.5, 11.3), (6.3, 13.0))):
    c.ennemi(x, y, 'P')
c.ennemi(4.7, 12.05, 'R')
c.fleche(13.4, 2.4, 12.5, 1.6, ROUGE, mj=True); c.texte(14.5, 1.0, 'ravin, à une demi-heure', 14, ROUGE, italique=True, mj=True)
c.fleche(23.6, 1.9, 23.4, .6, ROUGE, mj=True); c.texte(25.4, 1.2, 'vers la borne sept', 14, ROUGE, italique=True, mj=True)

# ======================= Encart : le col =======================
k = Encart('col', 8.0, 13.2, graine=4, exterieur=True)
k.forme(poly((-1, -1), (2.5, -1), (2.2, 3), (2.5, 7), (2.1, 11), (2.3, 14.5), (-1, 14.5)), '#cdb98a', 0, dessous=True)
k.forme(poly((9, -1), (5.4, -1), (5.3, 3), (5.0, 6.6), (5.5, 10), (5.4, 14.5), (9, 14.5)), '#cdb98a', 0, dessous=True)
k.route([(3.9, 14), (3.8, 10), (3.7, 6.5), (3.9, 3), (3.8, -.5)], 1.2)
k.route([(3.3, 9.9), (1.7, 8.8), (1.35, 6.4), (1.7, 3.6), (3.4, 2.4)], .4)
k.falaise([(5.4, -.2), (5.3, 3), (5.0, 6.6), (5.5, 10), (5.4, 13.5)], 1, .5)
k.falaise([(2.4, 1.6), (2.2, -.2)], 1, .4); k.falaise([(2.3, 13.5), (2.1, 11), (2.3, 10)], 1, .45)
k.falaise([(.75, 9.6), (.7, 6.4), (1.0, 3.0)], -1, .55)
for _ in range(26):
    k.rocher(k.r.uniform(2.75, 4.75), 6.3 + k.r.uniform(-.55, .55), k.r.uniform(.2, .42))
for x, y in ((6, 5.1), (6.2, 6.2), (5.9, 7.3), (6.6, 4.3), (6.9, 8.2), (7.2, 5.6), (7.2, 7.1)):
    k.rocher(x, y, k.r.uniform(.34, .5))
for y in (9.0, 10.5, 12.0):
    chariot(k, 3.85, y, 90)
for x, y in ((6.8, 1), (7.4, 2), (6.4, 2.4), (.6, 1.1), (1.3, .7), (7.2, 11.4), (6.5, 12.2), (.8, 12), (1.4, 12.6), (7.4, 10.2)):
    k.arbre(x, y, .36)
k.texte(3.75, 7.45, 'éboulement', 14, italique=True); k.texte(4.0, 12.85, 'trois chariots', 14, italique=True)
k.texte(1.62, 6.2, 'sentier de chèvres', 14, italique=True, angle=-90); k.texte(.36, 6.4, 'ravin', 14, italique=True, angle=-90)
k.texte(6.7, 9.2, 'pente', 14, italique=True); k.fleche(3.85, 1.5, 3.85, .5); k.texte(3.8, 1.9, 'chemin des mines', 14, italique=True)
k.ennemi(5.65, 5.65, 'M')
for x, y in ((6.6, 5.2), (6.75, 6.6), (5.5, 6.75), (6.5, 7.7)):
    k.ennemi(x, y, 'G')
pastille(k, 2.85, 12.0, 'D')
c.encart(k, 27.6, .3, '12. Le col fermé')

# ======================= Encart : la Lanterne sourde =======================
a = Encart('auberge', 8.0, 9.4, graine=6)
a.salle(rect(.9, .9, 6.2, 5.6)); a.porte(.65, 3.7, 'v', 1.3, 'double'); a.porte(7.35, 2.6, 'v', 1)
a.salle(rect(.9, 7, 2.6, 1.6)); a.porte(2.2, 6.75, 'h', .9)
a.forme(rect(2.3, 5.1, 3.2, .5), '#d9c59a', 1.8)
for x in (2.7, 3.5, 4.3, 5.1):
    a.forme(cercle(x, 4.8, .15), '#d9c59a', 1.3)
for x in (3, 3.6, 4.2, 4.8):
    a.tonneau(x, 6.15)
for x, y in ((2.6, 2.3), (4.4, 3.3), (2.6, 3.6)):
    a.forme(cercle(x, y, .42), '#d9c59a', 1.8)
    for q in range(4):
        a.forme(cercle(x + .62 * math.cos(q * 1.57 + .5), y + .62 * math.sin(q * 1.57 + .5), .14), SOL, 1.3)
a.feu(3.6, 1.35, .33)
a.table(6.2, 3.5, .6, .6); a.forme(cercle(5.95, 3.8, .14), SOL, 1.3)
a.escalier(4.7, .95, 2.3, 1.05); a.forme(rect(1.1, 7.2, .4, 1.2), '#d9c59a', 1.6)
a.texte(2.4, 7.95, 'cuisine', 13, italique=True); a.texte(3.9, 5.35, 'comptoir', 13, italique=True)
a.texte(5.65, 4.55, 'petite table', 13, italique=True, mj=True)
a.forme(rect(4.0, 7.35, 4.1, 1.35), '#efe3c4', 0); a.texte(5.95, 7.85, 'à gauche : la place\nà droite : la cour', 14, italique=True)
a.ennemi(5.85, 3.8, 'K'); pastille(a, 6.7, 1.75, 'C')
c.encart(a, 27.6, 15.1, '13. La Lanterne sourde (en ville)')

LEGENDE = [
    (1, 'Le chemin de la ville', 'Il arrive par le sud et s’arrête au puits.', False),
    (2, 'La place et le puits', 'Le centre du hameau, une vingtaine de pas de large.', False),
    (3, 'La maison de Mira Tilsen', 'La doyenne y reçoit le groupe. Plusieurs voisins dorment dans sa cuisine.', False),
    (4, 'La maison des Orsel', 'Le couple assassiné. Une seule pièce, au plancher arraché, avec une fenêtre sur les champs.', False),
    (5, 'La maison d’Odran Sel', 'La voisine des Orsel, de l’autre côté d’une petite cour. Son toit est plat.', False),
    (6, 'L’étable d’Odran', 'Collée à sa maison, côté nord.', False),
    (7, 'La grange commune', 'Les pillards ont ouvert son cadenas avec soin et y ont pris de la corde, de l’huile, des clous et deux poulies.', False),
    (8, 'Les autres maisons', 'Huit familles, réparties à l’est et au sud de la place.', False),
    (9, 'Les champs', 'Une centaine de pas de blé (Haltevoie) ou d’orge (Sentinelle). Une ligne de tiges cassées les traverse tout droit.', False),
    (10, 'Le bosquet', 'Les pillards partent de là chaque nuit.', False),
    (11, 'La vanne', 'Seulement si vous jouez du côté de Sentinelle. Quand on l’ouvre, le champ le plus proche est inondé et les pillards sont ralentis.', False),
    (12, 'Le col fermé', 'La troisième affaire. L’éboulement barre la route devant les chariots. Le sentier de chèvres le contourne par la gauche, au bord du ravin.', False),
    (13, 'La Lanterne sourde', 'La deuxième affaire, en ville. On entre par la place, le comptoir est à droite, la porte de derrière et la petite table sont au fond.', False),
    ('A', 'Le coffret', 'Les fragments dwemers sont sous la mangeoire de l’étable. Les pillards les ont cherchés chez les Orsel, dans la mauvaise maison.', True),
    ('B', 'Les postes d’embuscade', 'Trois endroits où se cacher : le toit d’Odran, la grange, ou le milieu du champ, sur le trajet des pillards.', True),
    ('C', 'La soupente de Kesta', 'Elle est sous l’escalier de l’auberge. Un loquet caché dans le montant de la porte de derrière ouvre le panneau.', True),
    ('D', 'La caisse du Thalmor', 'Elle est dans le troisième chariot, celui de queue.', True),
]
SIGNES = 'R : Ronvek. P : ses quatre pillards. M : la meneuse du col. G : les quatre gens du col, dix mètres au-dessus de la route. K : Kesta, le soir. Flèches rouges : le ravin où Odran a trouvé le métal, et la route de la borne sept.'
