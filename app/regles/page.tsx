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
        subtitle="On joue avec un dé à vingt faces et une fiche. Lisez cette page avant la première séance, le reste viendra en jouant."
      />

      <BookSection title="Le jet">
        <p>
          La plupart du temps, à cette table, on parle. Le maître du jeu décrit ce qui se passe, les joueurs disent ce que font
          leurs personnages, et l’histoire avance ainsi. On ne sort le dé que lorsqu’une action peut rater et que cela
          changerait quelque chose. Si c’est facile, ou si l’échec n’aurait aucune conséquence, le personnage y arrive et l’on
          continue.
        </p>
        <p>
          Quand il faut lancer, le MJ annonce une difficulté, que l’on appelle le DD. Le joueur prend un dé à vingt faces
          (1d20), ajoute le niveau de la compétence qui convient et compare son total à ce chiffre.
        </p>
        <ul>
          <li>Si le total est égal ou supérieur au DD, c’est réussi.</li>
          <li>S’il manque de 1 à 4 points, l’action réussit quand même, mais elle a un prix.</li>
          <li>S’il manque 5 points ou plus, c’est un échec et la situation se complique.</li>
          <li>
            Un 20 naturel, c’est-à-dire un 20 lu sur le dé, réussit quel que soit le DD. Un 1 naturel échoue quel que soit le
            total.
          </li>
        </ul>
        <BookHeading>Un exemple</BookHeading>
        <p>
          Le groupe veut passer devant un poste de garde sans se faire voir, et l’un des personnages, Dro’zhan, doit ramper sous la fenêtre. C’est un Khajiit, un homme-félin. Il a Furtivité à +4 et le MJ annonce un DD de 12. Si le joueur fait 8 au dé, son total est de 12 et Dro’zhan passe tranquillement. S’il fait 5, il arrive à 9. Il lui manque 3 points, donc il passe aussi, mais il y a un prix : sa gourde s’est accrochée à la palissade et il doit la laisser là, où un garde la trouvera. S’il fait 2, son total n’est que de 6. Il lui manque 6 points, c’est un échec, et le garde ouvre le volet au moment où il passe dessous.
        </p>
      </BookSection>

      <BookSection title="Choisir le DD">
        <p>
          C’est au MJ de fixer la difficulté, et il doit la donner avant le jet. Ne cherchez pas le chiffre parfait. Demandez-vous
          si ce serait facile, ordinaire ou vraiment difficile pour quelqu’un de normal, puis prenez la ligne qui correspond.
        </p>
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
                <td>Désarmer un piège des Dwemers, un peuple d’ingénieurs disparu, encore sous pression</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          Comme les personnages progressent, la campagne devient plus exigeante avec eux. Les DD vont de 8 à 13 dans l’acte I,
          de 10 à 15 dans l’acte II, de 12 à 17 dans l’acte III et de 13 à 18 dans l’acte IV.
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
          Ces pourcentages ne comptent que les réussites franches. Il faut y ajouter jusqu’à 20 points pour les réussites avec
          un prix. Un personnage qui a +2 contre un DD de 12 obtient donc ce qu’il voulait environ trois fois sur quatre, même
          s’il doit parfois le payer.
        </p>
      </BookSection>

      <BookSection title="Réussir avec un prix">
        <p>
          C’est la règle qui donne son ton à la campagne, alors prenez le temps de l’expliquer. Quand il manque de 1 à 4
          points, le personnage atteint son but, et le MJ choisit ce que cela lui coûte. Le prix doit se voir tout de suite
          dans la scène et rester moins grave qu’un échec.
        </p>
        <p>
          Le plus simple est de faire du bruit : la porte cède, mais quelqu’un l’a entendue. L’action peut aussi prendre plus
          longtemps que prévu, si bien que la relève arrive alors que la serrure vient de s’ouvrir. On peut perdre du
          matériel, un crochet qui casse ou une corde que l’on n’a pas le temps de récupérer. On peut se faire mal et perdre
          1d4 points de Santé. Enfin, on peut devoir quelque chose à quelqu’un, comme ce témoin qui accepte de se taire et qui
          reviendra demander un service. Si vous n’avez pas d’idée, demandez aux joueurs, ils en ont souvent une meilleure et
          plus cruelle.
        </p>
        <RuleBox label="Règle" title="Quand il n’y a pas de prix">
          <p>
            Certains jets se contentent de réussir ou de rater. Ce sont ceux d’attaque, de défense, d’initiative et de
            Sang-froid, ainsi que le jet d’un personnage à terre. Par ailleurs, un 1 naturel est toujours un échec complet,
            même s’il ne manquait que quelques points.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Agir à plusieurs">
        <BookHeading>Aider quelqu’un</BookHeading>
        <p>
          Un personnage peut en aider un autre s’il explique comment il s’y prend. Celui qui agit gagne alors +2 à son jet. Une seule personne peut aider à la fois, et si l’action tourne mal, elle en subit aussi les conséquences. Par exemple, si l’on tient la corde d’un ami et que la passerelle s’effondre, on tombe avec lui.
        </p>
        <BookHeading>Quand tout le groupe fait la même chose</BookHeading>
        <p>
          Il arrive que tout le monde tente la même action, par exemple traverser un camp endormi. Dans ce cas, chacun lance le
          dé, et le groupe entier réussit si au moins la moitié des joueurs ont réussi. Cela évite que le guerrier en armure
          fasse échouer à lui seul toutes les infiltrations.
        </p>
        <BookHeading>Contre quelqu’un</BookHeading>
        <p>
          Lorsque l’on s’oppose à un PNJ, le DD vaut 10 plus la compétence de ce PNJ. Pour mentir à un douanier qui a Perception
          +3, il faut donc atteindre 13. Quand deux personnages joueurs s’affrontent, ils lancent chacun 1d20 en ajoutant leur
          compétence, et le plus haut total l’emporte. En cas d’égalité, c’est celui qui se défend qui gagne.
        </p>
      </BookSection>

      <BookSection title="Compétences, Savoir et Sang-froid">
        <p>
          Il existe quinze compétences, qui vont de 0, pour quelqu’un qui n’a rien appris, à 10, pour une légende. Un personnage qui débute en a trois à +4 et trois à +2. Il connaît aussi très bien un sujet lié à son passé, comme la guerre ou le commerce. C’est son domaine de Savoir, et il vaut +4. Enfin, le Sang-froid mesure sa capacité à garder son calme devant un monstre, un mort qui se relève ou une magie qui le dépasse. Tout cela est détaillé dans la page <Link href="/regles/mecaniques">Compétences</Link>.
        </p>
      </BookSection>

      <BookSection title="Le combat en bref">
        <p>
          En combat, ce sont toujours les joueurs qui lancent le dé, pour toucher comme pour éviter les coups. Le MJ, lui, ne
          lance que les dégâts de ses créatures. Voici tout ce qu’il faut savoir pour une première bagarre.
        </p>
        <ul>
          <li>
            Au début, chaque joueur teste Perception DD 12. Ceux qui réussissent agissent avant l’ennemi, les autres après.
          </li>
          <li>À son tour, on a droit à un déplacement et à une action.</li>
          <li>
            Pour attaquer, on teste Combat au contact, Archerie ou Destruction contre la Garde de l’ennemi.
          </li>
          <li>
            Pour se défendre, on teste Défense, ou Athlétisme si l’on ne porte pas d’armure lourde, contre l’Attaque de
            l’ennemi. Si l’on rate, on encaisse.
          </li>
          <li>
            Une arme légère fait 1d6 dégâts, une arme à une main ou un arc 1d8, une arme à deux mains 1d10. Une armure légère
            retire 1 dégât à chaque coup reçu, une armure lourde 2.
          </li>
          <li>La Santé d’un personnage vaut 10 + le meilleur de Défense ou d’Athlétisme.</li>
          <li>À 0 Santé, on est à terre et l’on reçoit une Blessure. La troisième Blessure tue.</li>
        </ul>
        <p>
          La page <Link href="/regles/combat">Combat et blessures</Link> reprend chaque point et raconte une bagarre entière,
          jet par jet. Si votre personnage lance des sorts, lisez aussi la page <Link href="/regles/magie">Magie</Link>.
        </p>
      </BookSection>

      <BookSection title="Progresser">
        <p>
          Il n’y a pas de niveaux ni de points d’expérience à compter. La campagne est découpée en scénarios, qui durent environ une séance chacun, et ces scénarios sont regroupés en quatre actes. À la fin d’un scénario, chaque joueur choisit une compétence que son personnage a utilisée dans un moment important et lui ajoute +1. À la fin d’un acte, il ajoute encore +1 à une compétence. Le Savoir progresse de la même façon. Faites ce choix tous ensemble, avant de vous quitter, car c’est l’occasion de se rappeler les bons moments de la séance.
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
          Pensez à recalculer votre Santé et votre Magie lorsque vous augmentez une compétence dont elles dépendent.
        </p>
      </BookSection>

      <RuleBox label="Conseil" title="Si la règle manque">
        <p>
          Un joueur aura forcément une idée que nous n’avons pas prévue. Prenez la compétence la plus proche, fixez un DD entre
          10 et 15, dites ce que l’échec coûtera et faites lancer le dé. Vous chercherez la bonne page après la partie, et il
          est probable que votre solution ait très bien marché.
        </p>
      </RuleBox>
    </BookPage>
  )
}
