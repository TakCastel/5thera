from encarts import *

ID = 'act-ii--city-of-paper-and-quiet-knives'
BEIGE, FORT = '#e4d3a8', '#c79f6c'
TERRE = '#6d5a3f'


class Ville(CarteEncarts):
    """Le plan entier porte quatre petits plans ; les vues d'écran ont chacune leur carte."""
    def svg(self, joueurs=False, cadre=True):
        return super().svg(joueurs) if cadre else Carte.svg(self, joueurs, False)


def num(k, x, y, n, r=22):
    """Pastille assez grosse pour une vue large."""
    k._add(f'<circle cx="{x * C:.1f}" cy="{y * C:.1f}" r="{r}" fill="{SOL}" stroke="{ENCRE}" stroke-width="3"/><text x="{x * C:.1f}" y="{y * C + r * .43:.1f}" font-family="{SERIF}" font-size="{r * 1.3:.0f}" font-weight="bold" fill="{ENCRE}" text-anchor="middle">{n}</text>')


def lettre(k, x, y, t, d=.5, taille=27):
    """Repère du MJ : une lettre rouge dans un carré."""
    k.forme(rect(x - d, y - d, 2 * d, 2 * d), SOL, 3, ROUGE, mj=True)
    k.texte(x, y, t, taille, ROUGE, gras=True, mj=True)


def ilot(k, x, y, w, h, fond=BEIGE):
    """Un pâté de maisons, sans détail."""
    k.masque.append(rect(x, y, w, h))
    k.forme(rect(x + .1, y + .12, w, h), ENCRE, 0, opacite=.2)
    k.forme(rect(x, y, w, h), fond, 1.8, TERRE if fond == BEIGE else ENCRE)


def rangee(k, x, y, w, h, n, sens='h'):
    for i in range(n):
        ilot(k, *((x + i * w / n, y, w / n - .1, h) if sens == 'h' else (x, y + i * h / n, w, h / n - .1)))


# ======================= La ville entière =======================
c = Ville('La grande ville', 48.6, 26.4, echelle=None, graine=21, exterieur=True)
X = 10
ENCEINTE = [(3, 2.6), (7, 1.4), (13, 1.4), (17, 2.6), (19, 7), (19, 17), (17, 21.4), (13, 22.6), (7, 22.6), (3, 21.4), (1, 17), (1, 7)]
c.route([(X, 26.6), (X, 22)], 1.4); c.route([(X, 2), (X, -.3)], 1.4)
c.forme(Polygon(ENCEINTE), '#efe2bf', 0, dessous=True)
RUES = [([(X, 23), (X, 14)], 1.4), ([(X, 10), (X, 1)], 1.4), ([(2, 7), (18, 7)], 1), ([(2.4, 12.2), (17.8, 12.2)], 1), ([(3, 18), (17, 18)], 1),
        ([(5.6, 7), (7.8, 10.2)], .9)]
for p, l in RUES:
    c.route(p, l)
c.forme(rect(7.4, 9.7, 5.2, 5), '#eadbb4', 2, TERRE, dessous=True)
c.puits(X, 11.3, .6)
for x, y in ((7.7, 9.95), (11.3, 9.95), (7.7, 14.05), (11.3, 14.05)):
    etal(c, x, y, 1, .45)
# pâtés de maisons
rangee(c, 4, 3.1, 5, 1.3, 4); rangee(c, 2.6, 5, 6.5, 1.3, 5)
rangee(c, 1.8, 13.1, 5.3, 1.4, 4); rangee(c, 13, 15.6, 5, 1.4, 4); rangee(c, 2.1, 15.6, 7, 1.4, 5)
rangee(c, 11, 15.6, 1.9, 1.4, 1); rangee(c, 3.2, 19, 5.9, 1.4, 4); rangee(c, 11, 19, 5.9, 1.4, 4)
# bâtiments importants
for q in ((12.9, 9.9, 2.3, 1.7), (4.6, 10.4, 2.4, 1.2), (3, 7.9, 2.2, 1.3), (15.6, 13.1, 2.6, 1.3)):
    ilot(c, *q, FORT)
# rempart
for i, (a, b) in enumerate(zip(ENCEINTE, ENCEINTE[1:] + ENCEINTE[:1])):
    if i in (1, 7):
        s = 1 if a[0] < b[0] else -1
        c.rempart([a, (X - s * .95, a[1])], .45); c.rempart([(X + s * .95, a[1]), b], .45)
    else:
        c.rempart([a, b], .45)
for x, y in ENCEINTE:
    c.forme(cercle(x, y, .5), '#cdbb92', 2.6)
for y in (1.4, 22.6):
    for s in (-1, 1):
        c.forme(rect(X + s * 1.1 - .4, y - .55, .8, 1.1), '#cdbb92', 2.6)
c.fleche(X, 25.6, X, 23.4); c.fleche(X, 1.6, X, .3)
gens(c, [(9.6, 23.9), (9.55, 24.5), (9.6, 25.1), (9.5, 25.6)])
for x, y in ((1.2, 3.4), (.9, 20.8), (19.2, 4.2), (19.1, 20.8), (3, 24.6), (17, 24.4), (4.6, .8), (18, 23.2)):
    c.arbre(x, y, .6)

V = 29
c.nom(12.9, 24.2, 'Porte du sud', V); num(c, 12.9, 25.35, 1)
c.nom(X, 13.1, 'Marché', V); num(c, 8.3, 11.4, 2)
c.nom(15.3, 9.2, 'Auberge', V); num(c, 14.1, 10.75, 3)
c.nom(3.3, 11, 'Lysa', V); num(c, 5.8, 11, 4)
c.nom(4.2, 9.75, 'Librairie', V); num(c, 4.1, 8.5, 5)
c.nom(15.9, 14.9, 'Dispensaire', V); num(c, 16.9, 13.7, 6)
c.forme(rect(11.2, 3.1, 5.6, 3), '#d9b98a', 2.6)
c.nom(13.9, 4.2, 'Quartier\ndu contact', V)
c.nom(13.6, .55, 'Porte du nord', V); num(c, 17, .75, 10)
c.texte(X, 19.4, 'Grande Rue', 25, italique=True, angle=-90)
# réservé au MJ
lettre(c, 16, 10.75, 'A'); lettre(c, 5.6, 12.75, 'B'); lettre(c, 2.4, 8.55, 'C')


# ======================= Les deux quartiers =======================
q = Encart('colline', 14, 9.4, graine=5, exterieur=True)
q.colline(9.2, 2.3, 4.1, 2.3)
q.route([(-.3, 5.8), (14.3, 5.8)], 1); q.route([(4.4, 5.8), (4.4, 9.7)], 1); q.route([(9.2, 5.8), (9.2, 3.4)], .7)
ilot(q, 7.2, 1.5, 4, 1.6, FORT); ilot(q, 1.4, 1.7, 2.6, 1.5, FORT); ilot(q, 9.9, 6.6, 2.4, 1.5, FORT)
rangee(q, .5, 3.8, 5.2, 1.2, 4); rangee(q, .3, 6.7, 3.3, 1.3, 2); rangee(q, 5.3, 6.7, 1.6, 1.3, 1)
q.nom(9.2, .7, 'Archives', 22); num(q, 9.2, 2.3, 8, 17)
q.nom(2.7, 1.1, 'Salle d’audience', 22); lettre(q, 2.7, 2.45, 'D', .42, 22)
q.nom(11.1, 8.65, 'Chez Marelle', 22); num(q, 11.1, 7.35, 9, 17)
q.nom(7.9, 8.55, 'Sera', 22); num(q, 7.9, 7.45, 7, 17); q.trait([(7.9, 7), (7.9, 6.1)], 2, amp=0)
q.texte(3.2, 5.8, 'rue des Relieurs', 22, italique=True)
q.forme(rect(8.88, 3.3, .64, 2), '#eadbb4', 0); q.texte(2.1, 9, 'vers le marché', 22, italique=True); q.fleche(4.4, 8.4, 4.4, 9.1)

p = Encart('port', 14, 9.4, graine=5, exterieur=True)
p.eau(poly((-1, -1), (15, -1), (15, 3), (12.6, 3), (12.6, 1.2), (11.9, 1.2), (11.9, 3), (6, 3), (6, 1.2), (5.3, 1.2), (5.3, 3), (-1, 3)))
p.route([(-.3, 6.9), (14.3, 6.9)], 1); p.route([(4.4, 6.9), (4.4, 9.7)], 1)
ilot(p, 5.2, 3.9, 2.9, 1.6, FORT); ilot(p, 10.4, 3.9, 2.6, 1.6, FORT)
rangee(p, .5, 4.4, 3.8, 1.5, 3); rangee(p, .3, 7.8, 3.3, 1.2, 2); rangee(p, 9.9, 7.8, 3.6, 1.2, 3)
bateau(p, 9, 2.1, 3.4)
p.texte(2.4, 1.6, 'la mer', 22, italique=True); p.texte(2.4, 3.6, 'le quai', 22, italique=True)
p.nom(9, .9, 'Bateau', 22); lettre(p, 8.8, 2.1, 'D', .42, 22)
p.nom(6.65, 6, 'Comptoir', 22); num(p, 6.65, 4.7, 8, 17)
p.nom(11.7, 6, 'Trois Jarres', 22); num(p, 11.7, 4.7, 9, 17)
p.nom(8.7, 8.9, 'Sera', 22); num(p, 8.7, 7.95, 7, 17); p.trait([(8.7, 7.5), (8.7, 7.2)], 2, amp=0)
p.fleche(4.4, 8.3, 4.4, 9.1); p.texte(6, 8.9, 'marché', 22, italique=True)

# ======================= Chez Marelle =======================
m = Encart('marelle', 14, 9.4, graine=8)
m.salle(rect(.7, 1, 1.4, 5)); m.salle(rect(4.4, 1, 5.6, 4.6)); m.salle(rect(10.5, 1, 2.8, 4.6)); m.salle(rect(4.4, 6.1, 8.9, 1.8))
m.forme(rect(2.65, .1, 1.2, 9.2), '#eadbb4', 1.6, TERRE)
m.porte(5.5, 5.85, 'h', 1); m.porte(10.25, 4.6, 'v', 1)
m.forme(rect(4.28, 2.6, .24, 1.3), SOL, 2.2)
m.escalier(10.9, 6.3, 2.2, 1.4)
m.table(6, 2.5, 2.4, 1.3)
m.forme(rect(8, .95, 1.1, .4), '#b98', 2)
m.lit(12.2, 1.3, .9, 1.7)
m.texte(3.25, 4.4, 'la rue', 22, italique=True, angle=-90)
m.texte(1.4, 3.5, 'balcon d’en face', 22, italique=True, angle=-90)
m.nom(7.7, 5.1, 'Réunion', 22); m.numero(9.3, 5, 9)
m.nom(11.9, 3.7, 'Chambre', 21); m.nom(7.4, 7, 'Palier', 22)
m.texte(10.2, 8.65, 'escalier de service', 22, italique=True); m.porte(13.5, 7, 'v', 1)
lettre(m, 9.45, 1.95, 'E', .42, 22)
m.piege(7.2, 3.15); m.texte(5.4, 5.2, 'Vaelor', 20, ROUGE, italique=True, mj=True)
m.texte(7.2, 2.1, 'Syllandil', 20, ROUGE, italique=True, mj=True); m.texte(6, 4.25, 'Marelle', 20, ROUGE, italique=True, mj=True)
m.texte(8.5, 4.25, 'Cassian', 20, ROUGE, italique=True, mj=True)

# ======================= Les Trois Jarres =======================
e = Encart('jarres', 14, 11.6, graine=9)
e.salle(rect(1.5, 1, 6, 4)); e.salle(rect(8, 1, 4.6, 4)); e.salle(rect(1.5, 5.5, 11.1, 4))
e.porte(2.6, 5.25, 'h', 1); e.porte(7.75, 3.9, 'v', 1); e.porte(7, 9.75, 'h', 1.8, 'double')
e.table(3.3, 2.5, 2.4, 1.2)
e.forme(rect(6, 3.75, .95, .95), '#cdb98a', 2.2); e.trait([(6, 4.22), (6.95, 4.22)], 1.6, amp=0)
e.forme(rect(6.3, 1.2, .8, .8), SOL, 2.4); e.forme(rect(6.5, 1.4, .4, .4), 'none', 1.6)
for x, y in ((8.2, 1.2), (8.9, 1.2), (11.9, 1.2), (11.9, 1.9), (1.7, 8.7), (2.4, 8.7), (1.7, 8), (11.9, 8.7), (11.2, 8.7), (11.9, 8)):
    e.caisse(x, y, .6)
e.nom(3.2, 1.45, 'Bureau', 22); e.numero(4.75, 1.4, 9)
e.nom(10.3, 3.3, 'Pièce voisine', 22); e.nom(7, 7.4, 'Grande salle', 22)
e.texte(4.6, 4.65, 'trappe', 22, italique=True); e.trait([(5.5, 4.55), (5.9, 4.4)], 1.8, amp=0)
e.texte(10.6, .35, 'tour à vent', 22, italique=True); e.trait([(9, .4), (6.9, 1.2)], 1.8, amp=0)
e.fleche(7, 11.2, 7, 10.1); e.texte(8.6, 11, 'la rue', 22, italique=True)
e.piege(4.5, 3.1)
e.texte(2.4, 4.7, 'Vaelor', 20, ROUGE, italique=True, mj=True); e.texte(2.8, 3.97, 'Marelle', 20, ROUGE, italique=True, mj=True); e.texte(4.8, 3.97, 'Cassian', 20, ROUGE, italique=True, mj=True); e.texte(4.5, 2.15, 'Syllandil', 20, ROUGE, italique=True, mj=True)

for k, x, y, t in ((q, 20.2, .5, 'À Haltevoie, le quartier est une colline'), (p, 34.6, .5, 'À Sentinelle, le quartier est un port'),
                   (m, 20.2, 12, 'Haltevoie : chez maître Marelle'), (e, 34.6, 12, 'Sentinelle : les Trois Jarres')):
    c.encart(k, x, y, t, .96)

LEGENDE = [
    (1, 'La porte du sud', 'On arrive ici. Oren Hale inscrit les voyageurs sur son registre.', False),
    (2, 'La place du marché', 'Le centre de la ville. Toutes les rues y mènent.', False),
    (3, 'La Lanterne sourde', 'L’auberge de Bren Kastor. Elle a une porte de derrière, sur une petite cour.', False),
    (4, 'La boutique de Lysa Venn', 'Elle rachète les objets volés, à moitié prix.', False),
    (5, 'La librairie de Nahla', 'Nahla arrange les rendez-vous. Le contact reçoit le groupe dans la pièce du fond.', False),
    (6, 'Le dispensaire de Mara', 'Maren Dusk y soigne les blessés et cache les gens qui en ont besoin.', False),
    (7, 'Le coin de rue de Sera', 'L’apprentie de Marelle attend là. Un homme la suit à trente pas.', False),
    (8, 'Là où travaille le contact', 'Les archives pour Celinne, à Haltevoie. Le comptoir pour Salim, à Sentinelle.', False),
    (9, 'Le lieu de la réunion', 'Chez Marelle à Haltevoie. À l’entrepôt des Trois Jarres à Sentinelle.', False),
    (10, 'La porte du nord', 'Elle mène à la montagne. On la prend à la fin du scénario suivant.', False),
    ('A', 'La cachette de la voleuse', 'Kesta dort sous l’escalier de l’auberge, près de la porte de derrière.', True),
    ('B', 'La sortie de Lysa', 'Une porte derrière un rideau, au fond de la boutique. Lysa la fait payer.', True),
    ('C', 'La cave de rechange', 'Le rendez-vous a lieu ici quand l’Attention a atteint 3.', True),
    ('D', 'L’interrogatoire', 'Une salle d’audience à Haltevoie, la cale d’un bateau à Sentinelle.', True),
    ('E', 'Le conduit de cheminée', 'Il laisse monter les voix jusqu’au grenier. On écoute de là-haut.', True),
]
SIGNES = 'La croix rouge est la liste de paiements, sur la table de la réunion.'
CIRCULER = 'On entre par le sud et tout part du marché. Le quartier du contact change avec la ville : une colline à Haltevoie, un port à Sentinelle.'
SCHEMA = schema(
    {'sud': (1, 0, 'Porte du sud\n(départ)'), 'marche': (1, 1, 'Marché'), 'lysa': (0, 1, 'Boutique\nde Lysa'), 'auberge': (2, 1, 'Auberge'),
     'lib': (0, 2, 'Librairie'), 'disp': (2, 2, 'Dispensaire'), 'quartier': (1, 2, 'Quartier\ndu contact'), 'reunion': (0, 3, 'Réunion'), 'nord': (2, 3, 'Porte du nord')},
    [('sud', 'marche', 'Grande Rue'), ('marche', 'lysa', ''), ('marche', 'auberge', ''), ('marche', 'lib', 'ruelle'), ('marche', 'disp', 'ruelle'),
     ('marche', 'quartier', ''), ('quartier', 'reunion', 'le soir'), ('quartier', 'nord', 'sortie')], pas=(150, 105))
VUES = [
    ('La ville', 'On arrive par le bas. La Grande Rue monte jusqu’au marché.', (.2, .05, 19.8, 26), [1, 2, 3, 4, 5, 6, 10, 'A', 'B', 'C']),
    ('Le quartier du contact à Haltevoie', 'C’est la colline des archives, au nord du marché.', (.1, .1, 13.9, 9.3), [7, 8, 9, 'D']),
    ('Le quartier du contact à Sentinelle', 'C’est le port, au nord du marché.', (.1, .1, 13.9, 9.3), [7, 8, 9, 'D']),
    ('La réunion à Haltevoie', 'Elle se tient au troisième étage. On peut l’écouter du palier, du balcon d’en face ou du grenier.', (.1, .1, 13.9, 9.3), [9, 'E']),
    ('La réunion à Sentinelle', 'Elle se tient dans le bureau. On peut l’écouter de la grande salle, par la trappe du plancher ou par la tour à vent.', (.4, 0, 13.6, 11.5), [9]),
]
CARTES = {2: q, 3: p, 4: m, 5: e}
