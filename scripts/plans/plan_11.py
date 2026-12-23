"""L'Espoir de Cyrodiil. Le nord est en haut partout. La cale garde l'orientation du bastion (scénario 10) :
escalier au nord-ouest, avant du navire vers le nord, lunes peintes sur le mur du sud.
À Vilverin, on entre par le lac, au sud, et on avance vers le nord jusqu'à la salle blanche."""
from carte import *

ID = 'act-iii--dawn-of-cyrodiil'
BOIS, CUIVRE, BLANC, LAITON = '#d9c59a', '#b5652b', '#fbf6e8', '#d9b878'


def planches(c, pts, l=.5, pas=.32):
    """Passerelle ou échafaudage en planches."""
    ln = LineString(pts)
    c.forme(ln.buffer(l / 2, cap_style='flat'), '#dcc79c', 2)
    n = int(ln.length / pas)
    for i in range(1, n):
        a, b = ln.interpolate(i / n, normalized=True), ln.interpolate(min(1, i / n + .01), normalized=True)
        t = math.atan2(b.y - a.y, b.x - a.x) + math.pi / 2
        c.trait([(a.x - l / 2 * math.cos(t), a.y - l / 2 * math.sin(t)), (a.x + l / 2 * math.cos(t), a.y + l / 2 * math.sin(t))], 1.1, amp=0)


# ---------- La cale, sous la cour du bastion ----------
k = Carte('La cale', 14, 18, graine=31)
k.salle(rect(1, 2.6, 12, 14.2))
k.salle(rect(1.5, .7, 1.9, 2)); k.escalier(1.6, .8, 1.7, 1.7, 'v'); k.nom(5, 1.7, 'Escalier', 24)
# le navire, l'avant en haut
X, Y, L, D = 7, 3.6, 11.4, 1.95
demi = lambda t: D * (min(1, t / .34) ** .6) * (1 - .45 * max(0, (t - .8) / .2) ** 2)
coque = Polygon([(X - demi(i / 40), Y + L * i / 40) for i in range(41)] + [(X + demi(i / 40), Y + L * i / 40) for i in range(40, -1, -1)])
k.forme(affinity.translate(coque, .16, .18), ENCRE, 0, opacite=.25)
k.forme(coque, LAITON, 3.2); k.forme(coque.buffer(-.2), '#efdcae', 1.4)
for x in (3.7, 10.3):
    planches(k, [(x, 5.4), (x, 14)], .7, .5)
    for y in (6.4, 9.7, 13):
        s = 1 if x < X else -1
        k.trait([(x + s * .35, y), (X - s * (D + .02), y)], 2.6, '#6d5a3f', amp=.01)
k.texte(3.7, 14.55, 'échafaudage', 21, italique=True); k.texte(10.3, 14.55, 'échafaudage', 21, italique=True)
k.trait([(6.2, 5.9), (7.8, 5.9)], 2, amp=0); k.nom(7, 6.5, 'Barre', 23)
k.forme(rect(6.1, 8.3, 1.8, 1.9), SOL, 2.4); k.cristal(7, 9.25, .7); k.nom(7, 10.75, 'Cœur', 24)
k.forme(rect(6.35, 11.9, .3, .3), ENCRE, 1); k.trait([(6.5, 12.05), (7.3, 11.6)], 4, amp=0); k.texte(7, 12.65, 'levier', 21, italique=True)
# le tour de la cale
k.table(4.4, 3.1, 1, .6); k.texte(4.1, 4.15, 'registre', 21, italique=True)
k.forme(rect(1.05, 7.4, .35, 3), BOIS, 2)
for y in (7.8, 8.4, 9, 9.6): k.trait([(1.2, y), (1.75, y + .1)], 3, amp=0)
k.nom(2.05, 6.8, 'Outils', 22)
for i in range(4): k.forme(rect(11.35, 6 + .26 * i, 1.5, .24), BOIS, 1.5)
k.texte(12, 5.55, 'planches', 21, italique=True)
for x, y in ((11.6, 11.5), (12.25, 11.5), (11.95, 12.1)): k.caisse(x, y, .55)
k.texte(11.95, 11.1, 'caisses', 21, italique=True)
for x, r in ((6.3, .32), (7.5, .2)): k.forme(cercle(x, 16.3, r), '#c9705a' if r > .3 else BLANC, 1.8)
for i in range(7): k.trait([(8.2 + .2 * i, 16.1), (8.2 + .2 * i, 16.5)], 1.8, amp=.01)
k.texte(3.75, 16.3, 'lunes peintes', 21, italique=True)

# ---------- Vilverin en entier ----------
v = Carte('Vilverin', 15, 22, graine=41)
v.eau(poly((-.5, 19.9), (3, 19.6), (6, 20), (9, 19.6), (12, 20), (15.5, 19.7), (15.5, 23), (-.5, 23)))
v.nom(4, 21.1, 'Lac Rumare', 25)
gal = LineString([(7.8, 11.3), (11.6, 11.3), (12.2, 12), (12.2, 20.2)]).buffer(.42, join_style='round', cap_style='flat')
v.forme(gal, EAU, 2.4, mj=True)
# salle blanche
v.salle(rect(2.4, .8, 6.2, 4.6))
v.forme(rect(4.9, 1.2, 1.2, .7), BLANC, 2.2); v.texte(5.5, 2.35, 'bride', 23, italique=True)
for y in (1.6, 3.4):
    v.salle(rect(1.5, y, 1, .8)); v.salle(rect(8.5, y, 1, .8))
v.nom(5.5, 3.8, 'Salle\nblanche', 26)
v.porte(5.5, 5.65, 'h', 1.8, 'ouverte'); v.colonne(4.45, 5.65, .2); v.colonne(6.55, 5.65, .2); v.nom(8.1, 6.05, 'Arche', 23)
v.salle(rect(4.9, 5.4, 1.2, 1))
# réserve
v.salle(rect(1.6, 6.4, 7.8, 5.9))
v.etagere(1.7, 7.2, .6, 3.4); v.etagere(8.7, 6.9, .6, 2.6)
for x, y in ((2.8, 7), (3.5, 7), (2.8, 7.7), (7.6, 7.2), (2.9, 10.9), (3.6, 10.9)): v.caisse(x, y, .6)
v.nom(5.5, 8.7, 'Réserve', 26)
v.puits(8, 11.2, .6); v.nom(6.3, 11.2, 'Puits', 23)
v.nom(12.2, 9.6, 'Galerie\ninondée', 24, mj=True); v.fleche(12.2, 19, 12.2, 16.6, ROUGE, mj=True)
# poste de garde
v.porte(5.5, 12.55, 'h', 1.4, 'grille'); v.nom(8, 12.95, 'Grille', 23)
v.salle(rect(1.6, 13.5, 7.8, 3)); v.salle(rect(4.9, 12.7, 1.2, .9))
v.table(6.5, 14.8, 1.6, .7); v.nom(7.3, 14.3, 'Hestor', 24)
v.lit(1.8, 13.7, .8, 1.5); v.lit(2.8, 13.7, .8, 1.5)
v.nom(4.1, 15.95, 'Poste de garde', 24)
v.porte(5.5, 16.75, 'h', 1.2, 'ouverte'); v.salle(rect(4.8, 17, 1.4, 1.6)); v.escalier(4.85, 17.05, 1.3, 1.4, 'v'); v.nom(8.1, 17.6, 'Escalier', 24)
for x in (3.2, 4.1, 6.9, 7.8): v.forme(cercle(x, 19.05, .26), BLANC, 2.2)
v.fleche(5.5, 19.7, 5.5, 18.8)

# ---------- La salle blanche, de près ----------
b = Carte('La salle blanche', 12, 13.5, graine=17)
b.salle(rect(2.9, 1, 6.2, 9.2))
CR = [(3.35, 2.1), (8.65, 2.1), (3.35, 5.3), (8.65, 5.3), (3.35, 8.5), (8.65, 8.5)]
for x, y in CR:
    b.trait([(x, y), (6 + (-.7 if x < 6 else .7), 2.3)], 2.6, CUIVRE, amp=.03)
for y in (3.7, 6.9):
    for x, s in ((1.2, -1), (8.98, 1)):
        b.salle(rect(x, y - .75, 1.82, 1.5))
        b.forme(rect(x + .3, y - .5, 1.2, 1), '#e3d3ab', 1.8)
        b.forme(cercle(x + (.55 if s < 0 else 1.25), y, .17), BLANC, 1.5); b.trait([(x + (.75 if s < 0 else 1.05), y), (x + (1.35 if s < 0 else .45), y)], 5, '#8a7447', amp=0)
for x, y in CR: b.cristal(x, y, .5)
b.forme(rect(5, 1.4, 2, 1.2), BLANC, 2.4); b.forme(rect(5.5, 1.65, 1, .7), LAITON, 2.2)
b.nom(6, 3.2, 'Coffret', 22); b.texte(6, 5.5, 'fils de cuivre', 20, italique=True)
b.texte(1.9, 5.3, 'mort', 20, italique=True); b.texte(10.1, 5.3, 'mort', 20, italique=True)
b.texte(6, 8.5, 'cristaux', 20, italique=True)
b.trait([(4.8, 8.5), (3.8, 8.5)], 1.6); b.trait([(7.2, 8.5), (8.2, 8.5)], 1.6)
b.porte(6, 10.45, 'h', 2, 'ouverte'); b.colonne(4.75, 10.45, .22); b.colonne(7.25, 10.45, .22); b.nom(8.7, 11, 'Arche', 22)
b.salle(rect(4.6, 10.7, 2.8, 1.4)); b.fleche(6, 11.95, 6, 11.05); b.texte(6, 12.75, 'vers la réserve', 20, italique=True)

# ---------- La bibliothèque ----------
l = Carte('La bibliothèque', 14, 18.5, graine=23)
l.salle(rect(1, .9, 12, 10.6))
for y in (2.9, 4.6, 6.3, 8, 9.7):
    l.etagere(1.1, y, 4.3, .65); l.etagere(8.6, y, 4.3, .65)
l._add(f'<defs><linearGradient id="bn1"><stop offset="0" stop-color="{ENCRE}" stop-opacity=".75"/><stop offset="1" stop-color="{ENCRE}" stop-opacity="0"/></linearGradient>'
       f'<linearGradient id="bn2"><stop offset="0" stop-color="{ENCRE}" stop-opacity="0"/><stop offset="1" stop-color="{ENCRE}" stop-opacity=".75"/></linearGradient></defs>'
       f'<rect x="{1 * C}" y="{.9 * C}" width="{4 * C}" height="{10.6 * C}" fill="url(#bn1)"/><rect x="{9 * C}" y="{.9 * C}" width="{4 * C}" height="{10.6 * C}" fill="url(#bn2)"/>')
l.forme(rect(6, 1, 2, .7), '#c9a06a', 2.6); l.trait([(7, 1), (7, 1.7)], 1.6, amp=0)
l.nom(7, 2.2, 'Meuble', 24)
l.texte(7, 6.6, 'allée', 22, italique=True); l.fleche(7, 8.9, 7, 7.4)
l.nom(3.2, 7.47, 'Étagères', 23); l.nom(10.8, 7.47, 'Étagères', 23)
l.salle(rect(4, 11.4, 6, 3.6))
l.forme(rect(4.6, 12.1, 3.4, .55), BOIS, 2.4); l.forme(rect(5.6, 12.18, .75, .4), BLANC, 1.4)
l.nom(6.6, 11.55, 'Le fantôme', 23); l.nom(6.6, 13.2, 'Comptoir', 24)
l.porte(7, 15.25, 'h', 1.3, 'ouverte'); l.salle(rect(6.2, 15.5, 1.6, 2)); l.escalier(6.25, 15.6, 1.5, 1.8, 'v')
l.nom(9.9, 16.5, 'Escalier', 24)

# ---------- Le Marais noir ----------
m = Carte('Le Marais noir', 16, 17, graine=52, exterieur=True)
m.forme(rect(0, 0, 16, 17), '#dcdcb4', 0)


def tache(x, y, rx, ry, fond, bord=ENCRE, n=26):
    g = Polygon([(x + rx * m.r.uniform(.93, 1.05) * math.cos(2 * math.pi * i / n), y + ry * m.r.uniform(.93, 1.05) * math.sin(2 * math.pi * i / n)) for i in range(n)]).buffer(.35).buffer(-.35)
    m.forme(g, fond, 1.8, bord)


tache(10.4, 3.7, 5.3, 3, EAU)
tache(10.4, 13, 5.3, 3.4, '#b9a876', '#6d5a3f')
planches(m, [(6.6, 4), (14.2, 4)], .4)
HUTTES = [(6.6, 2.9), (8.5, 2.1), (12.3, 2.1), (14.2, 2.9), (7.6, 5.2), (13.2, 5.2)]
for x, y in HUTTES: planches(m, [(x, y), (x, 4)], .35)
planches(m, [(10.4, 4), (10.4, 12.2)], 1.1)
for x, y in HUTTES:
    m.forme(cercle(x, y, .72), '#d8bf83', 2.2)
    for i in range(10):
        a = 2 * math.pi * i / 10
        m.trait([(x + .15 * math.cos(a), y + .15 * math.sin(a)), (x + .65 * math.cos(a), y + .65 * math.sin(a))], 1.2, '#6d5a3f', amp=0)
m.nom(10.4, 3.1, 'Village', 27)
for y in (5.75, 6.25):
    m.forme(affinity.scale(cercle(5.95, y, .7), 1, .22), BOIS, 1.8)
m.texte(6.5, 6.95, 'pirogues', 23, italique=True)
m.forme(rect(9.2, 12.2, 2.4, 1.9), '#cdbb92', 3.4); m.forme(rect(9.95, 12.05, .9, .4), ENCRE, 1)
m.nom(10.4, 14.75, 'Abri de pierre', 26)
for x in (9.5, 9.95, 10.4, 10.85): m.forme(rect(x, 13, .32, .6), '#c6dbe0', 1.8)
m.texte(12.9, 13.2, 'verre', 23, italique=True); m.trait([(12.15, 13.2), (11.25, 13.3)], 1.6)
m.nom(13.2, 7.4, 'Passerelle', 25)
for y in (6.4, 7.5, 10): m.ennemi(10.4, y, 'S', mj=False)
m.texte(12.4, 6.45, 'soldats', 23, ROUGE, italique=True)
m.ennemi(10.4, 8.7, 'O', mj=False); m.texte(12.5, 8.7, 'officière', 23, ROUGE, gras=True)
for x in (10.1, 10.45): m.forme(rect(x, 10.75, .28, .5), '#c6dbe0', 1.6)
m.texte(12.75, 10.75, 'deux plaques', 23, italique=True); m.trait([(11, 10.95), (11.15, 10.9)], 1.4)
for x, y in ((8.6, 11.5), (7.8, 12.2), (7.1, 12.9), (6.6, 13.7)): m.forme(cercle(x, y, .2), VERT, 1.8)
m.nom(7.1, 11, 'Pêcheurs', 24)
m.texte(12.9, 11.9, 'tourbe', 23, italique=True)
for _ in range(190):
    x, y = m.r.uniform(.3, 4.5), m.r.uniform(3.2, 15.6)
    if 7.6 < y < 11.3: continue
    m.trait([(x, y), (x + m.r.uniform(-.06, .06), y - .7)], 1.7, '#5f7043', amp=.01)
    if m.r.random() < .4: m.trait([(x, y - .6), (x, y - .9)], 4, '#7a5a33', amp=0)
m.nom(2.4, 8.2, 'Roseaux', 26); m.fleche(.3, 10.1, 2, 10.1); m.texte(2.1, 9.3, 'le groupe', 23, italique=True)
m.trait([(3.95, 2.4), (3.8, 5), (4.0, 9), (3.75, 12), (3.95, 16)], 3.2, ROUGE, '4 8', mj=True)
m.texte(6.05, 9.3, 'fil enchanté', 23, ROUGE, italique=True, mj=True)
for x, y in ((1, 1.2), (2.4, .9), (3.6, 1.7), (15.2, 9.3), (15.1, 15.9), (13.6, 16.3), (5.5, 16.2), (7.4, 16.4)): m.arbre(x, y, .5)

PLANS = [
    dict(cle='cale', carte=k, titre='La cale sous le bastion', phrase='On descend par l’escalier, en haut à gauche. Le navire occupe tout le milieu, entre deux échafaudages.'),
    dict(cle='vilverin', carte=v, titre='Vilverin', phrase='On arrive par le lac, en bas, et on avance vers le haut. Il faut passer la grille pour atteindre la bride.'),
    dict(cle='salle-blanche', carte=b, titre='La salle blanche', phrase='On entre par l’arche, en bas. Chaque cristal est relié au coffret par un fil de cuivre.'),
    dict(cle='bibliotheque', carte=l, titre='La bibliothèque sous la ville', phrase='On arrive par l’escalier, en bas, et on passe devant le comptoir. La carte du ciel est tout en haut, dans le meuble.'),
    dict(cle='marais', carte=m, titre='Le Marais noir', phrase='Le groupe est caché dans les roseaux, à gauche. La passerelle relie l’abri où dort le verre au village des pêcheurs.'),
]
