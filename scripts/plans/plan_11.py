from carte import *

ID = 'act-iii--dawn-of-cyrodiil'
W, H = 36, 27
c = Carte('Les trois voyages', W, H, echelle='1 case = 2 pas (1,5 m) dans les deux intérieurs, 10 pas dans le marais', graine=41)
BOIS, CUIVRE, BLANC = '#d9c59a', '#b5652b', '#fbf6e8'
DX = 5.2  # axe du dépôt


# ================= 1. Vilverin =================
c.texte(DX, -.5, 'Le dépôt de Vilverin', 19, italique=True)
# lac et rivage
c.eau(poly((-.2, 25.95), (2, 26.1), (4.6, 25.9), (7.4, 26.15), (9.3, 25.7), (11.6, 25.9), (11.4, 27.1), (8, 27.3), (4, 27.15), (0, 27.3)))
# annexe
c.salle(rect(DX - 2.1, 1.0, 4.2, 7.4))
for y in (2.9, 4.75, 6.6):
    for s in (-1, 1):
        x0 = DX - 2.95 if s < 0 else DX + 2.05
        c.salle(rect(x0, y - .55, .9, 1.1))
        g = rect(x0 + .2, y - .42, .45, .84)
        c.forme(g, '#d8c8a2', 1.4)
        cx = x0 + .43
        c.forme(cercle(cx, y - .24, .13), SOL, 1.3, mj=True); c.trait([(cx, y - .1), (cx, y + .32)], 3, mj=True, amp=0)
        c.trait([(cx - .14, y + .02), (cx + .14, y + .02)], 1.6, mj=True, amp=0)
crist = [(DX + s * 1.78, y) for y in (2.0, 3.83, 5.68, 7.5) for s in (-1, 1)]
for x, y in crist:
    c.trait([(x, y), (DX + (x - DX) * .55, y - .35), (DX + (x - DX) * .3, 2.35)], 1.8, CUIVRE, mj=True, amp=.02)
for x, y in crist:
    c.forme(cercle(x, y, .36), '#dfeaea', 0, opacite=.8); c.cristal(x, y, .3)
c.forme(cercle(DX, 1.95, .8).intersection(rect(0, 1.0, 12, 4)), '#eadfc0', 2); c.forme(cercle(DX, 1.95, .55), BLANC, 1.8)
c.forme(rect(DX - .3, 1.75, .6, .4), '#d9b878', 2); c.trait([(DX - .3, 1.93), (DX + .3, 1.93)], 1.2, amp=0)
for y in (4.2, 6.0, 7.6):
    c.trait([(DX - .9, y), (DX + .9, y)], 1, '#a9966b', amp=.02)
c.numero(DX, 3.3, 8); c.numero(DX, 6.8, 7)
# arche
c.porte(DX, 8.6, 'h', 1.7, 'ouverte'); c.colonne(DX - 1.05, 8.62, .22); c.colonne(DX + 1.05, 8.62, .22)
# réserve
c.salle(rect(DX - 2.3, 8.85, 4.6, 9.6))
for i in range(4):
    y = 9.1 + i * 2.1
    c.etagere(DX - 2.2, y, .55, 1.8)
    if i < 3:
        c.etagere(DX + 1.65, y, .55, 1.8)
for x, y in ((-1.45, 9.5), (-1.45, 11.7), (-1.5, 13.0), (-1.45, 15.9), (.95, 9.2), (1.0, 11.4), (.95, 12.05), (1.0, 14.3), (-2.15, 17.6), (-1.5, 17.75)):
    c.caisse(DX + x, y, .5)
c.numero(DX, 12.3, 5)
c.puits(DX + 1.65, 17.65, .5)
# galerie inondée
gal = LineString([(DX + 1.65, 17.65), (9.3, 17.65), (10.2, 18.6), (10.2, 25.95)]).buffer(.33, join_style='round', cap_style='flat')
c.forme(gal, EAU, 2.2, mj=True); c.puits(DX + 1.65, 17.65, .5)
c.trait([(9.0, 17.65), (9.6, 18.0), (10.2, 19.2), (10.2, 22.0)], 1.2, tirets='3 6', mj=True)
c.forme(rect(9.7, 22.35, 1, .5), PAPIER, 0, mj=True)
c.trait([(9.7, 22.45), (10.05, 22.25), (10.35, 22.6), (10.7, 22.35)], 2, mj=True, amp=0); c.trait([(9.7, 22.9), (10.05, 22.7), (10.35, 23.05), (10.7, 22.8)], 2, mj=True, amp=0)
c.numero(9.1, 18.75, 6, mj=True)
c.texte(8.85, 24.4, 'galerie\ninondée', 14, ROUGE, italique=True, mj=True)
# grille et poste de garde
c.porte(DX, 18.7, 'h', 1.2, 'grille'); c.numero(DX, 17.8, 4)
c.salle(rect(DX - 1.9, 18.95, 3.8, 3.5))
for i in range(3):
    c.forme(rect(DX - 1.82, 19.1 + i * 1.12, 1.25, .62), SOL, 1.6); c.forme(rect(DX - 1.76, 19.16 + i * 1.12, .28, .5), '#e3d3ab', 1.1)
c.table(DX + .1, 20.35, 1.1, .7); c.forme(rect(DX + .35, 20.5, .42, .32), BLANC, 1.4); c.trait([(DX + .56, 20.5), (DX + .56, 20.82)], 1, amp=0)
c.forme(rect(DX + .5, 20.0, .28, .24), SOL, 1.3); c.forme(rect(DX + .5, 21.16, .28, .24), SOL, 1.3)
c.numero(DX + 1.42, 21.9, 3); c.ennemi(DX + 1.4, 19.5, 'H')
# escalier et rivage
c.porte(DX, 22.7, 'h', 1.0, 'ouverte')
c.salle(rect(DX - .55, 22.9, 1.1, 2.3))
for k in range(8):
    w = .48 - .02 * (8 - k)
    c.trait([(DX - w, 23.05 + .28 * k), (DX + w, 23.05 + .28 * k)], 1.6, amp=.01)
for x, y in ((3.9, 25.45), (6.5, 25.45), (1.9, 25.4), (8.3, 25.35)):
    c.forme(cercle(x, y, .3), BLANC, 2.2); c.forme(cercle(x, y, .16), 'none', 1.1)
c.forme(affinity.rotate(rect(.35, 25.2, 1.1, .36), -14), BLANC, 1.8)
for x in (.1, 2.7, 3.2, 9.0, 10.8, 11.1):
    for k in range(3):
        c.trait([(x + .1 * k, 25.75), (x + .1 * k + .05 * (k - 1), 25.4)], 1.3, '#5f7043', amp=.01)
c.forme(rect(DX - .46, 24.95, .92, .55), SOL, 0); c.numero(7.4, 25.4, 1); c.numero(DX - 1.1, 24.0, 2)
c.texte(3.0, 26.75, 'lac Rumare', 16, italique=True)

# ================= 2. la bibliothèque =================
c.texte(24.6, -.3, 'La bibliothèque sous la ville', 19, italique=True)
c.salle(rect(13.2, 5.95, 1.7, 1.7)); c.escalier(13.25, 6.05, 1.6, 1.5)
c.salle(rect(14.8, 3.9, 4.3, 5.8)); c.salle(rect(19.0, 1.2, 16.2, 11.2))
c._add(f'<defs><linearGradient id="nh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{ENCRE}" stop-opacity=".72"/><stop offset="1" stop-color="{ENCRE}" stop-opacity="0"/></linearGradient>'
       f'<linearGradient id="nb" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="{ENCRE}" stop-opacity=".72"/><stop offset="1" stop-color="{ENCRE}" stop-opacity="0"/></linearGradient></defs>')
for y in (1.75, 3.15, 4.55, 8.45, 9.85, 11.25):
    for x in (20.0, 24.5, 29.0):
        c.etagere(x, y, 3.8, .6)
c._add(f'<rect x="{19 * C}" y="{1.2 * C}" width="{16.2 * C}" height="{3.6 * C}" fill="url(#nh)"/><rect x="{19 * C}" y="{8.8 * C}" width="{16.2 * C}" height="{3.6 * C}" fill="url(#nb)"/>')
for x in (19.55, 24.15, 28.65, 33.4):
    for y in (6.0, 7.6):
        c.colonne(x, y, .17)
c.forme(rect(17.7, 5.0, .55, 3.6), BOIS, 2.2); c.forme(rect(17.78, 6.3, .4, .55), BLANC, 1.4)
c.table(15.4, 4.3, 1.3, .6); c.table(15.4, 8.6, 1.3, .6); c.forme(rect(15.85, 5.0, .3, .25), SOL, 1.3); c.forme(rect(15.85, 8.25, .3, .25), SOL, 1.3)
c.numero(16.3, 6.8, 9)
c.ennemi(18.62, 6.75, 'G')
c.forme(rect(34.35, 6.2, .75, 1.2), '#c9a06a', 2.6); c.trait([(34.35, 6.8), (35.1, 6.8)], 1.3, amp=0); c._add(f'<circle cx="{34.5 * C}" cy="{6.65 * C}" r="3" fill="{ENCRE}"/>')
c.numero(33.75, 6.8, 10)
c.texte(26.5, 6.8, 'allée centrale', 16, italique=True)
for x, y in ((23.95, 4.0), (28.6, 4.0), (23.95, 9.6), (28.6, 9.6)):
    c.ennemi(x, y, 'M')

c.forme(rect(9.1, 10.3, 4.2, 3.2), SOL, 2.2); c.forme(rect(9.22, 10.42, 3.96, 2.96), 'none', 1)
c.texte(11.2, 11.1, 'Cases d’horloge', 15, gras=True)
c.texte(11.2, 11.8, 'Vilverin : 1 case\nLa bibliothèque : 1 case\nLe Marais noir : 3 cases', 14)

# ================= 3. le marais =================
X0, Y0, LW, LH = 12.7, 14.75, 23.0, 12.1
c.texte(24.2, 14.15, 'Le Marais noir', 19, italique=True)
c.forme(rect(X0 + .12, Y0 + .14, LW, LH), ENCRE, 0, opacite=.25)
c.forme(rect(X0, Y0, LW, LH), '#dcdcb4', 3)
c._add(f'<clipPath id="m"><path d="{c._path(rect(X0, Y0, LW, LH))}"/></clipPath><g clip-path="url(#m)">')


def flaque(x, y, rx, ry, n=14, fond='#aac3b6'):
    pts = [(x + rx * c.r.uniform(.84, 1.08) * math.cos(2 * math.pi * i / n), y + ry * c.r.uniform(.84, 1.08) * math.sin(2 * math.pi * i / n)) for i in range(n)]
    g = Polygon(pts).buffer(.35).buffer(-.35)
    c.forme(g, fond, 1.8)
    c.forme(g.buffer(-.18), 'none', 1, opacite=0)
    return g


etang = flaque(26.2, 17.35, 5.9, 2.15, 26)
flaque(14.7, 25.6, 1.4, .6); flaque(33.6, 21.6, 1.5, .9); flaque(15.2, 16.1, 1.3, .6); flaque(33.8, 25.9, 1.4, .55); flaque(19.9, 26.1, .8, .35)
tourbe = Polygon([(26 + 6.1 * c.r.uniform(.93, 1.05) * math.cos(a / 10 * math.pi), 23.5 + 2.75 * c.r.uniform(.93, 1.05) * math.sin(a / 10 * math.pi)) for a in range(20)]).buffer(.4).buffer(-.4)
c.forme(tourbe, '#b9a876', 1.8, '#6d5a3f')
for _ in range(120):
    x, y = c.r.uniform(19.5, 32.5), c.r.uniform(20.6, 26.4)
    if tourbe.buffer(-.3).contains(Point(x, y)):
        c.trait([(x, y), (x + .3, y)], 1.1, '#6d5a3f', amp=.02)


def passerelle(pts, l=.3):
    ln = LineString(pts)
    c.forme(ln.buffer(l / 2, cap_style='flat'), '#cdb486', 1.6)
    n = int(ln.length / .24)
    for i in range(1, n):
        a, b = ln.interpolate(i / n, normalized=True), ln.interpolate(min(1, i / n + .01), normalized=True)
        t = math.atan2(b.y - a.y, b.x - a.x) + math.pi / 2
        c.trait([(a.x - l / 2 * math.cos(t), a.y - l / 2 * math.sin(t)), (a.x + l / 2 * math.cos(t), a.y + l / 2 * math.sin(t))], .9, amp=0)


huttes = [(21.7, 16.7), (22.4, 17.9), (23.0, 15.9), (23.9, 17.0), (23.8, 18.3), (24.6, 15.95), (25.4, 16.75), (24.9, 17.9), (26.2, 15.9), (26.9, 16.7), (26.6, 18.4),
          (27.8, 15.95), (28.3, 17.0), (27.9, 18.3), (29.3, 16.0), (29.7, 17.3), (29.3, 18.4), (30.8, 16.4), (30.9, 17.7), (31.6, 17.0)]
passerelle([(21.7, 16.7), (22.4, 17.3), (23.9, 17.0), (25.4, 17.15), (26.9, 17.2), (28.3, 17.4), (29.7, 17.3), (31.6, 17.0)])
passerelle([(23.0, 15.9), (23.3, 17.1)]); passerelle([(24.6, 15.95), (24.7, 17.1)]); passerelle([(26.2, 15.9), (26.3, 17.2)]); passerelle([(27.8, 15.95), (27.7, 17.3)]); passerelle([(29.3, 16.0), (29.1, 17.4)])
passerelle([(22.4, 17.9), (22.6, 17.3)]); passerelle([(23.8, 18.3), (23.9, 17.0)]); passerelle([(27.9, 18.3), (27.9, 17.4)]); passerelle([(29.3, 18.4), (29.3, 17.4)]); passerelle([(30.9, 17.7), (30.8, 16.4)])
passerelle([(25.9, 17.2), (25.9, 20.0), (26.1, 22.0), (26.0, 23.9)], .5)
for x, y in huttes:
    r = c.r.uniform(.4, .5)
    c.forme(cercle(x + .07, y + .09, r), ENCRE, 0, opacite=.25); c.forme(cercle(x, y, r), '#d8bf83', 1.9)
    for k in range(9):
        a = 2 * math.pi * k / 9
        c.trait([(x + .1 * math.cos(a), y + .1 * math.sin(a)), (x + r * .92 * math.cos(a), y + r * .92 * math.sin(a))], 1, '#6d5a3f', amp=0)
for x, y, a in ((23.1, 19.0, 12), (24.7, 19.15, -8), (27.0, 19.1, 6), (28.5, 19.05, -14)):
    c.forme(affinity.rotate(affinity.scale(cercle(x, y, .5), 1.05, .26), a), '#c9a06a', 1.6); c.trait([(x - .3, y), (x + .3, y)], 1, amp=0)
# abri
c.forme(cercle(26.0, 24.6, 1.35), '#a8965f', 1.6, '#6d5a3f')
c.colline(26.0, 24.6, 1.6, 1.35)
c.forme(rect(25.15, 23.95, 1.7, 1.45), '#cdbb92', 3); c.forme(rect(25.38, 24.25, 1.24, .92), SOL, 1.8); c.forme(rect(25.72, 23.88, .56, .4), ENCRE, 1)
for x in (25.45, 25.8, 26.15):
    c.trait([(x, 24.9), (x + .25, 24.9)], 4, '#8fb6bd', amp=0)
c.numero(27.95, 24.6, 12); c.numero(20.75, 17.6, 11); c.numero(27.0, 20.5, 13)
# roseaux
for _ in range(210):
    x, y = c.r.uniform(13.0, 19.6), c.r.uniform(17.5, 24.9)
    if Point(x, y).distance(Point(15.9, 21.15)) < .75 or abs(y - 21.2) < .33 and x < 15.5 or Point(x, y).distance(Point(17.6, 22.9)) < .5:
        continue
    c.trait([(x, y), (x + c.r.uniform(-.06, .06), y - .55)], 1.3, '#5f7043', amp=.01)
    if c.r.random() < .4:
        c.trait([(x, y - .5), (x, y - .72)], 3.4, '#7a5a33', amp=0)
c.fleche(13.1, 21.2, 14.9, 21.2); c.numero(15.9, 21.15, 14)
c.trait([(18.9, 18.0), (18.6, 19.6), (18.95, 21.2), (18.6, 22.9), (18.9, 24.6)], 2.4, ROUGE, '3 6', mj=True)
c.texte(17.6, 24.95, 'fil enchanté', 14, ROUGE, italique=True, mj=True)
for x, y in ((25.95, 19.7), (26.05, 21.6), (26.05, 23.2)):
    c.ennemi(x, y, 'T')
c.ennemi(26.05, 22.4, 'L')
for x, y in ((13.6, 15.6), (17.4, 15.9), (18.3, 16.4), (33.2, 15.7), (34.4, 16.3), (34.9, 18.4), (34.2, 19.5), (33.5, 23.9), (34.8, 24.2), (17.0, 26.0), (18.3, 26.2), (32.9, 18.9), (35.0, 22.8), (16.4, 16.7)):
    c.arbre(x, y, .42)
c._add('</g>')

LEGENDE = [
    (1, 'Le rivage du lac Rumare', 'De vieilles colonnes blanches cassées. L’escalier s’ouvre entre deux d’entre elles.', False),
    (2, 'L’escalier', 'Une trentaine de marches, qui descendent vers le nord jusqu’au poste de garde.', False),
    (3, 'Le poste de garde', 'La table et le registre au centre, les trois lits contre le mur ouest. Hestor (H) y reçoit le groupe avec ses deux lettres.', False),
    (4, 'La grille', 'Fermée à clé. Hestor porte la clé à la ceinture.', False),
    (5, 'La réserve', 'Longue salle, avec des rayonnages et des caisses numérotées des deux côtés. Un puits s’ouvre dans l’angle sud-est.', False),
    (6, 'La galerie inondée', 'Elle part du lac, à une centaine de pas de l’escalier, et ressort par le puits, derrière la grille. Aucun test, mais Hestor trouvera les traces mouillées.', True),
    (7, 'L’annexe', 'Des cristaux lumineux aux murs et, entre eux, des niches où dorment les morts gardiens, un par personnage. Ils ne franchissent pas l’arche.', False),
    (8, 'Le socle', 'La caisse 41, c’est-à-dire le coffret qui contient la bride. Des fils de cuivre le relient aux cristaux. Si on l’arrache, la lumière s’éteint et les morts se lèvent entre le groupe et l’arche.', False),
    (9, 'Le comptoir', 'Au bas de l’escalier de la bibliothèque. Le greffier fantôme (G) y inscrit les visiteurs.', False),
    (10, 'Le meuble fermé à clé', 'Au bout de l’allée centrale. Il contient la carte du ciel.', False),
    (11, 'Le village sur pilotis', 'Une vingtaine de maisons de jonc, reliées par des passerelles. Les pirogues sont amarrées dessous.', False),
    (12, 'L’abri de pierre', 'À demi enterré dans la tourbe, où l’on s’enfonce jusqu’à la taille. Les six plaques de verre de garde y sont cachées.', False),
    (13, 'La passerelle', 'Une centaine de pas de planches entre le village et l’abri. Larethil (L) et ses soldats (T) s’y tiennent.', False),
    (14, 'Les roseaux', 'Le groupe arrive par ici, depuis l’ouest. Un fil enchanté y sert d’alarme (Furtivité DD 14).', False),
]
SIGNES = ('L’encadré rappelle combien de cases d’horloge coûte chaque voyage. H : Hestor, le gardien du dépôt. G : le greffier fantôme, qui n’est pas dangereux. M : les morts gardiens de la bibliothèque, qui sortent des allées seulement si l’on casse la serrure. '
          'L : la justicière Larethil, l’officière du Thalmor. T : soldats du Thalmor, trois, ou cinq s’ils sont prévenus. Traits couleur de cuivre : les fils entre le coffret et les cristaux. '
          'La galerie inondée est dessinée plus courte qu’en réalité. Pour le chantier et le vaisseau, prenez les plans des scénarios 10 et 12.')
