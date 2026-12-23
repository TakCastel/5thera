import re
from carte import *

ID = 'act-ii--the-hollow-brass-enigmes'
LAITON, BARRE, TERNE, CUIVRE, MUR = '#d9b878', '#d9a640', '#a08a62', '#c98a5a', '#e6d7b0'


class Planche(Carte):
    """Planche de détails : pas de nord, puisque ce n'est pas une vue de dessus."""

    def svg(self, joueurs=False, cadre=True):
        return re.sub(r'<path d="M[\d.]+,[\d.]+l8,26l-8,-6l-8,6z"[^>]*/><text[^>]*>N</text>', '', super().svg(joueurs, cadre))

    def ordre(self, x, y, n):
        self.forme(cercle(x, y, .45), ROUGE, 1, ROUGE, mj=True)
        self.nu(x, y, n, 25, SOL, mj=True)

    def nu(self, x, y, t, taille, couleur=ENCRE, mj=False):
        self._add(f'<text x="{x * C:.1f}" y="{y * C + taille * .35:.1f}" font-family="{SERIF}" font-size="{taille}" font-weight="bold" fill="{couleur}" text-anchor="middle">{t}</text>', mj)

    def courbe(self, pts, l, couleur=ENCRE, mj=False):
        self._add(f'<path d="M{"L".join(self._p(*p) for p in pts)}" fill="none" stroke="{couleur}" stroke-width="{l}" stroke-linecap="round" stroke-linejoin="round"/>', mj)

    def marque(self, x, y, m, k=1.0):
        self.forme(cercle(x, y, (.13 if m == 'point' else .3) * k), SOL if m == 'vide' else ENCRE, 3.4)

    def vapeur(self, x, y, h=1.1, n=2, e=.35):
        for i in range(n):
            x0 = x + (i - (n - 1) / 2) * e
            self.courbe([(x0 + .13 * math.sin(t * .9), y - h * t / 10) for t in range(11)], 2.4, '#7d8a86')

    def iris(self, x, y, r):
        self.forme(cercle(x, y, r), LAITON, 3)
        for j in range(8):
            a = 2 * math.pi * j / 8
            self.trait([(x + r * math.cos(a), y + r * math.sin(a)), (x + .3 * math.cos(a + 1.25), y + .3 * math.sin(a + 1.25))], 1.8, amp=0)
        self.forme(cercle(x, y, .28), ENCRE, 1)

    def barres(self, xs, y, h, pas, l=.6):
        """Cinq barres de la plus longue à la plus courte ; la 1, la 3 et la 5 brillent."""
        for i, x in enumerate(xs):
            self.forme(rect(x - l / 2, y, l, h - i * pas), TERNE if i % 2 else BARRE, 2.6)
            if i % 2 == 0:
                self.trait([(x - .12, y + .2), (x - .12, y + h - i * pas - .25)], 3, '#fdf0c4', amp=0)


G = 14  # largeur d'une énigme
c = Planche('Les énigmes de l’Airain creux', 3 * G - 3, 28.6, echelle=None, graine=5, exterieur=True)


def titre(x, y, n, t):
    c._add(f'<circle cx="{(x + .9) * C:.0f}" cy="{y * C:.0f}" r="19" fill="{SOL}" stroke="{ENCRE}" stroke-width="2.6"/>')
    c.nu(x + .9, y, n, 24); c.texte(x + 1.65, y, t, 27, gras=True, ancre='start')


def rouge(x, y, t, taille=23, **k):
    c.texte(x, y, t, taille, ROUGE, gras=True, mj=True, **k)


# ================= 1. Les cinq barres (0, 0) =================
titre(0, .9, 1, 'La porte aux cinq barres')
c.forme(rect(.5, 1.7, 13, 7.1), MUR, 3)
c.forme(rect(1, 3, 3.2, 5.8), LAITON, 3.4)
c.texte(2.6, 5.7, 'porte sans\npoignée', 23, italique=True)
BX = [5.4, 6.7, 8, 9.3, 10.6]
c.forme(rect(4.9, 3.85, 6.2, .24), CUIVRE, 2)
c.barres(BX, 4.12, 4.1, .62)
c.forme(rect(5.6, 2.1, 2.4, .95), '#3a2e22', 2.6)
for i in range(1, 7):
    c.trait([(5.6 + i * .343, 2.1), (5.6 + i * .343, 3.05)], 3, LAITON, amp=0)
c.vapeur(8.35, 3.1, .95); c.texte(8.8, 2.6, 'grille à vapeur', 23, italique=True, ancre='start')
for i in range(8):
    c.forme(cercle(12.4 + (.05 if i % 2 else -.05), 4 + i * .21, .1), 'none', 1.8)
c.forme(rect(12.3, 5.7, .2, 1.5), '#a07a48', 1.8); c.forme(rect(11.85, 7, 1.1, .6), LAITON, 2.4)
c.texte(12.4, 8.1, 'maillet', 23, italique=True)
for i, n in ((0, '1'), (4, '2'), (2, '3')):
    c.ordre(BX[i], 4.12 + 4.1 - i * .62 - .6, n)
rouge(7, 9.4, 'La longue, la courte, celle du milieu.\nPuis deux respirations sans rien toucher.')

# ================= 3. Le tambour (0, 11) =================
Y = 11
c.trait([(.5, Y - .35), (G - .5, Y - .35)], 2)
titre(0, Y + .6, 3, 'Le tambour du carrefour')
c.forme(rect(.5, Y + 1.4, 13, 5), LAITON, 3.2); c.forme(rect(.8, Y + 1.7, 12.4, 4.4), '#ecd6a2', 1.8)
OX, OY, A, P = 1.6, Y + 3.8, 1.2, 7.2
onde = lambda t: OY + A * math.cos(2 * math.pi * t)
c.courbe([(OX + P * t / 60, onde(t / 60)) for t in range(91)], 5, '#6b4d1f')
for k, m in ((.25, 'point'), (.5, 'plein'), (1, 'vide'), (1.25, 'point'), (1.5, 'plein')):
    c.marque(OX + P * k, onde(k), m, 1.4 if m == 'point' else 1.1)
rouge(OX + P * .25 + .45, onde(.25) + .25, 'il monte', ancre='start'); rouge(OX + P * .5, onde(.5) - .62, 'au plus fort'); rouge(OX + P, onde(1) + .6, 'au plus bas')
for x, m, nom, quand, but in ((2.6, 'point', 'à gauche', 'le son monte', 'le boyau'), (7, 'plein', 'en face', 'le plus fort', 'la Garde'), (11.4, 'vide', 'à droite', 'le plus bas', 'le Veilleur')):
    c.iris(x, Y + 8.4, 1.15); c.marque(x - 1.55, Y + 7.5, m, 1.15)
    c.texte(x, Y + 10.1, nom, 24, gras=True); rouge(x, Y + 10.85, quand)
    c.texte(x, Y + 11.55, 'vers ' + but, 23, ROUGE, italique=True, mj=True)

# ================= 2. Le couloir (14, 0) =================
X = G
c.trait([(X, .5), (X, 28.1)], 2)
titre(X, .9, 2, 'Le couloir de dalles')
HR, X0, L, BAS = .95, X + 3, 5, 18.3
haut = BAS - 16 * HR
y = lambda n: BAS - (n - .5) * HR
for x in (X0 - .5, X0 + L):
    c.forme(rect(x, haut - .2, .5, 16 * HR + .4), '#bda878', 2.6)
for n in range(1, 17):
    c.forme(rect(X0, BAS - n * HR, L, HR), '#efe2c0' if n % 2 else SOL, 2)
for n in (3, 6, 11, 14):
    c.forme(rect(X0, BAS - n * HR, L, HR), ROUGE, 2.4, ROUGE, mj=True, opacite=.3)
for n in range(1, 17):
    c.nu(X0 - 1.1, y(n), str(n), 24)
    t = str((n - 1) % 8 % 3 + 1)
    c.texte(X0 + L + 1.05, y(n), t, 24, ROUGE, gras=t == '3', mj=True)
for n in (3, 6, 9):
    for s in (1, -1):
        c.trait([(X0 + 2.1, y(n) - .3 * s), (X0 + 2.9, y(n) + .3 * s)], 6, '#8b857a', amp=.03)
c.forme(affinity.rotate(rect(X0 + 2, y(1) - .1, .7, .2), 18), '#fbf7ea', 2); c.texte(X0 + 3, y(1), 'craie', 21, italique=True, ancre='start')
c.forme(rect(X0 - .1, BAS - 8 * HR - .13, L + .2, .26), CUIVRE, 2.4)
c.texte(X0 + 2.5, y(8) + .05, 'bande de cuivre', 21, italique=True)
rouge(X0 + 3.1, y(9), 'sûre', 22, ancre='start')
b = y(11)
c.forme(affinity.scale(cercle(X0 + 2.7, b, .42), 3.4, 1), ROUGE, 0, opacite=.4)
for d in (-.2, .05):
    c.forme(rect(X0 + 2.95, b + d, 1.05, .17), '#7a6442', 1.6)
c.forme(rect(X0 + 1.85, b - .27, 1.2, .54), '#6f8448', 2.2); c.forme(cercle(X0 + 1.55, b, .23), '#c9a27a', 2.2)
c.texte(X0 + L + 1.75, haut - .5, 'compte', 21, ROUGE, italique=True, mj=True)
c.fleche(X0 + 2.5, BAS + 1.15, X0 + 2.5, BAS + .3); c.texte(X0 + 2.9, BAS + .8, 'entrée', 21, italique=True, ancre='start')
c.fleche(X0 + 2.5, haut - .3, X0 + 2.5, haut - 1.15); c.texte(X0 + 2.9, haut - .75, 'sortie', 21, italique=True, ancre='start')
rouge(X + 5.5, BAS + 1.7, 'Enjamber 3, 6, 11 et 14.\nOn repart à 1 après le cuivre.', 22)

# ================= 4. Les trois cubes (25, 0) =================
X = G + 11
c.trait([(X, .5), (X, 28.1)], 2)
titre(X, .9, 4, 'La porte aux trois cubes')
c.forme(rect(X + .4, 1.7, 13.2, 5.6), LAITON, 3.4); c.forme(rect(X + .65, 1.95, 12.7, 5.1), '#e2c78d', 1.8)
TX, TY, T = (X + 2.45, X + 6.7, X + 10.95), 3.95, 1.9
for x in TX:
    c.forme(rect(x - T / 2 - .15, TY - T / 2 - .15, T + .3, T + .3), CUIVRE, 2); c.forme(rect(x - T / 2, TY - T / 2, T, T), '#4a3c2c', 2.6)
c.forme(cercle(TX[0], TY, .5), LAITON, 2.2); c.forme(cercle(TX[0], TY, .3), '#1f1812', 1.8)
c.forme(rect(TX[1] - .42, TY + .25, .84, .7), '#cdbb92', 2); c.forme(rect(TX[1] - .62, TY + .02, 1.24, .26), '#cdbb92', 2)
for _ in range(46):
    a, d, t = c.r.uniform(0, 6.3), .75 * math.sqrt(c.r.random()), c.r.uniform(0, 3.1)
    px, py = TX[2] + d * math.cos(a), TY + d * math.sin(a)
    c.trait([(px, py), (px + .16 * math.cos(t), py + .16 * math.sin(t))], 1.8, '#c9ccc6', amp=0)
for x, t in zip(TX, ('bout de tuyau', 'haut de pilier', 'limaille de fer')):
    c.texte(x, 2.4, t, 22, italique=True)


def mot(x, y, signes):
    """Écriture inventée : des traits droits, un signe par lettre."""
    formes = {'a': [((0, 0), (0, 1)), ((0, 0), (1, .5))], 'b': [((0, 1), (.5, 0)), ((.5, 0), (1, 1))], 'c': [((0, 0), (1, 0)), ((.5, 0), (.5, 1))],
              'd': [((0, 0), (0, 1)), ((0, 1), (1, 1)), ((1, 1), (1, .4))], 'e': [((0, .5), (1, .5)), ((1, 0), (1, 1))], 'f': [((0, 0), (1, 1)), ((0, 1), (.45, .55))]}
    for i, s in enumerate(signes):
        x0 = x + (i - len(signes) / 2) * .46 + .07
        for (a, b), (d, e) in formes[s]:
            c.trait([(x0 + a * .32, y + b * .46), (x0 + d * .32, y + e * .46)], 3.4, '#4a3416', amp=0)


for x, s, t, l in zip(TX, ('afceb', 'adbfe', 'becadf'), ('« pousse »', '« porte »', '« retient »'), 'ABC'):
    mot(x, 5.3, s); rouge(x, 6.4, t); c.ordre(x + 1.75, TY, l)
CY, t = 9.6, 1.5
for x, nom, l in zip(TX, ('lourd', 'aimanté', 'brûlant'), 'BCA'):
    d = .4
    c.forme(rect(x - 1.05, CY + t / 2, 2.3, .45), '#cdbb92', 2.2)
    c.forme(poly((x - t / 2, CY - t / 2), (x - t / 2 + d, CY - t / 2 - d), (x + t / 2 + d, CY - t / 2 - d), (x + t / 2, CY - t / 2)), '#ecd6a2', 2.4)
    c.forme(poly((x + t / 2, CY - t / 2), (x + t / 2 + d, CY - t / 2 - d), (x + t / 2 + d, CY + t / 2 - d), (x + t / 2, CY + t / 2)), '#b98f45', 2.4)
    c.forme(rect(x - t / 2, CY - t / 2, t, t), LAITON, 2.8)
    c.texte(x + .1, CY + 1.65, nom, 24, italique=True); c.ordre(x, CY, l)
q = TX[1] - .8
c.forme(poly((q - 1.5, CY - .1), (q, CY - .17), (q, CY + .17), (q - 1.5, CY + .1), (q - 1.7, CY)), '#c9ccc6', 2); c.forme(rect(q - 2.1, CY - .09, .45, .18), '#7a6442', 1.6)
c.vapeur(TX[2] + 1.6, CY + .3); c.vapeur(TX[2] - 1.25, CY + .3)

# ================= 5. Les trois sphères (25, 12) =================
Y = 12
c.trait([(X + .5, Y - .1), (X + 13.5, Y - .1)], 2)
titre(X, Y + .8, 5, 'Les trois sphères')
SX, SY = X + 5.3, Y + 4.8
for r in (1.75, 3.05):
    c.forme(cercle(SX, SY, r), 'none', 6, ENCRE); c.forme(cercle(SX, SY, r), 'none', 3.2, CUIVRE)
    c.forme(rect(SX + r - .15, SY + .42, .3, .2), ENCRE, 1)
c.trait([(SX, SY), (SX + 4.4, SY)], 2.6, ROUGE, '7 6', mj=True, amp=0)
for a, r, q, f in ((2.5, 1.75, .36, '#e9e4d6'), (-2.2, 3.05, .55, '#c4705a')):
    c.forme(cercle(SX + r * math.cos(a), SY + r * math.sin(a), q), f, 2.6)
c.forme(cercle(SX, SY, .85), '#9fb4a4', 2.6); c.nu(SX, SY, 'Nirn', 22)
c.texte(SX + 3.05 * math.cos(-2.2) - .8, SY + 3.05 * math.sin(-2.2) - .15, 'Masser', 23, italique=True, ancre='end')
c.texte(X + 1.5, SY + 2.6, 'Secunda', 23, italique=True); c.trait([(X + 2, SY + 2.2), (SX - 1.75, SY + 1.3)], 1.6, amp=0)
for r, q in ((1.75, .36), (3.05, .55)):
    c.forme(cercle(SX + r, SY, q), SOL, 3, ROUGE, mj=True)
rouge(SX + 5.85, SY - 1.7, 'les deux lunes\nsur une ligne', 22); c.texte(SX + 5.85, SY, 'côté est', 22, ROUGE, italique=True, mj=True)
c.trait([(SX + 1.75, SY + .7), (SX + 3.6, SY + 2.6)], 1.6, amp=0); c.trait([(SX + 3.05, SY + .7), (SX + 3.8, SY + 2.55)], 1.6, amp=0)
c.texte(SX + 3.6, SY + 2.95, 'butées', 23, italique=True, ancre='start')

# ================= 6. La berceuse (25, 20.4) =================
Y = 20.6
c.trait([(X + .5, Y - .1), (X + 13.5, Y - .1)], 2)
titre(X, Y + .8, 6, 'La berceuse du cristal')
c.forme(rect(X + .5, Y + 1.7, 6.3, 5), '#ecd6a2', 2.8)
for k, (nom, suite) in enumerate((('motif de la porte', (3, 1, 2)), ('le même à l’envers', (2, 1, 3)))):
    yy = Y + 2.25 + k * 2.4
    c.texte(X + 3.65, yy, nom, 21, italique=True)
    for i, h in enumerate(suite):
        c.forme(rect(X + 1.5 + i * 1.05, yy + .45, .4, .45 * h), '#6b4d1f', 1)
    c.trait([(X + 4.7, yy + .7), (X + 5.7, yy + .7)], 3, '#6b4d1f', '3 9', amp=0)
c.texte(X + 3.65, Y + 7.1, 'page du journal', 22, italique=True)
BX = [X + 8 + i * 1.15 for i in range(5)]
c.forme(rect(X + 7.5, Y + 3.1, 5.6, .22), CUIVRE, 2); c.barres(BX, Y + 3.35, 3.2, .5, .55)
c.cristal(X + 10.3, Y + 2.35, .55); c.texte(X + 11, Y + 2.35, 'cristal', 22, italique=True, ancre='start')
for i, n in ((2, '1'), (4, '2'), (0, '3')):
    c.ordre(BX[i], Y + 3.35 + 3.2 - i * .5 - .55, n)
rouge(X + 10.2, Y + 7.1, 'puis deux respirations', 21)

LEGENDE = [
    (1, 'La porte aux cinq barres', 'L’indice est dans les murs. Ils fredonnent une note grave, une aiguë, une moyenne, puis se taisent. On répète la même chose avec le maillet, silence compris. Trois barres brillent, polies par l’usage.', False),
    (2, 'Le couloir de dalles', 'L’indice, c’est le mort. Ses croix tombent toutes les trois rangées, et il est tombé sur la 11. La bande de cuivre remet le compte à zéro. À droite, en rouge, ce compte : chaque 3 est un piège.', False),
    (3, 'Le tambour du carrefour', 'L’indice est gravé sur le pupitre. La vague montre le bourdonnement qui enfle et retombe. On frappe le tambour une seule fois, au moment dessiné, et la porte qui a la même marque s’ouvre.', False),
    (4, 'La porte aux trois cubes', 'L’indice est au fond des trous. Le cube brûlant va à gauche, le lourd au milieu (« porte » veut dire « soutient »), l’aimant à droite. Montrez ce dessin quand quelqu’un a pris les cubes en main.', False),
    (5, 'Les trois sphères', 'L’indice, c’est le ciel que Yara a montré au bivouac. On pousse les deux lunes contre leurs butées. Secunda passe devant Masser et la tablette se libère.', False),
    (6, 'La berceuse du cristal', 'L’indice est dans le journal. Le premier motif ouvre la porte, le même à l’envers endort la ruine : la barre du milieu, la courte, la longue, puis deux respirations.', False),
]
SIGNES = 'La solution est en rouge. Elle n’apparaît pas sur les dessins à montrer aux joueurs.'
VUES = [
    ('Première énigme', 'Au Seuil, une porte lisse et cinq barres de métal.', (.05, .1, 13.85, 10.5), [1]),
    ('Deuxième énigme', 'Seize rangées de dalles à traverser, vues de dessus.', (14.15, .1, 24.85, 21.2), [2]),
    ('Troisième énigme', 'Au carrefour, une vague gravée et trois portes rondes.', (.05, 10.8, 13.85, 23), [3]),
    ('Quatrième énigme', 'Dans la Garde, trois trous dans la porte et trois cubes.', (25.12, .1, 38.9, 11.8), [4]),
    ('Cinquième énigme', 'Dans l’atelier, deux lunes tournent autour de Nirn.', (25.12, 12, 38.9, 20.4), [5]),
    ('Sixième énigme', 'Avant de prendre le cristal, on peut endormir la ruine.', (25.12, 20.6, 38.9, 28.4), [6]),
]
