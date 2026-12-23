from carte import *

ID = 'act-iv--the-aetherius-pylon'
c = Carte('La salle du Pylône d’Aetherius', 35, 24, echelle='1 case = 1,5 m dans la salle, 2 m dans la coupe du puits', graine=14)
PIERRE, LAITON, VERRE, OR = '#d8c8a2', '#d9b878', '#c6dbe0', '#d6a23a'
X, Y = 24, 11.6
pt = lambda r, deg: (X + r * math.cos(math.radians(deg)), Y + r * math.sin(math.radians(deg)))


def lune(x, y, r, phase):
    c.forme(cercle(x, y, r), ENCRE if phase < 1 else SOL, 1.5)
    if 0 < phase < 1:
        c.forme(cercle(x, y, r).difference(cercle(x - r * 2 * phase, y, r)), SOL, 0)


def anneau(r, l):
    """Anneau de pierre flottant, avec son ombre et ses joints."""
    g = cercle(X, Y, r).difference(cercle(X, Y, r - l))
    c.forme(affinity.translate(g, .1, .13), ENCRE, 0, opacite=.22)
    c.forme(g, PIERRE, 2.2)
    n = int(r * 5)
    for i in range(n):
        a = 360 * i / n + r * 9
        c.trait([pt(r - l, a), pt(r, a)], 1.1, amp=0)
        if i % 3 == 0:
            c.forme(cercle(*pt(r - l / 2, a + 180 / n), .06), ENCRE, 0)


# ================= La salle =================
c.salle(cercle(X, Y, 10))
c.salle(rect(X - 1, 21.4, 2, 2.3))
for r in (5.9, 7.3):
    c.forme(cercle(X, Y, r), 'none', 1, '#a58d65')
for r0, r1, n in ((4.7, 5.9, 24), (5.9, 7.3, 30), (7.3, 8.5, 36)):
    for i in range(n):
        a = 360 * (i + .5) / n
        c.trait([pt(r0, a), pt(r1, a)], .9, '#a58d65', amp=.01)
# --- 12. inscriptions et phases des lunes ---
c.forme(cercle(X, Y, 8.5), 'none', 1.6)
PH = (0, .2, .4, .6, .8, 1, .8, .6, .4, .2)
for i in range(20):
    a = 90 + 360 * i / 20
    if abs(a - 90) < 12 or abs(a - 450) < 8:
        continue
    lune(*pt(9.25, a), .3, PH[i % 10])
    for k in range(7):
        b = a + 5.2 + k * 1.25
        if abs(b - 90) < 8 or abs(b - 450) < 8:
            continue
        h = c.r.uniform(.1, .28)
        c.trait([pt(9.25 - h, b), pt(9.25 + h, b)], 1.3, amp=0)
        c.trait([pt(9.25 + h * c.r.choice((-1, 0, 1)), b), pt(9.25 + h * .3, b + .9)], 1.2, amp=0)
c.numero(*pt(7.9, 184), 12)
# --- 8. les anneaux ---
for r, l in ((4.67, .5), (3.95, .42), (3.3, .36)):
    anneau(r, l)
# --- 11. les rayons ---
for a in (38, 143, 196, 238, 303, 341):
    c.trait([pt(2, a), pt(8.5, a)], 9, OR, amp=0); c.dessus[-1] = (False, c.dessus[-1][1].replace('stroke-width', 'stroke-opacity=".35" stroke-width'))
    c.trait([pt(2, a), pt(8.5, a)], 2.2, '#b07a1e', amp=0)
    c.forme(cercle(*pt(8.5, a), .2), OR, 1.2)
# --- 7. la colonne ---
g = Polygon([pt(2 if i % 2 else 1.78, i * 15) for i in range(24)])
c.forme(affinity.translate(g, .12, .16), ENCRE, 0, opacite=.3)
c.forme(g, VERRE, 3)
for i in range(0, 24, 2):
    c.trait([pt(.75, i * 15 + 15), pt(1.78, i * 15)], 1.3, amp=0); c.trait([pt(.75, i * 15 + 15), pt(1.78, i * 15 + 30)], 1.3, amp=0)
c.forme(Polygon([pt(.75, i * 30 + 15) for i in range(12)]), LAITON, 1.8)
c.numero(X, Y, 7)
for a in (38, 143, 196, 238, 303, 341):
    c.forme(affinity.rotate(affinity.scale(cercle(*pt(2, a), .24), .6, 1), a), '#f4e3a4', 1.8)
# --- 9. le siège ---
c.forme(rect(X - .42, Y + 1.75, .84, .78), PIERRE, 2.6)
c.forme(rect(X - .42, Y + 1.75, .84, .2), '#b89f73', 1.6)
c.forme(rect(X - .42, Y + 1.95, .16, .58), '#b89f73', 1.4); c.forme(rect(X + .26, Y + 1.95, .16, .58), '#b89f73', 1.4)
for a in (62, 71, 109, 118, 127):
    for k in range(7):
        q = a - 3 + k
        c.trait([pt(2.3, q), pt(2.62, q)], 1.1, amp=0)
c.trait([(X, Y + 2.4), (X + 1.2, Y + 5.5)], 1.4, amp=0); c.numero(X + 1.3, Y + 5.8, 9)
# --- 10. l'encoche ---
c.forme(rect(X + 1.72, Y - .22, .5, .44), ENCRE, 1.6)
c.cristal(X + 2.42, Y, .3)
c.trait([(X + 2.5, Y), (X + 5.5, Y + .2)], 1.4, amp=0); c.numero(X + 5.8, Y + .2, 10)
c.numero(*pt(5.35, 268), 8); c.trait([pt(4.5, 268), pt(4.95, 268)], 1.4, amp=0)
c.numero(*pt(6.6, 146.5), 11)
# --- 6. l'arche ---
for s in (-1, 1):
    c.forme(rect(X + s * 1.0 - .2, 21.15, .4, .7), ENCRE, 0)
c.numero(X, 22.9, 6); c.fleche(X, 21.9, X, 20.9)
c.ennemi(X, 19.2, 'V')
for x, y in ((X - 1.5, 19.7), (X + 1.5, 19.7), (X, 20.3)):
    c.ennemi(x, y, 'G')
# --- portail ---
g = affinity.scale(cercle(X, 3.75, 1), 1.25, .38)
c.forme(g, ROUGE, 2.4, ROUGE, mj=True, opacite=.2)
c.forme(affinity.scale(g, .65, .6), 'none', 1.4, ROUGE, mj=True)
c.ennemi(X, 3.75, 'P')
c.texte(X + 1.5, 3.75, 'portail', 14, ROUGE, italique=True, ancre='start', mj=True)

# ================= Coupe du puits =================
c.texte(5.6, -.05, 'Le puits, vu de côté', 19, italique=True)
A, B = 3.6, 8.6
pal = [poly((A - .1, 4.6), (A + 2, 4.6), (A + 1.7, 5.05), (A - .1, 5.5)),
       poly((B + .1, 11.8), (B - 2, 11.8), (B - 1.7, 12.25), (B + .1, 12.7)),
       poly((B + .1, 19.4), (B - 2.7, 19.4), (B - 2.4, 19.9), (B + .1, 20.6))]
puits = rect(A, 1.8, B - A, 20).difference(unary_union(pal))
esc = poly((1, 1.9), (3.7, 2.4), (3.7, 4.6), (2.9, 4.6), (2.9, 4.1), (2.3, 4.1), (2.3, 3.6), (1.7, 3.6), (1.7, 3.1), (1, 3.1))
arche = unary_union([rect(B - .1, 17.9, 2.4, 1.5), affinity.scale(cercle(B + 1.1, 17.9, 1.2), 1, .5)])
c.salle(puits); c.salle(esc); c.salle(arche)
c.forme(rect(A - .13, 2.55, .32, 2.05), PIERRE, 2.4)
for y in (3, 3.58, 4.15):
    c.trait([(A - .13, y), (A + .19, y)], 1.2, amp=0)
c.numero(A + .9, 3, 1)
c.texte(1.9, .75, 'de l’observatoire', 13, italique=True); c.fleche(1.35, 2.55, 2.4, 3)
# volant
c.forme(cercle(A + 1.45, 4.12, .36), PIERRE, 2)
c.trait([(A + 1.09, 4.12), (A + 1.81, 4.12)], 1.6, amp=0); c.trait([(A + 1.45, 3.76), (A + 1.45, 4.48)], 1.6, amp=0)
c.numero(A + 2.5, 4.3, 2)
# lames
for y, s in ((6.9, 1), (9.4, -1), (14.4, 1), (16.7, -1)):
    x0 = A if s > 0 else B
    q = lambda d: x0 + s * d
    c.forme(poly((q(.1), y - .3), (q(4.3), y - .12), (q(4.6), y + .2), (q(.1), y + .3)), PIERRE, 2.2)
    c.trait([(q(.5), y + .12), (q(4.2), y + .07)], 1.1, amp=0)
    c.forme(cercle(q(.25), y, .4), LAITON, 2); c.forme(cercle(q(.25), y, .13), ENCRE, 0)
    a0 = [(q(2.6 + 1.1 * math.cos(t)), y - .55 - .28 * math.sin(t)) for t in (0, .5, 1, 1.6, 2.1, 2.6, 3.14)]
    c.trait(a0, 1.8, ROUGE, mj=True, amp=0)
    x, yy = a0[0]
    c.trait([(x - .22, yy - .12), (x, yy), (x + .08, yy - .28)], 1.8, ROUGE, mj=True, amp=0)
c.numero(A + 2.5, 8.1, 3)
c.numero(B - 1.1, 11.1, 4); c.numero(B - 1.9, 18.6, 5)
c.gravats(A + 1.1, 21.35, .4)
c.fleche(B + .5, 18.8, B + 2, 18.8); c.texte(B + 2, 21.3, 'vers la salle', 13, italique=True)
# sauts
for (x1, y1), (x2, y2) in (((A + 2.1, 4.8), (B - 1.6, 11.6)), ((B - 2.1, 12), (B - 2.6, 19.1))):
    m = ((x1 + x2) / 2 + (.5 if x2 > x1 else -1.1), (y1 + y2) / 2)
    p = [((1 - t) ** 2 * x1 + 2 * t * (1 - t) * m[0] + t * t * x2, (1 - t) ** 2 * y1 + 2 * t * (1 - t) * m[1] + t * t * y2) for t in [i / 12 for i in range(13)]]
    c.trait(p, 1.6, '#6d5a3f', '3 7', dessous=True, amp=0)
# cotes
c.trait([(12.2, 1.8), (12.2, 21.8)], 1.6, amp=0)
for y in (1.8, 21.8):
    c.trait([(11.95, y), (12.45, y)], 1.6, amp=0)
c.trait([(A, 22.9), (B, 22.9)], 1.6, amp=0)
for x in (A, B):
    c.trait([(x, 22.65), (x, 23.15)], 1.6, amp=0)
c.texte(6.1, 23.4, '10 m', 14); c.texte(12.2, 11.8, '40 m', 14)

LEGENDE = [
    (1, 'La porte ronde', 'Elle vient de l’observatoire, au-dessus (plan du scénario 13). Si le groupe a aligné ses anneaux, il peut la refermer derrière lui et gagner un tour.', False),
    (2, 'Le premier palier et le volant', 'Le volant de pierre commande les lames : Crochetage DD 15 pour les arrêter ou les mettre en marche.', False),
    (3, 'Les lames de pierre', 'De grands bras qui balaient le puits entre le premier et le dernier palier. Elles sont à l’arrêt, sauf si le groupe s’est battu contre les gardes du scénario 13. Quand elles tournent : Athlétisme DD 14 ou 1d10 dégâts.', False),
    (4, 'Le deuxième palier', 'À mi-hauteur, sur la paroi d’en face. Il n’y a ni échelle ni escalier, on saute de palier en palier.', False),
    (5, 'Le dernier palier', 'Une arche s’y ouvre sur la salle. Il y est gravé : « Ici, ce que vous dites est entendu. »', False),
    (6, 'L’arche d’entrée', 'La seule entrée de la salle, au sud. Vaelion Sul et ses gardes arrivent par là.', False),
    (7, 'La colonne', 'Six mètres de large, en cristal et en métal. Pour l’étape de l’esprit, on pose la main dessus.', False),
    (8, 'Les trois anneaux', 'Ils flottent à hauteur d’épaule autour de la colonne. On les pousse pour l’étape mécanique.', False),
    (9, 'Le siège', 'Au pied de la colonne, tourné vers l’entrée. Des centaines de traits par paquets de sept sont gravés dessus et par terre.', False),
    (10, 'L’encoche', 'Côté est de la colonne. On y pose le fragment pour l’étape de résonance. Celui qui y travaille est à découvert.', False),
    (11, 'Les rayons', 'Ils partent des lentilles de la colonne et touchent les murs. En traverser un coûte 1d10 dégâts. Si l’on casse une lentille, son rayon change de direction.', False),
    (12, 'Les murs gravés', 'Les phases des lunes s’y allument et montrent jusqu’où tourner chaque anneau.', False),
    ('P', 'Le portail ennemi', 'Il s’ouvre contre le mur nord, derrière la colonne, au deuxième tour de Vaelion. Seuls ses renforts passent par là. Pour le fermer : Athlétisme, Altération ou Conjuration DD 15.', True),
]
SIGNES = 'V : Vaelion Sul. G : ses gardes (la justicière Larethil remplace l’un d’eux si elle a survécu). Flèches rouges : sens des lames quand elles tournent. Au quatrième tour, l’Oiseau du soleil, le navire de Vaelion, tire sur toute la salle, et si le vaisseau du groupe ne s’interpose pas, le plafond s’effondre en partie.'
