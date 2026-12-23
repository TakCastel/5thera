from gros import *
from gros import coupole

ID = 'act-iv--ash-under-a-blue-world'
c = CarteTel('L’observatoire enterré sous le cratère', 26, 30.6, echelle='1 case = 2 m environ', graine=13)
CENDRE, PIERRE, LAITON, VERRE = '#ddcbab', '#d8c8a2', '#d9b878', '#c6dbe0'
X, Y = 13, 6.3


def hamacs(k, xs, y, h=1.15, petits=()):
    for i, x in enumerate(xs):
        q = h * (.65 if i in petits else 1)
        k.forme(Polygon([(x - .05, y), (x + .16, y + q / 2), (x - .05, y + q), (x + .3, y + q), (x + .48, y + q / 2), (x + .3, y)]), '#e3d3ab', 1.5)


# --- L'observatoire ---
c.salle(cercle(X, Y, 5))
coupole(c, X, Y)
c.num(10.85, 9.9, 5); c.nom(13.35, 9.9, 'Observatoire', 22)
c.num(11.1, 8.75, 8); c.nom(13.15, 8.75, 'Porte ronde', 21)
c.fleche(8.9, Y, 7.35, Y); c.nom(9.9, 5.3, 'Porte basse', 20)
c.fleche(17.1, Y, 18.65, Y); c.nom(16.85, 5.3, 'Arche', 20)
c.forme(cercle(X, 2.95, 1.45), VERRE, 0, mj=True, opacite=.5)
for i in range(0, 32, 2):
    c.trait([(X + 1.45 * math.cos(math.pi * q / 16), 2.95 + 1.45 * math.sin(math.pi * q / 16)) for q in (i, i + 1)], 2.8, ROUGE, mj=True, amp=0)
c.num(X, 2.15, 9, 1, mj=True); c.texte(X, 2.95, 'Haut\ndu puits', 20, ROUGE, gras=True, mj=True)

# --- Le dortoir et la serre : le plan des joueurs n'en montre que les murs ---
c.salle(rect(1.6, 4.1, 5.9, 4.4)); c.porte(7.75, Y, 'v', .8)
c.num(3.0, Y, 6, mj=True); c.nom(4.85, Y, 'Dortoir', 22, mj=True); c.nom_joueurs(4.55, Y, '?', 40)
c.salle(unary_union([rect(18.5, 4.1, 3.7, 4.4), cercle(22.2, Y, 2.2)])); c.porte(18.25, Y, 'v', 1.8, 'ouverte')
c.num(20.4, Y, 7, mj=True); c.nom(22.0, Y, 'Serre', 22, mj=True); c.nom_joueurs(21.4, Y, '?', 40)

# --- Le couloir ---
c.salle(rect(12.1, 11.1, 1.8, 13))
for y in (13.0, 16.1, 19.2):
    c.forme(rect(12.12, y, 1.76, 1.2), '#5b4a37', 2); c.forme(rect(12.35, y + .3, 1.3, .8), ENCRE, 0)
    c.nom(15.6, y + .6, 'Fosse', 20)
c.fleche(X, 12.7, X, 11.5); c.fleche(X, 21.5, X, 20.7)
c.pion(X, 15.15, 'G', 1.4); c.pion(X, 18.25, 'G', 1.4)
c.num(10.1, 17.3, 4)
c.nom(10.1, 18.35, 'Couloir', 22)
c.texte(15.9, 11.75, 'vers la\ncoupole', 19, italique=True)

# --- La crête et la plaine ---
nord = lambda x: 22.35 + .22 * math.sin(x * .9) + .1 * math.sin(x * 2.3)
for x0, x1 in ((3, 11.9), (14.1, 21)):
    xs = [x0 + (x1 - x0) * i / 24 for i in range(25)]
    c.forme(Polygon([(x, nord(x)) for x in xs] + [(x1, 24.3), (x0, 24.3)]), '#cdb98f', 2.2)
    c.falaise([(x, nord(x)) for x in xs if x < 11.2 or x > 14.9], -1, .7)
    for x in (9.6, 10.4, 11.3) if x0 < 5 else (15.2, 17, 18.6, 20.2):
        c.rocher(x, 23.8 if x > 12 else 23.9, .24)
c.num(4.1, 23.4, 2, 1.3); c.nom(5.75, 23.4, 'Crête', 29)
c.texte(5.5, 21.0, 'vide du cratère', 27, italique=True)
c.pion(8.0, 23.4, 'V', 1.7)
c.trait([(8.0, 22.8), (8.0, 21.2)], 3.4, ROUGE, '8 7', mj=True); c.fleche(8.0, 21.2, 8.0, 20.75, ROUGE, mj=True)
c.forme(rect(3, 24.3, 18, 6.2), CENDRE, 2.4, dessous=True)
c.forme(rect(12.2, 23.9, 1.6, .7), CENDRE, 0, dessous=True)
c.porte(X, 24.3, 'h', 1.8, 'double'); c.num(14.6, 25.15, 3, 1.3); c.nom(17.3, 25.05, 'Porte sous\nla cendre', 29)
# le vaisseau
VX, VY = 7.6, 27.4
co = Polygon([(VX + a, VY + b) for a, b in ((-3.6, 0), (-2.7, -.6), (-1.4, -.92), (.6, -1), (2.6, -.85), (3.3, -.5), (3.3, .5), (2.6, .85), (.6, 1), (-1.4, .92), (-2.7, .6))])
for q in (1, -1):
    c.forme(poly((VX + 2.6, VY - q * .7), (VX + 4.2, VY - q * 1.25), (VX + 3.9, VY - q * .7), (VX + 3.3, VY - q * .45)), '#b98c47', 1.8)
c.forme(co, '#d3ab62', 2.8); c.forme(co.buffer(-.24), '#ecd9ac', 1.4)
c.forme(poly((VX - 2.6, VY), (VX - 2, VY - .4), (VX - 1.4, VY - .45), (VX - 1.4, VY + .45), (VX - 2, VY + .4)), SOL, 1.6)
c.forme(cercle(VX + .5, VY, .36), '#bfe0e6', 1.8)
c.nom(VX, 29.0, 'L’Espoir de Cyrodiil', 28)
c.num(4.7, 25.35, 1, 1.3); c.nom(8.2, 25.35, 'Plaine de cendre', 29)
# traces de pas
for (a, b), t, e in ((((20.4, 29.9), (15.2, 26.8)), 1.3, .55), (((20.6, 29.3), (15.9, 26.6)), .75, .4)):
    l = LineString([a, b])
    for i in range(int(l.length / e)):
        p, q = l.interpolate(i * e), l.interpolate(i * e + .05)
        r = math.atan2(q.y - p.y, q.x - p.x); s = .13 * t * (1 if i % 2 else -1)
        c.forme(affinity.rotate(affinity.scale(cercle(p.x - s * math.sin(r), p.y + s * math.cos(r), .1), 1.3 * t, .7 * t), r, use_radians=True), '#5e4c35', 0)
c.texte(15.0, 29.4, 'traces de pas', 27, italique=True)

# ================= Le dortoir, en grand =================
cD = CarteTel('Le dortoir', 12, 7.6, graine=3)
cD.salle(rect(.7, .8, 8.6, 6)); cD.porte(9.55, 3.8, 'v', .9); cD.salle(rect(9.8, 3.35, 1.1, .9))
cD.fleche(10, 3.8, 11.4, 3.8); cD.texte(10.7, 2.35, 'vers la\ncoupole', 19, italique=True)
hamacs(cD, [2.3 + i * .72 for i in range(9)], .95, petits=(3, 6)); hamacs(cD, [2.3 + i * .72 for i in range(9)], 5.5, petits=(1, 2, 7))
cD.forme(rect(.72, 1.7, .32, 4.2), '#c98f63', 1.8)
cD.texte(2.2, 2.75, 'fresque', 19, italique=True)
cD.pion(1.75, 3.8, 'J', 1.4); cD.texte(3.05, 3.8, 'Jazhira', 19, ROUGE, gras=True, mj=True)
cD.num(5.2, 3.8, 6); cD.nom(6.85, 3.8, 'Dortoir', 24)

# ================= La serre, en grand =================
cS = CarteTel('La serre', 12, 7.6, graine=4)
cS.salle(unary_union([rect(2.6, .8, 5.6, 6), cercle(8.2, 3.8, 3)])); cS.porte(2.35, 3.8, 'v', 2, 'ouverte'); cS.salle(rect(1.2, 2.8, 1, 2))
cS.fleche(2.1, 3.8, .6, 3.8); cS.texte(1.25, 1.55, 'vers la\ncoupole', 19, italique=True)
for i in range(8):
    cS.cristal(3.1 + i * .72, 1.4 + .08 * (i % 2), .42 + .07 * (i % 3)); cS.cristal(3.1 + i * .72, 6.2 - .08 * (i % 2), .42 + .07 * (i % 2))
for a in (-50, -25, 0, 25, 50):
    a = math.radians(a)
    cS.cristal(8.2 + 2.5 * math.cos(a), 3.8 + 2.5 * math.sin(a), .48)
for x in (3.6, 5.5, 7.4):
    cS.table(x, 2.25, 1.4, .6)
cS.num(4.9, 3.75, 7); cS.nom(6.3, 3.75, 'Serre', 24)
cS.texte(6.1, 4.95, 'cristaux de sucrelune', 20, italique=True)

LEGENDE = [
    (1, 'La plaine de cendre', 'Le vaisseau est posé là. De très vieilles traces de pas mènent à la crête. Certaines sont des pieds d’enfants.', False),
    (2, 'Le rebord du cratère', 'Derrière la crête, le sol tombe à pic. C’est ici que Vedran décolle et part à la dérive.', False),
    (3, 'La porte sous la cendre', 'Deux lunes sont gravées dessus. Le fragment l’ouvre tout de suite, mais Vaelion voit la lumière. À la main, elle coûte un cran d’air.', False),
    (4, 'Le couloir en pente', 'Trois fosses à sauter. Deux gardes morts font leur ronde et demandent le mot de veille. C’est « Relève ».', False),
    (5, 'L’observatoire', 'La salle ronde sous sa coupole. L’instrument du centre montre Nirn, le Numidium et le navire de Vaelion.', False),
    (6, 'Le dortoir', 'Quarante hamacs. Le fantôme de Jazhira est assis sous la fresque.', False),
    (7, 'La serre', 'Les cristaux rendent 2 crans d’air. En échange, chacun teste son Sang-froid DD 13.', False),
    (8, 'La porte ronde', 'En bas des marches, sous l’instrument. Alignez ses anneaux et vous pourrez la refermer derrière vous.', False),
    (9, 'Le haut du puits', 'Juste derrière la porte ronde. Le scénario 14 commence ici.', True),
]
SIGNES = 'V : Vedran. G : un garde mort. J : Jazhira. Les joueurs ne voient ni les noms du dortoir et de la serre, ni le puits.'
CIRCULER = 'Le groupe part du vaisseau, trouve la porte au pied de la crête et descend le couloir. Dans l’observatoire, il choisit où aller.'
_B = {'nef': (0, 0, 'Vaisseau\n(départ)'), 'crete': (2, 0, 'Crête'), 'porte': (1, 1, 'Porte sous\nla cendre'),
      'coul': (1, 2, 'Couloir'), 'obs': (1, 3, 'Observatoire'), 'ronde': (1, 4, 'Porte ronde')}
_L = [('nef', 'porte', ''), ('nef', 'crete', ''), ('crete', 'porte', ''), ('porte', 'coul', 'entrée'), ('coul', 'obs', 'trois fosses'),
      ('obs', 'dort', 'porte\nbasse'), ('obs', 'serre', 'arche'), ('obs', 'ronde', 'marches')]
_MJ = schema({**_B, 'dort': (0, 4, 'Dortoir'), 'serre': (2, 4, 'Serre'), 'puits': (1, 5, 'Puits', True)}, _L + [('ronde', 'puits', '', True)])
_JOUEURS = schema({**_B, 'dort': (0, 4, '?'), 'serre': (2, 4, '?')}, _L)
SCHEMA = lambda joueurs: _JOUEURS(True) if joueurs else _MJ(False)
VUES = [
    ('Dehors sur la plaine', 'Le nord est en haut. La porte est cachée au pied de la crête.', (3, 20.45, 20.6, 30.4), [1, 2, 3]),
    ('Dans le couloir', 'On entre par le bas de l’image et on descend vers la coupole.', (8.4, 10.9, 17.6, 21.4), [4]),
    ('Sous la coupole', 'On arrive par le bas. Toutes les salles donnent ici.', (6.7, .6, 19.3, 11.55), [5, 8, 9]),
    ('Derrière la porte basse', 'La chambre où dormait toute l’expédition. Elle n’a pas d’autre issue.', (0, .1, 12, 7.5), [6]),
    ('Derrière l’arche', 'Les cristaux couvrent les murs. La serre n’a pas d’autre issue.', (0, .1, 12, 7.5), [7]),
]
CARTES = {4: cD, 5: cS}
