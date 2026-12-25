"""Fort Brisegrès. Le nord est en haut. Le logis est à l'ouest de la cour : cachots dessous, arcade au niveau
de la cour, casiers, infirmerie et tour sud à l'étage. Tous les plans gardent cette orientation."""
from carte import *

ID = 'act-i--prison-escape'

# ---------- Le fort entier, vu du ciel (1 case = 3 m) ----------
f = Carte('Le fort', 17, 17, graine=11, exterieur=True)
f.foret(rect(0, 0, 17, 1.3), .8); f.foret(rect(0, 15.9, 6.5, 1.1), .8); f.foret(rect(11, 15.9, 6, 1.1), .8)
f.route([(8.9, 17), (8.9, 14)], 1.3)
f.forme(rect(3, 3, 11.6, 11), '#efe2bd', 0)
f.rempart([(3, 3), (14.6, 3), (14.6, 14), (3, 14), (3, 3)], .7)
f.batiment(rect(3.35, 3.35, 3.5, 8.2))
f.forme(cercle(4.2, 13, 1.75), '#cdbb92', 2.6); f.forme(cercle(4.2, 13, 1.2), '#dcc79c', 1.6)
f.batiment(rect(11.9, 5, 2.35, 4.6)); f.feu(12.6, 6.3, .5); f.feu(13.5, 8, .55)
f.feu(6.1, 7.3, .5)
for y in (4.7, 5.7, 6.7): f.colonne(7.15, y, .13)
f.forme(rect(7.9, 13.6, 2, .8), '#6b5232', 2.4)
f.forme(rect(12.9, 2.6, .9, .8), '#6b5232', 2.2)
f.forme(rect(7.7, 2.6, .9, .8), ROUGE, 2.2, mj=True)
f.escalier(12.6, 11.9, 1.6, 1.1, 'h')
f.nom(5, 4.5, 'Logis', 25); f.nom(9.4, 8.4, 'Cour', 32)
f.nom(4.2, 12.85, 'Tour\nsud', 23)
f.nom(13.1, 9.95, 'Écuries', 24); f.nom(8.9, 15.1, 'Grande porte', 25)
f.nom(13.2, 1.9, 'Poterne', 25); f.nom(8.1, 1.9, 'Porte du nord', 25, mj=True)
f.nom(11.3, 11.6, 'Vers les\nremparts', 23)
f.texte(8.7, 5.7, 'arcade', 24, italique=True)

# ---------- Les cachots, sous le logis ----------
s = Carte('Les cachots', 13, 11, graine=5)
s.salle(rect(1, 4.6, 11, 1.8))
for i in range(3):
    x = 1 + i * 3
    s.salle(rect(x, 1, 2.6, 3.1)); s.porte(x + 1.3, 4.35, 'h', 1.3, 'grille'); s.paille(x + .6, 3.4); s.paille(x + 2, 1.5)
    s.salle(rect(x, 6.9, 2.6, 3.1)); s.porte(x + 1.3, 6.65, 'h', 1.3, 'cassee' if i == 1 else 'grille'); s.paille(x + .6, 9.4); s.paille(x + 2, 7.5)
s.escalier(10.3, 4.75, 1.6, 1.5); s.fleche(11.6, 4.1, 11.6, 3)
s.texte(11.3, 2.5, 'la cour', 21, italique=True)
s.feu(1.4, 5.5, .28); s.texte(2.6, 5.5, 'torche', 21, italique=True)
s.nom(5.3, 2.4, 'Le groupe', 23)
s.nom(5.3, 8.3, 'S’rifa', 23)
s.texte(2.3, 8.3, 'prisonnier', 20, italique=True); s.texte(8.3, 8.3, 'prisonnier', 20, italique=True)
s.texte(2.3, 2.4, 'prisonnier', 20, italique=True); s.texte(8.3, 2.4, 'prisonnier', 20, italique=True)
s.nom(8.6, 5.5, 'Brolin', 21, mj=True); s.fleche(10.2, 5.5, 9.6, 5.5, ROUGE, mj=True)

# ---------- L'étage du logis ----------
e = Carte('L’étage', 14, 17, graine=8)
e.salle(rect(6, 1, 1.8, 10.6))                       # couloir
e.escalier(6.15, 1.1, 1.5, 1.6, 'v')
e.salle(rect(1, 3.6, 4.5, 6.4)); e.porte(5.75, 8.4, 'v', 1.3, 'ouverte')      # casiers
e.salle(rect(8.3, 3.6, 4.7, 6.4)); e.porte(8.05, 8.4, 'v', 1.3, 'simple')     # infirmerie
e.salle(cercle(6.9, 13.9, 2.45)); e.porte(6.9, 11.6, 'h', 1.2, 'simple')      # tour
e.texte(9.7, 1.8, 'escalier de la cour', 21, italique=True)
# casiers
for y in (4.3, 5.4): e.etagere(2.4, y, 2.6, .45)
e.etagere(1.1, 7, .5, 2.8); e.etagere(4.2, 6.9, 1.2, .4)
e.table(4.75, 7.75, .5, 1.3); e.texte(4.35, 9.55, 'banc', 20, italique=True)
e.nom(3.2, 2.9, 'Les casiers', 24)
e.nom(3.25, 8.1, 'Dalia', 22); e.texte(2.9, 8.95, 'blessés', 20, italique=True)
e.ennemi(1.6, 4.5, 'E', mj=True); e.texte(1.75, 5.15, 'Elyndor', 21, ROUGE, gras=True, mj=True, ancre='start')
e.salle(rect(-.6, 3.7, 1.1, 5.5), mj=True); e.porte(.75, 4.4, 'v', .8, 'secrete')
e.texte(-.05, 6.4, 'passage secret', 20, ROUGE, italique=True, angle=-90, mj=True)
e.escalier(-.5, 8.1, .9, 1, 'v', mj=True); e.texte(.75, 10.7, 'vers l’arcade', 20, ROUGE, italique=True, mj=True)
# infirmerie
for y in (4, 5.9): e.lit(12, y)
e.lit(8.6, 4)
e.feu(11.3, 4.6, .5); e.feu(10.4, 5.2, .4); e.feu(12.4, 8.9, .5); e.feu(9.6, 9.1, .35)
e.forme(affinity.rotate(rect(9.6, 7.1, 3, .35), -18), '#6b5232', 2)
e.nom(10.7, 2.9, 'L’infirmerie', 24); e.nom(10.6, 8.2, 'Quintus', 22)
# tour
e.table(7.6, 13.1, 1.1, .8); e.texte(10.7, 13.5, 'la lettre', 21, italique=True); e.trait([(9.7, 13.5), (8.3, 13.5)], 1.6)
e.forme(rect(5, 14.4, .8, .8), '#6b5232', 2); e.feu(5.4, 14.8, .25); e.texte(3, 14.8, 'poêle', 21, italique=True)
e.nom(6.75, 14.4, 'Varo', 22); e.nom(6.9, 16.75, 'La tour sud', 24)
e.texte(3.2, 12.4, 's’écroule\nau 4e cran', 21, ROUGE, italique=True, mj=True)

# ---------- La cour ----------
c = Carte('La cour', 16, 15.5, graine=11)
c.salle(rect(3, 2.4, 9, 10.6))
c.salle(rect(1, 3.4, 1.5, 6))                        # arcade
for y in (4.4, 6.4, 8.4): c.porte(2.75, y, 'v', 1.6, 'ouverte')
c.escalier(1.05, 3.5, 1.4, 1.2, 'v'); c.escalier(1.05, 8.1, 1.4, 1.2, 'v')
c.texte(1.7, 2.85, 'étage', 20, italique=True); c.texte(1.7, 9.95, 'cachots', 20, italique=True)
c.nom(1.75, 6.4, 'Arcade', 22)
c.porte(.75, 7.3, 'v', .8, 'secrete', mj=True)
c.salle(rect(12.5, 3.4, 2.6, 5.4)); c.porte(12.25, 6.2, 'v', 2.2, 'ouverte')  # écuries
for y in (4.7, 6.1, 7.5): c.trait([(13.9, y), (15.1, y)], 2)
c.feu(14.4, 4.2, .4); c.feu(13.5, 8, .4); c.feu(14.5, 7, .35)
c.nom(13.8, 2.9, 'Écuries', 23); c.texte(13.45, 5.5, 'chevaux', 20, italique=True)
c.porte(7.5, 13.25, 'h', 2.4, 'double'); c.fleche(7.5, 13.7, 7.5, 14.6); c.nom(9.95, 14.2, 'Grande porte', 23)
c.texte(5.1, 14.2, 'gardée', 21, ROUGE, italique=True)
c.escalier(10.2, 11.4, 1.7, 1.4, 'h'); c.fleche(12.1, 12.1, 13, 12.1); c.nom(13.6, 11.2, 'Remparts', 23)
c.porte(11, 2.15, 'h', 1, 'grille'); c.salle(rect(10.5, 1, 1, .9)); c.fleche(11, 1.6, 11, .5)
c.nom(13.5, 1.2, 'Poterne', 23); c.texte(11, 2.95, 'égout', 20, italique=True)
c.porte(5, 2.15, 'h', 1, 'simple', mj=True); c.fleche(5, 1.7, 5, .7, ROUGE, mj=True); c.nom(5, .3, 'Porte du nord', 23, mj=True)
c.nom(7.5, 7.75, 'Ammar', 23)
for p in ((6.1, 6.9), (8.9, 6.9), (6.1, 8.7), (8.9, 8.7)): c.ennemi(*p, 'S', mj=False)
c.ennemi(7.5, 5, 'M', mj=False); c.texte(7.5, 4.35, 'mage', 21, ROUGE, italique=True)
c.ennemi(10.2, 7.7, 'L', mj=False); c.texte(10.5, 8.4, 'Larethil', 21, ROUGE, gras=True)
c.texte(7.5, 9.6, 'quatre soldats', 21, ROUGE, italique=True)

PLANS = [
    dict(cle='cachots', carte=s, titre='Les cachots', phrase='Les deux rangées de cellules se font face. Le seul escalier monte vers la cour.'),
    dict(cle='fort', carte=f, titre='Fort Brisegrès vu du ciel', phrase='Les cachots sont sous le logis. Les casiers et l’infirmerie sont à l’étage, et un couloir les relie à la tour sud.'),
    dict(cle='etage', carte=e, cadre=(-1, .4, 13.7, 17.4), titre='L’étage du logis', phrase='On arrive par l’escalier, en haut. Les casiers et l’infirmerie se font face, et le couloir finit chez Varo.'),
    dict(cle='cour', carte=c, titre='La cour', phrase='Le groupe arrive par l’arcade, à gauche. La grande porte, les remparts et l’égout sont de l’autre côté des soldats.'),
]
