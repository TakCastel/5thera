from carte import *

ID = 'act-iii--the-rumor-of-walk-brass'
W, H = 36, 26.4
c = Carte('Le bastion', W, H, echelle='1 case = 3 pas (2,2 m), sauf la route du bas', graine=31)
BOIS, LAITON = '#d9c59a', '#d9b878'


def vaisseau(x, y, l, h):
    """Coque vue de dessus, l'avant en haut, avec ses membrures."""
    def demi(t):
        return (h / 2) * (min(1, t / .34) ** .6) * (1 - .45 * max(0, (t - .8) / .2) ** 2)
    n = 40
    g = Polygon([(x - demi(i / n), y + l * i / n) for i in range(n + 1)] + [(x + demi(i / n), y + l * i / n) for i in range(n, -1, -1)])
    c.forme(affinity.translate(g, .18, .2), ENCRE, 0, opacite=.25)
    c.forme(g, LAITON, 3)
    c.forme(g.buffer(-.22), '#ead3a0', 1.3)
    for i in range(2, 20):
        t = i / 20
        d = demi(t) - .22
        c.trait([(x - d, y + l * t), (x + d, y + l * t)], 1, '#6d5a3f', amp=.01)
    c.trait([(x, y + .4), (x, y + l - .2)], 1.6, amp=.01)
    return g


# ---------- niveau du sol ----------
c.texte(2.9, 20.3, 'Niveau du sol', 19, italique=True)
c.falaise([(0, .75), (3, .6), (6.5, .8), (11, .62), (15, .82), (18.5, .6), (22.4, .75)], 1, .8)
c.texte(3.0, .2, 'Haut de la falaise', 15, italique=True)
for x, y, q in ((6.4, .15, .28), (9.0, .3, .2), (15.6, .2, .26), (19.0, .25, .22)):
    c.rocher(x, y, q)
for x in (12, 13.2, 17.3):
    c.ennemi(x, .22, 'A')
# bâtiment principal
c.salle(rect(5.1, 2.4, 6.2, 3.2))                         # 6a
c.salle(rect(11.8, 2.4, 1.9, 3.2)); c.salle(rect(13.6, 4.75, 3.5, .85))   # vestibule et couloir
c.salle(rect(14.2, 2.4, 2.9, 1.9))                        # deux petites pièces
c.trait([(15.65, 2.4), (15.65, 4.3)], 2.4, amp=0)
c.porte(14.9, 4.52, 'h', .6); c.porte(16.4, 4.52, 'h', .6)
c.porte(11.55, 4.6, 'v', .9)
c.porte(12.75, 5.85, 'h', 1.1, 'double')
c.table(7.2, 3.55, 2.6, .8)
for x in (7.35, 8.0, 8.65, 9.3):
    c.forme(rect(x, 3.2, .3, .22), SOL, 1.3); c.forme(rect(x, 4.48, .3, .22), SOL, 1.3)
c.feu(8.5, 2.72, .22); c.trait([(8, 2.95), (9, 2.95)], 2)
c.escalier(5.2, 2.5, 1.5, .85); c.texte(5.95, 3.62, 'vers 8', 13, italique=True)
c.escalier(11.95, 2.5, 1.6, 1.3, 'v'); c.texte(12.75, 4.12, 'étage', 13, italique=True)
c.numero(10.65, 2.95, '6a'); c.numero(5.7, 4.85, '6c')
c.numero(14.7, 3.0, '6b'); c.forme(rect(15.25, 3.6, .28, .28), BOIS, 1.3); c.forme(rect(16.2, 3.6, .28, .28), BOIS, 1.3); c.table(16.3, 2.55, .7, .4)
c.ennemi(16.65, 3.35, 'G')
# cour
c.salle(rect(5.1, 6.1, 12, 12))
c.forme(rect(9.3, 8.4, 3.6, 7.5), '#dcc79c', 3)
for i in range(1, 9):
    c.trait([(9.3 + .4 * i, 8.4), (9.3 + .4 * i, 15.9)], 1, '#6d5a3f', amp=.01)
for y in (10.9, 13.4):
    c.trait([(9.3, y), (12.9, y)], 2.6, amp=0)
for y in (9.0, 10.4, 11.4, 12.9, 13.9, 15.4):
    for x in (9.5, 12.7):
        c._add(f'<circle cx="{x * C:.0f}" cy="{y * C:.0f}" r="2.6" fill="{ENCRE}"/>')
c.forme(cercle(11.1, 12.15, .5), '#dcc79c', 0); c.numero(11.1, 12.15, '2a')
c.numero(7.0, 8.2, 2)
c.puits(15.2, 8.0, .5); c.tonneau(16.6, 9.7); c.tonneau(16.1, 9.55); c.caisse(5.4, 16.9); c.caisse(6.05, 17.2); c.caisse(5.55, 16.25)
c.forme(rect(14.3, 16.2, 1.5, .85), BOIS, 1.8); c.trait([(15.8, 16.45), (16.6, 16.3)], 1.8); c.trait([(15.8, 16.8), (16.6, 16.75)], 1.8)
for x in (14.6, 15.4):
    c.trait([(x, 16.08), (x + .3, 16.08)], 4, amp=0); c.trait([(x, 17.17), (x + .3, 17.17)], 4, amp=0)
for y in (12.3, 12.75, 13.2):
    c.trait([(15.2, y), (16.8, y + .05)], 5, '#b98a52')
# forge
c.salle(rect(1, 6.1, 3.6, 5.6)); c.porte(4.85, 8.6, 'v', 1.3, 'double')
c.forme(rect(1.1, 6.25, 1.5, 1.0), '#cdbb92', 2); c.feu(1.85, 6.75, .32)
c.forme(poly((2.1, 8.25), (3.1, 8.25), (2.9, 8.5), (2.75, 8.75), (2.35, 8.75), (2.25, 8.5)), ENCRE, 1)
c.tonneau(3.1, 6.6); c.etagere(1.1, 7.6, .35, 1.2)
c.forme(rect(1.25, 9.75, 1.6, 1.6), '#dcc79c', 2.6); c.trait([(1.25, 9.75), (2.85, 11.35)], 1.4, amp=0); c.trait([(2.85, 9.75), (1.25, 11.35)], 1.4, amp=0)
c.rouage(3.45, 10.9, .38, 8); c.texte(3.55, 9.95, 'monte-\ncharge', 13, italique=True)
c.numero(3.9, 7.0, 3)
# écurie
c.salle(rect(1, 12.2, 3.6, 5.9)); c.porte(4.85, 15.2, 'v', 2, 'double')
for y in (13.4, 14.6, 15.8, 17.0):
    c.trait([(1, y), (2.6, y)], 2.4, amp=.01)
for y in (12.8, 14.0, 15.2, 16.4):
    c.paille(1.5, y)
c.forme(rect(3.0, 17.4, 1.3, .45), EAU, 1.8); c.numero(3.9, 13.0, 4)
# cuisine et garde-manger
c.salle(rect(17.6, 6.1, 3.6, 5.6)); c.salle(rect(17.6, 12.2, 3.6, 5.9)); c.porte(17.35, 9.0, 'v', 1.1); c.porte(19.2, 11.95, 'h', .9)
c.forme(rect(20.1, 7.0, 1.0, 1.7), '#cdbb92', 2); c.feu(20.6, 7.85, .32)
c.table(18.4, 9.6, 1.5, .8); c.forme(cercle(18.9, 10, .16), SOL, 1.2); c.forme(cercle(19.45, 10, .12), SOL, 1.2)
c.escalier(17.75, 6.2, 1.9, .9); c.texte(18.7, 7.42, 'vers 5a', 13, italique=True)
c.numero(20.6, 10.9, 5)
for y in (12.9, 13.6, 14.3):
    c.tonneau(20.8, y); c.tonneau(20.25, y)
c.etagere(17.7, 13.0, .4, 2.4); c.etagere(18.4, 17.55, 2.4, .4); c.caisse(20.3, 15.4); c.caisse(20.5, 16.1); c.caisse(18.7, 15.8)
# porte et corps de garde
c.salle(rect(10.0, 18.6, 2.2, 1.3)); c.porte(11.1, 18.35, 'h', 1.8, 'double')
c.salle(rect(6.0, 18.6, 3.5, 1.3)); c.porte(9.75, 19.25, 'v', .8)
c.table(7.1, 18.85, .9, .5); c.lit(8.3, 18.7, .5, 1.05); c.numero(6.5, 19.25, '1a')
c.numero(11.1, 19.3, 1)
# nom du bastion
c.forme(rect(13.4, 19.6, 7.8, 1.5), SOL, 2.2); c.forme(rect(13.52, 19.72, 7.56, 1.26), 'none', 1)
c.texte(13.8, 20.05, 'Nom donné par les joueurs :', 14, italique=True, ancre='start'); c.trait([(13.9, 20.75), (20.8, 20.75)], 1.3, tirets='2 5', amp=0)

# ---------- premier étage ----------
c.texte(29.5, -.2, 'Premier étage', 19, italique=True)
c.salle(rect(23.8, 1.6, 1.8, 2.9)); c.salle(rect(26.1, 1.6, 2.6, 2.1))
c.salle(rect(26.1, 1.6, 2.3, 2.9)); c.salle(rect(28.9, 1.6, 2.1, 2.9))
c.salle(rect(23.8, 5.0, 7.2, .9)); c.porte(24.7, 4.75, 'h', 1.0, 'ouverte'); c.porte(27.2, 4.75, 'h', .7); c.porte(29.9, 4.75, 'h', .7)
c.escalier(23.9, 1.7, 1.6, 1.4, 'v'); c.texte(24.7, 3.55, 'du rez-de-\nchaussée', 12.5, italique=True)
c.table(26.85, 2.35, 1.0, .5); c.etagere(26.2, 1.68, 2.1, .32)
for x, y in ((26.35, 3.9), (26.65, 4.15), (26.3, 4.25), (28.05, 3.3), (28.1, 2.95)):
    c.forme(affinity.rotate(rect(x - .12, y - .09, .24, .18), c.r.uniform(-40, 40)), BOIS, 1.1)
c.forme(rect(27.2, 2.45, .3, .2), SOL, 1.2); c.numero(27.35, 3.55, 7)
c.table(29.4, 2.5, 1.1, .5); c.etagere(29.0, 1.68, 1.9, .32); c.texte(29.95, 3.6, 'administration', 12.5, italique=True)
c.trait([(27.62, 2.4), (27.78, 2.58)], 3, ROUGE, mj=True); c.piege(27.55, 2.55)
# chambres
c.salle(rect(32.02, 1.6, 1.03, 13.2))
for i in range(5):
    y = 1.6 + i * 2.0
    c.salle(rect(33.5, y, 2.1, 1.55)); c.porte(33.28, y + 1.05, 'v', .65); c.lit(34.95, y + .1, .55, 1.15)
    c.forme(rect(33.62, y + .1, .5, .34), BOIS, 1.3)
c.salle(rect(33.5, 11.6, 2.1, 3.2)); c.porte(33.28, 12.3, 'v', .65)
for y in (11.7, 12.5, 13.3, 14.1):
    c.forme(rect(34.45, y, 1.05, .5), SOL, 1.5); c.forme(rect(35.2, y + .06, .25, .38), '#e3d3ab', 1.1)
c.numero(32.53, 4.9, '5a'); c.escalier(32.15, 14.0, .8, .7, 'v')
c.texte(33.9, 16.1, 'de la cuisine', 13, italique=True)
c.texte(33.95, 14.1, 'dor-\ntoir', 12.5, italique=True)

# ---------- sous-sol ----------
c.texte(28.95, 7.6, 'Sous-sol : la cale', 18, italique=True)
c.salle(rect(24.4, 9.1, 6.0, 12.4))
c.salle(rect(25.0, 7.9, 1.0, 1.3)); c.escalier(25.06, 7.95, .88, 1.1, 'v'); c.salle(rect(22.8, 10.2, 1.3, 1.5)); c.porte(24.25, 10.95, 'v', 1.2, 'ouverte'); c.forme(rect(22.92, 10.4, 1.05, 1.1), '#dcc79c', 2); c.trait([(22.92, 10.4), (23.97, 11.5)], 1.3, amp=0); c.trait([(23.97, 10.4), (22.92, 11.5)], 1.3, amp=0)
coque = vaisseau(27.4, 9.9, 10.3, 2.7)
# échafaudages et chaînes
for s in (-1, 1):
    x = 27.4 + s * 1.88
    c.forme(rect(x - .25, 11.6, .5, 7.6), '#e6d2a2', 1.8)
    for k in range(1, 8):
        c.trait([(x - .25, 11.6 + .95 * k), (x + .25, 11.6 + .95 * k)], 1.2, amp=0)
    for y in (12.4, 15.4, 18.4):
        c.trait([(27.4 + s * 1.2, y), (27.4 + s * 2.8, y - .1)], 3, tirets='5 4', amp=0)
        c._add(f'<circle cx="{(27.4 + s * 2.8) * C:.0f}" cy="{(y - .1) * C:.0f}" r="5" fill="{ENCRE}"/>')
c.forme(cercle(27.4, 14.6, .58), LAITON, 2.4); c.cristal(27.4, 14.6, .42)
c.numero(27.4, 12.3, 8)
# 8a, 8b, 8c, 8d
c.forme(rect(24.45, 13.2, .22, 1.9), BOIS, 1.8)
for y in (13.5, 13.95, 14.4, 14.8):
    c.trait([(24.7, y), (24.92, y)], 2.4, amp=0)
c.numero(24.88, 16.3, '8a')
c.table(26.15, 9.3, .75, .42); c.forme(rect(26.35, 9.36, .32, .24), SOL, 1.2); c.numero(25.25, 9.72, '8b')
c.forme(cercle(28.9, 21.02, .3).difference(cercle(28.77, 20.96, .26)), ROUGE, 1.2)
for i in range(9):
    c.trait([(25.9 + .16 * i, 20.95), (25.9 + .16 * i, 21.25)], 1.5, amp=.01)
c.trait([(25.8, 21.2), (26.6, 20.98)], 1.5)
c.numero(29.7, 20.9, '8c')
c.salle(rect(30.9, 16.6, 1.2, 1.2)); c.porte(30.65, 17.2, 'v', .7); c.forme(rect(31.5, 16.95, .42, .5), '#8b8f94', 2); c.numero(33.5, 17.2, '8d')
c.piege(24.83, 14.18); c.piege(26.75, 9.62)
c.texte(22.8, 8.35, 'de la\nforge', 13, italique=True)

# ---------- la route du retour ----------
y0 = 22.6
c.forme(rect(.2, y0, 35.6, 3.6), SOL, 2.6); c.forme(rect(.32, y0 + .12, 35.36, 3.36), 'none', 1)
c._add(f'<clipPath id="r"><path d="{c._path(rect(.32, y0 + .12, 35.36, 3.36))}"/></clipPath><g clip-path="url(#r)">')
c.texte(10.2, y0 + .55, 'La route du retour, d’Anvil au bastion', 16, italique=True)
c.forme(poly((-1, y0 - 1), (2.0, y0 - 1), (2.6, y0 + 1), (1.9, y0 + 2.2), (2.9, y0 + 5), (-1, y0 + 5)), EAU, 2.4)
for d in (.3, .65):
    c.trait([(2.0 - d, y0), (2.6 - d, y0 + 1), (1.9 - d, y0 + 2.2), (2.7 - d, y0 + 3.6)], 1, amp=.02)
fl = LineString([(15.0, y0 - .5), (15.6, y0 + .8), (14.9, y0 + 2.0), (15.7, y0 + 4)])
c.forme(fl.buffer(.5, cap_style='flat'), EAU, 2.2)
rt = [(3.6, y0 + 2.2), (7, y0 + 1.7), (11, y0 + 2.3), (15.2, y0 + 1.9), (19, y0 + 1.8), (23.5, y0 + 2.2), (28, y0 + 1.7), (32.4, y0 + 1.9)]
c.trait(rt, 2.4, '#6d5a3f', '9 6', amp=.02)


def ville(x, y, pts):
    for dx, dy, w, h in pts:
        c.forme(rect(x + dx, y + dy, w, h), '#d8b083', 1.7)
        c.forme(poly((x + dx - .06, y + dy), (x + dx + w / 2, y + dy - .32), (x + dx + w + .06, y + dy)), '#c9a06a', 1.7)


ville(3.0, y0 + 1.75, ((0, 0, .5, .45), (.62, .1, .45, .4), (.25, .6, .5, .4)))
c.texte(3.6, y0 + 3.15, 'Anvil', 15)
c.forme(rect(14.35, y0 + 1.72, 1.75, .42), '#cdbb92', 2.2)
for x in (14.7, 15.2, 15.7):
    c.trait([(x, y0 + 1.72), (x, y0 + 2.14)], 1.2, amp=0)
ville(16.6, y0 + 1.15, ((0, 0, .8, .5),))
c.texte(13.4, y0 + 3.0, 'la Strid', 14, italique=True); c.texte(18.1, y0 + 2.75, 'L’auberge du pont', 15)
c.numero(18.0, y0 + 1.2, 9)
ville(23.0, y0 + 1.5, ((0, 0, .5, .45), (.62, -.15, .45, .55), (1.2, .05, .5, .4)))
c.forme(poly((23.75, y0 + 1.0), (23.86, y0 + .55), (23.97, y0 + 1.0)), '#c9a06a', 1.6)
for i in range(3):
    for k in range(6):
        x, y = 25.3 + .42 * k, y0 + 2.55 + .3 * i
        c.trait([(x, y), (x + .3, y)], 1.3, '#6d5a3f', amp=.02); c._add(f'<circle cx="{(x + .15) * C:.0f}" cy="{(y - .06) * C:.0f}" r="3.4" fill="{VERT}"/>')
c.texte(23.5, y0 + 2.95, 'Skingrad', 15); c.numero(24.95, y0 + 1.0, 10)
c.forme(rect(32.5, y0 + 1.4, 1.1, .85), '#cdbb92', 2.2)
for x in (32.42, 33.35):
    c.forme(rect(x, y0 + 1.15, .33, 1.1), '#cdbb92', 2.2)
c.texte(33.05, y0 + 2.8, 'Le bastion', 15)
for x, y in ((5.6, .9), (6.4, 1.05), (8.6, 2.7), (9.4, 2.9), (10.3, 2.75), (12.6, 1.3), (13.3, 1.15), (20.4, 1.1), (21.1, .9), (21.4, 2.8), (28.9, .8), (29.6, .95), (30.4, .8), (29.6, 2.7), (30.6, 2.9), (34.6, 1.0), (34.9, 2.6)):
    c.arbre(x, y0 + y, .28)
c.piege(15.2, y0 + 1.2); c.ennemi(26.2, y0 + 1.75, 'V')
c._add('</g>')

LEGENDE = [
    (1, 'La porte', 'Au sud, seule entrée du bastion. Le corps de garde (1a) est accolé à l’ouest.', False),
    (2, 'La cour', 'Carrée, quarante pas de côté. Au centre, de grands panneaux de bois (2a) servent de toit à la cale. On les écarte le jour du départ.', False),
    (3, 'La forge', 'Son monte-charge descend les pièces lourdes dans la cale.', False),
    (4, 'L’écurie', 'Quatre stalles et un abreuvoir.', False),
    (5, 'La cuisine et le garde-manger', 'Un escalier intérieur monte aux chambres.', False),
    ('5a', 'Les chambres', 'À l’étage, au-dessus de la cuisine. Une par personnage, plus un dortoir.', False),
    ('6a', 'La salle commune', 'Au rez-de-chaussée du bâtiment principal. Le conseil du soir s’y tient.', False),
    ('6b', 'Les deux petites pièces', 'Les témoins d’Irius y attendent. La cloison est mince : le vieux guetteur (G) entend tout si le groupe livre la soldate qui a déserté.', False),
    ('6c', 'L’escalier de la cale', 'Au fond de la salle commune. Il arrive en bas à côté de la table 8b.', False),
    (7, 'Le bureau d’Irius', 'À l’étage du bâtiment principal, à côté de l’administration du chantier. Si Vaelor connaît le bastion, sa lettre est posée ici, alors que la porte est fermée à clé.', False),
    (8, 'La cale sèche', 'Immense cave creusée sous la cour, haute de quinze pas. Le vaisseau y pend à des chaînes, entre deux échafaudages. Au scénario 10, il n’y a encore que la carcasse du navire dwemer.', False),
    ('8a', 'Le tableau d’outils', 'Contre le mur ouest. Au scénario 11, on y trouve le compas rangé à l’envers.', False),
    ('8b', 'La table du registre', 'Au pied de l’escalier. C’est la place de Lucan, l’employé qui sabote le vaisseau. Au scénario 11, on y trouve la ligne à l’encre bavée.', False),
    ('8c', 'Le mur du fond', 'Une lune peinte, et les jours comptés à la craie.', False),
    ('8d', 'La niche', 'Fermée à clé. Le fragment de l’Airain creux y est rangé dans son coffret de plomb.', False),
    (9, 'L’auberge du pont', 'Sur la route du retour, au bord de la Strid. Le genou du géant apparaît au-dessus du pont.', False),
    (10, 'Skingrad', 'Les vignes où semer les espions, et la chapelle où Vaelor (V) vient prendre leurs messages à la nuit tombée.', False),
]
SIGNES = ('Croix rouges : la lettre de Vaelor, l’agent du Thalmor, sur le bureau d’Irius, les deux indices contre le saboteur dans la cale et, sur la route, l’endroit où le géant apparaît. '
          'A : les archers ennemis du scénario 12, si l’horloge était pleine et sans attaque sur Alinor. '
          'Si le chantier est installé dans l’arsenal de la Cité, la falaise devient le vieux rempart. Placez le bastion au bout de la route selon le lieu choisi.')
