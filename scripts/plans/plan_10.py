from carte import *

ID = 'act-iii--the-rumor-of-walk-brass'
c = Carte('Le bastion', 33.4, 28.4, echelle='1 case = 5 pas au rez-de-chaussée, 3 pas à l’étage et dans la cale', graine=31)
BOIS, LAITON, PIERRE = '#d9c59a', '#d9b878', '#cdbb92'


def num(c, x, y, n, k=1.0, mj=False):
    """Pastille numérotée, agrandie k fois pour les vues larges."""
    c._add(f'<circle cx="{x * C:.1f}" cy="{y * C:.1f}" r="{15 * k:.1f}" fill="{SOL}" stroke="{ENCRE}" stroke-width="{2.4 * k:.1f}"/><text x="{x * C:.1f}" y="{y * C + 6.5 * k:.1f}" font-family="{SERIF}" font-size="{19 * k:.0f}" font-weight="bold" fill="{ENCRE}" text-anchor="middle">{escape(str(n))}</text>', mj)


# ================= Rez-de-chaussée (x 0 à 17) =================
T, I = 27, 25
c.texte(4.2, -.75, 'Rez-de-chaussée', 27, italique=True)
c.falaise([(0, .9), (3, .75), (6.5, .95), (11, .77), (14, .95), (17, .8)], 1, .7)
c.texte(14.6, .15, 'falaise', I, italique=True)
# bâtiment principal
c.salle(rect(1.6, 1.8, 7.0, 3.3)); c.salle(rect(9.1, 1.8, 2.3, 3.3))
c.salle(rect(11.9, 4.2, 4.3, .9)); c.salle(rect(11.9, 1.8, 1.9, 1.9)); c.salle(rect(14.3, 1.8, 1.9, 1.9))
c.porte(8.85, 4.3, 'v', 1.0); c.porte(11.65, 4.65, 'v', .7, 'ouverte'); c.porte(12.85, 3.95, 'h', .7); c.porte(15.25, 3.95, 'h', .7)
c.porte(10.25, 5.35, 'h', 1.3, 'double')
num(c, 5.0, 2.55, '6a', 1.3); c.nom(5.9, 3.5, 'Salle commune', T)
c.escalier(1.7, 1.9, 1.3, 1.2); num(c, 2.3, 3.75, '6c', 1.3); c.texte(2.4, 4.65, 'cale', I, italique=True)
c.escalier(9.2, 1.9, 2.1, 1.0, 'v'); c.texte(10.25, 3.45, 'étage', I, italique=True)
num(c, 12.85, 2.75, '6b', 1.3); num(c, 15.25, 2.75, '6b', 1.3); c.nom(14.2, 4.65, 'Témoins', 25)
# cour
c.salle(rect(4.9, 5.6, 7.2, 8.8))
num(c, 6.3, 6.6, 2, 1.3); c.nom(7.85, 6.6, 'Cour', T); c.puits(11.1, 6.7, .5)
c.forme(rect(6.3, 8.0, 4.4, 4.6), '#dcc79c', 3)
for i in range(1, 9):
    c.trait([(6.3 + .49 * i, 8.0), (6.3 + .49 * i, 12.6)], 1, '#b59d6c', amp=.01)
num(c, 8.5, 8.9, '2a', 1.3); c.nom(8.5, 10.1, 'Panneaux\nau-dessus\nde la cale', T)
# ailes
c.salle(rect(.8, 5.6, 3.6, 4.2)); c.porte(4.65, 7.4, 'v', 1.3, 'double')
num(c, 1.5, 6.3, 3, 1.3); c.nom(3.15, 6.3, 'Forge', T); c.feu(1.4, 7.6, .4)
c.forme(rect(2.4, 6.85, 1.3, 1.2), '#dcc79c', 2.6); c.trait([(2.4, 6.85), (3.7, 8.05)], 1.4, amp=0); c.trait([(3.7, 6.85), (2.4, 8.05)], 1.4, amp=0)
c.texte(3.05, 8.5, 'monte-\ncharge', 24, italique=True)
c.salle(rect(.8, 10.3, 3.6, 4.1)); c.porte(4.65, 12.6, 'v', 1.6, 'double')
num(c, 1.5, 11.0, 4, 1.3); c.nom(3.2, 11.0, 'Écurie', T)
for y in (12.0, 12.8, 13.6):
    c.trait([(.8, y), (2.4, y)], 2.4, amp=.01)
c.salle(rect(12.6, 5.6, 3.6, 4.2)); c.porte(12.35, 7.6, 'v', 1.1)
num(c, 13.15, 6.3, 5, 1.3); c.nom(14.9, 6.3, 'Cuisine', T); c.feu(15.6, 7.6, .4)
c.escalier(12.9, 8.5, 1.3, .9); c.texte(15.2, 8.95, 'étage', I, italique=True)
c.salle(rect(12.6, 10.3, 3.6, 4.1)); c.porte(14.4, 10.05, 'h', 1.0); c.nom(14.4, 11.7, 'Garde-\nmanger', T)
for x in (13.1, 13.8, 15.0, 15.7):
    c.tonneau(x, 13.8)
# porte
c.porte(8.5, 14.65, 'h', 1.8, 'double'); c.salle(rect(7.3, 14.9, 2.4, 1.8)); c.salle(rect(2.9, 14.9, 3.9, 1.8)); c.porte(7.05, 15.8, 'v', .8)
num(c, 8.5, 15.7, 1, 1.3); c.nom(10.9, 15.8, 'Porte', T); num(c, 3.5, 15.35, '1a', 1.2); c.nom(5.2, 15.45, 'Corps\nde garde', 25)
c.fleche(8.5, 18.3, 8.5, 17.0); c.texte(10.1, 17.9, 'entrée', I, italique=True)

# ================= Étage (x 19 à 33) =================
c.texte(26, -.75, 'Au-dessus de la salle commune', 22, italique=True)
c.salle(rect(19.4, 1.0, 3.0, 2.6)); c.salle(rect(22.9, 1.0, 4.4, 2.6)); c.salle(rect(27.8, 1.0, 4.8, 2.6)); c.salle(rect(19.4, 4.1, 13.2, 1.0))
c.porte(20.9, 3.85, 'h', 1.3, 'ouverte'); c.porte(25.1, 3.85, 'h', .8); c.porte(30.2, 3.85, 'h', .8)
c.escalier(19.7, 1.1, 2.4, 1.1, 'v'); c.texte(20.9, 2.8, 'en bas', 20, italique=True)
num(c, 23.6, 1.7, 7); c.nom(25.3, 1.7, 'Bureau\nd’Irius', 22); c.table(24.3, 2.75, 1.4, .6)
c.nom(30.2, 2.2, 'Administration', 21); c.texte(26, 4.6, 'couloir', 20, italique=True)
c.piege(25.0, 3.05)
c.texte(26, 6.15, 'Au-dessus de la cuisine', 22, italique=True)
for i in range(5):
    x = 19.4 + 2.0 * i
    c.salle(rect(x, 6.9, 1.5, 2.0)); c.porte(x + .75, 9.15, 'h', .7); c.lit(x + .75, 7.0, .65, 1.4)
c.salle(rect(29.4, 6.9, 3.2, 2.0)); c.porte(31.0, 9.15, 'h', .7); c.nom(31.0, 8.4, 'Dortoir', 21)
for x in (29.6, 30.4, 31.2, 32.0):
    c.lit(x, 7.0, .5, .95)
c.salle(rect(19.4, 9.4, 13.2, 1.1)); num(c, 24.0, 9.95, '5a'); c.nom(26.0, 9.95, 'Chambres', 22)
c.escalier(31.0, 9.5, 1.5, .9); c.texte(29.8, 9.95, 'cuisine', 20, italique=True)

# ================= Cale (x 19 à 33) =================
c.texte(26, 12.0, 'Sous la cour : la cale', 22, italique=True)
c.salle(rect(20.6, 13.6, 10.4, 13.6))
c.salle(rect(22.0, 12.6, 1.7, 1.1)); c.escalier(22.1, 12.7, 1.5, 1.0, 'v'); c.texte(25.7, 13.0, 'salle commune', 20, italique=True)
c.salle(rect(18.9, 14.6, 1.2, 1.4)); c.porte(20.35, 15.3, 'v', 1.2, 'ouverte'); c.trait([(18.95, 14.65), (20.05, 15.95)], 1.4, amp=0); c.trait([(20.05, 14.65), (18.95, 15.95)], 1.4, amp=0)
c.texte(19.6, 13.85, 'forge', 20, italique=True)


def vaisseau(x, y, l, h):
    """Coque vue de dessus, l'avant en haut, avec ses membrures."""
    demi = lambda t: (h / 2) * (min(1, t / .34) ** .6) * (1 - .45 * max(0, (t - .8) / .2) ** 2)
    n = 40
    g = Polygon([(x - demi(i / n), y + l * i / n) for i in range(n + 1)] + [(x + demi(i / n), y + l * i / n) for i in range(n, -1, -1)])
    c.forme(affinity.translate(g, .18, .2), ENCRE, 0, opacite=.25)
    c.forme(g, LAITON, 3)
    c.forme(g.buffer(-.22), '#ead3a0', 1.3)
    for i in range(2, 20):
        d = demi(i / 20) - .22
        c.trait([(x - d, y + l * i / 20), (x + d, y + l * i / 20)], 1, '#b59d6c', amp=.01)


vaisseau(25.8, 14.9, 10.6, 3.2)
for s in (-1, 1):
    x = 25.8 + s * 2.15
    c.forme(rect(x - .22, 17.4, .44, 7.0), '#e6d2a2', 1.8)
    for k in range(1, 8):
        c.trait([(x - .22, 17.4 + .87 * k), (x + .22, 17.4 + .87 * k)], 1.2, amp=0)
num(c, 25.8, 17.6, 8); c.nom(25.8, 18.7, 'Vaisseau', 22); c.cristal(25.8, 21.2, .6); c.texte(25.8, 22.3, 'cœur', 20, italique=True)
num(c, 22.0, 18.4, '8a'); c.nom(22.0, 19.4, 'Tableau\nd’outils', 20)
c.forme(rect(20.66, 17.9, .25, 2.6), BOIS, 1.8)
c.table(21.6, 14.5, 1.1, .55); num(c, 23.4, 14.75, '8b'); c.nom(22.35, 15.75, 'Registre', 20)
num(c, 23.6, 26.5, '8c'); c.nom(25.9, 26.5, 'Lune peinte', 21)
c.forme(cercle(28.8, 26.5, .35).difference(cercle(28.65, 26.4, .32)), ROUGE, 1.4)
c.salle(rect(31.5, 20.4, 1.2, 1.4)); c.porte(31.25, 21.1, 'v', .8); num(c, 32.1, 21.1, '8d'); c.nom(29.6, 21.1, 'Niche', 21); c.texte(28.65, 18.9, 'échafaudage', 20, italique=True, angle=-90)

# ================= La route du retour (x 1 à 16) =================
y0 = 19.2
cadre = rect(1.0, y0, 15.0, 8.8)
c.forme(cadre, '#eee3c0', 3)
c._add(f'<clipPath id="r"><path d="{c._path(cadre)}"/></clipPath><g clip-path="url(#r)">')
c.forme(poly((0, 18), (2.4, 18), (3.0, 21), (2.3, 23.5), (3.1, 25.5), (2.4, 29), (0, 29)), EAU, 2.6)
fl = LineString([(6.6, 18), (7.3, 21), (6.7, 23.4), (7.5, 26), (7.0, 29)])
c.forme(fl.buffer(.5, cap_style='flat'), EAU, 2.4)
c.trait([(3.8, 24.6), (5.4, 24.2), (7.0, 24.0), (8.4, 23.8), (9.8, 22.9), (11.0, 23.2), (12.4, 23.3), (13.6, 22.5), (14.2, 22.0)], 3.4, '#6d5a3f', '10 7', amp=.02)
c.forme(rect(6.1, 23.7, 1.8, .6), PIERRE, 2.4)


def ville(x, y, pts):
    for dx, dy, w, h in pts:
        c.forme(rect(x + dx, y + dy, w, h), '#d8b083', 2)
        c.forme(poly((x + dx - .08, y + dy), (x + dx + w / 2, y + dy - .4), (x + dx + w + .08, y + dy)), '#c9a06a', 2)


ville(3.3, 24.2, ((0, 0, .6, .6), (.75, .15, .55, .5))); c.nom(4.1, 25.6, 'Anvil', 24)
ville(8.2, 22.7, ((0, 0, .9, .7),)); num(c, 10.55, 21.4, 9, 1.1); c.nom(8.8, 21.4, 'Auberge\n', 23)
ville(11.2, 22.6, ((0, 0, .55, .55), (.7, -.2, .5, .7))); num(c, 10.5, 24.6, 10, 1.1); c.nom(12.4, 24.6, 'Skingrad', 24)
c.forme(rect(13.7, 21.2, 1.3, 1.0), PIERRE, 2.4)
for x in (13.55, 14.75):
    c.forme(rect(x, 20.8, .4, 1.4), PIERRE, 2.4)
c.nom(14.3, 20.3, 'Bastion', 24)
c.texte(5.0, 23.35, '3 jours', 21, italique=True); c.texte(9.9, 23.65, '1 jour', 21, italique=True); c.texte(13.9, 23.55, '4 jours', 21, italique=True)
c.texte(9.1, 27.2, 'la Strid', 22, italique=True); c.texte(4.9, 20.0, 'le géant', 23, ROUGE, italique=True, mj=True)
c.fleche(5.3, 20.5, 6.5, 22.9, ROUGE, mj=True)
c.texte(12.4, 25.5, 'Vaelor', 23, ROUGE, italique=True, mj=True)
for x, y in ((4.0, 21.6), (4.8, 22.1), (12.0, 20.4), (12.6, 21.2), (15.0, 26.6), (4.6, 27.0)):
    c.arbre(x, y, .4)
c._add('</g>')

LEGENDE = [
    (1, 'La porte', 'La seule entrée du bastion. Le corps de garde (1a) est juste à côté.', False),
    ('1a', 'Le corps de garde', 'Une table, un lit et quelqu’un qui surveille la route.', False),
    (2, 'La cour', 'Toutes les portes donnent dessus. Au milieu, de grands panneaux de bois couvrent la cale (2a).', False),
    ('2a', 'Les panneaux', 'On les écarte le jour du départ, et le vaisseau sort par là.', False),
    (3, 'La forge', 'Son monte-charge descend les grosses pièces dans la cale.', False),
    (4, 'L’écurie', 'Les chevaux et les chariots du chantier.', False),
    (5, 'La cuisine', 'Son escalier monte aux chambres. Le garde-manger est derrière.', False),
    ('5a', 'Les chambres', 'Une par personnage, et un dortoir au bout.', False),
    ('6a', 'La salle commune', 'Le conseil s’y réunit autour de la grande table. Le caravanier Ra’zzir attend près de la cheminée.', False),
    ('6b', 'Les deux petites pièces', 'Le vieux guetteur est dans l’une, la soldate dans l’autre. La cloison est mince et ils s’entendent.', False),
    ('6c', 'L’escalier de la cale', 'Il descend jusqu’à la table du registre.', False),
    (7, 'Le bureau d’Irius', 'Le savant y range ses livres. La croix rouge marque la place de la lettre de Vaelor, si l’agent connaît l’adresse.', False),
    (8, 'Le vaisseau', 'Il pend à des chaînes entre deux échafaudages. Dans ce scénario, c’est encore une carcasse trouée.', False),
    ('8a', 'Le tableau d’outils', 'Au scénario 11, une lime y est rangée à l’envers.', False),
    ('8b', 'La table du registre', 'On y note tout ce qui entre. Au scénario 11, une ligne a bavé.', False),
    ('8c', 'La lune peinte', 'Au scénario 11, les ouvriers y comptent à la craie les jours qui restent.', False),
    ('8d', 'La niche', 'Elle ferme à clé. Le petit fragment d’éthérium y dort dans un coffret de plomb.', False),
    (9, 'L’auberge du pont', 'La partie de cartes avec Livia, puis le genou du géant au-dessus du fleuve.', False),
    (10, 'Skingrad', 'Trois espions suivent le groupe dans les vignes. L’agent Vaelor relève ses messages à la chapelle.', False),
]
SIGNES = 'Si votre bastion est ailleurs, gardez les mêmes pièces et changez le décor autour.'
CIRCULER = 'Dans le bastion, on passe par la cour pour aller partout, et on descend à la cale par la salle commune.'
SCHEMA = schema(
    {'porte': (1, 0, 'Porte\n(entrée)'),
     'cour': (1, 1.1, 'La cour'), 'cuisine': (2, 2.1, 'Cuisine'), 'salle': (1, 2.1, 'Salle\ncommune'), 'forge': (0, 2.1, 'Forge'),
     'chambres': (2, 3.2, 'Chambres'), 'bureau': (1, 3.2, 'Bureau\nd’Irius'), 'cale': (0, 3.2, 'La cale')},
    [('porte', 'cour', ''), ('cour', 'cuisine', ''), ('cour', 'salle', ''), ('cour', 'forge', ''),
     ('cuisine', 'chambres', 'escalier'), ('salle', 'bureau', 'escalier'), ('salle', 'cale', 'escalier'), ('forge', 'cale', 'monte-\ncharge')])
VUES = [
    ('La route du retour', 'On part d’Anvil, à gauche, et on arrive au bastion, à droite.', (1.0, 19.2, 16.0, 28.0), [9, 10]),
    ('Le bastion au rez-de-chaussée', 'On entre par le sud. Le bâtiment du fond est adossé à la falaise.', (0, -1.4, 17, 18.7), [1, '1a', 2, '2a', 3, 4, 5, '6a', '6b', '6c']),
    ('À l’étage', 'Deux étages séparés, avec chacun son escalier.', (18.8, -1.4, 33.2, 11.1), ['5a', 7]),
    ('Dans la cale', 'C’est une immense cave sous la cour. L’escalier et le monte-charge arrivent en haut du plan.', (18.6, 11.4, 33.2, 27.9), [8, '8a', '8b', '8c', '8d']),
]
