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
        subtitle="Vous n’avez jamais fait de jeu de rôle ? Commencez ici. Cette page suffit pour jouer votre première séance."
      />

      <BookSection title="Comment se passe une partie">
        <p>
          Un jeu de rôle, c’est une histoire qu’on invente à plusieurs, en discutant autour d’une table. L’un de vous raconte ce qui se passe et joue tous les gens que vous rencontrez. On l’appelle le maître du jeu, ou MJ. Les autres sont les joueurs. Chacun joue un personnage, et c’est lui qui décide de ce que ce personnage fait et dit.
        </p>
        <p>
          Le MJ vous décrit un endroit, par exemple une cour avec un garde qui somnole devant la porte. Puis il vous demande ce que vous faites. Vous répondez « j’essaie de passer derrière lui », il vous raconte la suite, et ainsi de suite jusqu’à la fin de la soirée.
        </p>
        <p>
          Tout ce que votre personnage sait faire est écrit sur une feuille, qu’on appelle la fiche. On y trouve surtout ses compétences, avec un chiffre à côté de chacune. Si vous lisez « Furtivité +4 », ça veut dire qu’il est doué pour se cacher et marcher sans bruit. S’il est à 0, il n’a jamais appris.
        </p>
      </BookSection>

      <BookSection title="Quand on lance le dé">
        <p>
          La plupart du temps, votre personnage réussit ce que vous annoncez. S’il ouvre une porte ou s’il monte un escalier, personne ne touche aux dés.
        </p>
        <p>
          On lance un dé quand le personnage risque de rater et que ça changerait la suite de l’histoire. On dit alors qu’il fait un jet, ou un test. C’est la même chose, et ça se passe toujours de la même façon.
        </p>
        <ol>
          <li>Le MJ vous dit quelle compétence utiliser. Pour se cacher, c’est la Furtivité.</li>
          <li>Il vous donne le chiffre à atteindre. On l’appelle le DD, pour « degré de difficulté ». Plus il est haut, plus c’est dur.</li>
          <li>Vous lancez le dé à vingt faces et vous ajoutez le chiffre de votre compétence. Vous comparez ensuite votre total au DD.</li>
        </ol>
        <p>Il peut arriver trois choses.</p>
        <ul>
          <li><strong>Vous atteignez le DD, ou vous le dépassez.</strong> C’est réussi.</li>
          <li><strong>Il vous manque de 1 à 4 points.</strong> Vous réussissez quand même, mais il vous arrive un petit ennui. On dit que vous réussissez avec un prix.</li>
          <li><strong>Il vous manque 5 points ou plus.</strong> C’est raté, et votre situation devient plus compliquée.</li>
        </ul>
        <p>
          Il y a aussi deux cas à part, où l’on regarde seulement le chiffre affiché par le dé. Si le dé tombe sur 20, vous réussissez, même si le DD était trop haut pour vous. S’il tombe sur 1, vous ratez complètement, même si votre total aurait suffi. On appelle ça un « 20 naturel » et un « 1 naturel ».
        </p>

        <BookHeading>Un exemple avec un homme-chat</BookHeading>
        <p>
          Bastien joue Dro’zhan. C’est un Khajiit, c’est-à-dire un homme-chat. Dro’zhan veut passer sous la fenêtre d’un poste de garde sans se faire entendre. Le MJ demande un jet de Furtivité et annonce un DD de 12. Dro’zhan a +4 en Furtivité, donc Bastien ajoutera 4 à son dé.
        </p>
        <ul>
          <li>Si le dé fait 8, le total est de 12. C’est juste ce qu’il fallait. Dro’zhan passe et personne ne l’entend.</li>
          <li>Si le dé fait 5, le total est de 9. Il manque 3 points, donc Dro’zhan passe avec un prix. Sa gourde reste accrochée à la palissade, et un garde finira par la trouver.</li>
          <li>Si le dé fait 2, le total est de 6. Il manque 6 points et c’est raté. La fenêtre s’ouvre juste au-dessus de sa tête.</li>
        </ul>

        <BookHeading>À quoi servent les autres dés</BookHeading>
        <p>
          Le dé à vingt faces sert à savoir si on réussit. Les dés à 4, 6, 8 et 10 faces servent surtout à compter les dégâts quand quelqu’un prend un coup, ou les points qu’il récupère quand on le soigne.
        </p>
        <p>
          Dans les règles, on écrit les dés en abrégé. Le « d » veut dire « dé », le chiffre d’après donne le nombre de faces, et celui d’avant le nombre de dés à lancer. 1d20, c’est un dé à vingt faces. 2d6, ce sont deux dés à six faces, et vous additionnez les deux résultats. Si vous faites 3 et 5, ça donne 8.
        </p>
        <p>
          Un jeu de dés pour toute la table suffit. Si vous n’en avez pas, une application de dés sur un téléphone marche aussi très bien.
        </p>
      </BookSection>

      <BookSection title="Réussir avec un prix">
        <p>
          Quand il vous manque de 1 à 4 points, votre personnage obtient ce qu’il voulait. En échange, le MJ lui invente un ennui, qui arrive tout de suite. Cet ennui doit rester moins grave qu’un échec, sinon ça n’aurait servi à rien de réussir.
        </p>
        <p>
          Si vous êtes MJ, voici cinq ennuis qui marchent à tous les coups.
        </p>
        <ul>
          <li><strong>Du bruit.</strong> La porte s’ouvre, mais quelqu’un l’a entendue.</li>
          <li><strong>Du temps perdu.</strong> La serrure a été longue à ouvrir, et d’autres gardes arrivent au bout du couloir.</li>
          <li><strong>Un outil abîmé.</strong> Le crochet se casse dans la serrure, ou la corde reste coincée en haut du mur.</li>
          <li><strong>Un bobo.</strong> Le personnage se fait mal et il perd 1d4 points de Santé. La Santé, ce sont ses points de vie.</li>
          <li><strong>Un service à rendre.</strong> Quelqu’un a vu le personnage. Il veut bien se taire, mais il viendra un jour demander quelque chose en échange.</li>
        </ul>
        <p>
          Si vous n’avez pas d’idée, demandez aux joueurs. Ils en ont souvent une meilleure que la vôtre, et bien plus méchante.
        </p>
        <RuleBox label="Règle" title="Les jets où on ne peut pas réussir avec un prix">
          <p>
            Pour certains jets, on réussit ou on rate, et il n’y a rien entre les deux. S’il vous manque un seul point, c’est raté. Ça concerne ces cinq moments :
          </p>
          <ul>
            <li>quand vous attaquez quelqu’un ;</li>
            <li>quand vous essayez d’éviter un coup ;</li>
            <li>quand vous lancez le dé pour savoir qui commence le combat ;</li>
            <li>quand vous testez votre Sang-froid, c’est-à-dire quand votre personnage essaie de ne pas paniquer ;</li>
            <li>quand votre personnage est à terre et qu’il essaie de tenir le coup.</li>
          </ul>
          <p>
            Par exemple, il vous manque 1 point pour toucher un bandit. Votre épée passe à côté, et c’est tout.
          </p>
          <p>
            C’est pareil quand le dé tombe sur 1. Vous ratez complètement, même s’il ne vous manquait que 2 points.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Comment choisir le DD">
        <p>
          Cette partie est pour le MJ. Dans les scénarios, presque tous les DD sont déjà écrits. Mais les joueurs auront des idées que personne n’avait prévues, et il faudra parfois en choisir un vous-même.
        </p>
        <p>
          Imaginez quelqu’un d’ordinaire à la place du personnage et demandez-vous s’il aurait du mal. Ensuite, prenez la ligne du tableau qui y ressemble le plus. Ne cherchez pas trop longtemps, à un ou deux points près personne ne verra la différence.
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
                <td>Facile, sauf quand on est pressé</td>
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
                <td>Désarmer un vieux piège à vapeur prêt à sauter</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          La campagne est découpée en quatre grandes parties, les actes. Les personnages deviennent plus forts d’un acte à l’autre, alors les jets deviennent plus difficiles aussi. Les DD vont de 8 à 13 dans l’acte I, de 10 à 15 dans l’acte II, de 12 à 17 dans l’acte III et de 13 à 18 dans l’acte IV.
        </p>

        <BookHeading>Vos chances de réussir</BookHeading>
        <p>
          Ce tableau vous dit si vous avez une bonne chance d’y arriver. Cherchez votre compétence dans la colonne de gauche, puis le DD en haut. Si vous avez +4 et que le DD est de 12, vous réussissez 65 fois sur 100.
        </p>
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
          En vrai, vos chances sont encore meilleures, parce que le tableau ne compte pas les fois où l’on réussit avec un prix. Ça ajoute jusqu’à 20 %. Prenez un personnage qui a +2 contre un DD de 12. Il obtient ce qu’il veut trois fois sur quatre, et une fois sur cinq il a un ennui en plus.
        </p>
      </BookSection>

      <BookSection title="Agir à plusieurs">
        <BookHeading>Aider quelqu’un</BookHeading>
        <p>
          Si un autre personnage tente quelque chose, le vôtre peut l’aider. Expliquez comment il s’y prend, et l’autre joueur ajoute +2 à son jet. Une seule personne peut aider à la fois. Pendant un combat, aider quelqu’un prend votre action.
        </p>
        <p>
          Celui qui aide partage aussi les ennuis. Par exemple, un ami traverse une passerelle pourrie et vous lui tenez la main. Il a +2 à son jet d’Athlétisme. Mais s’il rate et que la passerelle lâche, vous tombez avec lui.
        </p>
        <BookHeading>Quand tout le groupe fait la même chose</BookHeading>
        <p>
          Imaginez que tout le groupe doive traverser un camp où des soldats dorment. Chaque joueur fait son jet de Furtivité. Si au moins la moitié des joueurs réussissent, tout le monde passe.
        </p>
        <p>
          Si vous êtes quatre, il suffit donc de deux réussites. Le guerrier peut faire du bruit avec son armure, ses amis plus discrets s’arrangent pour le faire passer quand même.
        </p>
        <p>
          S’il vous manque de 1 à 4 points, vous comptez parmi ceux qui réussissent, et il vous arrive un petit ennui comme d’habitude. Si plus de la moitié des joueurs ratent, c’est raté pour tout le groupe.
        </p>
        <BookHeading>Quand quelqu’un essaie de vous en empêcher</BookHeading>
        <p>
          Les gens que joue le MJ s’appellent des PNJ, pour « personnages non joueurs ». Ça peut être un garde, une aubergiste ou un roi. Quand vous essayez de tromper un PNJ ou de lui résister, c’est lui qui rend le jet plus ou moins difficile. Le DD est de 10 + sa compétence.
        </p>
        <p>
          Par exemple, vous mentez à un douanier. Pour deviner votre mensonge, il se sert de sa Perception, et il a +3. Le DD est de 13. Vous lancez le dé, vous ajoutez votre Discours et vous devez faire 13 ou plus.
        </p>
        <p>
          Si deux joueurs s’opposent, c’est encore plus simple. Chacun lance 1d20 et ajoute sa compétence, et le plus haut total gagne. En cas d’égalité, c’est celui qui se défend qui gagne. Si un voleur fait les poches d’un camarade et qu’ils font 14 tous les deux, le camarade garde sa bourse.
        </p>
      </BookSection>

      <BookSection title="Ce que sait faire votre personnage">
        <p>
          Le jeu compte quinze compétences. Chacune a un niveau, qui va de 0, quand on n’a rien appris, à +10, quand on est une légende. Votre personnage commence avec trois compétences à +4 et trois autres à +2. Les neuf dernières sont à 0.
        </p>
        <p>
          Il connaît aussi très bien un sujet, comme la guerre ou le commerce. C’est son domaine de Savoir, et il y a +4. Si vous jouez un ancien soldat, il pourra reconnaître le blason d’un vieux régiment gravé sur une tombe.
        </p>
        <p>
          Enfin, on vous demandera parfois un test de Sang-froid. Vous ajoutez au dé votre Perception ou votre meilleure école de magie. On s’en sert quand il arrive quelque chose de vraiment effrayant, par exemple un mort qui se relève. Si vous le réussissez, votre personnage garde son calme.
        </p>
        <p>
          La page <Link href="/regles/mecaniques">Compétences</Link> les explique une par une avec des exemples. La page <Link href="/regles/creation-personnage">Création de personnage</Link> vous aide à choisir les vôtres.
        </p>
      </BookSection>

      <BookSection title="Le combat en bref">
        <p>
          En combat, ce sont les joueurs qui lancent le dé à vingt faces. Vous le lancez pour toucher un ennemi, et vous le lancez aussi pour éviter ses coups. Le MJ, lui, lance seulement les dégâts que font les ennemis.
        </p>
        <p>
          Pour que ça marche, chaque ennemi a deux chiffres. Sa <strong>Garde</strong> est le DD à atteindre pour le toucher. Son <strong>Attaque</strong> est le DD à atteindre pour éviter ses coups. Le MJ vous les donne quand vous en avez besoin.
        </p>
        <ul>
          <li><strong>Qui commence.</strong> Chaque joueur fait un test de Perception DD 12. Ceux qui réussissent jouent avant les ennemis, et ceux qui ratent jouent après.</li>
          <li><strong>À votre tour.</strong> Vous pouvez vous déplacer et faire une action. Par exemple, vous courez jusqu’à un bandit et vous le frappez. S’il est très loin, il vous faut tout le tour pour arriver jusqu’à lui.</li>
          <li><strong>Pour attaquer.</strong> Vous lancez 1d20. Vous ajoutez Combat au contact si vous avez une épée, Archerie si vous avez un arc, ou Destruction si vous lancez un sort. Il faut atteindre la Garde de l’ennemi. Si vous avez +4 et qu’il a 12 en Garde, le dé doit faire au moins 8.</li>
          <li><strong>Pour éviter un coup.</strong> Vous lancez 1d20 et vous ajoutez votre Défense. Il faut atteindre l’Attaque de l’ennemi. Si vous ne portez pas d’armure lourde, vous pouvez aussi esquiver, et dans ce cas vous ajoutez votre Athlétisme. Si vous ratez, vous prenez le coup.</li>
          <li><strong>Les dégâts.</strong> Une arme légère ou vos poings font 1d6 dégâts. Une arme à une main ou un arc fait 1d8, et une arme à deux mains 1d10. Si on porte une armure légère, chaque coup reçu fait 1 dégât de moins. Avec une armure lourde, c’est 2 de moins.</li>
          <li><strong>La Santé.</strong> Ce sont vos points de vie, et les dégâts la font baisser. Pour la calculer, prenez 10 et ajoutez votre niveau en Défense ou en Athlétisme, le plus haut des deux.</li>
          <li><strong>Si vous tombez à 0 Santé.</strong> Votre personnage s’écroule et il reçoit une Blessure, qui le gênera tant qu’elle n’est pas soignée. À la troisième Blessure, il meurt.</li>
          <li><strong>Pour relever un ami.</strong> Mettez-vous à côté de lui, dépensez votre action et faites un test de Survie ou de Guérison DD 10. Il se relève avec 1 point de Santé. En attendant, il fait un test d’Athlétisme DD 10 à chacun de ses tours, et s’il rate, il reçoit une Blessure de plus.</li>
          <li><strong>Pour vous enfuir.</strong> Au début d’un tour, tout le groupe fait un test d’Athlétisme ou de Furtivité. Le DD est l’Attaque de l’ennemi le plus fort. Si au moins la moitié des joueurs réussissent, tout le monde s’échappe. Sinon, le combat continue.</li>
          <li><strong>Après le combat.</strong> Si vous pouvez vous asseoir dix minutes, chacun récupère 1d6 points de Santé et 2 points de Magie.</li>
        </ul>
        <p>
          La page <Link href="/regles/combat">Combat et blessures</Link> reprend tout ça tranquillement et raconte une bagarre entière, jet par jet. Si votre personnage lance des sorts, lisez aussi la page <Link href="/regles/magie">Magie</Link>.
        </p>
      </BookSection>

      <BookSection title="Comment les personnages progressent">
        <p>
          Un scénario, c’est un chapitre de l’histoire, et il se joue à peu près en une soirée. À la fin, votre personnage devient un peu plus fort. Choisissez une compétence qui lui a servi dans un moment important, et ajoutez-lui +1.
        </p>
        <p>
          Par exemple, la voleuse du groupe a ouvert la grille qui a sauvé tout le monde. Son Crochetage était à +4, il passe à +5.
        </p>
        <p>
          À la fin d’un acte, qui regroupe plusieurs scénarios, chacun gagne encore +1 dans une autre compétence. Si vous préférez, vous pouvez mettre ces +1 dans votre domaine de Savoir.
        </p>
        <p>
          Faites-le tous ensemble avant de vous quitter, c’est un bon moment pour reparler de la soirée. Il y a une seule limite : pendant chaque acte, une compétence ne peut pas dépasser un certain niveau.
        </p>
        <div className="table-wrap">
          <table className="stat-table">
            <thead>
              <tr>
                <th>Acte</th>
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
          Pensez aussi à vérifier vos points. Votre Santé dépend de la Défense et de l’Athlétisme. Votre Magie, c’est-à-dire les points qui servent à lancer des sorts, dépend de vos écoles de magie. Si l’une de ces compétences monte, refaites le calcul.
        </p>
      </BookSection>

      <RuleBox label="Conseil" title="Si aucune règle ne correspond">
        <p>
          Un joueur aura forcément une idée que nous n’avons pas prévue. Il voudra par exemple faire rouler un tonneau en feu dans un escalier plein de soldats. Si vous êtes MJ, n’arrêtez pas la partie pour chercher dans les règles.
        </p>
        <p>
          Prenez la compétence la plus proche, ici l’Athlétisme, et choisissez un DD entre 10 et 15. Dites au joueur ce qui se passera s’il rate, puis laissez-le lancer le dé. Vous chercherez la bonne page après la partie, si vous y pensez encore.
        </p>
      </RuleBox>
    </BookPage>
  )
}
