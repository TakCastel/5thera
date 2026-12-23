"""L'Airain creux. Le nord est en haut partout. On entre par le sud et on avance vers le nord.
Les plans vus du dessus viennent d'abord, puis les dessins d'énigmes (solution en rouge, réservée au MJ)."""
from carte import *

ID = 'act-ii--the-hollow-brass'
LAITON, CUIVRE, CLAIR, BOIS = '#d9b878', '#c98a5a', '#ecd6a2', '#6b5232'
BARRE, TERNE, MUR = '#d9a640', '#a08a62', '#e6d7b0'


class Ruine(Carte):
    def iris(self, x, y, r=.6):
        """Porte ronde à lamelles."""
        self.forme(cercle(x, y, r), LAITON, 2.6)
        for i in range(8):
            a = 2 * math.pi * i / 8
            self.trait([(x + r * math.cos(a), y + r * math.sin(a)), (x + r * .28 * math.cos(a + 1.25), y + r * .28 * math.sin(a + 1.25))], 1.5, amp=0)
        self.forme(cercle(x, y, r * .25), ENCRE, 1)

    def marque(self, x, y, m, k=1.0):
        self.forme(cercle(x, y, (.13 if m == 'point' else .27) * k), SOL if m == 'vide' else ENCRE, 3.2)

    def corps(self, x, y, couleur, angle=0, k=1.0):
        t, h = rect(x - .27 * k, y - .16 * k, .42 * k, .32 * k), cercle(x - .42 * k, y, .15 * k)
        j = unary_union([rect(x + .15 * k, y - .15 * k, .42 * k, .12 * k), rect(x + .15 * k, y + .03 * k, .42 * k, .12 * k)])
        for f, col in ((j, '#a8926a'), (t, couleur), (h, '#c9a27a')):
            self.forme(affinity.rotate(f, angle, origin=(x, y)), col, 1.6)

    def cube(self, x, y, t=.75):
        self.forme(cercle(x, y, t * .95), '#cdbb92', 2)
        self.forme(rect(x - t / 2, y - t / 2, t, t), LAITON, 2.4)

    def courbe(self, pts, l, couleur=ENCRE, mj=False):
        self._add(f'<path d="M{"L".join(self._p(*p) for p in pts)}" fill="none" stroke="{couleur}" stroke-width="{l}" stroke-linecap="round" stroke-linejoin="round"/>', mj)

    def vapeur(self, x, y, h=1.0, n=2, e=.35):
        for i in range(n):
            x0 = x + (i - (n - 1) / 2) * e
            self.courbe([(x0 + .13 * math.sin(t * .9), y - h * t / 10) for t in range(11)], 2.4, '#7d8a86')

    def ordre(self, x, y, n):
        self.forme(cercle(x, y, .42), ROUGE, 1, ROUGE, mj=True)
        self._add(f'<text x="{x * C:.1f}" y="{y * C + 8.5:.1f}" font-family="{SERIF}" font-size="24" font-weight="bold" fill="{SOL}" text-anchor="middle">{n}</text>', True)

    def rouge(self, x, y, t, taille=23, **k):
        self.texte(x, y, t, taille, ROUGE, gras=True, mj=True, **k)

    def barres(self, xs, y, h, pas, l=.6):
        """Cinq barres, de la plus longue à la plus courte ; la 1, la 3 et la 5 brillent."""
        for i, x in enumerate(xs):
            self.forme(rect(x - l / 2, y, l, h - i * pas), TERNE if i % 2 else BARRE, 2.6)
            if i % 2 == 0:
                self.trait([(x - .12, y + .2), (x - .12, y + h - i * pas - .25)], 3, '#fdf0c4', amp=0)

    def navire(self, mx, h0, h1, l):
        demi = lambda t: l * max(0, 1 - abs(2 * t - 1) ** 2.6) ** .8
        pts = [(mx + demi(i / 40), h0 + (h1 - h0) * i / 40) for i in range(41)]
        self.forme(Polygon(pts + [(2 * mx - x, y) for x, y in reversed(pts)]).buffer(.02), '#dcbd80', 3)
        for k in (-.65, -.33, 0, .33, .65):
            self.trait([(mx + k * demi(i / 24), h0 + (h1 - h0) * i / 24) for i in range(25)], 2.6 if k == 0 else 1.2, '#7a5a26', amp=0)

    def spheres(self, x, y, r1, r2, q0, q1, q2, l=5):
        for r in (r1, r2):
            self.forme(cercle(x, y, r), 'none', l, ENCRE); self.forme(cercle(x, y, r), 'none', l * .5, CUIVRE)
        for a, r, q, f in ((2.5, r1, q1, '#e9e4d6'), (-2.2, r2, q2, '#c4705a')):
            self.forme(cercle(x + r * math.cos(a), y + r * math.sin(a), q), f, 2.6)
        self.forme(cercle(x, y, q0), '#9fb4a4', 2.6)


# ================= Toute la ruine vue du dessus =================
v = Ruine('La ruine', 16, 23.6, graine=6)
v.salle(rect(3, .7, 8.4, 4.4)); v.navire(7.2, 1.7, 4.2, .75)
v.cristal(7.2, 1.15, .3)
v.nom(4.75, 2.1, 'Atelier', 25); v.texte(9.55, 2.9, 'navire', 23, italique=True)
v.salle(rect(6.1, 5.6, 4, 5.2)); v.porte(7.2, 5.35, 'h', .8)
v.forme(rect(6.16, 5.66, .7, 5.08), '#e2cc98', 2)
v.nom(8.5, 7.7, 'Galerie\ndu géant', 24)
v.salle(rect(6.1, 11.3, 4, 2.4)); v.porte(8.2, 11.05, 'h', 1.6); v.nom(8.1, 12.5, 'La Garde', 24)
v.salle(rect(7.6, 13.7, 1, 1)); v.salle(cercle(8.1, 16.1, 1.95)); v.iris(8.1, 14.1, .42)
v.forme(cercle(8.1, 16.7, .3), LAITON, 2); v.nom(8.1, 15.8, 'Carrefour', 24)
v.salle(couloir([(6.4, 16.1), (3.6, 16.1), (3.6, 10.2), (6.1, 10.2)], .6)); v.iris(6, 16.1, .4)
v.nom(5.05, 14.5, 'Boyau', 23)
v.salle(rect(10.7, 15.1, 4.5, 2)); v.salle(rect(9.8, 15.8, 1, .6)); v.iris(10.35, 16.1, .4)
v.nom(12.95, 16.1, 'Le Veilleur', 23)
v.salle(rect(7.5, 17.9, 1.2, 3))
for i in range(6): v.trait([(7.55, 18.4 + i * .42), (8.65, 18.4 + i * .42)], 1.3, amp=0)
v.nom(11.3, 19.4, 'Couloir de dalles', 24)
v.salle(cercle(8.1, 22, 1.15)); v.porte(8.1, 20.95, 'h', .8); v.echelle_(8.1, 22.45)
v.nom(8.1, 21.75, 'Seuil', 23); v.nom(4.3, 22.3, 'Grand puits', 24); v.fleche(6.2, 22.3, 7.1, 22.3)
v.salle(couloir([(6.9, 17.55), (1.6, 17.55), (1.6, 10.4)], .7).difference(cercle(8.1, 16.1, 2.1)), mj=True)
for i in range(14): v.trait([(2.3 + i * .32, 17.25), (2.3 + i * .32, 17.85)], 1.3, mj=True, amp=0)
for i in range(20): v.trait([(1.3, 16.8 - i * .32), (1.9, 16.8 - i * .32)], 1.3, mj=True, amp=0)
v.rouge(4, 18.5, 'escalier caché', 23); v.forme(rect(1.05, 10.05, 1.1, .3), LAITON, 2.2, mj=True)
v.rouge(1.9, 8.7, 'grande\nporte', 23)

# ================= Le carrefour =================
k = Ruine('Le carrefour', 15, 12.6, graine=6)
CX, CY = 7.5, 6
k.salle(cercle(CX, CY, 3.5)); k.salle(rect(CX - .75, 9, 1.5, 2.3))
k.salle(rect(CX - .75, 1.2, 1.5, 2)); k.salle(rect(1.2, CY - .45, 3.2, .9)); k.salle(rect(10.7, CY - .75, 3, 1.5))
k.iris(CX, 2.45, .78); k.iris(3.95, CY, .72); k.iris(11.05, CY, .78)
k.marque(CX + 1.35, 3.35, 'plein'); k.marque(5.05, CY - 1.2, 'point', 1.3); k.marque(9.95, CY - 1.3, 'vide')
k.forme(cercle(CX, CY, .95), CLAIR, 2.6); k.forme(cercle(CX, CY, .6), LAITON, 2.4)
k.nom(CX, CY - 1.4, 'tambour', 23)
k.nom(3.5, .75, 'Vers la Garde', 24, mj=True); k.trait([(5.6, .95), (6.6, 1.6)], 1.6, mj=True)
k.nom(1.75, CY - 1.1, 'Boyau', 24, mj=True); k.nom(12.6, CY - 1.95, 'Salle du\nVeilleur', 24, mj=True)
k.texte(CX + 1.1, 10.9, 'couloir de dalles', 23, italique=True, ancre='start'); k.fleche(CX, 11.2, CX, 10)
k.salle(couloir([(5.6, 9.2), (.4, 9.2)], 1).difference(cercle(CX, CY, 3.65)), mj=True)
for i in range(14): k.trait([(.6 + i * .3, 8.75), (.6 + i * .3, 9.65)], 1.4, mj=True, amp=0)
k.forme(affinity.rotate(rect(4.45, 8.42, 1.3, .3), 42), ROUGE, 1.6, mj=True)
k.rouge(2.4, 10.3, 'escalier caché', 23); k.rouge(5.75, 8.0, 'plaque', 22, ancre='start')

# ================= La salle du Veilleur =================
w = Ruine('La salle du Veilleur', 13, 9, graine=9)
w.salle(rect(2.2, 1.6, 9.6, 5.8)); w.salle(rect(.5, 3.75, 1.9, 1.5)); w.iris(1.75, 4.5, .75)
w.nom(3.2, 8.4, 'Vers le carrefour', 21); w.trait([(1.3, 8), (1.2, 5.5)], 1.6)
w.forme(rect(10.1, 2, 1.4, 5), '#d9c59a', 2.4); w.nom(9.1, 2.5, 'établi', 22)
w.trait([(10.5, 3.2), (10.9, 3.5)], 3.4); w.trait([(10.5, 3.55), (10.9, 3.25)], 3.4); w.rouage(10.95, 6.2, .3, 8)
w.corps(10.75, 4.7, '#94795a', 90, 1.25); w.nom(8.75, 4.75, 'berger', 22)
w.forme(affinity.rotate(rect(8, 6, .7, .5), 25), '#d9c59a', 1.8); w.texte(6.2, 6.4, 'tabouret', 20, italique=True)
for a in (-1, -.45, .45, 1):
    for s in (0, math.pi):
        w.trait([(3.3, 2.7), (3.3 + .55 * math.cos(a + s), 2.7 + .55 * math.sin(a + s)), (3.3 + .8 * math.cos(a * 1.35 + s), 2.7 + .8 * math.sin(a * 1.35 + s))], 3, amp=0)
w.forme(cercle(3.3, 2.7, .38), LAITON, 2.6); w.texte(5.6, 2.6, 'araignée', 22, ROUGE, gras=True)

# ================= La Garde =================
g = Ruine('La Garde', 13, 12.6, graine=4)
g.salle(rect(1.5, 2, 10, 7.6)); g.salle(rect(5.6, 9.5, 1.8, 1.7)); g.iris(6.5, 10.3, .8)
g.salle(rect(4, .7, 5, .9)); g.porte(6.5, 1.75, 'h', 5)
for x in (2.3, 10.7):
    for y in (2.9, 8.7): g.colonne(x, y, .35)
for x in (4.9, 6.5, 8.1): g.forme(rect(x - .4, 1.5, .8, .5), ENCRE, 1)
g.nom(6.5, .95, 'Vers la galerie', 22); g.texte(8.95, 2.7, 'trois trous', 21, italique=True); g.corps(6.5, 3.2, '#94795a', 90, 1.5)
g.texte(3.9, 3.7, 'berger mort', 21, italique=True)
for x in (3.6, 6.5, 9.4): g.cube(x, 6, .95)
g.nom(6.5, 7.6, 'trois cubes', 23)
g.fleche(6.5, 12, 6.5, 11.3); g.nom(9.75, 11.6, 'Du carrefour', 22)

# ================= La galerie =================
l = Ruine('La galerie', 14.6, 20.6, graine=6)
l.salle(rect(4, 2, 7, 15.6))
for y in (14.6, 10.6, 4.9):
    for x in (2.2, 10.9):
        l.salle(rect(x, y - 1, 1.9, 2)); l.forme(rect(x + .15, y - .85, 1.5, 1.7), '#e3d3ab', 1.2)
l.gravats(11.8, 10.6, .5); l.gravats(3, 4.9, .5)
l.forme(unary_union([rect(4.06, 2.06, 1.05, 15.48), rect(4.06, 2.06, 3.3, 1)]), '#e2cc98', 2.2)
for i in range(32):
    y = 3.2 + i * .45
    if not 6.1 < y < 12.6: l.trait([(4.08, y), (5.09, y)], 1, '#8a7447', amp=0)
l.trait([(5.11, 17.5), (5.11, 3.06), (7.36, 3.06)], 3.4, amp=0); l.echelle_(7.65, 2.55)
l.texte(8, 2.65, 'échelle', 21, italique=True, ancre='start'); l.texte(4.55, 9.3, 'Passerelle', 24, gras=True, angle=-90)
l.porte(5.9, 1.75, 'h', 1.1); l.salle(rect(5.35, .8, 1.1, .8)); l.fleche(5.9, 1.5, 5.9, .4)
l.texte(6.7, .8, 'Petite porte de l’atelier', 22, gras=True, ancre='start')
l.piege(4.6, 2.55); l.rouge(1.9, 2.6, 'trappe', 22); l.trait([(3, 2.6), (4.2, 2.57)], 1.6, ROUGE, mj=True, amp=0)
for i in range(13): l.forme(rect(5.3 + i * .44, 7.66, .27, .27), ENCRE, 1)
l.trait([(5.15, 7.8), (10.95, 7.8)], 2, amp=0)
for i in range(6): l.forme(cercle(10.7, 7.4 - i * .2, .1), 'none', 2.2)
l.texte(7.95, 8.45, 'portail suspendu', 21, italique=True); l.texte(10.3, 6.8, 'chaîne', 21, italique=True, ancre='end')
for q in (-.55, 0, .55): l.trait([(2.25, 14.6 + q), (2.8, 14.6 + q * .4)], 4.5, '#a87b2c', amp=0)
l.forme(cercle(3.05, 14.6, .48), ROUGE, 2.4); l.texte(2, 16.15, 'centurion', 22, ROUGE, gras=True)
l.nom(8, 11.2, 'Galerie\ndu géant', 27)
l.salle(rect(12.6, 4.4, 2, 1), mj=True); l.fleche(14.4, 4.9, 12.6, 4.9, ROUGE, mj=True); l.rouge(12.9, 6.6, 'second\ncenturion', 21)
l.porte(8, 17.85, 'h', 3.2); l.salle(rect(6.4, 18.1, 3.2, .8)); l.fleche(8, 18.8, 8, 16.6); l.nom(8, 19.5, 'De la Garde', 23)
l.salle(rect(1.2, 16.6, 2.9, .8)); l.fleche(1.5, 17, 3.7, 17); l.nom(2.1, 18, 'Du boyau', 22)

# ================= L'atelier =================
a = Ruine('L’atelier', 15.6, 19.6, graine=6)
a.salle(rect(1, 1, 13.6, 16.2)); M = 7.8
a.porte(M, 17.45, 'h', 1.1); a.salle(rect(M - .55, 17.7, 1.1, .7)); a.fleche(M, 19.1, M, 17.2)
a.texte(M + .8, 18.7, 'Petite porte', 24, gras=True, ancre='start')
for y in (4.6, 14): a.colonne(2.4, y, .36); a.colonne(13.2, y, .36)
for y in (5.7, 8.4, 11.6): a.forme(rect(M - 3, y - .15, 6, .3), '#b99d63', 1.6)
a.navire(M, 4.2, 13.4, 2.2); a.nom(M, 6.4, 'Navire', 30)
a.spheres(M, 10.6, 1.35, 2.35, .65, .3, .44)
a.nom(12.2, 10.3, 'trois\nsphères', 24)
a.table(M - 1, 14.2, 2, .9); a.forme(rect(M - .8, 14.38, .7, .55), LAITON, 2); a.forme(rect(M + .2, 14.42, .58, .46), SOL, 1.8)
a.texte(M - 1.3, 14.65, 'tablette', 24, gras=True, ancre='end'); a.texte(M + 1.3, 14.65, 'journal', 24, gras=True, ancre='start')
a.forme(poly((M - 1, 1.06), (M + 1, 1.06), (M + .6, 2.2), (M - .6, 2.2)), LAITON, 2.4); a.cristal(M, 1.6, .42)
a.nom(M, 2.85, 'cristal bleu', 25)
for y in (7, 10): a.etagere(1.1, y, .6, 2.4)
for i in range(4): a.trait([(M - .3, 16.95 - i * .22), (M + .3, 16.95 - i * .22)], 2.6, ROUGE, mj=True, amp=0)
a.rouge(M + .7, 16.4, 'échelons et trappe', 23, ancre='start')

# ================= Le plateau =================
p = Ruine('Le plateau', 15.6, 12.4, graine=12, exterieur=True)
p.route([(-.5, 7.4), (4, 7.3), (8.6, 7.1)], 1.1)
nord = [(0, 5.2), (1.4, 5.9), (5.2, 5.9), (5.9, 3.4), (11, 3.5), (15.6, 3.1)]
sud = [(0, 9.6), (1.4, 8.9), (5.2, 8.9), (6, 10.9), (10.5, 11.2), (15.6, 10.6)]
p.forme(poly((-1, -1), (17, -1), (17, 3.1), *reversed(nord), (-1, 5.2)), '#d8c8a2', 0)
p.falaise(nord, -1, .7)
p.falaise(sud, 1, .7)
p.nom(11.2, 1.5, 'Falaise', 26); p.nom(12.9, 9.7, 'Plateau', 27); p.texte(3.2, 11.2, 'vallée', 23, italique=True)
p.forme(cercle(10, 7, 1.15), LAITON, 3); p.forme(cercle(10, 7, .85), '#3a2e22', 2); p.echelle_(10, 7.35)
p.trait([(10.95, 6.3), (10.35, 6.8), (10.4, 7.5)], 4, '#4a78a0'); p.nom(9.7, 8.85, 'Grand puits', 25)
p.texte(11.3, 5.95, 'corde bleue', 22, italique=True, ancre='start')
p.rocher(13.4, 7.2, .6); p.rocher(7.4, 5, .4); p.rocher(7, 9.8, .35); p.rocher(14.6, 5, .4)
p.rouge(13.4, 8.3, 'berger', 23); p.texte(6.6, 6.35, 'sentier', 23, italique=True)
for x, y in ((1.2, 7), (2.2, 7.4), (3.2, 7)): p.ennemi(x, y, 'M')
p.rouge(2.9, 8.3, 'mercenaires', 23)
p.forme(rect(2.2, 2.2, 1.5, 1.4), LAITON, 2.8, ROUGE, mj=True); p.trait([(2.95, 2.2), (2.95, 3.6)], 2, mj=True, amp=0)
p.rouge(3, 1.5, 'grande porte', 24); p.fleche(2.95, 3.8, 2.95, 4.8, ROUGE, mj=True)

# ================= Énigme : les cinq barres =================
b = Ruine('Les cinq barres', 14, 10.3, graine=5, exterieur=True)
b.forme(rect(.5, .6, 13, 7.2), MUR, 3); b.forme(rect(1, 2, 3.2, 5.8), LAITON, 3.4)
b.texte(2.6, 4.7, 'porte sans\npoignée', 23, italique=True)
BX = [5.4, 6.7, 8, 9.3, 10.6]
b.forme(rect(4.9, 2.85, 6.2, .24), CUIVRE, 2); b.barres(BX, 3.12, 4.1, .62)
b.forme(rect(5.6, 1.1, 2.4, .95), '#3a2e22', 2.6)
for i in range(1, 7): b.trait([(5.6 + i * .343, 1.1), (5.6 + i * .343, 2.05)], 3, LAITON, amp=0)
b.vapeur(8.35, 2.1, .95); b.texte(8.9, 1.6, 'grille à vapeur', 23, italique=True, ancre='start')
for i in range(8): b.forme(cercle(12.4 + (.05 if i % 2 else -.05), 3 + i * .21, .1), 'none', 1.8)
b.forme(rect(12.3, 4.7, .2, 1.5), '#a07a48', 1.8); b.forme(rect(11.85, 6, 1.1, .6), LAITON, 2.4)
b.texte(12.3, 7.15, 'maillet', 23, italique=True)
for i, n in ((0, 1), (4, 2), (2, 3)): b.ordre(BX[i], 7.22 - i * .62 - .6, n)
b.rouge(7, 8.55, 'La longue, la courte, celle du milieu.\nPuis deux respirations sans rien toucher.')

# ================= Énigme : les seize rangées =================
d = Ruine('Le couloir aux dalles piégées', 13, 17.4, graine=5, exterieur=True)
HR, X0, L, BAS = .84, 3.4, 5.4, 15
y = lambda n: BAS - (n - .5) * HR
for x in (X0 - .5, X0 + L): d.forme(rect(x, BAS - 16 * HR - .15, .5, 16 * HR + .3), '#bda878', 2.6)
for n in range(1, 17): d.forme(rect(X0, BAS - n * HR, L, HR), '#efe2c0' if n % 2 else SOL, 2)
for n in (3, 6, 11, 14): d.forme(rect(X0, BAS - n * HR, L, HR), ROUGE, 2.4, ROUGE, mj=True, opacite=.3)
for n in range(1, 17):
    d.texte(X0 - 1.1, y(n), str(n), 24, gras=True)
    t = (n - 1) % 8 % 3 + 1
    d.texte(X0 + L + 1.15, y(n), str(t), 23, ROUGE, gras=t == 3, mj=True)
for n in (3, 6, 9):
    for s in (1, -1): d.trait([(X0 + 2.3, y(n) - .27 * s), (X0 + 3.1, y(n) + .27 * s)], 6, '#8b857a')
d.forme(rect(X0 - .1, BAS - 8 * HR - .13, L + .2, .26), CUIVRE, 2.4)
d.texte(X0 + 2.7, y(8) + .06, 'bande de cuivre', 21, italique=True); d.rouge(X0 + 3.35, y(9) - .02, 'sûre', 21, ancre='start')
d.forme(affinity.scale(cercle(X0 + 2.7, y(11), .36), 3.6, 1), ROUGE, 0, opacite=.4); d.corps(X0 + 2.7, y(11), '#6f8448', 0, 1.9)
d.rouge(X0 + L + 1.75, 1, 'compte', 21)
d.forme(rect(X0 + L + .02, y(1) - .34, .46, .68), '#4a3c2c', 2.2); d.texte(X0 + L + 1.65, y(1), 'trappe', 21, italique=True, ancre='start')
d.fleche(X0 + 2.7, BAS + 1.05, X0 + 2.7, BAS + .25); d.texte(X0 + 3.1, BAS + .7, 'entrée', 21, italique=True, ancre='start')
d.fleche(X0 + 2.7, 1.35, X0 + 2.7, .5); d.texte(X0 + 3.1, .85, 'sortie', 21, italique=True, ancre='start')
d.rouge(6.3, 16.7, 'On enjambe 3, 6, 11 et 14.', 23)

# ================= Énigme : le tambour =================
t = Ruine('Le tambour', 14, 10.9, graine=5, exterieur=True)
t.forme(rect(.5, .5, 13, 5), LAITON, 3.2); t.forme(rect(.8, .8, 12.4, 4.4), CLAIR, 1.8)
OX, OY, A, P = 1.6, 2.95, 1.15, 7.2
onde = lambda q: OY + A * math.cos(2 * math.pi * q)
t.courbe([(OX + P * i / 60, onde(i / 60)) for i in range(91)], 5, BOIS)
for q, m in ((.25, 'point'), (.5, 'plein'), (1, 'vide'), (1.25, 'point'), (1.5, 'plein')): t.marque(OX + P * q, onde(q), m, 1.4 if m == 'point' else 1.2)
t.rouge(OX + P * .25 + .45, onde(.25) + .3, 'le son monte', ancre='start'); t.rouge(OX + P * .5, onde(.5) - .6, 'au plus fort'); t.rouge(OX + P, onde(1) + .65, 'au plus bas')
for x, m, nom, quand, but in ((2.6, 'point', 'à gauche', 'le son monte', 'le boyau'), (7, 'plein', 'en face', 'au plus fort', 'la Garde'), (11.4, 'vide', 'à droite', 'au plus bas', 'le Veilleur')):
    t.iris(x, 7.2, 1.1); t.marque(x - 1.5, 6.3, m, 1.2)
    t.texte(x, 8.85, nom, 24, gras=True); t.rouge(x, 9.6, quand, 22); t.texte(x, 10.3, 'vers ' + but, 22, ROUGE, italique=True, mj=True)

# ================= Énigme : les trois cubes =================
e = Ruine('Les trois cubes', 14.2, 11, graine=5, exterieur=True)
e.forme(rect(.4, .5, 13.4, 5.8), LAITON, 3.4); e.forme(rect(.65, .75, 12.9, 5.3), '#e2c78d', 1.8)
TX, TY, T = (2.5, 7.1, 11.7), 2.85, 1.9
for x in TX:
    e.forme(rect(x - T / 2 - .15, TY - T / 2 - .15, T + .3, T + .3), CUIVRE, 2); e.forme(rect(x - T / 2, TY - T / 2, T, T), '#4a3c2c', 2.6)
e.forme(cercle(TX[0], TY, .5), LAITON, 2.2); e.forme(cercle(TX[0], TY, .3), '#1f1812', 1.8)
e.forme(rect(TX[1] - .42, TY + .25, .84, .7), '#cdbb92', 2); e.forme(rect(TX[1] - .62, TY + .02, 1.24, .26), '#cdbb92', 2)
for _ in range(46):
    aa, dd, tt = e.r.uniform(0, 6.3), .75 * math.sqrt(e.r.random()), e.r.uniform(0, 3.1)
    px, py = TX[2] + dd * math.cos(aa), TY + dd * math.sin(aa)
    e.trait([(px, py), (px + .16 * math.cos(tt), py + .16 * math.sin(tt))], 1.8, '#c9ccc6', amp=0)
for x, m in zip(TX, ('bout de tuyau', 'haut de pilier', 'poussière de fer')): e.texte(x, 1.25, m, 21, italique=True)


def mot(x, y, signes):
    """Écriture inventée : des traits droits, un signe par lettre."""
    formes = {'a': [((0, 0), (0, 1)), ((0, 0), (1, .5))], 'b': [((0, 1), (.5, 0)), ((.5, 0), (1, 1))], 'c': [((0, 0), (1, 0)), ((.5, 0), (.5, 1))],
              'd': [((0, 0), (0, 1)), ((0, 1), (1, 1)), ((1, 1), (1, .4))], 'e': [((0, .5), (1, .5)), ((1, 0), (1, 1))], 'f': [((0, 0), (1, 1)), ((0, 1), (.45, .55))]}
    for i, s in enumerate(signes):
        x0 = x + (i - len(signes) / 2) * .46 + .07
        for (p1, q1), (p2, q2) in formes[s]:
            e.trait([(x0 + p1 * .32, y + q1 * .46), (x0 + p2 * .32, y + q2 * .46)], 3.4, '#4a3416', amp=0)


for x, s, m, n in zip(TX, ('afceb', 'adbfe', 'becadf'), ('« pousse »', '« porte »', '« retient »'), 'ABC'):
    mot(x, 4.25, s); e.rouge(x, 5.4, m); e.ordre(x + (1.62 if n != 'C' else -1.62), TY, n)
CY2, t2 = 8.6, 1.5
for x, nom, n in zip(TX, ('lourd', 'aimant', 'vapeur'), 'BCA'):
    dd = .4
    e.forme(rect(x - 1.05, CY2 + t2 / 2, 2.3, .45), '#cdbb92', 2.2)
    e.forme(poly((x - t2 / 2, CY2 - t2 / 2), (x - t2 / 2 + dd, CY2 - t2 / 2 - dd), (x + t2 / 2 + dd, CY2 - t2 / 2 - dd), (x + t2 / 2, CY2 - t2 / 2)), CLAIR, 2.4)
    e.forme(poly((x + t2 / 2, CY2 - t2 / 2), (x + t2 / 2 + dd, CY2 - t2 / 2 - dd), (x + t2 / 2 + dd, CY2 + t2 / 2 - dd), (x + t2 / 2, CY2 + t2 / 2)), '#b98f45', 2.4)
    e.forme(rect(x - t2 / 2, CY2 - t2 / 2, t2, t2), LAITON, 2.8); e.texte(x + .1, CY2 + 1.75, nom, 24, italique=True); e.ordre(x, CY2, n)
q = TX[1] - .8
e.forme(poly((q - 1.5, CY2 - .1), (q, CY2 - .17), (q, CY2 + .17), (q - 1.5, CY2 + .1), (q - 1.7, CY2)), '#c9ccc6', 2); e.forme(rect(q - 2.1, CY2 - .09, .45, .18), BOIS, 1.6)
e.vapeur(TX[2] + 1.6, CY2 + .3); e.vapeur(TX[2] - 1.25, CY2 + .3)

# ================= Énigme : les trois sphères =================
s = Ruine('Les trois sphères', 13.4, 8.2, graine=5, exterieur=True)
SX, SY = 5, 4
s.spheres(SX, SY, 1.75, 3.05, .85, .36, .55, 6)
for r in (1.75, 3.05): s.forme(rect(SX + r - .17, SY + .5, .34, .24), ENCRE, 1)
s.trait([(SX, SY), (SX + 4.4, SY)], 2.6, ROUGE, '7 6', mj=True, amp=0)
s.forme(cercle(SX, SY, .85), '#9fb4a4', 2.6); s.texte(SX, SY, 'Nirn', 22, gras=True)
s.texte(2.4, .9, 'Masser', 23, italique=True, ancre='end'); s.texte(1.4, 7.1, 'Secunda', 23, italique=True); s.trait([(1.9, 6.7), (SX - 1.75, SY + 1.35)], 1.6, amp=0)
for r, z in ((1.75, .36), (3.05, .55)): s.forme(cercle(SX + r, SY, z), SOL, 3, ROUGE, mj=True)
s.rouge(11, 2.2, 'les deux lunes\nà droite', 22)
s.trait([(SX + 1.8, SY + .8), (SX + 3.6, SY + 2.6)], 1.6, amp=0); s.trait([(SX + 3.05, SY + .8), (SX + 3.8, SY + 2.55)], 1.6, amp=0)
s.texte(SX + 3.7, SY + 3, 'butées', 23, italique=True, ancre='start')

# ================= Énigme : la chanson à l'envers =================
n6 = Ruine('La chanson à l’envers', 14, 7.4, graine=5, exterieur=True)
n6.forme(rect(.5, .5, 6.3, 5.2), CLAIR, 2.8)
for i, (nom, suite) in enumerate((('chanson de la porte', (3, 1, 2)), ('la même à l’envers', (2, 1, 3)))):
    yy = 1.1 + i * 2.5
    n6.texte(3.65, yy, nom, 21, italique=True)
    for j, h in enumerate(suite): n6.forme(rect(1.5 + j * 1.05, yy + .45, .4, .45 * h), BOIS, 1)
    n6.trait([(4.3, yy + .7), (5.1, yy + .7)], 3, BOIS, '3 9', amp=0)
    if i == 0: n6.forme(rect(5.55, yy + .4, .8, 1.25), LAITON, 2.4); n6.forme(rect(5.55, yy + .4, .4, 1.25), '#3a2e22', 2)
    else: n6.corps(5.9, yy + 1.1, LAITON, 0, 1.15)
n6.texte(3.65, 6.35, 'page du journal', 22, italique=True)
BX = [8 + i * 1.15 for i in range(5)]
n6.forme(rect(7.5, 2, 5.6, .22), CUIVRE, 2); n6.barres(BX, 2.25, 3.2, .5, .55)
n6.cristal(9.6, 1.2, .55); n6.texte(10.3, 1.2, 'cristal', 22, italique=True, ancre='start')
for i, m in ((2, 1), (4, 2), (0, 3)): n6.ordre(BX[i], 5.45 - i * .5 - .55, m)
n6.rouge(10.3, 6.35, 'puis deux respirations', 21)

PLANS = [
    dict(cle='ruine', carte=v, titre='L’Airain creux vu du dessus', phrase='On descend par le grand puits, en bas du plan, et on avance vers le haut. Le boyau et la Garde mènent tous les deux à la galerie.', mj=True),
    dict(cle='barres', carte=b, titre='Le mur du Seuil', phrase='Voilà ce que le groupe a devant lui en bas du puits.'),
    dict(cle='dalles', carte=d, titre='Les seize rangées de dalles', phrase='Le groupe arrive par le bas. L’homme à la veste verte est couché sur la rangée 11.'),
    dict(cle='carrefour', carte=k, titre='Le carrefour', phrase='Le couloir de dalles arrive en bas. La marque de chaque porte est gravée juste à côté d’elle.'),
    dict(cle='tambour', carte=t, titre='La vague et les trois marques', phrase='La vague est gravée sur le pupitre du tambour. Dessous, on voit les trois portes avec leur marque.'),
    dict(cle='veilleur', carte=w, titre='La salle du Veilleur', phrase='On entre par la gauche, tout près de l’araignée. Le berger est à l’autre bout, sous l’établi.'),
    dict(cle='garde', carte=g, titre='La Garde', phrase='On arrive du carrefour, en bas. Il faut ouvrir la grande porte du fond pour entrer dans la galerie.'),
    dict(cle='cubes', carte=e, titre='Les trois trous et les trois cubes', phrase='En haut, la porte avec un mot sous chaque trou. En bas, les cubes sur leurs socles. Attendez que les joueurs aient touché les cubes et regardé dans les trous.'),
    dict(cle='galerie', carte=l, titre='La galerie du géant', phrase='On entre en bas, par le sol ou par la passerelle. Il faut atteindre la petite porte, tout en haut.'),
    dict(cle='atelier', carte=a, titre='L’atelier du navire', phrase='On entre par la petite porte, en bas. Le cristal est contre le mur du fond, derrière le navire.'),
    dict(cle='spheres', carte=s, titre='Les trois sphères', phrase='Les deux lunes glissent sur leurs rails autour de Nirn. Les butées sont du même côté.'),
    dict(cle='berceuse', carte=n6, titre='La page du journal et les petites barres', phrase='Le journal montre deux chansons. Les petites barres sont juste sous le cristal.'),
    dict(cle='plateau', carte=p, titre='Le plateau au-dessus de la ruine', phrase='Le grand puits s’ouvre au milieu. Un seul sentier en repart, vers la gauche, entre deux murs de roche.'),
]
