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
          Les joueurs lancent tous les dés pour toucher et pour esquiver. Le MJ annonce ce que font les ennemis et ne lance
          que leurs dégâts. Un combat dure en général de trois à cinq tours, et il n’est jamais obligatoire d’aller au bout.
        </p>
      </BookSection>

      <BookSection title="Qui commence">
        <p>
          Au début du combat, chaque joueur teste Perception contre DD 12, ou DD 15 si le groupe tombe dans une embuscade.
          Ceux qui réussissent agissent avant l’ennemi, les autres après. Cet ordre reste le même jusqu’à la fin :
        </p>
        <ol>
          <li>les joueurs qui ont réussi, dans l’ordre qu’ils veulent ;</li>
          <li>tous les ennemis ;</li>
          <li>les joueurs qui ont raté, dans l’ordre qu’ils veulent.</li>
        </ol>
      </BookSection>

      <BookSection title="Votre tour">
        <p>
          Vous avez un déplacement et une action, dans l’ordre de votre choix. Attaquer, lancer un sort, aider quelqu’un,
          boire une potion, forcer une porte ou parlementer compte comme une action. Dire une phrase, lâcher un objet ou
          dégainer ne coûte rien.
        </p>
        <BookHeading>Attaquer</BookHeading>
        <p>
          Lancez 1d20 + Combat au contact, Archerie ou Destruction contre la <strong>Garde</strong> de la cible. Si vous
          égalez ou dépassez la Garde, lancez les dégâts et retirez-les de sa Santé.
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
          Quand un ennemi vous attaque, lancez 1d20 + Défense contre son <strong>Attaque</strong>. Si vous ne portez pas
          d’armure lourde, vous pouvez utiliser Athlétisme à la place. Si vous ratez, vous encaissez ses dégâts. Se défendre
          ne coûte pas d’action, et un ennemi qui attaque deux fois vous oblige à vous défendre deux fois.
        </p>
        <BookHeading>1 et 20</BookHeading>
        <p>
          Un 20 naturel en attaque inflige les dégâts maximum. Un 1 naturel en défense les fait subir. Dans un combat, une
          attaque ou une défense ratée de peu reste ratée : la réussite avec un prix ne s’y applique pas. Elle vaut pour les autres actions, comme stabiliser un compagnon ou forcer une porte.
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
        <p>Un coup qui touche inflige toujours au moins 1 dégât.</p>
      </BookSection>

      <BookSection title="À terre">
        <p>
          À 0 Santé, vous tombez et vous recevez une <strong>Blessure</strong>. Chaque Blessure donne -1 à tous vos jets,
          jusqu’à ce qu’elle soit soignée.
        </p>
        <ul>
          <li>
            À chacun de vos tours passés à terre sans aide, testez Athlétisme DD 10. En cas d’échec, vous recevez une
            Blessure de plus.
          </li>
          <li>
            Un compagnon peut vous <strong>stabiliser</strong> avec une action : Guérison ou Survie DD 10. Vous revenez à 1
            Santé et vous pouvez agir à votre prochain tour.
          </li>
          <li>
            La <strong>troisième Blessure tue</strong>.
          </li>
        </ul>
        <p>
          Les Blessures s’ajoutent d’un combat à l’autre. Un personnage qui en a déjà deux et qui tombe à 0 Santé meurt sur le
          coup : dites-le à la table avant que cela arrive.
        </p>
        <p>
          Les adversaires n’ont pas de Blessures. À 0 Santé, ils sont hors de combat, et le joueur qui a porté le coup décide
          s’ils sont morts, assommés ou hors d’état de nuire.
        </p>
      </BookSection>

      <BookSection title="Récupérer">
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
                <td>Toute la Santé et toute la Magie. Avec Guérison DD 12, une Blessure disparaît</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          On ne dépasse jamais sa Santé ni sa Magie de départ. Une nuit interrompue compte comme un moment passé à souffler.
        </p>
      </BookSection>

      <BookSection title="Autre chose que frapper">
        <ul>
          <li>
            <strong>Fuir :</strong> si tout le groupe veut partir, c’est un test de groupe d’Athlétisme ou de Furtivité, au DD
            de l’Attaque ennemie la plus haute. Les ennemis au contact frappent une dernière fois ceux qui ont raté.
          </li>
          <li>
            <strong>Se servir du décor :</strong> renverser un brasero, couper une corde, fermer une grille. Fixez un DD et
            donnez un vrai résultat, par exemple 1d8 dégâts ou un ennemi hors jeu pendant un tour.
          </li>
          <li>
            <strong>Parler :</strong> Discours contre 10 + la compétence de l’adversaire. Beaucoup de gens préfèrent rentrer
            chez eux, surtout quand la moitié des leurs sont à terre.
          </li>
          <li>
            <strong>Compter sur un allié :</strong> un joueur lance les dés pour lui. Son bonus d’attaque est son Attaque
            moins 10, son bonus de défense sa Garde moins 10.
          </li>
        </ul>
      </BookSection>

      <BookSection title="Un combat joué pas à pas">
        <p>
          Trois personnages arrivent à un gué. Deux bandits et leur cheffe, une ancienne soldate, y prélèvent un péage à leur
          façon.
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
          Pendant qu’Iszara discute le prix, Dro’zhan se glisse dans les roseaux. Furtivité DD 10 : il fait 9 + 4 = 13, c’est
          réussi, sa première flèche sera une attaque surprise. La discussion tourne court. Chacun teste Perception DD 12 :
        </p>
        <ul>
          <li>Iszara (+2) fait 11 + 2 = 13 : elle agit avant l’ennemi.</li>
          <li>Dro’zhan (+4) fait 8 + 4 = 12 : lui aussi, de justesse.</li>
          <li>Oriane (+2) fait 7 + 2 = 9 : elle agira après.</li>
        </ul>

        <BookHeading>Premier tour</BookHeading>
        <ul>
          <li>
            <strong>Dro’zhan</strong> tire sur la cheffe : 10 + 4 = 14 contre Garde 12, touché. Il fait 5 sur 1d8 et 4 sur le
            1d6 de surprise, soit 9 dégâts. Elle passe de 12 à 3.
          </li>
          <li>
            <strong>Iszara</strong> frappe le Grand : 6 + 4 = 10 contre Garde 11. Raté, même d’un point.
          </li>
          <li>
            <strong>Le Grand</strong> riposte. Iszara se défend : 12 + 4 + 1 = 17 contre Attaque 11. Le coup glisse sur le
            bouclier.
          </li>
          <li>
            <strong>Le Roux</strong> court sur Oriane. Elle fait 8 + 0 = 8 contre Attaque 11 : elle encaisse 5 et passe de 10 à
            5.
          </li>
          <li>
            <strong>La cheffe</strong> entre dans les roseaux et frappe Dro’zhan. Il esquive avec Athlétisme : 9 + 2 = 11 contre
            Attaque 13, raté. 6 dégâts moins 1 pour l’armure légère : il passe de 12 à 7.
          </li>
          <li>
            <strong>Oriane</strong> lance un trait de feu sur le Roux, un sort mineur : sa Magie passe de 18 à 17. Destruction :
            13 + 4 = 17 contre Garde 11, touché, 4 dégâts. Il lui reste 4 Santé sur 8. À la moitié de sa Santé, un bandit
            décroche.
          </li>
        </ul>

        <BookHeading>Deuxième tour</BookHeading>
        <ul>
          <li>
            <strong>Dro’zhan</strong> lâche son arc et tire sa dague : 12 + 2 = 14 contre Garde 12, touché. Il ne fait que 2 :
            la cheffe passe de 3 à 1.
          </li>
          <li>
            <strong>Iszara</strong> obtient un 20 naturel contre le Grand : dégâts maximum, 8. Il tombe.
          </li>
          <li>
            <strong>Le Roux</strong> s’enfuit dans l’eau.
          </li>
          <li>
            <strong>La cheffe</strong> frappe Dro’zhan, qui fait un 1 naturel en défense : dégâts maximum, 8 moins 1 pour
            l’armure, soit 7. Il passe de 7 à 0. Il est à terre avec une Blessure.
          </li>
          <li>
            <strong>Oriane</strong> hésite entre le soigner et finir la cheffe. Elle choisit la foudre, un autre sort mineur :
            Magie de 17 à 16. 11 + 4 = 15 contre Garde 12, touché, 3 dégâts. La cheffe tombe.
          </li>
        </ul>

        <BookHeading>Troisième tour</BookHeading>
        <p>
          Dro’zhan est encore à terre et devrait tester Athlétisme DD 10, avec -1 à cause de sa Blessure. Iszara joue avant
          lui et court le stabiliser avec Survie (+4) : 3 + 4 = 7 contre DD 10. Elle rate de 3 points, c’est donc une
          réussite avec un prix. Dro’zhan revient à 1 Santé, et le MJ annonce le prix : penchée sur lui, elle n’a pas vu par
          où le Roux est parti. Il préviendra quelqu’un.
        </p>

        <BookHeading>Après</BookHeading>
        <p>Les trois soufflent dix minutes, ce qui rend 1d6 Santé et 2 Magie à chacun :</p>
        <ul>
          <li>Iszara est intacte, à 14 Santé.</li>
          <li>Dro’zhan fait 4 et passe de 1 à 5 Santé. Il garde sa Blessure, donc -1 à tous ses jets.</li>
          <li>Oriane fait 3, passe de 5 à 8 Santé, et sa Magie remonte de 16 à 18.</li>
        </ul>
        <p>
          La Blessure ne partira qu’après une nuit sûre et un test de Guérison DD 12. Avec un fuyard dans la nature, il faut
          d’abord trouver où dormir.
        </p>
      </BookSection>

      <RuleBox label="Conseil" title="Aller plus vite">
        <p>
          Demandez au joueur suivant de réfléchir pendant que le précédent lance ses dés. Gardez les points de Santé des
          ennemis sur un papier visible : un groupe qui sait que la cheffe est à bout prend de meilleures décisions. Le MJ trouvera les profils et le dosage des rencontres dans{' '}
          <Link href="/regles/adversaires">Bestiaire et adversaires</Link>, une page qui lui est réservée.
        </p>
      </RuleBox>
    </BookPage>
  )
}
