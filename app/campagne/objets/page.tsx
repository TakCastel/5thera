import Link from 'next/link'
import { BookHeading } from '@/components/BookHeading'
import { BookPage } from '@/components/BookPage'
import { BookSection } from '@/components/BookSection'
import { Hero } from '@/components/Hero'
import { Pnj } from '@/components/Pnj'
import { RuleBox } from '@/components/RuleBox'
import { scenarioHref } from '@/lib/scenarios'

export const metadata = { title: 'Objets et artefacts' }

export default function Page() {
  return (
    <BookPage>
      <Hero
        art="objets"
        eyebrow="Réservé au maître du jeu"
        title="Objets et artefacts"
        subtitle="Ce que les personnages trouvent en route, ce que cela vaut et à quoi cela sert."
      />

      <BookSection>
        <p>
          Cette page rassemble les objets importants de la campagne, dans l’ordre où les personnages les découvrent. Pour
          chacun, vous trouverez son histoire, son aspect et ce qu’il change en jeu. Sauf mention contraire, ils ont été
          inventés pour la campagne.
        </p>
      </BookSection>

      <BookSection title="Dans les sacs, aux actes I et II">
        <BookHeading>Le dossier scellé</BookHeading>
        <p>
          C’est par lui que tout commence. <Pnj slug="ammar-al-rihad">Ammar al-Rihad</Pnj> l’a volé au Thalmor et l’a apporté à
          l’Empire, qui l’a enfermé dans un casier avec les affaires des prisonniers. Les personnages peuvent le trouver au
          scénario <Link href={scenarioHref('act-i/prison-escape')}>La Nuit sans témoins</Link>. Il se présente comme un étui
          de cuir ciré, assez plat pour se glisser sous une chemise, et fermé par un cachet de cire qui représente trois plumes
          autour d’un œil.
        </p>
        <p>
          Il contient trois feuillets, que les scénarios désignent parfois par une lettre. Le feuillet a est une liste d’achats
          de pièces dwemers, avec des quantités absurdes, pour un chantier de la côte d’Alinor. Le b est un relevé de terrain
          qui situe une ruine nommée l’Airain creux. Le c est un ordre signé de l’archimage Vaelion Sul.
        </p>
        <p>
          Pour ouvrir le cachet proprement, il faut réussir un test de Crochetage DD 12. En cas d’échec il se brise, et toute
          personne qui verra l’étui saura qu’il a été lu. Montré à quelqu’un que cela concerne, il donne +2 en Discours. Si les
          personnages l’ont laissé au fort, <Pnj slug="srifa">S’rifa</Pnj> a tout de même gardé le feuillet b.
        </p>

        <BookHeading>La tablette de l’Airain creux</BookHeading>
        <p>
          Les ingénieurs dwemers qui travaillaient à l’Airain creux ont gravé leurs plans sur une plaque de métal, large comme un plateau, et si lourde qu’on la porte mieux dans le dos qu’à bout de bras. On y voit les coupes d’un navire capable de traverser le Vide,
          couvertes de mesures et de petites annotations. Elle prouve que les Dwemers l’ont conçu, sans dire s’il a jamais volé.
        </p>
        <p>
          Celui qui la porte subit -2 en Athlétisme et en Furtivité. Un frottage au fusain prend une demi-heure et ne demande aucun test. Il faut deux heures et un test de Savoir
          (Dwemers) DD 13 pour la recopier en comprenant l’essentiel. Si le test échoue, la copie contient une erreur dont on
          s’apercevra au chantier.
        </p>

        <BookHeading>Le journal de bord</BookHeading>
        <p>
          On le trouve à côté de la tablette. C’est un carnet de travail dont les feuilles sont en métal, reliées par un anneau,
          et l’on sent que plusieurs personnes l’ont tenu à tour de rôle. Elles y parlent de raffinage, d’équilibre des charges
          et de routes, avec les soucis ordinaires de gens qui préparent un long transport. Elles comparent plusieurs fois la
          magie à une marée, qui monte et qui descend, alors que l’éthérium leur donne toujours la même mesure.
        </p>
        <p>
          Un personnage qui l’étudie pendant une soirée gagne +2 à un test lié au navire ou au Vide, une seule fois par
          scénario.
        </p>

        <BookHeading>Le fragment d’éthérium</BookHeading>
        <p>
          Ce cristal bleu, froid au toucher, a la taille d’un pouce. Il alimentait toute la ruine de l’Airain creux. Il émet en
          permanence une note très basse, qu’on sent dans les dents avant de l’entendre. Les joueurs seront tentés de s’en
          servir comme carburant et il faudra les en dissuader, car il doit servir de clé au Pylône dans l’acte IV.
        </p>
        <p>
          Quand une machine dwemer en état de marche se trouve à proximité, sa note monte, ce qui donne +2 en Perception pour la
          repérer. L’inverse est vrai aussi. Les machines le sentent et s’en prennent d’abord à son porteur. La mage mercenaire{' '}
          <Pnj slug="mercenary-mage-linneve">Linneve</Pnj> l’entend également, à moins de dix pas.
        </p>
      </BookSection>

      <BookSection title="Au chantier, à l’acte III">
        <BookHeading>La seconde source d’éthérium</BookHeading>
        <p>
          Il s’agit d’un lingot brut, grossièrement taillé, que le Domaine cherche à récupérer dans un entrepôt du port d’Anvil
          au scénario <Link href={scenarioHref('act-iii/storm-over-cyrodiil')}>Tempête sur Cyrodiil</Link>. Il deviendra le cœur
          du vaisseau. Si vos joueurs confondent les deux pierres, rappelez-leur que le lingot fait voler le navire et que le
          fragment ouvre le Pylône.
        </p>

        <BookHeading>Les trois pièces manquantes</BookHeading>
        <p>
          Au scénario <Link href={scenarioHref('act-iii/dawn-of-cyrodiil')}>L’Espoir de Cyrodiil</Link>, le vaisseau est presque
          prêt, mais il ne peut pas partir sans trois éléments qu’il faut aller chercher à trois endroits différents.
        </p>
        <div className="table-wrap">
          <table className="stat-table">
            <thead>
              <tr>
                <th>Pièce</th>
                <th>Où la trouver</th>
                <th>À quoi elle sert</th>
                <th>Si elle est abîmée</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <strong>Bride d’éthérium</strong>
                </td>
                <td>À Vilverin, une ruine ayléide</td>
                <td>Elle empêche le cœur de s’emballer</td>
                <td>Le navire tremble et s’entend de loin</td>
              </tr>
              <tr>
                <td>
                  <strong>Schéma céleste</strong>
                </td>
                <td>Dans une bibliothèque oubliée, sous la Cité impériale</td>
                <td>Il donne la route jusqu’à Masser</td>
                <td>Le navire dérive et répond en retard</td>
              </tr>
              <tr>
                <td>
                  <strong>Plaques de verre de garde</strong>
                </td>
                <td>Dans une cache, au bord du Marais noir</td>
                <td>Elles rendent le Vide supportable à l’équipage</td>
                <td>Le froid et les murmures passent</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          Chaque pièce abîmée ou sabotée compte pour une avarie au décollage. Les plaques sont fragiles, et pour les rapporter à
          travers un marais il faut un test de groupe d’Athlétisme, dont le DD est indiqué dans le scénario.
        </p>

        <BookHeading>L’Espoir de Cyrodiil</BookHeading>
        <p>
          C’était à l’origine une carcasse de dirigeable dwemer. Des ouvriers et des mages qui ne s’entendent guère l’ont refaite
          en trois semaines, avec du laiton ancien, des renforts impériaux et du bois si neuf qu’il sent encore la résine. Le
          pont est étroit et la coque vibre quand on accélère. Une dizaine de personnes peuvent embarquer, sans beaucoup de
          bagages.
        </p>
        <p>
          Sa coque a 6 points, moins un par avarie. Le scénario{' '}
          <Link href={scenarioHref('act-iii/course-to-the-stars')}>Cap sur les étoiles</Link> explique comment la défendre
          pendant la traversée et ce qui arrive quand elle cède.
        </p>
      </BookSection>

      <BookSection title="Sur Masser, à l’acte IV">
        <BookHeading>Le Pylône d’Aetherius, ou Clé du Treillis</BookHeading>
        <p>
          Dans une salle ronde, sous la surface de Masser, se dresse une grande colonne de cristal et de métal. Les Mananautes
          l’appelaient la Clé du Treillis, et il s’agit bien de la même machine. Elle agit sur ce qui relie les lunes à Nirn. Par
          la même occasion elle agit sur le Numidium, qui a été conçu autour du Cœur de Lorkhan, alors que les lunes passent
          pour être les restes de ce dieu mort.
        </p>
        <p>
          Au scénario <Link href={scenarioHref('act-iv/the-aetherius-pylon')}>Le Pylône d’Aetherius</Link>, les personnages
          l’éveillent, et le colosse se fige pour un moment. Au scénario{' '}
          <Link href={scenarioHref('act-iv/resolution-activation-or-failure')}>Le Dernier Choix</Link>, ils décident de son
          sort. S’ils détruisent la machine, le colosse tombe, les lunes se dérèglent et la magie recule sur Nirn pour des
          années. S’ils la reconfigurent, le colosse est défait proprement, mais quelqu’un doit rester sur Masser pour la tenir.
          Les joueurs doivent connaître les deux prix avant de choisir.
        </p>

        <BookHeading>L’Oiseau du soleil de Vaelion</BookHeading>
        <p>
          <Pnj slug="archmage-vaelion-sul">Vaelion Sul</Pnj> voyage à bord d’un navire aldmer de l’Ère mérethique, qu’il a tiré
          d’une ruine et remis en état par des rituels. De loin, il est magnifique, avec ses dorures intactes. De près, on voit
          que la charpente est pourrie depuis longtemps et que seule la magie de l’archimage le maintient en l’air.
        </p>
        <p>
          Il amène Vaelion au scénario 14. Par défaut, l’Espoir de Cyrodiil et son équipage le tiennent occupé pendant que les
          personnages travaillent en dessous.
        </p>
        <RuleBox label="Canon" title="Les vrais Oiseaux du soleil">
          <p>
            L’ordre des Oiseaux du soleil et ses navires existent dans les jeux, tout comme les Mananautes impériaux. Que l’un
            de ces navires vole de nouveau pendant la Quatrième Ère est une invention de campagne.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Le colosse et son frère">
        <BookHeading>Le Numidium</BookHeading>
        <p>
          Les Dwemers l’ont conçu pour porter le Cœur de Lorkhan, et ils ont disparu avant de s’en servir. Bien plus tard,
          Tiber Septim l’a réveillé avec une autre source d’énergie, la Mantella, et l’a envoyé soumettre les Hauts-Elfes. On
          l’appelle aussi Marche-Airain ou le Dieu d’airain. Celui de la campagne est fait d’éclats récoltés dans plusieurs
          réalités. Il apparaît, il disparaît, et deux témoins placés côte à côte ne racontent pas la même chose.
        </p>
        <p>
          Il n’a ni Santé ni Garde, car on ne le combat pas. Quand il est proche, demandez un test de Sang-froid DD 13. Vous
          pouvez aussi décrire deux versions de la même scène et laisser les joueurs dire laquelle ils gardent. Rappelez-vous
          qu’il ne se montre pas à la bataille d’Anvil.
        </p>

        <RuleBox label="Option, invention de campagne" title="Akulakhan et le Nérévarine">
          <p>
            Akulakhan est le second Numidium, laissé inachevé sous le Mont Écarlate. Dans les jeux, le Nérévarine met fin à ce
            projet en 3E 427. Un texte apocryphe le montre pourtant aux commandes du colosse.
          </p>
          <p>
            Si votre table aime Morrowind, vous pouvez faire surgir le Nérévarine au scénario 14, dans un Akulakhan reconstruit
            ou venu d’une Cassure du Dragon. Il retient alors l’Oiseau du soleil à la place de l’Espoir de Cyrodiil et fait
            gagner du temps aux personnages. Il n’entre pas dans la salle du Pylône, et c’est toujours au groupe de résoudre
            l’affaire.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Ce qu’on trouve au fond des coffres">
        <p>
          Quand les joueurs fouillent une pièce que vous n’aviez pas préparée, piochez ici. Aucun de ces objets ne déséquilibre
          la partie.
        </p>
        <div className="table-wrap">
          <table className="stat-table">
            <thead>
              <tr>
                <th>Objet</th>
                <th>Effet</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Potion de soin</td>
                <td>Rend 1d6 Santé, en une action</td>
              </tr>
              <tr>
                <td>Potion de magie</td>
                <td>Rend 3 Magie, en une action</td>
              </tr>
              <tr>
                <td>Trousse de bandages (3 usages)</td>
                <td>Donne +2 en Survie pour stabiliser quelqu’un</td>
              </tr>
              <tr>
                <td>Bons crochets</td>
                <td>Quand un test de Crochetage réussit avec un prix, ce prix est du temps perdu et jamais l’outil</td>
              </tr>
              <tr>
                <td>Fiole d’huile dwemer</td>
                <td>Donne +2 pour manipuler un mécanisme, ou enflamme le sol pendant un tour (1d6 dégâts)</td>
              </tr>
              <tr>
                <td>Tige d’airain dwemer (coffret d’Odran Sel)</td>
                <td>Donne +2 à un test sur un mécanisme dwemer, une seule fois</td>
              </tr>
              <tr>
                <td>Pierre de Welkynd</td>
                <td>Rend toute la Magie, puis s’éteint. Elle est très rare</td>
              </tr>
              <tr>
                <td>Sauf-conduit impérial</td>
                <td>Donne +2 en Discours avec un garde, tant que le nom écrit dessus reste crédible</td>
              </tr>
              <tr>
                <td>Bague au cachet des trois plumes</td>
                <td>Fait passer son porteur pour un collègue auprès d’un agent du Thalmor, le temps d’une seule conversation</td>
              </tr>
            </tbody>
          </table>
        </div>
      </BookSection>
    </BookPage>
  )
}
