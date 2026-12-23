import Link from 'next/link'
import { BookHeading } from '@/components/BookHeading'
import { BookPage } from '@/components/BookPage'
import { BookSection } from '@/components/BookSection'
import { RuleBox } from '@/components/RuleBox'

export const metadata = { title: 'Combat et blessures' }

export default function Page() {
  return (
    <BookPage>
      <h1 className="page-title">Combat et blessures</h1>

      <BookSection>
        <p>
          Un bandit lève sa hache sur votre personnage. Il peut la parer, l’esquiver ou la prendre dans l’épaule. Pour le savoir, il faut lancer un dé, et c’est vous qui le lancez.
        </p>
        <p>
          C’est une particularité de ce jeu. Le MJ, celui qui dirige la partie, raconte ce que font les ennemis, mais ce sont toujours les joueurs qui lancent le dé à vingt faces. Vous le lancez pour toucher un ennemi, et vous le lancez aussi pour éviter ses coups. Le MJ lance seulement les dégâts des ennemis.
        </p>
        <p>
          Chaque ennemi a deux chiffres, et le MJ vous les donne quand vous en avez besoin. Sa <strong>Garde</strong> est le total que vous devez faire pour le toucher. Son <strong>Attaque</strong> est le total que vous devez faire pour éviter ses coups. Plus ces chiffres sont hauts, plus l’ennemi est dangereux.
        </p>
        <p>
          Un combat se joue par tours. Pendant un tour, chacun agit une fois, les joueurs comme les ennemis. Ensuite, on recommence. En général, c’est fini en trois à cinq tours. Vous n’êtes pas obligé d’aller jusqu’au bout. Vous pouvez aussi vous enfuir, discuter ou vous rendre.
        </p>
      </BookSection>

      <BookSection title="Qui commence">
        <p>
          Au début du combat, chaque joueur fait un test de Perception. Il lance 1d20, un dé à vingt faces, et il ajoute son niveau en Perception. Il faut faire 12 ou plus. Si le groupe est tombé dans une embuscade, c’est plus dur et il faut faire 15.
        </p>
        <p>
          On ne fait ce test qu’une fois. Ensuite, on joue toujours dans cet ordre jusqu’à la fin du combat :
        </p>
        <ol>
          <li>D’abord, les joueurs qui ont réussi. Ils décident entre eux qui passe devant.</li>
          <li>Ensuite, tous les ennemis.</li>
          <li>Enfin, les joueurs qui ont raté. Eux aussi choisissent leur ordre.</li>
        </ol>
        <p>
          Par exemple, vous avez +2 en Perception et le dé donne 11. Ça fait 13, c’est réussi, et vous agissez avant que les bandits aient bougé.
        </p>
      </BookSection>

      <BookSection title="Ce que vous pouvez faire à votre tour">
        <p>
          À votre tour, vous pouvez vous déplacer et faire une action, dans l’ordre que vous voulez. Une action, c’est une chose importante qui prend du temps. Vous pouvez attaquer, lancer un sort, boire une potion, relever un ami ou forcer une porte.
        </p>
        <p>
          Les petites choses rapides ne comptent pas comme une action. Vous pouvez sortir votre arme, lâcher un objet ou crier quelque chose sans rien dépenser. Dans le même tour, vous avez donc le droit de courir jusqu’au bandit, de sortir votre épée, de le traiter de voleur de poules et de le frapper.
        </p>
        <BookHeading>À quelle distance est l’ennemi</BookHeading>
        <p>
          On ne compte pas les mètres. Si vous ne savez pas à quelle distance se trouve quelqu’un, demandez au MJ. Il y a trois réponses possibles.
        </p>
        <ul>
          <li><strong>Il est à côté de vous.</strong> Vous pouvez le frapper tout de suite. Il faut aussi être à côté d’un ami pour le relever ou lui faire boire une potion.</li>
          <li><strong>Il est près de vous,</strong> par exemple de l’autre côté de la pièce. Votre déplacement suffit pour arriver à côté de lui, et il vous reste votre action pour le frapper.</li>
          <li><strong>Il est loin de vous,</strong> par exemple à l’autre bout d’une grande cour ou en haut d’un rempart. Vous passez tout votre tour à courir, déplacement et action compris. Vous le frapperez au tour suivant.</li>
        </ul>
        <p>
          Avec un arc ou un sort d’attaque, vous pouvez viser tous ceux que vous voyez. Ça marche même si l’ennemi est juste devant vous.
        </p>
        <p>
          Vous avez aussi le droit de vous éloigner d’un ennemi, et il ne vous frappe pas au passage. Attendez-vous quand même à ce qu’il vous suive. Les ennemis se déplacent comme vous, avec les mêmes trois distances.
        </p>
        <BookHeading>Attaquer</BookHeading>
        <p>
          Lancez 1d20 et ajoutez votre compétence. C’est Combat au contact pour une épée ou vos poings, Archerie pour un arc, et Destruction pour un sort. Si le total atteint la Garde de l’ennemi, vous le touchez.
        </p>
        <p>
          Lancez alors les dégâts de votre arme. Le MJ les retire de la Santé de l’ennemi, c’est-à-dire de ses points de vie. Quand il n’en a plus, il est hors de combat.
        </p>
        <ul>
          <li>Une arme légère, comme une dague, fait 1d6 dégâts. C’est pareil pour vos poings ou pour un barreau de chaise.</li>
          <li>Une arme à une main, un arc ou une arbalète fait 1d8 dégâts.</li>
          <li>Une arme à deux mains fait 1d10 dégâts.</li>
        </ul>
        <p>
          Par exemple, vous attaquez un garde qui a 11 en Garde. Vous avez +4 en Combat au contact et le dé donne 7. Ça fait 11, c’est juste assez et vous le touchez. Vous lancez 1d8 pour votre épée, vous faites 5, et il perd 5 points de Santé.
        </p>
        <p>
          Vous pouvez aussi attaquer par surprise. Il faut d’abord réussir un test de Furtivité pour s’approcher ou se cacher. Si l’ennemi ne vous a pas vu venir, vous ajoutez 1d6 aux dégâts. Si le combat a déjà commencé, vous cacher prend votre action, et vous attaquerez par surprise au tour suivant.
        </p>
        <BookHeading>Éviter un coup</BookHeading>
        <p>
          Quand un ennemi vous attaque, lancez 1d20 et ajoutez votre Défense. Si le total atteint son Attaque, vous parez le coup et il ne vous arrive rien. Sinon, il vous touche. Le MJ lance les dégâts, et vous les retirez de votre Santé.
        </p>
        <p>
          Vous pouvez aussi esquiver au lieu de parer. Dans ce cas, vous ajoutez votre Athlétisme à la place de votre Défense. C’est interdit si vous portez une armure lourde, parce qu’elle est trop encombrante pour ça.
        </p>
        <p>
          Ça marche de la même façon contre une épée, une flèche ou un éclair. Éviter un coup ne prend pas votre action. Vous avez le droit de le faire à chaque fois qu’on vous attaque. Si un ennemi vous frappe deux fois dans le même tour, vous lancez le dé deux fois.
        </p>
        <BookHeading>Quand le dé fait 20 ou 1</BookHeading>
        <p>
          Si le dé tombe sur 20 quand vous attaquez, c’est un coup magnifique. Vous touchez à coup sûr, et vous n’avez pas besoin de lancer les dégâts : vous faites le maximum. Avec une épée à 1d8, ça fait 8. Si c’était une attaque par surprise, le dé en plus fait aussi son maximum, donc 6.
        </p>
        <p>
          Si le dé tombe sur 1 quand vous essayez d’éviter un coup, c’est l’inverse. L’ennemi vous touche et c’est lui qui fait le maximum de dégâts.
        </p>
        <BookHeading>Quand il vous manque un seul point</BookHeading>
        <p>
          D’habitude, dans ce jeu, quand il vous manque de 1 à 4 points, vous réussissez quand même et le MJ vous invente un petit ennui. Ça ne marche pas quand vous attaquez, ni quand vous évitez un coup. S’il vous manque un point, c’est raté.
        </p>
        <p>
          Pour tout le reste, la règle habituelle s’applique, même au milieu du combat. C’est le cas si vous forcez une porte ou si vous relevez un ami.
        </p>
        <BookHeading>Aider un ami</BookHeading>
        <p>
          Vous pouvez dépenser votre action pour aider quelqu’un, par exemple en distrayant l’ennemi qu’il attaque. Dites comment vous vous y prenez. Il ajoute +2 à son prochain jet.
        </p>
        <p>
          Si vous voulez protéger un ami, placez-vous dans une porte ou dans un passage étroit et faites un test de Défense DD 12. Si vous réussissez, les ennemis ne passent pas jusqu’à votre prochain tour. Ils peuvent seulement s’en prendre à vous, ou tirer de loin.
        </p>
      </BookSection>

      <BookSection title="Armures et bouclier">
        <p>
          Une armure n’empêche pas les coups de vous toucher. Par contre, ils vous font moins mal. Avec une armure légère, vous retirez 1 dégât à chaque coup reçu. Avec une armure lourde, vous en retirez 2.
        </p>
        <p>
          Par exemple, un bandit vous touche et le MJ annonce 5 dégâts. Vous portez une armure lourde, donc vous perdez seulement 3 points de Santé. Attention, un coup qui touche fait toujours au moins 1 dégât, même à travers la meilleure armure.
        </p>
        <p>
          Le bouclier, lui, vous aide à éviter les coups. Il ajoute +1 à vos tests de Défense, mais il vous occupe une main.
        </p>
        <p>
          L’armure lourde a aussi des défauts. Elle fait du bruit, par exemple. Vous les trouverez tous dans le tableau de la page <Link href="/regles/creation-personnage">Création de personnage</Link>.
        </p>
      </BookSection>

      <BookSection title="Quand on tombe à 0 Santé">
        <p>
          Si votre Santé arrive à 0, votre personnage s’écroule et il reçoit une <strong>Blessure</strong>. Notez-la sur votre fiche. Une Blessure est plus grave qu’un coup ordinaire. Tant que personne ne l’a soignée, vous avez -1 à tous vos jets. Avec deux Blessures, c’est -2. À la troisième, votre personnage meurt.
        </p>
        <p>
          Quand il est à terre, votre personnage ne peut plus rien faire, à part tenir le coup. À chacun de vos tours, faites un test d’Athlétisme DD 10. Si vous réussissez, il tient jusqu’au tour suivant. Si vous ratez, il reçoit une Blessure de plus. Il faut donc que quelqu’un vienne l’aider rapidement.
        </p>
        <p>
          Pendant ce temps, les ennemis ne le frappent plus. Ils s’occupent de ceux qui sont encore debout.
        </p>
        <p>
          N’importe quel ami peut le relever. Il doit être à côté de lui, dépenser son action et faire un test de Guérison ou de Survie DD 10. Ce n’est pas un sort, donc ça ne coûte pas de Magie. L’ami serre un bandage ou lui donne deux claques, et le blessé rouvre les yeux avec 1 point de Santé. Il pourra agir à son prochain tour. Si le test est raté, l’ami peut réessayer au tour suivant.
        </p>
        <p>
          Un sort de soin ou une potion marche aussi. Dans ce cas, le blessé se relève avec les points de Santé que le sort ou la potion lui rend. Il garde quand même sa Blessure.
        </p>
        <p>
          Les Blessures ne disparaissent pas à la fin du combat. Si votre personnage en a déjà deux et qu’il retombe à 0 Santé, il meurt tout de suite. Si vous êtes MJ, rappelez-le au joueur avant que le combat commence, pour qu’il sache ce qu’il risque.
        </p>
        <p>
          Pour les ennemis, c’est plus simple. À 0 Santé, ils ne se battent plus. Le joueur qui a donné le dernier coup décide s’ils sont morts ou seulement assommés.
        </p>
        <p>
          Si vous êtes MJ, il peut arriver que tous les personnages soient à terre. Arrêtez alors les tests. Le combat est perdu, mais l’histoire continue. Regardez d’abord si le scénario a prévu ce cas. Sinon, ils se réveillent plus tard avec 1 point de Santé, et leurs ennemis les ont dépouillés ou faits prisonniers.
        </p>
      </BookSection>

      <BookSection title="Se reposer">
        <p>
          On récupère ses points en se reposant, et il y a deux sortes de repos. Juste après un combat, le groupe peut s’asseoir dix minutes pour souffler. Et s’il trouve un endroit sûr, il peut y dormir.
        </p>
        <div className="table-wrap">
          <table className="stat-table">
            <thead>
              <tr>
                <th>Repos</th>
                <th>Effet</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <strong>Souffler</strong>
                  <small>dix minutes au calme, une fois après chaque combat</small>
                </td>
                <td>Vous récupérez 1d6 points de Santé et 2 points de Magie</td>
              </tr>
              <tr>
                <td>
                  <strong>Nuit sûre</strong>
                  <small>un toit, un feu et quelqu’un qui monte la garde</small>
                </td>
                <td>Vous récupérez toute votre Santé et toute votre Magie. On peut aussi soigner une Blessure à chaque blessé</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          Vous ne pouvez jamais dépasser votre maximum de Santé ou de Magie. Si votre maximum est de 14, que vous êtes à 12 et que le dé donne 5, vous remontez à 14.
        </p>
        <p>
          Pour soigner une Blessure, il faut une nuit sûre et un test de Guérison DD 12. On nettoie la plaie, on la recoud et on change le bandage. Ce n’est pas un sort, donc ça ne coûte pas de Magie, et on peut essayer même avec 0 en Guérison. Un ami peut s’en occuper, ou le blessé lui-même.
        </p>
        <p>
          On fait un seul test par blessé et par nuit. Si vous réussissez, il a une Blessure de moins. S’il vous manque de 1 à 4 points, la Blessure est soignée aussi, avec un petit ennui : par exemple, vous avez utilisé tous vos bandages. Si c’est raté, il faudra réessayer une autre nuit.
        </p>
        <p>
          Il peut arriver qu’on vous réveille au milieu de la nuit, par exemple si des loups attaquent. Dans ce cas, votre nuit ne vaut pas plus que dix minutes de repos.
        </p>
      </BookSection>

      <BookSection title="Gagner sans donner de coups d’épée">
        <BookHeading>Se servir de ce qu’il y a autour</BookHeading>
        <p>
          Écoutez bien quand le MJ décrit l’endroit où vous vous battez. Il y a peut-être un feu à renverser, une corde à couper ou une grille à fermer au nez de l’ennemi. Dites ce que vous voulez faire. Le MJ choisit une compétence et un DD.
        </p>
        <p>
          Si vous êtes MJ, récompensez ces idées avec un vrai résultat. L’ennemi peut par exemple prendre 1d8 dégâts ou perdre son prochain tour.
        </p>
        <BookHeading>Discuter</BookHeading>
        <p>
          Vous pouvez essayer de convaincre un ennemi d’arrêter. Faites un test de Discours. Le DD est de 10 + la compétence qu’il utilise pour vous résister. Face à un garde qui a +1, il faut donc faire 11.
        </p>
        <p>
          La plupart des gens préfèrent rentrer chez eux vivants. Ils vous écouteront beaucoup mieux quand la moitié de leurs amis seront par terre.
        </p>
        <BookHeading>S’enfuir</BookHeading>
        <p>
          Le groupe décide de s’enfuir au début d’un tour, avant que quelqu’un ait joué. Pendant ce tour, les joueurs ne font rien d’autre. Chacun fait un test d’Athlétisme pour courir ou de Furtivité pour disparaître. Le DD est l’Attaque de l’ennemi le plus fort.
        </p>
        <p>
          <strong>Si au moins la moitié des joueurs réussissent,</strong> tout le groupe s’échappe et le combat est fini. Ceux à qui il manque de 1 à 4 points comptent parmi ceux qui réussissent.
        </p>
        <p>
          Il y a quand même un risque pour ceux qui n’ont pas atteint le DD, même s’il ne leur manquait qu’un point. S’ils avaient un ennemi juste à côté d’eux, il leur donne un dernier coup pendant qu’ils partent. Ils peuvent essayer de l’éviter, avec Défense ou Athlétisme comme d’habitude.
        </p>
        <p>
          <strong>Si plus de la moitié des joueurs ratent,</strong> personne n’arrive à partir et le combat continue. Il n’y a pas de dernier coup, mais les ennemis jouent leur tour normalement. Le groupe pourra essayer encore au tour suivant.
        </p>
        <p>
          Si un ami est à terre, il ne fait pas de test. Il faut que quelqu’un dise qu’il le porte, et ils s’échappent ensemble. Vous vous occuperez de le relever une fois à l’abri.
        </p>
        <BookHeading>Se faire aider par un allié</BookHeading>
        <p>
          Parfois, quelqu’un se bat avec vous, comme un soldat que vous avez sauvé. C’est un personnage du MJ, mais le MJ le confie à un joueur, qui lance les dés pour lui.
        </p>
        <p>
          Cet allié a une Garde et une Attaque, comme les ennemis. Pour savoir ce qu’il ajoute au dé, retirez 10 à chacun des deux chiffres. Un vétéran, par exemple, a 13 en Attaque et 12 en Garde. Il a donc +3 pour frapper et +2 pour éviter les coups.
        </p>
      </BookSection>

      <BookSection title="Un combat raconté du début à la fin">
        <p>
          Pour que tout ça soit plus clair, voici un combat entier, comme si vous étiez assis à la table. Il y a un MJ et trois joueurs.
        </p>
        <ul>
          <li>Nadia joue Iszara, une guerrière. C’est une Rougegarde, un peuple de grands combattants venus du désert.</li>
          <li>Bastien joue Dro’zhan. C’est un Khajiit, un homme-chat, et il préfère se battre de loin avec son arc.</li>
          <li>Chloé joue Oriane, une mage. C’est une Bretonne, un peuple d’humains doués pour la magie. Elle ne porte pas d’armure.</li>
        </ul>
        <p>
          Le groupe veut traverser une rivière. Au bord de l’eau, deux bandits et leur cheffe obligent les voyageurs à payer pour passer.
        </p>
        <p>
          Voici les chiffres des trois personnages. Chaque joueur les a sur sa fiche.
        </p>
        <div className="table-wrap">
          <table className="stat-table">
            <thead>
              <tr>
                <th>Personnage</th>
                <th>Santé</th>
                <th>Magie</th>
                <th>Attaque avec</th>
                <th>Se défend avec</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <strong>Iszara, Rougegarde</strong>
                  <small>Épée (1d8), bouclier, armure lourde (-2 dégâts)</small>
                </td>
                <td>14</td>
                <td>0</td>
                <td>Combat au contact +4</td>
                <td>Défense +4, +1 de bouclier</td>
              </tr>
              <tr>
                <td>
                  <strong>Dro’zhan, Khajiit</strong>
                  <small>Arc (1d8), dague (1d6), armure légère (-1 dégât)</small>
                </td>
                <td>12</td>
                <td>0</td>
                <td>Archerie +4, Combat au contact +2</td>
                <td>Athlétisme +2</td>
              </tr>
              <tr>
                <td>
                  <strong>Oriane, Bretonne</strong>
                  <small>Destruction +4, Guérison +4, Altération +4, Illusion +2, sans armure</small>
                </td>
                <td>10</td>
                <td>18</td>
                <td>Destruction +4</td>
                <td>Athlétisme +0</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          Et voici ceux des ennemis. Ils sont dans les notes du MJ. Comme les deux bandits se ressemblent, il les a appelés le Grand et le Roux.
        </p>
        <div className="table-wrap">
          <table className="stat-table">
            <thead>
              <tr>
                <th>Adversaire</th>
                <th>Santé</th>
                <th>Garde</th>
                <th>Attaque</th>
                <th>Dégâts</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Deux bandits (le Grand et le Roux)</td>
                <td>8</td>
                <td>11</td>
                <td>11</td>
                <td>1d6</td>
              </tr>
              <tr>
                <td>La cheffe, une ancienne soldate</td>
                <td>12</td>
                <td>12</td>
                <td>13</td>
                <td>1d8</td>
              </tr>
            </tbody>
          </table>
        </div>

        <BookHeading>Avant les premiers coups</BookHeading>
        <p>
          Le MJ joue la cheffe des bandits. Il prend une grosse voix : « Dix septims par tête. Et cinq de plus pour le chat. » Le septim, c’est la pièce d’or du pays. Et le chat, c’est Dro’zhan, qui n’aime pas du tout qu’on l’appelle comme ça.
        </p>
        <p>
          « Je vais lui parler, dit Nadia. Je lui demande si elle fait des reçus. »
        </p>
        <p>
          « Pendant ce temps, je me cache dans les roseaux, dit Bastien. Ils la regardent tous, personne ne fait attention à moi, si ? »
        </p>
        <p>
          Le MJ trouve que c’est une bonne idée. Il demande un test de Furtivité DD 10. Bastien fait 9 au dé et il a +4, donc 13. C’est réussi. Dro’zhan est caché, et sa première flèche sera une attaque surprise.
        </p>
        <p>
          La cheffe n’a pas d’humour et elle sort son épée. Le combat commence, et chacun fait un test de Perception DD 12 pour savoir qui joue en premier.
        </p>
        <ul>
          <li>Nadia fait 11, plus 2, ça donne 13. C’est réussi.</li>
          <li>Bastien fait 8, plus 4, ça donne 12. C’est réussi de justesse.</li>
          <li>Chloé fait 7, plus 2, ça donne 9. C’est raté. « Je cherchais encore ma bourse », soupire-t-elle.</li>
        </ul>
        <p>
          Pendant tout le combat, Iszara et Dro’zhan joueront donc avant les bandits, et Oriane jouera après eux.
        </p>

        <BookHeading>Premier tour</BookHeading>
        <p>
          Bastien commence. « Je tire sur la cheffe. » Il fait 10, plus 4 en Archerie, ça donne 14. La cheffe a 12 en Garde, donc la flèche touche. Il lance 1d8 pour l’arc et fait 5. Comme c’est une attaque surprise, il ajoute 1d6 et fait 4. La cheffe perd 9 points de Santé d’un coup. Elle en avait 12, il lui en reste 3.
        </p>
        <p>
          « Elle regarde la flèche dans son épaule, raconte le MJ. Puis elle regarde les roseaux. »
        </p>
        <p>
          C’est au tour de Nadia. Iszara attaque le Grand. Nadia fait 6, plus 4 en Combat au contact, ça donne 10. Le Grand a 11 en Garde. « Il me manque un point ! Je réussis quand même, avec un petit ennui ? » Le MJ secoue la tête. Cette règle ne marche pas pour les attaques, donc le coup est raté.
        </p>
        <p>
          Les bandits jouent ensuite. « Le Grand te rend ton coup, dit le MJ à Nadia. Il a 11 en Attaque, à toi de l’éviter. » Elle fait 12, plus 4 en Défense, plus 1 grâce au bouclier. Ça donne 17, et l’épée du bandit glisse sur le bois du bouclier.
        </p>
        <p>
          Le Roux court vers Oriane, la mage. Chloé essaie d’esquiver avec Athlétisme, mais elle n’a aucun bonus. Elle fait 8 et il fallait 11. Le MJ lance les dégâts et fait 5. Oriane avait 10 points de Santé, il ne lui en reste que 5. « Cinq d’un coup ? Bon, quelqu’un vient m’aider, là ? »
        </p>
        <p>
          La cheffe entre dans les roseaux et frappe Dro’zhan. Bastien esquive lui aussi avec Athlétisme. Il fait 9, plus 2, ça donne 11. La cheffe a 13 en Attaque, donc elle le touche. Le MJ fait 6 aux dégâts. L’armure légère de Dro’zhan en retire 1, et le Khajiit perd 5 points. Il passe de 12 à 7.
        </p>
        <p>
          Chloé joue la dernière. « J’envoie du feu dans la figure du Roux. » C’est un petit sort, un sort mineur, qui coûte 1 point de Magie. Oriane en avait 18, il lui en reste 17. Chloé fait 13, plus 4 en Destruction, ça donne 17. Le Roux a 11 en Garde, il est touché. Elle lance 1d6 et fait 4 dégâts.
        </p>
        <p>
          Le Roux avait 8 points de Santé, il lui en reste 4. « Il regarde sa manche qui brûle, dit le MJ. Puis il regarde la rivière. »
        </p>

        <BookHeading>Deuxième tour</BookHeading>
        <p>
          La cheffe est maintenant juste devant Dro’zhan. « Elle est trop près, là, non ? J’ai le droit de tirer ? » demande Bastien. Le MJ lui dit que oui. Il fait 12, plus 4 en Archerie, ça donne 16. Il fallait 12. « Touché ! Et je fais… deux. Deux dégâts. » Il reste 1 point de Santé à la cheffe. Toute la table proteste.
        </p>
        <p>
          Nadia lance son dé et se lève de sa chaise. C’est un 20 ! Son épée fait donc le maximum de dégâts, c’est-à-dire 8. Le Grand avait justement 8 points de Santé et il s’écroule.
        </p>
        <p>
          « Tu décides ce qui lui arrive », rappelle le MJ. Nadia réfléchit. « Je l’assomme avec le plat de la lame. Il a l’air jeune. »
        </p>
        <p>
          C’est au tour des ennemis. Quand il voit tomber son camarade, le Roux s’enfuit à travers la rivière. La cheffe reste et frappe encore Dro’zhan. Bastien lance le dé pour esquiver et tout le monde se tait. C’est un 1.
        </p>
        <p>
          Avec un 1, il prend le maximum de dégâts. La cheffe fait 1d8, donc 8. L’armure en retire 1, ça fait 7. C’est exactement ce qu’il restait de Santé à Dro’zhan. Il tombe dans les roseaux, et Bastien note une Blessure sur sa fiche.
        </p>
        <p>
          « Je peux le soigner d’ici ? » demande Chloé, qui joue après les ennemis.
        </p>
        <p>
          « Il faut que tu le touches, et la cheffe est juste à côté de lui, répond le MJ. Tu peux y aller. Mais elle sera toujours debout. »
        </p>
        <p>
          Chloé hésite, puis elle préfère envoyer un éclair sur la cheffe. C’est encore un sort mineur, et sa Magie passe de 17 à 16. Elle fait 11, plus 4, ça donne 15, et il fallait 12. L’éclair fait 3 dégâts. La cheffe n’avait plus qu’un point de Santé, elle tombe à son tour.
        </p>

        <BookHeading>Troisième tour</BookHeading>
        <p>
          Il n’y a plus d’ennemis, mais ce n’est pas fini, parce que Dro’zhan est toujours par terre. Si personne ne l’aide, il devra faire un test d’Athlétisme DD 10 à son tour, avec -1 à cause de sa Blessure. S’il le rate, il aura une deuxième Blessure.
        </p>
        <p>
          Nadia et Bastien ont réussi tous les deux leur test de Perception au début, donc ils peuvent choisir leur ordre. Nadia passe devant. « Je cours vers lui. J’ai 4 en Survie, ça marche pour faire un bandage ? » Ça marche, et le DD est de 10.
        </p>
        <p>
          Elle fait 3, plus 4, ça donne 7. Il lui manque 3 points. Cette fois, ce n’est pas une attaque, donc elle réussit quand même et le MJ invente un ennui.
        </p>
        <p>
          « Dro’zhan rouvre les yeux, il a 1 point de Santé. Mais pendant que tu t’occupais de lui, tu n’as pas regardé la rivière. Le Roux a disparu, et tu ne sais pas de quel côté il est parti. Il va sûrement prévenir quelqu’un. »
        </p>

        <BookHeading>Après le combat</BookHeading>
        <p>
          Les trois compagnons s’assoient au bord de l’eau et ils soufflent dix minutes. Chacun récupère 1d6 points de Santé et 2 points de Magie, sans dépasser son maximum.
        </p>
        <ul>
          <li>Iszara n’a pas pris un seul coup. Elle reste à 14.</li>
          <li>Bastien fait 4 au dé. Dro’zhan remonte de 1 à 5 points de Santé.</li>
          <li>Chloé fait 3. Oriane remonte de 5 à 8 points de Santé, et sa Magie remonte de 16 à 18.</li>
        </ul>
        <p>
          Dro’zhan a toujours sa Blessure, et donc -1 à tous ses jets. Pour la soigner, il faut dormir une nuit dans un endroit sûr et réussir un test de Guérison DD 12. Oriane s’en chargera, elle a +4, et ça ne lui coûtera pas de Magie.
        </p>
        <p>
          « Il nous faut un toit, dit Nadia. Et vite, avant que l’autre revienne avec ses copains. » Le MJ sourit et note quelque chose sur son papier.
        </p>
      </BookSection>

      <RuleBox label="Conseil" title="Pour que les combats aillent plus vite">
        <p>
          Ces conseils sont pour le MJ. Pendant qu’un joueur lance ses dés, demandez au suivant ce qu’il compte faire. Quand son tour arrive, il est déjà prêt.
        </p>
        <p>
          Notez aussi la Santé des ennemis sur une feuille que tout le monde peut voir. Si les joueurs savent que la cheffe n’a plus qu’un point de Santé, ils feront de meilleurs choix, et ils s’amuseront davantage.
        </p>
        <p>
          Pour préparer vos propres combats, allez voir la page <Link href="/regles/adversaires">Bestiaire et adversaires</Link>. Elle donne les chiffres de tous les ennemis. Si vous êtes joueur, ne l’ouvrez pas, elle vous gâcherait des surprises.
        </p>
      </RuleBox>
    </BookPage>
  )
}
