from gros import *
from gros import _lines

ID = 'act-iii--course-to-the-stars'


class Vaisseau(CarteTel):
    """Un navire n'a pas de nord : la flèche montre l'avant."""

    def svg(self, joueurs=False, **k):
        return super().svg(joueurs, **k).replace('>N</text>', '>avant</text>')


c = Vaisseau('L’Espoir de Cyrodiil', 26, 24.4, echelle='1 case = 1,5 m environ', graine=5)
LAITON, LAITON2, NEUF, PONT, PLANCHER = '#d3ab62', '#b98c47', '#f0d99a', '#ecd9ac', '#f6edd6'
BOIS, VERRE, BLEU = '#d9c59a', '#a9d8e2', '#2f7f96'
A, B = 6.5, 19.5                   # axes des deux niveaux
Y0, Y1, DEMI, PAS = 1.2, 22.2, 4.1, 1.42


def demi(y):
    t = (y - Y0) / (Y1 - Y0)
    if t <= 0 or t > 1:
        return 0
    return DEMI * math.sin(math.pi / 2 * min(1, t / .3)) ** .8 * (1 - .35 * max(0, (t - .75) / .25) ** 2)


def coque(x):
    ys = [Y0 + (Y1 - Y0) * (i / 80) ** 1.2 for i in range(81)]
    return Polygon([(x - demi(y), y) for y in ys] + [(x + demi(y), y) for y in reversed(ys)])


def navire(x):
    """Coque, ailerons et plaques de métal."""
    g = coque(x)
    for s in (-1, 1):
        c.forme(poly((x + s * 3.6, 18.9), (x + s * 5, 21.6), (x + s * 5, 23.3), (x + s * 2.7, 22)), LAITON2, 2.4)
    c.forme(g, LAITON, 4)
    dedans = g.buffer(-.45)
    y = Y1 - PAS
    while y > Y0 + 2:
        for s in (-1, 1):
            c.trait([(x + s * (demi(y) - .5), y), (x + s * demi(y), y)], 1.6, amp=0)
        y -= PAS
    return g, dedans


def trappe(x, y, ouverte=True):
    if ouverte:
        c.forme(rect(x - .6, y - .6, 1.2, 1.2), LAITON2, 2.6)
        c.forme(rect(x - .44, y - .44, .88, .88), '#4a3b2a', 2)
    else:
        c.forme(rect(x - .5, y - .6, 1, 1.2), BOIS, 1.8)
    for k in (-.2, .2):
        c.trait([(x + k, y - .44), (x + k, y + .44)], 3, LAITON if ouverte else '#7a5a33', amp=0)
    for k in (-.3, -.1, .1, .3):
        c.trait([(x - .2, y + k), (x + .2, y + k)], 2.4, LAITON if ouverte else '#7a5a33', amp=0)


# ================= LE PONT =================
c.texte(A, .4, 'Niveau du haut : le pont', 21, italique=True)
g1, d1 = navire(A)
c.forme(d1, PONT, 3)
for k in range(-3, 4):
    for l in _lines(LineString([(A + k, 0), (A + k, 24)]).intersection(d1.buffer(-.05))):
        c.trait(list(l.coords), 1, '#c9b27c', amp=0)
# plaques de verre
for s in (-1, 1):
    for a, b in ((8.0, 10.2), (11.2, 13.7), (17.2, 19.6)):
        l = LineString([(A + s * (demi(a + (b - a) * i / 8) - .62), a + (b - a) * i / 8) for i in range(9)])
        c.forme(l.buffer(.15, cap_style='flat'), VERRE, 2.2, BLEU)
# passerelle, flanc gauche
c.forme(rect(1.0, 14.75, 2.0, 1.0), '#d8bd83', 2.4)
for k in range(1, 6):
    c.trait([(1.0 + .33 * k, 14.75), (1.0 + .33 * k, 15.75)], 1.2, amp=0)
c.fleche(2.7, 15.25, .5, 15.25); c.texte(4.55, 16.35, 'passerelle', 20, italique=True)
# poste de barre
cab = poly((5.5, 3.6), (7.5, 3.6), (8.8, 5.1), (8.8, 7.4), (4.2, 7.4), (4.2, 5.1))
c.forme(cab, SOL, 4.5)
c.forme(rect(6, 7.25, 1, .3), PONT, 2)
c.forme(cercle(6.5, 4.5, .42), 'none', 3.4, '#7a5a33')
for a in range(0, 180, 45):
    t = math.radians(a)
    c.trait([(6.5 - .58 * math.cos(t), 4.5 - .58 * math.sin(t)), (6.5 + .58 * math.cos(t), 4.5 + .58 * math.sin(t))], 2.2, '#7a5a33', amp=0)
c.num(4.95, 6.05, 1); c.nom(6.95, 5.8, 'Poste\nde barre')
trappe(4.4, 9.1); c.num(5.65, 9.1, 3); c.nom(7.45, 8.85, 'Écoutille\navant')
c.num(5.35, 10.9, 6); c.nom(7.85, 10.9, 'Verre de garde')
c.forme(cercle(4.4, 12.6, .85), LAITON2, 3); c.forme(cercle(4.4, 12.6, .6), LAITON, 1.8); c.trait([(4.0, 12.6), (4.8, 12.6)], 4, amp=0)
c.num(5.85, 12.6, 4); c.nom(7.6, 12.35, 'Trappe\ndu cœur')
c.num(6.6, 15.25, 2, 1.25); c.nom(8.1, 15.25, 'Pont', 28)
trappe(4.4, 18.2); c.num(5.65, 18.2, 5); c.nom(7.45, 17.95, 'Écoutille\narrière')

# ================= LE NIVEAU DU BAS =================
c.texte(B, .4, 'Niveau du bas', 21, italique=True)
g2, d2 = navire(B)
c.forme(d2, LAITON2, 3)
dd = d2.buffer(-.08)
MUR = B - 2.25
s7 = dd.intersection(box(0, 4.1, 40, 9.9)); s10 = dd.intersection(box(0, 16.1, 40, 20.7))
s8 = dd.intersection(box(0, 10.3, MUR - .17, 15.7)); s9 = dd.intersection(box(MUR + .17, 10.3, 40, 15.7))
for s in (s7, s8, s9, s10):
    c.forme(s, PLANCHER, 5)
for y in (10.1, 15.9):           # la coursive débouche des deux côtés
    c.forme(rect(B - 3.4, y - .3, .85, .6), PLANCHER, 0)
c.forme(rect(MUR - .3, 13.75, .6, 1.1), PLANCHER, 0); c.forme(rect(MUR - .16, 13.75, .32, 1.1), LAITON, 2.4)


def hamac(x, y):
    c.trait([(x - .85, y), (x + .85, y)], 1.5, amp=0)
    c.forme(affinity.scale(cercle(x, y, .62), 1, .42), '#e9d3a6', 1.8)


for x, y in ((0, 5.05), (-1.25, 6.15), (1.25, 6.15), (-1.7, 7.3), (1.7, 7.3)):
    hamac(B + x, y)
trappe(B - 2.1, 8.75, False); c.num(B - .85, 8.75, 7); c.nom(B + 1.35, 8.75, 'Couchettes')
c.texte(B - 3.0, 12.0, 'Coursive', 21, gras=True, angle=-90); c.num(B - 3.0, 13.75, 8, 1)
hx, hy = B + 1.0, 12.5
c.forme(cercle(hx, hy, 1.45), VERRE, 0, opacite=.55); c.forme(cercle(hx, hy, 1.05), LAITON, 2.4); c.forme(cercle(hx, hy, .85), PLANCHER, 1.6)
c.cristal(hx, hy, .72)
c.num(B - 1.4, 11.0, 9); c.nom(B + 1.0, 15.05, 'Chambre du cœur')
trappe(B - 2.1, 18.2, False); c.num(B - .85, 18.2, 10); c.nom(B + 1.0, 18.2, 'Réserve')
c.caisse(B + 1.0, 16.5, .7); c.caisse(B + 1.85, 16.5, .7); c.tonneau(B + 3.05, 17); c.tonneau(B + 3.05, 17.65)
c.forme(rect(B - 1.55, 19.35, .7, .5), '#8b8f94', 2.4); c.texte(B + 1.1, 19.6, 'coffret de plomb', 20, italique=True)

# ================= SECRETS DU MJ : L'ATTAQUE =================
c.forme(poly((4.6, 23.55), (5.6, 23.2), (6.5, 23.45), (7.4, 23.1), (8.4, 23.5), (7.3, 23.75), (6.6, 24.1), (5.7, 23.7)), '#5a1a10', 2.4, ROUGE, mj=True)
c.texte(10.4, 23.75, 'Déchirure', 21, ROUGE, gras=True, mj=True)
c.trait([(6.5, 23.2), (6.4, 20.8), (5.1, 19.2)], 3.6, ROUGE, '9 7', mj=True); c.fleche(5.2, 19.3, 4.9, 18.95, ROUGE, mj=True)
c.pion(6.45, 20.9, 'K')
c.pion(8.9, 20.0, 'D'); c.pion(9.3, 16.7, 'D')
c.trait([(B - 2.6, 17.6), (B - 3.0, 16.7), (B - 3.0, 14.9)], 3.6, ROUGE, '9 7', mj=True); c.fleche(B - 3.0, 14.9, B - 2.5, 14.4, ROUGE, mj=True)
c.pion(B + 2.75, 18.75, 'D')
p7 = g1.difference(d1).intersection(box(A, Y1 - 7 * PAS, A + 9, Y1 - 6 * PAS))
c.forme(p7, ROUGE, 2.6, ROUGE, mj=True)
c.texte(11.85, 12.7, '7e\nplaque', 20, ROUGE, gras=True, mj=True)

LEGENDE = [
    (1, 'Le poste de barre', 'La petite cabine vitrée, à l’avant. On y tient la barre, avec la carte du ciel à côté de la roue.', False),
    (2, 'Le pont', 'À ciel ouvert, bordé d’une rambarde. On y tient les cordes et les amarres.', False),
    (3, 'L’écoutille avant', 'Une échelle descend aux couchettes.', False),
    (4, 'La trappe du cœur', 'Juste au-dessus de la chambre du cœur. Elle reste verrouillée pendant tout le voyage.', False),
    (5, 'L’écoutille arrière', 'Une échelle descend à la réserve. Au décollage, elle refuse de se fermer.', False),
    (6, 'Le verre de garde', 'Six plaques le long de la rambarde. Elles retiennent l’air autour du navire.', False),
    (7, 'Les couchettes', 'Des hamacs partout. On en sort par l’échelle ou par la coursive.', False),
    (8, 'La coursive', 'Un couloir d’un pas de large. Une personne suffit à le barrer.', False),
    (9, 'La chambre du cœur', 'La grosse pierre qui fait voler le navire. Les mages tissent leur sort autour. Une seule porte, sur la coursive.', False),
    (10, 'La réserve', 'Les vivres, les outils et le coffret de plomb du fragment.', False),
]
SIGNES = 'K : le kynreeve, l’officier daedra. D : les diablotins. Pointillé rouge : le chemin du kynreeve jusqu’à la porte du cœur. Plaque rouge : la septième en partant de l’arrière, celle qu’Helvion va redresser.'
CIRCULER = 'Le navire a deux niveaux. Pour aller du pont à la chambre du cœur, il faut descendre par une écoutille puis suivre la coursive.'
SCHEMA = schema(
    {'barre': (1, 0, 'Poste\nde barre'), 'pont': (1, 1, 'Le pont\n(départ)'), 'dech': (2, 0, 'Déchirure', True), 'sortie': (0, 0, 'Passerelle'),
     'couch': (0, 2, 'Couchettes'), 'res': (2, 2, 'Réserve'), 'cours': (1, 3, 'Coursive'), 'coeur': (1, 4, 'Chambre\ndu cœur')},
    [('barre', 'pont', 'porte'), ('sortie', 'pont', 'sortie'), ('dech', 'pont', 'kynreeve', True), ('pont', 'couch', 'écoutille\navant'),
     ('pont', 'res', 'écoutille\narrière'), ('couch', 'cours', ''), ('res', 'cours', ''), ('cours', 'coeur', 'porte')])
VUES = [
    ('En haut sur le pont', 'L’avant du navire est en haut de l’image. Deux écoutilles descendent au niveau du bas.', (0, -.1, 13, 24.4), [1, 2, 3, 4, 5, 6]),
    ('En bas sous le pont', 'Les deux échelles arrivent juste sous les écoutilles.', (13, -.1, 26, 24.4), [7, 8, 9, 10]),
]
