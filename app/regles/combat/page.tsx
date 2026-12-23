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
          Dans ce jeu, ce sont les joueurs qui lancent tous les dés pour toucher et pour esquiver. Le MJ raconte ce que font les ennemis et ne lance que leurs dégâts. Tout le monde reste ainsi concerné, même quand ce n’est pas son tour. Chaque ennemi a deux chiffres importants. Sa Garde est le total qu’il vous faut pour le toucher, et son Attaque est le total qu’il vous faut pour éviter ses coups. Un combat dure en général de trois à cinq tours, et l’on peut toujours s’enfuir, négocier ou se rendre avant la fin.
        </p>
      </BookSection>

      <BookSection title="Qui commence">
        <p>
          Au début du combat, chaque joueur teste Perception contre DD 12, ou contre DD 15 si le groupe tombe dans une
          embuscade. Ceux qui réussissent agissent avant l’ennemi et les autres après. On garde ensuite le même ordre jusqu’à la
          fin :
        </p>
        <ol>
          <li>les joueurs qui ont réussi, dans l’ordre qu’ils veulent ;</li>
          <li>tous les ennemis ;</li>
          <li>les joueurs qui ont raté, dans l’ordre qu’ils veulent.</li>
        </ol>
      </BookSection>

      <BookSection title="Votre tour">
        <p>
          Quand vient votre tour, vous avez droit à un déplacement et à une action, dans l’ordre qui vous arrange. Attaquer est
          une action, tout comme lancer un sort, aider quelqu’un, boire une potion, forcer une porte ou essayer de parlementer.
          En revanche, dire une phrase, lâcher un objet ou dégainer ne coûte rien.
        </p>
        <BookHeading>Attaquer</BookHeading>
        <p>
          Lancez 1d20 + Combat au contact, Archerie ou Destruction contre la <strong>Garde</strong> de la cible. Si votre total
          est égal ou supérieur à sa Garde, vous la touchez. Lancez alors les dégâts de votre arme et retirez-les de sa Santé.
        </p>
        <div className="table-wrap">
          <table className="stat-table">
            <thead>
              <tr>
                <th>Arme</th>
                <th>Dégâts</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Légère (dague, gourdin)</td>
                <td>1d6</td>
              </tr>
              <tr>
                <td>À une main, arc ou arbalète</td>
                <td>1d8</td>
              </tr>
              <tr>
                <td>À deux mains</td>
                <td>1d10</td>
              </tr>
              <tr>
                <td>Attaque surprise, après un test de Furtivité réussi</td>
                <td>+1d6</td>
              </tr>
            </tbody>
          </table>
        </div>
        <BookHeading>Se défendre</BookHeading>
        <p>
          Quand un ennemi vous attaque, c’est encore vous qui lancez le dé. Faites 1d20 + Défense contre son{' '}
          <strong>Attaque</strong>. Si vous ne portez pas d’armure lourde, vous pouvez prendre Athlétisme à la place, ce qui
          revient à esquiver plutôt qu’à parer. Si vous ratez, vous encaissez ses dégâts. Se défendre ne coûte pas d’action, et
          si l’ennemi attaque deux fois, vous vous défendez deux fois.
        </p>
        <BookHeading>Les 1 et les 20</BookHeading>
        <p>
          Un 20 naturel en attaque inflige les dégâts maximum, sans même lancer le dé de dégâts. Un 1 naturel en défense vous
          les fait subir. Notez aussi que la réussite avec un prix ne s’applique ni aux attaques ni aux défenses. S’il vous
          manque un point pour toucher, vous avez raté. Elle reste valable pour tout le reste, par exemple quand vous
          stabilisez un compagnon ou que vous forcez une porte au milieu de la bagarre.
        </p>
      </BookSection>

      <BookSection title="Armures et bouclier">
        <div className="table-wrap">
          <table className="stat-table">
            <thead>
              <tr>
                <th>Protection</th>
                <th>Avantage</th>
                <th>Inconvénient</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Armure légère</td>
                <td>-1 dégât par coup reçu</td>
                <td>Aucun</td>
              </tr>
              <tr>
                <td>Armure lourde</td>
                <td>-2 dégâts par coup reçu</td>
                <td>
                  -2 en Furtivité, pas de défense avec Athlétisme ; si Défense est à 0, aussi -2 en Athlétisme et en magie
                </td>
              </tr>
              <tr>
                <td>Bouclier</td>
                <td>+1 aux tests de Défense</td>
                <td>Une main occupée</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          Quelle que soit la protection, un coup qui touche inflige toujours au moins 1 dégât. Choisissez votre armure en
          pensant aux voyages autant qu’aux combats, car traverser un camp endormi en cotte de plates reste une mauvaise idée.
        </p>
      </BookSection>

      <BookSection title="À terre">
        <p>
          À 0 Santé, votre personnage tombe et reçoit une <strong>Blessure</strong>. Chaque Blessure lui donne -1 à tous ses
          jets, et cela dure tant qu’elle n’est pas soignée.
        </p>
        <p>
          Tant qu’il est à terre et que personne ne s’occupe de lui, il teste Athlétisme DD 10 à chacun de ses tours. S’il rate,
          il reçoit une Blessure de plus, et la troisième le tue. N’importe quel compagnon peut dépenser une action pour le
          stabiliser, avec Guérison ou Survie DD 10. Le personnage revient alors à 1 Santé et pourra agir à son prochain tour.
        </p>
        <p>
          Les Blessures s’ajoutent d’un combat à l’autre. Un personnage qui en a déjà deux et qui tombe à 0 Santé meurt donc
          sur le coup. Rappelez-le à la table avant que cela n’arrive, pour que le joueur prenne ses risques en connaissance de
          cause.
        </p>
        <p>
          Les adversaires, eux, n’ont pas de Blessures. À 0 Santé, ils sont hors de combat, et c’est le joueur qui a porté le
          dernier coup qui décide s’ils sont morts, assommés ou simplement incapables de continuer.
        </p>
      </BookSection>

      <BookSection title="Récupérer">
        <p>Après un combat, on reprend son souffle ou, si l’endroit le permet, on dort.</p>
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
                  <small>10 minutes au calme, une fois après chaque combat</small>
                </td>
                <td>+1d6 Santé et +2 Magie</td>
              </tr>
              <tr>
                <td>
                  <strong>Nuit sûre</strong>
                  <small>un toit, un feu, quelqu’un qui veille</small>
                </td>
                <td>Toute la Santé et toute la Magie. Un test réussi de Guérison DD 12 fait aussi disparaître une Blessure</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          On ne peut jamais dépasser sa Santé ni sa Magie de départ. Si la nuit est interrompue, elle ne compte que comme un
          moment passé à souffler.
        </p>
      </BookSection>

      <BookSection title="Autre chose que frapper">
        <p>
          Beaucoup de combats se terminent mieux quand quelqu’un cesse de taper. Encouragez les joueurs à regarder autour d’eux.
          Ils peuvent renverser un brasero, couper une corde ou fermer une grille au nez de l’ennemi. Fixez un DD et donnez un
          vrai résultat, comme 1d8 dégâts ou un adversaire hors jeu pendant un tour, sinon ils ne recommenceront pas.
        </p>
        <p>
          On peut aussi parler pour arrêter le combat. Le joueur teste Discours contre 10 + la compétence de l’adversaire à qui il s’adresse, que le MJ lui indique. La plupart des gens préfèrent rentrer chez eux vivants, et ils écoutent mieux quand la moitié des leurs sont à terre.
        </p>
        <p>
          Quand tout le groupe veut fuir, faites un test de groupe d’Athlétisme ou de Furtivité. Le DD est l’Attaque la plus haute parmi les ennemis. Si au moins la moitié des joueurs réussissent, le groupe s’échappe. Dans tous les cas, ceux qui ont raté et qui avaient un ennemi au contact reçoivent un dernier coup en partant.
        </p>
        <p>
          Enfin, si un allié se bat aux côtés du groupe, confiez-le à un joueur, qui lancera les dés pour lui. Son bonus pour
          attaquer est son Attaque moins 10, et son bonus pour se défendre est sa Garde moins 10.
        </p>
      </BookSection>

      <BookSection title="Un combat joué pas à pas">
        <p>
          Rien ne vaut un exemple. Nous sommes un vendredi soir, il y a trois joueurs autour de la table. Nadia joue Iszara, une
          guerrière rougegarde. Bastien joue Dro’zhan, un Khajiit qui préfère se battre de loin. Chloé joue Oriane, une mage
          bretonne qui ne porte aucune armure. Le groupe arrive au bord d’une rivière, devant un
          gué. Deux bandits et leur cheffe, une ancienne soldate, y réclament de l’argent à tous ceux qui veulent traverser.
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
                <td>La cheffe (profil de vétéran)</td>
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
          « Dix septims par tête, annonce le MJ en prenant une grosse voix. Et cinq de plus pour le chat. » Le septim est la pièce d’or de l’Empire. Le chat, c’est Dro’zhan, puisque les Khajiits sont des hommes-félins, et la cheffe vient de l’insulter.
        </p>
        <p>« Je vais discuter avec elle, dit Nadia. Je lui demande si elle a un reçu. »</p>
        <p>
          « Pendant ce temps, moi, je vais dans les roseaux, dit Bastien. Ils la regardent parler, ils ne font pas attention à
          moi, non ? »
        </p>
        <p>
          Le MJ trouve l’idée bonne et demande Furtivité DD 10. Bastien fait 9, plus 4, soit 13. Dro’zhan est caché et sa
          première flèche comptera comme une attaque surprise. De l’autre côté, la discussion tourne mal. La cheffe tire son
          épée, et chacun teste Perception DD 12 pour savoir qui réagira le plus vite.
        </p>
        <p>
          Nadia a +2 et fait 11, donc 13. Bastien a +4 et fait 8, donc 12, juste ce qu’il faut. Chloé a +2 et fait 7, ce qui
          lui donne 9. « Je suis encore en train de chercher ma bourse », soupire-t-elle. Iszara et Dro’zhan joueront donc
          avant les bandits, et Oriane après.
        </p>

        <BookHeading>Premier tour</BookHeading>
        <p>
          « Je tire sur la cheffe », dit Bastien. Il fait 10, plus 4 en Archerie, soit 14 contre une Garde de 12. La flèche
          touche. Il lance 1d8 pour l’arc et obtient 5, puis 1d6 pour la surprise et obtient 4. Cela fait 9 dégâts, et la
          cheffe passe de 12 à 3 points de Santé. « Elle regarde la flèche plantée dans son épaule, raconte le MJ, et elle
          cherche d’où elle est venue. »
        </p>
        <p>
          Nadia attaque le plus grand des deux bandits. Elle fait 6, plus 4, soit 10 contre une Garde de 11. « Il me manque un
          point ! Ça ne compte pas comme une réussite avec un prix ? » Le MJ secoue la tête, car cette règle ne vaut pas pour
          les attaques. L’épée passe à côté.
        </p>
        <p>
          C’est maintenant aux bandits. « Le Grand te rend ton coup, dit le MJ à Nadia. Défends-toi, son Attaque est de 11. »
          Elle fait 12, ajoute 4 en Défense et 1 pour le bouclier, soit 17, et le coup glisse sur le bois. L’autre bandit, le
          Roux, a repéré la mage et court vers elle. Chloé n’a aucun bonus en Athlétisme. Elle fait 8 contre 11, elle est
          touchée, et le MJ lance 5 dégâts. Oriane tombe à 5 points de Santé sur 10. « Cinq d’un seul coup ? Bon, il faut que
          quelqu’un vienne m’aider, là. »
        </p>
        <p>
          La cheffe, elle, a trouvé l’archer. Elle entre dans les roseaux et frappe Dro’zhan. Bastien esquive avec Athlétisme,
          il fait 9, plus 2, soit 11 contre une Attaque de 13. C’est raté. Le MJ lance 6 dégâts, dont on retire 1 grâce à
          l’armure légère, et le Khajiit passe de 12 à 7.
        </p>
        <p>
          Chloé joue la dernière. « Je lui envoie du feu dans la figure, à celui-là. » C’est un sort mineur, qui coûte 1 point,
          et sa Magie descend de 18 à 17. Elle fait 13, plus 4 en Destruction, soit 17 contre une Garde de 11, et inflige 4
          dégâts. Il reste 4 points de Santé au Roux sur les 8 qu’il avait. « Il est à la moitié, et il n’est pas payé pour
          ça, dit le MJ. Il regarde sa manche qui brûle, puis la rivière. »
        </p>

        <BookHeading>Deuxième tour</BookHeading>
        <p>
          La cheffe est maintenant au contact, alors Bastien lâche son arc et sort sa dague, ce qui ne lui coûte pas d’action.
          Il fait 12, plus 2 en Combat au contact, soit 14 contre 12. « Touché ! Et je fais… deux. Deux dégâts. » La cheffe
          tient encore debout avec 1 point de Santé, et toute la table proteste.
        </p>
        <p>
          Nadia lance son dé et se lève de sa chaise, parce que c’est un 20 naturel. Elle n’a pas besoin de lancer les dégâts,
          ce sont les dégâts maximum, donc 8. Le Grand en avait exactement 8. « Tu décides ce qui lui arrive, rappelle le MJ. »
          Elle réfléchit une seconde. « Je l’assomme avec le plat de la lame. Il a l’air jeune. »
        </p>
        <p>
          Le Roux voit tomber son camarade et s’enfuit à travers la rivière. La cheffe, au contraire, frappe encore Dro’zhan.
          Bastien prend son dé, le lance, et tout le monde se tait. C’est un 1 naturel. Il subit les dégâts maximum, soit 8,
          moins 1 pour l’armure. Il avait 7 points de Santé et il en perd 7. Dro’zhan s’écroule dans les roseaux avec une
          Blessure.
        </p>
        <p>
          « Je peux le soigner d’ici ? demande Chloé. »
        </p>
        <p>
          « Il faut que tu le touches, et la cheffe est juste à côté de lui, répond le MJ. Tu peux y aller. Mais elle sera
          toujours debout. »
        </p>
        <p>
          Chloé hésite, puis elle choisit la foudre. C’est encore un sort mineur, et sa Magie passe de 17 à 16. Elle fait 11,
          plus 4, soit 15 contre une Garde de 12, puis 3 dégâts. Un seul aurait suffi. La cheffe tombe à son tour.
        </p>

        <BookHeading>Troisième tour</BookHeading>
        <p>
          Il n’y a plus d’ennemis, mais Dro’zhan est toujours à terre. Si personne ne l’aide avant son tour, Bastien devra
          tester Athlétisme DD 10, avec -1 à cause de sa Blessure. Les deux joueurs qui ont réussi leur Perception choisissent
          leur ordre, et Nadia passe donc avant lui. « Je cours. J’ai Survie à 4, ça marche pour faire un bandage ? » Cela
          marche, et la difficulté est de 10.
        </p>
        <p>
          Elle fait 3, plus 4, soit 7. Il lui manque 3 points. Cette fois, comme il ne s’agit ni d’une attaque ni d’une
          défense, c’est une réussite avec un prix. « Dro’zhan rouvre les yeux, il a 1 point de Santé, dit le MJ. Seulement,
          tu avais la tête baissée sur lui pendant tout ce temps, et quand tu te relèves, tu ne vois plus le Roux. Tu ne sais
          pas de quel côté il est parti. Il va sûrement prévenir quelqu’un. »
        </p>

        <BookHeading>Une fois le calme revenu</BookHeading>
        <p>
          Les trois compagnons s’assoient au bord de l’eau et soufflent dix minutes, ce qui rend à chacun 1d6 Santé et 2 Magie.
          Iszara n’a pas été touchée et reste à 14. Bastien fait 4, si bien que Dro’zhan remonte de 1 à 5 points de Santé. Il
          garde en revanche sa Blessure, et donc son -1 à tous les jets. Chloé fait 3 et Oriane passe de 5 à 8, tandis que sa
          Magie remonte de 16 à 18.
        </p>
        <p>
          La Blessure ne partira qu’avec une nuit sûre et un test de Guérison DD 12. « Donc il nous faut un toit, résume Nadia,
          et vite, avant que l’autre revienne avec ses copains. » Le MJ sourit et note quelque chose derrière son écran.
        </p>
      </BookSection>

      <RuleBox label="Conseil" title="Aller plus vite">
        <p>
          Pendant qu’un joueur lance ses dés, demandez au suivant de réfléchir à ce qu’il va faire. Notez aussi la Santé des
          ennemis sur un papier que tout le monde peut voir. Quand le groupe sait que la cheffe tient à peine debout, il prend
          de meilleures décisions, et il s’amuse davantage. Le MJ trouvera les profils et les conseils pour doser une rencontre
          dans <Link href="/regles/adversaires">Bestiaire et adversaires</Link>, une page qui lui est réservée.
        </p>
      </RuleBox>
    </BookPage>
  )
}
