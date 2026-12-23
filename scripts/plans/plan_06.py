from carte import *

ID = 'act-ii--the-hollow-brass'
LAITON, CUIVRE, ROC = '#d9b878', '#c98a5a', '#d8c8a2'


class Ruine(Carte):
    """Carte dont certains sols n'existent que sur la version du MJ, avec un peu de matériel dwemer."""

    def __init__(self, *a, **k):
        super().__init__(*a, **k)
        self.sols_mj = []

    def svg(self, joueurs=False):
        base = self.sols
        self.sols = base + ([] if joueurs else self.sols_mj)
        try:
            return super().svg(joueurs)
        finally:
            self.sols = base

    def iris(self, x, y, marque, mx, my, r=.62):
        """Porte ronde à lamelles, et sa marque à côté."""
        self.sols.append(rect(x - .45, y - .45, .9, .9))
        self.forme(cercle(x, y, r), LAITON, 2.4)
        for i in range(7):
            a = 2 * math.pi * i / 7
            self.trait([(x + r * math.cos(a), y + r * math.sin(a)), (x + r * .28 * math.cos(a + 1.3), y + r * .28 * math.sin(a + 1.3))], 1.4, amp=0)
        self.forme(cercle(x, y, r * .26), ENCRE, 1)
        self.marque(mx, my, marque)

    def marque(self, x, y, m, k=1):
        self.forme(cercle(x, y, (.07 if m == 'point' else .17) * k), ENCRE if m != 'vide' else SOL, 2.2)

    def tuyau(self, pts, l=.16):
        self.forme(LineString(pts).buffer(l / 2, cap_style='flat', join_style='round'), LAITON, 1.4)
        for p in pts:
            self.forme(rect(p[0] - .13, p[1] - .13, .26, .26), LAITON, 1.3)

    def corps(self, x, y, couleur, angle=0, k=1):
        g = unary_union([cercle(x - .42 * k, y, .13 * k), rect(x - .27 * k, y - .14 * k, .42 * k, .28 * k)])
        j = unary_union([rect(x + .15 * k, y - .13 * k, .38 * k, .1 * k), rect(x + .15 * k, y + .03 * k, .38 * k, .1 * k)])
        for f, col in ((j, '#a8926a'), (g, couleur)):
            self.forme(affinity.rotate(f, angle, origin=(x, y)), col, 1.4)

    def cote_(self, x, y1, y2, t, ancre='start', mj=False):
        self.trait([(x, y1), (x, y2)], 1.5, mj=mj, amp=0)
        for y in (y1, y2):
            self.trait([(x - .14, y), (x + .14, y)], 1.5, mj=mj, amp=0)
        self.texte(x + (.25 if ancre == 'start' else -.25), (y1 + y2) / 2, t, 16, ancre=ancre, mj=mj)

    def renvoi(self, x, y, t='A'):
        self.forme(rect(x - .36, y - .36, .72, .72), ENCRE, 1)
        self._add(f'<text x="{x * C:.1f}" y="{y * C + 7:.1f}" font-family="{SERIF}" font-size="20" font-weight="bold" fill="{SOL}" text-anchor="middle">{t}</text>')


c = Ruine('L’Airain creux', 34, 47.6, echelle='1 case = 1,5 m, soit 2 pas (sauf les deux vues de côté)', graine=6)
AX = 8.5  # axe sud-nord

# ================= 2. Le Seuil, 1. le puits =================
c.salle(cercle(AX, 45.3, 1.6))
c.forme(cercle(AX, 46.05, .72), '#cdbb92', 2.4, dessous=True)
c.forme(cercle(AX, 46.05, .58), PAPIER, 1.2, dessous=True)
c.echelle_(AX, 46.3)
c.numero(AX - 2.9, 46.6, 1)
c.trait([(AX - 2.5, 46.55), (AX - .75, 46.2)], 1.6)
c.numero(AX - .95, 45.1, 2)
c.porte(AX, 43.6, 'h', 1.1)
for i in range(5):  # les cinq barres, à droite de la porte
    c.trait([(AX + .72 + i * .14, 44.42 + i * .13), (AX + .72 + i * .14, 45.12 - i * .02)], 3.4, '#a87b2c', amp=0)
c.trait([(9.35, 44.2), (9.75, 43.95), (9.75, 43.2), (9.3, 43.05)], 2.6, ROUGE, '6 5', mj=True, amp=0)

# ================= 3. Le couloir aux seize rangées =================
L, R0, HR = 1.8, 43.35, .56
XG = AX - L / 2
c.salle(rect(XG, R0 - 16 * HR, L, 16 * HR + .02))
c.salle(rect(XG, R0 - 16 * HR - .9, L, 1))
rang = lambda n: R0 - (n - .5) * HR
for n in range(1, 17):
    c.forme(rect(XG + .08, R0 - n * HR, L - .16, HR), '#efe2c0' if n % 2 else SOL, 1.2)
for n in (3, 6, 11, 14):
    c.forme(rect(XG + .08, R0 - n * HR, L - .16, HR), ROUGE, 1.6, ROUGE, mj=True, opacite=.32)
    for s in (-1, 1):
        x = AX + s * (L / 2 + .02)
        c.trait([(x, rang(n) - .2), (x, rang(n) + .2)], 6, ROUGE, mj=True, amp=0)
for n in range(1, 17):
    c.texte(XG + .42, rang(n), str(n), 15, gras=n in (3, 6, 9))
for n in (3, 6, 9):
    for s in (1, -1):
        c.trait([(AX + .22, rang(n) - .16 * s), (AX + .62, rang(n) + .16 * s)], 2.6, '#7d766a', amp=0)
c.trait([(AX + .3, rang(1)), (AX + .52, rang(1) - .06)], 5, '#8f887b', amp=0)
c.forme(rect(XG, R0 - 8 * HR - .07, L, .14), CUIVRE, 1.4)
c.forme(affinity.scale(cercle(AX + .3, rang(11), .3), 1.7, .85), ROUGE, 0, opacite=.35)
c.corps(AX + .36, rang(11), '#6f8448', k=.92)
c.forme(rect(AX + L / 2 - .02, rang(1) - .2, .4, .4), SOL, 2, ROUGE, mj=True)
c.trait([(AX + L / 2 + .08, rang(1) + .1), (AX + L / 2 + .28, rang(1) - .12)], 3, ROUGE, mj=True, amp=0)
c.numero(AX - 2.35, rang(8), 3)

# ================= 4. Le carrefour =================
CY = 31.3
c.salle(cercle(AX, CY, 2.55))
c.forme(cercle(AX, CY, 1.75), 'none', 1.2, '#a08a5c')
c.forme(cercle(AX, CY, .62), LAITON, 2.4)
c.forme(cercle(AX, CY, .42), '#efe2c0', 1.4)
for i in range(8):
    a = i * math.pi / 4 + .2
    c.trait([(AX + .42 * math.cos(a), CY + .42 * math.sin(a)), (AX + .62 * math.cos(a), CY + .62 * math.sin(a))], 1.3, amp=0)
c.numero(AX + 1.2, CY + 1.25, 4)

# ================= 7. La Garde =================
c.salle(rect(6, 22, 5, 5))
c.salle(rect(AX - 1.1, 27, 2.2, 1.95))
for x in (6.55, 10.45):
    for y in (22.55, 26.45):
        c.colonne(x, y, .3)
for x, y in ((AX, 23.95), (AX - 1.15, 25.4), (AX + 1.15, 25.4)):
    c.forme(cercle(x, y, .46), '#cdbb92', 1.8)
    c.forme(rect(x - .25, y - .25, .5, .5), LAITON, 1.8)
c.porte(AX, 21.75, 'h', 3, 'simple')
for x in (AX - .9, AX, AX + .9):
    c.forme(rect(x - .16, 21.62, .32, .26), ENCRE, 1)
c.corps(AX, 22.6, '#94795a', 12)
c.numero(9.75, 23.4, 7)
c.iris(AX, 28.72, 'plein', AX - .95, 29.4)

# ================= 5. Le boyau =================
c.salle(couloir([(6.1, CY), (4.2, CY), (4.2, 21.1), (5.6, 21.1)], .62))
c.iris(5.9, CY, 'point', 6.65, CY - .72)
for y in (22.4, 24.2, 26, 27.8, 29.6):
    c.trait([(3.9, y), (4.5, y)], 1.6)
c.numero(5.25, 25.1, 5)

# ================= 6. La salle du Veilleur =================
c.iris(11.1, CY, 'vide', 10.35, CY - .72)
c.salle(rect(11.55, CY - 1.5, 5, 3))
c.forme(rect(15.55, CY - 1.35, .85, 2.7), '#d9c59a', 2)
c.rouage(15.97, CY - .9, .26, 8)
c.trait([(15.75, CY + .7), (16.15, CY + .95)], 3, amp=0); c.trait([(15.75, CY + .95), (16.15, CY + .72)], 3, amp=0)
c.trait([(15.75, CY - .2), (16.2, CY - .2)], 1.2, amp=0); c.trait([(15.75, CY), (16.2, CY)], 1.2, amp=0); c.trait([(15.75, CY + .2), (16.05, CY + .2)], 1.2, amp=0)
c.forme(cercle(14.9, CY + .55, .24), '#d9c59a', 1.6); c.trait([(14.66, CY + .55), (14.4, CY + .4)], 2.4, amp=0); c.trait([(14.72, CY + .72), (14.5, CY + .9)], 2.4, amp=0)
c.etagere(12.9, CY - 1.42, 1.9, .42)
c.tuyau([(12.3, CY + 1.3), (14.2, CY + 1.3)])
c.numero(13.5, CY + .1, 6)
c.ennemi(12.05, CY - 1.05, 'V')
c.ennemi(15.97, CY + .42, 'G')

# ================= 8. La galerie, 9. la passerelle =================
G0, G1 = 1.5, 21.5
c.salle(rect(5.5, G0, 6, 20))
for y in (18.2, 14.6, 4.6):
    c.salle(rect(3.9, y - 1, 1.7, 2)); c.salle(rect(11.4, y - 1, 1.7, 2))
    for x in (3.9, 11.55):
        c.forme(rect(x + .1, y - .85, 1.35, 1.7), '#e3d3ab', 1.2)
c.gravats(12.2, 14.6, .55); c.rouage(12.5, 14.3, .35, 8)
c.gravats(4.55, 4.6, .5); c.rouage(4.5, 4.9, .33, 8)
c.gravats(12.2, 18.3, .35)
for k in (-.5, 0, .5):  # les trois tuyaux du centurion
    c.trait([(3.95, 18.2 + k), (4.2, 18.2 + k * .8), (4.55, 18.2 + k * .35)], 3.4, '#a87b2c', mj=True)
c.forme(cercle(4.7, 18.2, .42), LAITON, 2, mj=True)
c.ennemi(4.7, 18.2, 'C')
# la niche sans fond
c.sols_mj.append(rect(12.9, 4.05, 2.7, 1.1))
c.fleche(15.4, 4.6, 13.6, 4.6, ROUGE, mj=True)
c.texte(14.8, 6.45, 'tunnel', 16, ROUGE, italique=True, mj=True)
# la passerelle, en L au nord
PAS = unary_union([rect(5.56, G0 + .06, .95, 19.88), rect(5.56, G0 + .06, 2.9, .95)])
c.forme(PAS, '#e2cc98', 2.2)
for i in range(1, 41):
    c.trait([(5.58, 2.45 + i * .46), (6.49, 2.45 + i * .46)], 1, '#8a7447', amp=0)
for i in range(5):
    c.trait([(6.8 + i * .4, 1.6), (6.8 + i * .4, 2.45)], 1, '#8a7447', amp=0)
c.trait([(6.51, 21.4), (6.51, 2.51), (8.46, 2.51)], 3.4, amp=0)
c.echelle_(8.72, 2.05)
c.numero(6.03, 9.4, 9)
# le portail et sa chaîne
for i in range(11):
    c.forme(rect(6.72 + i * .43, 11.38, .24, .24), ENCRE, 1)
c.trait([(6.6, 11.5), (11.4, 11.5)], 2, amp=0)
for i in range(5):
    c.forme(cercle(11.2, 11.15 - i * .17, .075), 'none', 1.7)
c.texte(8.95, 12.15, 'portail suspendu', 16, italique=True)
c.texte(10.95, 10.05, 'chaîne', 16, italique=True, ancre='end')
c.numero(9, 16.4, 8)
for x, y in ((10.9, 20.9), (10.9, 7.3), (10.9, 2.1)):
    c.colonne(x, y, .25)
c.rouage(9.9, 7.9, .5, 10); c.gravats(9.4, 8.6, .45)
c.trait([(10.3, 5), (8.9, 3.7), (7.6, 3.1)], 2.4, ROUGE, '7 6', mj=True)
# porte basse
c.porte(7.3, 1.25, 'h', 1)
c.salle(rect(6.8, .55, 1, .5))
c.renvoi(8.55, .55)
c.texte(15, .75, 'les deux repères A\nsont la même porte', 16, italique=True)
c.piege(7.4, 2.03)

# ================= 11 et 12, réservés au MJ =================
esc = [(6.75, 33.0), (6.1, 34.6), (5, 35.9), (1.5, 31.4), (1.5, 27.6)]
G = LineString(esc).buffer(.5, cap_style='flat', join_style='mitre')
c.sols_mj += [G.difference(cercle(AX, CY, 2.75)), rect(.3, 25, 2.4, 2.65)]
l = LineString(esc)
for i in range(int(l.length / .3)):
    d = 1 + i * .3
    if d > l.length - .1 or any(abs(d - l.project(Point(p))) < .32 for p in esc[1:4]):
        continue
    a, b = l.interpolate(d - .02), l.interpolate(d + .02)
    t = math.atan2(b.y - a.y, b.x - a.x) + math.pi / 2
    c.trait([(a.x - .44 * math.cos(t), a.y - .44 * math.sin(t)), (a.x + .44 * math.cos(t), a.y + .44 * math.sin(t))], 1.4, mj=True, amp=0)
c.forme(affinity.rotate(rect(6.86 - .42, 33.42 - .12, .84, .24), 22), ROUGE, 1.4, mj=True)
c.numero(3.3, 35.7, 11, mj=True)
c.sols_mj.append(rect(.7, 24.45, 1.6, .7))
c.forme(rect(.7, 24.55, 1.6, .34), LAITON, 2.2, mj=True); c.trait([(1.5, 24.55), (1.5, 24.89)], 2, mj=True, amp=0)
for y in (25.15, 25.4):
    c.trait([(.95, y), (2.05, y)], 4, ROUGE, mj=True, amp=0)
c.numero(1.5, 26.4, 12, mj=True)
c.fleche(1.5, 24.3, 1.5, 22.9, mj=True)
c.texte(1.5, 22.1, 'dehors,\n30 m plus haut', 16, ROUGE, italique=True, mj=True)

# ================= 10. L'atelier =================
X0, Y0 = 18.5, 1.5
c.salle(rect(X0, Y0, 15, 20))
MX = X0 + 7.5
c.porte(MX, 21.75, 'h', 1); c.salle(rect(MX - .5, 21.98, 1, .5)); c.renvoi(MX + 1.25, 22.55)
c.piege(MX, 21.05); c.texte(MX - .5, 20.9, 'trappe, en hauteur', 16, ROUGE, italique=True, ancre='end', mj=True)
for y in (4.2, 8.4, 12.6, 16.8):
    c.colonne(X0 + 2.2, y, .34); c.colonne(X0 + 12.8, y, .34)
# coque : étrave au nord et au sud, membrures et bordés
def demi(t):
    return 2.35 * (max(0, 1 - abs(2 * t - 1) ** 2.6)) ** .8
H0, H1 = 4.6, 15.9
pts = [(MX + demi(i / 40), H0 + (H1 - H0) * i / 40) for i in range(41)]
coque = Polygon(pts + [(2 * MX - x, y) for x, y in reversed(pts)]).buffer(.02)
for y in (6.6, 9.2, 11.8, 14.2):  # tréteaux
    c.forme(rect(MX - 3, y - .14, 6, .28), '#b99d63', 1.6)
    for s in (-1, 1):
        c.trait([(MX + s * 2.9, y - .4), (MX + s * 2.9, y + .4)], 3.4, amp=0)
c.forme(coque, '#dcbd80', 3)
for k in (.35, .7):
    for s in (-1, 1):
        c.trait([(MX + s * k * demi(i / 24), H0 + (H1 - H0) * i / 24) for i in range(25)], 1.2, '#7a5a26', amp=0)
for i in range(3, 24):
    t = i / 26
    c.trait([(MX - demi(t) * .97, H0 + (H1 - H0) * t), (MX + demi(t) * .97, H0 + (H1 - H0) * t)], 1.3 if i % 2 else 2, '#7a5a26', amp=0)
c.trait([(MX, H0), (MX, H1)], 3.4, amp=0)
c.texte(MX, 7.9, 'la coque', 17, italique=True)
# les trois sphères, au-dessus de l'avant sud
SY = 13.4
for r in (1.5, 2.45):
    c.forme(cercle(MX, SY, r), 'none', 5, ENCRE); c.forme(cercle(MX, SY, r), 'none', 2.6, CUIVRE)
def lune(a, r, q, f, **k):
    x, y = MX + r * math.cos(a), SY + r * math.sin(a)
    if not k:
        c.trait([(MX, SY), (x, y)], 4, '#a8683a', amp=0)
    c.forme(cercle(x, y, q), f, 2.2, ROUGE if k else ENCRE, **k)
lune(2.5, 1.5, .27, '#e9e4d6'); lune(-.9, 2.45, .4, '#c4705a')
c.forme(cercle(MX, SY, .75), '#9fb4a4', 2.6)
c.trait([(MX + .8, SY), (MX + 3.3, SY)], 2.4, ROUGE, '6 5', mj=True, amp=0)
lune(0, 1.5, .27, SOL, mj=True); lune(0, 2.45, .4, SOL, mj=True)
c.texte(MX + 4.9, SY + .6, 'lunes alignées', 15, ROUGE, italique=True, mj=True)
# pupitre, tablette, journal
c.table(MX - .85, 16.7, 1.7, .75)
c.forme(rect(MX - .65, 16.83, .62, .48), LAITON, 2); c.forme(rect(MX - .52, 16.94, .36, .26), '#efe2c0', 1.1)
c.forme(rect(MX + .15, 16.88, .25, .38), SOL, 1.3); c.forme(rect(MX + .4, 16.88, .25, .38), SOL, 1.3)
c.texte(MX + 1.1, 17.15, 'tablette et journal', 16, italique=True, ancre='start')
c.numero(MX, 18.9, 10)
# berceau du cristal
c.forme(poly((MX - .9, 1.55), (MX + .9, 1.55), (MX + .55, 2.5), (MX - .55, 2.5)), LAITON, 2.2)
c.cristal(MX, 2, .36)
for i in range(5):
    c.trait([(MX + 1.2 + i * .17, 1.62), (MX + 1.2 + i * .17, 2.45 - i * .12)], 3.6, '#a87b2c', amp=0)
c.texte(MX, 3.05, 'berceau du cristal', 16, italique=True)
for a in range(5):
    t = .35 + a * .61
    c.trait([(MX + 1.0 * math.cos(t) * 1.05, 2 + .0 + .95 * math.sin(t) * .72), (MX + 1.0 * math.cos(t) * 1.05, 2 + .95 * math.sin(t) * .72)], .1, amp=0)
# mobilier contre les murs
for y in (5, 9.2, 13.4):
    c.etagere(X0 + .1, y, .55, 2.6)
c.table(X0 + 14.1, 5, .8, 2.6); c.rouage(X0 + 14.5, 5.6, .3, 8); c.rouage(X0 + 14.5, 6.6, .4, 10)
c.table(X0 + 14.1, 9.4, .8, 2.2); c.trait([(X0 + 14.3, 9.8), (X0 + 14.7, 10.6)], 3, amp=0); c.trait([(X0 + 14.3, 11.2), (X0 + 14.7, 11)], 3, amp=0)
c.rouage(X0 + 1.3, 19.9, 1, 14); c.rouage(X0 + .75, 18.25, .55, 10)
for p in ((32.9, 20.9), (32.3, 21), (32.9, 20.3)):
    c.tonneau(*p)
c.caisse(31.2, 20.8); c.caisse(30.5, 20.8)
c.tuyau([(X0 + .3, 1.85), (X0 + 3, 1.85), (X0 + 5.6, 1.85)]); c.tuyau([(X0 + 9.8, 1.85), (X0 + 12.2, 1.85), (X0 + 14.7, 1.85)])
for i in range(6):
    c.trait([(X0 + 3.6, 7.2 + i * .45), (X0 + 4.05, 7.25 + i * .45)], 2.4, '#6d5a3f')

# ================= Vue de face : le mur nord de la galerie =================
c.texte(26, 24.35, 'Le bout nord de la galerie, vu de face', 19, italique=True)
VX, VY = 21.5, 33.6  # sol à y = 33.6, 1 case = 1 m
c.forme(rect(VX - .6, 25.3, 10.2, 9), ROC, 2)
mur = rect(VX, 25.9, 9, 7.7)
c.forme(mur, SOL, 4)
for i in range(1, 6):
    y = 25.9 + i * 1.28
    c.trait([(VX + .1, y), (VX + 8.9, y)], 1, GRILLE, amp=0)
for i in range(6):
    for j in range(5):
        x = VX + 1.2 + j * 1.8 + (.9 if i % 2 else 0)
        if x < VX + 8.8:
            c.trait([(x, 25.9 + i * 1.28), (x, min(VY, 27.18 + i * 1.28))], 1, GRILLE, amp=0)
# porte basse : 1,50 m
c.forme(rect(VX + 2.2, VY - 1.5, 1.2, 1.5), LAITON, 2.6); c.trait([(VX + 2.8, VY - 1.5), (VX + 2.8, VY)], 1.8, amp=0)
c.numero(VX + 2.8, VY - .75, 10)
# passerelle à 4 m, son retour au-dessus de la porte, l'échelle
c.forme(rect(VX, VY - 4.18, 4.2, .2), '#b98f45', 2.2)
for x in (VX + .1, VX + 1.3, VX + 2.7, VX + 4.1):
    c.trait([(x, VY - 4.18), (x, VY - 5.1)], 2.2, amp=0)
c.trait([(VX, VY - 5.1), (VX + 4.2, VY - 5.1)], 2.6, amp=0)
c.trait([(VX, VY - 3.1), (VX + 1.1, VY - 4)], 3.4, amp=0)
for x in (VX + 4.35, VX + 4.8):
    c.trait([(x, VY), (x, VY - 4.7)], 2.6, amp=0)
for i in range(11):
    c.trait([(VX + 4.35, VY - .35 - i * .38), (VX + 4.8, VY - .35 - i * .38)], 1.8, amp=0)
c.numero(VX + .65, VY - 4.65, 9)
c.forme(rect(VX + 2.2, VY - 5.7, 1, 1.5), ROUGE, 2.4, ROUGE, mj=True, opacite=.25)
c.texte(VX + 2.7, VY - 6.3, 'trappe', 16, ROUGE, italique=True, mj=True)
# à l'échelle : une personne et le centurion
def bonhomme(x, h, f, mj=False):
    k = h / 1.75
    g = unary_union([cercle(x, VY - 1.6 * k, .15 * k), poly((x - .24 * k, VY - 1.42 * k), (x + .24 * k, VY - 1.42 * k), (x + .17 * k, VY - .75 * k), (x + .2 * k, VY), (x + .04 * k, VY), (x, VY - .65 * k), (x - .04 * k, VY), (x - .2 * k, VY), (x - .17 * k, VY - .75 * k)),
                     couloir([(x - .24 * k, VY - 1.36 * k), (x - .33 * k, VY - .7 * k)], .1 * k), couloir([(x + .24 * k, VY - 1.36 * k), (x + .33 * k, VY - .7 * k)], .1 * k)])
    c.forme(g, f, 1.8, mj=mj)
bonhomme(VX + 5.6, 1.75, '#94795a')
bonhomme(VX + 7.5, 3.5, LAITON, mj=True)
c.trait([(VX + 7.2, VY - 2.35), (VX + 7.8, VY - 2.35)], 1.6, mj=True, amp=0); c.forme(cercle(VX + 7.5, VY - 2, .22), CUIVRE, 1.6, mj=True)
c.ennemi(VX + 7.5, VY - 4.1, 'C')
c.cote_(VX - .95, VY - 4.05, VY, '4 m', 'end')
c.cote_(VX + 1.85, VY - 1.5, VY, '1,50 m', 'end')
c.texte(20.1, 27.2, 'ouest', 16, italique=True); c.texte(31.9, 27.2, 'est', 16, italique=True)

# ================= Coupe générale =================
c.texte(23.4, 36.1, 'La montagne vue de côté', 19, italique=True)
S = 4.5
X = lambda m: 13.6 + m / S
SURF, FOND = 39.5, 46.2
g = lambda m, w, h: rect(X(m), FOND - h / S, w / S, h / S)
sol_c = poly((12.4, SURF + .08), (15, SURF), (22, SURF - .05), (X(60), SURF), (X(61.5), 38.5), (X(63), 37.6), (X(67), 36.9), (X(76), 37.1), (33.8, 36.7), (33.8, 47.4), (12.4, 47.4))
c.forme(sol_c, ROC, 3)
vides = [rect(X(1), SURF - .05, 3 / S, 30 / S), g(0, 5, 3.4), g(5.8, 13, 2.6), g(18.8, 7.6, 4.6), g(26.4, 3.2, 3), g(29.6, 7.6, 4.2), g(38, 30, 8), g(68.8, 20, 15), g(4.9, 1, 2), g(37, 1.2, 3), g(67.8, 1.4, 1.5)]
V = unary_union(vides)
esc_c = LineString([(X(22), FOND - .85), (X(30), FOND - 2.2), (X(61.2), SURF - .75)])
zone = sol_c.buffer(-.15).difference(unary_union([V.buffer(.22), esc_c.buffer(.32), rect(17.2, 40.05, 6.6, .8), rect(14.7, 42, 2.7, .7)]))
for _ in range(620):
    x, y = c.r.uniform(12.5, 33.7), c.r.uniform(36.8, 47.3)
    s = LineString([(x - .16, y + .1), (x + .16, y - .1)])
    if zone.contains(s):
        c.trait(list(s.coords), 1.1, '#8a7447', amp=0)
c.forme(V, SOL, 2.8)
c.forme(rect(X(1) + .03, SURF - .12, 3 / S - .06, .16), SOL, 0)
for i in range(22):
    c.trait([(X(1), SURF + .25 + i * .28), (X(1) + .2, SURF + .25 + i * .28)], 1.6, amp=0)
c.trait([(X(80), FOND), (X(80), FOND)], 1, amp=0)
c.forme(affinity.scale(coque, 1, 1).intersection(rect(0, 0, 0.001, 0.001)), 'none', 0)
co = [(X(72.5), FOND - .75), (X(85.5), FOND - .75), (X(83.6), FOND - .25), (X(74.4), FOND - .25)]
c.forme(poly(*co), '#dcbd80', 1.8)
for m, q in ((76, .13), (79, .26), (82, .17)):
    c.trait([(X(m), FOND - 15 / S), (X(m), FOND - 1.7)], 1.3, amp=0); c.forme(cercle(X(m), FOND - 1.6, q), CUIVRE, 1.5)
c.trait([(X(38), FOND - 4 / S), (X(68), FOND - 4 / S)], 2.4, '#a87b2c', amp=0)
c.cote_(X(1) + 1.05, SURF, FOND - .9, '30 m')
for m, n in ((9.5, 3), (22.6, 4), (33.4, 7), (49, 8), (59, 9), (74, 10)):
    pass
for x, y, n in ((X(12.3), FOND - 1.2, 3), (X(22.6), FOND - 1.65, 4), (X(33.4), FOND - 1.55, 7), (X(53), FOND - .42, 8), (X(74), FOND - 2.55, 10)):
    c.numero(x, y, n)
c.numero(X(2.5), SURF - .85, 1)
c.numero(X(2.5) - .95, FOND - .4, 2)
c.texte(X(26), SURF - .5, 'le plateau', 17, italique=True)
c.texte(X(53), SURF - 1.75, 'la falaise', 17, italique=True)
c.texte(13.1, 47.05, 'sud', 16, italique=True); c.texte(33.1, 47.05, 'nord', 16, italique=True)
c.trait(list(esc_c.coords), 8, ROUGE, mj=True, amp=0); c.trait(list(esc_c.coords), 4, SOL, '5 4', mj=True, amp=0)
c.forme(rect(X(61.2) - .12, SURF - 1.3, .4, .85), LAITON, 2, ROUGE, mj=True)
c.numero(X(40), 41.9, 11, mj=True); c.numero(X(61.2) + 1.2, SURF - .85, 12, mj=True)

LEGENDE = [
    (1, 'Le puits', 'Trente mètres d’échelons, depuis le plateau. C’est l’entrée, et la première des deux sorties.', False),
    (2, 'Le Seuil', 'Petite salle ronde au pied de l’échelle. La seule porte est au nord. Les cinq barres et le maillet sont sur le mur, à droite de cette porte.', False),
    (3, 'Le couloir aux croix de craie', 'Seize rangées de dalles, comptées du sud au nord. En rouge, les quatre rangées piégées : 3, 6, 11 et 14. Le premier guide est mort sur la 11. Le petit carré rouge près de la rangée 1 est le levier qui bloque les lames.', False),
    (4, 'Le carrefour', 'Le pupitre-tambour est au centre. Trois portes rondes : à gauche le point, vers le boyau (5) ; à droite le cercle vide, vers la salle du Veilleur (6) ; en face le cercle plein, vers la Garde (7).', False),
    (5, 'Le boyau d’entretien', 'On y rampe, sans armure lourde. Il contourne la Garde et arrive au sud de la passerelle (9), ce qui évite la porte aux trois cubes.', False),
    (6, 'La salle du Veilleur', 'Un cul-de-sac. L’alphabet dwemer est gravé sur l’établi du fond. Le guide encore vivant est caché dessous.', False),
    (7, 'La Garde', 'Trois cubes sur leurs socles et, au nord, la porte aux trois trous carrés. Le deuxième guide est mort devant le trou du milieu.', False),
    (8, 'La galerie des géants', 'Quarante pas de long, trois niches de chaque côté. Le portail suspendu est à mi-chemin, et sa chaîne au mur de droite, juste après lui. La porte basse, au nord, mène à l’atelier (repère A).', False),
    (9, 'La passerelle', 'Elle longe le mur de gauche de la galerie, à 4 mètres du sol. Au nord, elle passe au-dessus de la porte basse et une échelle en descend.', False),
    (10, 'L’atelier', 'La coque du vaisseau, avec les trois sphères au-dessus. La tablette et le journal sont sur le pupitre, le cristal est dans son berceau contre le mur nord.', False),
    (11, 'L’escalier caché', 'La plaque qui pivote est dans le mur sud du carrefour, à gauche de l’arrivée du couloir. L’escalier monte jusqu’à la grande porte.', True),
    (12, 'La grande porte', 'La seconde sortie, dans la falaise au-dessus du plateau. Deux verrous, qu’on ne peut tirer que de l’intérieur.', True),
]
SIGNES = 'Les deux repères A sont la même porte : l’atelier se trouve au nord de la galerie, il est dessiné à côté pour tenir sur la feuille. V : l’araignée que l’on appelle le Veilleur. G : le guide vivant. C : le centurion. Croix rouges : la trappe qui relie l’atelier à la passerelle, verrouillée côté atelier. Pointillé rouge près des barres : le conduit derrière la grille. Flèche et pointillé rouges au nord de la galerie : l’arrivée du second centurion, à Bruit 3.'
