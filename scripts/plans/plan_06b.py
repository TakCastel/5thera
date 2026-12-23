import re
from carte import *

ID = 'act-ii--the-hollow-brass-enigmes'
LAITON, BARRE, CUIVRE, MUR = '#d9b878', '#c99a45', '#c98a5a', '#e6d7b0'


class Planche(Carte):
    """Planche de détails : pas de nord, puisque ce n'est pas une vue de dessus."""

    def svg(self, joueurs=False):
        return re.sub(r'<path d="M[\d.]+,[\d.]+l8,26l-8,-6l-8,6z"[^>]*/><text[^>]*>N</text>', '', super().svg(joueurs))

    def ordre(self, x, y, n, r=.42):
        self.forme(cercle(x, y, r), ROUGE, 1, ROUGE, mj=True)
        self.texte_nu(x, y, n, 22, SOL, mj=True)

    def texte_nu(self, x, y, t, taille, couleur=ENCRE, mj=False):
        self._add(f'<text x="{x * C:.1f}" y="{y * C + taille * .35:.1f}" font-family="{SERIF}" font-size="{taille}" font-weight="bold" fill="{couleur}" text-anchor="middle">{t}</text>', mj)

    def courbe(self, pts, l, couleur=ENCRE, mj=False, fond='none'):
        self._add(f'<path d="M{"L".join(self._p(*p) for p in pts)}" fill="{fond}" stroke="{couleur}" stroke-width="{l}" stroke-linecap="round" stroke-linejoin="round"/>', mj)

    def marque(self, x, y, m, k=1.0):
        self.forme(cercle(x, y, (.13 if m == 'point' else .3) * k), SOL if m == 'vide' else ENCRE, 3.4)

    def vapeur(self, x, y, h=1.2, n=3, e=.4):
        for i in range(n):
            x0 = x + (i - (n - 1) / 2) * e
            self.courbe([(x0 + .13 * math.sin(t * .9), y - h * t / 10) for t in range(11)], 2, '#7d8a86')

    def mur(self, g):
        """Mur de grands blocs, vu de face."""
        self.forme(g, MUR, 3)
        x0, y0, x1, y1 = g.bounds
        k, y = 0, y0
        while y < y1 - .1:
            if k:
                self.trait([(x0 + .05, y), (x1 - .05, y)], 1.1, '#bfa974', amp=.01)
            x = x0 + (1.1 if k % 2 else 2.2)
            while x < x1 - .1:
                self.trait([(x, y + .05), (x, min(y + 1.2, y1) - .05)], 1.1, '#bfa974', amp=.01)
                x += 2.2
            y += 1.2
            k += 1


c = Planche('Les énigmes de l’Airain creux', 33, 35, echelle=None, graine=5, exterieur=True)
GX = 20.6
c.trait([(GX, .5), (GX, 34.5)], 2.2); c.trait([(.5, 11.6), (GX - .4, 11.6)], 2.2); c.trait([(.5, 22.9), (GX - .4, 22.9)], 2.2)


def titre(x, y, n, t):
    c.numero(x, y, n); c.texte(x + .65, y, t, 23, gras=True, ancre='start')


# ================= 1. Les cinq barres =================
titre(1, 1, 1, 'La porte aux cinq barres')
c.mur(rect(.7, 2, 19.2, 7.3))
c.forme(rect(1.5, 3, 4.2, 6.3), LAITON, 3.4); c.forme(rect(1.85, 3.35, 3.5, 5.95), '#e2c78d', 1.6)
for x in (1.68, 5.52):
    for y in (3.5, 5, 6.5, 8):
        c.forme(cercle(x, y, .07), ENCRE, 1)
c.texte(3.6, 6.2, 'porte lisse', 17, italique=True)
BX = [7.8, 9.6, 11.4, 13.2, 15]
c.forme(rect(7, 4.4, 8.8, .24), CUIVRE, 2)
for i, x in enumerate(BX):
    h = 4.1 - i * .62
    c.forme(rect(x - .27, 4.72, .54, h), BARRE, 2.4)
    c.trait([(x - .12, 4.95), (x - .12, 4.5 + h)], 1.4, '#f3dfa8', amp=0)
    c.trait([(x, 4.5), (x, 4.9)], 2.4, amp=0)
c.forme(rect(9.9, 2.45, 3, 1), '#3a2e22', 2.6)
for i in range(1, 8):
    c.trait([(9.9 + i * .375, 2.45), (9.9 + i * .375, 3.45)], 3, LAITON, amp=0)
c.vapeur(13.4, 3.5, 1.1, 2, .35)
c.texte(14.2, 2.95, 'grille à vapeur', 17, italique=True, ancre='start')
c.forme(rect(17.3, 4.25, .6, .25), CUIVRE, 2)
for i in range(9):
    c.forme(cercle(17.6 + (.05 if i % 2 else -.05), 4.6 + i * .21, .1), 'none', 1.8)
c.forme(rect(17.5, 6.5, .2, 1.7), '#a07a48', 1.8); c.forme(rect(17.05, 8, 1.1, .6), LAITON, 2.4)
c.texte(18.05, 5.6, 'maillet', 17, italique=True, ancre='start')
c.texte(7.8, 10.1, 'la plus longue', 17, italique=True); c.texte(15, 10.1, 'la plus courte', 17, italique=True)
c.trait([(9.5, 10.1), (13.3, 10.1)], 1.6, amp=0); c.trait([(13.1, 9.98), (13.3, 10.1), (13.1, 10.22)], 1.6, amp=0)
for i, n in ((0, '1'), (4, '2'), (2, '3')):
    c.ordre(BX[i], 4.72 + 4.1 - i * .62 - .6 + (0 if i else 0), n)
c.texte(10.3, 10.9, 'Frapper 1, 2, 3 (grave, aiguë, moyenne), puis ne rien toucher pendant deux respirations.', 17, ROUGE, gras=True, mj=True)

# ================= 2. Les seize rangées =================
titre(GX + 1, 1, 2, 'Le couloir de dalles')
HR, X0, L, BAS = 1.72, 24.2, 5.2, 31.6
y = lambda n: BAS - (n - .5) * HR
haut = BAS - 16 * HR
for s in (0, 1):
    x = X0 - .65 if not s else X0 + L
    c.forme(rect(x, haut - .4, .65, 16 * HR + .8), '#bda878', 2.6)
for n in range(1, 17):
    c.forme(rect(X0, BAS - n * HR, L, HR), '#efe2c0' if n % 2 else SOL, 2)
    dec = 0 if n % 2 else .65
    for k in range(4):
        x = X0 + 1.3 * k + dec
        if X0 + .1 < x < X0 + L - .1:
            c.trait([(x, BAS - n * HR), (x, BAS - (n - 1) * HR)], 1, GRILLE, amp=.01)
for n in (3, 6, 11, 14):
    c.forme(rect(X0, BAS - n * HR, L, HR), ROUGE, 2.4, ROUGE, mj=True, opacite=.3)
    for x, s in ((X0, 1), (X0 + L, -1)):
        c.forme(poly((x - .3 * s, y(n) - .5), (x + .55 * s, y(n) - .12), (x + .62 * s, y(n) + .1), (x - .3 * s, y(n) + .5)), '#c9ccc6', 2, ROUGE, mj=True)
for n in range(1, 17):
    c.texte(X0 - 1.15, y(n), str(n), 21, gras=True)
    t = str((n - 1) % 8 % 3 + 1)
    c.texte(X0 + L + 1.15, y(n), t, 21, ROUGE, gras=t == '3', mj=True)
for n in (3, 6, 9):
    for s in (1, -1):
        c.trait([(X0 + 2.05, y(n) - .5 * s), (X0 + 3.15, y(n) + .5 * s)], 7, '#8b857a', amp=.05)
c.forme(affinity.rotate(rect(X0 + 2.2, y(1) - .13, .9, .26), 18), '#fbf7ea', 2)
c.texte(X0 + 3.4, y(1), 'craie', 17, italique=True, ancre='start')
c.forme(rect(X0 - .1, BAS - 8 * HR - .19, L + .2, .38), CUIVRE, 2.4)
c.texte(X0 + 2.6, BAS - 8 * HR + .55, 'bande de cuivre', 17, italique=True)
# le corps sur la rangée 11
b = y(11)
c.forme(unary_union([affinity.scale(cercle(X0 + 2.7, b + .1, .62), 2.3, 1), cercle(X0 + 3.9, b - .2, .5)]), ROUGE, 0, opacite=.4)
for d in (-.2, .14):
    c.forme(rect(X0 + 2.95, b + d - .05, 1.15, .24), '#7a6442', 1.8)
c.forme(rect(X0 + 1.75, b - .36, 1.3, .72), '#6f8448', 2.2)
c.forme(couloir([(X0 + 1.9, b - .3), (X0 + 1.4, b - .6)], .22), '#6f8448', 1.8)
c.forme(couloir([(X0 + 1.9, b + .3), (X0 + 2.5, b + .66)], .22), '#6f8448', 1.8)
c.forme(cercle(X0 + 1.45, b, .28), '#c9a27a', 2.2)
# l'entrée et la sortie
c.fleche(X0 + 2.6, BAS + 1.35, X0 + 2.6, BAS + .25); c.texte(X0 + 3.1, BAS + 1, 'entrée, au sud', 17, italique=True, ancre='start')
c.fleche(X0 + 2.6, haut - .25, X0 + 2.6, haut - 1.35); c.texte(X0 + 3.1, haut - .95, 'sortie, au nord', 17, italique=True, ancre='start')
c.trait([(X0 + L + .7, BAS - 8 * HR), (X0 + L + 2.6, BAS - 8 * HR)], 3, ROUGE, mj=True, amp=0)
c.texte(X0 + L + 2.62, BAS - 8 * HR - .85, 'on repart\nà 1', 16, ROUGE, italique=True, mj=True)
c.texte(X0 + 4.25, y(9) - .2, 'sans\ndanger', 16, ROUGE, italique=True, mj=True)
c.texte(27, 33.75, 'Enjamber 3, 6, 11 et 14.', 19, ROUGE, gras=True, mj=True)
c.texte(27, 34.4, 'Le compte repart à zéro après le cuivre.', 16, ROUGE, italique=True, mj=True)

# ================= 3. Le bourdonnement =================
titre(1, 12.6, 3, 'Le pupitre du carrefour')
c.forme(rect(.9, 13.6, 11.6, 5.4), LAITON, 3.2); c.forme(rect(1.2, 13.9, 11, 4.8), '#ecd6a2', 1.8)
for x in (1.05, 12.35):
    for yy in (13.75, 18.85):
        c.forme(cercle(x, yy, .1), ENCRE, 1)
OX, OY, A, P = 1.7, 16.3, 1.5, 5.0
onde = lambda t: OY + A * math.cos(2 * math.pi * t)
c.courbe([(OX + P * t / 60, onde(t / 60)) for t in range(121)], 4.5, '#6b4d1f')
for k in (0, 1):
    c.marque(OX + P * (k + .25), onde(.25), 'point', 1.35)
    c.marque(OX + P * (k + .5), onde(.5), 'plein')
c.marque(OX + P, onde(1), 'vide')
c.texte(6.7, 19.55, 'la vague gravée sur le rebord', 17, italique=True)
for k, dx, dy, t in ((.25, 1.15, .55, 'ça monte'), (.5, 0, -.62, 'au plus fort'), (1, 0, .62, 'au plus bas')):
    c.texte(OX + P * k + dx, onde(k) + dy, t, 16, ROUGE, gras=True, mj=True)
c.fleche(OX + .1, 13.35, OX + 2 * P, 13.35, ROUGE, mj=True)
c.texte(8.6, 12.8, 'le temps : 10 secondes par vague', 15, ROUGE, italique=True, ancre='start', mj=True)
for i, (m, nom, but, sol) in enumerate((('point', 'à gauche', 'le boyau', 'quand le son monte'), ('plein', 'en face', 'la Garde', 'au plus fort'), ('vide', 'à droite', 'le Veilleur', 'au plus bas'))):
    px, py, r = 14.65, 14.35 + i * 2.75, 1.05
    c.forme(cercle(px, py, r), LAITON, 3)
    for j in range(8):
        a = 2 * math.pi * j / 8
        c.trait([(px + r * math.cos(a), py + r * math.sin(a)), (px + .3 * math.cos(a + 1.25), py + .3 * math.sin(a + 1.25))], 1.8, amp=0)
    c.forme(cercle(px, py, .28), ENCRE, 1)
    c.marque(16.35, py - .45, m, .9)
    c.texte(16.85, py - .45, nom, 18, ancre='start', gras=True)
    c.texte(16.05, py + .15, sol, 16, ROUGE, gras=True, ancre='start', mj=True)
    c.texte(16.05, py + .65, 'ouvre vers ' + but.replace('le Veilleur', 'le Veilleur'), 15, ROUGE, italique=True, ancre='start', mj=True)
# le tambour
c.forme(unary_union([rect(2.5, 21, 3, .9), affinity.scale(cercle(4, 21.9, 1.5), 1, .28)]), LAITON, 2.4)
c.forme(affinity.scale(cercle(4, 21, 1.5), 1, .32), '#efe2c0', 2.4)
c.texte(5.9, 21.45, 'le tambour, au centre du pupitre', 17, italique=True, ancre='start')

# ================= 4. Les trois cubes =================
titre(1, 23.9, 4, 'La porte aux trois cubes')
c.forme(rect(.9, 24.8, 18.8, 5), LAITON, 3.4); c.forme(rect(1.2, 25.1, 18.2, 4.42), '#e2c78d', 1.8)
for x in (1.05, 5.7, 10.3, 14.9, 19.55):
    for yy in (24.95, 29.66):
        c.forme(cercle(x, yy, .08), ENCRE, 1)
TX, TY, T = (4.2, 10.3, 16.4), 27.0, 1.9
for x in TX:
    c.forme(rect(x - T / 2 - .15, TY - T / 2 - .15, T + .3, T + .3), CUIVRE, 2)
    c.forme(rect(x - T / 2, TY - T / 2, T, T), '#4a3c2c', 2.6)
# au fond des trous : un bout de tuyau, le haut d'un pilier, de la limaille
c.forme(cercle(TX[0], TY, .5), LAITON, 2.2); c.forme(cercle(TX[0], TY, .3), '#1f1812', 1.8)
c.forme(rect(TX[1] - .42, TY + .25, .84, .8), '#cdbb92', 2); c.forme(rect(TX[1] - .62, TY + .02, 1.24, .26), '#cdbb92', 2)
for _ in range(46):
    a, d, t = c.r.uniform(0, 6.3), .75 * math.sqrt(c.r.random()), c.r.uniform(0, 3.1)
    px, py = TX[2] + d * math.cos(a), TY + d * math.sin(a)
    c.trait([(px, py), (px + .16 * math.cos(t), py + .16 * math.sin(t))], 1.8, '#c9ccc6', amp=0)
for x, t in zip(TX, ('un bout de tuyau', 'le haut d’un pilier', 'de la limaille de fer')):
    c.texte(x, 25.5, t, 16, italique=True)


def mot(x, y, signes):
    """Écriture inventée : des traits droits et des points, un signe par lettre."""
    formes = {'a': [((0, 0), (0, 1)), ((0, 0), (1, .5))], 'b': [((0, 1), (.5, 0)), ((.5, 0), (1, 1))], 'c': [((0, 0), (1, 0)), ((.5, 0), (.5, 1))],
              'd': [((0, 0), (0, 1)), ((0, 1), (1, 1)), ((1, 1), (1, .4))], 'e': [((0, .5), (1, .5)), ((1, 0), (1, 1))], 'f': [((0, 0), (1, 1)), ((0, 1), (.45, .55))]}
    n = len(signes)
    for i, s in enumerate(signes):
        x0 = x + (i - n / 2) * .46 + .07
        for (a, b), (d, e) in formes[s]:
            c.trait([(x0 + a * .32, y + b * .46), (x0 + d * .32, y + e * .46)], 3, '#4a3416', amp=0)


mot(TX[0], 28.3, 'afceb'); mot(TX[1], 28.3, 'adbfe'); mot(TX[2], 28.3, 'becadf')
for x, t in zip(TX, ('« pousse »', '« porte », soutient', '« retient »')):
    c.texte(x, 29.1, t, 17, ROUGE, gras=True, mj=True)
# les cubes, sur leurs socles, dans le désordre
CX, CYY = (4.2, 10.3, 16.4), 32.2
def cube(x, yy, t=1.35):
    d = .38
    c.forme(poly((x - t / 2 - .3, yy + t / 2), (x + t / 2 + .5, yy + t / 2), (x + t / 2 + .3, yy + t / 2 + .5), (x - t / 2 - .1, yy + t / 2 + .5)), '#cdbb92', 2.2)
    c.forme(rect(x - t / 2, yy - t / 2, t, t), LAITON, 2.8)
    c.forme(poly((x - t / 2, yy - t / 2), (x - t / 2 + d, yy - t / 2 - d), (x + t / 2 + d, yy - t / 2 - d), (x + t / 2, yy - t / 2)), '#ecd6a2', 2.4)
    c.forme(poly((x + t / 2, yy - t / 2), (x + t / 2 + d, yy - t / 2 - d), (x + t / 2 + d, yy + t / 2 - d), (x + t / 2, yy + t / 2)), '#b98f45', 2.4)
    c.forme(rect(x - t / 2 + .2, yy - t / 2 + .2, t - .4, t - .4), 'none', 1.4)
for x in CX:
    cube(x, CYY)
# lourd (à gauche), aimant (au milieu), vapeur (à droite)
c.trait([(3.1, CYY + 1.0), (2.4, CYY + 1.25)], 2); c.trait([(3.2, CYY + 1.2), (2.9, CYY + 1.55)], 2); c.trait([(5.5, CYY + 1.0), (6.1, CYY + 1.25)], 2)
c.forme(poly((8.05, CYY - .1), (9.35, CYY - .17), (9.35, CYY + .17), (8.05, CYY + .1), (7.8, CYY)), '#c9ccc6', 2)
c.forme(rect(7.35, CYY - .09, .5, .18), '#7a6442', 1.6)
for s in (-.35, .35):
    c.trait([(9.0, CYY + s), (9.35, CYY + s)], 1.6, amp=0)
c.forme(rect(11.42, CYY + .1, .42, .42), 'none', 3, '#7d8a86')
c.vapeur(17.75, CYY + .1, 1.1, 2, .32); c.vapeur(15.25, CYY + .2, 1.1, 2, .32)
for x, t in zip(CX, ('lourd comme un homme', 'attire le métal', 'brûlant, il souffle')):
    c.texte(x, 34.15, t, 17, italique=True)
# même lettre rouge sur le cube et à côté du trou qui l'attend
for x, t in zip(CX, 'BCA'):
    c.ordre(x, CYY, t)
for x, t in zip(TX, 'ABC'):
    c.ordre(x + 1.75, TY, t)

LEGENDE = [
    (1, 'La porte aux cinq barres', 'On répète le fredonnement des murs : la barre la plus longue, la plus courte, celle du milieu, puis deux respirations sans rien toucher. Les barres utiles sont polies par l’usage.', False),
    (2, 'Le couloir aux seize rangées', 'Une rangée sur trois est piégée et la bande de cuivre remet le compte à zéro. En rouge, à droite, le compte rangée par rangée : chaque 3 est un piège. Il faut enjamber les rangées 3, 6, 11 et 14.', False),
    (3, 'Le carrefour aux trois portes', 'La vague montre la force du bourdonnement. Chaque marque dit à quel moment frapper le tambour, une seule fois, pour ouvrir la porte qui la porte.', False),
    (4, 'La porte aux trois cubes', 'Le cube à vapeur va à gauche (A), le lourd au milieu (B), l’aimant à droite (C). Les cubes se ressemblent : montrez ce dessin seulement quand quelqu’un les a pris en main.', False),
]
SIGNES = 'Tout ce qui est en rouge est la solution : la version pour les joueurs ne le montre pas. Attendez qu’ils aient vu chaque énigme avant de sortir la feuille, ou cachez les autres avec une carte.'
