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
        subtitle="Ce que les personnages volent, transportent, perdent et regrettent d’avoir touché."
      />

      <BookSection>
        <p>
          Les objets sont classés dans l’ordre où ils apparaissent. Quand un effet se joue avec un dé, il est indiqué. Sauf
          mention contraire, ils sont inventés pour la campagne.
        </p>
      </BookSection>

      <BookSection title="Actes I et II : la piste">
        <BookHeading>Le dossier scellé</BookHeading>
        <p>
          Une pochette de cuir ciré, fermée par un cachet de cire : trois plumes autour d’un œil. On la trouve au scénario{' '}
          <Link href={scenarioHref('act-i/prison-escape')}>La Nuit sans témoins</Link>. Elle contient trois feuillets :
        </p>
        <ul>
          <li>
            <strong>a.</strong> Une liste d’achats de pièces dwemers, avec des quantités absurdes, pour un chantier sur la côte
            d’Alinor.
          </li>
          <li>
            <strong>b.</strong> Un relevé de terrain qui situe une ruine, l’Airain creux.
          </li>
          <li>
            <strong>c.</strong> Un ordre de priorité signé de l’archimage Vaelion Sul.
          </li>
        </ul>
        <p>
          <strong>En jeu :</strong> ouvrir le cachet proprement demande Crochetage DD 12 ; en cas d’échec, il se brise et
          quiconque voit le dossier sait qu’il a été lu. Le montrer à la bonne personne donne +2 en Discours. Si les PJ l’ont
          laissé au fort, <Pnj slug="srifa">S’rifa</Pnj> a gardé le feuillet b.
        </p>

        <BookHeading>La tablette de l’Airain creux</BookHeading>
        <p>
          Une plaque de métal gravée, large comme un plateau et lourde comme un enfant de trois ans. Elle décrit un navire
          capable de traverser le Vide. Elle prouve que les Dwemers l’ont conçu, sans dire s’il a volé.
        </p>
        <p>
          <strong>En jeu :</strong> celui qui la porte a -2 en Athlétisme et en Furtivité. En tirer un frottage au fusain prend une demi-heure, sans test. Recopier et comprendre l’essentiel prend deux heures et un test de Savoir (Dwemers) DD 13. En cas d’échec, la copie contient une erreur, à découvrir au chantier.
        </p>

        <BookHeading>Le journal de bord</BookHeading>
        <p>
          Des feuilles de métal reliées par un anneau. On y parle de raffinage, d’équilibre et de routes, comme dans le carnet
          d’un transporteur. Une phrase y revient : la magie est une marée, l’éthérium est une règle.
        </p>
        <p>
          <strong>En jeu :</strong> un PJ qui l’étudie une soirée gagne +2 à un test lié au navire ou au Vide. Une seule fois
          par scénario.
        </p>

        <BookHeading>Le fragment d’éthérium</BookHeading>
        <p>
          Un cristal bleu, froid, de la taille d’un pouce. Il émet une note très basse que l’on sent dans les dents. Il servira
          de <strong>clé au Pylône</strong> dans l’acte IV : ne laissez personne le brûler dans une chaudière.
        </p>
        <p>
          <strong>En jeu :</strong> près d’une machine dwemer en état de marche, sa note monte, ce qui donne +2 en Perception
          pour la repérer. Les machines le sentent aussi et visent son porteur en premier. La mage mercenaire{' '}
          <Pnj slug="mercenary-mage-linneve">Linneve</Pnj> l’entend à quelques pas.
        </p>
      </BookSection>

      <BookSection title="Acte III : le navire">
        <BookHeading>La seconde source d’éthérium</BookHeading>
        <p>
          Un lingot brut, grossièrement taillé, que le Domaine faisait passer par le port au scénario{' '}
          <Link href={scenarioHref('act-iii/storm-over-cyrodiil')}>Tempête sur Cyrodiil</Link>. Il devient le{' '}
          <strong>cœur du vaisseau</strong>. Deux sources, deux usages : le lingot fait voler le navire, le fragment ouvre le
          Pylône.
        </p>

        <BookHeading>Les trois pièces manquantes</BookHeading>
        <div className="table-wrap">
          <table className="stat-table">
            <thead>
              <tr>
                <th>Pièce</th>
                <th>Où</th>
                <th>Rôle</th>
                <th>Si elle est abîmée</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <strong>Bride d’éthérium</strong>
                </td>
                <td>Vilverin, une ruine ayléide</td>
                <td>Empêche le cœur de s’emballer</td>
                <td>Le navire tremble et s’entend de loin</td>
              </tr>
              <tr>
                <td>
                  <strong>Schéma céleste</strong>
                </td>
                <td>Une bibliothèque oubliée sous la Cité impériale</td>
                <td>Donne la route jusqu’à Masser</td>
                <td>Le navire dérive et répond en retard</td>
              </tr>
              <tr>
                <td>
                  <strong>Plaques de verre de garde</strong>
                </td>
                <td>Une cache au bord du Marais noir</td>
                <td>Rendent le Vide supportable à l’équipage</td>
                <td>Le froid et les murmures passent</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          <strong>En jeu :</strong> chaque pièce abîmée ou sabotée compte pour une avarie au décollage. Les plaques sont
          fragiles : les porter dans un marais demande un test de groupe d’Athlétisme, au DD fixé par le scénario{' '}
          <Link href={scenarioHref('act-iii/dawn-of-cyrodiil')}>L’Espoir de Cyrodiil</Link>.
        </p>

        <BookHeading>L’Espoir de Cyrodiil</BookHeading>
        <p>
          Une carcasse de dirigeable dwemer, refaite en trois semaines par des gens qui ne s’aiment pas. Le pont est étroit, le
          bois neuf sent la résine et le laiton chante quand on accélère. Il emporte une dizaine de personnes, à condition que
          personne ne tienne à ses bagages.
        </p>
        <p>
          <strong>En jeu :</strong> sa coque a 6 points, moins un par avarie. Le scénario{' '}
          <Link href={scenarioHref('act-iii/course-to-the-stars')}>Cap sur les étoiles</Link> explique comment la défendre et ce
          qui arrive quand elle cède.
        </p>
      </BookSection>

      <BookSection title="Acte IV : la lune">
        <BookHeading>Le Pylône d’Aetherius, ou Clé du Treillis</BookHeading>
        <p>
          Une colonne de cristal et de métal, dans une salle ronde sous la surface de Masser. Les Mananautes l’appelaient la
          Clé du Treillis ; il s’agit de la même machine. Elle agit sur ce qui relie les lunes à Nirn, et donc sur le Numidium,
          dont l’existence ne tient qu’à un fil.
        </p>
        <p>
          <strong>En jeu :</strong> au scénario{' '}
          <Link href={scenarioHref('act-iv/the-aetherius-pylon')}>Le Pylône d’Aetherius</Link>, on l’éveille, ce qui fige le
          Numidium un moment. Au scénario{' '}
          <Link href={scenarioHref('act-iv/resolution-activation-or-failure')}>Le Dernier Choix</Link>, on décide :
        </p>
        <ul>
          <li>
            <strong>Le détruire :</strong> le colosse tombe, les lunes se dérèglent, la magie recule sur Nirn pour des années.
          </li>
          <li>
            <strong>Le reconfigurer :</strong> le colosse est défait proprement, et quelqu’un reste sur Masser pour tenir la
            machine.
          </li>
        </ul>
        <p>Les joueurs doivent connaître les deux prix avant de choisir.</p>

        <BookHeading>L’Oiseau du soleil de Vaelion</BookHeading>
        <p>
          Un navire aldmer de l’Ère mérethique, tiré d’une ruine et remis en état à force de rituels. La dorure est intacte, la
          charpente est morte. Il vole parce que <Pnj slug="archmage-vaelion-sul">Vaelion Sul</Pnj> le lui ordonne.
        </p>
        <p>
          <strong>En jeu :</strong> il amène Vaelion au scénario 14. Par défaut, l’Espoir de Cyrodiil et son équipage le tiennent occupé pendant que les PJ travaillent en dessous.
        </p>
        <RuleBox label="Canon" title="Les vrais Oiseaux du soleil">
          <p>
            L’ordre et ses navires existent dans les jeux, comme les Mananautes impériaux. Que l’un d’eux revole pendant la
            Quatrième Ère est une invention de campagne.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Les colosses">
        <BookHeading>Le Numidium</BookHeading>
        <p>
          Les Dwemers l’ont conçu pour porter le Cœur de Lorkhan. Tiber Septim l’a réveillé avec une autre source, la Mantella,
          et s’en est servi pour soumettre les Hauts-Elfes. On l’appelle aussi Marche-Airain, ou le Dieu d’airain. Celui de la
          campagne est fait d’éclats récoltés dans plusieurs réalités : il apparaît, disparaît, et ceux qui l’ont vu ne
          racontent pas la même chose.
        </p>
        <p>
          <strong>En jeu :</strong> il n’a ni Santé ni Garde, car on ne le combat pas. Quand il est proche, demandez un test de
          Sang-froid DD 13, ou décrivez deux versions de la même scène et demandez aux joueurs laquelle ils gardent. Il ne se
          montre pas à la bataille d’Anvil.
        </p>

        <RuleBox label="Option, invention de campagne" title="Akulakhan et le Nérévarine">
          <p>
            Akulakhan est le second Numidium, laissé inachevé sous le Mont Écarlate. Dans les jeux, le Nérévarine met fin à ce
            projet en 3E 427. Un texte apocryphe le montre pourtant aux commandes du colosse.
          </p>
          <p>
            Si votre table aime Morrowind, le Nérévarine peut surgir au scénario 14 dans un Akulakhan reconstruit, ou venu d’une
            Cassure du Dragon, et retenir l’Oiseau du soleil à la place de l’Espoir de Cyrodiil. Il achète du temps aux PJ. Il ne
            résout rien pour eux et n’entre pas dans la salle du Pylône.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Butin courant">
        <p>De quoi remplir une poche ou un coffre sans déséquilibrer la partie.</p>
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
                <td>+2 en Survie pour stabiliser quelqu’un</td>
              </tr>
              <tr>
                <td>Bons crochets</td>
                <td>Un prix à payer en Crochetage coûte du temps, jamais l’outil</td>
              </tr>
              <tr>
                <td>Fiole d’huile dwemer</td>
                <td>+2 pour manipuler un mécanisme, ou un sol qui brûle pendant un tour (1d6 dégâts)</td>
              </tr>
              <tr>
                <td>Tige d’airain dwemer (coffret d’Odran Sel)</td> <td>+2 à un test sur un mécanisme dwemer, une seule fois</td>
              </tr>
              <tr>
                <td>Pierre de Welkynd</td>
                <td>Rend toute la Magie, puis s’éteint. Très rare</td>
              </tr>
              <tr>
                <td>Sauf-conduit impérial</td>
                <td>+2 en Discours avec un garde, tant que le nom écrit dessus reste crédible</td>
              </tr>
              <tr>
                <td>Bague au cachet des trois plumes</td>
                <td>Fait passer un agent du Thalmor pour un collègue pendant une conversation, pas pour deux</td>
              </tr>
            </tbody>
          </table>
        </div>
      </BookSection>
    </BookPage>
  )
}
