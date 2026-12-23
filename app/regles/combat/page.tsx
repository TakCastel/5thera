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
          Un bandit lève sa hache. Votre personnage peut la parer, l’esquiver ou se la prendre dans l’épaule, et c’est vous qui lancez le dé pour le savoir. Les joueurs lancent pour toucher et aussi pour se protéger. Le MJ raconte ce que font les ennemis et lance seulement leurs dégâts.
        </p>
        <p>
          Chaque ennemi a deux chiffres, que le MJ vous donne. Sa <strong>Garde</strong> est le total à atteindre pour le toucher. Son <strong>Attaque</strong> est le total à atteindre pour éviter ses coups.
        </p>
        <p>
          Un combat avance par tours. À chaque tour, tout le monde agit une fois, joueurs et ennemis, puis on recommence. En général, c’est fini au bout de trois à cinq tours. Vous pouvez aussi vous enfuir, négocier ou vous rendre avant.
        </p>
      </BookSection>

      <BookSection title="Qui commence">
        <p>
          Quand les épées sortent, chaque joueur fait un test de Perception DD 12, ou DD 15 si le groupe tombe dans une embuscade. Le résultat donne l’ordre de jeu, et on le garde jusqu’à la fin du combat.
        </p>
        <ol>
          <li>Les joueurs qui ont réussi jouent en premier, dans l’ordre qu’ils veulent.</li>
          <li>Tous les ennemis jouent ensuite.</li>
          <li>Les joueurs qui ont raté passent en dernier, dans l’ordre qu’ils veulent.</li>
        </ol>
        <p>
          Vous avez +2 en Perception et le dé donne 11. Ça fait 13, et vous agissez avant que les bandits aient bougé.
        </p>
      </BookSection>

      <BookSection title="Votre tour">
        <p>
          À votre tour, vous pouvez vous déplacer et faire une action, dans l’ordre qui vous arrange. L’action peut être une attaque, un sort, un coup de main à un ami, une potion à boire, une porte à forcer ou quelques mots pour calmer tout le monde.
        </p>
        <p>
          Lancer une insulte, lâcher un objet ou dégainer ne coûte rien. Dans le même tour, vous pouvez courir jusqu’au pont, sortir votre épée, traiter le bandit de voleur de poules et le frapper.
        </p>
        <BookHeading>Attaquer</BookHeading>
        <p>
          Lancez 1d20. Ajoutez Combat au contact pour une épée ou vos poings, Archerie pour un arc, Destruction pour un sort. Si le total atteint la Garde de la cible, vous la touchez. Lancez alors les dégâts de votre arme, et le MJ les retire de la Santé de l’ennemi.
        </p>
        <p>
          Un garde a 11 en Garde. Vous avez +4 en Combat au contact et le dé donne 7. Ça fait 11 tout rond, et votre épée touche.
        </p>
        <p>
          Une arme légère fait 1d6 dégâts, une arme à une main, un arc ou une arbalète 1d8, une arme à deux mains 1d10. Si vous réussissez un test de Furtivité avant de frapper, l’ennemi est surpris et vous ajoutez 1d6.
        </p>
        <BookHeading>Se défendre</BookHeading>
        <p>
          Quand un ennemi vous attaque, lancez 1d20 et ajoutez votre Défense. Si le total atteint son Attaque, vous parez. Sinon, il vous touche, le MJ lance les dégâts et vous les retirez de votre Santé. Si vous ne portez pas d’armure lourde, vous pouvez choisir Athlétisme et esquiver.
        </p>
        <p>
          Se défendre ne coûte pas d’action, et vous le faites à chaque attaque. Si un officier vous frappe deux fois dans le même tour, vous lancez deux fois le dé.
        </p>
        <BookHeading>Les coups de chance et de malchance</BookHeading>
        <p>
          Si le dé tombe sur 20 quand vous attaquez, vous infligez les dégâts maximum sans les lancer. Pour une épée à 1d8, ça fait 8. S’il tombe sur 1 quand vous vous défendez, vous prenez les dégâts maximum de l’ennemi.
        </p>
        <BookHeading>Rater un coup de peu</BookHeading>
        <p>
          D’habitude, quand il manque de 1 à 4 points, on réussit avec un prix. Une attaque ou une défense ne marche pas comme ça. S’il vous manque un seul point pour toucher, la lame passe à côté. Pour le reste, la règle habituelle s’applique même en pleine bagarre, par exemple si vous forcez une porte ou relevez un ami.
        </p>
      </BookSection>

      <BookSection title="Armures et bouclier">
        <p>
          L’armure n’aide pas à éviter les coups, elle les rend moins graves. Le bouclier, lui, aide à parer.
        </p>
        <p>
          Une armure légère retire 1 dégât à chaque coup reçu, une armure lourde en retire 2. Le bouclier ajoute +1 à vos tests de Défense et occupe une main. L’armure lourde a aussi des défauts, ils sont dans le tableau de la page <Link href="/regles/creation-personnage">Création de personnage</Link>.
        </p>
        <p>
          Un bandit vous touche et le MJ annonce 5 dégâts. En armure lourde, vous perdez seulement 3 points de Santé. Un coup qui touche fait toujours au moins 1 dégât, même à travers la meilleure armure.
        </p>
      </BookSection>

      <BookSection title="À terre">
        <p>
          À 0 Santé, votre personnage tombe et reçoit une <strong>Blessure</strong>. Chaque Blessure donne -1 à tous ses jets tant qu’elle n’est pas soignée. À la troisième, il meurt.
        </p>
        <p>
          Il ne peut plus agir. Tant que personne ne l’a relevé, il teste Athlétisme DD 10 à chacun de ses tours. S’il réussit, il tient jusqu’au tour suivant. S’il rate, il reçoit une Blessure de plus.
        </p>
        <p>
          N’importe quel compagnon peut dépenser son action pour le relever, avec un test de Guérison ou de Survie DD 10. Il serre un bandage, il lui donne deux claques, et le blessé rouvre les yeux avec 1 point de Santé. Il pourra agir à son prochain tour.
        </p>
        <p>
          Les Blessures restent d’un combat à l’autre. Un personnage qui en a déjà deux meurt sur le coup s’il retombe à 0 Santé. Le MJ doit le rappeler au joueur avant le combat, pour qu’il choisisse ses risques.
        </p>
        <p>
          Les ennemis n’ont pas de Blessures. À 0 Santé, ils ne se battent plus, et le joueur qui a porté le dernier coup décide s’ils sont morts ou assommés.
        </p>
      </BookSection>

      <BookSection title="Récupérer">
        <p>
          Après un combat, vous pouvez vous asseoir dix minutes. Si vous trouvez un endroit sûr, vous pouvez aussi y passer la nuit.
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
                <td>Toute la Santé et toute la Magie. Un test de Guérison DD 12 peut aussi soigner une Blessure</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          Vous ne pouvez jamais dépasser votre maximum de Santé ou de Magie. Et si des loups vous réveillent au milieu de la nuit, elle compte seulement comme dix minutes de repos.
        </p>
      </BookSection>

      <BookSection title="Autre chose que frapper">
        <p>
          Regardez autour de vous. Il y a peut-être un brasero à renverser, une corde à couper ou une grille à fermer au nez de l’ennemi. Le MJ annonce un DD et, si ça marche, il donne un vrai résultat : 1d8 dégâts, par exemple, ou un adversaire qui perd son tour.
        </p>
        <p>
          On peut aussi parler. Testez Discours, avec un DD de 10 + la compétence de l’adversaire. Face à un garde qui a +1, il faut faire 11. La plupart des gens préfèrent rentrer chez eux vivants, et ils écoutent mieux quand la moitié de leurs amis sont par terre.
        </p>
        <p>
          Pour fuir tous ensemble, chacun teste Athlétisme ou Furtivité. Le DD est l’Attaque de l’ennemi le plus fort. Si au moins la moitié des joueurs réussissent, tout le groupe s’échappe. Ceux qui ont raté leur jet alors qu’un ennemi était juste à côté d’eux reçoivent un dernier coup, même si le groupe s’en sort.
        </p>
        <p>
          Quand un PNJ se bat à vos côtés, le MJ le confie à un joueur, qui lance ses dés. Pour trouver ses bonus, retirez 10 à ses deux chiffres. Un vétéran qui a 13 en Attaque et 12 en Garde lance avec +3 pour frapper et +2 pour parer.
        </p>
      </BookSection>

      <BookSection title="Bagarre au bord de la rivière">
        <p>
          Voici un combat entier, comme si vous étiez à table avec eux. Nadia joue Iszara, une guerrière rougegarde. Bastien joue Dro’zhan, un Khajiit qui préfère se battre de loin. Chloé joue Oriane, une mage bretonne sans armure.
        </p>
        <p>
          Le groupe veut traverser une rivière. Au bord de l’eau, deux bandits et leur cheffe, une ancienne soldate, font payer le passage. Les chiffres du premier tableau sont sur les fiches des joueurs. Ceux du second sont dans les notes du MJ.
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
          « Dix septims par tête, annonce le MJ avec une grosse voix. Et cinq de plus pour le chat. » Le septim est la pièce d’or de l’Empire. Dro’zhan, l’homme-chat du groupe, n’aime pas du tout qu’on l’appelle comme ça.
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
          La cheffe n’a pas d’humour et tire son épée. Pour savoir qui commence, chacun teste Perception DD 12. Nadia fait 11, plus 2, soit 13. Bastien fait 8, plus 4, soit 12, tout juste. Chloé fait 7, plus 2, soit 9. « Je cherchais encore ma bourse », soupire-t-elle. Iszara et Dro’zhan joueront avant les bandits, et Oriane après.
        </p>

        <BookHeading>Premier tour</BookHeading>
        <p>
          « Je tire sur la cheffe », dit Bastien. Il fait 10, plus 4 en Archerie, soit 14 contre une Garde de 12. Touché ! Il lance 1d8 pour l’arc et fait 5, puis 1d6 pour la surprise et fait 4. La cheffe perd 9 points de Santé, il lui en reste 3.
        </p>
        <p>
          « Elle regarde la flèche dans son épaule, raconte le MJ, puis elle regarde les roseaux. »
        </p>
        <p>
          Nadia attaque le plus grand des deux bandits. Elle fait 6, plus 4, soit 10 contre une Garde de 11. « Il me manque un point ! J’ai droit à une réussite avec un prix ? » Le MJ secoue la tête. Pas pour une attaque, le coup est raté.
        </p>
        <p>
          Au tour des bandits. « Le Grand te rend ton coup, dit le MJ à Nadia. Il a 11 en Attaque, défends-toi. » Elle fait 12, plus 4 en Défense et 1 pour le bouclier, soit 17. La lame glisse sur le bois.
        </p>
        <p>
          L’autre bandit, le Roux, court vers la mage. Chloé essaie d’esquiver. Elle n’a aucun bonus en Athlétisme et fait 8, alors qu’il fallait 11. Le MJ lance 5 dégâts, et Oriane tombe à 5 points de Santé sur 10. « Cinq d’un coup ? Bon, quelqu’un vient m’aider, là ? »
        </p>
        <p>
          La cheffe entre dans les roseaux et frappe Dro’zhan. Bastien esquive avec Athlétisme. Il fait 9, plus 2, soit 11 contre une Attaque de 13, et il prend le coup. Le MJ lance 6 dégâts, l’armure légère en retire 1, et le Khajiit passe de 12 à 7.
        </p>
        <p>
          Chloé joue la dernière. « J’envoie du feu dans la figure du Roux. » Ce sort coûte 1 point, et sa Magie descend de 18 à 17. Elle fait 13, plus 4 en Destruction, soit 17 contre une Garde de 11, et inflige 4 dégâts.
        </p>
        <p>
          Il reste 4 points de Santé au Roux sur 8. « Il regarde sa manche qui brûle, dit le MJ. Puis il regarde la rivière. »
        </p>

        <BookHeading>Deuxième tour</BookHeading>
        <p>
          Bastien a la cheffe sous le nez. Lâcher son arc et sortir sa dague ne coûte rien, et il peut donc frapper tout de suite. Il fait 12, plus 2 en Combat au contact, soit 14 contre 12. « Touché ! Et je fais… deux. Deux dégâts. » La cheffe tient debout avec 1 point de Santé, et toute la table proteste.
        </p>
        <p>
          Nadia lance son dé et se lève de sa chaise. Un 20 ! Son épée fait les dégâts maximum, 8, et le Grand avait exactement 8 points de Santé. « Tu décides ce qui lui arrive », rappelle le MJ. Elle réfléchit. « Je l’assomme avec le plat de la lame. Il a l’air jeune. »
        </p>
        <p>
          Le Roux voit tomber son camarade et s’enfuit à travers la rivière. La cheffe, elle, frappe encore Dro’zhan. Bastien lance le dé et tout le monde se tait. C’est un 1.
        </p>
        <p>
          Avec un 1, Dro’zhan prend les dégâts maximum. Ça fait 8, moins 1 pour l’armure, et il lui restait justement 7 points de Santé. Il s’écroule dans les roseaux avec une Blessure.
        </p>
        <p>
          « Je peux le soigner d’ici ? » demande Chloé.
        </p>
        <p>
          « Il faut que tu le touches, et la cheffe est juste à côté, répond le MJ. Tu peux y aller. Mais elle sera toujours debout. »
        </p>
        <p>
          Chloé hésite, puis envoie un éclair sur la cheffe. Sa Magie passe de 17 à 16. Elle fait 11, plus 4, soit 15 contre une Garde de 12, puis 3 dégâts. La cheffe n’avait plus qu’un point de Santé, et elle tombe.
        </p>

        <BookHeading>Troisième tour</BookHeading>
        <p>
          Il n’y a plus d’ennemis, mais Dro’zhan est toujours par terre. À son tour, il devra tester Athlétisme DD 10, avec -1 à cause de sa Blessure.
        </p>
        <p>
          Nadia et Bastien ont commencé tous les deux avant les bandits, ils choisissent donc leur ordre. Nadia passe devant. « Je cours. J’ai 4 en Survie, ça marche pour un bandage ? » Ça marche, DD 10.
        </p>
        <p>
          Elle fait 3, plus 4, soit 7. Il lui manque 3 points. Comme ce n’est ni une attaque ni une défense, elle réussit avec un prix.
        </p>
        <p>
          « Dro’zhan rouvre les yeux, il a 1 point de Santé, dit le MJ. Mais tu avais la tête baissée sur lui. Quand tu te relèves, tu ne vois plus le Roux, et tu ne sais pas de quel côté il est parti. Il va sûrement prévenir quelqu’un. »
        </p>

        <BookHeading>Une fois le calme revenu</BookHeading>
        <p>
          Les trois compagnons s’assoient au bord de l’eau et soufflent dix minutes. Chacun récupère 1d6 points de Santé et 2 de Magie, sans dépasser son maximum.
        </p>
        <p>
          Iszara n’a pas pris un seul coup et reste à 14. Bastien fait 4, et Dro’zhan remonte de 1 à 5. Chloé fait 3, Oriane passe de 5 à 8 et sa Magie remonte de 16 à 18.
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
