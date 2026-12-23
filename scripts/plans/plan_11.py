from carte import *

ID = 'act-iii--dawn-of-cyrodiil'
c = Carte('Les trois voyages', 30.2, 27.6, echelle='1 case = 2 pas à Vilverin et dans la bibliothèque, 10 pas dans le marais', graine=41)
BOIS, CUIVRE, BLANC = '#d9c59a', '#b5652b', '#fbf6e8'


def num(c, x, y, n, k=1.0, mj=False):
    """Pastille numérotée, agrandie k fois pour les vues larges."""
    c._add(f'<circle cx="{x * C:.1f}" cy="{y * C:.1f}" r="{15 * k:.1f}" fill="{SOL}" stroke="{ENCRE}" stroke-width="{2.4 * k:.1f}"/><text x="{x * C:.1f}" y="{y * C + 6.5 * k:.1f}" font-family="{SERIF}" font-size="{19 * k:.0f}" font-weight="bold" fill="{ENCRE}" text-anchor="middle">{escape(str(n))}</text>', mj)


def pion(c, x, y, t, k=1.0, mj=True):
    c._add(f'<circle cx="{x * C:.1f}" cy="{y * C:.1f}" r="{12 * k:.1f}" fill="{ROUGE}"/><text x="{x * C:.1f}" y="{y * C + 5.5 * k:.1f}" font-family="{SERIF}" font-size="{16 * k:.0f}" font-weight="bold" fill="{SOL}" text-anchor="middle">{escape(t)}</text>', mj)


# ================= 1. Vilverin (x 0 à 12) =================
T, I = 21, 20
X = 4.9
c.texte(5.6, -.6, 'Le dépôt de Vilverin', 24, italique=True)
# annexe
c.salle(rect(1.9, .8, 6.0, 5.6))
for y in (2.6, 5.0):
    for x in (.95, 7.85):
        c.salle(rect(x, y - .7, 1.0, 1.4)); c.forme(rect(x + .22, y - .5, .55, 1.0), '#d8c8a2', 1.6)
        pion(c, x + .5, y, 'M')
for x, y in ((2.4, 3.8), (7.4, 3.8), (2.4, 1.4), (7.4, 1.4)):
    c.trait([(x, y), (X, 1.75)], 2.2, CUIVRE, amp=.02)
    c.cristal(x, y, .4)
c.forme(rect(X - .7, 1.2, 1.4, .9), BLANC, 2.2); c.forme(rect(X - .3, 1.42, .6, .45), '#d9b878', 2)
num(c, 4.2, 2.8, 8); c.nom(5.35, 2.8, 'Socle', T)
num(c, 4.0, 5.2, 7); c.nom(5.4, 5.2, 'Annexe', T)
c.porte(X, 6.65, 'h', 1.8, 'ouverte'); c.colonne(X - 1.1, 6.65, .2); c.colonne(X + 1.1, 6.65, .2); c.texte(6.5, 7.4, 'arche', I, italique=True)
# réserve
c.salle(rect(2.0, 6.9, 5.8, 6.6))
for y in (7.8, 10.2):
    c.etagere(2.1, y, .6, 2.0)
c.etagere(7.1, 8.0, .6, 2.6)
for x, y in ((3.0, 8.0), (3.0, 10.6), (6.3, 8.4), (6.4, 9.8)):
    c.caisse(x, y, .5)
num(c, 4.0, 9.4, 5); c.nom(5.4, 9.4, 'Réserve', T)
# galerie
gal = LineString([(7.0, 12.4), (9.6, 12.4), (10.4, 13.4), (10.4, 20.6)]).buffer(.38, join_style='round', cap_style='flat')
c.forme(gal, EAU, 2.4, mj=True); c.puits(6.9, 12.4, .55); c.nom(5.6, 12.4, 'Puits', T)
num(c, 10.4, 15.4, 6, mj=True); c.nom(8.95, 15.1, 'Galerie\ninondée', T, mj=True); c.fleche(10.4, 19.7, 10.4, 18.2, ROUGE, mj=True)
# poste de garde
c.porte(X, 13.75, 'h', 1.3, 'grille'); num(c, 2.6, 12.85, 4); c.nom(3.85, 12.85, 'Grille', T)
c.salle(rect(2.4, 14.0, 5.0, 2.7))
for y in (14.15, 15.0, 15.85):
    c.forme(rect(2.5, y, 1.3, .65), SOL, 1.6); c.forme(rect(2.57, y + .08, .3, .5), '#e3d3ab', 1.1)
num(c, 4.3, 15.1, 3); c.nom(5.75, 14.85, 'Poste\nde garde', T); c.table(5.9, 15.95, 1.2, .6); pion(c, 6.95, 14.45, 'H')
# escalier, rivage
c.porte(X, 16.95, 'h', 1.2, 'ouverte'); c.salle(rect(X - .7, 17.2, 1.4, 1.9)); c.escalier(X - .65, 17.35, 1.3, 1.5, 'v')
num(c, 3.4, 18.1, 2); c.nom(7.0, 18.1, 'Escalier', T)
c.eau(poly((0, 20.6), (3, 20.4), (6, 20.7), (9, 20.4), (12, 20.6), (12, 21.9), (0, 21.9)))
for x in (2.7, 3.7, 6.2, 7.2):
    c.forme(cercle(x, 19.7, .26), BLANC, 2.2)
c.fleche(X, 20.2, X, 19.3); num(c, 1.3, 19.6, 1); c.nom(8.6, 19.6, 'Rivage', T)
c.texte(5.0, 21.25, 'lac Rumare', I, italique=True)

# rappel des temps de voyage
c.forme(rect(1.2, 23.0, 9.6, 3.6), SOL, 2.4); c.forme(rect(1.34, 23.14, 9.32, 3.32), 'none', 1)
c.texte(6.0, 23.75, 'Cases d’horloge', 22, gras=True)
c.texte(6.0, 24.55, 'Vilverin : 1 case\nLa bibliothèque : 1 case\nLe Marais noir : 3 cases', 20)

# ================= 2. La bibliothèque (x 14 à 29) =================
T, I = 23, 21
c.texte(24.2, -.6, 'La bibliothèque sous la ville', 25, italique=True)
c.salle(rect(14.4, 4.0, 1.9, 1.8)); c.escalier(14.5, 4.1, 1.7, 1.6)
c.salle(rect(16.2, 2.6, 4.0, 4.6)); c.salle(rect(20.1, .6, 9.2, 8.6))
c._add(f'<defs><linearGradient id="nh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{ENCRE}" stop-opacity=".7"/><stop offset="1" stop-color="{ENCRE}" stop-opacity="0"/></linearGradient>'
       f'<linearGradient id="nb" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="{ENCRE}" stop-opacity=".7"/><stop offset="1" stop-color="{ENCRE}" stop-opacity="0"/></linearGradient></defs>')
for y in (1.0, 2.4, 6.8, 8.2):
    for x in (20.8, 24.9):
        c.etagere(x, y, 3.5, .6)
c._add(f'<rect x="{20.1 * C}" y="{.6 * C}" width="{9.2 * C}" height="{2.6 * C}" fill="url(#nh)"/><rect x="{20.1 * C}" y="{6.6 * C}" width="{9.2 * C}" height="{2.6 * C}" fill="url(#nb)"/>')
c.forme(rect(19.2, 3.7, .5, 2.4), BOIS, 2.2); c.forme(rect(19.27, 4.65, .36, .5), BLANC, 1.4)
num(c, 16.75, 3.3, 9); c.nom(18.6, 3.3, 'Comptoir', T); pion(c, 18.6, 4.9, 'G')
c.texte(23.1, 4.9, 'allée centrale', I, italique=True); c.fleche(21.0, 5.6, 25.0, 5.6)
c.forme(rect(28.3, 4.2, .8, 1.4), '#c9a06a', 2.6); c.trait([(28.3, 4.9), (29.1, 4.9)], 1.4, amp=0)
num(c, 27.7, 4.0, 10); c.nom(26.8, 4.9, 'Meuble', T)
for x, y in ((24.6, 3.7), (24.6, 6.2)):
    pion(c, x, y, 'M')
c.texte(15.0, 6.6, 'entrée', I, italique=True)

# ================= 3. Le Marais noir (x 13,4 à 29,8) =================
T, I = 26, 25
X0, Y0, LW, LH = 13.4, 11.2, 16.4, 15.8
c.texte(21.6, 10.5, 'Le Marais noir', 26, italique=True)
c.forme(rect(X0, Y0, LW, LH), '#dcdcb4', 3)
c._add(f'<clipPath id="m"><path d="{c._path(rect(X0, Y0, LW, LH))}"/></clipPath><g clip-path="url(#m)">')


def tache(x, y, rx, ry, fond, bord=ENCRE, n=24):
    g = Polygon([(x + rx * c.r.uniform(.93, 1.05) * math.cos(2 * math.pi * i / n), y + ry * c.r.uniform(.93, 1.05) * math.sin(2 * math.pi * i / n)) for i in range(n)]).buffer(.35).buffer(-.35)
    c.forme(g, fond, 1.8, bord)
    return g


tache(23.8, 14.2, 5.4, 2.5, '#aac3b6')
tourbe = tache(23.8, 23.0, 5.3, 3.4, '#b9a876', '#6d5a3f')


def passerelle(pts, l=.3):
    ln = LineString(pts)
    c.forme(ln.buffer(l / 2, cap_style='flat'), '#cdb486', 1.8)
    n = int(ln.length / .3)
    for i in range(1, n):
        a, b = ln.interpolate(i / n, normalized=True), ln.interpolate(min(1, i / n + .01), normalized=True)
        t = math.atan2(b.y - a.y, b.x - a.x) + math.pi / 2
        c.trait([(a.x - l / 2 * math.cos(t), a.y - l / 2 * math.sin(t)), (a.x + l / 2 * math.cos(t), a.y + l / 2 * math.sin(t))], 1, amp=0)


HUTTES = [(19.6, 13.4), (21.4, 12.6), (26.4, 12.6), (28.2, 13.5), (20.4, 15.3), (22.2, 15.6), (25.6, 15.6), (27.4, 15.3)]
passerelle([(19.6, 14.4), (28.2, 14.4)])
for x, y in HUTTES:
    passerelle([(x, y), (x, 14.4)])
passerelle([(23.8, 14.4), (23.8, 21.8)], .8)
for x, y in HUTTES:
    c.forme(cercle(x, y, .55), '#d8bf83', 2)
    for k in range(9):
        a = 2 * math.pi * k / 9
        c.trait([(x + .12 * math.cos(a), y + .12 * math.sin(a)), (x + .5 * math.cos(a), y + .5 * math.sin(a))], 1.1, '#6d5a3f', amp=0)
num(c, 22.7, 13.2, 11, 1.25); c.nom(24.4, 13.2, 'Village', T)
c.forme(rect(22.8, 21.9, 2.0, 1.7), '#cdbb92', 3); c.forme(rect(23.1, 22.4, 1.4, .95), SOL, 1.8); c.forme(rect(23.45, 21.8, .7, .45), ENCRE, 1)
num(c, 23.8, 22.9, 12, 1.2); c.nom(23.8, 24.3, 'Abri de pierre', T)
c.texte(20.7, 22.8, 'tourbe', I, italique=True)
num(c, 25.0, 18.6, 13, 1.25); c.nom(27.2, 18.6, 'Passerelle', T)
for _ in range(150):
    x, y = c.r.uniform(13.7, 17.6), c.r.uniform(14.0, 25.6)
    if 17.2 < y < 20.9:
        continue
    c.trait([(x, y), (x + c.r.uniform(-.06, .06), y - .6)], 1.6, '#5f7043', amp=.01)
    if c.r.random() < .4:
        c.trait([(x, y - .55), (x, y - .8)], 3.8, '#7a5a33', amp=0)
num(c, 15.6, 17.8, 14, 1.25); c.nom(15.6, 18.9, 'Roseaux', T)
c.fleche(13.6, 19.9, 15.6, 19.9); c.texte(16.7, 19.9, 'entrée', I, italique=True)
c.trait([(18.3, 13.6), (18.1, 16), (18.4, 18.5), (18.1, 21), (18.3, 25.4)], 3, ROUGE, '4 8', mj=True)
c.texte(20.3, 17.3, 'fil d’alarme', I, ROUGE, italique=True, mj=True)
for x, y, t in ((23.8, 17.0, 'T'), (23.8, 18.2, 'T'), (23.8, 19.4, 'L'), (23.8, 20.6, 'T')):
    pion(c, x, y, t, 1.2)
c.texte(27.2, 21.6, 'pêcheurs', I, ROUGE, italique=True, mj=True)
for x, y in ((25.6, 22.3), (26.4, 22.6), (27.2, 22.7), (28.0, 22.5)):
    pion(c, x, y, 'P', .9)
for x, y in ((14.3, 12.0), (15.5, 11.9), (16.6, 12.3), (29.0, 17.0), (28.9, 25.9), (27.8, 26.3), (17.0, 26.4), (18.4, 26.3)):
    c.arbre(x, y, .45)
c._add('</g>')

LEGENDE = [
    (1, 'Le rivage', 'De vieilles colonnes blanches au bord du lac. L’escalier s’ouvre entre elles.', False),
    (2, 'L’escalier', 'Il descend au poste de garde.', False),
    (3, 'Le poste de garde', 'Hestor (H) reçoit le groupe à sa table, avec ses deux lettres.', False),
    (4, 'La grille', 'Elle est fermée. Hestor a la clé.', False),
    (5, 'La réserve', 'Des caisses numérotées partout, et un puits dans un coin.', False),
    (6, 'La galerie inondée', 'Elle part du lac et ressort par le puits, derrière la grille. On y nage sans test, mais on laisse des traces mouillées.', True),
    (7, 'L’annexe', 'Des morts gardiens (M) dorment dans les niches, un par personnage. Ils ne passent jamais l’arche.', False),
    (8, 'Le socle', 'La bride est dans ce coffret. Si on l’arrache à ses fils de cuivre, la lumière s’éteint et les morts se lèvent.', False),
    (9, 'Le comptoir', 'Le greffier fantôme (G) y inscrit les visiteurs. Il n’est pas dangereux.', False),
    (10, 'Le meuble', 'La carte du ciel est dedans. Si on force la serrure, des morts (M) sortent des allées.', False),
    (11, 'Le village', 'Une vingtaine de maisons sur pilotis. Il n’y a plus personne dedans.', False),
    (12, 'L’abri de pierre', 'Les plaques de verre sont là, sous la boue. Les pêcheurs (P) le vident à la chaîne.', False),
    (13, 'La passerelle', 'Cent pas de planches. Larethil (L) et ses soldats (T) s’y tiennent, avec deux plaques déjà sorties.', False),
    (14, 'Les roseaux', 'Le groupe arrive ici. Un fil enchanté donne l’alarme, Furtivité DD 14 pour l’éviter.', False),
]
SIGNES = 'Larethil a trois soldats, ou cinq si Vaelor a envoyé du renfort. La galerie est dessinée plus courte qu’en vrai. Pour le bastion et sa cale, prenez le plan du scénario 10.'
CIRCULER = 'Le groupe part du bastion et y revient après chaque voyage. Il choisit l’ordre. La pièce à rapporter est toujours au bout du chemin.'
SCHEMA = schema(
    {'bastion': (1, 0, 'Le bastion\n(départ)'),
     'poste': (0, 1.2, 'Vilverin\nposte de garde'), 'reserve': (0, 2.2, 'Réserve'), 'annexe': (0, 3.2, 'Annexe\n(la bride)'),
     'comptoir': (1, 1.2, 'Bibliothèque\ncomptoir'), 'meuble': (1, 3.2, 'Meuble\n(la carte)'),
     'roseaux': (2, 1.2, 'Marais noir\nroseaux'), 'pass': (2, 2.2, 'Passerelle'), 'abri': (2, 3.2, 'Abri\n(le verre)')},
    [('bastion', 'poste', '1 case'), ('bastion', 'comptoir', '1 case'), ('bastion', 'roseaux', '3 cases'), ('poste', 'reserve', 'grille'), ('reserve', 'annexe', 'arche'),
     ('comptoir', 'meuble', 'allée centrale'), ('roseaux', 'pass', ''), ('pass', 'abri', '')])
VUES = [
    ('Le dépôt de Vilverin', 'On arrive par le lac, en bas, et on remonte vers le nord jusqu’à la bride.', (0, -1.3, 12, 21.9), [1, 2, 3, 4, 5, 6, 7, 8]),
    ('La bibliothèque sous la ville', 'On descend par la gauche. La carte est tout au bout de l’allée.', (13.8, -1.3, 29.9, 9.9), [9, 10]),
    ('Le Marais noir', 'Le groupe est caché à gauche, dans les roseaux. Le verre est au sud.', (13.4, 11.2, 29.8, 27.0), [11, 12, 13, 14]),
]
