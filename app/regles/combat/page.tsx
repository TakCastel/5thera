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
          Ce chapitre explique comment se déroule un combat, comment votre personnage encaisse les coups et comment il se remet de ses blessures. Il s’appuie sur la règle du jet : vous lancez 1d20, un dé à vingt faces, vous ajoutez le bonus de la compétence utilisée, et vous comparez le total au degré de difficulté, ou DD. Cette règle est détaillée dans <Link href="/regles">Les règles</Link>.
        </p>
        <p>
          En combat, seuls les joueurs lancent le d20, pour attaquer comme pour se défendre. Le maître du jeu (MJ) dirige les adversaires, mais ne lance que les dés de leurs dégâts. Chaque adversaire est donc décrit par deux valeurs que le MJ annonce au moment du jet. Sa <strong>Garde</strong> est le DD à atteindre pour le toucher. Son <strong>Attaque</strong> est le DD à atteindre pour éviter ses coups. Un bandit ordinaire a 11 dans les deux.
        </p>
        <p>
          Les <strong>dégâts</strong> d’un coup se retirent des points de <strong>Santé</strong>, qui mesurent ce qu’un combattant peut encaisser avant de s’effondrer.
        </p>
        <p>
          Un exemple complet, <a href="#combat-du-gue">Le combat du gué</a>, figure à la fin du chapitre.
        </p>
      </BookSection>

      <BookSection title="Le déroulement d’un combat">
        <p>
          Un combat se divise en tours. Pendant un <strong>tour</strong>, chaque combattant agit une fois, puis un nouveau tour commence. La plupart des combats durent de trois à cinq tours. Ils s’achèvent lorsqu’un camp est vaincu, prend la fuite, négocie ou se rend.
        </p>
        <BookHeading>L’initiative</BookHeading>
        <p>
          Au début du combat, chaque joueur effectue un jet de Perception DD 12, appelé <strong>jet d’initiative</strong>. Le DD passe à 15 si le groupe est tombé dans une embuscade. Le résultat fixe l’ordre dans lequel les combattants agissent, et cet ordre reste le même jusqu’à la fin du combat.
        </p>
        <ol>
          <li>Les personnages dont le jet est réussi, dans l’ordre choisi par leurs joueurs.</li>
          <li>Tous les adversaires.</li>
          <li>Les personnages dont le jet est raté, dans l’ordre choisi par leurs joueurs.</li>
        </ol>
        <BookHeading>Les jets stricts</BookHeading>
        <p>
          D’ordinaire, un jet auquel il manque de 1 à 4 points est une réussite avec complication : l’action aboutit, mais entraîne un désagrément mineur. Un <strong>jet strict</strong> n’admet pas cette marge, et un seul point manquant suffit pour échouer.
        </p>
        <p>
          Les jets stricts sont l’attaque, la parade, l’esquive, le jet d’initiative, le jet d’un personnage à terre et le jet de Sang-froid, qui permet de résister à la peur. Toutes les autres actions tentées pendant un combat suivent la règle ordinaire.
        </p>
        <RuleBox label="Exemple" title="Une trappe récalcitrante">
          <p>
            En plein combat, Iszara force une trappe et obtient un total inférieur de 2 points au DD. Ce jet n’est pas strict. La trappe s’ouvre, mais sa poignée se brise, et il devient impossible de la refermer derrière le groupe.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Agir à son tour">
        <p>
          À votre tour, votre personnage dispose d’un <strong>déplacement</strong> et d’une <strong>action</strong>, dans l’ordre de votre choix. Attaquer, lancer un sort, boire une potion, relever un compagnon ou forcer une porte sont des actions. Dégainer une arme, lâcher un objet ou crier quelques mots ne coûte rien.
        </p>
        <BookHeading>Les distances</BookHeading>
        <p>
          Les distances ne se mesurent pas en mètres. Le MJ indique laquelle des trois catégories suivantes sépare votre personnage de sa cible.
        </p>
        <ul>
          <li><strong>Au contact.</strong> La cible est à portée de bras. Cette distance est nécessaire pour frapper avec une arme de corps à corps, relever un compagnon ou lui faire boire une potion.</li>
          <li><strong>Proche.</strong> La cible se trouve, par exemple, à l’autre bout d’une pièce. Votre déplacement suffit pour arriver au contact, et il vous reste votre action.</li>
          <li><strong>Éloigné.</strong> La cible se trouve, par exemple, au bout d’un champ. La rejoindre occupe tout votre tour, et votre personnage ne peut la frapper qu’au tour suivant.</li>
        </ul>
        <p>
          Un arc ou un sort d’attaque atteint toute cible visible, même au contact. Un personnage peut s’éloigner d’un adversaire sans s’exposer à un coup supplémentaire, mais celui-ci se déplace selon les mêmes règles et peut le suivre.
        </p>
      </BookSection>

      <BookSection title="Attaquer">
        <p>
          Pour attaquer, effectuez un jet dont le DD est la Garde de la cible. La compétence dépend du moyen employé : Combat au contact pour une arme de corps à corps ou les poings, Archerie pour une arme à distance, Destruction pour un sort offensif. Si le jet est réussi, lancez les dégâts de l’arme. Le MJ les retire de la Santé de la cible.
        </p>
        <ul>
          <li>Arme légère, poings ou arme improvisée : 1d6.</li>
          <li>Arme à une main, arc ou arbalète : 1d8.</li>
          <li>Arme à deux mains : 1d10.</li>
        </ul>
        <p>
          Un adversaire réduit à 0 point de Santé est hors de combat. Le joueur qui a porté le dernier coup décide s’il est mort ou assommé.
        </p>
        <RuleBox label="Exemple" title="Un coup d’épée">
          <p>
            Iszara attaque un bandit qui a 11 en Garde et 8 points de Santé. Le dé donne 7. Avec son bonus de +4 en Combat au contact, elle atteint 11 et touche. Son épée inflige 1d8 dégâts, et le dé donne 5. Il reste 3 points de Santé au bandit.
          </p>
        </RuleBox>
        <BookHeading>L’attaque par surprise</BookHeading>
        <p>
          Une attaque portée contre un adversaire qui n’a pas vu venir votre personnage inflige 1d6 dégâts supplémentaires. Il faut d’abord réussir un jet de Furtivité dont le MJ fixe le DD. En plein combat, se cacher est une action : votre personnage se dissimule pendant un tour et ne peut attaquer par surprise qu’au suivant.
        </p>
        <BookHeading>Le 20 naturel</BookHeading>
        <p>
          Lorsque le dé affiche 20 sur un jet d’attaque, le coup touche toujours et inflige le maximum de ses dégâts, soit 8 pour une arme à 1d8. Le dé supplémentaire d’une attaque par surprise donne lui aussi son maximum, soit 6.
        </p>
      </BookSection>

      <BookSection title="Se défendre">
        <p>
          Lorsqu’un adversaire attaque votre personnage, effectuez un jet dont le DD est l’Attaque de cet adversaire. Vous pouvez <strong>parer</strong>, avec la compétence Défense, ou <strong>esquiver</strong>, avec la compétence Athlétisme. Si le jet est réussi, le coup est évité. S’il est raté, le MJ lance les dégâts, que vous retirez de votre Santé.
        </p>
        <p>
          La parade et l’esquive sont efficaces contre les armes de corps à corps, les projectiles et les sorts. Elles ne coûtent pas d’action. Vous effectuez un nouveau jet pour chaque coup, même lorsque le même adversaire frappe deux fois. Un personnage en armure lourde ne peut pas esquiver.
        </p>
        <BookHeading>Le 1 naturel</BookHeading>
        <p>
          Lorsque le dé affiche 1 sur une parade ou une esquive, le coup touche toujours et inflige le maximum de ses dégâts.
        </p>
        <BookHeading>Les armures et le bouclier</BookHeading>
        <p>
          Une armure légère retire 1 dégât à chaque coup reçu, et une armure lourde en retire 2. Un coup qui touche inflige cependant toujours au moins 1 dégât. Un bouclier donne un bonus de +1 aux jets de Défense et occupe une main.
        </p>
        <p>
          L’armure lourde s’accompagne de plusieurs contraintes, notamment en Furtivité. Elles figurent dans le tableau d’équipement de la <Link href="/regles/creation-personnage">Création de personnage</Link>.
        </p>
        <RuleBox label="Exemple" title="Une parade manquée">
          <p>
            Un bandit, dont l’Attaque est de 11, frappe un guerrier en armure lourde. Le dé donne 5. Avec un bonus de +4 en Défense, le guerrier n’atteint que 9 et ne pare pas le coup. Le MJ lance 1d6 et obtient 5. L’armure lourde retire 2 dégâts, et le guerrier perd 3 points de Santé.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Soutenir ses compagnons">
        <BookHeading>Aider un compagnon</BookHeading>
        <p>
          Votre personnage peut consacrer son action à aider un compagnon. Décrivez la manière dont il s’y prend, par exemple en aveuglant l’adversaire avec une poignée de farine. Le compagnon reçoit un bonus de +2 à son prochain jet.
        </p>
        <BookHeading>Tenir un passage</BookHeading>
        <p>
          Un personnage posté dans une porte ou un passage étroit peut en interdire l’accès en réussissant un jet de Défense DD 12. Jusqu’à son prochain tour, aucun adversaire ne franchit le passage. Ils doivent s’en prendre à lui ou attaquer à distance.
        </p>
        <BookHeading>Combattre avec un allié</BookHeading>
        <p>
          Un personnage dirigé par le MJ, tel qu’un soldat secouru par le groupe, peut combattre aux côtés des personnages. Le MJ le confie à un joueur, qui peut changer à chaque combat. L’allié agit juste après le personnage de ce joueur, qui lance les dés pour lui.
        </p>
        <p>
          L’allié est décrit par une Garde et une Attaque, comme un adversaire. Retirez 10 à chacune de ces valeurs pour obtenir ses bonus. Un vétéran, qui a 13 en Attaque et 12 en Garde, ajoute donc +3 à ses jets d’attaque et +2 à ses jets de défense.
        </p>
      </BookSection>

      <BookSection title="Tomber à 0 point de Santé">
        <p>
          Un personnage réduit à 0 point de Santé est <strong>à terre</strong> et reçoit une <strong>Blessure</strong>, que vous notez sur sa fiche. Chaque Blessure impose un malus de -1 à tous ses jets jusqu’à ce qu’elle soit soignée. La troisième Blessure est mortelle.
        </p>
        <p>
          Un personnage à terre ne peut ni se déplacer ni agir. À chacun de ses tours, il effectue un jet d’Athlétisme DD 10 et reçoit une nouvelle Blessure en cas d’échec. Les adversaires cessent de l’attaquer et se tournent vers les combattants encore debout.
        </p>
        <BookHeading>Relever un personnage à terre</BookHeading>
        <p>
          Un compagnon au contact peut consacrer son action à relever un personnage à terre, en réussissant un jet de Guérison ou de Survie DD 10. Ce geste ne coûte pas de points de Magie. Le personnage relevé retrouve 1 point de Santé et agit de nouveau à son prochain tour. En cas d’échec, le compagnon peut réessayer au tour suivant.
        </p>
        <p>
          Un sort de soin ou une potion relève également le personnage, qui récupère alors tous les points de Santé rendus. Dans tous les cas, la Blessure demeure.
        </p>
        <RuleBox label="Exemple" title="Entre la vie et la mort">
          <p>
            Dro’zhan est à terre avec une première Blessure. À son tour, il effectue le jet d’Athlétisme DD 10. Il a un bonus de +2, réduit à +1 par la Blessure, et le dé donne 8. Le total de 9 ne suffit pas, et Dro’zhan reçoit une deuxième Blessure. Iszara le rejoint ensuite et réussit son jet de Survie. Dro’zhan se relève avec 1 point de Santé et un malus de -2 à tous ses jets.
          </p>
        </RuleBox>
        <BookHeading>La mort</BookHeading>
        <p>
          Les Blessures persistent après le combat. Un personnage qui en porte déjà deux meurt donc dès qu’il retombe à 0 point de Santé. Le MJ en avertit son joueur avant le combat suivant.
        </p>
        <BookHeading>La défaite</BookHeading>
        <p>
          Lorsque tous les personnages sont à terre, le combat est perdu et ils n’effectuent plus de jets d’Athlétisme. L’histoire se poursuit selon les indications du scénario. En l’absence d’indication, les personnages reprennent connaissance plus tard, dépouillés ou prisonniers, avec 1 point de Santé chacun.
        </p>
      </BookSection>

      <BookSection title="Les autres issues">
        <BookHeading>Utiliser le décor</BookHeading>
        <p>
          Les personnages peuvent tirer parti des lieux, par exemple en renversant un brasero, en coupant une corde ou en refermant une grille devant leurs poursuivants. Le joueur décrit son intention, puis le MJ choisit la compétence et le DD.
        </p>
        <p>
          Si vous êtes MJ, accordez à une telle action un effet comparable à celui d’une attaque réussie, comme 1d8 dégâts ou un tour perdu pour l’adversaire.
        </p>
        <RuleBox label="Exemple" title="Le sac de farine">
          <p>
            Un lourd sac de farine est suspendu au-dessus d’un bandit. Iszara veut détacher la corde qui le retient, et le MJ demande un jet d’Athlétisme DD 12. Elle obtient 15. Le sac s’abat sur le bandit et lui inflige 1d8 dégâts.
          </p>
        </RuleBox>
        <BookHeading>Négocier</BookHeading>
        <p>
          Un jet de Discours permet de convaincre un adversaire de cesser le combat. Le DD est égal à 10 plus le bonus de la compétence avec laquelle il résiste, soit 11 pour un bandit dont le bonus est de +1. Un adversaire est plus disposé à écouter lorsque la moitié de ses compagnons sont hors de combat.
        </p>
        <BookHeading>Prendre la fuite</BookHeading>
        <p>
          La fuite se décide collectivement au début d’un tour et occupe la totalité de ce tour. Chaque personnage debout effectue un jet d’Athlétisme, pour courir, ou de Furtivité, pour disparaître. Le DD est l’Attaque de l’adversaire le plus fort. Un personnage à terre n’effectue pas de jet, mais un compagnon doit le porter.
        </p>
        <p>
          Si au moins la moitié des jets sont réussis, tout le groupe s’échappe. Les réussites avec complication comptent parmi les réussites. Tout personnage dont le total est inférieur au DD et qui avait un adversaire au contact doit toutefois parer ou esquiver un dernier coup en partant.
        </p>
        <p>
          Si plus de la moitié des jets sont des échecs, personne ne s’échappe. Les adversaires jouent leur tour normalement, sans porter de coup supplémentaire, et le groupe peut réessayer au tour suivant.
        </p>
        <RuleBox label="Exemple" title="Une fuite réussie">
          <p>
            Le groupe fuit des bandits dont l’Attaque est de 11. Iszara obtient 14, Dro’zhan 9 et Oriane 4. Il manque 2 points à Dro’zhan, dont le jet est une réussite avec complication. Deux jets sur trois sont donc réussis, et le groupe s’échappe. Un bandit se trouvait au contact de Dro’zhan, qui doit éviter un dernier coup avant de rejoindre ses compagnes.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Le repos">
        <p>
          Les personnages récupèrent leurs points de Santé et leurs points de <strong>Magie</strong>, qui servent à lancer des sorts, en se reposant. Il existe deux formes de repos.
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
                  <strong>Court repos</strong>
                  <small>dix minutes au calme, une seule fois après chaque combat</small>
                </td>
                <td>1d6 points de Santé et 2 points de Magie</td>
              </tr>
              <tr>
                <td>
                  <strong>Nuit sûre</strong>
                  <small>une nuit avec un toit, un feu et un guetteur</small>
                </td>
                <td>Tous les points de Santé et de Magie, et une Blessure soignée au plus par blessé</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          Un repos ne permet jamais de dépasser son maximum. Un personnage qui a 12 points de Santé sur 14 et obtient 5 au dé remonte ainsi à 14. Une nuit interrompue, par exemple par une attaque de loups, ne procure que les effets d’un court repos.
        </p>
        <BookHeading>Soigner une Blessure</BookHeading>
        <p>
          Pendant une nuit sûre, le blessé ou l’un de ses compagnons peut soigner une Blessure en réussissant un jet de Guérison DD 12. Ce jet est possible même avec un bonus de 0 et ne coûte pas de points de Magie. Une réussite efface la Blessure.
        </p>
        <p>
          Une réussite avec complication l’efface également, mais épuise par exemple toutes les réserves de bandages. En cas d’échec, il faut attendre la nuit suivante, car chaque blessé n’a droit qu’à un seul jet par nuit.
        </p>
      </BookSection>

      <div id="combat-du-gue" />
      <BookSection title="Le combat du gué">
        <p>
          Cet exemple suit un combat complet, tour après tour. Un pont a été emporté par une crue, et trois bandits rançonnent les voyageurs au seul gué de la rivière. Trois personnages se présentent sur la berge.
        </p>
        <ul>
          <li>Iszara est une guerrière rougegarde, issue d’un peuple du désert réputé pour ses combattants.</li>
          <li>Dro’zhan est un voleur khajiit, un peuple félin, et se bat de préférence à l’arc.</li>
          <li>Oriane est une mage bretonne, issue d’un peuple humain doué pour la magie.</li>
        </ul>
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
          Les bandits sont menés par une ancienne soldate. Pour les distinguer, le MJ appelle les deux autres le Grand et le Roux.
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
        <BookHeading>Avant le combat</BookHeading>
        <p>
          La cheffe exige dix septims, la monnaie de l’Empire, pour chaque voyageur. Pendant qu’Iszara discute le prix, Dro’zhan se glisse dans les roseaux. Le MJ demande un jet de Furtivité DD 10. Le dé donne 9 et Dro’zhan a un bonus de +4, pour un total de 13. Sa première attaque se fera par surprise.
        </p>
        <p>
          La négociation échoue et la cheffe tire son épée. Chaque joueur effectue le jet d’initiative, une Perception DD 12.
        </p>
        <ul>
          <li>Iszara : 11 au dé, +2, total 13. Réussite.</li>
          <li>Dro’zhan : 8 au dé, +4, total 12. Réussite.</li>
          <li>Oriane : 7 au dé, +2, total 9. Le jet est strict, et c’est un échec.</li>
        </ul>
        <p>
          Iszara et Dro’zhan agiront donc avant les bandits, et Oriane après eux.
        </p>
        <BookHeading>Premier tour</BookHeading>
        <p>
          Dro’zhan tire sur la cheffe. Le dé donne 10, et son bonus de +4 en Archerie porte le total à 14, contre une Garde de 12. La flèche inflige 5 dégâts, et la surprise en ajoute 4. La cheffe passe de 12 à 3 points de Santé.
        </p>
        <p>
          Iszara attaque le Grand. Elle obtient 6 au dé, soit un total de 10 contre une Garde de 11. Il ne manque qu’un point, mais une attaque est un jet strict, et le coup manque sa cible.
        </p>
        <p>
          Les bandits agissent ensuite. Le Grand frappe Iszara, qui obtient 12 au dé, ajoute 4 en Défense et 1 pour son bouclier, et pare avec un total de 17 contre une Attaque de 11. Le Roux contourne la guerrière et attaque Oriane. Elle n’a aucun bonus en Athlétisme, et son 8 ne suffit pas pour esquiver. Elle subit 5 dégâts et tombe à 5 points de Santé.
        </p>
        <p>
          La cheffe rejoint Dro’zhan dans les roseaux. Il obtient 9 au dé, soit 11 avec son bonus d’Athlétisme, contre une Attaque de 13. Son armure légère réduit les 6 dégâts à 5, et il passe de 12 à 7 points de Santé.
        </p>
        <p>
          Oriane agit en dernier et lance un trait de feu sur le Roux. Ce sort mineur coûte 1 point de Magie, et sa réserve passe de 18 à 17. Le dé donne 13, pour un total de 17 contre une Garde de 11. Le Roux subit 4 dégâts et perd la moitié de sa Santé.
        </p>
        <BookHeading>Deuxième tour</BookHeading>
        <p>
          La cheffe est au contact de Dro’zhan, ce qui ne l’empêche pas d’utiliser son arc. Il obtient 12 au dé, pour un total de 16, et touche. La flèche n’inflige que 2 dégâts, et il reste 1 point de Santé à la cheffe.
        </p>
        <p>
          Iszara attaque de nouveau le Grand et obtient un 20 naturel. Son épée inflige le maximum, soit 8 dégâts, et le Grand tombe à 0 point de Santé. Le dernier coup lui revient, et sa joueuse décide que le bandit est assommé.
        </p>
        <p>
          Le Roux, qui a perdu la moitié de sa Santé, s’enfuit par la rivière. La cheffe frappe Dro’zhan, qui obtient un 1 naturel en tentant d’esquiver. Le coup inflige le maximum, soit 8 dégâts, réduits à 7 par l’armure. Dro’zhan tombe à 0 point de Santé et reçoit une Blessure.
        </p>
        <p>
          Oriane doit choisir. Le sort Mains guérisseuses exige de toucher le blessé, qui est trop loin. Guérison profonde le relèverait à distance pour 3 points de Magie, mais la cheffe se tiendrait toujours devant lui. Elle préfère lancer un trait de foudre, un autre sort mineur, et sa Magie passe à 16. Le dé donne 11, pour un total de 15 contre une Garde de 12. L’éclair inflige 3 dégâts et met la cheffe hors de combat.
        </p>
        <BookHeading>Troisième tour</BookHeading>
        <p>
          Il ne reste plus d’adversaire, mais Dro’zhan est toujours à terre. À son tour, il devra réussir un jet d’Athlétisme DD 10, avec un malus de -1 dû à sa Blessure, ou en recevoir une deuxième.
        </p>
        <p>
          Iszara et lui ont tous deux réussi leur jet d’initiative et agissent dans l’ordre de leur choix. La guerrière passe donc la première. Elle rejoint Dro’zhan et tente de le relever avec un jet de Survie DD 10. Le dé donne 3, pour un total de 7. Ce jet n’est pas strict. Comme il ne manque que 3 points, c’est une réussite avec complication.
        </p>
        <p>
          Dro’zhan se relève avec 1 point de Santé. En guise de complication, le MJ décide qu’Iszara, penchée sur le blessé, a perdu de vue le Roux. Celui-ci pourra prévenir des complices.
        </p>
        <BookHeading>Après le combat</BookHeading>
        <p>
          Les trois personnages prennent un court repos sur la berge. Chacun récupère 1d6 points de Santé et 2 points de Magie, sans dépasser son maximum.
        </p>
        <ul>
          <li>Iszara n’a pas été touchée et reste à 14 points de Santé.</li>
          <li>Dro’zhan récupère 4 points de Santé et remonte à 5.</li>
          <li>Oriane récupère 3 points de Santé et remonte à 8. Sa Magie revient à 18.</li>
        </ul>
        <p>
          Dro’zhan conserve sa Blessure et son malus de -1. Oriane, qui a un bonus de +4 en Guérison, pourra tenter de la soigner si le groupe trouve un abri pour la nuit.
        </p>
      </BookSection>

      <RuleBox label="Conseil" title="Accélérer les combats">
        <p>
          Si vous êtes MJ, demandez au joueur suivant ce qu’il compte faire pendant que le précédent lance ses dés. Notez également la Santé des adversaires à la vue de tous, afin que les joueurs choisissent leurs cibles sans vous interroger.
        </p>
        <p>
          Les caractéristiques des adversaires figurent dans le <Link href="/regles/adversaires">Bestiaire et adversaires</Link>, dont la lecture est réservée au MJ.
        </p>
      </RuleBox>
    </BookPage>
  )
}
