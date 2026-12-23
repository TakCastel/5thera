from carte import *

ID = 'act-iii--the-weight-of-thrones'
W, H = 36, 26
c = Carte('La Cité impériale', W, H, echelle='1 case = 80 pas environ (grande carte seulement)', graine=8, exterieur=True)
BLANC, OR = '#fbf6e8', '#d9b878'
CX, CY, RM = 14.8, 13.1, 8.9  # centre de l'île, rayon des remparts


def pol(a, r, x=CX, y=CY):
    """Angle en degrés, 0 à l'est, 90 au sud, 180 à l'ouest, 270 au nord."""
    return x + r * math.cos(math.radians(a)), y + r * math.sin(math.radians(a))


def secteur(a0, a1, r0, r1):
    n = max(3, int((a1 - a0) / 3))
    ar = [a0 + (a1 - a0) * i / n for i in range(n + 1)]
    return Polygon([pol(a, r1) for a in ar] + [pol(a, r0) for a in reversed(ar)])


def tour(x, y, r=.38, fond=BLANC, l=2.2):
    c.forme(cercle(x, y, r), fond, l)
    c.forme(cercle(x, y, r * .5), 'none', 1.1)


def barque(x, y, a=0, k=1.0, voile=False):
    p = Polygon([(-.55, 0), (-.25, -.2), (.3, -.18), (.5, 0), (.3, .18), (-.25, .2)])
    g = affinity.translate(affinity.rotate(affinity.scale(p, k, k, origin=(0, 0)), a, origin=(0, 0)), x, y)
    c.forme(g, '#d9c59a', 1.5)
    t = math.radians(a)
    c.trait([(x - .3 * k * math.cos(t), y - .3 * k * math.sin(t)), (x + .3 * k * math.cos(t), y + .3 * k * math.sin(t))], 1, amp=0)


def encart(x, y, w, h, titre, nom):
    c.forme(rect(x + .14, y + .16, w, h), ENCRE, 0, opacite=.3)
    c.forme(rect(x, y, w, h), SOL, 3)
    c.forme(rect(x + .14, y + .14, w - .28, h - .28), 'none', 1)
    c.texte(x + w / 2, y + .62, titre, 18, italique=True)
    c._add(f'<clipPath id="{nom}"><path d="{c._path(rect(x + .14, y + 1, w - .28, h - 1.14))}"/></clipPath><g clip-path="url(#{nom})">')


def fin():
    c._add('</g>')


def site(x, y, t):
    c._add(f'<rect x="{x * C - 11:.1f}" y="{y * C - 11:.1f}" width="22" height="22" rx="4" fill="{SOL}" stroke="{ROUGE}" stroke-width="2.4"/><text x="{x * C:.1f}" y="{y * C + 5.5:.1f}" font-family="{SERIF}" font-size="16" font-weight="bold" fill="{ROUGE}" text-anchor="middle">{t}</text>', True)


# ---------- le lac, l'île, la rive ----------
ile = Polygon([pol(a, 9.85 + .22 * math.sin(a / 9) + .14 * math.cos(a / 5)) for a in range(0, 360, 3)])
quais = secteur(116, 156, 9, 12.1)
rive = poly((-3, -3), (1.6, -3), (2.1, 3), (1.3, 7), (1.9, 11), (1.5, 15), (2.2, 19), (1.2, 23), (1.8, 30), (-3, 30))
c.eau(box(-5, -5, 42, 32).difference(unary_union([ile, quais, rive])))
c.forme(cercle(CX, CY, RM), '#efe2bf', 0, dessous=True)

# ---------- rues, puis maisons ----------
RUES = [180, 0, 90, 270, 134, 45, 318, 226]
for a in RUES:
    c.route([pol(a, 2.9), pol(a, RM)], .85 if a == 180 else .55)
c.route([pol(a, 6.15) for a in range(0, 361, 6)], .5)
c.route([(-1, CY), (6.2, CY)], 1)
c.forme(cercle(CX, CY, 3.75), '#eadbb4', 1.2, '#6d5a3f', dessous=True)
libres = [LineString([pol(a, 2.5), pol(a, 9)]).buffer(.52 if a == 180 else .36) for a in RUES]
libres += [cercle(7.6, 12.5, 1.15), cercle(9.15, 10.6, .55), cercle(20.6, 14.35, .6), cercle(14.05, 19.55, .6), secteur(258, 282, 6.4, 8.9)]
speciaux = [
    affinity.rotate(rect(18.75, 11.0, 1.95, 1.3), 8),      # atelier du Synode
    affinity.rotate(rect(9.3, 11.35, 1.5, .85), 12),       # délégations
    affinity.rotate(rect(9.95, 9.75, 1.5, .85), 35),
    affinity.rotate(rect(8.25, 9.25, 1.3, .8), 30),
    affinity.rotate(rect(14.0 + 1.45, 17.35, 1.3, .9), -8),  # auberges
    affinity.rotate(rect(12.1, 17.5, 1.5, .9), 12),
    affinity.rotate(rect(15.4, 19.65, 1.6, .95), -10),
]
pris = libres + [s.buffer(.12) for s in speciaux]
for r, prof in ((4.35, .62), (5.35, .66), (6.95, .68), (7.95, .66)):
    a = c.r.uniform(0, 6)
    while a < 360:
        larg = c.r.uniform(.6, 1.25)
        da = math.degrees(larg / r)
        g = secteur(a, a + da, r - prof / 2, r + prof / 2).minimum_rotated_rectangle
        g = affinity.scale(g, .96, .96)
        if not any(g.intersects(p) for p in pris) and g.distance(Point(CX, CY)) > 3.8:
            c.batiment(g, c.r.choice(['#dcc79c', '#e2d0a8', '#d6bd8c', '#dcc79c']))
        a += da + math.degrees(.1 / r)
for i, s in enumerate(speciaux):
    c.batiment(s, '#c9a06a' if i == 0 else '#e8c9a0' if i in (1, 2, 3) else '#d8b083')
# cheminée et cuve de l'atelier
c.forme(rect(20.15, 11.25, .32, .32), ENCRE, 1)
for x, y in ((19.0, 14.6), (19.6, 15.2), (10.6, 14.9), (9.6, 7.9), (17.6, 8.6), (12.3, 8.9), (18.8, 9.4), (10.7, 16.4), (18.2, 17.0), (20.0, 9.9)):
    if not any(m.distance(Point(x, y)) < .4 for m in c.masque[2:]):
        c.arbre(x, y, .28)
# place à la colonne, près de la porte
c.colonne(7.55, 12.2, .2); c.forme(cercle(7.55, 12.2, .34), 'none', 1.3)
# vieil arsenal, au nord, contre le rempart
c.batiment(rect(13.2, 5.0, 1.0, 1.6)); c.batiment(rect(15.35, 5.0, 1.0, 1.6)); c.batiment(rect(13.2, 4.55, 3.15, .55))
site(14.78, 5.95, 'B')

# ---------- palais ----------
c.forme(cercle(CX, CY, 2.75).difference(cercle(CX, CY, 2.42)), BLANC, 2.2)
for a in range(20, 360, 40):
    c.arbre(*pol(a, 1.95), .26)
c.forme(cercle(CX + .12, CY + .16, 1.3), ENCRE, 0, opacite=.25)
c.forme(cercle(CX, CY, 1.25), BLANC, 2.6)
for a in range(0, 360, 30):
    c.trait([pol(a, .75), pol(a, 1.2)], 1.1, amp=0)
c.forme(cercle(CX, CY, .72), OR, 2)
c.forme(cercle(CX, CY, .3), BLANC, 1.4)
c.numero(CX + 1.72, CY - 2.2, 3)

# ---------- remparts, porte, pont ----------
c.forme(cercle(CX, CY, RM + .2).difference(cercle(CX, CY, RM - .2)), BLANC, 2.4)
for a in range(0, 360, 5):
    c.trait([pol(a, RM - .02), pol(a, RM + .2)], 1, amp=0)
for a in range(15, 360, 30):
    if a != 135:
        tour(*pol(a, RM))
c.forme(rect(CX - RM - .3, CY - .42, .6, .84), '#eadbb4', 0)
tour(CX - RM, CY - .75, .48); tour(CX - RM, CY + .75, .48)
c.forme(rect(1.5, CY - .45, 4.1, .9), '#eadbb4', 2.4)
for i in range(5):
    x = 2.1 + i * .75
    for s in (-1, 1):
        c.forme(Polygon([(x - .16, CY + s * .45), (x, CY + s * .75), (x + .16, CY + s * .45)]), '#cdbb92', 1.6)
for y in (-.3, .3):
    c.trait([(1.5, CY + y), (5.6, CY + y)], 1, amp=.01)
c.numero(3.6, CY - 1.4, 1)
c.numero(8.2, 11.75, 2)
c.numero(9.05, 10.65, 5); c.numero(20.6, 13.45 + .85, 4); c.numero(14.05, 19.55, 6)

# ---------- Front de mer ----------
porte7 = pol(134, RM)
c.forme(cercle(*porte7, .42), '#eadbb4', 2.2)
for k in range(5):
    r = RM + .45 + .17 * k
    c.trait([pol(131.6, r), pol(136.4, r)], 1.5, amp=0)
for a in (118.5, 123.5, 141, 146.5, 152):
    for r in ((10.25, 11.0) if a not in (118.5, 152) else (10.6,)):
        g = affinity.scale(secteur(a, a + 4.2, r - .3, r + .3).minimum_rotated_rectangle, .95, .95)
        c.batiment(g, '#e8c9a0' if (a, r) == (123.5, 11.0) else '#d6bd8c')
for a in (119, 125.5, 132, 138.5, 145, 151.5):
    p, q = pol(a, 12.0), pol(a, 13.0)
    c.forme(LineString([p, q]).buffer(.13, cap_style='flat'), '#cdb486', 1.6)
for a, r in ((122, 12.7), (128.6, 12.75), (135.3, 12.8), (142, 12.65), (148.5, 12.75)):
    barque(*pol(a, r), a + 8, .85)
c.numero(*pol(129.6, 11.35), 7)
for x, y, a in ((4.2, 19.7, 20), (6.4, 3.4, -15), (23.2, 23.6, 10), (3.9, 8.6, 70), (24.4, 2.5, -30), (4.0, 16.2, 0)):
    barque(x, y, a)
c.texte(5.2, 5.4, 'Lac Rumare', 19, italique=True, angle=-48)
c.texte(5.1, 24.6, 'Front de mer', 17, italique=True); c.trait([(6.5, 24.2), (7.0, 23.1)], 1.6)
for x, y in ((.6, 1.1), (1.1, 2.3), (.6, 3.6), (.5, 5.6), (.7, 8.2), (.6, 10.2), (.6, 16), (1.1, 18.0), (.6, 19.6), (.55, 22), (.6, 24.2)):
    c.arbre(x, y, .42)
# filature
c.trait([(6.7, 13.25), (8.55, 13.25)] + [pol(a, 6.15) for a in range(174, 134, -6)] + [pol(134, 6.3), pol(134, 9.9), pol(131, 10.6)], 2.8, ROUGE, '8 7', mj=True)
c.ennemi(7.35, 13.25, 'E')

# ---------- encart : le palais ----------
X, Y = 30.85, 6.9
encart(26.2, .45, 9.3, 12.5, 'Le palais, vu de près', 'p')
c.forme(cercle(X, Y, 4.25).difference(cercle(X, Y, 3.95)), BLANC, 2.4)
for a in range(22, 360, 45):
    tour(*pol(a, 4.1, X, Y), .34)
for a in (300, 322, 342, 45, 143, 215):
    c.arbre(*pol(a, 3.3 if a not in (140, 215) else 3.35, X, Y), .36)
c.forme(rect(X - 4.45, Y - .4, .8, .8), SOL, 0); c.trait([(X - 4.3, Y - .4), (X - 3.9, Y - .4)], 2.4); c.trait([(X - 4.3, Y + .4), (X - 3.9, Y + .4)], 2.4)
c.forme(rect(X - .5, Y + 3.8, 1, .6), SOL, 0); c.trait([(X - .5, Y + 3.9), (X - .5, Y + 4.3)], 2.4); c.trait([(X + .5, Y + 3.9), (X + .5, Y + 4.3)], 2.4)
# aile ouest : 3a et bureau du greffier
c.forme(rect(X - 3.35, Y - 1.35, 2.1, 1.5), SOL, 4.5)
c.forme(rect(X - 3.35, Y + .15, 2.1, 1.3), SOL, 4.5)
c.table(X - 2.35, Y - .75, .75, .4); c.forme(rect(X - 2.2, Y - 1.12, .24, .24), '#d9c59a', 1.3); c.forme(rect(X - 2.2, Y - .22, .24, .24), '#d9c59a', 1.3)
c.table(X - 2.9, Y + .9, .85, .4); c.etagere(X - 1.65, Y + .3, .3, 1)
c.forme(rect(X - 3.45, Y - .5, .2, .55), SOL, 1.8); c.forme(rect(X - 2.7, Y + .05, .55, .2), SOL, 1.8)
c.numero(X - 2.83, Y - .8, '3a')
c.ennemi(X - 2.95, Y + .52, 'T')
# tour et salle ronde dessous
c.forme(cercle(X + .15, Y + .2, 1.55), ENCRE, 0, opacite=.22)
c.forme(cercle(X, Y, 1.5), BLANC, 4.5)
c.trait([pol(a, 1.05, X, Y) for a in range(0, 361, 10)], 1.8, tirets='7 6', amp=0)
c.table(X - .3, Y - .62, .6, .35)
c.forme(rect(X - 1.62, Y - .3, .7, .6), SOL, 1.6)
for k in range(5):
    c.trait([(X - 1.55 + .14 * k, Y - .28 + .03 * k), (X - 1.55 + .14 * k, Y + .28 - .03 * k)], 1.4, amp=0)
c.numero(X + .2, Y + .28, '3b')
# aile nord : 3c
c.forme(rect(X - 1.7, Y - 3.35, 3.0, 1.35), SOL, 4.5)
c.table(X - .1, Y - 2.95, .9, .5); c.etagere(X - 1.55, Y - 3.25, .9, .3); c.forme(cercle(X + .35, Y - 2.7, .1), OR, 1)
c.numero(X - 1.1, Y - 2.5, '3c')
c.forme(rect(X - .3, Y - 2.1, .6, .2), SOL, 1.8)
# cour des écuries
c.forme(rect(X - 2.1, Y + 2.05, 4.2, .95), '#dcc79c', 3)
for k in range(1, 6):
    c.trait([(X - 2.1 + .7 * k, Y + 2.05), (X - 2.1 + .7 * k, Y + 2.7)], 1.8, amp=0)
c.numero(X, Y + 3.42, '3d')
c.texte(X - 2.85, Y + 4.35 + .1, 'Écuries', 13, italique=True); c.trait([(X - 2.4, Y + 4.1), (X - 1.6, Y + 3.1)], 1.2)
c.texte(X + 2.75, Y + .1, 'Tour\nd’Or Blanc', 14, italique=True)
c.texte(X + .1, Y + 5.3, '3b est au sous-sol, 3c au premier étage', 14, italique=True)
fin()

# ---------- encart : la province ----------
encart(26.2, 13.7, 9.3, 11.85, 'La province de Cyrodiil', 'q')
mer = poly((26, 21.4), (27.0, 21.9), (27.2, 22.9), (28.4, 23.5), (28.8, 24.6), (28.4, 26), (26, 26))
c.forme(mer, EAU, 2)
c.trait([(26.2, 21.9), (26.7, 22.2), (26.9, 23.2), (28.0, 23.8), (28.4, 24.7), (28.1, 26)], 1, amp=.02)
lac = Polygon([pol(a, 1.65 + .16 * math.sin(a / 14), 30.9, 19.6) for a in range(0, 360, 8)])
c.forme(lac, EAU, 2)
c.forme(lac.buffer(-.16), 'none', 1, opacite=0)
c.forme(poly((31.0, 21.1), (31.3, 22.2), (31.1, 23.3), (31.5, 26), (31.9, 26), (31.5, 23.3), (31.7, 22.2), (31.4, 21.05)), EAU, 1.6)
c.forme(cercle(30.9, 19.6, .62), SOL, 2); c.forme(cercle(30.9, 19.6, .42), BLANC, 1.8); c.forme(cercle(30.9, 19.6, .13), OR, 1.4)


def mont(x, y, k):
    c.forme(poly((x - .55 * k, y), (x - .1 * k, y - .95 * k), (x + .1 * k, y - .75 * k), (x + .55 * k, y)), SOL, 1.8)
    for i in range(3):
        c.trait([(x + (.02 + .12 * i) * k, y - (.8 - .2 * i) * k), (x + (.12 + .1 * i) * k, y - .12 * k)], 1.1, amp=.01)


for x, y, k in ((27.2, 15.8, .8), (28.3, 15.6, 1), (29.5, 15.75, 1.1), (30.8, 15.6, 1), (32.0, 15.8, 1.15), (33.2, 15.65, .95), (34.4, 15.9, 1.1), (28.9, 16.35, .8), (32.7, 16.4, .8), (34.9, 17.0, .8)):
    mont(x, y + .3, k)
for p in ([(27.6, 22.7), (28.5, 21.6), (29.0, 20.6), (29.2, 19.7), (30.35, 19.6)], [(29.1, 19.9), (28.9, 18.6), (29.9, 17.7), (31.4, 17.5), (32.9, 18.0), (34.0, 18.5)], [(30.3, 17.6), (30.3, 16.9)]):
    c.trait(p, 1.8, '#6d5a3f', '6 5')
for x, y, n, dx, dy in ((27.6, 22.65, 'Anvil', .75, .3), (28.95, 20.75, 'Skingrad', -1.15, -.35), (34.1, 18.5, 'Cheydinhal', -.1, -.55)):
    c.forme(rect(x - .16, y - .14, .32, .28), '#c9a06a', 1.8)
    c.texte(x + dx, y + dy, n, 14)
c.texte(27.7, 17.1, 'Monts Jerall', 14, italique=True)
c.texte(33.6, 20.5, 'Lac Rumare', 14, italique=True); c.trait([(32.6, 20.4), (32.2, 20.2)], 1.2)
for x, y in ((29.6, 23.0), (30.2, 23.6), (29.9, 24.3), (32.8, 22.0), (33.4, 22.6), (34.2, 21.9), (33.0, 23.4), (34.0, 23.7), (34.8, 22.9), (32.7, 24.5), (33.7, 24.8), (30.3, 22.6), (34.8, 24.6)):
    c.arbre(x, y, .28)
site(30.3, 16.95, 'A'); site(30.9, 18.75, 'B')
c.forme(cercle(29.95, 18.9, .17), SOL, 1.6, mj=True); site(28.55, 18.0, 'C'); c.trait([(28.85, 18.2), (29.8, 18.8)], 1.4, ROUGE, mj=True)
c.falaise([(31.55, 21.3), (32.2, 20.95), (32.55, 20.75)], -1, .3, mj=True); site(32.35, 21.4, 'D')
site(34.2, 19.2, 'E')
fin()

LEGENDE = [
    (1, 'Le pont', 'Longue chaussée de pierre au-dessus du lac, à l’ouest. C’est la seule entrée par la terre.', False),
    (2, 'La porte de la ville', 'Caeso, l’assistant de la légate Serena, y attend le groupe au pied d’une colonne, avec la convocation. L’espionne aux gants fins suit les personnages à partir d’ici (Perception DD 13).', False),
    (3, 'Le palais et la Tour d’Or Blanc', 'Au centre de l’île. L’encart de droite montre l’intérieur.', False),
    ('3a', 'L’antichambre de Caeso', 'Rez-de-chaussée, côté ouest. C’est ici que Caeso interroge les personnages un par un. Le bureau du greffier Tullus Adrio est la pièce voisine, au sud.', False),
    ('3b', 'La salle des Sceaux', 'Ronde, sans fenêtre, au sous-sol, sous la tour. On y descend par l’escalier voisin de l’antichambre. Serena et Daro y reçoivent le groupe.', False),
    ('3c', 'Le cabinet du conseiller Daro', 'Au premier étage, côté nord.', False),
    ('3d', 'La cour des écuries', 'Au sud du palais. La légate Serena y reçoit dehors, pendant qu’on selle les chevaux.', False),
    (4, 'L’atelier du Synode', 'Quartier est, grand bâtiment à cheminée. La magistère Calara y fait l’essai du fragment, dans sa cuve de verre.', False),
    (5, 'Les délégations étrangères', 'Quartier ouest, un peu au nord de la rue principale. Vedran Relas, l’envoyé de Morrowind, y loge.', False),
    (6, 'Les auberges', 'Quartier sud. Le groupe y passe sa dernière nuit, et trouve sur l’oreiller une lettre de Vaelor, l’agent du Thalmor.', False),
    (7, 'Le Front de mer', 'Hors des remparts, au sud-ouest, derrière une petite porte et un escalier. Silene, l’espionne du Collège des Murmures, attend dans une gargote face aux quais. Les caves à louer, où l’on peut cacher ses trouvailles, sont juste derrière.', False),
]
SIGNES = ('Pointillé rouge et E : l’espionne qui suit le groupe jusqu’à sa cachette. T : Tullus Adrio, le greffier qui vend la liste des visiteurs. '
          'Lettres dans un carré, les bâtiments proposés pour le chantier : A, le fort de Serena, au pied des monts Jerall. B, le vieil arsenal de Daro, en ville, contre le rempart nord. '
          'C, la tour de Calara, sur une île du lac. D, l’ancienne prison de Silene, dans la falaise au-dessus du lac. E, le comptoir de Vedran, près de Cheydinhal. '
          'La mine à demi inondée, si le groupe refuse tout le monde, se place où vous voulez.')
