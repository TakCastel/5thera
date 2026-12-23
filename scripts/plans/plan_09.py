from carte import *

ID = 'act-iii--storm-over-cyrodiil'
PIERRE, BOIS, SABLE, BLANC = '#e4d7b6', '#d9c59a', '#f1e3b8', '#fbf6e8'
TEINTES = ['#dcc79c', '#e2d0a8', '#d6bd8c', '#d8b083']


def num(c, x, y, n, k=1.0, mj=False):
    """Pastille numérotée, agrandie k fois pour les vues larges."""
    c._add(f'<circle cx="{x * C:.1f}" cy="{y * C:.1f}" r="{15 * k:.1f}" fill="{SOL}" stroke="{ENCRE}" stroke-width="{2.4 * k:.1f}"/><text x="{x * C:.1f}" y="{y * C + 6.5 * k:.1f}" font-family="{SERIF}" font-size="{19 * k:.0f}" font-weight="bold" fill="{ENCRE}" text-anchor="middle">{escape(str(n))}</text>', mj)


def pion(c, x, y, t, k=1.0, mj=True):
    c._add(f'<circle cx="{x * C:.1f}" cy="{y * C:.1f}" r="{12 * k:.1f}" fill="{ROUGE}"/><text x="{x * C:.1f}" y="{y * C + 5.5 * k:.1f}" font-family="{SERIF}" font-size="{16 * k:.0f}" font-weight="bold" fill="{SOL}" text-anchor="middle">{escape(t)}</text>', mj)


def bateau(c, x, y, a=0, k=1.0, voile=False, mj=False):
    """Barque ou navire (voile=True) vu de dessus, l'avant à gauche si a=0."""
    def place(g):
        return affinity.translate(affinity.rotate(affinity.scale(g, k, k, origin=(0, 0)), a, origin=(0, 0)), x, y)
    coque = Polygon([(-1, 0), (-.72, -.22), (-.2, -.34), (.45, -.32), (.85, -.2), (.85, .2), (.45, .32), (-.2, .34), (-.72, .22)])
    c.forme(place(coque), BOIS, 2, mj=mj)
    c.forme(place(affinity.scale(coque, .78, .7, origin=(0, 0))), SOL, 1, mj=mj)
    if voile:
        for vx, vl in ((-.3, .62), (.3, .72)):
            v = Polygon([(vx, -vl), (vx - .2, -vl * .5), (vx - .26, 0), (vx - .2, vl * .5), (vx, vl)])
            c.forme(place(v), BLANC, 1.8, mj=mj)


def baliste(c, x, y, a, k=1.0):
    def place(g):
        return affinity.translate(affinity.rotate(affinity.scale(g, k, k, origin=(0, 0)), a, origin=(0, 0)), x, y)
    c.forme(cercle(x, y, .56 * k), SOL, 2, ROUGE, mj=True)
    for l, q in (([(-.4, 0), (.5, 0)], 3), ([(.3, -.14), (.5, 0), (.3, .14)], 2.4), ([(-.08, -.42), (.14, -.24), (.2, 0), (.14, .24), (-.08, .42)], 2.6), ([(-.08, -.42), (-.32, 0), (-.08, .42)], 1.3)):
        c.trait(list(place(LineString(l)).coords), q * k, ROUGE, mj=True, amp=0)


def digue_(c, pts, l=.8):
    """Digue de pierre, avec ses joints et ses rochers côté large (à gauche)."""
    axe = LineString(pts)
    c.forme(axe.buffer(l / 2, cap_style='round'), PIERRE, 2.8)
    n = int(axe.length / .45)
    for i in range(1, n):
        a, b = axe.interpolate(i / n, normalized=True), axe.interpolate(min(1, i / n + .004), normalized=True)
        t = math.atan2(b.y - a.y, b.x - a.x) + math.pi / 2
        d = l / 2 - .04
        c.trait([(a.x - d * math.cos(t), a.y - d * math.sin(t)), (a.x + d * math.cos(t), a.y + d * math.sin(t))], 1, '#6d5a3f', amp=.02)


def mur(c, pts, l=.6):
    c.rempart(pts, l)


# ================= Le port en entier =================
W, H = 21, 27
c = Carte('Le port d’Anvil', W, H, echelle='1 case = 12 pas environ', graine=23, exterieur=True)
T = 33
terre = poly((7.6, -2), (8.1, .7), (9.2, 1.5), (10.2, 1.9), (10.2, 21.4), (9.0, 22.2), (7.4, 23.0), (6.6, 24.4), (6.2, 29), (30, 29), (30, -2))
DIG = [(8.6, 22.3), (6.4, 21.4), (4.9, 19.4), (4.4, 16.8), (4.4, 8.4), (4.9, 5.6), (6.0, 4.2)]
c.eau(box(-5, -5, 40, 33).difference(unary_union([terre, LineString(DIG).buffer(.4)])))
c.forme(poly((10.2, 21.4), (9.0, 22.2), (7.4, 23.0), (6.6, 24.4), (6.2, 29), (30, 29), (30, 21.4)), SABLE, 0, dessous=True)
digue_(c, DIG, .85)
c.forme(rect(10.2, 1.9, 1.5, 19.3), PIERRE, 0, dessous=True)
c.trait([(10.2, 1.9), (10.2, 21.3)], 3.6, amp=.01)
c.route([(11.7, 13.4), (23, 13.4)], 1.3)
c.route([(11.7, 6.6), (16.6, 6.6)], .8)
# remparts et portes
mur(c, [(17.2, -1), (17.2, 12.3)], .7); mur(c, [(17.2, 14.5), (17.2, 21.3)], .7); mur(c, [(12.4, 21.3), (17.2, 21.3)], .6)
for x, y, q in ((17.2, 12.2, .6), (17.2, 14.6, .6), (17.2, 21.3, .7), (12.3, 21.3, .45), (10.35, 21.3, .4)):
    c.forme(cercle(x, y, q), '#cdbb92', 2.6)
c.forme(affinity.rotate(rect(11.35, 21.0, .8, .6), 14), BOIS, 2)
c.fleche(11.2, 23.6, 11.2, 22.0)
# bâtiments nommés
c.batiment(rect(12.0, 3.1, 2.0, 1.5), '#cdbb92'); c.batiment(rect(12.0, 17.0, 3.8, 3.2), '#c9a06a')
c.batiment(rect(13.6, 11.5, 1.7, 1.15), '#e8c9a0')
c.batiment(rect(18.4, 9.2, 1.7, 1.3), BLANC)
# maisons ordinaires
for i, (x, y, w, h) in enumerate(((14.6, .6, 1.5, 1.1), (12.2, .5, 1.6, 1.1), (15.0, 3.3, 1.3, 1.6), (14.6, 15.0, 1.0, .9), (12.2, 14.4, 1.6, .95),
                                  (18.4, 1.0, 1.5, 1.2), (18.5, 3.4, 1.2, 1.5), (18.3, 6.0, 1.6, 1.1), (18.5, 15.2, 1.4, 1.2), (18.4, 17.4, 1.6, 1.1), (18.6, 19.5, 1.2, 1.3))):
    c.batiment(rect(x, y, w, h), TEINTES[i % 4])
for y in (8.2, 11.4, 14.8, 17.8):
    c.trait([(10.2, y), (9.6, y + .1)], 1.3); bateau(c, 8.9, y + .1, 0, .75)
c.foret(poly((18.2, 22.6), (21, 22.4), (21, 27), (17.0, 27), (17.2, 24.6)), .7)
# noms
c.texte(1.6, 7.5, 'La mer', 38, italique=True, angle=-90)
num(c, 4.4, 12.0, 1, 1.5); c.nom(2.6, 13.2, 'Digue', T)
num(c, 7.0, 9.1, 2, 1.5); c.nom(7.0, 10.1, 'Bassin', T)
num(c, 11.8, 24.4, 3, 1.5); c.nom(14.4, 24.4, 'Plage', T)
num(c, 10.95, 19.9, 4, 1.5); c.nom(8.2, 19.1, 'Porte\ndu port', T)
num(c, 10.95, 13.0, 5, 1.5); c.nom(9.1, 13.0, 'Quai', T)
num(c, 12.6, 16.2, 6, 1.5); c.nom(13.9, 18.15, 'Halle\naux filets', T)
num(c, 12.9, 5.4, 7, 1.5); c.nom(14.4, 2.45, 'Entrepôt', T)
num(c, 12.4, 8.3, 8, 1.5); c.nom(14.85, 8.0, 'Quartier\ndu port', T)
num(c, 12.9, 12.05, '8a', 1.4); c.nom(14.6, 10.8, 'Auberge', T)
num(c, 6.9, 2.7, 9, 1.5); c.nom(4.2, 2.7, 'Passe', T)
num(c, 17.2, 13.4, 10, 1.5); c.nom(19.2, 13.4, 'Ville', T)
num(c, 19.25, 9.85, 11, 1.4); c.nom(19.2, 8.4, 'Chapelle', T)
# MJ
for y in (11.0, 14.2, 17.2):
    baliste(c, 4.4, y if y != 11.0 else 10.4, 60, 1.0)
bateau(c, 2.0, 24.6, 180, 1.6, True, mj=True); bateau(c, 4.4, 26.2, 180, 1.4, True, mj=True)
c.fleche(4.3, 24.4, 8.6, 24.4, ROUGE, mj=True); c.texte(9.4, 25.8, 'débarquement', 32, ROUGE, italique=True, mj=True)

# ================= La porte du port =================
p = Carte('La porte du port', 13, 13.6, graine=5, exterieur=True)
p.eau(poly((-3, -3), (2.2, -3), (2.2, 6.6), (1.6, 8.4), (2.4, 10.4), (1.4, 14), (1.6, 20), (-3, 20)))
p.forme(poly((2.2, 6.6), (1.6, 8.4), (2.4, 10.4), (1.4, 14), (1.4, 20), (20, 20), (20, 6.6)), SABLE, 0, dessous=True)
p.forme(poly((2.2, -3), (2.2, 6.6), (20, 6.6), (20, -3)), PIERRE, 0, dessous=True)
p.trait([(2.2, -1), (2.2, 6.4)], 4, amp=.01)
mur(p, [(2.5, 6.6), (3.7, 6.6)], .6); mur(p, [(7.1, 6.6), (14, 6.6)], .6)
for x in (3.9, 6.9):
    p.forme(cercle(x, 6.6, .5), '#cdbb92', 2.8)
p.forme(rect(4.3, 6.48, 1.1, .24), '#b98a52', 2.2)                       # battant fermé
p.forme(affinity.rotate(rect(6.35, 5.35, .22, 1.0), 10), '#b98a52', 2.2)  # battant ouvert
p.forme(affinity.rotate(rect(5.55, 6.1, .85, 1.25), 14), BOIS, 2.2)       # charrette
for x, y in ((5.5, 7.45), (6.35, 7.6)):
    p.forme(cercle(x, y, .2), SOL, 2)
for i in range(9):
    a = math.pi * (1.02 + .96 * i / 8)
    p.forme(affinity.scale(cercle(5.4 + 2.0 * math.cos(a), 5.7 + 1.5 * math.sin(a), .3), 1, .7), '#e3d3ab', 2)
for x, w, t in ((8.0, 2.0, 0), (10.4, 2.1, 1)):
    p.batiment(rect(x, 4.2, w, 2.0), TEINTES[t])
p.batiment(rect(9.2, .5, 3.4, 1.7), '#c9a06a')
p.forme(affinity.scale(cercle(9.9, 10.6, .7), 1.5, .5), BOIS, 2.2); p.trait([(8.9, 10.6), (10.9, 10.6)], 1.6, amp=0)
p.fleche(4.0, 1.8, 4.0, .5); p.nom(5.8, 1.1, 'vers le nord', 20)
num(p, 8.6, 1.35, 6); p.nom(10.9, 1.35, 'Halle', 22)
num(p, 3.0, 2.6, 5); p.nom(4.4, 2.6, 'Quai', 22)
num(p, 3.3, 7.6, 4)
p.nom(5.4, 3.5, 'Sacs de sable', 20); p.nom(7.75, 7.6, 'Charrette', 20)
p.nom(10.25, 3.75, 'Toits', 22)
num(p, 3.4, 12.7, 3); p.nom(4.6, 12.7, 'Plage', 22); p.nom(10.0, 11.6, 'Barque', 20)
p.texte(1.0, 3.6, 'Bassin', 22, italique=True, angle=-90)
p.fleche(5.4, 11.4, 5.4, 8.4, ROUGE, mj=True); p.forme(rect(4.95, 9.0, .24, 1.8), BOIS, 2, ROUGE, mj=True); p.texte(3.75, 10.2, '1. Bélier', 21, ROUGE, gras=True, mj=True)
pion(p, 9.9, 9.75, 'M', 1.1); p.texte(8.5, 9.7, '2. Mage', 21, ROUGE, gras=True, mj=True)
for x in (10.6, 11.7):
    p.trait([(x, 8.6), (x, 6.9)], 2.4, ROUGE, mj=True); p.trait([(x + .35, 8.6), (x + .35, 6.9)], 2.4, ROUGE, mj=True)
    for k in range(5):
        p.trait([(x, 7.15 + .33 * k), (x + .35, 7.15 + .33 * k)], 2, ROUGE, mj=True, amp=0)
p.texte(11.3, 9.0, '3. Échelles', 21, ROUGE, gras=True, mj=True)
pion(p, 6.5, 11.2, 'B', 1.1)

# ================= La digue =================
d = Carte('La digue', 13, 15, graine=9, exterieur=True)
DD = [(9.0, 13.6), (6.6, 13.2), (5.2, 11.9), (4.8, 10.2), (4.8, -2)]
terre_d = poly((11.3, -3), (11.3, 11.4), (9.6, 12.2), (8.6, 13.4), (8.2, 20), (20, 20), (20, -3))
d.eau(box(-4, -4, 20, 20).difference(unary_union([terre_d, LineString(DD).buffer(.6)])))
d.forme(poly((11.3, 11.4), (9.6, 12.2), (8.6, 13.4), (8.2, 20), (20, 20), (20, 11.4)), SABLE, 0, dessous=True)
d.forme(rect(11.3, -2, 3, 13.2), PIERRE, 0, dessous=True); d.trait([(11.3, -1), (11.3, 11.3)], 4, amp=.01)
digue_(d, DD, 1.3)
mur(d, [(12.7, 11.3), (15, 11.3)], .5)
for i in range(60):
    x, y = 3.2 + d.r.uniform(-.5, .5), d.r.uniform(2.2, 11.2)
    d.trait([(x, y), (x + .14, y - .26), (x + .05, y - .5)], 2, '#5f7043', amp=.02)
for y in (1.6, 5.4, 9.2):
    d.trait([(5.5, y + .25), (11.7, 11.2)], 1.8, ROUGE, '4 8', mj=True)
    baliste(d, 4.8, y, math.degrees(math.atan2(11.2 - y, 6.9)), 1.1)
for x, y in ((4.6, 7.0), (5.05, 7.0), (4.6, 7.5), (5.05, 7.5)):
    d.tonneau(x, y, mj=True)
bateau(d, 9.6, 3.0, 0, 1.0); d.fleche(8.4, 3.0, 5.8, 3.0, mj=True)
d.fleche(8.0, 14.4, 5.0, 14.0, mj=True); d.trait([(5.0, 14.0), (3.9, 12.9), (3.2, 11.4)], 2.6, mj=True); d.fleche(3.2, 11.4, 3.2, 9.9, mj=True)
d.nom(7.6, 1.5, 'Baliste 3', 21, mj=True); d.nom(7.6, 5.2, 'Baliste 2', 21, mj=True); d.nom(7.7, 9.3, 'Baliste 1', 21, mj=True)
d.nom(7.9, 7.2, 'Huile et\nmunitions', 21, mj=True)
d.nom(8.1, 3.75, 'en barque', 21, mj=True); d.nom(6.2, 14.65, 'à pied', 21, mj=True)
d.nom(1.35, 8.0, 'Banc\nd’algues', 21); num(d, 4.8, 11.0, 1); d.nom(6.9, 11.2, 'Digue', 21)
num(d, 7.0, .6, 2); d.nom(8.5, .6, 'Bassin', 21); num(d, 12.2, 3.6, 5); d.nom(12.2, 4.5, 'Quai', 21)
num(d, 12.2, 9.8, 4); d.nom(12.1, 10.65, 'Porte', 21); num(d, 10.1, 13.9, 3); d.nom(11.5, 13.9, 'Plage', 21)
d.texte(1.4, 2.2, 'La mer', 24, italique=True)

# ================= Le choix =================
q = Carte('Le choix', 13, 16.4, graine=13, exterieur=True)
terre_q = poly((5.6, -3), (5.8, .3), (6.8, .9), (6.8, 20), (20, 20), (20, -3))
DQ = [(1.6, 19), (1.6, 5.0), (2.1, 3.4), (3.0, 2.5)]
q.eau(box(-4, -4, 20, 21).difference(unary_union([terre_q, LineString(DQ).buffer(.45)])))
digue_(q, DQ, .95)
q.forme(rect(6.8, .9, 1.8, 14.2), PIERRE, 0, dessous=True); q.trait([(6.8, .9), (6.8, 14.9)], 4, amp=.01)
mur(q, [(9.3, 15.2), (15, 15.2)], .55); q.forme(cercle(9.1, 15.2, .42), '#cdbb92', 2.6); q.forme(cercle(6.95, 15.2, .42), '#cdbb92', 2.6)
q.batiment(rect(9.0, 2.2, 3.0, 2.2), '#cdbb92'); q.batiment(rect(9.0, 9.8, 3.4, 4.2), '#c9a06a')
for x, y in ((9.6, 10.5), (11.8, 10.5), (9.6, 13.4), (11.8, 13.4)):
    q.feu(x, y, .5)
for x, y in ((9.3, 6.0), (11.3, 6.1), (9.3, 7.7), (11.3, 7.8)):
    q.batiment(rect(x, y, 1.4, 1.1), TEINTES[int(x + y) % 4])
bateau(q, 5.6, 3.8, 0, 1.05)
q.trait([(4.5, 3.6), (4.2, 2.4), (3.4, 1.2)], 3.2, ROUGE, '9 8', amp=.01); q.fleche(3.4, 1.2, 2.2, .9, ROUGE)
for x, y in ((7.3, 2.6), (8.1, 2.6), (7.3, 3.6), (8.1, 3.6)):
    pion(q, x, y, 'T')
pion(q, 7.7, 4.5, 'S')
q.fleche(7.7, 8.6, 7.7, 5.4); q.fleche(7.7, 8.4, 7.7, 11.4)
q.nom(5.3, 8.5, '200 pas', 23)
num(q, 12.4, 1.6, 7); q.nom(10.5, 1.6, 'Entrepôt', 22); q.nom(5.2, 4.75, 'Chaloupe', 21)
num(q, 9.4, 9.25, 6); q.nom(10.7, 11.7, 'Halle\naux filets', 22); num(q, 4.8, 1.4, 9)
q.nom(4.3, .55, 'Passe', 21); num(q, 7.7, 14.2, 4); q.nom(5.2, 14.6, 'Porte\ndu port', 21); q.nom(3.4, 11.2, 'Digue', 21); q.fleche(8.0, 16.2, 8.0, 15.5)

CARTES = {2: p, 3: d, 4: q}
LEGENDE = [
    (1, 'La digue', 'Une longue bande de pierre glissante qui ferme le bassin. L’ennemi y a installé trois balistes, et elles tirent sur la porte du port.', False),
    (2, 'Le bassin', 'De l’eau calme et des barques de pêche. On peut le traverser caché sous une bâche.', False),
    (3, 'La plage', 'L’ennemi débarque ici. Pour entrer en ville, il doit passer par la porte du port.', False),
    (4, 'La porte du port', 'L’escouade la défend. Un battant ne se ferme plus, une charrette de sel est coincée dedans.', False),
    (5, 'Le quai', 'Deux cents pas de long. La porte est au sud, l’entrepôt au nord.', False),
    (6, 'La halle aux filets', 'Un grand hangar en bois avec une seule porte. Quarante habitants y seront pris dans l’incendie.', False),
    (7, 'L’entrepôt numéro 7', 'La pierre d’éthérium est dedans. Les voleurs du Thalmor arrivent en chaloupe.', False),
    (8, 'Le quartier du port', 'Trois cents familles vivent là, hors des remparts. Il faut deux heures pour les mettre à l’abri.', False),
    ('8a', 'L’auberge', 'Le groupe y dort. Le quai est à deux rues.', False),
    (9, 'La passe', 'La seule sortie du bassin pour un bateau. La chaloupe des voleurs doit passer par là.', False),
    (10, 'La porte des remparts', 'Derrière, on est à l’abri dans la ville. La route de l’est part d’ici.', False),
    (11, 'La chapelle de Dibella', 'Tout le monde s’y retrouve après la bataille.', False),
]
SIGNES = 'En rouge, ce que les joueurs ne voient pas. T : soldat du Thalmor. S : leur chef, Syllandil ou Cassian. M : le mage. B : Berthe, la milicienne blessée.'
CIRCULER = 'La journée se joue en trois temps. On défend la porte ou on attaque la digue, puis il faut choisir entre la halle en feu et la pierre volée, et l’ennemi tente un dernier assaut.'
SCHEMA = schema(
    {'auberge': (1, 0, 'Auberge\n(départ)'), 'porte': (0, 1, 'Porte\ndu port'), 'digue': (2, 1, 'La digue'),
     'halle': (0, 2.3, 'La halle\n(au sud)'), 'entrepot': (2, 2.3, 'L’entrepôt\n(au nord)'),
     'assaut': (0, 3.4, 'Dernier assaut\nà la porte', True), 'chapelle': (1, 4.4, 'Chapelle\n(fin)')},
    [('auberge', 'porte', 'le quai'), ('auberge', 'digue', 'barque\nou plage'), ('porte', 'halle', 'tout près'), ('porte', 'entrepot', ''), ('digue', 'halle', ''), ('digue', 'entrepot', 'barque'),
     ('halle', 'assaut', '', True), ('assaut', 'chapelle', '', True), ('entrepot', 'chapelle', '')])
VUES = [
    ('Le port en entier', 'Le nord est en haut et la mer est à gauche. Tout se passe le long du quai.', (0, 0, 21, 27), [1, 2, 3, 4, 5, 6, 7, 8, '8a', 9, 10, 11]),
    ('Devant la porte du port', 'L’escouade tient derrière ses sacs de sable. Les trois vagues arrivent par la plage, au sud, dans l’ordre des chiffres rouges.', (0, 0, 13, 13.6), [3, 4, 5, 6]),
    ('Sur la digue', 'Deux chemins mènent aux balistes. On y va en barque depuis le quai, ou à pied par les algues depuis la plage.', (0, 0, 13, 15), [1, 2, 3, 4, 5], True),
    ('Le choix sur le quai', 'La halle brûle au sud pendant que la pierre part au nord. Personne ne peut être aux deux endroits.', (0, 0, 13, 16.4), [4, 6, 7, 9], True),
]
