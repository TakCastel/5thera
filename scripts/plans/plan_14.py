from gros import *

ID = 'act-iv--the-aetherius-pylon'
c = CarteTel('La salle du Pylône d’Aetherius', 30, 19.4, echelle='1 case = 2 m (le puits est raccourci)', graine=14)
PIERRE, LAITON, VERRE, OR = '#d8c8a2', '#d9b878', '#c6dbe0', '#d6a23a'

# ================= Le puits, vu de côté =================
G, D = 3.2, 9.6
pal = [poly((G - .1, 3.6), (G + 2.7, 3.6), (G + 2.3, 4.05), (G - .1, 4.5)),
       poly((D + .1, 9.6), (D - 2.7, 9.6), (D - 2.3, 10.05), (D + .1, 10.5)),
       poly((D + .1, 15.4), (D - 3.2, 15.4), (D - 2.8, 15.85), (D + .1, 16.4))]
c.salle(rect(G, 1.2, D - G, 16.6).difference(unary_union(pal)))
c.salle(rect(.7, 2.0, 2.6, 1.6)); c.salle(rect(D - .1, 13.7, 2.1, 1.7))
c.texte(1.35, 4.5, 'depuis la\ncoupole', 19, italique=True); c.fleche(1.0, 2.8, 2.5, 2.8)
c.forme(rect(G - .16, 1.95, .34, 1.66), PIERRE, 2.6)
c.num(4.15, 1.85, 1); c.nom(6.25, 1.85, 'Porte ronde')
c.forme(cercle(4.15, 3.12, .4), PIERRE, 2.2); c.trait([(3.75, 3.12), (4.55, 3.12)], 1.8, amp=0); c.trait([(4.15, 2.72), (4.15, 3.52)], 1.8, amp=0)
c.num(5.3, 3.12, 2); c.nom(7.6, 3.1, 'Premier palier\net volant', 20)
for y, s in ((5.6, 1), (7.8, -1), (11.5, 1), (13.0, -1)):
    x0 = G if s > 0 else D
    q = lambda d: x0 + s * d
    c.forme(poly((q(.1), y - .3), (q(4.3), y - .12), (q(4.6), y + .2), (q(.1), y + .3)), '#cbb78a', 2.4)
    c.forme(cercle(q(.25), y, .42), LAITON, 2.2); c.forme(cercle(q(.25), y, .13), ENCRE, 0)
c.num(4.5, 6.7, 3); c.nom(6.2, 6.7, 'Lames')
c.num(8.95, 9.1, 4, 1); c.nom(5.6, 9.1, 'Deuxième palier')
c.num(8.95, 14.85, 5, 1); c.nom(5.3, 14.4, 'Dernier\npalier')
c.fleche(9.9, 14.6, 11.4, 14.6); c.texte(11.1, 16.9, 'vers la\nsalle', 19, italique=True)
for a, b in (((7.4, 4.7), (8.4, 8.6)), ((6.5, 10.2), (6.9, 14.9))):
    c.trait([a, b], 3, '#6d5a3f', '4 9', amp=0); t = math.atan2(b[1] - a[1], b[0] - a[0])
    c.fleche(b[0] - .15 * math.cos(t), b[1] - .15 * math.sin(t), *b, couleur='#6d5a3f')

# ================= La salle, vue de dessus =================
X, Y = 21.4, 8.7
pt = lambda r, deg: (X + r * math.cos(math.radians(deg)), Y + r * math.sin(math.radians(deg)))
c.salle(cercle(X, Y, 7.5)); c.salle(rect(X - 1.1, 15.8, 2.2, 2.3))
# murs gravés : les phases des lunes
PH = (0, .25, .5, .75, 1, .75, .5, .25)
for i in range(16):
    a = 90 + 360 * i / 16
    if i not in (0, 8):
        x, y = pt(6.95, a); q = PH[i % 8]
        c.forme(cercle(x, y, .28), ENCRE if q < 1 else SOL, 1.6)
        if 0 < q < 1:
            c.forme(cercle(x, y, .28).difference(cercle(x - .56 * q, y, .28)), SOL, 0)
RAYONS = (35, 145, 200, 235, 305, 340)
for r, l in ((3.6, .42), (2.95, .36), (2.35, .3)):
    c.forme(cercle(X, Y, r).difference(cercle(X, Y, r - l)), PIERRE, 2.2)
for a in RAYONS:
    c.trait([pt(1.5, a), pt(6.5, a)], 9, '#f1d58a', amp=0); c.trait([pt(1.5, a), pt(6.5, a)], 3, '#b07a1e', amp=0)
c.forme(Polygon([pt(1.65 if i % 2 else 1.5, i * 15) for i in range(24)]), VERRE, 3)
c.num(X, Y - .6, 7, 1.25); c.nom(X, Y + .5, 'Colonne', 25)
c.forme(rect(X - .42, Y + 1.5, .84, .7), '#b89f73', 2.4)
c.forme(rect(X + 1.42, Y - .24, .5, .48), ENCRE, 1.6); c.cristal(X + 2.2, Y, .36)
c.num(X - 2.75, Y + 4.3, 9, 1.25); c.nom(X - 1.2, Y + 4.3, 'Siège', 27); c.trait([(X - .7, Y + 3.85), (X - .1, Y + 2.3)], 2, amp=0)
c.num(X + 4.15, Y + .8, 10, 1.25); c.nom(X + 5.15, Y - .15, 'Encoche', 26); c.trait([(X + 3.7, Y + .6), (X + 2.4, Y + .15)], 2, amp=0)
c.num(X - 4.3, Y + .95, 8, 1.25); c.nom(X - 5.1, Y + .05, 'Anneaux', 26)
c.num(X - 2.1, Y - 4.75, 12, 1.2); c.nom(X + .55, Y - 4.75, 'Murs gravés', 26); c.trait([(X - 2.2, Y - 5.15), (X - 2.6, Y - 6.1)], 2, amp=0)
c.num(X + 1.15, Y + 4.3, 11, 1.25)
c.nom(X + 2.95, Y + 4.3, 'Rayons', 27)
c.fleche(X, 17.9, X, 16.4); c.num(X + 1.95, 17.4, 6, 1.25); c.nom(X + 3.6, 17.4, 'Arche', 27)
c.texte(X - 3.3, 17.4, 'depuis le puits', 25, italique=True)
# le portail et l'attaque
c.forme(affinity.scale(cercle(X, Y - 6.35, 1), 1.3, .5), ROUGE, 2.6, ROUGE, mj=True, opacite=.25)
c.pion(X, Y - 6.35, 'P', 1.6)
c.pion(X, 14.35, 'V', 1.6)
for x, y in ((X - 1.5, 14.6), (X + 1.5, 14.6), (X, 15.45)):
    c.pion(x, y, 'G', 1.4)

LEGENDE = [
    (1, 'La porte ronde', 'Elle vient de l’observatoire. Si ses anneaux sont alignés, le groupe la referme derrière lui et gagne un tour.', False),
    (2, 'Le premier palier et le volant', 'Le volant commande les lames. Crochetage DD 15 pour les arrêter ou les mettre en marche.', False),
    (3, 'Les lames de pierre', 'Elles tournent si le groupe s’est battu contre les gardes morts. Pour passer, Athlétisme DD 14, ou 1d10 dégâts.', False),
    (4, 'Le deuxième palier', 'À mi-hauteur, sur la paroi d’en face. On saute de palier en palier.', False),
    (5, 'Le dernier palier', 'Une phrase est gravée sur l’arche. « Ici, ce que vous dites est entendu. »', False),
    (6, 'L’arche', 'La seule entrée de la salle. Vaelion Sul et ses gardes arrivent par là.', False),
    (7, 'La colonne', 'Du cristal et du métal. On pose la main dessus pour l’étape de l’esprit.', False),
    (8, 'Les trois anneaux', 'Ils flottent autour de la colonne. On les pousse à l’épaule.', False),
    (9, 'Le siège', 'Au pied de la colonne, face à l’arche. Ses accoudoirs sont usés.', False),
    (10, 'L’encoche', 'On y pose le fragment et on l’accorde. Le personnage qui s’en charge est à découvert.', False),
    (11, 'Les rayons', 'Ils brûlent. En traverser un coûte 1d10 dégâts. Si l’on brise une lentille, son rayon dévie.', False),
    (12, 'Les murs gravés', 'Des lunes s’y allument et montrent jusqu’où pousser les anneaux.', False),
    ('P', 'Le portail ennemi', 'Il s’ouvre au deuxième tour, contre le mur nord. Athlétisme, Altération ou Conjuration DD 15 pour le fermer.', True),
]
SIGNES = 'V : Vaelion Sul. G : ses gardes. P : le portail. Pointillé brun : les sauts d’un palier à l’autre.'
CIRCULER = 'On descend le puits en sautant, puis on passe l’arche. Dans la salle, trois endroits servent à éveiller la machine.'
SCHEMA = schema(
    {'porte': (0, 0, 'Porte ronde\n(départ)'), 'p1': (0, 1, 'Premier palier\net volant'), 'p2': (2, 1, 'Deuxième\npalier'), 'p3': (2, 2, 'Dernier palier'),
     'portail': (0, 2, 'Portail ennemi', True), 'salle': (1, 3, 'Salle du\nPylône'),
     'ann': (0, 4, 'Anneaux'), 'col': (1, 4, 'Colonne'), 'enc': (2, 4, 'Encoche')},
    [('porte', 'p1', 'marches'), ('p1', 'p2', 'saut entre\nles lames'), ('p2', 'p3', 'saut entre\nles lames'), ('p3', 'salle', 'arche'), ('portail', 'salle', '2e tour', True),
     ('salle', 'ann', ''), ('salle', 'col', ''), ('salle', 'enc', '')])
VUES = [
    ('Dans le puits', 'Le puits est vu de côté. On entre en haut à gauche et on sort en bas à droite.', (.1, .4, 12.7, 18.6), [1, 2, 3, 4, 5]),
    ('Dans la salle du Pylône', 'La salle est vue de dessus, avec le nord en haut. On entre par l’arche, en bas.', (13, .4, 29.8, 18.6), [6, 7, 8, 9, 10, 11, 12, 'P']),
]
