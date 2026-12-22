import Link from 'next/link'
import { BookHeading } from '@/components/BookHeading'
import { BookPage } from '@/components/BookPage'
import { BookSection } from '@/components/BookSection'
import { Hero } from '@/components/Hero'
import { RuleBox } from '@/components/RuleBox'

export const metadata = { title: 'Les règles' }

export default function Page() {
  return (
    <BookPage>
      <Hero
        art="regles"
        eyebrow="Pour les joueurs et le MJ"
        title="Les règles"
        subtitle="Un dé à vingt faces, une compétence, une difficulté. L’essentiel tient sur cette page, le détail dans les quatre suivantes."
      />

      <BookSection title="Le jet">
        <p>
          Quand l’issue d’une action est incertaine et que l’échec changerait quelque chose, le joueur lance un dé à vingt
          faces (1d20), ajoute le niveau de la compétence qui convient et compare le total au degré de difficulté, le DD,
          annoncé par le maître du jeu.
        </p>
        <ul>
          <li>
            <strong>Total égal ou supérieur au DD :</strong> réussite.
          </li>
          <li>
            <strong>Raté de 1 à 4 points :</strong> réussite avec un prix.
          </li>
          <li>
            <strong>Raté de 5 points ou plus :</strong> échec, et la situation se complique.
          </li>
          <li>
            <strong>20 naturel :</strong> réussite, quel que soit le DD. <strong>1 naturel :</strong> échec, quel que soit
            le total.
          </li>
        </ul>
        <p>
          Si l’action est facile, ou si rien de grave n’arrive en cas d’échec, on ne lance pas le dé : le personnage y
          arrive.
        </p>
        <BookHeading>Un exemple</BookHeading>
        <p>
          Dro’zhan veut passer sous la fenêtre d’un poste de garde. Il a Furtivité à +4 et le MJ annonce un DD de 12. Avec un
          8 au dé, il obtient 12 et passe. Avec un 5, il obtient 9 : il rate de 3 points, il passe donc, mais sa gourde reste
          accrochée à la palissade. Avec un 2, il obtient 6 et le volet s’ouvre.
        </p>
      </BookSection>

      <BookSection title="Choisir le DD">
        <div className="table-wrap">
          <table className="stat-table">
            <thead>
              <tr>
                <th>DD</th>
                <th>Difficulté</th>
                <th>Par exemple</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>8</td>
                <td>Facile sous pression</td>
                <td>Grimper sur un toit bas pendant qu’on vous cherche</td>
              </tr>
              <tr>
                <td>10</td>
                <td>Ordinaire</td>
                <td>Suivre des traces fraîches dans la boue</td>
              </tr>
              <tr>
                <td>12</td>
                <td>Sérieux</td>
                <td>Ouvrir la serrure d’une cellule impériale</td>
              </tr>
              <tr>
                <td>15</td>
                <td>Difficile</td>
                <td>Convaincre un garde méfiant de désobéir</td>
              </tr>
              <tr>
                <td>18</td>
                <td>Exceptionnel</td>
                <td>Désarmer un mécanisme dwemer encore sous pression</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          La difficulté monte avec la campagne : DD 8 à 13 dans l’acte I, 10 à 15 dans l’acte II, 12 à 17 dans l’acte III, 13
          à 18 dans l’acte IV.
        </p>

        <BookHeading>Vos chances</BookHeading>
        <div className="table-wrap">
          <table className="stat-table">
            <thead>
              <tr>
                <th>Compétence</th>
                <th>DD 10</th>
                <th>DD 12</th>
                <th>DD 15</th>
                <th>DD 18</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>+0</td>
                <td>55 %</td>
                <td>45 %</td>
                <td>30 %</td>
                <td>15 %</td>
              </tr>
              <tr>
                <td>+2</td>
                <td>65 %</td>
                <td>55 %</td>
                <td>40 %</td>
                <td>25 %</td>
              </tr>
              <tr>
                <td>+4</td>
                <td>75 %</td>
                <td>65 %</td>
                <td>50 %</td>
                <td>35 %</td>
              </tr>
              <tr>
                <td>+8</td>
                <td>95 %</td>
                <td>85 %</td>
                <td>70 %</td>
                <td>55 %</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          Ces chiffres sont ceux de la réussite franche. La réussite avec un prix ajoute jusqu’à 20 points : avec +2 contre
          DD 12, on obtient ce qu’on voulait trois fois sur quatre, à condition d’accepter la note.
        </p>
      </BookSection>

      <BookSection title="Réussir avec un prix">
        <p>
          Le personnage atteint son but et le MJ choisit ce que cela coûte. Le prix doit se voir tout de suite dans la
          scène, et rester plus léger qu’un échec.
        </p>
        <ul>
          <li>
            <strong>Du bruit :</strong> la porte cède, quelqu’un l’a entendue céder.
          </li>
          <li>
            <strong>Du temps :</strong> la serrure s’ouvre, mais la relève arrive.
          </li>
          <li>
            <strong>Du matériel :</strong> un crochet casse, la corde reste derrière vous.
          </li>
          <li>
            <strong>De la peau :</strong> 1d4 points de Santé.
          </li>
          <li>
            <strong>Une dette :</strong> le témoin se tait et passera réclamer.
          </li>
        </ul>
        <RuleBox label="Règle" title="Quand il n’y a pas de prix">
          <p>
            Les jets d’attaque, de défense, d’initiative et de Sang-froid, ainsi que le jet d’un personnage à terre, sont
            tranchés : on réussit ou on rate. Un 1 naturel est toujours un échec complet.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Agir à plusieurs">
        <BookHeading>Aider</BookHeading>
        <p>
          Un seul personnage peut en aider un autre. Il explique comment, et celui qui agit gagne +2. En échange, les deux
          partagent les conséquences : si la passerelle s’effondre, ils tombent ensemble.
        </p>
        <BookHeading>Test de groupe</BookHeading>
        <p>
          Quand tout le monde fait la même chose, traverser un camp endormi par exemple, chacun lance le dé. Si au moins la
          moitié du groupe réussit, le groupe réussit.
        </p>
        <BookHeading>Opposition</BookHeading>
        <p>
          Contre un PNJ, le DD vaut 10 plus la compétence du PNJ. Mentir à un douanier qui a Perception +3 se joue donc
          contre DD 13. Entre deux personnages joueurs, chacun lance 1d20 et ajoute sa compétence ; le plus haut l’emporte,
          et l’égalité va à celui qui se défend.
        </p>
      </BookSection>

      <BookSection title="Compétences, Savoir et Sang-froid">
        <p>
          Il y a quinze compétences, de 0 (aucune formation) à 10 (une légende). Un personnage débute avec trois compétences
          à +4 et trois à +2. Il possède aussi un domaine de Savoir à +4, lié à son passé. Le Sang-froid sert à tenir devant
          ce qui dépasse l’entendement. Tout est décrit dans la page{' '}
          <Link href="/regles/mecaniques">Compétences</Link>.
        </p>
      </BookSection>

      <BookSection title="Le combat en bref">
        <ul>
          <li>
            <strong>Qui commence ?</strong> Chaque joueur teste Perception DD 12. Ceux qui réussissent agissent avant
            l’ennemi.
          </li>
          <li>
            <strong>À votre tour :</strong> un déplacement et une action.
          </li>
          <li>
            <strong>Attaquer :</strong> Combat au contact, Archerie ou Destruction contre la Garde de l’ennemi.
          </li>
          <li>
            <strong>Se défendre :</strong> Défense, ou Athlétisme sans armure lourde, contre l’Attaque de l’ennemi. Si vous
            ratez, vous encaissez.
          </li>
          <li>
            <strong>Blesser :</strong> 1d6 avec une arme légère, 1d8 à une main ou à l’arc, 1d10 à deux mains. Une armure
            légère retire 1 dégât par coup reçu, une lourde 2.
          </li>
          <li>
            <strong>Votre Santé :</strong> 10 + le meilleur de Défense ou d’Athlétisme.
          </li>
          <li>
            <strong>À 0 Santé :</strong> vous êtes à terre avec une Blessure. La troisième tue.
          </li>
        </ul>
        <p>
          Le MJ ne lance jamais le dé pour toucher ou pour esquiver. Le détail, avec un combat joué coup par coup, est dans{' '}
          <Link href="/regles/combat">Combat et blessures</Link>. Les sorts ont leur page :{' '}
          <Link href="/regles/magie">Magie</Link>.
        </p>
      </BookSection>

      <BookSection title="Progresser">
        <p>
          À la fin d’un scénario, chaque joueur ajoute +1 à une compétence que son personnage a utilisée dans un moment qui
          comptait. À la fin d’un acte, il en ajoute un de plus. Le Savoir progresse de la même façon.
        </p>
        <div className="table-wrap">
          <table className="stat-table">
            <thead>
              <tr>
                <th>Pendant</th>
                <th>Niveau maximum d’une compétence</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Acte I</td>
                <td>+5</td>
              </tr>
              <tr>
                <td>Acte II</td>
                <td>+6</td>
              </tr>
              <tr>
                <td>Acte III</td>
                <td>+8</td>
              </tr>
              <tr>
                <td>Acte IV</td>
                <td>+10</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          Il n’y a ni niveau ni points d’expérience. La Santé et la Magie se recalculent quand les compétences dont elles
          dépendent augmentent.
        </p>
      </BookSection>

      <RuleBox label="Conseil" title="Si la règle manque">
        <p>
          Prenez la compétence la plus proche, fixez un DD entre 10 et 15, annoncez ce que l’échec coûtera et lancez. Vous
          vérifierez après la partie.
        </p>
      </RuleBox>
    </BookPage>
  )
}
