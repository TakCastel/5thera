"""La dernière nuit. Le nord est en haut, comme sur les plans des chapitres 13 et 14 : le vaisseau au sud, puis le
couloir, l'observatoire, le puits et la salle du Pylône. Dans la salle, l'arche est au sud et l'encoche à l'est."""
from carte import *

ID = 'act-iv--resolution-activation-or-failure'
PIERRE, LAITON, VERRE, CENDRE, FER = '#d8c8a2', '#d9b878', '#c6dbe0', '#e0c3a4', '#8f8571'


def pt(x, y, r, deg):
    a = math.radians(deg)
    return x + r * math.cos(a), y + r * math.sin(a)


# ---------- Le pied de la colonne ----------
s = Carte('La salle du Pylône', 15, 17.5, graine=15)
X, Y = 7.5, 7.5
s.salle(cercle(X, Y, 7)); s.salle(rect(X - 1.3, 14, 2.6, 5))
for r in (3.75, 3.35):
    s.forme(cercle(X, Y, r).difference(cercle(X, Y, r - .24)), PIERRE, 2)
for a in (150, 205, 235, 305, 335):
    s.trait([pt(X, Y, 2.3, a), pt(X, Y, 6.6, a)], 9, '#f1d58a', amp=0)
    s.trait([pt(X, Y, 2.3, a), pt(X, Y, 6.6, a)], 3, '#b07a1e', amp=0)
s.forme(cercle(X, Y, 2.3), VERRE, 3.2); s.forme(cercle(X, Y, 1.9), 'none', 1.2)
s.nom(X, Y, 'Pylône', 28)
# le siège, dos à la colonne
s.forme(rect(X - .95, Y + 2.15, 1.5, 1.35), PIERRE, 2.6)
s.forme(rect(X - .95, Y + 2.15, 1.5, .35), '#a08a60', 2.2)
for u in (X - .95, X + .27): s.forme(rect(u, Y + 2.15, .28, 1.35), '#b89f73', 2.2)
# l'étau, à droite du siège quand on le regarde depuis l'arche
E = X + 1.75
s.forme(rect(E - .75, Y + 3.0, 1.5, .4), FER, 2.4)
for k in (1, -1):
    s.forme(poly((E + k * .75, Y + 3.0), (E + k * .75, Y + 2.2), (E + k * .3, Y + 2.2), (E + k * .16, Y + 2.4), (E + k * .3, Y + 2.6), (E + k * .16, Y + 2.8), (E + k * .3, Y + 3.0)), FER, 2.4)
# l'encoche et le fragment
s.forme(rect(X + 2.05, Y - .25, .4, .5), ENCRE, 1.4); s.cristal(X + 2.75, Y, .42)
s.nom(X - 2.6, Y + 5.0, 'Siège', 26); s.trait([(X - 2.1, Y + 4.55), (X - .7, Y + 3.6)], 2, amp=0)
s.nom(X + 2.7, Y + 5.0, 'Étau', 26); s.trait([(X + 2.5, Y + 4.55), (E + .1, Y + 3.5)], 2, amp=0)
s.nom(X + 5.35, Y - .25, 'Encoche', 23); s.texte(X + 5.35, Y + .4, 'le fragment', 22, italique=True)
s.trait([(X + 3.2, Y), (X + 4.0, Y)], 2, amp=0)
s.nom(X - 5.35, Y + .75, 'Vaelion', 24)
s.texte(X, Y - 5.4, 'rayons', 22, italique=True)
s.texte(X - 5.0, Y - .9, 'anneaux', 22, italique=True)
s.nom(X + 2.9, 15.9, 'Arche', 24); s.fleche(X, 15.2, X, 16.6); s.texte(X - 3.2, 15.9, 'vers le puits', 22, italique=True)

# ---------- Du Pylône au vaisseau ----------
v = Carte('Du Pylône au vaisseau', 15, 22.4, echelle='', graine=21)
A = 7.5
v.forme(rect(-1, 17.4, 17, 6), CENDRE, 0, dessous=True)
v.trait([(-1, 17.4), (16, 17.4)], 3, dessous=True)
v.salle(cercle(A, 3.1, 2.6)); v.salle(rect(A - .6, 5.4, 1.2, 1.2))
v.salle(cercle(A, 7.9, 1.55))
v.salle(rect(A - .55, 9.2, 1.1, 1.4))
v.salle(cercle(A, 12.5, 2.35))
v.salle(rect(.7, 11.3, 3.9, 2.4)); v.porte(4.88, 12.5, 'v', .8)
v.salle(rect(10.4, 11.3, 3.9, 2.4)); v.porte(10.12, 12.5, 'v', 1.4, 'ouverte')
v.salle(rect(A - .6, 14.6, 1.2, 2.7)); v.porte(A, 17.4, 'h', 1.2, 'double')
# la salle du Pylône
v.forme(cercle(A, 2.7, .85), VERRE, 2.6); v.forme(rect(A - .3, 3.5, .6, .4), PIERRE, 2)
v.nom(A, 4.55, 'Pylône', 24)
v.nom(12.4, 2.6, 'Salle du\nPylône', 24); v.trait([(11, 3), (10.2, 3)], 1.8, amp=0)
v.nom(2.9, 3.1, 'Vaelion', 23); v.trait([(4.1, 3.1), (5.1, 3.1)], 1.6, amp=0); v.forme(cercle(5.25, 3.1, .15), ENCRE, 1)
# le puits
for r, o in ((1.5, .15), (1.05, .18), (.6, .22)): v.forme(cercle(A, 7.9, r), '#6d5a3f', 0, opacite=o)
v.nom(A, 7.9, 'Puits', 24)
v.porte(A, 10.0, 'h', 1, 'ronde'); v.nom(11, 9.7, 'Porte ronde', 23); v.trait([(9.1, 9.8), (8.2, 10)], 1.6, amp=0)
v.nom(A, 11.6, 'Observatoire', 22)
v.nom(A, 13.3, 'Larethil', 23)
for x in (1.25, 1.95, 2.65, 3.35, 4.05):
    v.trait([(x, 11.4), (x, 12.55)], 1.6, amp=0); v.forme(affinity.scale(cercle(x, 11.97, 1), .24, .42), '#d9c59a', 1.6)
v.nom(2.65, 13.05, 'Jazhira', 23); v.nom(2.65, 14.5, 'Dortoir', 24)
for x in (10.9, 11.7, 12.5, 13.3): v.cristal(x + .15, 11.85, .3)
v.forme(rect(11, 12.65, 2.7, .6), '#8a6f4e', 2)
v.nom(12.35, 14.5, 'Serre', 24)
v.texte(9.95, 15.9, 'couloir', 22, italique=True); v.texte(4.9, 15.9, 'ça monte', 22, italique=True); v.fleche(6.45, 15.4, 6.45, 16.5)
v.nom(10.6, 18.15, 'Porte sous\nla cendre', 23)
# dehors
W, Z = 7.8, 20.7
v.forme(Polygon([(W + a, Z + b) for a, b in ((-4.3, 0), (-3.2, -.7), (-1.6, -1), (.8, -1.1), (3.2, -.9), (3.9, -.5), (3.9, .5), (3.2, .9), (.8, 1.1), (-1.6, 1), (-3.2, .7))]), '#d3ab62', 2.8)
v.forme(affinity.scale(cercle(W, Z, 1), 3.5, .75), '#ecd9ac', 1.4)
v.nom(W, Z, 'L’Espoir de Cyrodiil', 24)
v.fleche(3.1, 18.6, 1.0, 18.6); v.nom(3.4, 19.3, 'Épave à une heure', 22)

PLANS = [
    dict(cle='colonne', carte=s, cadre=(0, .1, 15, 17), titre='La salle du Pylône après la bataille', phrase='Quand on entre par l’arche, on a devant soi le siège et l’étau, l’un à côté de l’autre. Le fragment brille encore dans son encoche, à droite de la colonne.'),
    dict(cle='chemin', carte=v, cadre=(0, .1, 15, 22.3), titre='De la salle du Pylône au navire', phrase='C’est le chemin du retour : on remonte le puits, on traverse l’observatoire et on suit le couloir jusqu’à la cendre. Vaelion, Larethil et Jazhira sont placés là où les joueurs les trouvent au début de la nuit.'),
]
