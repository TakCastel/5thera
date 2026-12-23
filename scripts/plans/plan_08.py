"""La Cité impériale. Le nord est en haut. On arrive par le pont, à l'ouest ; le palais est au centre,
le Front de mer au pied des remparts, au sud-ouest. Le bastion garde l'orientation du scénario 10 : porte au sud."""
from carte import *

ID = 'act-iii--the-weight-of-thrones'
BLANC, OR, BOIS = '#fbf6e8', '#d9b878', '#6b5232'

# ---------- La ville, vue du ciel ----------
v = Carte('La Cité impériale', 17, 17.5, graine=8, exterieur=True)
CX, CY, R = 10.2, 7.7, 6


def pol(a, r, x=CX, y=CY):
    """0 à l'est, 90 au sud, 180 à l'ouest, 270 au nord."""
    return x + r * math.cos(math.radians(a)), y + r * math.sin(math.radians(a))


def secteur(a0, a1, r0, r1):
    ar = [a0 + (a1 - a0) * i / 14 for i in range(15)]
    return Polygon([pol(a, r1) for a in ar] + [pol(a, r0) for a in reversed(ar)])


terre = unary_union([cercle(CX, CY, R + .6), secteur(98, 149, 5, R + 2.1), poly((-3, -3), (.5, -3), (.8, 5), (.5, 11), (.7, 21), (-3, 21))])
v.eau(box(-4, -4, 21, 22).difference(terre))
for a in (0, 90, 270):
    v.route([pol(a, 2.2), pol(a, R)], .6)
v.route([(-1, CY), (8.2, CY)], .8)
v.route([pol(180, 4.4), pol(150, 4.6), pol(135, R + 1)], .6)
libre = [cercle(CX, CY, 2.7), box(4, 7, 8, 9.4), box(5.5, 3.3, 9.4, 6.4), box(12.8, 4.2, 16, 7.3), box(11.4, 9.6, 15.2, 12.1),
         box(9.8, 1.5, 10.6, 14), box(12, 7.3, 17, 8.1), cercle(*pol(150, 4.8), .8), cercle(*pol(136, 5.4), .9), cercle(*pol(165, 4.4), .7)]
for r in (5.2, 4.2, 3.25):
    a = 4
    while a < 358:
        d = math.degrees(1.1 / r)
        g = affinity.scale(secteur(a, a + d, r - .38, r + .38).minimum_rotated_rectangle, .9, .9)
        if not any(g.intersects(b) for b in libre):
            v.batiment(g, '#e4d4ae')
        a += d
v.forme(cercle(CX, CY, R + .2).difference(cercle(CX, CY, R - .2)), BLANC, 2.4)
for a in range(0, 360, 30):
    if a != 180:
        v.forme(cercle(*pol(a, R), .38), BLANC, 2.2)
v.forme(rect(CX - R - .4, CY - .42, .8, .84), '#eadbb4', 0)
for s in (-1, 1):
    v.forme(cercle(CX - R, CY + s * .75, .42), BLANC, 2.4)
v.forme(rect(.6, CY - .45, 3.25, .9), '#eadbb4', 2.8)
v.forme(cercle(*pol(136, R), .36), BOIS, 2.4)
v.forme(cercle(CX, CY, 2.1), BLANC, 3)
v.forme(cercle(CX, CY - .85, .8), SOL, 2.8); v.forme(cercle(CX, CY - .85, .4), OR, 2)
v.batiment(rect(6.3, 3.9, 1.9, 1), '#e8c9a0'); v.batiment(rect(13.2, 4.7, 1.9, 1.1), '#d9b27f'); v.forme(rect(14.4, 4.3, .35, .75), ENCRE, 1)
v.batiment(rect(12, 9.9, 1.9, 1), '#d8b083')
for a in (102, 111, 120, 141):
    v.batiment(affinity.scale(secteur(a, a + 6, R + .75, R + 1.5).minimum_rotated_rectangle, .92, .92), '#d6bd8c')
for a in (103, 116, 129, 142):
    v.forme(LineString([pol(a, R + 2), pol(a, R + 2.9)]).buffer(.14, cap_style='flat'), '#cdb486', 2)
v.nom(2.2, 6.6, 'Pont', 27); v.nom(5.9, 9, 'Porte', 26); v.nom(CX, 8.55, 'Palais', 28)
v.nom(7.45, 5.65, 'Délégations', 25); v.nom(14.05, 6.6, 'Synode', 26); v.nom(12.65, 11.5, 'Auberges', 25)
v.nom(3.3, 15.9, 'Front de mer', 27)
v.texte(2.35, 10.4, 'petite\nporte', 25, italique=True); v.trait([(3.35, 11), (5.5, 11.75)], 2)
v.texte(13.4, 16, 'lac Rumare', 26, italique=True)
v.fleche(.3, 7.7, 2.6, 7.7)

# ---------- Le Front de mer ----------
f = Carte('Le Front de mer', 13, 13, graine=12, exterieur=True)
f.eau(poly((-1, -1), (3.2, -1), (3.2, 14), (-1, 14)))
f.route([(4.2, -1), (4.2, 14)], 1.4); f.route([(4.2, 2.4), (10.2, 2.4)], 1.1)
f.rempart([(11, -1), (11, 14)], .9)
f.forme(rect(10.45, 1.9, 1.1, 1), BOIS, 2.6)
f.escalier(7.9, 1.8, 2.2, 1.2, 'h')
for y in (1.6, 5.9, 10.4):
    f.forme(rect(.9, y, 2.4, .55), '#cdb486', 2.2)
for y in (3.9, 8.4):
    f.forme(affinity.translate(Polygon([(-1, 0), (-.5, -.4), (.6, -.36), (1, 0), (.6, .36), (-.5, .4)]), 1.9, y), '#d9c59a', 2.2)
f.batiment(rect(5.6, 4.3, 4.2, 2.6), '#e8c9a0')
f.batiment(rect(5.9, 9, 4.2, 2.8), '#d9b27f')
for y in (9.3, 10.2, 11.1):
    f.forme(rect(5.75, y, .3, .55), BOIS, 1.8)
f.caisse(4.75, 9.6, .6); f.caisse(4.85, 10.3, .5)
f.nom(7.7, 5.1, 'Gargote', 22); f.nom(8.1, 9.85, 'Caves', 22); f.nom(5, 8.6, 'S’rifa', 21)
f.texte(8.1, 11.2, 'à louer', 20, italique=True)
f.texte(8.9, 3.5, 'escalier', 20, italique=True); f.nom(8.8, 1.2, 'Petite porte', 20)
f.fleche(12.6, 2.4, 11.8, 2.4); f.texte(12.2, 3.2, 'la ville', 19, italique=True)
f.texte(1.6, .7, 'lac', 21, italique=True); f.texte(1.9, 7.1, 'quais', 21, italique=True)
f.texte(11.95, 8, 'remparts', 21, italique=True, angle=-90)

# ---------- Le rez-de-chaussée du palais ----------
p = Carte('Le palais', 16, 15.5, graine=2)
p.salle(rect(1.2, 6.2, 9.9, 1.8)); p.porte(1, 7.1, 'v', 1.4, 'double'); p.fleche(-.3, 7.1, .6, 7.1)
p.salle(rect(1.2, 1.6, 4.3, 4.1)); p.porte(3.3, 5.95, 'h', 1.1)
p.salle(rect(6, 1.6, 3.5, 4.1)); p.porte(7.7, 5.95, 'h', 1.1); p.porte(5.75, 4.6, 'v', 1)
p.salle(cercle(12.6, 6, 2.7))
p.table(2.3, 3.4, 2, .8); p.etagere(1.3, 1.7, 3, .45); p.table(6.9, 3.4, 1.7, .8); p.etagere(6.1, 1.7, 3.2, .45)
p.nom(3.35, 2.8, 'Caeso', 24); p.nom(7.75, 2.8, 'Greffier', 23); p.texte(7.75, 4.95, 'Tullus', 23, ROUGE, gras=True, mj=True)
p.escalier(11.1, 4.2, 1.3, 1.3, 'v'); p.escalier(13, 4.2, 1.3, 1.3, 'v')
p.nom(12.6, 7.3, 'La tour', 24)
p.trait([(11.7, 4), (11.2, 2.4)], 1.8); p.texte(11.2, 1.3, 'salle des\nSceaux', 23, italique=True)
p.trait([(13.7, 4), (14.2, 2.4)], 1.8); p.texte(14.3, 1.3, 'cabinet\nde Daro', 23, italique=True)
p.texte(5.7, 7.1, 'couloir', 23, italique=True)
p.salle(rect(1.2, 8.5, 9.2, 5.1)); p.porte(6, 8.25, 'h', 1.3)
p.porte(6.4, 13.85, 'h', 2, 'double'); p.fleche(6.4, 14.3, 6.4, 15.2); p.texte(7.9, 14.8, 'la ville', 23, italique=True)
for y in (9.8, 11.1, 12.4):
    p.trait([(8.4, y), (10.4, y)], 2.6, amp=.01)
for y in (9.15, 10.45, 11.75):
    p.paille(9.5, y)
p.nom(4.7, 10.1, 'Cour des écuries', 25); p.nom(4.7, 11.6, 'Serena', 24)
p.texte(12.2, 11.1, 'chevaux', 23, italique=True)

# ---------- L'atelier du Synode ----------
a = Carte('L’atelier du Synode', 13, 12, graine=4)
a.salle(rect(1.2, 1.4, 10.6, 8.6)); a.porte(6.5, 10.25, 'h', 1.6, 'double'); a.fleche(6.5, 11.7, 6.5, 10.8)
a.etagere(1.3, 3, .6, 5.6); a.etagere(11.1, 3, .6, 5.6)
a.forme(rect(1.3, 1.45, 1.9, .85), '#6b5232', 2.2); a.feu(2.25, 1.85, .28); a.texte(4.55, 1.95, 'cheminée', 20, italique=True)
for x in (5.1, 7.9):
    a.forme(cercle(x, 3.2, .22), OR, 2)
    for k in range(8):
        t = k * math.pi / 4
        a.trait([(x + .32 * math.cos(t), 3.2 + .32 * math.sin(t)), (x + .5 * math.cos(t), 3.2 + .5 * math.sin(t))], 1.5, amp=0)
a.texte(9.3, 3.2, 'lampes', 20, italique=True)
a.forme(cercle(6.5, 5, 1.15), '#d3e2e0', 3); a.forme(cercle(6.5, 5, .95), EAU, 1.3)
for k in range(6):
    t = k * math.pi / 3
    a.trait([(6.5 + .9 * math.cos(t), 5 + .9 * math.sin(t)), (6.5 + .45 * math.cos(t), 5 + .45 * math.sin(t))], 3, '#a8622f', amp=0)
a.cristal(6.5, 5, .35)
a.nom(8.6, 5, 'Cuve', 22); a.nom(4, 5, 'Calara', 22); a.nom(9.2, 6.9, 'Apprenti', 21)
a.nom(6.3, 8.4, 'Le groupe', 22)
a.forme(cercle(3.4, 7.2, .3), '#d9c59a', 1.8); a.texte(3.7, 7.9, 'tabouret', 20, italique=True)
a.texte(.65, 5.8, 'outils', 20, italique=True, angle=-90); a.texte(12.4, 5.8, 'outils', 20, italique=True, angle=-90)

# ---------- Le bastion : mêmes murs, mêmes portes et mêmes escaliers que dans plan_10.py ----------
b = Carte('Le bastion', 17, 19.3, graine=31)
b.falaise([(0, 1.3), (3, 1.1), (6.5, 1.35), (11, 1.1), (14, 1.3), (17, 1.15)], 1, .8)
b.texte(8.5, .45, 'falaise', 25, italique=True)
b.salle(rect(1, 2, 10.6, 4.4)); b.porte(8.5, 6.65, 'h', 1.5, 'double')      # salle commune
b.salle(rect(12.1, 2, 3.9, 2.1)); b.salle(rect(12.1, 4.3, 3.9, 2.1))        # les deux petites pièces
b.porte(11.85, 3.05, 'v', .9); b.porte(11.85, 5.35, 'v', .9)
b.texte(14.1, 3.05, 'petite pièce', 24, italique=True); b.texte(14.1, 5.35, 'petite pièce', 24, italique=True)
b.escalier(1.2, 2.15, 1.7, 1.1); b.texte(2.4, 3.75, 'vers la\ncale', 24, italique=True)
b.escalier(9.6, 2.15, 1.8, 1.1); b.texte(10.2, 3.75, 'vers\nl’étage', 24, italique=True)
b.nom(6.3, 3, 'Salle commune', 28); b.table(4.6, 4.3, 3.4, .9)
b.salle(rect(5, 6.9, 7, 9))                                      # cour
b.nom(8.5, 7.8, 'Cour', 30)
b.forme(rect(6.1, 8.6, 4.8, 5.6), '#dcc79c', 3)
for i in range(1, 10):
    b.trait([(6.1 + .48 * i, 8.6), (6.1 + .48 * i, 14.2)], 1, '#b59d6c', amp=.01)
b.nom(8.5, 10.2, 'Panneaux\nde bois', 27); b.texte(8.5, 12.1, 'cale dessous', 24, italique=True)
b.puits(11.3, 15.2, .45)
b.salle(rect(1, 6.9, 3.5, 4.3)); b.porte(4.75, 9, 'v', 1.4, 'double'); b.nom(2.75, 7.8, 'Forge', 27); b.feu(1.7, 10.2, .5)
b.forme(rect(2.6, 9.4, .9, .55), BOIS, 2)
b.salle(rect(1, 11.7, 3.5, 4.2)); b.porte(4.75, 13.8, 'v', 1.6, 'double'); b.nom(2.75, 12.5, 'Écurie', 27)
for y in (13.4, 14.2, 15):
    b.trait([(1, y), (2.6, y)], 2.4, amp=.01)
b.paille(3.4, 15.2)
b.salle(rect(12.5, 6.9, 3.5, 9)); b.porte(12.25, 10, 'v', 1.3); b.nom(14.25, 7.8, 'Cuisine', 27); b.feu(15.3, 9.2, .5)
b.table(13.3, 10, 1.8, .9)
b.escalier(12.8, 14, 1.7, 1.2); b.texte(14.25, 12.7, 'chambres\nau-dessus', 24, italique=True)
b.porte(8.5, 16.15, 'h', 2.0, 'double'); b.fleche(8.5, 18.4, 8.5, 17); b.nom(11.2, 17.4, 'Grande porte', 27)

PLANS = [
    dict(cle='ville', carte=v, titre='La Cité impériale', phrase='On arrive par le pont, à l’ouest. Le palais est au milieu, et le Front de mer est en dehors des remparts.'),
    dict(cle='quais', carte=f, titre='Le Front de mer', phrase='On descend de la ville par l’escalier, à droite. La gargote et les caves donnent sur les quais.'),
    dict(cle='palais', carte=p, cadre=(-.5, 0, 16, 15.5), titre='Le rez-de-chaussée du palais', phrase='On entre par la gauche. Au bout du couloir, l’escalier de la tour descend à la salle des Sceaux et monte chez Daro.'),
    dict(cle='atelier', carte=a, titre='L’atelier du Synode', phrase='Le groupe est entre la cuve et la porte. Les lampes sont de l’autre côté de la cuve.'),
    dict(cle='bastion', carte=b, titre='Le bastion', phrase='On entre par la grande porte, en bas. La cale occupe tout le dessous de la cour.'),
]
