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
          Un bandit lève sa hache. Votre personnage peut la parer, l’esquiver ou se la prendre dans l’épaule, et vous allez le savoir en lançant un dé. Dans ce jeu, les joueurs lancent les dés pour toucher et aussi pour se protéger. Le MJ raconte ce que font les ennemis et ne lance que leurs dégâts.
        </p>
        <p>
          Chaque ennemi a deux chiffres à retenir. Sa <strong>Garde</strong> est le total à atteindre pour le toucher. Son <strong>Attaque</strong> est le total à atteindre pour éviter ses coups.
        </p>
        <p>
          Un combat dure en général de trois à cinq tours. Vous pouvez toujours vous enfuir, négocier ou vous rendre avant la fin.
        </p>
      </BookSection>

      <BookSection title="Qui commence">
        <p>
          Les épées sortent. Chaque joueur teste Perception : il lance le dé à vingt faces, ajoute son niveau en Perception et essaie de faire 12 ou plus. Si le groupe tombe dans une embuscade, il faut 15. On garde ensuite le même ordre jusqu’à la fin du combat.
        </p>
        <ol>
          <li>Les joueurs qui ont réussi jouent en premier, dans l’ordre qu’ils veulent.</li>
          <li>Tous les ennemis jouent ensuite.</li>
          <li>Les joueurs qui ont raté passent en dernier, dans l’ordre qu’ils veulent.</li>
        </ol>
        <p>
          Vous avez +2 en Perception et le dé donne 11. Cela fait 13, et vous frappez avant que les bandits aient bougé.
        </p>
      </BookSection>

      <BookSection title="Votre tour">
        <p>
          À votre tour, vous pouvez vous déplacer et faire une action, dans l’ordre qui vous arrange. Attaquer est une action. Lancer un sort, aider quelqu’un, boire une potion, forcer une porte ou essayer de parlementer aussi.
        </p>
        <p>
          Dire une phrase, lâcher un objet ou dégainer ne coûte rien. Vous pouvez donc courir jusqu’au pont, sortir votre épée, traiter le bandit de voleur de poules et le frapper, tout cela dans le même tour.
        </p>
        <BookHeading>Attaquer</BookHeading>
        <p>
          Lancez un dé à vingt faces (on écrit 1d20). Ajoutez Combat au contact pour une épée ou vos poings, Archerie pour un arc, Destruction pour un sort. Si le total atteint la Garde de la cible, vous la touchez. Lancez alors les dégâts de votre arme et retirez-les de sa Santé.
        </p>
        <p>
          Un garde a 11 en Garde. Vous avez +4 en Combat au contact et le dé donne 7. Avec 11 tout rond, votre épée passe.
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
          Un ennemi vous attaque ? Lancez 1d20 et ajoutez votre Défense. Si le total atteint son Attaque, vous parez. Sinon, vous encaissez ses dégâts. Sans armure lourde, vous pouvez prendre Athlétisme à la place et esquiver.
        </p>
        <p>
          Se défendre ne coûte pas d’action, et vous le faites à chaque attaque. Un officier frappe deux fois par tour. S’il s’en prend à vous, vous lancez deux fois le dé.
        </p>
        <BookHeading>Les 1 et les 20</BookHeading>
        <p>
          Le dé tombe sur 20 quand vous attaquez ? Vous infligez les dégâts maximum sans les lancer, 8 pour une épée. Il tombe sur 1 quand vous vous défendez ? Vous prenez les dégâts maximum de l’ennemi.
        </p>
        <p>
          D’habitude, rater de peu donne une réussite avec un prix : vous y arrivez, avec un ennui en plus. Cette règle ne marche ni pour attaquer ni pour se défendre. S’il vous manque un point pour toucher, la lame passe à côté. Elle marche encore pour le reste, même en pleine bagarre, quand vous forcez une porte ou que vous relevez un ami.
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
                  -2 en Furtivité, et on ne peut plus esquiver avec Athlétisme. Si votre Défense est à 0, aussi -2 en Athlétisme et en magie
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
          Un bandit vous touche et le MJ annonce 5 dégâts. En armure lourde, vous n’en perdez que 3. Un coup qui touche fait quand même toujours au moins 1 dégât, quelle que soit votre protection.
        </p>
        <p>
          Pensez aussi aux voyages quand vous choisissez. Traverser un camp endormi en cotte de plates reste une mauvaise idée.
        </p>
      </BookSection>

      <BookSection title="À terre">
        <p>
          À 0 Santé, votre personnage tombe et reçoit une <strong>Blessure</strong>. Chaque Blessure donne -1 à tous ses jets tant qu’elle n’est pas soignée. À la troisième, il meurt.
        </p>
        <p>
          Tant qu’il est par terre et que personne ne l’aide, il teste Athlétisme DD 10 à chacun de ses tours. S’il rate, il reçoit une Blessure de plus.
        </p>
        <p>
          N’importe quel compagnon peut dépenser son action pour le stabiliser, avec un test de Guérison ou de Survie DD 10. On serre un bandage, on lui donne deux claques, et il rouvre les yeux avec 1 point de Santé. Il pourra agir à son prochain tour.
        </p>
        <p>
          Les Blessures s’ajoutent d’un combat à l’autre. Un personnage qui en a déjà deux meurt sur le coup s’il retombe à 0 Santé. Dites-le au joueur avant le combat, il choisira ses risques.
        </p>
        <p>
          Les ennemis n’ont pas de Blessures. À 0 Santé, ils sont hors de combat. Le joueur qui a porté le dernier coup décide s’ils sont morts, assommés ou simplement incapables de continuer.
        </p>
      </BookSection>

      <BookSection title="Récupérer">
        <p>
          Le combat est fini. Vous pouvez vous asseoir dix minutes, ou dormir si l’endroit est sûr.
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
                  <small>10 minutes au calme, une fois après chaque combat</small>
                </td>
                <td>+1d6 Santé et +2 Magie</td>
              </tr>
              <tr>
                <td>
                  <strong>Nuit sûre</strong>
                  <small>un toit, un feu, quelqu’un qui veille</small>
                </td>
                <td>Toute la Santé et toute la Magie. Un test de Guérison DD 12 réussi soigne aussi une Blessure</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          Vous ne pouvez pas dépasser votre Santé ni votre Magie de départ. Et si des loups vous réveillent au milieu de la nuit, elle compte seulement comme un moment passé à souffler.
        </p>
      </BookSection>

      <BookSection title="Autre chose que frapper">
        <p>
          Regardez autour de vous. Il y a peut-être un brasero à renverser, une corde à couper, une grille à fermer au nez de l’ennemi. Le MJ fixe un DD, le total à atteindre, et donne un vrai résultat, comme 1d8 dégâts ou un adversaire hors jeu pendant un tour. Les joueurs auront envie de recommencer.
        </p>
        <p>
          On peut aussi parler. Testez Discours contre 10 + la compétence de l’adversaire, que le MJ vous indique. Face à un garde qui a +1, il faut faire 11. La plupart des gens préfèrent rentrer chez eux vivants, et ils écoutent mieux quand la moitié de leurs amis sont par terre.
        </p>
        <p>
          Pour fuir tous ensemble, chacun teste Athlétisme ou Furtivité. Le DD est l’Attaque la plus haute parmi les ennemis. Si au moins la moitié des joueurs réussissent, tout le groupe s’échappe. Dans tous les cas, ceux qui ont raté avec un ennemi au contact reçoivent un dernier coup en partant.
        </p>
        <p>
          Un allié se bat avec vous ? Confiez-le à un joueur, qui lancera ses dés. Il attaque avec son Attaque moins 10 et se défend avec sa Garde moins 10. Un vétéran qui a 13 en Attaque et 12 en Garde lance donc avec +3 pour frapper et +2 pour parer.
        </p>
      </BookSection>

      <BookSection title="Un combat joué pas à pas">
        <p>
          Vendredi soir, trois joueurs autour de la table. Nadia joue Iszara, une guerrière rougegarde. Bastien joue Dro’zhan, un Khajiit qui préfère se battre de loin. Chloé joue Oriane, une mage bretonne sans armure.
        </p>
        <p>
          Le groupe veut traverser une rivière. Au bord de l’eau, deux bandits et leur cheffe, une ancienne soldate, font payer le passage.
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
          « Dix septims par tête, annonce le MJ avec une grosse voix. Et cinq de plus pour le chat. » Le septim est la pièce d’or de l’Empire. Les Khajiits sont des hommes-félins, et Dro’zhan n’aime pas du tout qu’on l’appelle le chat.
        </p>
        <p>
          « Je vais lui parler, dit Nadia. Je lui demande si elle fait des reçus. »
        </p>
        <p>
          « Pendant ce temps, je me glisse dans les roseaux, dit Bastien. Ils la regardent, personne ne fait attention à moi, si ? »
        </p>
        <p>
          Le MJ aime bien l’idée et demande Furtivité DD 10. Bastien fait 9, plus 4, soit 13. Dro’zhan est caché, et sa première flèche comptera comme une attaque surprise.
        </p>
        <p>
          La cheffe n’a pas d’humour. Elle tire son épée, et chacun teste Perception DD 12. Nadia fait 11, plus 2, soit 13. Bastien fait 8, plus 4, soit 12, tout juste. Chloé fait 7, plus 2, soit 9. « Je cherche encore ma bourse », soupire-t-elle. Iszara et Dro’zhan joueront avant les bandits, Oriane après.
        </p>

        <BookHeading>Premier tour</BookHeading>
        <p>
          « Je tire sur la cheffe », dit Bastien. Il fait 10, plus 4 en Archerie, soit 14 contre une Garde de 12. Touché. Il lance 5 pour l’arc et 4 pour la surprise. Avec 9 dégâts, la cheffe passe de 12 à 3 points de Santé. « Elle regarde la flèche dans son épaule, raconte le MJ, puis elle regarde les roseaux. »
        </p>
        <p>
          Nadia attaque le plus grand des deux bandits. Elle fait 6, plus 4, soit 10 contre une Garde de 11. « Il me manque un point ! J’ai droit à une réussite avec un prix ? » Le MJ secoue la tête. Pas pour une attaque.
        </p>
        <p>
          Au tour des bandits. « Le Grand te rend ton coup, dit le MJ à Nadia. Il a 11 en Attaque, défends-toi. » Elle fait 12, plus 4 en Défense et 1 pour le bouclier, soit 17. La lame glisse sur le bois.
        </p>
        <p>
          L’autre bandit, le Roux, court vers la mage. Chloé n’a aucun bonus en Athlétisme et fait 8. Il fallait 11. Le MJ lance 5 dégâts, et Oriane tombe à 5 points de Santé sur 10. « Cinq d’un coup ? Bon, quelqu’un vient m’aider, là ? »
        </p>
        <p>
          La cheffe entre dans les roseaux et frappe Dro’zhan. Bastien esquive avec Athlétisme. Il fait 9, plus 2, soit 11 contre une Attaque de 13. Raté. Le MJ lance 6 dégâts, l’armure légère en retire 1, et le Khajiit passe de 12 à 7.
        </p>
        <p>
          Chloé joue la dernière. « Je lui envoie du feu dans la figure. » Ce sort mineur coûte 1 point, et sa Magie descend de 18 à 17. Elle fait 13, plus 4 en Destruction, soit 17 contre une Garde de 11, et inflige 4 dégâts.
        </p>
        <p>
          Il reste 4 points de Santé au Roux sur 8. « Il regarde sa manche qui brûle, dit le MJ. Puis il regarde la rivière. »
        </p>

        <BookHeading>Deuxième tour</BookHeading>
        <p>
          Bastien a la cheffe sous le nez. Il lâche son arc et sort sa dague, ce qui ne coûte rien. Il fait 12, plus 2 en Combat au contact, soit 14 contre 12. « Touché ! Et je fais… deux. Deux dégâts. » La cheffe tient debout avec 1 point de Santé, et toute la table proteste.
        </p>
        <p>
          Nadia lance son dé et se lève de sa chaise. Un 20 ! Les dégâts maximum de son épée font 8, et le Grand avait exactement 8 points de Santé. « Tu décides ce qui lui arrive », rappelle le MJ. Elle réfléchit. « Je l’assomme avec le plat de la lame. Il a l’air jeune. »
        </p>
        <p>
          Le Roux voit tomber son camarade et s’enfuit à travers la rivière. La cheffe, elle, frappe encore Dro’zhan. Bastien lance le dé et tout le monde se tait. C’est un 1.
        </p>
        <p>
          Il prend les dégâts maximum, 8, moins 1 pour l’armure. Il lui restait justement 7 points de Santé. Dro’zhan s’écroule dans les roseaux avec une Blessure.
        </p>
        <p>
          « Je peux le soigner d’ici ? » demande Chloé.
        </p>
        <p>
          « Il faut que tu le touches, et la cheffe est juste à côté, répond le MJ. Tu peux y aller. Mais elle sera toujours debout. »
        </p>
        <p>
          Chloé hésite, puis choisit la foudre. Encore un sort mineur, et sa Magie passe de 17 à 16. Elle fait 11, plus 4, soit 15 contre une Garde de 12, puis 3 dégâts. Un seul aurait suffi. La cheffe tombe.
        </p>

        <BookHeading>Troisième tour</BookHeading>
        <p>
          Il n’y a plus d’ennemis, mais Dro’zhan est toujours par terre. À son tour, il devra tester Athlétisme DD 10, avec -1 à cause de sa Blessure. Nadia et Bastien choisissent leur ordre, et Nadia passe devant. « Je cours. J’ai 4 en Survie, ça marche pour un bandage ? » Ça marche, DD 10.
        </p>
        <p>
          Elle fait 3, plus 4, soit 7. Il lui manque 3 points. Ce jet n’est ni une attaque ni une défense, et elle obtient une réussite avec un prix.
        </p>
        <p>
          « Dro’zhan rouvre les yeux, il a 1 point de Santé, dit le MJ. Mais tu avais la tête baissée sur lui. Quand tu te relèves, tu ne vois plus le Roux, et tu ne sais pas de quel côté il est parti. Il va sûrement prévenir quelqu’un. »
        </p>

        <BookHeading>Une fois le calme revenu</BookHeading>
        <p>
          Les trois compagnons s’assoient au bord de l’eau et soufflent dix minutes. Chacun récupère 1d6 Santé et 2 Magie, sans dépasser son maximum.
        </p>
        <p>
          Iszara n’a pas une égratignure et reste à 14. Bastien fait 4, et Dro’zhan remonte de 1 à 5. Chloé fait 3, Oriane passe de 5 à 8 et sa Magie remonte de 16 à 18.
        </p>
        <p>
          Dro’zhan garde sa Blessure et son -1 à tous les jets. Pour la soigner, il faudra une nuit sûre et un test de Guérison DD 12. « Il nous faut un toit, résume Nadia. Et vite, avant que l’autre revienne avec ses copains. » Le MJ sourit et note quelque chose derrière son écran.
        </p>
      </BookSection>

      <RuleBox label="Conseil" title="Aller plus vite">
        <p>
          Pendant qu’un joueur lance ses dés, demandez au suivant ce qu’il compte faire. Notez aussi la Santé des ennemis sur un papier que tout le monde voit. Quand le groupe sait que la cheffe tient à peine debout, il joue mieux et il s’amuse davantage.
        </p>
        <p>
          Le MJ trouvera les profils des ennemis et de quoi doser une rencontre dans <Link href="/regles/adversaires">Bestiaire et adversaires</Link>. Cette page lui est réservée.
        </p>
      </RuleBox>
    </BookPage>
  )
}
