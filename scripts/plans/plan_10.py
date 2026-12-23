"""La Marche du colosse d'airain. Le nord est en haut partout. Au bastion, la porte est au sud et la falaise au nord :
les plans de la salle commune et de la cale gardent les portes et les escaliers de la vue d'ensemble."""
from carte import *

ID = 'act-iii--the-rumor-of-walk-brass'
BOIS, LAITON, PIERRE = '#d9c59a', '#d9b878', '#cdbb92'

# ---------- L'auberge du pont ----------
p = Carte('L’auberge du pont', 16, 17, graine=12, exterieur=True)
fl = LineString([(5.4, -1), (5.9, 4), (5.5, 8), (6.0, 12.5), (5.6, 18)])
p.eau(fl.buffer(2.0, cap_style='flat'))
p.route([(-.5, 10.6), (3.4, 10.6)], 1.3)
p.route([(8.1, 10.6), (12, 10.6), (16.5, 11.4)], 1.3)
p.route([(11.2, 10.4), (11.2, 8.6)], 1)
p.forme(rect(3.2, 9.75, 5.1, 1.7), PIERRE, 3)
for y in (9.95, 11.25):
    p.trait([(3.2, y), (8.3, y)], 1.6, amp=.01)
# le pied du géant, dans le fleuve, contre le pont
pied = Polygon([(4.3, 3.2), (6.9, 3.2), (7.3, 5.2), (7.5, 7.6), (6.9, 8.9), (4.5, 8.9), (3.9, 7.6), (4.0, 5.2)]).buffer(.25)
p.forme(affinity.translate(pied, .2, .25), ENCRE, 0, opacite=.25)
p.forme(pied, LAITON, 3.4)
for y in (7.1, 8.0):
    p.trait([(3.85, y), (7.6, y)], 1.8, amp=.01)
for x in (4.9, 5.75, 6.6):
    p.trait([(x, 8.0), (x, 9.05)], 1.8, amp=.01)
p.rouage(5.65, 3.95, .75, 12)
p.nom(5.7, 5.45, 'Le pied\ndu géant', 26)
# la famille et sa charrette
p.forme(rect(4.7, 10.2, 1.3, .8), BOIS, 2.2); p.trait([(6, 10.4), (6.6, 10.4)], 2); p.trait([(6, 10.8), (6.6, 10.8)], 2)
for x in (4.95, 5.75):
    for y in (10.12, 11.08):
        p.forme(rect(x - .16, y - .07, .32, .14), ENCRE, 1)
p.nom(5.7, 12.35, 'La famille', 24); p.texte(5.7, 13.05, 'et sa charrette', 23, italique=True)
p.nom(2.0, 9.3, 'Le pont', 24)
# l'auberge
p.batiment(poly((9.7, 4.4), (14.6, 4.4), (14.6, 8.4), (9.7, 8.4)))
p.forme(rect(10.7, 8.2, 1.0, .35), '#6b5232', 2)
p.nom(12.15, 5.5, 'L’auberge', 27)
p.batiment(rect(12.6, 1.6, 2.4, 1.6)); p.texte(13.8, 3.65, 'écurie', 23, italique=True)
p.nom(11.5, 9.45, 'Le groupe et Livia', 23)
p.texte(5.6, 15.2, 'le fleuve', 26, italique=True, angle=-90)
p.fleche(2.2, 12.2, .7, 12.2); p.texte(1.7, 12.85, 'Anvil', 24, italique=True)
p.fleche(13.4, 12.6, 14.9, 12.6); p.texte(13.6, 13.3, 'Skingrad', 24, italique=True)
for g in (rect(0, 0, 3.0, 7.6), rect(0, 14, 3.1, 3), rect(8.6, 14.3, 7.4, 2.7), rect(8.7, 0, 3.2, 3)):
    p.foret(g, .6)

# ---------- La chapelle de Skingrad ----------
h = Carte('La chapelle', 14, 17, graine=6)
h.salle(rect(1.5, 1, 11, 12.4))
h.salle(poly((4.6, 1.05), (5.4, .3), (8.6, .3), (9.4, 1.05)))
h.porte(7, 13.65, 'h', 1.7, 'double')
h.forme(rect(5.5, 1.5, 3, 1.0), BOIS, 2.4); h.nom(7, 3.15, 'Autel', 24)
h.forme(rect(9.0, 2.6, .9, .8), '#6b5232', 2.2); h.nom(11.1, 3.0, 'Tronc', 24)
for y in (4.9, 6.7, 8.5, 10.3):
    h.forme(rect(4.3, y, 2.0, .55), BOIS, 1.8); h.forme(rect(7.7, y, 2.0, .55), BOIS, 1.8)
h.texte(8.7, 9.65, 'bancs', 22, italique=True)
for y in (4.5, 7.2, 9.9, 12.2):
    h.colonne(3.6, y, .3); h.colonne(10.4, y, .3)
h.nom(2.55, 5.5, 'Le\ngroupe', 21)
h.texte(2.5, 8.5, 'coin\nsombre', 21, italique=True); h.texte(11.5, 8.5, 'coin\nsombre', 21, italique=True)
h.ennemi(8.3, 3.9, 'V'); h.texte(7.2, 4.35, 'Vaelor', 23, ROUGE, gras=True, mj=True)
h.fleche(7, 15.8, 7, 14.4); h.texte(7, 16.3, 'la rue', 23, italique=True)
for x in (4.6, 9.4):
    h.ennemi(x, 14.9, 'S')
h.texte(11.55, 14.95, 'deux soldats', 21, ROUGE, italique=True, mj=True)

# ---------- Le bastion vu d'en haut ----------
b = Carte('Le bastion', 17, 19.3, graine=31)
b.falaise([(0, 1.3), (3, 1.1), (6.5, 1.35), (11, 1.1), (14, 1.3), (17, 1.15)], 1, .8)
b.texte(8.5, .45, 'falaise', 25, italique=True)
b.salle(rect(1, 2, 10.6, 4.4)); b.porte(8.5, 6.65, 'h', 1.5, 'double')      # salle commune
b.salle(rect(12.1, 2, 3.9, 2.1)); b.salle(rect(12.1, 4.3, 3.9, 2.1))        # les deux petites pièces
b.porte(11.85, 3.05, 'v', .9); b.porte(11.85, 5.35, 'v', .9)
b.texte(14.1, 3.05, 'petite pièce', 24, italique=True); b.texte(14.1, 5.35, 'petite pièce', 24, italique=True)
b.escalier(1.2, 2.15, 1.7, 1.1); b.texte(2.4, 3.75, 'vers la\ncale', 24, italique=True)
b.escalier(9.6, 2.15, 1.8, 1.1); b.texte(10.2, 3.75, 'vers le\nbureau', 24, italique=True)
b.nom(6.3, 3, 'Salle commune', 28); b.table(4.6, 4.3, 3.4, .9)
b.salle(rect(5, 6.9, 7, 9))                                      # cour
b.nom(8.5, 7.8, 'Cour', 30)
b.forme(rect(6.1, 8.6, 4.8, 5.6), '#dcc79c', 3)
for i in range(1, 10):
    b.trait([(6.1 + .48 * i, 8.6), (6.1 + .48 * i, 14.2)], 1, '#b59d6c', amp=.01)
b.nom(8.5, 10.4, 'Panneaux', 27); b.texte(8.5, 11.2, 'le navire est\nen dessous', 24, italique=True)
b.puits(11.3, 15.2, .45)
b.salle(rect(1, 6.9, 3.5, 4.3)); b.porte(4.75, 9, 'v', 1.4, 'double'); b.nom(2.75, 7.8, 'Forge', 27); b.feu(1.7, 10.2, .5)
b.forme(rect(2.6, 9.4, .9, .55), '#6b5232', 2)
b.salle(rect(1, 11.7, 3.5, 4.2)); b.porte(4.75, 13.8, 'v', 1.6, 'double'); b.nom(2.75, 12.5, 'Écurie', 27)
for y in (13.4, 14.2, 15):
    b.trait([(1, y), (2.6, y)], 2.4, amp=.01)
b.paille(3.4, 15.2)
b.salle(rect(12.5, 6.9, 3.5, 9)); b.porte(12.25, 10, 'v', 1.3); b.nom(14.25, 7.8, 'Cuisine', 27); b.feu(15.3, 9.2, .5)
b.table(13.3, 10, 1.8, .9)
b.escalier(12.8, 14, 1.7, 1.2); b.texte(14.25, 12.7, 'chambres\nau-dessus', 24, italique=True)
b.porte(8.5, 16.15, 'h', 2.0, 'double'); b.fleche(8.5, 18.4, 8.5, 17); b.nom(10.7, 17.4, 'La porte', 27)

# ---------- La salle commune et les deux petites pièces ----------
s = Carte('La salle commune', 16, 13, graine=9)
s.salle(rect(1, 1.4, 9.3, 9))
s.salle(rect(10.8, 1.4, 4.2, 4.2)); s.salle(rect(10.8, 5.8, 4.2, 4.6))   # cloison mince entre les deux
s.porte(10.55, 3.5, 'v', 1.1); s.porte(10.55, 8, 'v', 1.1)
s.escalier(1.1, 1.5, 1.9, 1.5); s.texte(2.2, 3.6, 'vers la\ncale', 23, italique=True)
s.escalier(8.2, 1.5, 2.0, 1.4); s.texte(9.0, 3.6, 'bureau\nd’Irius', 23, italique=True)
s.forme(rect(4.2, 1.45, 2.6, .8), PIERRE, 2.4); s.feu(5.5, 1.75, .4); s.texte(5.5, 2.75, 'cheminée', 23, italique=True)
s.nom(5.5, 4.7, 'Ra’zzir', 25); s.forme(cercle(5.5, 3.85, .3), BOIS, 1.8)
s.table(2.6, 6.3, 5.8, 1.5); s.nom(5.5, 7.05, 'La grande table', 25)
s.forme(rect(2.6, 5.6, 5.8, .35), BOIS, 1.6); s.forme(rect(2.6, 8.15, 5.8, .35), BOIS, 1.6)
s.nom(12.9, 2.5, 'Le guetteur', 24); s.forme(rect(12.3, 3.5, 1.4, .5), BOIS, 1.8)
s.nom(12.9, 7, 'La soldate', 24); s.forme(rect(12.3, 8, 1.4, .5), BOIS, 1.8)
s.texte(12.9, 4.95, 'mur mince', 23, italique=True)
s.porte(7.6, 10.65, 'h', 1.5, 'double'); s.fleche(7.6, 12.3, 7.6, 11.3); s.texte(9.1, 11.9, 'la cour', 24, italique=True)

# ---------- La cale ----------
k = Carte('La cale', 14, 18.5, graine=22)
k.salle(rect(1, 2.8, 12, 14.2))
k.salle(rect(1.5, 1, 1.9, 1.85)); k.escalier(1.6, 1.1, 1.7, 1.6, 'v'); k.texte(7.3, 1.6, 'escalier de la salle commune', 21, italique=True)


def demi(t):
    return 2.0 * (min(1, t / .34) ** .6) * (1 - .45 * max(0, (t - .8) / .2) ** 2)


X, Y, L, n = 7, 3.9, 10.4, 40
g = Polygon([(X - demi(i / n), Y + L * i / n) for i in range(n + 1)] + [(X + demi(i / n), Y + L * i / n) for i in range(n, -1, -1)])
for y in (6.6, 9.4, 12.6):
    for a, z in ((1, X - 1.9), (X + 1.9, 13)):
        k.trait([(a, y), (z, y)], 3, '#6d5a3f', '3 5', amp=0)
k.forme(affinity.translate(g, .2, .22), ENCRE, 0, opacite=.25)
k.forme(g, LAITON, 3); k.forme(g.buffer(-.25), '#ead3a0', 1.3)
for i in range(3, 20):
    d = demi(i / 20) - .25
    k.trait([(X - d, Y + L * i / 20), (X + d, Y + L * i / 20)], 1, '#b59d6c', amp=.01)
for x, y, q in ((6.1, 6.7, .32), (8.0, 10.9, .38), (6.3, 12.4, .3)):
    k.gravats(x, y, .1); k.forme(cercle(x, y, q), ENCRE, 1.6, opacite=.75)
k.nom(7, 8.4, 'La vieille\ncoque', 25)
for x in (3.9, 9.6):
    k.forme(rect(x, 7.1, .55, 5.0), '#e6d2a2', 1.8)
    for j in range(1, 7):
        k.trait([(x, 7.1 + .72 * j), (x + .55, 7.1 + .72 * j)], 1.2, amp=0)
k.texte(3.25, 9.6, 'échafaudage', 21, italique=True, angle=-90)
k.texte(11.6, 6.0, 'chaînes', 22, italique=True)
k._add(f'<circle cx="{10.9 * C:.0f}" cy="{12.2 * C:.0f}" r="8" fill="#e9b64a" stroke="{ENCRE}" stroke-width="2"/>'); k.texte(11.8, 11.65, 'lampe', 21, italique=True)
k.nom(3.1, 15.1, 'Irius', 24)
k.forme(cercle(7, 16.35, .42).difference(cercle(7.22, 16.25, .38)), '#fbf6e8', 1.8)
for i in range(7):
    k.trait([(7.8 + .22 * i, 16.1), (7.8 + .22 * i, 16.65)], 1.8, amp=.01)
k.nom(7, 17.75, 'Lune à la craie', 23)
k.salle(rect(11.2, 14.5, 1.8, 2.5)); k.forme(rect(11.0, 14.5, 2.0, .18), ENCRE, 1); k.forme(rect(11.0, 14.5, .18, .8), ENCRE, 1); k.forme(rect(11.0, 16.2, .18, .8), ENCRE, 1)
k.forme(rect(11.05, 15.3, .1, .9), SOL, 1.8)
k.forme(rect(11.8, 15.4, .8, .6), '#8f8f8a', 2.2); k.nom(11.6, 14.0, 'Coffret', 23)

PLANS = [
    dict(cle='pont', carte=p, titre='L’auberge du pont', phrase='Le groupe sort de l’auberge et regarde vers l’ouest. La lune rouge est de ce côté-là, derrière le géant.'),
    dict(cle='chapelle', carte=h, titre='La chapelle de Skingrad', phrase='Il n’y a qu’une porte, en bas. Le groupe attend dans le noir, derrière les colonnes, et il voit tout ce qui se passe près du tronc.'),
    dict(cle='bastion', carte=b, titre='Le bastion', phrase='On entre par le bas. Il faut traverser la cour pour aller partout, et le navire est caché dessous.'),
    dict(cle='salle', carte=s, titre='La salle commune du bastion', phrase='On vient de la cour, en bas. Les deux petites pièces sont côte à côte, à droite.'),
    dict(cle='cale', carte=k, titre='La cale sous la cour', phrase='L’escalier arrive en haut du plan. Le navire pend à ses chaînes, et la lune d’Irius est dessinée sur le mur du fond.'),
]
