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
        subtitle="Le déroulement d’une partie, les jets de dés, le combat et la progression des personnages."
      />

      <BookSection title="Le jeu de rôle">
        <p>
          Un jeu de rôle est une histoire que plusieurs personnes construisent ensemble, autour d’une table. Chaque joueur incarne un <strong>personnage</strong>, dont il décide les paroles et les actes. L’un des participants tient un rôle différent : il est le <strong>maître du jeu</strong>, ou <strong>MJ</strong>. Il décrit les lieux, interprète tous les autres habitants du monde et applique les règles.
        </p>
        <p>
          L’action se déroule en Tamriel, un continent peuplé d’humains, d’elfes, d’hommes-chats et d’hommes-lézards. Une soirée de jeu s’appelle une <strong>séance</strong>. L’aventure est découpée en <strong>scénarios</strong>, d’environ une séance chacun, qui forment ensemble une <strong>campagne</strong> en quatre actes.
        </p>

        <BookHeading>Le déroulement d’une partie</BookHeading>
        <p>Une partie suit toujours le même enchaînement.</p>
        <ol>
          <li><strong>Le MJ décrit la situation.</strong> Il indique où se trouvent les personnages et ce qu’ils perçoivent.</li>
          <li><strong>Les joueurs annoncent leurs actions.</strong> Chacun dit ce que fait son personnage. Aucun ordre n’est imposé, sauf en combat.</li>
          <li><strong>Le MJ annonce le résultat.</strong> Si l’issue d’une action est incertaine, il demande de lancer un dé. La situation change, et l’enchaînement reprend.</li>
        </ol>
        <RuleBox label="Exemple" title="L’écurie de la douane">
          <p>
            Les exemples de ce chapitre mettent en scène trois personnages : Iszara, une guerrière, Dro’zhan, un voleur khajiit, c’est-à-dire un homme-chat, et Oriane, une mage. Leur mule a été saisie par la douane d’un village, et ils viennent la reprendre de nuit.
          </p>
          <p>
            Le MJ décrit la cour, l’écurie au fond et la lampe allumée à la fenêtre du poste de garde. Le joueur de Dro’zhan annonce que son personnage s’approche de la fenêtre pour écouter. Rien ne l’en empêche, et le MJ répond sans demander de jet : deux gardes jouent aux cartes à l’intérieur.
          </p>
        </RuleBox>

        <BookHeading>Le matériel</BookHeading>
        <p>
          Il faut un jeu de dés à 4, 6, 8, 10 et 20 faces, qui suffit pour toute la table et qu’une application peut remplacer. Chaque joueur dispose aussi d’une <strong>fiche de personnage</strong>, où sont notées les capacités du sien.
        </p>
        <p>
          Les règles désignent les dés par une abréviation. Le premier nombre indique combien de dés lancer, et le second leur nombre de faces : 1d20 est un dé à vingt faces, et 2d6 la somme de deux dés à six faces. Le dé à vingt faces détermine la réussite des actions. Les autres servent surtout à compter les dégâts et les soins.
        </p>
        <p>
          Pour commencer à jouer, il suffit de lire ce chapitre jusqu’à la section « La réussite avec complication ». Le reste peut être consulté au cours de la partie.
        </p>
      </BookSection>

      <BookSection title="Les jets">
        <p>
          Les capacités d’un personnage sont représentées par des <strong>compétences</strong>, comme la Furtivité ou l’Athlétisme. Chacune est accompagnée d’un <strong>bonus</strong>, compris entre 0 et +10, qui mesure son niveau.
        </p>
        <p>
          Une action ordinaire, comme ouvrir une porte ou monter un escalier, réussit sans qu’on lance de dé. Le MJ demande un <strong>jet</strong> lorsque l’action peut échouer et que cet échec aurait des conséquences. Un jet se résout en trois étapes.
        </p>
        <ol>
          <li><strong>Compétence.</strong> Le MJ choisit la compétence qui correspond à l’action.</li>
          <li><strong>Difficulté.</strong> Il annonce le <strong>degré de difficulté</strong>, ou <strong>DD</strong>, qui est le total à atteindre.</li>
          <li><strong>Lancer.</strong> Vous lancez 1d20 et ajoutez le bonus de votre personnage dans cette compétence.</li>
        </ol>
        <p>
          Les règles résument ces informations en quelques mots. Un « jet de Furtivité DD 12 » consiste à lancer 1d20, à ajouter le bonus de Furtivité et à obtenir 12 ou plus. Un <strong>malus</strong> est une valeur qui se retire du total.
        </p>
        <div className="table-wrap">
          <table className="stat-table">
            <thead>
              <tr>
                <th>Votre total</th>
                <th>Résultat</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Égal ou supérieur au DD</td>
                <td>Réussite : l’action aboutit comme prévu</td>
              </tr>
              <tr>
                <td>De 1 à 4 points en dessous</td>
                <td>Réussite avec complication : l’action aboutit, mais une complication mineure s’y ajoute</td>
              </tr>
              <tr>
                <td>5 points ou plus en dessous</td>
                <td>Échec : l’action n’aboutit pas et la situation s’aggrave</td>
              </tr>
            </tbody>
          </table>
        </div>
        <RuleBox label="Exemple" title="Un jet de Furtivité">
          <p>
            Dro’zhan veut passer sous la fenêtre des gardes sans être entendu. Le MJ demande un jet de Furtivité DD 12. Dro’zhan a un bonus de +4 et le dé donne 5, pour un total de 9. Il lui manque 3 points : il atteint l’écurie sans être vu, mais sa gourde, marquée à son nom, est restée sous la fenêtre.
          </p>
          <p>
            Avec un 8 sur le dé, il aurait atteint 12 et réussi sans complication. Avec un 2, il aurait obtenu 6, soit un échec, et les gardes l’auraient surpris.
          </p>
        </RuleBox>

        <BookHeading>Le 20 naturel et le 1 naturel</BookHeading>
        <p>
          Le résultat est dit « naturel » lorsqu’il se lit directement sur le dé, avant l’ajout du bonus. Un 20 naturel est toujours une réussite, même si le total reste inférieur au DD. Un 1 naturel est toujours un échec, quel que soit le total.
        </p>
      </BookSection>

      <BookSection title="La réussite avec complication">
        <p>
          Lorsqu’il manque de 1 à 4 points pour atteindre le DD, votre personnage obtient ce qu’il cherchait, mais le MJ ajoute une complication. Ses effets sont immédiats et toujours moins graves que ceux d’un échec. Les joueurs peuvent proposer une idée au MJ, qui l’accepte ou en choisit une autre.
        </p>
        <RuleBox label="Exemple" title="La serrure de l’écurie">
          <p>
            Dro’zhan crochète la serrure de l’écurie, ce qui demande un jet de Crochetage DD 10. Il a un bonus de +2 et le dé donne 6, pour un total de 8. Il lui manque 2 points : la porte s’ouvre, mais la mule reconnaît Dro’zhan et se met à braire. Dans le poste de garde, un homme se lève de sa chaise.
          </p>
        </RuleBox>

        <BookHeading>Les jets stricts</BookHeading>
        <p>
          Certains jets n’admettent pas de complication. Sur un <strong>jet strict</strong>, tout total inférieur au DD est un échec, même s’il ne manque qu’un point. Sont concernés :
        </p>
        <ul>
          <li>en combat, les attaques, les parades, les esquives, le jet d’initiative et le jet d’un personnage à terre, tous décrits dans « L’essentiel du combat » ;</li>
          <li>les jets de Sang-froid, qui servent à résister à la peur.</li>
        </ul>
        <p>Un 1 naturel est lui aussi un échec sans complication possible, sur n’importe quel jet.</p>
      </BookSection>

      <BookSection title="Agir à plusieurs">
        <BookHeading>Aider un autre personnage</BookHeading>
        <p>
          Votre personnage peut aider celui d’un autre joueur, à condition que vous expliquiez comment. Le joueur aidé ajoute +2 à son jet. Un même jet ne peut bénéficier que d’une seule aide. En combat, aider un autre personnage coûte votre action.
        </p>
        <p>
          En cas d’échec, les deux personnages en subissent les conséquences. Le MJ annonce ce risque avant le lancer.
        </p>
        <RuleBox label="Exemple" title="La barre du portail">
          <p>
            Une lourde barre de chêne ferme le portail de la cour. Iszara tente de la soulever avec l’aide d’Oriane, et le MJ prévient que la barre les blessera toutes les deux si elle tombe. Le jet d’Athlétisme est de DD 12. Le dé donne 8, auquel s’ajoutent le bonus d’Iszara (+2) et l’aide d’Oriane (+2). Le total est de 12, et le portail s’ouvre.
          </p>
        </RuleBox>

        <BookHeading>Les jets de groupe</BookHeading>
        <p>
          Lorsque tout le groupe tente la même action, par exemple traverser un camp endormi, chaque joueur effectue le jet. Le groupe réussit si au moins la moitié des personnages réussissent, soit deux sur trois ou deux sur quatre. Sinon, tout le groupe échoue.
        </p>
        <p>
          Les réussites avec complication comptent comme des réussites, et chacune entraîne sa propre complication.
        </p>
        <RuleBox label="Exemple" title="La traversée de la place">
          <p>Des soldats dorment autour d’un feu, sur la place du village. Le MJ demande à chacun un jet de Furtivité DD 10.</p>
          <ul>
            <li>Dro’zhan obtient 11 sur le dé et ajoute +4. Son total de 15 est une réussite.</li>
            <li>Iszara obtient 4 et subit le malus de -2 de son armure lourde. Son total de 2 est un échec.</li>
            <li>Oriane obtient 7 et n’a aucun bonus. Il lui manque 3 points : c’est une réussite avec complication.</li>
          </ul>
          <p>
            Deux personnages sur trois ont réussi, et le groupe traverse la place sans réveiller les soldats. La complication d’Oriane prend la forme d’un chien errant qui se met à la suivre.
          </p>
        </RuleBox>

        <BookHeading>Les jets en opposition</BookHeading>
        <p>
          Un personnage interprété par le MJ s’appelle un <strong>personnage non joueur</strong>, ou <strong>PNJ</strong>. Lorsque vous cherchez à tromper un PNJ ou à lui résister, vous êtes seul à lancer le dé. Le DD est égal à 10 + le bonus du PNJ dans la compétence qu’il vous oppose. Si le scénario ou la table des difficultés, plus bas, donne un DD pour cette action, utilisez-le à la place de ce calcul.
        </p>
        <p>
          Lorsque deux joueurs s’opposent, chacun lance 1d20 et ajoute son bonus. Le total le plus élevé l’emporte. En cas d’égalité, le défenseur a l’avantage : un voleur qui obtient 14 contre les 14 de sa victime ne parvient pas à la voler.
        </p>
        <RuleBox label="Exemple" title="Le douanier de la porte">
          <p>
            Un douanier croit reconnaître la mule. Oriane prétend que l’animal est malade et contagieux. Le douanier a un bonus de +3 en Perception, la compétence qui permet de déceler un mensonge, et le DD est donc de 13. Oriane obtient 12 sur le dé et ajoute son bonus de +2 en Discours. Avec un total de 14, elle convainc le douanier, qui s’écarte pour les laisser sortir.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Les compétences">
        <p>
          Il existe quinze compétences. À sa création, un personnage a un bonus de +4 dans trois d’entre elles, de +2 dans trois autres et de 0 dans les neuf dernières.
        </p>
        <p>
          Il possède également +4 dans un domaine de <strong>Savoir</strong>, c’est-à-dire un sujet qu’il connaît bien. Un ancien soldat spécialiste de la guerre peut ainsi reconnaître, sur une tombe, le blason d’un régiment disparu.
        </p>
        <p>
          Le <strong>Sang-froid</strong> mesure sa résistance à la peur. Son bonus est égal à celui de sa Perception ou de sa meilleure école de magie, selon le plus élevé des deux.
        </p>
        <p>
          La page <Link href="/regles/mecaniques">Compétences</Link> décrit les quinze compétences, le Savoir et le Sang-froid. La page <Link href="/regles/creation-personnage">Création de personnage</Link> explique comment les choisir.
        </p>

        <BookHeading>Les chances de réussite</BookHeading>
        <p>
          La table suivante donne la probabilité d’atteindre le DD, donc de réussir sans complication. Sauf sur un jet strict, les réussites avec complication ajoutent jusqu’à 20 % à ces chiffres. Avec un bonus de +2 contre un DD de 12, un personnage réussit sans complication dans 55 % des cas et obtient ce qu’il cherchait dans 75 % des cas.
        </p>
        <div className="table-wrap">
          <table className="stat-table">
            <thead>
              <tr>
                <th>Bonus</th>
                <th>DD 10</th>
                <th>DD 12</th>
                <th>DD 15</th>
                <th>DD 18</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>+0</td>
                <td>55 %</td>
                <td>45 %</td>
                <td>30 %</td>
                <td>15 %</td>
              </tr>
              <tr>
                <td>+2</td>
                <td>65 %</td>
                <td>55 %</td>
                <td>40 %</td>
                <td>25 %</td>
              </tr>
              <tr>
                <td>+4</td>
                <td>75 %</td>
                <td>65 %</td>
                <td>50 %</td>
                <td>35 %</td>
              </tr>
              <tr>
                <td>+8</td>
                <td>95 %</td>
                <td>85 %</td>
                <td>70 %</td>
                <td>55 %</td>
              </tr>
            </tbody>
          </table>
        </div>
      </BookSection>

      <BookSection title="L’essentiel du combat">
        <p>
          Pendant un combat, le temps est découpé en <strong>tours</strong>, au cours desquels chaque participant agit une fois. Les joueurs effectuent tous les jets de 1d20, pour attaquer comme pour se défendre. Le MJ ne lance que les dégâts des adversaires.
        </p>
        <p>Trois valeurs reviennent dans toutes les règles de combat.</p>
        <ul>
          <li><strong>La Santé.</strong> Elle représente les points de vie d’un personnage ou d’un adversaire. Les dégâts reçus la font baisser.</li>
          <li><strong>La Garde.</strong> C’est le DD à atteindre pour toucher un adversaire.</li>
          <li><strong>L’Attaque.</strong> C’est le DD à atteindre pour éviter les coups de cet adversaire.</li>
        </ul>

        <BookHeading>L’ordre de jeu</BookHeading>
        <p>
          Au début du combat, chaque joueur effectue un <strong>jet d’initiative</strong>, qui est un jet de Perception DD 12. Les personnages qui le réussissent agissent avant les adversaires, et les autres agissent après eux. À son tour, votre personnage dispose d’un déplacement et d’une action : il peut par exemple courir jusqu’à un bandit et l’attaquer.
        </p>

        <BookHeading>Attaquer</BookHeading>
        <p>
          Lancez 1d20 et ajoutez votre bonus de Combat au contact, d’Archerie ou de Destruction, selon l’arme ou le sort employé. Si le total atteint la Garde de l’adversaire, il est touché. Une arme légère, comme une dague, inflige 1d6 dégâts, une épée ou un arc 1d8, et une arme à deux mains 1d10.
        </p>

        <BookHeading>Se défendre</BookHeading>
        <p>
          Lorsqu’un adversaire vous attaque, lancez 1d20 et ajoutez votre bonus de Défense pour <strong>parer</strong>, ou votre bonus d’Athlétisme pour <strong>esquiver</strong>. L’esquive est impossible en armure lourde. Si le total atteint l’Attaque de l’adversaire, le coup est évité.
        </p>
        <p>
          Dans le cas contraire, vous subissez ses dégâts. Une armure légère les réduit de 1 et une armure lourde de 2, mais un coup qui touche inflige toujours au moins 1 dégât.
        </p>
        <RuleBox label="Exemple" title="Une attaque et une parade">
          <p>
            Iszara affronte un garde dont la Garde et l’Attaque sont de 11. Elle obtient 9 sur le dé et ajoute +4 en Combat au contact. Son total de 13 touche le garde. Son épée inflige 1d8 dégâts, et le dé donne 5 : le garde perd 5 points de Santé.
          </p>
          <p>
            Le garde riposte. Iszara obtient 6, ajoute +4 en Défense et +1 pour son bouclier. Avec un total de 11, elle pare le coup de justesse.
          </p>
        </RuleBox>

        <BookHeading>Tomber à 0 point de Santé</BookHeading>
        <p>
          Un personnage dont la Santé tombe à 0 est <strong>à terre</strong> et reçoit une <strong>Blessure</strong>, une lésion grave qui subsiste après le combat. La troisième Blessure est mortelle. Tant qu’il reste à terre, il effectue à chacun de ses tours un jet d’Athlétisme DD 10 et reçoit une Blessure supplémentaire à chaque échec.
        </p>
        <p>
          Un autre personnage placé à côté de lui peut dépenser son action pour le relever, en réussissant un jet de Survie ou de Guérison DD 10. Le personnage relevé a 1 point de Santé.
        </p>
        <p>
          La page <Link href="/regles/combat">Combat et blessures</Link> contient les règles complètes, dont la fuite et le repos. Les sorts sont décrits dans la page <Link href="/regles/magie">Magie</Link>.
        </p>
      </BookSection>

      <BookSection title="La progression des personnages">
        <p>Les personnages améliorent leurs compétences au fil de la campagne.</p>
        <ul>
          <li><strong>À la fin de chaque scénario,</strong> votre personnage gagne +1 dans une compétence qui lui a servi à un moment important.</li>
          <li><strong>À la fin de chaque acte,</strong> il gagne un +1 supplémentaire dans une autre compétence.</li>
        </ul>
        <p>
          Ces points peuvent aussi être attribués à son domaine de Savoir. Faites ces choix avec les autres joueurs, avant la fin de la séance.
        </p>
        <RuleBox label="Exemple" title="La fin du scénario">
          <p>
            La mule est libre et le scénario s’achève. Dro’zhan a ouvert l’écurie, et son bonus de Crochetage passe de +2 à +3. Oriane a trompé le douanier et gagne +1 en Discours. Iszara a soulevé la barre du portail et gagne +1 en Athlétisme.
          </p>
        </RuleBox>
        <p>
          Un bonus ne peut pas dépasser le maximum fixé pour l’acte en cours. Cette limite s’applique aux compétences comme au Savoir.
        </p>
        <div className="table-wrap">
          <table className="stat-table">
            <thead>
              <tr>
                <th>Acte</th>
                <th>Bonus maximum</th>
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
          Lorsque la Défense ou l’Athlétisme de votre personnage augmente, recalculez son maximum de Santé. Lorsqu’une de ses écoles de magie augmente, recalculez son maximum de <strong>Magie</strong>, les points qui servent à lancer des sorts. Les deux formules se trouvent dans la page <Link href="/regles/creation-personnage">Création de personnage</Link>.
        </p>
      </BookSection>

      <BookSection title="Pour le maître du jeu">
        <p>Cette section s’adresse au MJ. Les joueurs n’en ont pas besoin pour jouer.</p>
        <BookHeading>Fixer un DD</BookHeading>
        <p>
          Les scénarios indiquent la plupart des DD. Lorsqu’un joueur tente une action imprévue, évaluez la difficulté qu’elle présenterait pour une personne ordinaire et choisissez la ligne la plus proche dans la table suivante. Un écart de deux points a peu d’effet sur la partie, et une décision rapide vaut mieux qu’un chiffre exact.
        </p>
        <div className="table-wrap">
          <table className="stat-table">
            <thead>
              <tr>
                <th>DD</th>
                <th>Difficulté</th>
                <th>Exemple</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>8</td>
                <td>Facile</td>
                <td>Grimper sur un toit bas dans l’urgence</td>
              </tr>
              <tr>
                <td>10</td>
                <td>Ordinaire</td>
                <td>Suivre des traces fraîches dans la boue</td>
              </tr>
              <tr>
                <td>12</td>
                <td>Délicat</td>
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
                <td>Désarmer un piège à vapeur sur le point d’exploser</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          Les DD des scénarios augmentent avec les capacités des personnages. Ils vont de 8 à 13 dans l’acte I, de 10 à 15 dans l’acte II, de 12 à 17 dans l’acte III et de 13 à 18 dans l’acte IV. Une action particulièrement audacieuse peut dépasser ces limites.
        </p>
        <RuleBox label="Exemple" title="Une action imprévue">
          <p>
            Dro’zhan veut nouer entre eux les lacets d’un garde qui joue aux cartes. Une personne ordinaire aurait beaucoup de mal à y parvenir, et le MJ demande un jet de Vol à la tire DD 15. Il précise qu’en cas d’échec, Dro’zhan sera découvert sous la table. Dro’zhan n’a aucun bonus dans cette compétence, et son joueur renonce à l’action.
          </p>
        </RuleBox>

        <BookHeading>Choisir une complication</BookHeading>
        <p>
          Une complication découle de l’action tentée et laisse au personnage le bénéfice de sa réussite. Vous pouvez demander une idée aux joueurs ou vous inspirer de la liste suivante.
        </p>
        <ul>
          <li><strong>Bruit.</strong> La porte s’ouvre en grinçant, et quelqu’un l’a entendue.</li>
          <li><strong>Retard.</strong> La serrure a résisté longtemps, et des gardes arrivent au bout du couloir.</li>
          <li><strong>Matériel.</strong> Le crochet se brise, ou la corde reste coincée en haut du mur.</li>
          <li><strong>Perte de Santé.</strong> Le personnage se fait mal et perd 1d4 points de Santé.</li>
          <li><strong>Dette.</strong> Un témoin accepte de se taire en échange d’un service à rendre plus tard.</li>
        </ul>

        <BookHeading>Les situations non prévues</BookHeading>
        <p>
          Si aucune règle ne correspond à une action, n’interrompez pas la partie pour en chercher une. Choisissez la compétence la plus proche et un DD compris entre 10 et 15, puis annoncez les conséquences d’un échec avant le lancer.
        </p>
        <RuleBox label="Exemple" title="Le tonneau en feu">
          <p>
            Iszara veut enflammer un tonneau et le faire rouler dans un escalier, vers les soldats qui montent. Le MJ demande un jet d’Athlétisme DD 13 et prévient qu’en cas d’échec, les flammes atteindront aussi la manche d’Iszara.
          </p>
        </RuleBox>
      </BookSection>
    </BookPage>
  )
}
