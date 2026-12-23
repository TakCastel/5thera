from carte import *

# 1 case = 2 m : le couloir de 30 m et la salle de 20 m tiennent ainsi sur la même planche.
from carte import _lines

ID = 'act-iv--ash-under-a-blue-world'
c = Carte('L’observatoire enterré sous le cratère', 32, 29.5, echelle='1 case = 2 m', graine=13)
CENDRE, PIERRE, LAITON, VERRE = '#ddcbab', '#d8c8a2', '#d9b878', '#c6dbe0'
X, Y = 16, 6.2


def lune(x, y, r, phase, mj=False):
    """phase : 0 nouvelle (sombre) à 1 pleine (claire) ; croissant entre les deux."""
    c.forme(cercle(x, y, r), ENCRE if phase < 1 else SOL, 1.4, mj=mj)
    if 0 < phase < 1:
        c.forme(cercle(x, y, r).difference(cercle(x - r * 2 * phase, y, r)), SOL, 0, mj=mj)


def pas(pts, taille=1.0, ecart=.42):
    """Traces de pas le long d'un chemin."""
    l = LineString(pts)
    n = int(l.length / ecart)
    for i in range(n):
        a, b = l.interpolate(i * ecart), l.interpolate(i * ecart + .05)
        t = math.atan2(b.y - a.y, b.x - a.x)
        s = .11 * taille * (1 if i % 2 else -1)
        g = affinity.rotate(affinity.scale(cercle(a.x - s * math.sin(t), a.y + s * math.cos(t), .1), 1.1 * taille, .55 * taille), t, use_radians=True)
        c.forme(g, '#6d5a3f', 0)


def encart(x, y, w, h, titre):
    c.forme(rect(x + .12, y + .12, w, h), ENCRE, 0, opacite=.2)
    c.forme(rect(x, y, w, h), '#efe3c4', 2.2)
    c.forme(rect(x + .12, y + .12, w - .24, h - .24), 'none', 1)
    c.texte(x + w / 2, y + .6, titre, 16, italique=True)


# --- 5. L'observatoire ---
c.salle(cercle(X, Y, 5))
c.forme(cercle(X, Y, 4.55), 'none', 1.1, '#8a7447')
for i in range(24):
    a = math.pi * i / 12
    c.trait([(X + 4.55 * math.cos(a), Y + 4.55 * math.sin(a)), (X + 4.98 * math.cos(a), Y + 4.98 * math.sin(a))], 1, '#8a7447', amp=0)
for r, f in ((1.75, PIERRE), (1.4, SOL), (1.25, LAITON), (.98, SOL)):
    c.forme(cercle(X, Y, r), f, 1.8)
c.escalier(X - .5, Y + .0, 1, 1.35, 'v')
c.forme(rect(X - .62, Y - .3, 1.24, .26), PIERRE, 2.4)
for a, r in ((200, 3.1), (318, 2.7), (22, 2.9), (150, 2.5)):
    a = math.radians(a)
    c.trait([(X + 1.3 * math.cos(a), Y + 1.3 * math.sin(a)), (X + r * math.cos(a), Y + r * math.sin(a))], 5, amp=0)
    c.trait([(X + 1.3 * math.cos(a), Y + 1.3 * math.sin(a)), (X + r * math.cos(a), Y + r * math.sin(a))], 2.4, LAITON, amp=0)
    c.forme(cercle(X + r * math.cos(a), Y + r * math.sin(a), .22), LAITON, 1.6)
for a in (48, 132, 212, 328):
    a = math.radians(a)
    g = affinity.rotate(rect(X + 3.95 * math.cos(a) - .22, Y + 3.95 * math.sin(a) - .7, .44, 1.4), a, use_radians=True)
    c.forme(g, '#d9c59a', 1.7)
c.numero(X - 3.8, Y + .9, 5)
c.trait([(X + .62, Y - .17), (X + 2.05, Y + 1.5)], 1.4, amp=0); c.numero(X + 2.3, Y + 1.8, 8)
c.forme(cercle(X, Y - 2.45, 2.1), VERRE, 0, mj=True, opacite=.45)
for i in range(0, 40, 2):
    a = [2 * math.pi * k / 40 for k in (i, i + 1)]
    c.trait([(X + 2.1 * math.cos(q), Y - 2.45 + 2.1 * math.sin(q)) for q in a], 2.6, ROUGE, mj=True, amp=0)
c.numero(X, Y - 3.5, 9, mj=True); c.texte(X, Y - 2.6, 'puits, sous le sol', 13, ROUGE, italique=True, mj=True)

# --- 6. Le dortoir ---
c.salle(poly((5.1, 4.2), (10.5, 4.2), (10.5, 8.2), (5.1, 8.2), (4.5, 7.4), (4.5, 5)))
c.porte(10.75, Y, 'v', .6)
for i in range(10):
    for y, s in ((4.35, 1), (8.05, -1)):
        x = 5.3 + i * .5
        petit = i in (3, 6)
        for k in (0, 1):
            h = .4 if petit else .62
            a, b = y + s * k * .72, y + s * (k * .72 + h)
            g = Polygon([(x - .03, a), (x + .1, (a + b) / 2 - .1), (x + .03, b), (x + .25, b), (x + .32, (a + b) / 2), (x + .25, a)])
            c.forme(g, '#e3d3ab', 1.1, mj=True)
c.forme(rect(4.5, 5.15, .22, 2.1), '#c98f63', 1.6, mj=True)
c.texte(3.2, 6.2, 'fresque', 13, ROUGE, italique=True, mj=True)
c.ennemi(5.35, 6.2, 'J'); c.numero(9.7, 6.2, 6)
c.texte(7.6, 3, 'dortoir', 15, ROUGE, italique=True, mj=True)

# --- 7. La serre ---
c.salle(unary_union([rect(21.5, 4.2, 3, 4), cercle(24.5, 6.2, 2)]))
c.porte(21.25, Y, 'v', 1.7, 'ouverte')
for x in (22.4, 23.7):
    c.table(x, 5.35, .9, .5); c.table(x, 6.55, .9, .5)
    for k in range(3):
        c.trait([(x + .2 + k * .25, 5.42), (x + .2 + k * .25, 5.78)], 1, '#8a7447', amp=0)
        c.trait([(x + .2 + k * .25, 6.62), (x + .2 + k * .25, 6.98)], 1, '#8a7447', amp=0)
for y in (5.1, 7.35):
    c.cristal(21.95, y - .1, .3)
for i in range(6):
    c.cristal(22.3 + i * .42, 4.6 + .1 * (i % 2), .27 + .05 * (i % 3), mj=True)
    c.cristal(22.3 + i * .42, 7.8 - .1 * (i % 2), .27 + .05 * (i % 2), mj=True)
for a in (-62, -38, -14, 14, 38, 62):
    a = math.radians(a)
    c.cristal(24.5 + 1.62 * math.cos(a), 6.2 + 1.62 * math.sin(a), .34, mj=True)
c.numero(25.1, 6.2, 7); c.texte(24.2, 3, 'serre', 15, ROUGE, italique=True, mj=True)

# --- 4. Le couloir et ses fosses ---
c.salle(rect(15.25, 11.1, 1.5, 14.1))
for y in (13.6, 17.5, 21.4):
    c.forme(rect(15.27, y, 1.46, 1.2), '#5b4a37', 2)
    for k in range(6):
        c.trait([(15.35 + k * .25, y + .08), (15.35 + k * .25, y + .3 + .06 * (k % 2))], 1.2, SOL, amp=0)
    c.forme(rect(15.5, y + .38, 1, .7), ENCRE, 0)
c.ennemi(16, 20.1, 'G'); c.ennemi(16, 16.1, 'G'); c.numero(16, 12.3, 4)
c.fleche(16, 24.4, 16, 23.2)

# --- 2. La crête ---
nord = lambda x: 24.15 + .25 * math.sin(x * .9) + .12 * math.sin(x * 2.3)
sud = lambda x: 25.78 + .07 * math.sin(x * 1.7)
for x0, x1 in ((0, 15.1), (16.9, 32)):
    if x0:
        nord_ = lambda x: nord(x) + max(0, .5 - .2 * (x - 17))
    else:
        nord_ = nord
    xs = [x0 + (x1 - x0) * i / 30 for i in range(31)]
    c.forme(Polygon([(x, nord_(x)) for x in xs] + [(x, sud(x)) for x in reversed(xs)]), '#cdb98f', 2.2)
    if x0:
        xs = [x for x in xs if x > 18]
    c.falaise([(x, nord_(x)) for x in xs if not 14.2 < x < 17], -1, .75)
    for i in range(16):
        x = x0 + (x1 - x0) * (i + .5) / 16
        if min(abs(x - 9.3), abs(x - 5.3)) > .75:
            c.rocher(x, 25.05 + c.r.uniform(-.25, .3), c.r.uniform(.18, .34))
c.numero(9.3, 24.95, 2)
c.texte(6.2, 22.75, 'intérieur du cratère, le vide', 14, italique=True)
c.trait([(5.2, 24.7), (4.6, 23.9), (3.7, 23.3), (2.5, 21.9)], 2.8, ROUGE, '7 6', mj=True); c.fleche(2.7, 22.1, 2.3, 21.6, ROUGE, mj=True)
c.ennemi(5.3, 24.95, 'V')

# --- 1. La plaine de cendre ---
c.forme(rect(0, 25.75, 32, 3.75), CENDRE, 2.2, dessous=True)
c.forme(rect(15.25, 25.1, 1.5, .8), CENDRE, 0, dessous=True)
c.porte(16, 25.35, 'h', 1.5, 'double'); c.numero(14.3, 26.45, 3)
for _ in range(80):
    x, y = c.r.uniform(.3, 31.3), c.r.uniform(26.1, 29.3)
    c.trait([(x, y), (x + c.r.uniform(.2, .6), y + .04)], 1, '#a58d65', amp=.02, dessous=True)
for x, y, r in ((13.5, 28.5, .55), (20.3, 28.7, .6), (23.4, 26.5, .3), (29.6, 27.1, .75), (31, 28.9, .4), (1.2, 26.6, .4)):
    c.forme(affinity.scale(cercle(x, y, r), 1, .7), '#cdb98f', 1.5)
    c.forme(affinity.scale(cercle(x + .06, y + .05, r * .66), 1, .7), '#b89f73', 1)
# le vaisseau
coque = Polygon([(1.7, 27.6), (2.6, 27.0), (3.9, 26.72), (6, 26.65), (8.2, 26.78), (9, 27.05), (9.1, 27.6), (9, 28.15), (8.2, 28.42), (6, 28.55), (3.9, 28.48), (2.6, 28.2)])
c.forme(affinity.translate(coque, .15, .25), ENCRE, 0, opacite=.22)
for q in (1, -1):
    c.forme(poly((8.2, 27.6 - q * .75), (9.9, 27.6 - q * 1.15), (9.6, 27.6 - q * .7), (9.05, 27.6 - q * .5)), '#b98c47', 1.8)
c.forme(coque, '#d3ab62', 2.8)
pont = coque.buffer(-.2)
c.forme(pont, '#ecd9ac', 1.4)
for y in (27.1, 27.35, 27.85, 28.1):
    for l in _lines(LineString([(1, y), (10, y)]).intersection(pont)):
        c.trait(list(l.coords), 1, '#a58d65', amp=0)
c.forme(poly((2.3, 27.6), (2.95, 27.2), (3.5, 27.15), (3.5, 28.05), (2.95, 28)), '#d9c59a', 1.6)
c.forme(cercle(6, 27.6, .3), '#bfe0e6', 1.8)
for x in (4.2, 7.4):
    c.forme(rect(x, 27.42, .4, .36), ENCRE, 1)
c.texte(5.6, 29.05, 'L’Espoir de Cyrodiil', 15, italique=True)
c.numero(11, 28.5, 1)
pas([(29.8, 29.3), (26, 28.2), (22, 27.4), (19, 26.6), (16.6, 26.2)], 1.15)
pas([(29.8, 28.9), (26, 27.8), (22, 27), (19, 26.25), (17, 26)], .6, .3)
c.texte(24, 28.75, 'traces de pas très anciennes', 14, italique=True)

# --- Encart : le couloir vu de côté ---
encart(1, 12.4, 12, 7.6, 'Le couloir vu de côté')
sol_ = lambda x: 15.7 + (x - 2.4) * .19
g = [(2.4, sol_(2.4) - 1.1), (2.4, sol_(2.4))]
for x in (4.4, 6.9, 9.4):
    g += [(x, sol_(x)), (x, sol_(x) + 1.45), (x + .8, sol_(x) + 1.45), (x + .8, sol_(x + .8))]
g += [(12.2, sol_(12.2)), (12.2, sol_(12.2) - 1.1)]
G = Polygon(g)
vus, ETIQ = [], [(2.5, 16.85), *((x + d, sol_(x) + 1.95) for x in (4.8, 7.3, 9.8) for d in (-.3, .3)), *((x, 18.9) for x in (10.5, 11.4, 12.3))]
for _ in range(700):
    x, y, t = c.r.uniform(1.5, 12.5), c.r.uniform(13.7, 19.5), c.r.uniform(0, 3.1)
    l = LineString([(x - .17 * math.cos(t), y - .17 * math.sin(t)), (x + .17 * math.cos(t), y + .17 * math.sin(t))])
    if .13 < l.distance(G) < .5 and all(l.distance(o) > .16 for o in vus) and not any(l.distance(Point(*q)) < .55 for q in ETIQ):
        vus.append(l)
        for k in (-.1, 0, .1):
            c.trait([(px - k * math.sin(t), py + k * math.cos(t)) for px, py in l.coords], 1.1, amp=0)
c.forme(G, SOL, 3.4)
c.trait([(2.4, sol_(2.4) - 1.05), (2.4, sol_(2.4))], 7, amp=0)
for x in (6, 8.6):
    y = sol_(x)
    c.trait([(x, y - .1), (x, y - .5)], 4, ROUGE, mj=True, amp=0); c.forme(cercle(x, y - .68, .14), SOL, 2, ROUGE, mj=True)
for x in (4.8, 7.3, 9.8):
    c.texte(x, sol_(x) + 2.0, 'fosse', 13, italique=True)
c.texte(2.5, 16.85, 'porte', 13, italique=True); c.texte(11.4, 18.9, 'observatoire', 13, italique=True); c.fleche(11.2, sol_(11.2) - .5, 12, sol_(12) - .5)

# --- Encart : les deux portes ---
encart(19, 12.4, 12, 7.6, 'Les deux portes, vues de face')
c.forme(rect(20.6, 14.4, 3, 3.6), PIERRE, 3)
c.trait([(22.1, 14.4), (22.1, 18)], 2, amp=0)
c.forme(rect(20.8, 14.6, 2.6, 3.2), 'none', 1.1)
c.forme(cercle(21.7, 15.7, .72), '#cf8f72', 2); c.forme(cercle(22.75, 16.6, .42), SOL, 2)
for x, y, r in ((21.45, 15.5, .15), (21.95, 15.95, .11), (21.6, 16.1, .08), (22.7, 16.5, .08)):
    c.forme(cercle(x, y, r), 'none', 1.1)
c.forme(Polygon([(19.5, 18.1), (20.4, 17.7), (21.4, 17.35), (22.4, 17.55), (23.3, 17.3), (24.2, 17.8), (24.7, 18.1)]), CENDRE, 1.8)
c.texte(22.1, 18.75, 'sous la cendre', 14, italique=True); c.numero(20, 14.9, 3)
for r, f in ((2, PIERRE), (1.62, SOL), (1.24, PIERRE), (.82, LAITON)):
    c.forme(cercle(27.8, 16.2, r), f, 2)
for i in range(8):
    a = math.pi * i / 4
    lune(27.8 + 1.81 * math.cos(a), 16.2 + 1.81 * math.sin(a), .15, (0, .25, .5, .75, 1, .75, .5, .25)[i])
    lune(27.8 + 1.03 * math.cos(a + .39), 16.2 + 1.03 * math.sin(a + .39), .13, (1, .75, .5, .25, 0, .25, .5, .75)[i])
for i in range(16):
    a = math.pi * i / 8
    c.trait([(27.8 + 1.3 * math.cos(a), 16.2 + 1.3 * math.sin(a)), (27.8 + 1.55 * math.cos(a), 16.2 + 1.55 * math.sin(a))], 1.3, amp=0)
c.texte(27.8, 18.75, 'au centre de la salle', 14, italique=True); c.numero(25.4, 14.9, 8)

LEGENDE = [
    (1, 'La plaine de cendre', 'Le vaisseau est posé ici, en plein vide. Des traces de pas vieilles de plusieurs siècles, dont des pieds d’enfants, mènent vers le nord et la porte.', False),
    (2, 'Le rebord du cratère', 'Une longue crête de roche. À l’ouest de la porte, le sol tombe vers l’intérieur du cratère : c’est là que Vedran décolle et dérive.', False),
    (3, 'La porte sous la cendre', 'Trois mètres de large, décorée de deux lunes. Le fragment l’ouvre aussitôt, mais l’archimage Vaelion voit la lumière depuis son navire. Dégagée à la main, elle coûte un cran d’air et personne ne la remarque.', False),
    (4, 'Le couloir en pente', 'Trente mètres vers le nord, coupés par trois fosses qu’il faut sauter. Deux gardes morts font leur ronde entre la première et la troisième. Leur mot de passe est « Relève ».', False),
    (5, 'L’observatoire', 'Une salle ronde de vingt mètres sous une coupole. Quand on termine la mesure de l’instrument central, il montre Nirn, le Numidium et le navire de Vaelion.', False),
    (6, 'Le dortoir', 'Derrière une porte très basse, à l’ouest. Quarante hamacs, et le fantôme de Jazhira assis sous la fresque du fond. Pas d’autre issue.', False),
    (7, 'La serre', 'Derrière l’arche, à l’est. Les cristaux de sucrelune rendent 2 crans d’air, mais ceux qui respirent cet air testent leur Sang-froid DD 13. Pas d’autre issue.', False),
    (8, 'La porte ronde', 'En bas de quelques marches, sous l’instrument. Si l’on aligne ses anneaux, on pourra la refermer derrière soi. Si on la force, elle reste ouverte.', False),
    (9, 'Le haut du puits', 'Juste derrière la porte ronde, sous le sol de l’observatoire. C’est le début du plan du scénario 14.', True),
]
SIGNES = 'G : garde mort au casque vide. J : le fantôme de Jazhira. V : l’endroit où Vedran, l’un des compagnons du groupe, glisse, avec sa dérive en pointillé rouge. Rond en pointillé : le puits, sous le sol de l’observatoire. Les noms du dortoir et de la serre, les hamacs et les cristaux n’apparaissent pas sur le plan des joueurs.'
