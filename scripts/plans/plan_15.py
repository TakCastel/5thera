from gros import *
from gros import _lines, coupole

ID = 'act-iv--resolution-activation-or-failure'


class Coupe(CarteTel):
    """Coupe verticale : le nord est à droite, on enlève la flèche qui pointe vers le haut."""

    def svg(self, joueurs=False, **k):
        s = super().svg(joueurs, **k)
        return s[:s.rindex('<path d="M', 0, s.rindex('>N</text>'))] + '</svg>'


c = Coupe('Le Bastion des étoiles, de la surface au Pylône', 30, 33.6, echelle='Les distances sont raccourcies', graine=15)
PIERRE, LAITON, VERRE, CENDRE, OR = '#d8c8a2', '#d9b878', '#c6dbe0', '#cdb48c', '#d6a23a'
S, F = 5.2, 9.2                    # niveau de la plaine, sol de l'observatoire

# ================= La coupe : ciel et surface =================
sol = [(0, S), (6.4, S), (6.5, S - 1.1), (7.2, S - 1.7), (8.1, S - 1.5), (9.2, S - .5), (10.5, S), (14, S + .15), (18, S + .05), (24, S + .2), (30, S + .1)]
c.forme(Polygon([(0, 0), (30, 0)] + sol[::-1]), '#c3cfd0', 0, dessous=True)
c.trait(sol, 4, amp=.02)
# couloir
pente = lambda x: S + (x - 6.5) * (F - S) / 5.1
g = [(6.45, S - 1), (6.45, S)]
for x in (7.4, 8.9, 10.4):
    g += [(x, pente(x)), (x, pente(x) + 1.35), (x + .7, pente(x) + 1.35), (x + .7, pente(x + .7))]
    c.forme(rect(x + .04, pente(x) + .95, .62, .38), '#5b4a37', 0)
c.salle(Polygon(g + [(11.7, F), (11.7, F - 1.05)]))
c.salle(unary_union([rect(11.6, F - 1, 6.2, 1), affinity.scale(cercle(14.7, F - 1, 3.1), 1, .75).intersection(rect(11, 4, 8, F - 5))]))
# marches et puits
c.salle(poly((13.9, F - .1), (15.6, F - .1), (15.6, 11), (15.2, 11), (15.2, 10.6), (14.9, 10.6), (14.9, 10.2), (14.6, 10.2), (14.6, 9.8), (14.3, 9.8), (14.3, 9.4), (13.9, 9.4)))
P0, P1 = 16.0, 20.2
pal = [poly((P0 - .1, 11), (P0 + 1.3, 11), (P0 + 1, 11.35), (P0 - .1, 11.7)), poly((P1 + .1, 14.9), (P1 - 1.4, 14.9), (P1 - 1.1, 15.25), (P1 + .1, 15.6)),
       poly((P1 + .1, 19.8), (P1 - 1.7, 19.8), (P1 - 1.4, 20.15), (P1 + .1, 20.5))]
c.salle(rect(P0, 9.9, P1 - P0, 11.4).difference(unary_union(pal)))
c.salle(rect(15.5, 9.95, .6, 1.05))
for y, s in ((12.5, 1), (13.7, -1), (17.1, 1), (18.3, -1)):
    q = lambda d: (P0 if s > 0 else P1) + s * d
    c.forme(poly((q(.05), y - .22), (q(2.8), y - .09), (q(3), y + .13), (q(.05), y + .22)), '#cbb78a', 2)
    c.forme(cercle(q(.2), y, .3), LAITON, 1.8)
c.forme(rect(15.62, 9.98, .3, 1.0), PIERRE, 2.6)
# salle du Pylône
R0, R1, RS, RX = 20.8, 29.3, 19.8, 25.2
c.salle(poly((R0, RS), (R0, 14.6), (R0 + 1.2, 12), (R1 - 1.2, 12), (R1, 14.6), (R1, RS)))
c.salle(rect(P1 - .1, RS - 1.3, .8, 1.3))
c.forme(poly((RX - 1, RS), (RX - .75, 12.05), (RX + .75, 12.05), (RX + 1, RS)), VERRE, 2.8)
for y in (13.6, 16.2):
    c.forme(rect(RX - .95, y, 1.9, .35), LAITON, 1.6)
for r in (2.4, 1.8):
    c.forme(affinity.scale(cercle(RX, 18.6, r), 1, .13).difference(affinity.scale(cercle(RX, 18.6, r - .25), 1, .06)), PIERRE, 1.8)
c.forme(poly((RX - 1.9, RS), (RX - 1.9, RS - .55), (RX - 1.3, RS - .55), (RX - 1.3, RS - 1.1), (RX - 1.05, RS - 1.1), (RX - 1.0, RS)), '#b89f73', 2)
c.forme(cercle(27.75, 14.6, .85), '#a9c6cd', 2)
c.forme(poly((27.2, 14.2), (27.8, 14.0), (28.1, 14.4), (27.8, 14.9), (27.35, 14.8)), '#c3c79b', 1.2)
c.texte(27.7, 16.1, 'image\nde Nirn', 26, italique=True)
# vaisseau de profil
VX, B = 2.95, S - .05
c.forme(poly((VX - 1.9, B - 1.2), (VX - 2.6, B - 2.2), (VX - 2.25, B - 2.25), (VX - 1.5, B - 1.2)), '#b98c47', 1.8)
c.forme(Polygon([(VX - 2.1, B - 1.45), (VX + 1.7, B - 1.35), (VX + 2.4, B - 1.65), (VX + 1.9, B - .7), (VX + 1.2, B - .15), (VX, B), (VX - 1.2, B - .1), (VX - 1.8, B - .55)]), '#d3ab62', 2.8)
c.trait([(VX - 1.9, B - .75), (VX + 1.9, B - .75)], 1.3, amp=0)
c.forme(rect(VX + .7, B - 1.95, .9, .58), '#b98c47', 2)
for x in (-1.5, -.45):
    c.forme(rect(VX + x, B - 1.9, .85, .48), '#bfe0e6', 1.6)
c.forme(rect(6.33, S - 1.0, .26, 1.0), PIERRE, 2.6)
# l'épave, dans son cadre
c.forme(rect(10.1, .3, 7.8, 3.85), '#efe3c4', 2.6)
c.forme(Polygon([(11.2, 2.75), (12.4, 1.95), (14.2, 1.75), (15.2, 1.95), (15.75, 1.4), (16.2, 1.35), (16.75, 1.65), (16.2, 1.75), (15.9, 2.4), (15.2, 2.85)]), OR, 2.2)
for a, b in ((12.2, .75), (13.0, .6), (13.8, .7)):
    c.forme(poly((a + .7, 1.95), (a, b), (a + 1.25, 1.85)), '#e7c36b', 1.7)
c.forme(poly((10.6, 2.8), (11.8, 2.55), (13.5, 2.75), (15.2, 2.55), (17.3, 2.8), (17.3, 2.95), (10.6, 2.95)), CENDRE, 1.4)
c.num(11.0, 3.52, 2, 1.25); c.nom(14.6, 3.52, 'Épave, à l’ouest', 28)
# noms
c.num(1.0, 2.2, 1, 1.3); c.nom(3.4, 2.2, 'Vaisseau', 29)
c.num(2.3, 6.45, 3, 1.3); c.nom(4.1, 6.45, 'Porte', 29); c.trait([(5.25, 6.2), (6.25, 5.3)], 2, amp=0)
c.num(3.3, 8.9, 4, 1.3); c.nom(5.5, 8.9, 'Couloir', 29)
c.num(14.7, 7.05, 5, 1.3); c.nom(14.7, 8.05, 'Observatoire', 29)
c.num(14.25, 11.95, 8, 1.2); c.nom(14.25, 12.85, 'Porte\nronde', 27); c.trait([(14.7, 11.7), (15.6, 10.8)], 2, amp=0)
c.num(17.0, 14.95, 9, 1.2)
c.nom(17.3, 16.0, 'Puits', 27)
c.num(22.5, 13.6, 10, 1.25); c.nom(22.55, 14.65, 'Salle du\nPylône', 27)
# la fuite et la fissure
z = [(29.3, 18.4), (28.9, 13.2), (27.4, 11.3), (23, 10.6), (20.7, 8.4), (18.9, 7.3), (18.4, 6.1), (17.4, 5.2)]
pts = []
for a, b in zip(z, z[1:]):
    pts += [(a[0] + (b[0] - a[0]) * i / 4 + c.r.uniform(-.13, .13), a[1] + (b[1] - a[1]) * i / 4 + c.r.uniform(-.13, .13)) for i in range(4)]
c.trait(pts + [z[-1]], 6, '#2f6f8f', mj=True, amp=0); c.trait(pts + [z[-1]], 2, '#d7eef4', mj=True, amp=0)
c.texte(25.6, 10.05, 'fissure', 27, '#2f6f8f', gras=True, mj=True)
fuite = [(23, 19.3), (19, 19.3), (18.45, 17.9), (18.65, 16), (18.5, 14.6), (18.9, 13.3), (17.9, 12.9), (16.9, 10.6), (15.3, 10.2), (14.2, 8.95), (11.8, 8.9), (6.9, pente(6.9) - .4), (5.6, S - .3)]
c.trait(fuite, 3.6, ROUGE, '9 7', mj=True, amp=.02); c.fleche(5.9, S - .35, 5.5, S - .28, ROUGE, mj=True)
c.pion(28.3, 19.2, 'V', 1.6)

# ================= Le pied de la colonne, vu de face =================
EX, EY, PY = 6.3, 18.6, 20.7
c.forme(rect(.4, 13.6, 12.2, 9.4), '#efe3c4', 3)
c.forme(rect(.4, PY, 12.2, 2.3), PIERRE, 2.4)
c.forme(poly((EX - 2.7, PY + .1), (EX - 2.4, 13.65), (EX + 2.4, 13.65), (EX + 2.7, PY + .1)), VERRE, 3)
for x in (-1.9, 1.0, 2.1):
    c.trait([(EX + x, PY - .5), (EX + x * .9, 13.8)], 1.3, amp=.05)
c.forme(poly((EX - 2.6, 14.9), (EX + 2.6, 14.9), (EX + 2.6, 15.4), (EX - 2.6, 15.4)), LAITON, 2)
c.forme(poly((EX - 2.8, PY + .15), (EX - 2.72, PY - .4), (EX + 2.72, PY - .4), (EX + 2.8, PY + .15)), LAITON, 2)
c.forme(poly((EX - 1.75, PY + .5), (EX - 1.65, EY - 1.7), (EX - 1.3, EY - 2.1), (EX - .1, EY - 2.1), (EX + .25, EY - 1.7), (EX + .35, PY + .5)), '#cdb98f', 2.8)
c.forme(rect(EX - 1.5, EY + .6, 1.6, .4), '#b89f73', 2.2); c.forme(rect(EX - 1.5, EY + 1, 1.6, 2.0), PIERRE, 2.2)
c.forme(rect(EX - 1.95, EY + .1, .42, 2.9), PIERRE, 2.4); c.forme(rect(EX + .13, EY + .1, .42, 2.9), PIERRE, 2.4)
for s, x in ((1, EX + 1.05), (-1, EX + 2.55)):
    c.forme(poly((x, EY + 1.2), (x + s * .5, EY + 1.25), (x + s * .6, EY + 1.6), (x + s * .45, EY + 1.9), (x + s * .6, EY + 2.2), (x + s * .5, EY + 2.6), (x, EY + 2.65)), '#8f8571', 2.4)
c.forme(rect(EX + .85, EY + 2.65, 1.9, .45), '#8f8571', 2.4)
c.forme(rect(EX + 1.1, 16.0, .75, 1.1), ENCRE, 2); c.cristal(EX + 1.47, 16.55, .46)
c.num(1.05, 18.1, 11); c.nom(2.45, 18.1, 'Siège', 22); c.trait([(3.1, 18.2), (EX - 1.5, 18.6)], 2, amp=0)
c.num(9.6, 16.55, 13); c.nom(11.1, 16.55, 'Encoche', 21); c.trait([(9.2, 16.55), (EX + 1.9, 16.55)], 2, amp=0)
c.num(9.75, 19.6, 12); c.nom(10.95, 19.6, 'Étau', 22); c.trait([(9.4, 19.75), (EX + 2.6, 20.1)], 2, amp=0)

# ================= Autour de l'observatoire, vu de dessus =================
OX, OY, R = 15, 28.6, 3.2
c.salle(cercle(OX, OY, R)); coupole(c, OX, OY, R, False)
c.salle(rect(6.4, 26.7, 5.0, 3.8)); c.porte(11.6, OY, 'v', .8)
c.salle(unary_union([rect(18.6, 26.7, 3.1, 3.8), cercle(21.7, OY, 1.9)])); c.porte(18.4, OY, 'v', 1.5, 'ouverte')
c.salle(rect(OX - .7, OY + R - .15, 1.4, 1.3)); c.fleche(OX, OY + 3.2, OX, OY + 4.2)
c.texte(OX + 4.0, OY + 3.75, 'vers la surface', 26, italique=True)
c.num(OX - 2.75, 24.55, 5, 1.25); c.nom(OX + .4, 24.55, 'Observatoire', 27)
c.num(OX, OY - 2.15, 8, 1.2); c.nom(OX, OY + 1.75, 'Porte ronde', 26)
c.num(7.15, 27.55, 6, 1.25); c.nom(9.1, 27.55, 'Dortoir', 27); c.pion(7.15, 29.6, 'J', 1.6)
for x in (8.3, 9.4, 10.5):
    c.lit(x - .3, 28.6, .6, 1.5)
c.num(19.5, 28.0, 7, 1.25); c.nom(21.2, 28.0, 'Serre', 27)
for x in (19.2, 20.0, 20.8, 21.6):
    c.cristal(x, 29.75, .42)

LEGENDE = [
    (1, 'L’Espoir de Cyrodiil', 'Posé dans la plaine de cendre. Le réparer coûte un cran de l’horloge et rend 1 point de Coque.', False),
    (2, 'L’épave de l’Oiseau du soleil', 'Le navire de Vaelion, à une heure de marche. Ses pièces peuvent servir.', False),
    (3, 'La porte sous la cendre', 'La seule sortie vers la surface.', False),
    (4, 'Le couloir en pente', 'Trois fosses à sauter, cette fois en remontant.', False),
    (5, 'L’observatoire', 'La salle ronde sous sa coupole. Tous les chemins y passent.', False),
    (6, 'Le dortoir', 'La chambre de Jazhira. Un bon endroit pour une scène à deux.', False),
    (7, 'La serre', 'Les cristaux de sucrelune, au calme.', False),
    (8, 'La porte ronde', 'En bas des marches. Pendant la fuite, Jazhira la retient ouverte.', False),
    (9, 'Le puits', 'Trois paliers et les lames de pierre. On monte et on descend en sautant.', False),
    (10, 'La salle du Pylône', 'On discute et on choisit ici, sous l’image de Nirn.', False),
    (11, 'Le siège', 'La personne qui s’y assoit garde la machine éveillée. Elle ne quittera plus Masser.', False),
    (12, 'L’étau', 'Deux mâchoires de métal. On y broie le fragment pour détruire la machine.', False),
    (13, 'L’encoche', 'Le fragment d’éthérium s’y trouve encore.', False),
]
SIGNES = 'V : Vaelion Sul, s’il est vivant. J : Jazhira. Pointillé rouge : la fuite si le Pylône est détruit. Trait bleu : la fissure qui s’ouvre alors.'
CIRCULER = 'Les personnages sont tout au fond, dans la salle du Pylône. Pour rentrer, ils remontent le puits, traversent l’observatoire et suivent le couloir.'
SCHEMA = schema(
    {'salle': (1, 0, 'Salle du\nPylône (départ)'), 'puits': (1, 1, 'Puits'), 'obs': (1, 2, 'Observatoire'),
     'dort': (0, 3, 'Dortoir'), 'serre': (2, 3, 'Serre'), 'coul': (1, 3, 'Couloir'), 'nef': (1, 4, 'Vaisseau'), 'epave': (2, 5, 'Épave')},
    [('salle', 'puits', 'arche'), ('puits', 'obs', 'porte ronde'), ('obs', 'dort', 'porte\nbasse'), ('obs', 'serre', 'arche'), ('obs', 'coul', ''),
     ('coul', 'nef', 'porte'), ('nef', 'epave', 'une heure\nde marche')])
VUES = [
    ('Au pied de la colonne', 'Voilà ce qu’on voit en entrant dans la salle du Pylône. Le choix final se joue ici.', (.3, 13.5, 12.7, 23.1), [11, 12, 13]),
    ('De la salle à la porte ronde', 'La lune est coupée en deux et vue de côté. La salle est à droite, le puits remonte à gauche.', (13, 9.45, 29.9, 21.9), [8, 9, 10]),
    ('Autour de l’observatoire', 'Les salles sont vues de dessus, avec le nord en haut.', (6, 23.8, 24, 33.2), [5, 6, 7]),
    ('Jusqu’au vaisseau', 'De nouveau vu de côté. Le couloir remonte vers la gauche.', (0, 0, 18.2, 11.5), [1, 2, 3, 4]),
]
