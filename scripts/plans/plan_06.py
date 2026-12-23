from carte import *

ID = 'act-ii--the-hollow-brass'
LAITON, CUIVRE, ROC, BOIS = '#d9b878', '#c98a5a', '#d8c8a2', '#a87b2c'


class Ruine(Carte):
    """Un peu de matériel dwemer, et des pastilles qu'on peut grossir pour les vues larges."""

    def iris(self, x, y, marque, mx, my, r=.62):
        """Porte ronde à lamelles, et sa marque à côté."""
        self.sols.append(rect(x - .45, y - .45, .9, .9))
        self.forme(cercle(x, y, r), LAITON, 2.4)
        for i in range(7):
            a = 2 * math.pi * i / 7
            self.trait([(x + r * math.cos(a), y + r * math.sin(a)), (x + r * .28 * math.cos(a + 1.3), y + r * .28 * math.sin(a + 1.3))], 1.4, amp=0)
        self.forme(cercle(x, y, r * .26), ENCRE, 1)
        self.forme(cercle(mx, my, .1 if marque == 'point' else .24), SOL if marque == 'vide' else ENCRE, 3)

    def corps(self, x, y, couleur, angle=0, k=1):
        g = unary_union([cercle(x - .42 * k, y, .13 * k), rect(x - .27 * k, y - .14 * k, .42 * k, .28 * k)])
        j = unary_union([rect(x + .15 * k, y - .13 * k, .38 * k, .1 * k), rect(x + .15 * k, y + .03 * k, .38 * k, .1 * k)])
        for f, col in ((j, '#a8926a'), (g, couleur)):
            self.forme(affinity.rotate(f, angle, origin=(x, y)), col, 1.4)

    def cote_(self, x, y1, y2, t, ancre='start', taille=20):
        self.trait([(x, y1), (x, y2)], 1.8, amp=0)
        for y in (y1, y2):
            self.trait([(x - .14, y), (x + .14, y)], 1.8, amp=0)
        self.texte(x + (.25 if ancre == 'start' else -.25), (y1 + y2) / 2, t, taille, ancre=ancre)

    def numero(self, x, y, n, mj=False, k=1.0):
        self._add(f'<circle cx="{x * C:.1f}" cy="{y * C:.1f}" r="{16 * k:.1f}" fill="{SOL}" stroke="{ENCRE}" stroke-width="{2.4 * k:.1f}"/><text x="{x * C:.1f}" y="{y * C + 7 * k:.1f}" font-family="{SERIF}" font-size="{20 * k:.1f}" font-weight="bold" fill="{ENCRE}" text-anchor="middle">{n}</text>', mj)

    def ennemi(self, x, y, lettre='E', mj=True, k=1.0):
        self._add(f'<circle cx="{x * C:.1f}" cy="{y * C:.1f}" r="{15 * k:.1f}" fill="{ROUGE}"/><text x="{x * C:.1f}" y="{y * C + 6.5 * k:.1f}" font-family="{SERIF}" font-size="{19 * k:.1f}" font-weight="bold" fill="{SOL}" text-anchor="middle">{lettre}</text>', mj)


c = Ruine('L’Airain creux', 36, 49, echelle='1 case = 1,5 m, soit 2 pas (sauf les deux vues de côté)', graine=6)
AX = 10  # axe sud-nord

# ================= 1. Le puits, 2. le Seuil =================
c.salle(cercle(AX, 46.5, 1.7))
c.forme(cercle(AX, 47.4, .7), '#cdbb92', 2.4)
c.echelle_(AX, 47.4)
c.numero(6.1, 47.4, 1); c.nom(7.42, 47.4, 'Puits', 22); c.texte(6.9, 48.15, 'entrée', 18, italique=True)
c.fleche(8.4, 47.4, 9.2, 47.4)
c.numero(AX - .75, 45.55, 2); c.nom(AX, 46.35, 'Seuil', 21)
c.porte(AX, 44.7, 'h', 1.1)
for i in range(5):  # les cinq barres, à droite de la porte
    c.trait([(AX + .5 + i * .16, 45.35), (AX + .5 + i * .16, 45.98 - i * .09)], 4, BOIS, amp=0)
c.texte(12.1, 45.3, 'porte aux\ncinq barres', 18, italique=True, ancre='start')
c.trait([(11.98, 45.5), (11.35, 45.6)], 1.6, amp=0)

# ================= 3. Le couloir aux seize rangées =================
L, R0, HR = 1.9, 44.45, .56
XG = AX - L / 2
c.salle(rect(XG, 33.3, L, R0 - 33.3))
rang = lambda n: R0 - (n - .5) * HR
for n in range(1, 17):
    c.forme(rect(XG + .08, R0 - n * HR, L - .16, HR), '#efe2c0' if n % 2 else SOL, 1.2)
for n in (3, 6, 11, 14):
    c.forme(rect(XG + .08, R0 - n * HR, L - .16, HR), ROUGE, 1.6, ROUGE, mj=True, opacite=.32)
for n in range(1, 17):
    c._add(f'<text x="{(XG + .42) * C:.1f}" y="{rang(n) * C + 6:.1f}" font-family="{SERIF}" font-size="17" font-weight="bold" fill="{ENCRE}" text-anchor="middle">{n}</text>')
for n in (3, 6, 9):
    for s in (1, -1):
        c.trait([(AX + .22, rang(n) - .16 * s), (AX + .62, rang(n) + .16 * s)], 3, '#7d766a', amp=0)
c.forme(rect(XG, R0 - 8 * HR - .08, L, .16), CUIVRE, 1.4)
c.corps(AX + .36, rang(11), '#6f8448', k=.92)
c.numero(12.1, rang(8) - .1, 3); c.nom(13, rang(8) + .75, 'Couloir\nde dalles', 22)
c.forme(rect(AX + L / 2 - .02, rang(1) - .2, .4, .4), SOL, 2.4, ROUGE, mj=True)
c.trait([(AX + L / 2 + .08, rang(1) + .1), (AX + L / 2 + .28, rang(1) - .12)], 3, ROUGE, mj=True, amp=0)
c.texte(AX + 1.6, rang(1), 'levier', 18, ROUGE, italique=True, ancre='start', mj=True)
c.texte(XG - .3, rang(11), 'le mort', 18, italique=True, ancre='end')

# ================= 4. Le carrefour =================
CY = 31.3
c.salle(cercle(AX, CY, 2.6))
c.forme(cercle(AX, CY, .62), LAITON, 2.4); c.forme(cercle(AX, CY, .42), '#efe2c0', 1.4)
c.texte(AX, CY - .95, 'tambour', 21, italique=True)
c.nom(AX, CY + 1.2, 'Carrefour', 25)
c.numero(AX + 1.15, CY + .1, 4, k=1.05)

# ================= 7. La Garde =================
c.salle(rect(7.5, 22, 5, 5)); c.salle(rect(AX - 1.1, 27, 2.2, 1.95))
for x in (8, 12):
    for y in (22.5, 26.5):
        c.colonne(x, y, .28)
for x, y in ((AX, 24.35), (AX - 1.15, 25.4), (AX + 1.15, 25.4)):
    c.forme(cercle(x, y, .42), '#cdbb92', 1.8); c.forme(rect(x - .23, y - .23, .46, .46), LAITON, 1.8)
c.porte(AX, 21.75, 'h', 3, 'simple')
for x in (AX - .9, AX, AX + .9):
    c.forme(rect(x - .16, 21.62, .32, .26), ENCRE, 1)
c.corps(AX, 22.5, '#94795a', 12)
c.texte(AX, 23.35, 'porte aux trois cubes', 18, italique=True)
c.nom(AX, 26.35, 'Garde', 25); c.numero(11.85, 24.2, 7)
c.iris(AX, 28.72, 'plein', AX - 1.05, 29.45)
c.fleche(AX, 27.95, AX, 27.15)
c.texte(11.55, 28.35, 'vers\nla Garde', 21, italique=True, ancre='start')
c.texte(6.55, 29.6, 'boyau', 21, italique=True)

# ================= 5. Le boyau =================
c.salle(couloir([(7.6, CY), (5.2, CY), (5.2, 21.1), (7.1, 21.1)], .7))
c.iris(7.4, CY, 'point', 8.3, CY - .45)
c.numero(6.4, 23.8, 5); c.nom(6.43, 24.7, 'Boyau', 18)
c.fleche(5.2, 27.6, 5.2, 26.2); c.fleche(5.5, 21.1, 6.7, 21.1)
c.texte(5.85, 20.3, 'boyau', 21, italique=True)

# ================= 6. La salle du Veilleur =================
c.iris(12.6, CY, 'vide', 11.72, CY - .75)
c.salle(rect(13.05, CY - 1.5, 5, 3))
c.forme(rect(17.05, CY - 1.35, .85, 2.7), '#d9c59a', 2)
c.texte(16.8, CY - .55, 'établi', 21, italique=True, ancre='end')
c.numero(14.9, CY + .55, 6, k=1.05); c.nom(15.55, CY + 2.35, 'Salle du Veilleur', 25)
c.ennemi(13.65, CY - .95, 'V'); c.ennemi(17.47, CY + .5, 'B')

# ================= 8. La galerie, 9. la passerelle =================
c.salle(rect(7, 1.5, 6, 20))
for y in (18.2, 14.6, 4.6):
    for x in (5.4, 13.05):
        c.salle(rect(x if x < 9 else 12.9, y - 1, 1.7, 2)); c.forme(rect(x + .1, y - .85, 1.35, 1.7), '#e3d3ab', 1.2)
for x, y in ((13.75, 14.6), (6.1, 4.6)):
    c.gravats(x, y, .5); c.rouage(x, y - .1, .33, 8)
for k in (-.5, 0, .5):  # les trois tuyaux du centurion
    c.trait([(5.45, 18.2 + k), (6.05, 18.2 + k * .35)], 4, BOIS, mj=True)
c.ennemi(6.2, 18.2, 'C'); c.texte(5.6, 16.45, 'centurion', 21, ROUGE, italique=True, mj=True)
c.salle(rect(14.4, 4.05, 2.7, 1.1), mj=True)
c.fleche(16.9, 4.6, 14.4, 4.6, ROUGE, mj=True)
c.texte(15.3, 6.25, 'second centurion', 20, ROUGE, italique=True, mj=True)
# la passerelle, en L au nord
c.forme(unary_union([rect(7.06, 1.56, .95, 19.88), rect(7.06, 1.56, 2.9, .95)]), '#e2cc98', 2.2)
for i in range(1, 41):
    y = 2.45 + i * .46
    if not 7.3 < y < 13.4:
        c.trait([(7.08, y), (7.99, y)], 1, '#8a7447', amp=0)
c.trait([(8.01, 21.4), (8.01, 2.51), (9.96, 2.51)], 3.4, amp=0)
c.echelle_(10.25, 2.05); c.texte(10.6, 2.15, 'échelle', 21, italique=True, ancre='start')
c.numero(7.53, 8, 9); c.texte(7.45, 11, 'Passerelle', 23, gras=True, angle=-90)
# le portail et sa chaîne
for i in range(11):
    c.forme(rect(8.22 + i * .43, 9.68, .24, .24), ENCRE, 1)
c.trait([(8.1, 9.8), (12.9, 9.8)], 2, amp=0)
for i in range(6):
    c.forme(cercle(12.7, 9.45 - i * .19, .085), 'none', 2)
c.texte(10.4, 10.4, 'portail suspendu', 21, italique=True); c.texte(12.4, 8.95, 'chaîne', 21, italique=True, ancre='end')
c.numero(10.5, 13.5, 8, k=1.1); c.nom(10.5, 14.45, 'Galerie\ndes géants', 25)
c.fleche(AX, 21.3, AX, 20.15); c.texte(10.5, 19.55, 'entrée par la Garde', 21, italique=True)
# petite porte
c.porte(8.8, 1.25, 'h', 1); c.salle(rect(8.3, .55, 1, .5)); c.fleche(8.8, .85, 8.8, -.3)
c.texte(9.6, .3, 'petite porte, vers l’atelier', 21, italique=True, ancre='start')
c.piege(7.9, 2.03); c.texte(10.6, 3.3, 'trappe', 21, ROUGE, italique=True, ancre='start', mj=True)
c.trait([(10.5, 3.2), (8.2, 2.2)], 1.6, ROUGE, mj=True, amp=0)

# ================= 11 et 12, réservés au MJ =================
c.salle(couloir([(8.6, 33.45), (1.7, 33.45), (1.7, 27.5)], 1).difference(cercle(AX, CY, 2.75)), mj=True)
c.salle(rect(.5, 25, 2.4, 2.65), mj=True)
for i in range(15):
    c.trait([(2.6 + i * .3, 33.0), (2.6 + i * .3, 33.9)], 1.4, mj=True, amp=0)
for i in range(17):
    c.trait([(1.25, 32.7 - i * .3), (2.15, 32.7 - i * .3)], 1.4, mj=True, amp=0)
c.forme(affinity.rotate(rect(8.02 - .5, 33.32 - .13, 1, .26), 44), ROUGE, 1.4, mj=True)
c.numero(4.4, 34.7, 11, mj=True); c.nom(6.8, 34.7, 'Escalier caché', 21, mj=True)
c.salle(rect(.9, 24.45, 1.6, .7), mj=True)
c.forme(rect(.9, 24.55, 1.6, .34), LAITON, 2.2, mj=True); c.trait([(1.7, 24.55), (1.7, 24.89)], 2, mj=True, amp=0)
c.numero(1.7, 26.2, 12, mj=True)
c.fleche(1.7, 24.3, 1.7, 23.4, mj=True); c.texte(1.75, 22.3, 'Grande\nporte', 21, gras=True, mj=True)

# ================= 10. L'atelier =================
X0, Y0 = 20, 1.5
c.salle(rect(X0, Y0, 15, 20))
MX = X0 + 7.5
c.porte(MX, 21.75, 'h', 1.2); c.salle(rect(MX - .6, 21.98, 1.2, .5)); c.fleche(MX, 23.3, MX, 21.6)
c.texte(MX + .7, 22.95, 'vers la galerie', 27, italique=True, ancre='start')
c.piege(MX, 20.95); c.texte(MX + .5, 20.95, 'trappe en hauteur', 27, ROUGE, italique=True, ancre='start', mj=True)
for y in (5.5, 16.8):
    c.colonne(X0 + 1.9, y, .34); c.colonne(X0 + 13.1, y, .34)


def demi(t):
    return 2.35 * (max(0, 1 - abs(2 * t - 1) ** 2.6)) ** .8


# coque, tréteaux
H0, H1 = 4.6, 15.9
pts = [(MX + demi(i / 40), H0 + (H1 - H0) * i / 40) for i in range(41)]
coque = Polygon(pts + [(2 * MX - x, y) for x, y in reversed(pts)]).buffer(.02)
for y in (6.6, 9.8, 14.4):
    c.forme(rect(MX - 3, y - .14, 6, .28), '#b99d63', 1.6)
c.forme(coque, '#dcbd80', 3)
for k in (.35, .7):
    for s in (-1, 1):
        c.trait([(MX + s * k * demi(i / 24), H0 + (H1 - H0) * i / 24) for i in range(25)], 1.2, '#7a5a26', amp=0)
c.trait([(MX, H0), (MX, H1)], 3, amp=0)
c.nom(MX, 8.2, 'Coque', 30)
# les trois sphères, au-dessus de l'avant sud
SY = 13
for r in (1.5, 2.55):
    c.forme(cercle(MX, SY, r), 'none', 5, ENCRE); c.forme(cercle(MX, SY, r), 'none', 2.6, CUIVRE)
for a, r, q, f in ((2.5, 1.5, .3, '#e9e4d6'), (-2.2, 2.55, .45, '#c4705a')):
    x, y = MX + r * math.cos(a), SY + r * math.sin(a)
    c.trait([(MX, SY), (x, y)], 4, '#a8683a', amp=0); c.forme(cercle(x, y, q), f, 2.2)
c.forme(cercle(MX, SY, .75), '#9fb4a4', 2.6)
c.texte(MX + 4.4, SY - .3, 'trois\nsphères', 27, italique=True)
# pupitre, tablette, journal
c.table(MX - .85, 16.7, 1.7, .75)
c.forme(rect(MX - .65, 16.83, .62, .48), LAITON, 2); c.forme(rect(MX + .15, 16.88, .5, .38), SOL, 1.6)
c.texte(MX + 1.1, 17.1, 'journal', 27, italique=True, ancre='start'); c.texte(MX - 1.1, 17.1, 'tablette', 27, italique=True, ancre='end')
c.numero(MX - 2.2, 19.05, 10, k=1.45); c.nom(MX + .5, 19.05, 'Atelier', 36)
# berceau du cristal
c.forme(poly((MX - .9, 1.55), (MX + .9, 1.55), (MX + .55, 2.5), (MX - .55, 2.5)), LAITON, 2.2); c.cristal(MX, 2, .36)
c.texte(MX, 3.1, 'cristal', 27, italique=True)
for y in (8, 11.5):
    c.etagere(X0 + .1, y, .55, 2.6)
c.table(X0 + 14.1, 8, .8, 2.6); c.rouage(X0 + 14.5, 8.6, .3, 8); c.rouage(X0 + 14.5, 9.6, .4, 10)

# ================= Vue de face : le mur nord de la galerie =================
c.texte(27.3, 25.3, 'Le bout de la galerie, vu de face', 22, italique=True)
VX, VY = 22.9, 34.4  # sol à y = 34.4, 1 case = 1 m
c.forme(rect(VX - .5, 26.2, 10, 8.7), ROC, 2)
c.forme(rect(VX, 26.7, 9, 7.7), SOL, 4)
c.forme(rect(VX + 1.7, VY - 1.5, 1.2, 1.5), LAITON, 2.6); c.trait([(VX + 2.3, VY - 1.5), (VX + 2.3, VY)], 1.8, amp=0)
c.texte(VX + 2.2, VY - 1.95, 'petite porte', 20, italique=True)
c.forme(rect(VX, VY - 4.18, 4.6, .2), '#b98f45', 2.2)
for x in (VX + .1, VX + 1.6, VX + 3.1, VX + 4.5):
    c.trait([(x, VY - 4.18), (x, VY - 5.1)], 2.2, amp=0)
c.trait([(VX, VY - 5.1), (VX + 4.6, VY - 5.1)], 2.6, amp=0)
c.trait([(VX, VY - 3.1), (VX + 1.1, VY - 4)], 3.4, amp=0)
c.numero(VX + .9, VY - 7, 9); c.nom(VX + 3.1, VY - 7, 'Passerelle', 23)
c.forme(rect(VX + 1.8, VY - 5.7, 1, 1.5), ROUGE, 2.4, ROUGE, mj=True, opacite=.3)
c.texte(VX + 2.3, VY - 6.15, 'trappe', 20, ROUGE, italique=True, mj=True)
for x in (VX + 4.75, VX + 5.2):
    c.trait([(x, VY), (x, VY - 4.7)], 2.6, amp=0)
for i in range(11):
    c.trait([(VX + 4.75, VY - .35 - i * .38), (VX + 5.2, VY - .35 - i * .38)], 1.8, amp=0)


def bonhomme(x, h, f, mj=False):
    k = h / 1.75
    g = unary_union([cercle(x, VY - 1.6 * k, .15 * k), poly((x - .24 * k, VY - 1.42 * k), (x + .24 * k, VY - 1.42 * k), (x + .17 * k, VY - .75 * k), (x + .2 * k, VY), (x + .04 * k, VY), (x, VY - .65 * k), (x - .04 * k, VY), (x - .2 * k, VY), (x - .17 * k, VY - .75 * k)),
                     couloir([(x - .24 * k, VY - 1.36 * k), (x - .33 * k, VY - .7 * k)], .1 * k), couloir([(x + .24 * k, VY - 1.36 * k), (x + .33 * k, VY - .7 * k)], .1 * k)])
    c.forme(g, f, 1.8, mj=mj)


bonhomme(VX + 6.1, 1.75, '#94795a'); c.texte(VX + 6.1, VY - 2.2, 'vous', 20, italique=True)
bonhomme(VX + 7.8, 3.5, LAITON, mj=True); c.texte(VX + 7.6, VY - 4.1, 'centurion', 20, ROUGE, italique=True, mj=True)
c.cote_(VX - .85, VY - 4.05, VY, '4 m', 'end'); c.texte(VX + .85, VY - .7, '1,50 m', 18)

# ================= Coupe : la montagne vue de côté (hors échelle) =================
c.texte(27.3, 36.35, 'La montagne vue de côté', 22, italique=True)
BX, SURF, FOND = 19.5, 40.4, 46.2
sol_c = poly((BX, SURF), (31, SURF), (31.5, 39), (32, 38), (35.7, 37.7), (35.7, 48.6), (BX, 48.6))
c.forme(sol_c, ROC, 3)
x, cx = BX + .3, {}
pieces = []
for nom, w, h in (('Seuil', 1.7, 1.2), ('Couloir', 2.6, .9), ('Carrefour', 1.9, 1.5), ('Garde', 2, 1.2), ('Galerie', 4, 2), ('Atelier', 3.1, 3.1)):
    pieces.append(rect(x, FOND - h, w, h)); cx[nom] = x + w / 2
    pieces.append(rect(x + w - .05, FOND - .5, .22, .5)); x += w + .1
pieces.pop()
PX = cx['Seuil']
V = unary_union(pieces + [rect(PX - .4, SURF - .06, .8, FOND - SURF - .5)])
c.forme(V, SOL, 2.8)
c.forme(rect(PX - .37, SURF - .15, .74, .2), PAPIER, 0)
for i in range(17):
    c.trait([(PX - .4, SURF + .3 + i * .3), (PX - .12, SURF + .3 + i * .3)], 1.8, amp=0)
c.fleche(PX, 38.6, PX, 40.1)
c.numero(PX + .05, 38, 1, k=1.45); c.nom(PX + 1.75, 38, 'Puits', 28)
c.cote_(PX + .75, SURF + .1, FOND - 1.4, '30 m', taille=27)
for nom, x in cx.items():
    c.nom(x, FOND + (1.6 if nom in ('Couloir', 'Garde') else .7), nom, 27)
A, B = (cx['Carrefour'], FOND - 1.3), (31.3, 39.55)
c.trait([A, B], 9, ROUGE, mj=True, amp=0); c.trait([A, B], 4, SOL, '5 4', mj=True, amp=0)
c.nom(26.4, 41.8, 'Escalier\ncaché', 27, mj=True)
c.forme(rect(31.25, 39, .4, .95), LAITON, 2, ROUGE, mj=True)
c.numero(26, 37.9, 12, mj=True, k=1.45); c.nom(29.25, 37.9, 'Grande porte', 27, mj=True)
c.fleche(31.1, 39.4, 29.8, 38.85, mj=True)

LEGENDE = [
    (1, 'Le puits', 'Trente mètres d’échelons depuis le plateau. C’est l’entrée. On peut aussi ressortir par là.', False),
    (2, 'Le Seuil', 'Une petite salle ronde au pied de l’échelle. Les cinq barres sont au mur, à droite de la porte.', False),
    (3, 'Le couloir de dalles', 'Seize rangées. En rouge, les quatre qui déclenchent les lames : 3, 6, 11 et 14. Le premier berger est mort sur la 11. Près de la rangée 1, une trappe cache le levier qui arrête tout.', False),
    (4, 'Le carrefour', 'Trois portes rondes autour d’un tambour. Le point mène au boyau, le cercle plein à la Garde, le cercle vide au Veilleur.', False),
    (5, 'Le boyau d’entretien', 'On y rampe, sans armure lourde. Il contourne la Garde et sort sur la passerelle.', False),
    (6, 'La salle du Veilleur', 'Un cul-de-sac. Le berger survivant se cache sous l’établi. L’alphabet dwemer est gravé dessus.', False),
    (7, 'La Garde', 'Trois cubes sur trois socles. La porte du fond a trois trous carrés. Le deuxième berger est mort devant.', False),
    (8, 'La galerie des géants', 'Un centurion dort dans la première niche à gauche. On peut lui lâcher le portail dessus : la chaîne est au mur de droite.', False),
    (9, 'La passerelle', 'Elle longe le mur de gauche, à quatre mètres du sol. Au bout, une échelle descend près de la petite porte.', False),
    (10, 'L’atelier', 'Les machines n’entrent pas ici. La tablette et le journal sont sur le pupitre, sous les sphères. Le cristal brille contre le mur du fond.', False),
    (11, 'L’escalier caché', 'Une plaque pivote dans le mur du carrefour, juste à gauche du couloir. L’escalier monte jusqu’à la falaise.', True),
    (12, 'La grande porte', 'La seconde sortie, au-dessus du plateau. Ses deux verrous se tirent de l’intérieur.', True),
]
SIGNES = 'V : l’araignée qu’on appelle le Veilleur. B : le berger survivant. C : le centurion. La croix rouge est une trappe qui va de l’atelier à la passerelle. Elle s’ouvre du côté de l’atelier.'
CIRCULER = 'On descend par le puits et on avance tout droit vers le nord. Au carrefour, on choisit entre la Garde et le boyau. Les deux chemins se retrouvent dans la galerie.'
SCHEMA = schema(
    {'puits': (1, 0, 'Puits et Seuil\n(départ)'), 'couloir': (1, 1, 'Couloir\nde dalles'), 'car': (1, 2, 'Carrefour'),
     'gp': (2, 1, 'Grande porte\n(sortie)', True), 'boyau': (0, 3, 'Boyau'), 'garde': (1, 3, 'Garde'), 'veil': (2, 3, 'Salle\ndu Veilleur'),
     'pas': (0, 4, 'Passerelle'), 'gal': (1.6, 4, 'Galerie\ndes géants'), 'at': (1, 5, 'Atelier')},
    [('puits', 'couloir', 'cinq barres'), ('couloir', 'car', 'lames', True), ('couloir', 'car', ''), ('car', 'gp', 'escalier\ncaché', True),
     ('car', 'boyau', 'à gauche'), ('car', 'garde', 'en face'), ('car', 'veil', 'à droite'), ('boyau', 'pas', ''), ('garde', 'gal', 'trois cubes'),
     ('pas', 'gal', 'échelle'), ('pas', 'at', 'trappe', True), ('gal', 'at', 'petite porte')], pas=(150, 112))
VUES = [
    ('La montagne vue de côté', 'Le puits descend tout droit. En bas, les salles se suivent du sud au nord.', (19, 37, 36.2, 48.9), [1, 12]),
    ('Le Seuil et le couloir', 'Les personnages arrivent en bas du dessin et avancent vers le haut.', (5.3, 35.2, 15.3, 48.8), [2, 3]),
    ('Le carrefour et la salle du Veilleur', 'Le couloir arrive par le bas. Une seule porte ronde s’ouvre à la fois.', (3.85, 27.9, 18.65, 35.4), [4, 6, 11]),
    ('La Garde et le boyau', 'Deux chemins partent du carrefour et vont tous les deux à la galerie.', (3.6, 19.9, 13.6, 27.95), [5, 7]),
    ('La galerie des géants', 'On entre en bas, par la porte de la Garde ou par la passerelle. Il faut atteindre la petite porte, tout en haut.', (4.1, -.8, 17.6, 21.95), [8, 9]),
    ('Le fond de la galerie vu de face', 'La petite porte passe sous la passerelle. Le centurion est trop grand pour la franchir.', (20.5, 25.9, 32.7, 35.2), [9]),
    ('L’atelier', 'On entre par le bas. La coque du vaisseau occupe toute la salle.', (19.2, .7, 35.8, 23.7), [10]),
]
