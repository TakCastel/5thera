from carte import *

ID = 'act-i--prison-escape'
c = Carte('Fort Brisegrès', 33, 25, graine=11)

# --- Sous-sol (en haut à gauche) ---
c.texte(5.5, -.35, 'Sous-sol : les cachots', 19, italique=True)
c.salle(rect(1, 3.6, 9, 1.8))
for i in range(3):
    x = 1 + i * 3
    c.salle(rect(x, 1, 2.5, 2.1)); c.porte(x + 1.25, 3.35, 'h', 1.2, 'grille'); c.paille(x + .7, 1.6)
    c.salle(rect(x, 5.9, 2.5, 2.1)); c.porte(x + 1.25, 5.65, 'h', 1.2, 'grille'); c.paille(x + .7, 7.4)
c.escalier(8.4, 3.75, 1.5, 1.5)
c.numero(4.7, 4.5, 1)
c.texte(3.6 + 1.6, 6.6, 'S’rifa', 14, italique=True, mj=True)

# --- Rez-de-chaussée ---
c.texte(18, -.25, 'Rez-de-chaussée : la cour', 19, italique=True)
c.salle(rect(14, 3, 14, 9))
c.salle(rect(14, .9, 8, 1.6)); c.porte(18, 2.75, 'h', 3.4, 'ouverte')
c.escalier(14.2, 1, 1.3, 1.4); c.texte(16.45, 1.45, 'cachots', 19, italique=True)
c.escalier(20.5, 1, 1.3, 1.4); c.texte(19.55, 1.45, 'étage', 19, italique=True); c.texte(18, 2.2, 'arcade', 1, italique=True)
for x in (16.9, 18, 19.1):
    c.colonne(x, 2.75, .16)
c.numero(17.4, 7.5, 5)
# écuries
c.salle(rect(28.5, 4, 3.5, 6)); c.porte(28.25, 7, 'v', 2, 'ouverte')
for y in (5, 6.4, 7.8, 9.2):
    c.trait([(30, y), (32, y)], 2)
c.feu(31, 5.6); c.feu(30.7, 8.4); c.feu(31.4, 9.4, .3); c.numero(29.2, 4.7, 6)
# grande porte, remparts, poterne, porte nord
c.porte(21, 12.25, 'h', 2.4, 'double'); c.salle(rect(19.8, 12.5, 2.4, 1.1)); c.fleche(21, 13, 21, 14.2)
c.texte(21, 14.6, 'Grande porte', 25); c.texte(21, 15.4, 'gardée par le Thalmor', 23, ROUGE, italique=True, mj=True)
c.porte(24.5, 2.75, 'h', .8, 'simple', mj=True); c.salle(rect(24, 1.4, 1, 1.1), mj=True); c.fleche(24.5, 1.9, 24.5, .7, mj=True); c.numero(25.8, 1.7, 9, mj=True)
c.salle(rect(11.6, 9.6, 2, 1)); c.porte(13.75, 10.1, 'v', .9, 'grille'); c.fleche(12.6, 10.1, 11, 10.1); c.numero(12.3, 8.9, 8)
c.escalier(26.4, 10.6, 1.4, 1.3); c.numero(25.8, 11.2, 7)
c.puits(17, 9.4, .6); c.caisse(14.4, 11.1); c.caisse(15.1, 11.3); c.tonneau(14.6, 10.7)
for p in ((20.2, 5.4), (22.6, 5.4), (20.2, 7.9), (22.6, 7.9)):
    c.ennemi(*p, 'T')
c.ennemi(24, 6.2, 'L'); c.texte(21.4, 6.1, 'Ammar', 25, italique=True, mj=True)

# --- Premier étage ---
c.texte(9.5, 14.85, 'Premier étage', 19, italique=True)
c.salle(rect(2, 19.4, 20, 1.6))
c.escalier(2.2, 19.5, 1.5, 1.4); c.texte(4.8, 20.2, 'cour', 19, italique=True)
c.salle(rect(6, 16.2, 7, 2.7)); c.porte(9.5, 19.15, 'h', 1.1); c.numero(6.8, 18.1, 2)
for x in (7.4, 9, 10.6):
    c.etagere(x, 16.5, 1, .45); c.etagere(x, 17.4, 1, .45)
c.salle(rect(6, 21.5, 7, 2.7)); c.porte(9.5, 21.25, 'h', 1.1); c.numero(6.8, 23.4, 3)
for x in (8, 9.2, 10.4):
    c.lit(x, 22.5)
c.feu(12.3, 22, .4); c.trait([(8, 23.9), (11.2, 22.9)], 6)
c.ennemi(12.3, 16.8, 'E'); pass
c.salle(cercle(24.6, 20.2, 2.5)); c.porte(22.1, 20.2, 'v', 1.1); c.numero(24.6, 21.6, 4)
c.table(23.8, 19.2, 1.6, .8); c.feu(26.2, 20.4, .3); c.texte(24.6, 17.2, 'Tour sud', 16, italique=True)
# gaines
c.trait([(9.9, 8.6), (11.6, 14.4), (13.2, 16.9)], 3, ROUGE, '8 7', mj=True)
c.texte(9.7, 11.6, 'gaines d’entretien', 14, ROUGE, italique=True, mj=True)

# --- Noms écrits sur le plan ---
c.nom(6.6, 4.5, 'Cachots'); c.nom(9.9, 18.4, 'Casiers'); c.nom(9.6, 21.95, 'Infirmerie')
c.nom(24.6, 18.4, 'Bureau\ndu capitaine', 18); c.nom(17.4, 6.4, 'Cour', 34); c.nom(30.25, 7.1, 'Écuries', 28)
c.nom(25.3, 9, 'Escalier\ndes remparts', 27); c.nom(12.3, 11.5, 'Poterne', 27); c.nom(28.3, 1.7, 'Porte nord', 27, mj=True)

LEGENDE = [
    (1, 'Les cachots', 'La partie commence ici. Six cellules le long d’un couloir, et un escalier qui monte vers la cour.', False),
    (2, 'La salle des casiers', 'Les affaires confisquées, le dossier secret et l’espion Elyndor. La sergente Dalia garde la porte.', False),
    (3, 'L’infirmerie', 'Elle brûle. Le jeune Quintus est coincé sous une poutre.', False),
    (4, 'Le bureau du capitaine', 'Varo y brûle ses papiers. La tour s’effondre au quatrième cran.', False),
    (5, 'La cour', 'On y passe forcément pour sortir. Larethil y tient Ammar prisonnier.', False),
    (6, 'Les écuries', 'Elles brûlent. On peut lâcher les chevaux au milieu des elfes.', False),
    (7, 'L’escalier des remparts', 'La sortie rapide, sous les flèches.', False),
    (8, 'La poterne', 'La sortie discrète. Il faut une clé et un peu de temps.', False),
    (9, 'La porte nord', 'Elyndor est le seul à la connaître.', True),
]
SIGNES = 'Les pastilles rouges sont les ennemis. T : soldat du Thalmor. L : Larethil. E : Elyndor.'
CIRCULER = 'Les personnages partent des cachots, tout en bas du fort. Quel que soit leur chemin, ils finissent par traverser la cour.'
SCHEMA = schema(
    {'cachots': (0, 0, 'Cachots\n(départ)'), 'casiers': (2, 0, 'Casiers'), 'etage': (1.5, 1, 'Couloir\nde l’étage'),
     'cour': (.5, 2, 'La cour'), 'inf': (2, 2, 'Infirmerie'), 'tour': (1, 0, 'Bureau\ndu capitaine'),
     'remparts': (0, 3, 'Remparts'), 'poterne': (1, 3, 'Poterne'), 'nord': (2, 3, 'Porte nord', True)},
    [('cachots', 'cour', 'escalier'), ('cour', 'etage', 'escalier'), ('etage', 'casiers', ''), ('etage', 'inf', ''), ('etage', 'tour', ''),
     ('cour', 'remparts', 'sortie'), ('cour', 'poterne', 'sortie'), ('cour', 'nord', 'sortie secrète', True)])
VUES = [
    ('Au sous-sol', 'Les personnages se réveillent dans ces cellules.', (0, -.9, 11.4, 9.2), [1]),
    ('Au premier étage', 'On y monte depuis la cour. Chaque porte cache une scène.', (.9, 14.2, 13.9, 25), [2, 3]),
    ('Au bout du couloir', 'La tour sud est la suite du même couloir.', (17.5, 16.2, 28, 24), [4]),
    ('Au rez-de-chaussée', 'Les deux escaliers sont en haut à gauche. Les sorties sont marquées par des flèches.', (10.5, .3, 32.9, 16.1), [5, 6, 7, 8, 9]),
]
