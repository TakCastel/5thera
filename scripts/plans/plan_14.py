"""Le puits et la salle du Pylône. Le nord est en haut. Le puits est au sud de la salle : la porte ronde et le premier
palier au sud du puits, le dernier palier au nord, sous l'arche. La salle s'ouvre donc au sud, sur cette même arche."""
from carte import *

ID = 'act-iv--the-aetherius-pylon'
PIERRE, LAITON, VERRE = '#d8c8a2', '#d9b878', '#c6dbe0'


def pt(x, y, r, deg):
    a = math.radians(deg)
    return x + r * math.cos(a), y + r * math.sin(a)


def secteur(x, y, r0, r1, a0, a1):
    n = 24
    A = [a0 + (a1 - a0) * i / n for i in range(n + 1)]
    return Polygon([pt(x, y, r1, a) for a in A] + [pt(x, y, r0, a) for a in reversed(A)])


# ---------- Le puits, vu d'en haut ----------
p = Carte('Le puits', 15, 19, graine=14)
X, Y, R = 7.5, 9.6, 5.6
p.salle(cercle(X, Y, R))
p.salle(rect(X - 1.3, 15, 2.6, 5))                     # marches de l'observatoire
p.salle(rect(X - 1.2, -1, 2.4, 5.4))                    # arche
for r, o in ((5.55, .13), (4.4, .13), (3.2, .15), (2, .17)):
    p.forme(cercle(X, Y, r), '#6d5a3f', 0, opacite=o)
# les quatre lames, de la paroi vers le milieu
for a in (40, 140, 205, 320):
    b, c = pt(X, Y, R - .05, a - 5), pt(X, Y, R - .05, a + 5)
    p.forme(Polygon([b, pt(X, Y, 2.1, a - 5), pt(X, Y, 1.7, a + 4), c]), '#cbb78a', 2.4)
    p.forme(cercle(*pt(X, Y, R - .25, a), .36), LAITON, 2)
# les trois paliers
p.forme(secteur(X, Y, 2.5, R, 58, 122), SOL, 3)
p.forme(secteur(X, Y, 2.5, R, -21, 21), PIERRE, 3)
p.forme(secteur(X, Y, 2.7, R, 242, 298), '#cbb78a', 3)
p.escalier(X - 1.1, 15.8, 2.2, 1.5, 'v')
p.forme(rect(X - 1.3, 15.05, 2.6, .4), PIERRE, 2.6)
p.fleche(X, 18.3, X, 17.5)
p.forme(cercle(X + 1.4, Y + 3.95, .42), PIERRE, 2.4)     # le volant
for a in (0, 60, 120):
    p.trait([pt(X + 1.4, Y + 3.95, .42, a), pt(X + 1.4, Y + 3.95, .42, a + 180)], 1.6, amp=0)
p.nom(X - .75, Y + 3.65, 'Premier\npalier', 23)
p.texte(X + 1.15, Y + 3.15, 'volant', 22, italique=True)
p.nom(X + 4.05, Y - .3, 'Deuxième\npalier', 23)
p.nom(X, Y - 4.65, 'Dernier\npalier', 23)
p.texte(X, Y - 3.35, 'tout en bas', 22, italique=True)
p.nom(X - 3.6, Y + .35, 'Lames', 24)
p.trait([(X - 3.7, Y + .75), (X - 3.4, Y + 1.7)], 1.6, amp=0); p.trait([(X - 3.7, Y - .05), (X - 3.55, Y - .9)], 1.6, amp=0)
p.nom(X, 3.4, 'Arche', 24)
p.fleche(X, 2.7, X, 1.7)
p.texte(X + 3.9, 2.1, 'vers la salle\ndu Pylône', 22, italique=True)
p.nom(X + 3.8, 15.9, 'Porte ronde', 24)
p.texte(X - 3.8, 16.5, 'depuis\nl’observatoire', 22, italique=True)


# ---------- La salle du Pylône ----------
RAYONS = (35, 145, 200, 235, 305, 340)


def salle(titre):
    c = Carte(titre, 16, 18.5, graine=14)
    x, y = 8, 8
    c.salle(cercle(x, y, 7)); c.salle(rect(x - 1.3, 14.6, 2.6, 5))
    phases = (0, .25, .5, .75, 1, .75, .5, .25)
    for i in range(16):
        a = 90 + 360 * i / 16
        if i:
            u, v = pt(x, y, 6.55, a); q = phases[i % 8]
            c.forme(cercle(u, v, .27), ENCRE if q < 1 else SOL, 1.6)
            if 0 < q < 1:
                c.forme(cercle(u, v, .27).difference(cercle(u - .54 * q, v, .27)), SOL, 0)
    for r in (3.5, 3.05, 2.6):
        c.forme(cercle(x, y, r).difference(cercle(x, y, r - .28)), PIERRE, 2)
    for a in RAYONS:
        c.trait([pt(x, y, 1.6, a), pt(x, y, 6.2, a)], 9, '#f1d58a', amp=0)
        c.trait([pt(x, y, 1.6, a), pt(x, y, 6.2, a)], 3, '#b07a1e', amp=0)
    c.forme(cercle(x, y, 1.65), VERRE, 3)
    for a in RAYONS:
        c.forme(cercle(*pt(x, y, 1.65, a), .2), LAITON, 1.8)
    c.forme(rect(x + 1.38, y - .22, .36, .44), ENCRE, 1.4); c.cristal(x + 2.02, y, .38)
    c.forme(rect(x - .5, y + 1.66, 1, .62), '#b89f73', 2.4); c.forme(rect(x - .5, y + 1.66, 1, .18), '#8a7447', 1.6)
    c.nom(x, y, 'Pylône', 25)
    return c, x, y


s, x, y = salle('La salle du Pylône')
s.trait([(x + 2.35, y), (x + 3.7, y)], 1.8, amp=0); s.nom(x + 4.95, y - .15, 'Encoche', 24); s.texte(x + 4.95, y + .5, 'le fragment', 23, italique=True)
s.nom(x - .6, y + 4.3, 'Siège', 24); s.trait([(x - .45, y + 3.9), (x - .1, y + 2.1)], 1.8, amp=0)
s.nom(x - 4.95, y + .1, 'Anneaux', 24)
s.nom(x, y - 4.7, 'Lunes gravées', 24)
s.nom(x + 2.9, y + 4.4, 'Rayons', 24); s.trait([(x + 3.2, y + 4), (x + 3.7, y + 2.75)], 1.8, amp=0)
s.nom(x + 3, 16.1, 'Arche', 24); s.fleche(x, 17.2, x, 16); s.texte(x - 3.4, 16.1, 'depuis le puits', 23, italique=True)

b, x, y = salle('La bataille')
b.trait([(x + 2.35, y), (x + 3.7, y)], 1.8, amp=0); b.nom(x + 4.95, y, 'Encoche', 24)
b.nom(x + 3, 16.3, 'Arche', 24)
b.ennemi(x, y + 4.7, 'V', mj=False); b.texte(x, y + 4.05, 'Vaelion Sul', 24, ROUGE, gras=True)
for u, v in ((x - 1.5, y + 5.1), (x + 1.5, y + 5.1), (x, y + 5.75)):
    b.ennemi(u, v, 'G', mj=False)
b.texte(x - 3.3, 16.3, 'trois gardes', 23, ROUGE, italique=True); b.trait([(x - 2.4, 15.9), (x - 1.65, y + 5.5)], 1.6, ROUGE, amp=0)
b.forme(affinity.scale(cercle(x, y - 6.25, 1), 1.5, .5), ROUGE, 2.6, ROUGE, mj=True, opacite=.3)
b.texte(x, y - 5.05, 'Portail', 24, ROUGE, gras=True, mj=True); b.texte(x, y - 4.4, 'au 2e tour', 23, ROUGE, italique=True, mj=True)

PLANS = [
    dict(cle='puits', carte=p, cadre=(0, .6, 15, 18.8), titre='Le puits vu d’en haut', phrase='On entre par la porte ronde, en bas du dessin, et on arrive sur le premier palier. Les deux autres sont plus bas dans le puits. On saute de l’un à l’autre jusqu’à l’arche.'),
    dict(cle='salle', carte=s, cadre=(0, .2, 16, 17.6), titre='La salle du Pylône', phrase='On entre par l’arche, en bas du dessin. On pousse les anneaux tout autour de la colonne, et on place le fragment dans l’encoche, à droite.'),
    dict(cle='bataille', carte=b, cadre=(0, .2, 16, 17.6), titre='Le début de la bataille', phrase='Vaelion et ses gardes sont devant l’arche, la seule sortie. Placez les personnages là où ils se trouvaient à la fin de la discussion.'),
]
