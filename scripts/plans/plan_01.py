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
c.numero(4.6, 4.5, 1)
c.texte(3.6 + 1.6, 6.6, 'S’rifa', 14, italique=True, mj=True)

# --- Rez-de-chaussée ---
c.texte(18, -.25, 'Rez-de-chaussée : la cour', 19, italique=True)
c.salle(rect(14, 3, 14, 9))
c.salle(rect(14, .9, 8, 1.6)); c.porte(18, 2.75, 'h', 3.4, 'ouverte')
c.escalier(14.2, 1, 1.3, 1.4); c.texte(16.45, 1.45, 'des cachots', 13, italique=True)
c.escalier(20.5, 1, 1.3, 1.4); c.texte(19.55, 1.45, 'à l’étage', 13, italique=True); c.texte(18, 2.2, 'arcade', 13, italique=True)
for x in (16.9, 18, 19.1):
    c.colonne(x, 2.75, .16)
c.numero(21, 7, 5)
# écuries
c.salle(rect(28.5, 4, 3.5, 6)); c.porte(28.25, 7, 'v', 2, 'ouverte')
for y in (5, 6.4, 7.8, 9.2):
    c.trait([(30, y), (32, y)], 2)
c.feu(31, 5.6); c.feu(30.7, 8.4); c.feu(31.4, 9.4, .3); c.numero(29.2, 4.7, 6)
# grande porte, remparts, poterne, porte nord
c.porte(21, 12.25, 'h', 2.4, 'double'); c.salle(rect(19.8, 12.5, 2.4, 1.1)); c.fleche(21, 13, 21, 14.2)
c.texte(21, 14.6, 'Grande porte', 14); c.texte(21, 15.1, 'gardée par le Thalmor', 13, ROUGE, italique=True, mj=True)
c.porte(24.5, 2.75, 'h', .8, 'simple', mj=True); c.salle(rect(24, 1.4, 1, 1.1), mj=True); c.fleche(24.5, 1.9, 24.5, .7, mj=True); c.numero(25.8, 1.7, 9, mj=True)
c.salle(rect(11.6, 9.6, 2, 1)); c.porte(13.75, 10.1, 'v', .9, 'grille'); c.fleche(12.6, 10.1, 11, 10.1); c.numero(12.3, 8.9, 8)
c.escalier(26.4, 10.6, 1.4, 1.3); c.numero(25.8, 11.2, 7)
c.puits(17, 9.4, .6); c.caisse(14.4, 11.1); c.caisse(15.1, 11.3); c.tonneau(14.6, 10.7)
for p in ((20.2, 5.4), (22.6, 5.4), (20.2, 7.9), (22.6, 7.9)):
    c.ennemi(*p, 'T')
c.ennemi(24, 6.2, 'L'); c.texte(21.4, 6.1, 'Ammar', 14, italique=True, mj=True)

# --- Premier étage ---
c.texte(9.5, 14.85, 'Premier étage', 19, italique=True)
c.salle(rect(2, 19.4, 20, 1.6))
c.escalier(2.2, 19.5, 1.5, 1.4); c.texte(4.7, 20.2, 'de la cour', 13, italique=True)
c.salle(rect(6, 16.2, 7, 2.7)); c.porte(9.5, 19.15, 'h', 1.1); c.numero(6.8, 18.1, 2)
for x in (7.4, 9, 10.6):
    c.etagere(x, 16.5, 1, .45); c.etagere(x, 17.4, 1, .45)
c.salle(rect(6, 21.5, 7, 2.7)); c.porte(9.5, 21.25, 'h', 1.1); c.numero(6.8, 23.4, 3)
for x in (8, 9.2, 10.4):
    c.lit(x, 22.4)
c.feu(12.3, 22, .4); c.trait([(8.2, 23.8), (11, 22.2)], 6)
c.ennemi(12.3, 16.8, 'E'); pass
c.salle(cercle(24.6, 20.2, 2.5)); c.porte(22.1, 20.2, 'v', 1.1); c.numero(24.6, 21.6, 4)
c.table(23.8, 19.2, 1.6, .8); c.feu(26.2, 20.4, .3); c.texte(24.6, 17.2, 'Tour sud', 16, italique=True)
# gaines
c.trait([(9.9, 8.6), (11.6, 14.4), (13.2, 16.9)], 3, ROUGE, '8 7', mj=True)
c.texte(9.7, 11.6, 'gaines d’entretien', 14, ROUGE, italique=True, mj=True)

LEGENDE = [
    (1, 'Les cachots', 'Six cellules de part et d’autre d’un couloir. L’escalier monte au bord de la cour, d’où un autre mène au premier étage.', False),
    (2, 'La salle des casiers', 'Les affaires confisquées et le dossier. La sergente Dalia en garde la porte, Elyndor fouille au fond.', False),
    (3, 'L’infirmerie', 'En feu. Quintus est coincé sous une poutre, la clé de la poterne autour du cou.', False),
    (4, 'Le bureau du capitaine', 'Dans la tour sud, au bout du couloir. Elle s’effondre au quatrième cran de l’horloge.', False),
    (5, 'La cour', 'Larethil, son escorte et Ammar. Tous les chemins y passent.', False),
    (6, 'Les écuries', 'Elles brûlent. On peut lâcher les chevaux dans la cour.', False),
    (7, 'L’escalier des remparts', 'Sortie rapide, à découvert. L’avance sur les poursuivants, qu’on appelle la Distance, commence à 2.', False),
    (8, 'La poterne', 'Petite porte de derrière, fermée par une grille. La Distance commence à 3.', False),
    (9, 'La porte nord', 'Elyndor est le seul à la connaître. La Distance commence à 3, sans test.', True),
]
SIGNES = 'T : soldat du Thalmor. L : Larethil. E : Elyndor. Pointillé rouge : passage par les gaines d’entretien.'
