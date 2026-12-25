import Link from 'next/link'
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
          Tamriel compte neuf provinces. Cyrodiil occupe le centre du continent, et les huit autres l’entourent. Presque toutes les grandes routes la traversent, et c’est de là que tous les empires ont gouverné.
        </p>
        <p>
          Deux puissances rivales dominent le continent. L’Empire des humains gouverne depuis Cyrodiil. Le Domaine aldmeri, le royaume des Hauts-Elfes, s’étend au sud-ouest sous l’autorité d’une faction appelée le Thalmor. Il y a une soixantaine d’années, une guerre les a dressés l’un contre l’autre. La page <Link href="/univers/histoire">Histoire</Link> en fait le récit.
        </p>
        <p>
          Le tableau suivant résume la situation de chaque province. Si vous êtes joueur, lisez au moins la description de celle dont votre personnage est originaire.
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
                <td><a href="#cyrodiil">Cyrodiil</a></td>
                <td>Centre</td>
                <td>Impériaux</td>
                <td>L’Empire</td>
              </tr>
              <tr>
                <td><a href="#hauteroche">Hauteroche</a></td>
                <td>Nord-ouest</td>
                <td>Bretons</td>
                <td>Des rois et des ducs fidèles à l’Empire</td>
              </tr>
              <tr>
                <td><a href="#bordeciel">Bordeciel</a></td>
                <td>Nord</td>
                <td>Nordiques</td>
                <td>Des seigneurs, les jarls, pour ou contre l’Empire</td>
              </tr>
              <tr>
                <td><a href="#lenclume">Lenclume</a></td>
                <td>Ouest</td>
                <td>Rougegardes</td>
                <td>Les Rougegardes, qui ont quitté l’Empire</td>
              </tr>
              <tr>
                <td><a href="#morrowind">Morrowind</a></td>
                <td>Nord-est</td>
                <td>Elfes noirs</td>
                <td>De grandes familles, les Grandes Maisons</td>
              </tr>
              <tr>
                <td><a href="#marais-noir">Marais noir</a></td>
                <td>Sud-est</td>
                <td>Argoniens, le peuple lézard</td>
                <td>Les Argoniens</td>
              </tr>
              <tr>
                <td><a href="#archipel">Archipel de l’Automne</a></td>
                <td>Des îles au sud-ouest</td>
                <td>Hauts-Elfes</td>
                <td>Le Domaine aldmeri</td>
              </tr>
              <tr>
                <td><a href="#val-boise">Val-Boisé</a></td>
                <td>Sud-ouest</td>
                <td>Elfes des bois</td>
                <td>Le Domaine aldmeri</td>
              </tr>
              <tr>
                <td><a href="#elsweyr">Elsweyr</a></td>
                <td>Sud</td>
                <td>Khajiits, le peuple chat</td>
                <td>Deux royaumes qui obéissent souvent au Domaine</td>
              </tr>
            </tbody>
          </table>
        </div>
      </BookSection>

      <BookSection title="Les provinces de l’Empire">
        <div id="cyrodiil" className="scroll-mt-24">
          <BookHeading>Cyrodiil</BookHeading>
          <p>
            La capitale de l’Empire, la Cité impériale, couvre une île du lac Rumare. En son centre s’élève la Tour d’Or Blanc, que les voyageurs aperçoivent à des lieues à la ronde. Elle est l’œuvre des Ayléides, des elfes qui régnaient autrefois sur la région et réduisaient les humains en esclavage.
          </p>
          <p>
            La tour abritait les Parchemins des Anciens, des rouleaux où seraient inscrits le passé et tous les futurs possibles. Les lire abîme les yeux, et beaucoup des prêtres qui s’y consacrent finissent aveugles. À la fin de la dernière guerre, les parchemins ont disparu de la bibliothèque. Une partie a été retrouvée depuis, et des prêtres parcourent encore le continent à la recherche des autres.
          </p>
          <p>
            À l’ouest de la province, la Colovie aligne ses vignobles autour de villes fortifiées comme Chorrol et Skingrad. Une grande part des soldats de la Légion, l’armée impériale, vient de cette région. À l’est, sur les rives du fleuve Niben, les habitants cultivent le riz, s’habillent d’étoffes aux couleurs vives et se font tatouer le signe de leur dieu.
          </p>
          <p>
            Bruma, à l’extrême nord, vit sous la neige, et la moitié de sa population est nordique. Anvil, sur la côte ouest, accueille des navires de tout le continent. Les nouvelles de l’étranger circulent souvent sur ses quais avant d’atteindre la capitale.
          </p>
        </div>
        <div id="hauteroche" className="scroll-mt-24">
          <BookHeading>Hauteroche</BookHeading>
          <p>
            Hauteroche est une terre de landes battues par la pluie, que se partagent de petits royaumes rivaux. Ses habitants, les Bretons, sont des humains qui comptent des elfes parmi leurs lointains ancêtres. Chaque seigneur y possède son château et ses péages. En une semaine de route, un voyageur traverse trois domaines différents.
          </p>
          <p>
            Au sud, les ports de Daguefilante et de Haltevoie se disputent le commerce de la baie d’Iliaque. Au milieu de la baie, une île porte la tour Direnni, le plus ancien édifice connu de Tamriel. Selon la légende, les dieux s’y sont réunis pour fixer les lois de l’univers.
          </p>
          <p>
            À l’est s’ouvrent les gorges de la Crevasse, qui se prolongent jusqu’en Bordeciel. Les clans qui les habitent ne reconnaissent aucun roi et suivent leurs propres sorcières. Certains attaquent les étrangers, et les caravanes aiment mieux faire un détour de trois jours que de s’engager dans les gorges.
          </p>
        </div>
        <div id="bordeciel" className="scroll-mt-24">
          <BookHeading>Bordeciel</BookHeading>
          <p>
            Bordeciel, la province la plus septentrionale, est le pays des Nordiques. La Gorge du Monde, la plus haute montagne de Tamriel, la domine tout entière, et les Nordiques racontent que leur peuple y est né. Un escalier de sept mille marches grimpe jusqu’à un monastère bâti près du sommet. Ses moines, les Grises-Barbes, maîtrisent la langue des dragons. Comme leur voix peut déclencher une avalanche, ils gardent un silence presque constant.
          </p>
          <p>
            La province est divisée en neuf châtelleries, chacune gouvernée par un seigneur appelé jarl. Il y a quelques décennies, à l’époque du jeu Skyrim, les jarls fidèles à l’Empire et ceux qui voulaient le quitter se sont affrontés dans une guerre civile.
          </p>
          <p>
            Blancherive, au milieu des plaines, est le principal marché de la province. À l’est, Vendeaume est la plus ancienne ville humaine encore habitée du continent, et le palais des premiers rois y est toujours debout. Au sud-est, Faillaise doit sa réputation à une guilde de voleurs qui s’est longtemps cachée dans ses égouts.
          </p>
          <p>
            Le froid tue ici plus de voyageurs que les loups. Aussi, pendant une tempête, la coutume oblige chaque foyer à accueillir et à nourrir quiconque frappe à sa porte, même un ennemi.
          </p>
        </div>
      </BookSection>

      <BookSection title="Les provinces indépendantes">
        <p>
          Ces trois provinces ont fait partie de l’Empire et se gouvernent aujourd’hui seules. Le Thalmor n’y exerce aucune autorité.
        </p>
        <div id="lenclume" className="scroll-mt-24">
          <BookHeading>Lenclume</BookHeading>
          <p>
            Les Rougegardes sont un peuple humain venu d’un continent englouti. La plupart vivent dans les grands ports de la côte, dont le plus connu, Sentinelle, donne sur la baie d’Iliaque. Des tours à vent y rafraîchissent les maisons, et les marchands d’épices et de chevaux tiennent leur marché sur les quais.
          </p>
          <p>
            À l’intérieur des terres s’étend l’Alik’r, un désert si chaud que les caravanes y voyagent de nuit, en se guidant sur les étoiles. Chaque puits y a son propriétaire, et boire sans sa permission revient à le voler.
          </p>
          <p>
            Les tempêtes de l’Alik’r découvrent parfois les murs dorés de Volenfell. Cette ville a été bâtie par les Dwemers, un peuple d’elfes ingénieurs disparu il y a des milliers d’années. La légende raconte que leur chef avait lancé son marteau vers l’ouest en jurant de s’établir là où il tomberait, et que son clan a traversé le continent pour le retrouver.
          </p>
          <p>
            Des montagnes séparent Lenclume de Cyrodiil, à l’est, et d’anciens forts en gardent les cols. L’Empire en occupe encore quelques-uns. Les autres sont abandonnés et ne figurent plus sur les cartes récentes.
          </p>
        </div>
        <div id="morrowind" className="scroll-mt-24">
          <BookHeading>Morrowind</BookHeading>
          <p>
            Il y a un peu plus de deux siècles, l’éruption du Mont Écarlate a ravagé l’île de Vvardenfell, et le pays des Elfes noirs en porte encore les traces. Les jours de vent, la cendre retombe sur les villes. Les habitants couvrent alors les puits et se nouent un foulard sur la bouche.
          </p>
          <p>
            Les survivants ont rebâti leurs villes sur le continent, sous l’autorité des Grandes Maisons, des familles qui se partagent le pouvoir. Les sorciers de l’une d’elles, la Maison Telvanni, vivent dans des champignons géants. Il leur faut des dizaines d’années de magie pour les faire pousser jusqu’à la taille d’une tour. D’autres Elfes noirs se sont réfugiés au nord, sur l’île glacée de Solstheim.
          </p>
          <p>
            Morrowind était le principal foyer des Dwemers, et leurs villes souterraines y sont plus nombreuses que partout ailleurs. Beaucoup de villages connaissent l’entrée de l’une d’elles. Pour quelques pièces, un voyageur trouve facilement un guide, mais rares sont ceux qui acceptent de dépasser la première salle.
          </p>
        </div>
        <div id="marais-noir" className="scroll-mt-24">
          <BookHeading>Marais noir</BookHeading>
          <p>
            Le Marais noir est le pays des Argoniens, le peuple lézard. Les routes s’arrêtent à sa lisière. Au-delà, on se déplace en barque, sous le couvert d’arbres immenses. De grandes pyramides de pierre émergent de l’eau par endroits. Les ancêtres des Argoniens les ont construites, puis abandonnées pour une raison que tout le monde ignore.
          </p>
          <p>
            Chaque village est établi autour d’un Hist, un arbre très ancien et doué de pensée. Les Argoniens boivent sa sève pour recevoir ses conseils.
          </p>
          <p>
            L’Empire a tenté de s’implanter dans la région. La fièvre a décimé ses soldats, et ses forts s’enfoncent aujourd’hui dans la vase. Les Argoniens, eux, résistent aux maladies comme aux poisons. Selon une rumeur tenace, certains traversent même la province sous terre, dans le ventre de vers géants.
          </p>
        </div>
      </BookSection>

      <BookSection title="Les provinces du Domaine aldmeri">
        <p>
          Le Thalmor gouverne directement l’Archipel de l’Automne et Val-Boisé. En Elsweyr, il a laissé les rois sur leur trône, mais leur dicte les décisions importantes.
        </p>
        <div id="archipel" className="scroll-mt-24">
          <BookHeading>L’Archipel de l’Automne</BookHeading>
          <p>
            Les Hauts-Elfes vivent sur un groupe d’îles, au large de la côte sud-ouest. Les voyageurs qui ont décrit leur capitale, Alinor, sont rares, et ils la comparent à une ville de verre et d’ailes d’insectes. Ses tours décomposent la lumière du soleil, si bien que les rues changent de couleur au fil de la journée.
          </p>
          <p>
            La plus grande école de magie du monde, la Tour de Cristal, s’élevait au nord de l’île principale. Il y a un peu plus de deux siècles, les Daedra, les démons du monde d’Oblivion, ont envahi l’archipel. La tour s’est effondrée sur des milliers de réfugiés, qui y ont trouvé la mort. Le Thalmor s’est servi de ce deuil pour prendre le pouvoir.
          </p>
          <p>
            Les étrangers n’obtiennent presque plus de permis d’entrée. Ceux qui sont admis se voient attribuer un guide, qui ne les quitte jamais et remet un rapport sur chacun d’eux.
          </p>
        </div>
        <div id="val-boise" className="scroll-mt-24">
          <BookHeading>Val-Boisé</BookHeading>
          <p>
            Une seule forêt couvre toute la province, et les Elfes des bois y habitent des villes perchées dans des arbres géants. Un serment ancien leur interdit de blesser les plantes de cette forêt. Leurs maisons sont donc des arbres vivants, dont des chanteurs guident la croissance.
          </p>
          <p>
            Le plus grand de ces arbres, Falinesti, portait une ville entière et changeait de région à chaque saison, avec tous ses habitants. Il y a un peu plus de deux siècles, il s’est enraciné et n’a plus bougé. Personne ne sait pourquoi.
          </p>
          <p>
            Le Thalmor contrôle les ports et les routes, mais ses soldats s’égarent dès qu’ils s’enfoncent dans la forêt, et de nombreux fugitifs s’y cachent. Ils doivent apprendre à se passer de feu, car les habitants punissent quiconque coupe une branche.
          </p>
        </div>
        <div id="elsweyr" className="scroll-mt-24">
          <BookHeading>Elsweyr</BookHeading>
          <p>
            Le pays des Khajiits, le peuple chat, est partagé entre deux royaumes. Au nord, les caravanes sillonnent la savane aride d’Anequina. Au sud, la jungle recouvre Pelletine, dont les temples enseignent un art du combat inspiré du mouvement des lunes.
          </p>
          <p>
            La province produit le sucrelune, un sucre que les Khajiits tiennent pour de la lumière de lune cristallisée. Ils en mettent dans leur cuisine et dans leurs offrandes, mais il agit comme une drogue sur les autres peuples. L’Empire en a donc interdit le commerce, et les contrebandiers font fortune.
          </p>
          <p>
            Les deux royaumes étaient unis jusqu’à il y a un peu plus d’un siècle. Beaucoup de Khajiits souhaitent leur réunion, et le Thalmor entretient leurs querelles pour l’empêcher.
          </p>
        </div>
      </BookSection>

      <BookSection title="Voyager">
        <p>
          Les bandits et les bêtes sauvages rendent les routes dangereuses. Les voyageurs se joignent à une caravane lorsqu’ils le peuvent et s’arrêtent avant la nuit dans une auberge ou une ferme.
        </p>
        <p>
          Il faut présenter des papiers pour entrer dans l’Empire. Le Domaine en réclame davantage, et ses gardes examinent chaque cachet avec soin pour déceler les faux.
        </p>
        <p>
          La pièce d’or impériale, le septim, a cours dans toutes les provinces. On parle aussi partout une langue commune, le tamriélique, mais chaque région a son accent, et il révèle vite l’origine d’un étranger.
        </p>
        <RuleBox label="Invention de campagne" title="Durée des voyages">
          <p>
            Les jeux vidéo n’indiquent pas le temps qui sépare les villes. La campagne utilise les durées suivantes.
          </p>
          <ul className="mb-4 list-disc space-y-2 pl-6">
            <li>Un village se trouve à une journée de marche de la ville voisine.</li>
            <li>La traversée d’une province par la route prend une à deux semaines.</li>
            <li>Par vent favorable, un bateau va deux fois plus vite qu’un voyageur à pied.</li>
            <li>Un trajet hors des routes prend deux fois plus de temps.</li>
          </ul>
        </RuleBox>
      </BookSection>

      <BookSection title="Le ciel de Nirn">
        <BookHeading>Les lunes</BookHeading>
        <p>
          Deux lunes éclairent Nirn, le monde auquel appartient Tamriel. Masser est immense et rouge, Secunda petite et blanche. Elles gouvernent les marées, et les paysans les observent avant de semer.
        </p>
        <p>
          Les Khajiits les tiennent pour sacrées, car leur position à la naissance d’un enfant détermine la forme qu’il prendra en grandissant. Leurs prêtres enseignent aussi que les deux lunes tissent, par leur mouvement, une grille qui protège le monde. Ils la nomment Ja-Kha’jay. Les savants l’appellent le Treillis lunaire.
        </p>
        <BookHeading>Les constellations</BookHeading>
        <p>
          Chaque constellation, comme le Guerrier, la Dame ou l’Ombre, domine un mois de l’année et donne son signe à ceux qui y naissent. Le Serpent fait exception. Il se déplace dans le ciel, et les gens voient un mauvais présage dans une naissance sous son signe.
        </p>
        <BookHeading>Au-delà du ciel</BookHeading>
        <p>
          L’étendue noire qui sépare les astres s’appelle le Vide. Selon les mages, elle fait partie d’Oblivion, le monde des Princes daedriques, des êtres presque aussi puissants que les dieux.
        </p>
        <p>
          Plus loin encore se trouve Aetherius, un monde de lumière. La tradition rapporte que le dieu Magnus, l’architecte de Nirn, s’y est enfui avant la fin des travaux en déchirant le ciel. Cette déchirure est le soleil. D’autres esprits ont fui à sa suite, et les étoiles sont les ouvertures qu’ils ont laissées. Toute la magie de Nirn provient de cette lumière.
        </p>
        <p>
          Des livres anciens mentionnent des navires volants partis explorer le ciel. La dernière partie de la page <Link href="/univers/histoire">Histoire</Link> leur est consacrée.
        </p>
      </BookSection>
    </BookPage>
  )
}
