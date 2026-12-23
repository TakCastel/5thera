"""L'Espoir de Cyrodiil. L'avant du navire est toujours en haut, l'arrière en bas (1 case = 1 m environ).
Le pont et le niveau du bas ont la même coque : les écoutilles tombent juste au-dessus des échelles."""
from carte import *
from carte import _lines

ID = 'act-iii--course-to-the-stars'

LAITON, LAITON2, PONT, PLANCHER = '#d3ab62', '#b98c47', '#ecd9ac', '#f6edd6'
BOIS, VERRE, BLEU, NUIT = '#d9c59a', '#a9d8e2', '#2f7f96', '#262838'
BRUN = '#7a5a33'
L, X = 13, 6.5                      # largeur du plan, axe du navire
Y0, Y1, DEMI, PAS = .8, 18.2, 4.7, 1.5   # avant, arrière, demi-largeur, longueur d'une plaque
AV, AR = 6.6, 14.6                  # écoutilles


def demi(y):
    t = (y - Y0) / (Y1 - Y0)
    if t <= 0 or t > 1:
        return 0
    return DEMI * math.sin(math.pi / 2 * min(1, t / .34)) ** .8 * (1 - .3 * max(0, (t - .75) / .25) ** 2)


def coque():
    ys = [Y0 + (Y1 - Y0) * (i / 80) ** 1.2 for i in range(81)]
    return Polygon([(X - demi(y), y) for y in ys] + [(X + demi(y), y) for y in reversed(ys)])


G = coque()
D = G.buffer(-.5)


def nuit(c, graine=3, h=None):
    """Le Vide : un ciel noir et ses étoiles."""
    c.forme(rect(-1, -1, c.W + 2, (h or c.H) + 2), NUIT, 0)
    r = random.Random(graine)
    for _ in range(110):
        x, y = r.uniform(0, c.W), r.uniform(0, c.H)
        c._add(f'<circle cx="{x * C:.0f}" cy="{y * C:.0f}" r="{r.choice((1.3, 1.3, 2, 2.8))}" fill="#f4e9c8"/>')


def clair(c, x, y, t, taille=22, couleur='#f6edd6', mj=False, italique=False, ancre='middle'):
    """Texte clair sur le ciel noir."""
    st = ' font-style="italic"' if italique else ' font-weight="bold"'
    sp = ''.join(f'<tspan x="{x * C:.1f}" dy="{0 if i == 0 else taille * 1.15:.1f}">{escape(l)}</tspan>' for i, l in enumerate(t.split('\n')))
    b = f'<text x="{x * C:.1f}" y="{y * C + taille * .35:.1f}" font-family="{SERIF}" font-size="{taille}" text-anchor="{ancre}"{st}'
    c._add(f'{b} fill="{NUIT}" stroke="{NUIT}" stroke-width="6" stroke-linejoin="round" aria-hidden="true">{sp}</text>{b} fill="{couleur}">{sp}</text>', mj)


def plaques(c):
    """Les joints entre les plaques de métal, comptées depuis l'arrière."""
    y = Y1 - PAS
    while y > Y0 + 1.5:
        for s in (-1, 1):
            c.trait([(X + s * (demi(y) - .5), y), (X + s * demi(y), y)], 1.8, amp=0)
        y -= PAS


def navire(c, dedans=PONT, planches=True):
    for s in (-1, 1):
        c.forme(poly((X + s * 3.6, 15.4), (X + s * 5.5, 17.6), (X + s * 5.5, 18.9), (X + s * 2.6, 18)), LAITON2, 2.4)
    c.forme(G, LAITON, 4)
    plaques(c)
    c.forme(D, dedans, 3)
    if planches:
        for k in range(-4, 5):
            for l in _lines(LineString([(X + k, 0), (X + k, 24)]).intersection(D.buffer(-.05))):
                c.trait(list(l.coords), 1, '#c9b27c', amp=0)


def ecoutille(c, x, y):
    c.forme(rect(x - .65, y - .65, 1.3, 1.3), LAITON2, 2.6)
    c.forme(rect(x - .47, y - .47, .94, .94), '#4a3b2a', 2)
    echelle(c, x, y, LAITON)


def echelle(c, x, y, coul=BRUN):
    for k in (-.22, .22):
        c.trait([(x + k, y - .47), (x + k, y + .47)], 3.4, coul, amp=0)
    for k in (-.3, -.1, .1, .3):
        c.trait([(x - .22, y + k), (x + .22, y + k)], 2.6, coul, amp=0)


def roue(c, x, y, r=.5):
    c.forme(cercle(x, y, r), 'none', 3.6, BRUN)
    for a in range(0, 180, 45):
        t = math.radians(a)
        c.trait([(x - 1.35 * r * math.cos(t), y - 1.35 * r * math.sin(t)), (x + 1.35 * r * math.cos(t), y + 1.35 * r * math.sin(t))], 2.4, BRUN, amp=0)


def verre(c):
    """Six plaques de verre enchanté, trois par bord."""
    for s in (-1, 1):
        for a, b in ((6.2, 8.2), (9, 11), (13.8, 15.8)):
            l = LineString([(X + s * (demi(a + (b - a) * i / 8) - .66), a + (b - a) * i / 8) for i in range(9)])
            c.forme(l.buffer(.17, cap_style='flat'), VERRE, 2.2, BLEU)


def cordage(c, x, y, r=.38):
    c.forme(cercle(x, y, r), '#e0cc9c', 2.2, BRUN); c.forme(cercle(x, y, r * .55), 'none', 1.8, BRUN)


def corde(c, pts, l=4.5, mj=False):
    c.trait(pts, l + 2, ENCRE, mj=mj, amp=0); c.trait(pts, l, '#ead29a', mj=mj, amp=0); c.trait(pts, 1.4, BRUN, '4 5', mj=mj, amp=0)


def nuee(c, x, y, r=.62, n=9, graine=1, mj=False):
    """Une nuée de diablotins : de petites bêtes ailées, en rouge."""
    q = random.Random(graine)
    for i in range(n):
        a, d = i * 2.4 + q.uniform(-.3, .3), r * math.sqrt((i + .4) / n)
        px, py, t = x + d * math.cos(a), y + d * math.sin(a), q.uniform(-.4, .4)
        w = .21
        g = poly((px - w, py - w * .55), (px - w * .3, py - w * .1), (px, py - w * .4), (px + w * .3, py - w * .1), (px + w, py - w * .55), (px + w * .55, py + w * .35), (px, py + w * .75), (px - w * .55, py + w * .35))
        c.forme(affinity.rotate(g, math.degrees(t)), ROUGE, 1, '#f6edd6', mj=mj)


def cabine(c, noms=True):
    cab = poly((X - .95, 2.35), (X + .95, 2.35), (X + 2.35, 3.7), (X + 2.35, 5.3), (X - 2.35, 5.3), (X - 2.35, 3.7))
    c.forme(cab, SOL, 4.5, BLEU)
    c.forme(rect(X - .55, 5.14, 1.1, .32), PONT, 2.2)
    roue(c, X, 3.3, .42)
    if noms:
        c.texte(X, 4.05, 'barre', 20, italique=True)
        c.nom(X, 4.7, 'Cabine vitrée', 21)


# ---------- Le pont ----------
p = Carte('Le pont', L, 19.3, graine=5)
navire(p); verre(p); cabine(p)
p.fleche(1.3, 2.6, 1.3, 1.1); p.nom(1.75, 3.1, 'Avant', 22)
ecoutille(p, X, AV); p.nom(X, 7.7, 'Écoutille avant', 22)
p.nom(X, 10.1, 'Le pont', 30)
cordage(p, 3.1, 9.2); cordage(p, 9.9, 9.2); p.texte(X, 11.1, 'cordes', 20, italique=True)
corde(p, [(3.1, 9.6), (3.5, 10.3), (3.2, 10.9)], 3); corde(p, [(9.9, 9.6), (9.5, 10.3), (9.8, 10.9)], 3)
# passerelle, sur le côté gauche, en face d'une ouverture de la rambarde
p.forme(rect(.55, 11.75, 1.95, 1.3), BOIS, 2.6)
for k in range(1, 5): p.trait([(.55 + .39 * k, 11.75), (.55 + .39 * k, 13.05)], 1.3, amp=0)
p.trait([(2.95, 12.0), (3.3, 11.6)], 5, BRUN, amp=0); p.forme(cercle(3.35, 11.55, .13), ROUGE, 1.4)
p.nom(4.45, 12.4, 'Passerelle', 21)
ecoutille(p, X, AR); p.nom(X, 15.75, 'Écoutille arrière', 22)
p.texte(8.3, 13.35, 'plaques de verre', 20, BLEU, italique=True); p.trait([(10.0, 13.6), (10.35, 14)], 1.8, BLEU)
p.nom(X, 18.75, 'Arrière', 22)

# ---------- Le niveau du bas ----------
MUR = 3.8                         # cloison entre la coursive et la chambre du cœur
CY = 10.6                          # milieu de la chambre du cœur
PORTE = 10.6


def bas(c, cadre=None):
    """Hamacs à l'avant, coursive à gauche, chambre du cœur à droite, réserve à l'arrière."""
    navire(c, LAITON2, False)
    dd = D.buffer(-.1)
    m = .16
    hamacs = dd.intersection(box(0, 2.4, 40, 7.7 - m)); reserve = dd.intersection(box(0, 13.5 + m, 40, 17.6))
    cours = dd.intersection(box(0, 7.7 + m, MUR - m, 13.5 - m)).intersection(box(2, 0, 40, 40))
    coeur = dd.intersection(box(MUR + m, 7.7 + m, 40, 13.5 - m))
    for s in (hamacs, reserve, cours, coeur):
        c.forme(s, PLANCHER, 5)
    for y in (7.7, 13.5):          # la coursive débouche des deux côtés
        c.forme(rect(2.62, y - .3, .92, .6), PLANCHER, 0)
        for x in (2.62, 3.54): c.trait([(x, y - .22), (x, y + .22)], 3.4, amp=0)
    c.forme(rect(MUR - .3, PORTE - .6, .6, 1.2), PLANCHER, 0); c.forme(rect(MUR - .17, PORTE - .6, .34, 1.2), BOIS, 2.6)


def pierre(c, x, y, r=1):
    c.forme(cercle(x, y, 1.75 * r), VERRE, 0, opacite=.5); c.forme(cercle(x, y, 1.15 * r), LAITON, 2.4); c.forme(cercle(x, y, .93 * r), PLANCHER, 1.6)
    c.cristal(x, y, .78 * r)


def hamac(c, x, y):
    c.trait([(x - .95, y), (x + .95, y)], 1.6, amp=0)
    c.forme(affinity.scale(cercle(x, y, .68), 1, .42), '#e9d3a6', 1.8)


b = Carte('Sous le pont', L, 19.3, graine=5)
bas(b)
b.fleche(1.3, 2.6, 1.3, 1.1); b.nom(1.75, 3.1, 'Avant', 22)
for x, y in ((X, 3.35), (5.3, 4.3), (7.7, 4.3), (8.7, 5.4), (8.9, 6.6)): hamac(b, x, y)
echelle(b, X, AV); b.nom(5.15, 5.5, 'Hamacs', 23)
b.texte(4.55, 6.65, 'échelle', 20, italique=True)
b.texte(3.02, 10.6, 'Coursive', 22, gras=True, angle=-90)
pierre(b, 7.2, 10.45); b.nom(7.2, 12.75, 'Chambre du cœur', 22)
b.texte(4.75, 11.6, 'porte', 20, italique=True)
b.texte(7.2, 8.3, 'grosse pierre', 20, italique=True)
echelle(b, X, AR); b.texte(4.55, 14.6, 'échelle', 20, italique=True); b.nom(X, 16, 'Réserve', 23)
for x, y in ((8.2, 14.0), (9.0, 14.0), (8.6, 14.75)): b.caisse(x, y, .7)
b.tonneau(3.5, 15.7); b.tonneau(3.95, 16.2); b.tonneau(9.2, 16.1)
b.nom(X, 18.75, 'Arrière', 22)

# ---------- L'attaque, vue du pont arrière ----------
a = Carte('L’attaque sur le pont', L, 19.3, graine=5)
OY = -5.6                          # on glisse le navire vers le haut pour ne garder que l'arrière


class Glisse:
    """Dessine sur une carte avec un décalage vertical."""

    def __init__(self, c, dy):
        self.c, self.dy, self.W, self.H = c, dy, c.W, c.H

    def _add(self, svg, mj=False, dessous=False):
        self.c._add(f'<g transform="translate(0 {self.dy * C:.0f})">{svg}</g>', mj, dessous)


for nomf in ('trait', 'forme', 'texte', 'nom', 'fleche', 'caisse', 'tonneau', 'cristal', '_main', '_path', '_p', 'ennemi'):
    setattr(Glisse, nomf, getattr(Carte, nomf))


def glisse(c, dy):
    g = Glisse(c, dy); g.r = c.r
    return g


nuit(a, 4)
g = glisse(a, OY)
navire(g); verre(g); cabine(g, False)
ecoutille(g, X, AV); ecoutille(g, X, AR)
g.nom(X, 7.7, 'Écoutille avant', 21)
g.texte(X, 13.55, 'écoutille arrière', 21, italique=True)
a.nom(4.6, 5.0, 'Le groupe', 22); a.nom(8.7, 11.2, 'Aude', 21)
nuee(a, 9.0, 4.4, .75, 12, 3); nuee(a, 3.4, 7.1, .75, 12, 5); nuee(a, 9.3, 7.5, .6, 9, 9)
a.texte(X, 6.6, 'diablotins', 22, ROUGE, gras=True)
# le trou dans le ciel, derrière le navire
trou = poly((2.2, 16.3), (4.0, 15.4), (5.6, 15.75), (6.9, 15.1), (8.6, 15.6), (10.9, 15.9), (9.4, 16.6), (8.3, 17.5), (6.4, 17.1), (4.6, 17.6), (3.7, 16.8))
a.forme(trou.buffer(.28), ROUGE, 0, opacite=.45); a.forme(trou, '#c8452a', 3, '#f0b48a'); a.forme(trou.buffer(-.4), '#f3c98f', 0, opacite=.85)
a.texte(6.4, 16.35, 'trou dans le ciel', 22, ENCRE, gras=True)
nuee(a, 2.0, 14.4, .7, 8, 12); nuee(a, 11.2, 14.2, .6, 7, 14)
a.trait([(X, 15.0), (X, 11.7)], 4, '#f0b48a', '9 7', mj=True, amp=0)
a.ennemi(X, 11.0, 'O', mj=True); a.texte(X, 10.35, 'l’officier', 22, ROUGE, gras=True, mj=True)
a.fleche(X, 9.95, X, 9.65, ROUGE, mj=True)
clair(a, 4.4, 14.0, 'le Vide', 22, italique=True)

# ---------- L'attaque, dans la coursive ----------
k = Carte('L’attaque dans la coursive', L, 13.4, graine=5)
g = glisse(k, -4.4)
bas(g)
for x, y in ((8.7, 5.4), (8.9, 6.6)): hamac(g, x, y)
echelle(g, X, AV); echelle(g, X, AR)
for x, y in ((8.2, 14.0), (9.0, 14.0), (8.6, 14.75)): g.caisse(x, y, .7)
k.texte(X, 1.25, 'hamacs', 21, italique=True); k.texte(X, 11.35, 'réserve', 21, italique=True)
pierre(k, 7.2, 6.2, .8)
for x, y, t in ((7.2, 4.15, 'Calara'), (9.45, 6.2, 'Corvus'), (7.2, 8.35, 'Tibère')):
    k.nom(x, y, t, 21)
nuee(k, 3.9, 2.4, .5, 7, 3); nuee(k, 3.05, 4.5, .4, 6, 6); nuee(k, 3.05, 8.05, .4, 6, 8)
k.texte(.3, 4.4, 'diablotins', 21, ROUGE, gras=True)
k.nom(.3, 6.2, 'Coursive', 22); k.trait([(1.5, 6.25), (2.8, 6.25)], 2)
k.trait([(X, 10.75), (3.05, 10.75), (3.05, 9.95)], 3.6, ROUGE, '9 7', mj=True, amp=0)
k.trait([(3.05, 7.5), (3.05, 6.75)], 3.6, ROUGE, '9 7', mj=True, amp=0); k.fleche(3.05, 6.75, 3.5, 6.35, ROUGE, mj=True)
k.ennemi(3.05, 9.6, 'O', mj=True); k.texte(.3, 9.6, 'l’officier', 21, ROUGE, gras=True, mj=True)
k.texte(4.75, 7.2, 'porte', 20, italique=True)

# ---------- La réparation : le bord droit du navire, l'arrière en bas ----------
r = Carte('La réparation', 13, 15.5, graine=9)
nuit(r, 21)
BX = 6.2                           # la rambarde ; à droite, la coque descend vers le Vide
r.forme(rect(-1, -1, BX + 1, 15.2), PONT, 3)
for x in range(1, 6): r.trait([(x, 0), (x, 14.2)], 1, '#c9b27c', amp=0)
r.forme(rect(BX, -1, 2.7, 15.2), LAITON, 4)
P = 1.86
for i in range(1, 8):
    y = 14.2 - i * P
    r.trait([(BX, y), (BX + 2.7, y)], 3, amp=0)
    for q in (.35, 1.35, 2.35): r.forme(cercle(BX + q, y + .22, .06), ENCRE, 0)
Y7 = 14.2 - 7 * P
r.forme(affinity.rotate(rect(BX + .12, Y7 + .12, 2.75, P - .1), 9), '#e39a78', 3.4, ROUGE)
r.forme(rect(BX - .16, -1, .32, 15.2), BRUN, 2.4)
for y in (3.4, 6, 8.6, 11.2): r.forme(cercle(BX, y, .2), BOIS, 2)
r.texte(BX + 1.35, 1.85, '7e plaque', 21, ROUGE, gras=True)
# la corde : du personnage à Helvion
corde(r, [(3.4, 5.3), (4.8, 4.3), (BX, 3.3), (7.7, 2.95), (9.3, 2.75)], 5)
r.forme(cercle(9.55, 2.7, .3), BOIS, 2.6); r.forme(cercle(9.55, 2.7, .13), BRUN, 0)
clair(r, 11.1, 2.0, 'Helvion', 24)
r.forme(cercle(3.2, 5.45, .3), SOL, 2.6); r.nom(3.0, 6.3, 'celui qui\ntient la corde', 21)
r.texte(3.6, 3.75, 'corde', 21, italique=True)
r.trait([(BX - .35, 2.85), (BX + .4, 3.75)], 4, ROUGE, mj=True, amp=0); r.trait([(BX + .35, 2.8), (BX - .35, 3.8)], 4, ROUGE, mj=True, amp=0)
r.texte(3.9, 2.25, 'elle s’use ici', 21, ROUGE, italique=True, mj=True); r.trait([(5.3, 2.5), (BX - .5, 3.0)], 2, ROUGE, mj=True)
r.nom(3.1, 9.6, 'Le pont', 28); r.texte(4.7, 11.2, 'rambarde', 20, italique=True)
r.texte(BX + 1.35, 9.6, 'coque', 22, italique=True)
clair(r, 10.95, 8.2, 'le Vide', 26, italique=True)
r.nom(3.1, 13.4, 'Arrière', 22); r.fleche(3.1, 12.2, 3.1, 12.9)

PLANS = [
    dict(cle='pont', carte=p, titre='Le pont de l’Espoir de Cyrodiil', phrase='L’avant du navire est en haut du plan. Les deux écoutilles descendent sous le pont.'),
    dict(cle='dessous', carte=b, titre='Sous le pont', phrase='Les deux échelles arrivent juste sous les écoutilles. Pour entrer dans la chambre du cœur, il faut passer par la coursive.'),
    dict(cle='attaque', carte=a, cadre=(0, 0, 13, 18), titre='L’attaque sur le pont', phrase='Le trou s’est ouvert derrière le navire. L’officier (O) arrivera par l’arrière au deuxième tour.'),
    dict(cle='coursive', carte=k, cadre=(-1.2, 0, 12, 13.4), titre='L’attaque dans la coursive', phrase='Les diablotins entrent par les deux bouts du couloir. Un personnage devant la porte protège tous les mages.'),
    dict(cle='corde', carte=r, titre='La réparation', phrase='On voit ici le côté droit du navire. Helvion a passé la rambarde pour atteindre la plaque tordue.'),
]
