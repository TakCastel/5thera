"""Carte pensée pour le téléphone (plans 12 à 15) : pastilles et pions à la taille voulue, et éléments réservés aux joueurs."""
from carte import *
from carte import _lines


class CarteTel(Carte):
    def __init__(self, *a, **k):
        super().__init__(*a, **k)
        self.pour_joueurs = []

    def svg(self, joueurs=False, **k):
        n = len(self.dessus)
        if joueurs:
            self.dessus += [(False, s) for s in self.pour_joueurs]
        s = super().svg(joueurs, **k)
        del self.dessus[n:]
        return s

    def num(self, x, y, n, k=1.1, mj=False):
        """Pastille numérotée agrandie k fois."""
        self._add(f'<g transform="translate({x * C:.1f} {y * C:.1f}) scale({k})">', mj)
        self.numero(0, 0, n, mj)
        self._add('</g>', mj)

    def pion(self, x, y, lettre, k=1.3, mj=True):
        self._add(f'<g transform="translate({x * C:.1f} {y * C:.1f}) scale({k})">', mj)
        self.ennemi(0, 0, lettre, mj)
        self._add('</g>', mj)

    def nom_joueurs(self, x, y, t, taille=21):
        """Un mot que seul le plan des joueurs montre."""
        self.nom(x, y, t, taille)
        self.pour_joueurs.append(self.dessus.pop()[1])


def coupole(k, X, Y, r=5.0, bras=True):
    """La salle ronde, son instrument et les marches de la porte ronde."""
    e = r / 5
    for a, q in ((22, 2.9), (158, 2.9)) if bras else ():
        a = math.radians(a)
        p0, p1 = (X + 1.3 * e * math.cos(a), Y + 1.3 * e * math.sin(a)), (X + q * e * math.cos(a), Y + q * e * math.sin(a))
        k.trait([p0, p1], 6, amp=0); k.trait([p0, p1], 3, '#d9b878', amp=0); k.forme(cercle(*p1, .24 * e), '#d9b878', 1.8)
    for q, f in ((1.75, '#d8c8a2'), (1.4, '#d9b878'), (1.1, SOL)):
        k.forme(cercle(X, Y, q * e), f, 2)
    k.escalier(X - .45 * e, Y - .15 * e, .9 * e, 1.0 * e, 'v')
    k.forme(rect(X - .6 * e, Y - .6 * e, 1.2 * e, .36 * e), '#d8c8a2', 2.8)
