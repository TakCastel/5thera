from carte import *

ID = 'act-iii--storm-over-cyrodiil'
W, H = 36, 26
c = Carte('Le port d’Anvil', W, H, echelle='1 case = 10 pas', graine=23, exterieur=True)
PIERRE, BOIS = '#e4d7b6', '#d9c59a'


def bateau(x, y, a=0, k=1.0, voile=False, mj=False):
    """Barque de pêche ou navire (voile=True) vu de dessus, l'avant à gauche si a=0."""
    def place(g):
        return affinity.translate(affinity.rotate(affinity.scale(g, k, k, origin=(0, 0)), a, origin=(0, 0)), x, y)
    coque = Polygon([(-1, 0), (-.72, -.22), (-.2, -.34), (.45, -.32), (.85, -.2), (.85, .2), (.45, .32), (-.2, .34), (-.72, .22)])
    c.forme(place(coque), BOIS, 1.8, mj=mj)
    c.forme(place(affinity.scale(coque, .78, .7, origin=(0, 0))), SOL, 1, mj=mj)
    if voile:
        for vx, vl in ((-.3, .62), (.3, .72)):
            v = Polygon([(vx, -vl), (vx - .2, -vl * .5), (vx - .26, 0), (vx - .2, vl * .5), (vx, vl)])
            c.forme(place(v), '#fbf6e8', 1.8, mj=mj)
    else:
        for bx in (-.3, .15, .5):
            l = place(LineString([(bx, -.26), (bx, .26)]))
            c.trait(list(l.coords), 1.2, mj=mj, amp=0)


def baliste(x, y, a):
    def place(g):
        return affinity.translate(affinity.rotate(g, a, origin=(0, 0)), x, y)
    c.forme(cercle(x, y, .56), SOL, 2, ROUGE, mj=True)
    c.trait(list(place(LineString([(-.4, 0), (.5, 0)])).coords), 3, ROUGE, mj=True, amp=0)
    c.trait(list(place(LineString([(.3, -.14), (.5, 0), (.3, .14)])).coords), 2.4, ROUGE, mj=True, amp=0)
    c.trait(list(place(LineString([(-.08, -.42), (.14, -.24), (.2, 0), (.14, .24), (-.08, .42)])).coords), 2.6, ROUGE, mj=True, amp=0)
    c.trait(list(place(LineString([(-.08, -.42), (-.32, 0), (-.08, .42)])).coords), 1.3, ROUGE, mj=True, amp=0)


# ---------- terre et mer ----------
# rivage nord (rochers), quai droit, plage au sud
terre = poly((9.4, -3), (10.0, .3), (11.6, .95), (13.4, .7), (15.2, 1.15), (17, 1.5), (17, 22.4), (15.6, 22.9), (13.7, 23.1), (12.6, 24.2),
             (11.9, 25.3), (11.5, 30), (42, 30), (42, -3))
digue = LineString([(15.2, 23.0), (12.2, 22.6), (9.6, 21.2), (8.3, 19.0), (8.0, 16), (8.0, 9), (8.5, 6.2), (9.9, 4.5), (11.3, 3.9)]).buffer(.38, cap_style='round')
c.eau(box(-5, -5, 40, 32).difference(unary_union([terre, digue])))
c.forme(digue, PIERRE, 2.6)
axe = LineString([(12.2, 22.6), (9.6, 21.2), (8.3, 19.0), (8.0, 16), (8.0, 9), (8.5, 6.2), (9.9, 4.5), (11.3, 3.9)])
for i in range(1, 46):
    a, b = axe.interpolate(i / 46, normalized=True), axe.interpolate(min(1, i / 46 + .004), normalized=True)
    t = math.atan2(b.y - a.y, b.x - a.x) + math.pi / 2
    c.trait([(a.x - .36 * math.cos(t), a.y - .36 * math.sin(t)), (a.x + .36 * math.cos(t), a.y + .36 * math.sin(t))], 1, '#6d5a3f', amp=.02)
for i in range(30):   # enrochement du côté du large
    a = axe.interpolate(.06 + i / 34, normalized=True); b = axe.interpolate(min(1, .065 + i / 34), normalized=True)
    t = math.atan2(b.y - a.y, b.x - a.x) - math.pi / 2
    c.rocher(a.x + .58 * math.cos(t), a.y + .58 * math.sin(t), c.r.uniform(.16, .27))
c.forme(cercle(11.35, 3.88, .34), '#fbf6e8', 2.4); c.forme(cercle(11.35, 3.88, .15), '#d9b878', 1.4)
# plage
sable = poly((17, 22.45), (15.6, 22.95), (13.7, 23.15), (12.65, 24.25), (11.95, 25.35), (11.6, 28), (36.5, 28), (36.5, 24.4), (30, 23.4), (24, 22.6))
c.forme(sable, '#f1e3b8', 0, dessous=True)
for _ in range(330):
    x, y = c.r.uniform(12, 32), c.r.uniform(22.7, 26)
    if sable.buffer(-.15).contains(Point(x, y)):
        c._add(f'<circle cx="{x * C:.1f}" cy="{y * C:.1f}" r="1.3" fill="#8a7447"/>', dessous=True)
for x, y, q in ((11, .55, .3), (12.3, .55, .36), (13.4, .3, .3), (14.4, .7, .28), (15.7, .9, .3), (10.2, .1, .3)):
    c.rocher(x, y, q)

# ---------- rues ----------
c.forme(rect(17, 1.5, 1.6, 20.3), PIERRE, 0, dessous=True)
for x, y in ((17.4, 3), (18.2, 4.4), (17.6, 6.6), (18.1, 8.7), (17.4, 10.4), (18.2, 12.6), (17.5, 14.4), (18.1, 16.3), (17.4, 18.1), (18.2, 20.2)):
    c.trait([(x - .25, y), (x + .25, y)], 1, '#8a7447'); c.trait([(x + .1, y + .25), (x + .5, y + .25)], 1, '#8a7447')
c.trait([(17, 1.5), (17, 22.0)], 3.4, amp=.01); c.trait([(17.18, 1.6), (17.18, 21.8)], 1.1, amp=.01)
RUES = [[(18.6, 5.6), (22, 5.4), (26, 5.8), (29.4, 5.6)], [(18.6, 11.4), (24, 11.6), (30.4, 11.4)], [(18.6, 17.2), (23, 17.0), (27, 17.3), (29.4, 17.1)],
        [(22.4, 5.4), (22.6, 11.5), (22.3, 17), (22.5, 20.8)], [(26.2, 2), (26.3, 11.5), (26.1, 17.2), (26.3, 20.8)]]
for i, q in enumerate(RUES):
    c.route(q, .95 if i == 1 else .7)
c.route([(30.4, 11.4), (32.6, 11.5), (34, 12.3), (37, 12.6)], .95)
c.route([(18.0, 21.9), (18.1, 23.2), (17.2, 24.4)], .9)

# ---------- la porte du port et les remparts ----------
c.rempart([(18.95, 22.0), (30.6, 22.0)], .55); c.rempart([(17.05, 22.0), (17.15, 22.0)], .55)
c.rempart([(30.6, -1), (30.6, 10.6)], .75); c.rempart([(30.6, 12.3), (30.6, 22.4)], .75)
for y in [k * .5 for k in range(0, 45)]:
    if not 10.2 < y < 12.7:
        c.trait([(30.72, y), (30.97, y)], 1.1, amp=0)
for x, y, q in ((30.6, 3.4, .62), (30.6, 10.3, .62), (30.6, 12.55, .62), (30.6, 17.6, .62), (30.6, 22.1, .75), (24.4, 22.0, .45)):
    c.forme(cercle(x, y, q), '#cdbb92', 2.6); c.forme(cercle(x, y, q * .6), 'none', 1.2)
# battants : celui de gauche est fermé, celui de droite reste ouvert, bloqué par la charrette
c.forme(rect(17.3, 21.9, .75, .2), '#b98a52', 2)
c.forme(affinity.rotate(rect(18.7, 21.15, .2, .75), 12), '#b98a52', 2)
c.forme(affinity.rotate(rect(18.12, 22.0, .55, .75), 14), BOIS, 1.8)
c.forme(cercle(18.05, 22.35, .13), SOL, 1.6); c.forme(cercle(18.78, 22.5, .13), SOL, 1.6)
for x, y in ((17.35, 21.15), (17.65, 21.2), (17.95, 21.12), (17.5, 20.95), (17.8, 20.95)):
    c.forme(affinity.scale(cercle(x, y, .17), 1, .65), '#e3d3ab', 1.5)

# ---------- bâtiments nommés ----------
c.batiment(rect(19.05, 1.7, 1.7, 1.25), '#cdbb92')                  # entrepôt 7
c.forme(rect(18.95, 2.15, .2, .4), SOL, 1.8)
c.batiment(rect(19.0, 18.1, 1.75, 3.2), '#c9a06a')                  # halle
c.forme(rect(18.9, 19.35, .22, .75), SOL, 1.8)
for y in (18.6, 19.1, 20.4, 20.9):
    c.trait([(19.1, y), (20.65, y)], 1, amp=.01)
c.batiment(affinity.rotate(rect(24.1, 6.45, 1.5, 1.15), 0), '#e8c9a0')   # auberge
for k in range(3):
    c.trait([(24.5 - .05 * k, 6.36 - .1 * k), (25.1 + .05 * k, 6.36 - .1 * k)], 1.4, amp=0)
c.batiment(rect(32.0, 8.6, 1.25, 2.0), '#fbf6e8'); c.batiment(rect(31.65, 9.2, 1.95, .7), '#fbf6e8')  # chapelle
c.forme(cercle(32.62, 9.55, .28), '#d9b878', 1.8)
# maisons ordinaires, le long des rues
nums = {1: (8.0, 9.4), 2: (12.6, 13.2), 3: (20.6, 24.2), 4: (17.4, 23.0), 5: (17.85, 14.6), 6: (21.35, 19.2), 7: (21.4, 2.35), 8: (24.35, 14.35), '8a': (23.55, 7.0), 9: (12.9, 2.5), 10: (31.75, 13.0), 11: (34.1, 9.5)}
libres = [cercle(*p, .46) for p in nums.values()] + [cercle(25.4, 14.4, 1.0)]
teintes = ['#dcc79c', '#e2d0a8', '#d6bd8c', '#d8b083']
bloc = unary_union([rect(18.95, .25, 11.15, 21.4)])
for essai in range(9000):
    k = 1 if essai < 3500 else .8
    w, h = c.r.uniform(.95, 1.5) * k, c.r.uniform(.8, 1.1) * k
    if c.r.random() < .4:
        w, h = h, w
    g = affinity.rotate(rect(c.r.uniform(18.95, 30), c.r.uniform(.2, 21.4), w, h), c.r.uniform(-4, 4))
    if bloc.contains(g) and not any(g.distance(m) < .13 for m in c.masque) and not any(g.intersects(l) for l in libres):
        c.batiment(g, c.r.choice(teintes))
c.puits(25.3, 14.4, .32); c.arbre(25.9, 15.0, .3); c.arbre(24.9, 15.0, .28)
# ville haute
for x, y, w, h in ((31.7, 1.0, 1.4, 1.0), (33.6, 1.6, 1.3, 1.2), (31.8, 2.9, 1.2, 1.3), (33.8, 3.7, 1.4, 1.0), (31.6, 5.2, 1.6, 1.0), (33.9, 5.6, 1.2, 1.3), (31.9, 7.0, 1.0, .9), (34.7, 7.6, 1.0, 1.1),
                   (32.6, 14.3, 1.4, 1.1), (34.5, 14.0, 1.1, 1.4), (31.8, 16.2, 1.2, 1.0), (33.7, 16.3, 1.6, 1.0), (32.2, 18.3, 1.4, 1.1), (34.4, 18.2, 1.1, 1.3), (31.9, 20.3, 1.2, 1.1), (33.8, 20.4, 1.5, 1.0)):
    c.batiment(rect(x, y, w, h), c.r.choice(teintes))
c.foret(poly((31.8, 22.3), (36, 22.2), (36, 26), (29.5, 26), (30.2, 23.7)), .85)

# ---------- quai : caisses, bittes, barques ----------
for y in range(3, 21, 2):
    c.colonne(17.42, y + .3, .09)
for x, y in ((18.0, 3.5), (18.0, 7.2), (17.9, 9.3), (18.05, 13.3)):
    c.caisse(x, y, .42)
for x, y in ((18.35, 7.95), (18.2, 9.95), (18.3, 16.1), (17.9, 16.1)):
    c.tonneau(x, y)
for y in (4.6, 7.0, 9.4, 11.6, 13.8, 16.0, 18.4, 20.4):
    c.trait([(17, y), (16.4, y + .1)], 1.1); bateau(15.75 - c.r.uniform(0, .5), y + .1, c.r.uniform(-11, 11), c.r.uniform(.62, .9))
for x, y, a in ((12.9, 8.3, 30), (11.0, 17.8, -20), (4.6, 5.0, 15), (3.0, 8.8, -10), (5.3, 2.0, 25)):
    bateau(x, y, a, .8)

# ---------- textes et pastilles ----------
c.texte(3.1, 11.8, 'La mer', 24, italique=True, angle=-90)
c.texte(12.5, 10.9, 'Bassin', 18, italique=True)
c.texte(26.5, 25.0, 'Plage', 17, italique=True)
c.texte(34.1, 11.35, 'route de l’est', 14, italique=True); 
c.texte(33.2, 21.95, 'La ville', 16, italique=True)
for n, (x, y) in nums.items():
    c.numero(x, y, n)

# ---------- secrets du MJ ----------
for y in (12.2, 15.2, 18.2):
    x = 8.0 if y < 16 else 8.2
    baliste(x, y, math.degrees(math.atan2(22 - y, 18.2 - x)))
c.trait([(9.0, 18.6), (12.6, 20.4), (16.6, 21.8)], 1.6, ROUGE, '4 7', mj=True)
c.tonneau(8.0, 13.35, mj=True); c.tonneau(8.0, 13.95, mj=True)
for i in range(46):   # banc d'algues
    x, y = 5.6 + c.r.uniform(-.55, .55), c.r.uniform(15, 22.4)
    x += max(0, y - 18.5) * .55
    c.trait([(x, y), (x + .12, y - .22), (x + .05, y - .42)], 1.7, '#5f7043', mj=True, amp=.02)
c.texte(3.55, 19.3, 'banc d’algues', 14, ROUGE, italique=True, mj=True)
for x, y, k in ((5.0, 24.6, 1.5), (8.6, 24.5, 1.35), (1.9, 22.7, 1.35), (1.9, 25.1, 1.2)):
    bateau(x, y, 180, k, True, mj=True)
c.fleche(11.0, 24.4, 14.6, 24.3, ROUGE, mj=True)
c.texte(14.6, 25.2, 'débarquement', 14, ROUGE, italique=True, mj=True)
bateau(16.2, 2.55, -12, .75, mj=True)
c.ennemi(18.15, 2.1, 'T', mj=True)
c.trait([(15.3, 2.6), (13.7, 3.4), (12.4, 3.35), (11.2, 2.4), (9.3, 2.2), (6.8, 3.2)], 2.8, ROUGE, '8 7', mj=True, amp=.01)
c.feu(19.85, 20.0, .5, mj=True)
c.feu(18.4, 22.35, .2, mj=True)

LEGENDE = [
    (1, 'La digue', 'Longue bande de pierre glissante. À pied, on y monte depuis la plage. Les trois balistes y sont installées, à trente pas l’une de l’autre, tournées vers la porte du port. L’huile et les munitions sont entre les deux premières.', False),
    (2, 'Le bassin', 'Eau calme, une centaine de pas de large. On peut le traverser en barque, couché sous une bâche, pour atteindre la digue.', False),
    (3, 'La plage', 'L’ennemi y débarque et doit passer par la porte du port pour entrer. Les renforts de la digue viennent aussi de là.', False),
    (4, 'La porte du port', 'Un battant reste ouvert, coincé par une charrette de sel. C’est ici que l’escouade tient, derrière ses sacs de sable. Les toits voisins touchent le mur : la troisième vague passe par là.', False),
    (5, 'Le quai', 'Deux cents pas de long, de la halle au sud à l’entrepôt au nord. Trois rues en partent vers l’est.', False),
    (6, 'La halle aux filets', 'Grand hangar en bois. Une seule porte, côté quai. C’est là que les quarante habitants sont enfermés pendant l’incendie.', False),
    (7, 'L’entrepôt numéro 7', 'Bâtiment de pierre, porte côté quai. La caisse d’éthérium est au fond. Il est à l’opposé de la halle, et c’est tout le problème.', False),
    (8, 'Le quartier du port', 'Ruelles et maisons basses, hors des remparts. Les familles l’évacuent par la rue centrale.', False),
    ('8a', 'L’auberge', 'Le groupe y loge, à deux rues du quai. On voit la mer depuis les marches.', False),
    (9, 'La passe', 'Trente pas de large, entre le bout de la digue et le rivage. Aucun bateau ne peut sortir du bassin par ailleurs.', False),
    (10, 'La porte des remparts', 'Entrée de la ville. Au-delà, la route de l’est mène vers le bastion.', False),
    (11, 'La chapelle de Dibella', 'Juste derrière les remparts. L’escouade s’y replie si son Moral tombe à 0.', False),
]
SIGNES = ('En rouge sur la digue : les trois balistes, et leur ligne de tir en pointillé fin. Navires et flèche rouge au sud : la flotte qui débarque. '
          'T : les cinq hommes du Thalmor. Gros pointillé rouge : la route de leur chaloupe, de l’entrepôt jusqu’à la passe. Flammes : les incendies de la halle et de la charrette. '
          'Banc d’algues : le chemin à pied pour atteindre la digue sans être vu, à marée basse.')
