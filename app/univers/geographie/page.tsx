import { BookHeading } from '@/components/BookHeading'
import { BookPage } from '@/components/BookPage'
import { BookSection } from '@/components/BookSection'
import { RuleBox } from '@/components/RuleBox'

export const metadata = { title: 'Géographie' }

export default function Page() {
  return (
    <BookPage>
      <h1 className="page-title">Géographie</h1>

      <BookSection>
        <p>
          Tamriel compte neuf provinces. Cyrodiil est au centre et touche presque toutes les autres, ce qui explique une bonne
          partie des guerres.
        </p>
        <div className="table-wrap">
          <table className="stat-table">
            <thead>
              <tr>
                <th>Province</th>
                <th>Où</th>
                <th>Qui y vit surtout</th>
                <th>Qui gouverne</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Cyrodiil</td>
                <td>Centre</td>
                <td>Impériaux</td>
                <td>L’Empire</td>
              </tr>
              <tr>
                <td>Hauteroche</td>
                <td>Nord-ouest</td>
                <td>Bretons</td>
                <td>Des rois et des ducs, fidèles à l’Empire</td>
              </tr>
              <tr>
                <td>Lenclume</td>
                <td>Ouest</td>
                <td>Rougegardes</td>
                <td>Indépendante</td>
              </tr>
              <tr>
                <td>Bordeciel</td>
                <td>Nord</td>
                <td>Nordiques</td>
                <td>Des jarls, divisés sur l’Empire</td>
              </tr>
              <tr>
                <td>Morrowind</td>
                <td>Nord-est</td>
                <td>Elfes noirs</td>
                <td>Les Grandes Maisons</td>
              </tr>
              <tr>
                <td>Marais noir</td>
                <td>Sud-est</td>
                <td>Argoniens</td>
                <td>Les Argoniens eux-mêmes</td>
              </tr>
              <tr>
                <td>Elsweyr</td>
                <td>Sud</td>
                <td>Khajiits</td>
                <td>Deux royaumes sous l’influence du Domaine</td>
              </tr>
              <tr>
                <td>Val-Boisé</td>
                <td>Sud-ouest</td>
                <td>Elfes des bois</td>
                <td>Le Domaine aldmeri</td>
              </tr>
              <tr>
                <td>Archipel de l’Automne</td>
                <td>Au large, au sud-ouest</td>
                <td>Hauts-Elfes</td>
                <td>Le Domaine aldmeri</td>
              </tr>
            </tbody>
          </table>
        </div>
      </BookSection>

      <BookSection title="Les terres de l’Empire">
        <BookHeading>Cyrodiil</BookHeading>
        <p>
          La Cité impériale occupe une île au milieu du lac Rumare, avec en son centre la Tour d’Or Blanc, bâtie par les Ayléides bien avant les hommes. À l’ouest, la Colovie aligne des collines, des vignes et des villes de garnison
          comme Chorrol et Skingrad. À l’est, le Niben est plus riche et plus bavard. Au nord, Bruma vit sous la neige
          et cuisine comme en Bordeciel.
        </p>
        <p>
          Passé Kvatch, tout à l’ouest, Anvil est le grand port de la Côte d’Or. Ses quais sentent le poisson et le goudron, et l’on y
          entend toutes les langues du continent avant midi.
        </p>
        <BookHeading>Hauteroche</BookHeading>
        <p>
          Un pays de landes, de forêts mouillées et de petits royaumes jaloux. Daguefilante et Haltevoie dominent la baie
          d’Iliaque, Camlorn et Évermore entretiennent leurs propres rancunes. On y trouve une cour, une intrigue et un
          archiviste à chaque étape. À l’est, les montagnes de la Crevasse débordent sur Bordeciel et n’obéissent à personne.
        </p>
        <BookHeading>Bordeciel</BookHeading>
        <p>
          Neuf châtelleries, chacune avec son jarl. Blancherive garde les plaines, Vendeaume les souvenirs de la vieille
          capitale nordique, Faillaise les affaires qu’on règle la nuit. Le froid tue plus de voyageurs que les loups.
        </p>
      </BookSection>

      <BookSection title="Les terres libres">
        <BookHeading>Lenclume</BookHeading>
        <p>
          Au nord, la côte de la baie d’Iliaque et ses ports, dont Sentinelle. Au centre, le désert de l’Alik’r, où l’on
          marche de nuit et où l’eau a des propriétaires. À l’est, des collines sèches et des montagnes qui touchent Cyrodiil
          et Bordeciel. La frontière est semée de fortins, dont certains ont disparu des cartes.
        </p>
        <BookHeading>Morrowind</BookHeading>
        <p>
          L’île de Vvardenfell a presque été détruite par l’éruption du Mont Écarlate, au début de la Quatrième Ère. La cendre
          tombe encore. Les Elfes noirs ont reconstruit ailleurs, sur le continent et jusqu’à Solstheim, une île froide au
          nord. Les ruines dwemers y sont nombreuses, et les gens qui savent y entrer aussi.
        </p>
        <BookHeading>Marais noir</BookHeading>
        <p>
          Les routes s’arrêtent au bord. Ensuite viennent l’eau noire, les fièvres et les racines des Hist, ces arbres que les
          Argoniens tiennent pour vivants et plus vieux que les dieux. L’Empire y a eu des forts. Le marais les a gardés.
        </p>
      </BookSection>

      <BookSection title="Les terres du Domaine">
        <BookHeading>L’Archipel de l’Automne</BookHeading>
        <p>
          Des îles soignées, des tours de verre et de corail, et la ville d’Alinor où un étranger ne fait pas dix pas sans
          être noté quelque part. Peu de visiteurs y sont admis. Presque tout ce qu’on en raconte ailleurs est faux ou a
          vieilli.
        </p>
        <BookHeading>Val-Boisé</BookHeading>
        <p>
          Une forêt immense, avec des arbres assez grands pour porter des villes. Les Elfes des bois n’y coupent rien. Le
          Thalmor y tient les ports et se perd dans le reste.
        </p>
        <BookHeading>Elsweyr</BookHeading>
        <p>
          Anequina, au nord, est sèche : savanes, canyons, clans de caravaniers. Pelletine, au sud, est humide et vit de ses
          ports et du sucrelune. Les deux royaumes n’en formaient qu’un jusqu’en 4E 115, et beaucoup de Khajiits aimeraient
          qu’ils le redeviennent.
        </p>
      </BookSection>

      <BookSection title="Voyager">
        <RuleBox label="Invention de campagne" title="Compter le temps">
          <p>
            Les jeux ne donnent pas de distances fiables. Dans cette campagne, comptez une journée à pied entre un village et
            la ville voisine, une à deux semaines pour traverser une province par la route, et moitié moins par la mer si le
            vent veut bien. Hors des routes, doublez.
          </p>
        </RuleBox>
        <p>Trois choses arrêtent un voyageur plus sûrement qu’un bandit :</p>
        <ul>
          <li>
            <strong>Les papiers.</strong> Il en faut pour passer une frontière impériale, et encore davantage pour entrer dans
            le Domaine.
          </li>
          <li>
            <strong>L’argent.</strong> Le septim, la pièce d’or impériale, est accepté presque partout, parfois avec une
            grimace.
          </li>
          <li>
            <strong>L’accent.</strong> Le tamriélique se parle sur tout le continent, et chacun entend d’où vous venez.
          </li>
        </ul>
      </BookSection>

      <BookSection title="Au-dessus de Nirn">
        <p>
          Demandez à un paysan ce que sont les étoiles et il vous parlera des signes sous lesquels on naît. Demandez à un mage
          et préparez-vous à une longue soirée. Voici l’essentiel de ce que les savants admettent :
        </p>
        <ul>
          <li>
            <strong>Masser et Secunda</strong> sont les deux lunes, la grande rousse et la petite pâle. Les Khajiits naissent
            sous une forme ou une autre selon leurs phases.
          </li>
          <li>
            <strong>Oblivion</strong> est le royaume des Princes daedriques. Il entoure Nirn : le noir entre les étoiles, le
            Vide dont parlent les vieux récits, lui appartient.
          </li>
          <li>
            <strong>Aetherius</strong> est le plan immortel d’où vient la magie. Le soleil et les étoiles seraient des trous
            percés dans Oblivion, par lesquels sa lumière arrive jusqu’à nous.
          </li>
          <li>
            <strong>Le Treillis lunaire</strong>, le Ja-Kha’jay des Khajiits, est le mouvement conjoint des deux lunes. Leurs
            prêtres y voient une protection posée autour du monde.
          </li>
        </ul>
        <p>
          Personne de votre connaissance n’y est allé. Quelques livres prétendent que d’autres ont essayé ; la page Histoire en
          parle.
        </p>
      </BookSection>
    </BookPage>
  )
}
