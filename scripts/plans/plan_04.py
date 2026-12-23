"""Murmures dans la grande ville. Le nord est en haut. La ville entière, la rue de Sera, puis les deux lieux
de réunion (on n'en joue qu'un) : chez Marelle à Haltevoie, les Trois Jarres à Sentinelle."""
from carte import *

ID = 'act-ii--city-of-paper-and-quiet-knives'
TERRE, BRUN, RUE = '#6d5a3f', '#6b5232', '#eadbb4'


def ilot(k, x, y, w, h, fond='#e4d3a8'):
    """Un pâté de maisons, sans détail."""
    k.masque.append(rect(x, y, w, h))
    k.forme(rect(x + .1, y + .12, w, h), ENCRE, 0, opacite=.2)
    k.forme(rect(x, y, w, h), fond, 1.6, TERRE)


def rangee(k, x, y, w, h, n):
    for i in range(n):
        ilot(k, x + i * w / n, y, w / n - .1, h)


def etal(k, x, y, w=1.1, h=.6):
    k.forme(rect(x, y, w, h), '#d9b98a', 1.6)
    for i in range(1, 4):
        k.trait([(x + w * i / 4, y), (x + w * i / 4, y + h)], 1.1, amp=0)


def soldat(k, x, y):
    k.ennemi(x, y, 'S', mj=False)


# ---------- La ville (vue du ciel) ----------
v = Carte('La grande ville', 17, 22, graine=21, exterieur=True)
X = 8.5
MUR = [(2.6, 1.6), (14.4, 1.6), (16.1, 5), (16.1, 15.6), (14.4, 19), (2.6, 19), (.9, 15.6), (.9, 5), (2.6, 1.6)]
v.forme(Polygon(MUR), '#efe2bf', 0, dessous=True)
v.route([(X, 22), (X, 13)], 1.3); v.route([(X, 9), (X, 6.4)], 1.1)
v.route([(1.3, 6.4), (15.7, 6.4)], .9); v.route([(1.3, 11), (15.7, 11)], .9); v.route([(1.6, 15.7), (15.4, 15.7)], .9)
v.forme(rect(5.8, 8.8, 5.4, 4.4), RUE, 2, TERRE, dessous=True)
for x, y in ((6, 9.05), (7.4, 9.05), (6, 12.3), (9.9, 12.3)): etal(v, x, y)
v.puits(X, 10.2, .5); v.nom(X, 11.5, 'Marché', 27)
F = '#c79f6c'
rangee(v, 2, 13.7, 5.6, 1.4, 4); rangee(v, 9.5, 13.7, 5.6, 1.4, 4)
rangee(v, 3, 16.6, 4.6, 1.4, 3); rangee(v, 9.5, 16.6, 4.6, 1.4, 3)
ilot(v, 1.4, 7.3, 1.1, 1.4)
ilot(v, 2.9, 7.3, 2.4, 1.4, F); v.nom(4.1, 9.3, 'Nahla', 26); v.texte(4.1, 10, 'libraire', 24, italique=True)
ilot(v, 2.2, 11.75, 2.2, 1.2, F); v.nom(3.3, 13.35, 'Lysa', 26)
ilot(v, 11.6, 8.9, 2.4, 1.5, F); v.nom(13.2, 7.55, 'La Lanterne', 25); v.nom(13.2, 8.25, 'sourde', 25)
ilot(v, 13.2, 11.75, 2.3, 1.2, F); v.nom(13.8, 13.4, 'Maren', 26)
v.route([(X, 6.4), (X, 4.9)], 1.1)
rangee(v, 3.2, 2, 10.8, 1.1, 6); rangee(v, 1.9, 4.8, 5.8, 1, 3); rangee(v, 9.3, 4.8, 5.9, 1, 3)
v.nom(X, 3.95, 'Quartier du contact', 27)
for a, b in zip(MUR, MUR[1:]):
    if a[1] == b[1] == 19:
        v.rempart([a, (X + .95, 19)], .5); v.rempart([(X - .95, 19), b], .5)
    else:
        v.rempart([a, b], .5)
for x, y in MUR[:-1]: v.forme(cercle(x, y, .5), '#cdbb92', 2.4)
for s in (-1, 1): v.forme(rect(X + s * 1.1 - .4, 18.5, .8, 1.1), '#cdbb92', 2.4)
v.fleche(X, 21.6, X, 19.9)
v.nom(12, 20.4, 'Porte du sud', 26)
v.texte(X, 16.4, 'Grande Rue', 24, italique=True, angle=-90)
v.nom(12.2, 6.4, 'Sera', 25, mj=True)
for x, y in ((.8, 1.2), (16.2, 1.6), (.8, 20.6), (2.2, 21.2), (15.9, 20.9), (8.4, .6), (4.6, .7), (12.6, .6)): v.arbre(x, y, .5)

# ---------- La rue de Sera (1 case = 3 m) ----------
s = Carte('La rue de Sera', 14, 12, graine=6, exterieur=True)
s.forme(rect(0, 4.6, 14, 2.4), RUE, 1.6, TERRE, dessous=True); s.forme(rect(2.5, 0, 1.7, 4.7), RUE, 0, dessous=True)
s.forme(rect(6.6, 6.9, 1.3, 5.1), RUE, 0, dessous=True)
s.batiment(rect(-.4, .3, 2.7, 4)); s.batiment(rect(4.4, .3, 5, 4)); s.batiment(rect(9.7, .3, 4.7, 4))
s.batiment(rect(-.4, 7.3, 6.8, 4.2)); s.batiment(rect(8.1, 7.3, 6.3, 4.2))
s.forme(rect(4.25, 1.4, .3, 1), BRUN, 2)
s.nom(6.9, 1.9, 'Chez Marelle', 23)
s.nom(4.3, 5.2, 'Sera', 24)
etal(s, 11, 4.75, 2.2, .7); s.texte(12, 3.7, 'poissonnier', 22, italique=True)
s.ennemi(12, 6, 'H', mj=False); s.texte(10.2, 6, 'l’homme', 23, ROUGE, gras=True)
s.texte(7.25, 9.6, 'ruelle', 22, italique=True, angle=-90)
s.fleche(1.8, 6.2, .5, 6.2); s.texte(4, 6.25, 'vers le marché', 22, italique=True)

# ---------- Chez Marelle, troisième étage ----------
m = Carte('Chez Marelle', 15, 13, graine=8)
m.forme(rect(2.4, 0, 2, 13), RUE, 1.6, TERRE)
m.batiment(rect(-1, .8, 1.75, 8.6))
m.salle(rect(.8, 2.6, 1.4, 4.6)); m.texte(1.5, 4.9, 'balcon d’en face', 22, italique=True, angle=-90)
m.texte(3.4, 6.6, 'rue des Relieurs', 22, italique=True, angle=-90)
soldat(m, 3.4, 1.5); m.texte(3.4, 2.2, 'soldat', 22, ROUGE, italique=True); soldat(m, 3.4, 11); m.texte(3.4, 11.7, 'soldat', 22, ROUGE, italique=True)
m.salle(rect(5, 1.5, 5.6, 6)); m.salle(rect(11.1, 1.5, 3.1, 6)); m.salle(rect(5, 8, 9.2, 2.2))
m.porte(6.2, 7.75, 'h', 1.1); m.porte(12.6, 7.75, 'h', 1.1); m.porte(10.85, 6.3, 'v', 1.1)
m.forme(rect(4.86, 3.6, .28, 1.5), '#c6dbe0', 2.2)
m.forme(rect(7.2, 1.42, 1.5, .5), '#a98a60', 2.2); m.feu(7.95, 1.75, .18)
m.nom(9, 7, 'Réunion', 24); m.texte(7.95, .75, 'cheminée vers le grenier', 22, italique=True)
m.table(6.6, 3.7, 2.4, 1.2); m.forme(cercle(7.8, 4.3, .2), '#f0c75e', 1.8)
for x, y in ((7.8, 3.4), (8.6, 5.2), (7, 5.2)): m.forme(cercle(x, y, .22), '#d9c59a', 1.6)
m.nom(7.8, 2.75, 'Syllandil', 22, mj=True); m.nom(9, 5.85, 'Marelle', 22, mj=True); m.nom(6.5, 5.85, 'Cassian', 22, mj=True); m.nom(6.35, 6.85, 'Vaelor', 22, mj=True)
m.lit(13.1, 1.8, .9, 1.7); m.nom(12.65, 4.6, 'Chambre', 22)
m.nom(7.4, 9.1, 'Palier', 24)
m.escalier(10.8, 8.2, 3.2, 1.8); m.texte(11.7, 11, 'escalier de service', 22, italique=True)
m.texte(10.4, 11.9, 'la sixième marche grince', 22, italique=True)

# ---------- Les Trois Jarres ----------
j = Carte('Les Trois Jarres', 14, 16, graine=9)
j.eau(rect(-1, -1, 16, 2.5)); j.forme(rect(-1, 1.5, 16, 1.5), RUE, 1.6, TERRE)
j.texte(7, .75, 'la mer', 22, italique=True); j.texte(4, 2.25, 'le quai', 22, italique=True)
j.salle(rect(1, 3.6, 6.6, 4.7)); j.salle(rect(8.1, 3.6, 4.9, 4.7)); j.salle(rect(1, 8.8, 12, 4.6))
j.porte(2.1, 8.55, 'h', 1.1); j.porte(7.85, 7, 'v', 1.1); j.porte(11.7, 8.55, 'h', 1.1); j.porte(10.5, 3.35, 'h', 1.1)
j.porte(7, 13.65, 'h', 2.2, 'double')
j.forme(rect(1.7, 3.46, 1.4, .28), '#c6dbe0', 2.2)
j.forme(rect(6.2, 3.8, 1.2, 1.2), SOL, 2.4); j.forme(rect(6.5, 4.1, .6, .6), '#a98a60', 1.6)
j.texte(6.75, 5.35, 'tour\nà vent', 22, italique=True)
j.table(2.7, 5.1, 2.4, 1.1); j.forme(cercle(3.9, 5.65, .2), '#f0c75e', 1.8)
for x, y in ((3.9, 4.8), (4.6, 6.5), (3.2, 6.5)): j.forme(cercle(x, y, .22), '#d9c59a', 1.6)
j.nom(3.9, 4.2, 'Syllandil', 22, mj=True); j.nom(5.3, 7.05, 'Marelle', 22, mj=True); j.nom(2.6, 7.05, 'Cassian', 22, mj=True); j.nom(2.2, 7.85, 'Vaelor', 22, mj=True)
j.nom(5.6, 7.85, 'Bureau', 24)
j.nom(10.5, 6, 'Réserve', 23)
for x, y in ((8.3, 7.5), (12.3, 5.1), (12.3, 7.4), (1.2, 12.6), (1.9, 12.6), (1.2, 11.9), (12.3, 12.6), (11.6, 12.6), (12.3, 11.9), (9.2, 9), (8.5, 9)): j.caisse(x, y, .6)
j.nom(8, 10.5, 'Grande salle', 24); j.texte(8, 11.5, 'porteurs', 22, italique=True)
j.forme(rect(3.6, 9.4, 1.2, 1.2), '#cdb98a', 2.2); j.trait([(3.6, 10), (4.8, 10)], 1.6, amp=0); j.texte(4.2, 11.2, 'trappe', 22, italique=True)
j.fleche(7, 15.3, 7, 14.2); j.texte(8.4, 14.8, 'la rue', 22, italique=True); soldat(j, 3.6, 14.6); soldat(j, 11.2, 14.6)
for x in (3.6, 11.2): j.texte(x, 15.35, 'soldat', 22, ROUGE, italique=True)

PLANS = [
    dict(cle='ville', carte=v, titre='La grande ville', phrase='On arrive par le bas, et la Grande Rue monte jusqu’au marché. À Haltevoie, le quartier du contact est une colline. À Sentinelle, c’est le port.'),
    dict(cle='sera', carte=s, titre='La rue de Sera', phrase='Sera est au coin de sa rue. L’homme qui la suit fait semblant de choisir un poisson, à trente pas d’elle.'),
    dict(cle='marelle', carte=m, titre='Chez Marelle au troisième étage', phrase='La réunion se tient dans la grande pièce, autour de la lampe. Le grenier est juste au-dessus. Les deux soldats sont en bas, dans la rue.'),
    dict(cle='jarres', carte=j, titre='L’entrepôt des Trois Jarres', phrase='La réunion se tient dans le bureau, au fond, autour de la lampe. La tour à vent est sur le toit, juste au-dessus. Les deux soldats gardent la rue.'),
]
