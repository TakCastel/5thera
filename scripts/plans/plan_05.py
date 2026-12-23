"""Val-aux-Gerbes, la Lanterne sourde et le col des bergers. Le nord est en haut partout.
Le hameau : champs à l'ouest, place à l'est, on arrive par le sud. L'auberge : la place est à l'ouest, la cour à l'est."""
from carte import *

ID = 'act-ii--quiet-work-and-sharp-teeth'
BLE = '#e3cf8a'
TOIT = '#d9b27f'


def champ(k, g, couleur='#b5a56a', pas=.42):
    """Un champ, avec ses sillons."""
    k.forme(g, BLE, 1.6, '#8a7447', dessous=True)
    x0, y0, x1, y1 = g.bounds
    y = y0 + pas
    while y < y1 - .1:
        for l in _lignes(LineString([(x0, y), (x1, y)]).intersection(g)):
            k.trait(l, 1.3, couleur, dessous=True)
        y += pas


def _lignes(g):
    return [list(l.coords) for l in ([g] if g.geom_type == 'LineString' else getattr(g, 'geoms', [])) if l.geom_type == 'LineString']


def marches(k, x, y, w, h):
    """Escalier dont le bas est à gauche (les marches se resserrent vers le bas)."""
    n = int(w / .3)
    for i in range(n + 1):
        e = h * .3 * (1 - i / n)
        k.trait([(x + w * i / n, y + e), (x + w * i / n, y + h - e)], 1.6, amp=.01)


def pillards(k, x, y, pas=.75):
    for dx, dy in ((0, 0), (-pas, -.55), (-pas, .55), (-2 * pas, -.3), (-2 * pas, .8)):
        k.ennemi(x + dx, y + dy, 'R' if (dx, dy) == (0, 0) else 'P')


# ---------- Le hameau (1 case = 4 m environ) ----------
h = Carte('Val-aux-Gerbes', 17, 18, graine=33, exterieur=True)
h.eau(LineString([(-1, 1.5), (18, 1.5)]).buffer(.42))
for g in (rect(4.3, 3.2, 4.9, 4.2), rect(4.3, 7.8, 4.9, 4), rect(4.3, 12.2, 4.9, 4.3)):
    champ(h, g)
h.trait([(6.6, 2.35), (7.6, 2.35)], 8); h.trait([(7.1, 1.95), (7.1, 2.9)], 6)          # vanne
h.route([(14.3, 18.5), (14.3, 10)], 1.1)
h.route([(14.3, 10), (12.4, 6.6)], .7); h.route([(14.3, 10), (12.2, 9.9)], .7); h.route([(14.3, 10), (12.6, 13.8)], .7); h.route([(14.3, 10), (15.2, 6.8)], .7)
h.forme(cercle(14.3, 10, 1.75), '#eadbb4', 2, '#6d5a3f')
h.puits(14.3, 9.55, .5)
h.batiment(rect(9.7, 2.9, 3, 1.5), TOIT)                                                 # étable
h.masque.append(rect(9.7, 5.3, 3, 2)); h.forme(rect(9.8, 5.42, 3, 2), ENCRE, 0, opacite=.25)
h.forme(rect(9.7, 5.3, 3, 2), TOIT, 2.4); h.forme(rect(9.95, 5.55, 2.5, 1.5), 'none', 1.4)  # toit plat
h.batiment(rect(9.7, 8.8, 2.6, 2), TOIT)
h.batiment(rect(9.7, 13, 3.1, 2.2), TOIT)
h.batiment(rect(14, 5, 2.4, 1.9), TOIT)
for g in (rect(14.9, 2.7, 1.6, 1.3), rect(15.3, 12.4, 1.4, 1.6), rect(15.5, 16.3, 1.3, 1.3), rect(10.2, 16.2, 1.8, 1.2)):
    h.batiment(g)
h.masque.append(rect(0, 9.1, 3.9, 1.7))
h.foret(poly((1.6, 3.6), (3.6, 3.4), (3.8, 16), (1.6, 17)), .85)
h.nom(2.3, 9.75, 'Petit bois', 25)
h.nom(6.75, 14.4, 'Champs', 28)
h.nom(11.2, 3.65, 'Étable', 25); h.nom(11.2, 6.3, 'Odran', 26); h.nom(11, 9.8, 'Orsel', 26); h.nom(11.25, 14.1, 'Grange', 25)
h.nom(15.2, 5.95, 'Mira', 26); h.nom(14.3, 10.95, 'Puits', 25)
h.nom(3.9, 2.55, 'Vanne', 25); h.texte(10.6, .62, 'canal, près de Sentinelle', 24, italique=True)
h.fleche(14.3, 17.5, 14.3, 16.5); h.texte(14.3, 15.7, 'le groupe', 24, italique=True)
h.falaise([(.3, 3.3), (.45, 9), (.3, 17.2)], 1, .3, mj=True)
h.texte(1, 5.6, 'ravin', 25, ROUGE, italique=True, angle=-90, mj=True)
pillards(h, 5.9, 10.2)
h.fleche(6.5, 10, 9.3, 7.2, ROUGE, mj=True)
h.nom(6.8, 8.6, 'Les pillards', 25, mj=True)

# ---------- Chez Odran, et la maison voisine ----------
o = Carte('Chez Odran', 15, 18, graine=14, exterieur=True)
champ(o, rect(-.5, -.5, 3.4, 19))
o.salle(rect(4.3, 1.2, 6.6, 3.6)); o.porte(8.6, 5.05, 'h', 1.4, 'ouverte')               # étable
o.salle(rect(4.3, 8, 6.6, 3.4)); o.porte(8.6, 7.75, 'h', 1.1, 'simple')                  # Odran
o.salle(rect(4.3, 13.6, 6.6, 3.4)); o.porte(11.15, 15.8, 'v', 1.1, 'simple')             # Orsel
o.forme(rect(4.5, 1.4, 3.4, .7), '#d9c59a', 1.8); o.texte(6.2, 2.6, 'mangeoire', 23, italique=True)
for x in (9.2, 10.1): o.trait([(x, 1.2), (x, 2.7)], 2.4)
o.paille(5.2, 4); o.paille(9.6, 3.6); o.paille(7, 4.3)
o.nom(6.5, 3.5, 'Étable', 26)
o.forme(rect(4.75, 1.5, .75, .5), ROUGE, 2, mj=True); o.trait([(5.1, 1.5), (5.1, .9)], 2.2, ROUGE, mj=True, amp=0); o.nom(5.9, .5, 'le coffret', 24, mj=True)
o.nom(7.6, 6.45, 'Cour', 27)
o.lit(4.5, 8.2); o.lit(5.5, 8.2); o.table(4.8, 10.4, 1.5, .7)
o.nom(8.6, 9, 'Maison\nd’Odran', 26)
o.echelle_(11.75, 9.4); o.texte(12.1, 9.4, 'échelle\ndu toit', 23, italique=True, ancre='start')
o.lit(4.5, 13.8); o.lit(5.4, 13.8)
for i in range(5): o.trait([(4.8 + i * .6, 16.05), (5.1 + i * .6, 16.7)], 5, '#6b5232')
o.forme(poly((4.6, 15.85), (7.6, 15.95), (7.7, 16.75), (4.6, 16.8)), '#6b5232', 2, opacite=.35)
o.nom(8.4, 14.2, 'Maison\ndes Orsel', 26); o.texte(9.2, 15.95, 'plancher\narraché', 23, italique=True)
o.fleche(12.1, 15.8, 13.9, 15.8); o.texte(13.2, 15.1, 'la place', 23, italique=True)
o.nom(1.45, 14, 'Champs', 25)
pillards(o, 2.3, 7)
o.fleche(2.8, 6.8, 5.6, 6.4, ROUGE, mj=True); o.nom(1.6, 5.2, 'Pillards', 23, mj=True)

# ---------- La salle de l'auberge ----------
a = Carte('La Lanterne sourde', 15, 12, graine=6)
a.salle(rect(1.8, 1.6, 11, 8.6))
a.porte(1.55, 5.6, 'v', 1.8, 'double'); a.porte(13.05, 4.7, 'v', 1.2, 'simple')
marches(a, 7.6, 1.65, 5.1, 1.6)
a.trait([(7.6, 3.3), (12.8, 3.3)], 4, amp=0)
a.forme(rect(4, 8.4, 6, .9), '#d9c59a', 2.2); a.nom(7, 7.85, 'Comptoir', 23); a.texte(7, 9.65, 'Bren', 22, italique=True)
for x, y in ((4.4, 3.2), (6.2, 5.7), (3.5, 6.9)):
    a.forme(cercle(x, y, .6), '#d9c59a', 2)
    for q in range(4):
        a.forme(cercle(x + .88 * math.cos(q * 1.57 + .7), y + .88 * math.sin(q * 1.57 + .7), .17), SOL, 1.5)
a.nom(4.9, 4.55, 'Salle', 25)
for y in (7.2, 8.3, 9.4): a.tonneau(12.3, y)
a.table(11.2, 5.9, 1.1, .8); a.texte(11.1, 5.3, 'petite table', 22, italique=True); a.forme(cercle(10.9, 6.3, .18), SOL, 1.5)
a.texte(9.1, 3.8, 'escalier des chambres', 22, italique=True)
a.fleche(.1, 5.6, 1.1, 5.6); a.texte(.75, 4.3, 'place', 22, italique=True)
a.fleche(13.5, 4.7, 14.5, 4.7); a.texte(14.1, 3.95, 'cour', 22, italique=True)
a.nom(12.3, 10.95, 'Porte de derrière', 22); a.trait([(13.9, 10.5), (13.9, 6.4), (13.35, 5.4)], 1.6)
a.forme(rect(10.7, 1.72, 2, 1.5), '#e3c0a8', 2.4, ROUGE, mj=True)
a.nom(11.8, 2.4, 'Réduit', 22, mj=True); a.nom(12, .8, 'Kesta dort ici', 22, mj=True)
a.porte(12.1, 3.3, 'h', .9, 'secrete', mj=True)

# ---------- La chambre, au-dessus de la salle ----------
c = Carte('L’étage de l’auberge', 15, 11.5, graine=9)
c.salle(rect(1.8, 1.4, 5, 8.6))
c.salle(rect(7.3, 4, 5.5, 1.7)); c.porte(7.05, 4.85, 'v', 1.2, 'simple')
c.salle(rect(7.3, 1.4, 5.5, 1.7)); c.salle(rect(11.3, 3, 1.5, 1.1))
marches(c, 7.5, 1.45, 3.7, 1.6)
for x in (7.3, 10.3):
    c.salle(rect(x, 6.2, 2.5, 3.8)); c.porte(x + 1.25, 5.95, 'h', 1, 'simple'); c.lit(x + .2, 8.2)
for y in (1.7, 7.9): c.lit(2.1, y); c.lit(3.6, y); c.lit(5.6, y)
c.table(5.5, 6.3, 1, .7)
c.nom(4.3, 4.4, 'Chambre\ndu groupe', 24)
c.porte(1.55, 4.9, 'v', 1.5, 'simple'); c.nom(.3, 3.5, 'Fenêtre', 23); c.texte(.4, 6.3, 'sur la\nplace', 22, italique=True)
c.texte(9.5, 3.55, 'vers la salle', 22, italique=True)
c.texte(9.8, 10.7, 'autres chambres', 22, italique=True)
for x in (7.8, 8.7, 9.6): c.ennemi(x, 4.85, 'S')
c.nom(11.25, 4.85, 'soldats', 22, mj=True)

# ---------- Le col ----------
k = Carte('Le col', 15, 20, graine=4, exterieur=True)
ROCHE = '#ddcfa9'
k.forme(poly((9.3, -1), (9.1, 8), (9.4, 21), (16, 21), (16, -1)), ROCHE, 0, dessous=True)
k.forme(poly((-1, -1), (2.3, -1), (2.1, 9), (2.4, 21), (-1, 21)), '#cbbb92', 0, dessous=True)
k.route([(6.9, 21), (6.9, 14), (6.6, 8), (6.9, -1)], 2)
k.route([(6.3, 16.2), (3.6, 14), (3.5, 5), (6.3, 2.7)], .9)
k.falaise([(9.3, -.5), (9.1, 8), (9.4, 20.5)], -1, .55)
k.falaise([(2.3, -.5), (2.1, 9), (2.4, 20.5)], 1, .6)
for x, y, r in ((5.2, 7.2, .6), (6, 6.8, .7), (7, 7, .75), (8, 6.8, .7), (5.5, 8.1, .65), (6.6, 8, .75), (7.6, 8, .7), (8.4, 7.8, .5), (4.9, 8, .4)):
    k.rocher(x, y, r)
for y in (11, 13.7, 17.2):
    k.forme(rect(6.25, y - .8, 1.3, 1.6), '#d9c59a', 2.2)
    for x in (6.05, 7.55):
        for q in (-.55, .3): k.forme(rect(x, y + q, .2, .4), ENCRE, 1)
    k.trait([(6.7, y - .8), (6.7, y - 1.4)], 2); k.trait([(7.1, y - .8), (7.1, y - 1.4)], 2)
for x, y in ((10.3, 6.2), (10.5, 8.2), (10.3, 10.1), (12.2, 5.6), (12.4, 10.4)):
    k.rocher(x, y, .6)
k.ennemi(10.5, 7.2, 'M', mj=False)
for x, y in ((11.2, 6.2), (11.4, 8.4), (11.2, 10), (13.2, 5.8)): k.ennemi(x, y, 'B', mj=False)
k.nom(12.5, 7.25, 'La meneuse', 24); k.texte(12.6, 9.2, 'quatre bergers', 23, ROUGE, italique=True)
k.nom(12, 3.4, 'Pente raide', 24)
k.nom(6.6, 5.6, 'Rochers', 26)
k.texte(3.5, 9.5, 'Sentier des chèvres', 25, gras=True, angle=-90)
k.texte(1.1, 9.5, 'ravin', 26, italique=True, angle=-90)
k.nom(11.7, 13.9, 'Les chariots\nde Ra’zzir', 24)
k.fleche(5, 19.6, 5, 18.6); k.texte(4.35, 17.9, 'de la ville', 23, italique=True)
k.fleche(6.9, 1.7, 6.9, .6); k.nom(12.2, .9, 'Vers la borne sept', 23, mj=True)
k.caisse(6.6, 17, .6, mj=True); k.trait([(7.4, 17.3), (9, 17.3)], 2.2, ROUGE, mj=True); k.nom(11.6, 17.3, 'Caisse cachée', 24, mj=True)

PLANS = [
    dict(cle='hameau', carte=h, titre='Val-aux-Gerbes', phrase='Le groupe arrive par le chemin du bas. Les maisons d’Odran et des Orsel sont les plus proches des champs. Le canal et sa vanne n’existent que près de Sentinelle.'),
    dict(cle='odran', carte=o, titre='La maison d’Odran et celle des Orsel', phrase='Les deux maisons sont voisines, au bord des champs. Pour aller de chez lui à l’étable, Odran doit traverser la cour.'),
    dict(cle='auberge', carte=a, titre='La salle de la Lanterne sourde', phrase='On entre par la gauche, depuis la place. La petite table est au fond, à côté de la porte de derrière.'),
    dict(cle='col', carte=k, titre='Le col bloqué', phrase='Les chariots montent depuis le bas et les rochers leur barrent la route. Le sentier part sur la gauche, au bord du ravin.'),
    dict(cle='chambre', carte=c, cadre=(-1.2, .3, 13.8, 11.4), titre='L’étage de l’auberge', phrase='On monte par l’escalier et on suit le couloir. La chambre du groupe est au bout, et sa fenêtre donne sur la place.'),
]
