"""Masser. Le nord est en haut partout : le vaisseau au sud, puis la crête, puis l'observatoire sous le cratère.
La porte enterrée est au pied de la crête, le couloir descend vers le nord et débouche au sud de la grande salle."""
from carte import *

ID = 'act-iv--ash-under-a-blue-world'
CENDRE, ROCHE, NUIT, LAITON = '#e0c3a4', '#cbb28c', '#8f7a63', '#d9b878'

# ---------- Dehors, entre le vaisseau et le cratère ----------
d = Carte('Dehors', 15, 18, graine=13, exterieur=True)
bord = lambda x: 4.6 + .28 * math.sin(x * .9) + .12 * math.sin(x * 2.3)
pied = lambda x: 8.3 + .22 * math.sin(x * .8 + 1) + .1 * math.sin(x * 2.1)
xs = [i * .25 for i in range(-2, 63)]
d.forme(rect(-1, -1, 17, 20), CENDRE, 0)
d.forme(Polygon([(-1, -1), (16, -1)] + [(x, bord(x)) for x in reversed(xs)]), NUIT, 0, opacite=.75)
d.forme(Polygon([(x, bord(x)) for x in xs] + [(x, pied(x)) for x in reversed(xs)]), ROCHE, 0)
d.falaise([(x, bord(x)) for x in xs], -1, .9)
d.trait([(x, pied(x)) for x in xs], 2.4)
for x, y, r in ((.8, 6.2, .35), (2.6, 7.4, .3), (8.8, 5.5, .35), (10.4, 6.9, .3), (13.6, 5.8, .4), (12.6, 7.5, .3)): d.rocher(x, y, r)
for x, y, r in ((3.3, 9, .42), (4.3, 9.4, .3), (5.2, 9, .45), (6.2, 9.45, .32), (7, 9.05, .4), (4.7, 8.6, .3), (6.1, 8.7, .3)): d.rocher(x, y, r)
d.nom(7.5, 1.7, 'Le cratère', 28); d.texte(7.5, 2.6, 'le sol tombe à pic', 23, italique=True)
d.nom(11, 6.2, 'La crête', 27)
d.texte(2.0, 9.9, 'éboulis', 23, italique=True)
d.nom(4.6, 6.5, 'Vedran', 25, mj=True); d.trait([(4.6, 6), (4.6, 4.2)], 3, ROUGE, '8 7', mj=True); d.fleche(4.6, 4.2, 4.6, 3.5, ROUGE, mj=True)
# la porte, sous la cendre
d.forme(rect(10.3, 8.55, 2, .5), '#6b5232', 2.4, mj=True)
d.nom(11.3, 9.75, 'Porte sous\nla cendre', 25, mj=True)
# empreintes
def pas(pts, e, t):
    l = LineString(pts)
    for i in range(int(l.length / e)):
        p, q = l.interpolate(i * e), l.interpolate(i * e + .05)
        a = math.atan2(q.y - p.y, q.x - p.x); s = .16 * t * (1 if i % 2 else -1)
        d.forme(affinity.rotate(affinity.scale(cercle(p.x - s * math.sin(a), p.y + s * math.cos(a), .12), 1.4 * t, .7 * t), a, use_radians=True), '#5e4c35', 0)
pas([(8.6, 13.4), (7.6, 11.6), (5.9, 10)], .55, 1.1)
pas([(9.3, 13.2), (8.2, 11.4), (6.6, 10)], .42, .65)
d.texte(10.9, 12.5, 'empreintes', 23, italique=True)
# le vaisseau
X, Y = 6.6, 15.2
co = Polygon([(X + a, Y + b) for a, b in ((-4.6, 0), (-3.4, -.8), (-1.8, -1.2), (.8, -1.3), (3.4, -1.1), (4.2, -.65), (4.2, .65), (3.4, 1.1), (.8, 1.3), (-1.8, 1.2), (-3.4, .8))])
for q in (1, -1):
    d.forme(poly((X + 3.2, Y - q * .9), (X + 5.4, Y - q * 1.6), (X + 5, Y - q * .9), (X + 4.2, Y - q * .55)), '#b98c47', 1.8)
d.forme(co, '#d3ab62', 2.8); d.forme(co.buffer(-.28), '#ecd9ac', 1.4)
d.nom(X, Y, 'L’Espoir de Cyrodiil', 25)
d.forme(rect(X + .1, Y - 2.15, .7, .95), '#b98c47', 1.8)
d.texte(X - 1.6, Y - 1.85, 'passerelle', 22, italique=True)
d.nom(7.5, 17.3, 'Plaine de cendre', 26)

# ---------- Le couloir (1 case = 1 m) ----------
k = Carte('Le couloir', 11, 16.5, echelle='1 case = 1 m', graine=4)
k.salle(rect(4, -1, 3, 15.4))
for y in (3, 7.6, 11.2):
    k.forme(rect(4.06, y, 2.88, 1.3), '#5b4a37', 2); k.forme(rect(4.35, y + .28, 2.3, .78), ENCRE, 0)
    k.nom(8.5, y + .65, 'Fosse', 22)
k.porte(5.5, 14.65, 'h', 2, 'double'); k.fleche(5.5, 15.9, 5.5, 15.1)
k.nom(8.4, 15.3, 'Porte aux\ndeux lunes', 21)
k.fleche(5.5, 2.2, 5.5, .8); k.texte(9.1, 1.3, 'la grande salle', 20, italique=True)
for x in (4.65, 6.15): k.ennemi(x, 10, 'G', mj=False)
k.fleche(5.5, 9.9, 5.5, 9.2, ROUGE); k.fleche(5.5, 10.1, 5.5, 10.9, ROUGE)
k.trait([(6.93, 9.3), (6.7, 9.55), (6.86, 9.8), (6.7, 10.05), (6.86, 10.3), (6.7, 10.5)], 3.2, '#6b5232', amp=0); k.forme(cercle(6.95, 9.25, .1), ENCRE, 1)
k.texte(8.6, 9.75, 'chaîne', 21, italique=True); k.trait([(7.75, 9.8), (7.1, 9.85)], 1.6, amp=0)
k.texte(2.1, 9.6, 'deux gardes', 21, ROUGE, italique=True)
k.texte(2.1, 5.4, 'ça descend', 20, italique=True); k.fleche(2.1, 5, 2.1, 4)

# ---------- La grande salle (1 case = 2 m) ----------
o = Carte('La grande salle', 16, 13.5, echelle='1 case = 2 m', graine=9)
A, B = 8, 6
o.salle(cercle(A, B, 5)); o.salle(rect(7.2, 10.6, 1.6, 4)); o.fleche(8, 12.8, 8, 11.6); o.texte(10.55, 12.3, 'le couloir', 23, italique=True)
o.salle(rect(-1, 4.6, 3.6, 2.8)); o.porte(2.85, B, 'v', .8)
o.salle(rect(13.4, 4.6, 3.6, 2.8)); o.porte(13.15, B, 'v', 1.8, 'ouverte')
for y in (5.1, 6.9): o.cristal(12.75, y, .3)
o.nom(1.6, 3.05, 'Porte\nbasse', 23); o.nom(14.5, 3.75, 'Arche', 23)
o.texte(1.4, 8.2, 'dortoir', 23, ROUGE, italique=True, mj=True); o.texte(14.6, 8.2, 'serre', 23, ROUGE, italique=True, mj=True)
# l'instrument : de grands cercles suspendus au-dessus des marches, qui descendent vers le nord
for r, l in ((3.35, 11), (2.9, 7)):
    o._add(f'<circle cx="{A * C}" cy="{B * C}" r="{r * C}" fill="none" stroke="{ENCRE}" stroke-width="{l + 3}"/><circle cx="{A * C}" cy="{B * C}" r="{r * C}" fill="none" stroke="{LAITON}" stroke-width="{l}"/>')
for a in (28, 152, 208, 332):
    a = math.radians(a)
    o.trait([(A + 3.05 * math.cos(a), B + 3.05 * math.sin(a)), (A + 4.3 * math.cos(a), B + 4.3 * math.sin(a))], 7, ENCRE, amp=0)
    o.trait([(A + 3.05 * math.cos(a), B + 3.05 * math.sin(a)), (A + 4.3 * math.cos(a), B + 4.3 * math.sin(a))], 4, LAITON, amp=0)
for i in range(9):
    t = i / 8; w = .7 - .2 * t
    o.trait([(A - w, 7.6 - 2.5 * t), (A + w, 7.6 - 2.5 * t)], 1.8, amp=0)
o.porte(A, 4.45, 'h', 1, 'ronde')
o.texte(8, 8.35, 'marches', 23, italique=True)
o.nom(A, 1.75, 'Porte ronde', 25); o.trait([(A, 2.15), (A, 3.85)], 1.6)
o.nom(A, 10, 'L’instrument', 24)

# ---------- Le dortoir ----------
h = Carte('Le dortoir', 14, 10.6, graine=3)
h.salle(rect(1, 1, 10, 8.6)); h.porte(11.25, 5.3, 'v', .9); h.salle(rect(11.5, 4.6, 4, 1.4)); h.fleche(11.7, 5.3, 13, 5.3)
h.texte(12.65, 3.1, 'la grande\nsalle', 21, italique=True)
petits = {(0, 3), (0, 8), (1, 6), (2, 2), (3, 1), (3, 7), (3, 4)}
for r, y in enumerate((1.15, 2.4, 7.05, 8.3)):
    for i in range(10):
        x = 2.15 + i * .87; q = 1.1 * (.62 if (r, i) in petits else 1)
        cx = x + .26
        h.trait([(cx, y), (cx, y + 1.1)], 1.6, amp=0)
        h.forme(affinity.scale(cercle(cx, y + .55, 1), .29, q * .4), '#d9c59a', 1.6)
        for k_ in (-.1, .1): h.trait([(cx + k_, y + .55 - q * .24), (cx + k_, y + .55 + q * .24)], 1, amp=0)
h.forme(rect(1.03, 3.7, .32, 3.2), '#c98f63', 1.8); h.texte(2.55, 6.3, 'fresque', 22, italique=True)
h.nom(2.95, 5.25, 'Jazhira', 25, mj=True)
h.texte(5.9, 4.25, 'hamacs', 22, italique=True)
h.forme(rect(9.9, 4.05, .3, .3), '#6b5232', 2); h.texte(7.75, 5.9, 'marques de taille\ndes enfants', 21, italique=True); h.trait([(9.1, 5.45), (9.95, 4.45)], 1.6)

# ---------- La serre ----------
g = Carte('La serre', 14, 10.6, graine=6)
g.salle(unary_union([rect(3, 1, 6, 8.6), cercle(9, 5.3, 4.3)])); g.porte(2.75, 5.3, 'v', 2.2, 'ouverte'); g.salle(rect(-1, 4.2, 3.5, 2.2)); g.fleche(2.1, 5.3, .6, 5.3)
g.texte(1.3, 2.7, 'la grande\nsalle', 21, italique=True); g.texte(1.4, 7.3, 'arche', 21, italique=True)
for i in range(8):
    g.cristal(3.5 + i * .8, 1.6 + .1 * (i % 2), .45 + .08 * (i % 3)); g.cristal(3.5 + i * .8, 9 - .1 * (i % 2), .45 + .08 * (i % 2))
for a in range(-60, 61, 15):
    a = math.radians(a); g.cristal(9 + 3.75 * math.cos(a), 5.3 + 3.75 * math.sin(a), .5)
for y in (3, 6.9):
    for x in (4, 6.6, 9.2):
        g.forme(rect(x, y, 2, .8), '#8a6f4e', 2)
        for j in range(4): g.trait([(x + .3 + j * .45, y + .2), (x + .35 + j * .45, y + .6)], 1.4, '#e8dabb', amp=0)
for y in (4.85, 5.25):
    for x in (10, 10.4, 10.8, 11.2, 11.6): g.forme(rect(x, y, .2, .24), '#b8ad97', 1.4)
g.texte(10.9, 4.35, 'tombes', 22, italique=True)
g.nom(7.2, 4.75, 'Bacs de terre', 25); g.texte(7.4, 5.85, 'cristaux de sucrelune', 22, italique=True); g.fleche(10.6, 5.85, 11.9, 5.75)

PLANS = [
    dict(cle='dehors', carte=d, titre='De l’Espoir de Cyrodiil au cratère', phrase='Le groupe part du vaisseau, en bas, et suit les empreintes vers la crête. La flèche rouge montre où Vedran va s’envoler.'),
    dict(cle='couloir', carte=k, titre='Le couloir des gardes morts', phrase='On entre par la porte, en bas, et on descend vers la grande salle. Les deux gardes marchent entre la première fosse et la deuxième, à côté de la chaîne d’alarme.'),
    dict(cle='salle', carte=o, titre='La grande salle de l’observatoire', phrase='On arrive par le couloir, en bas. Les marches passent sous l’instrument et s’arrêtent devant la porte ronde.'),
    dict(cle='dortoir', carte=h, titre='Le dortoir', phrase='On entre à droite, par la porte basse. Jazhira est assise tout au fond, sous la fresque.'),
    dict(cle='serre', carte=g, titre='La serre', phrase='On entre à gauche, par l’arche. Les cristaux couvrent tous les murs, et les tombes sont au fond.'),
]
