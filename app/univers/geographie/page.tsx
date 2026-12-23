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
          Tamriel compte neuf provinces. Cyrodiil occupe le centre du continent, et les huit autres l’entourent. Cette position en a fait le siège de tous les empires, car presque toutes les grandes routes la traversent.
        </p>
        <p>
          Deux puissances rivales dominent le continent. L’Empire des humains gouverne depuis Cyrodiil. Le Domaine aldmeri, le royaume des Hauts-Elfes, s’étend au sud-ouest sous l’autorité d’une faction appelée le Thalmor. Une guerre les a opposés il y a une soixantaine d’années. Elle est racontée dans la page <Link href="/univers/histoire">Histoire</Link>.
        </p>
        <p>
          Le tableau suivant résume la situation de chaque province. Il est conseillé aux joueurs de lire au moins la description de celle dont leur personnage est originaire.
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
            La capitale de l’Empire, la Cité impériale, couvre une île du lac Rumare. En son centre s’élève la Tour d’Or Blanc, visible à des lieues à la ronde. Elle a été bâtie par les Ayléides, des elfes qui régnaient sur la région et réduisaient les humains en esclavage.
          </p>
          <p>
            La tour abritait autrefois les Parchemins des Anciens, des rouleaux où seraient inscrits le passé et tous les futurs possibles. Leur lecture abîme les yeux, et beaucoup des prêtres qui s’y consacrent finissent aveugles. Les parchemins ont disparu de la bibliothèque à la fin de la dernière guerre. Une partie a été retrouvée, et des prêtres parcourent encore le continent à la recherche des autres.
          </p>
          <p>
            L’ouest de la province, la Colovie, est une région de vignobles et de villes fortifiées, comme Chorrol et Skingrad. Elle fournit une grande part des soldats de la Légion, l’armée impériale. À l’est, les habitants des rives du Niben cultivent le riz, portent des étoffes aux couleurs vives et se font tatouer le signe de leur dieu.
          </p>
          <p>
            Bruma, à l’extrême nord, est une ville enneigée dont la population est à moitié nordique. Anvil, sur la côte ouest, accueille des navires de tout le continent. Les nouvelles de l’étranger y parviennent souvent avant d’atteindre la capitale.
          </p>
        </div>
        <div id="hauteroche" className="scroll-mt-24">
          <BookHeading>Hauteroche</BookHeading>
          <p>
            Hauteroche est une terre de landes pluvieuses, divisée en petits royaumes rivaux. Ses habitants, les Bretons, sont des humains qui comptent des elfes parmi leurs lointains ancêtres. Chaque seigneur possède son château et ses péages, et une semaine de voyage suffit pour traverser trois domaines différents.
          </p>
          <p>
            Au sud, les ports de Daguefilante et de Haltevoie se disputent le commerce de la baie d’Iliaque. Sur une île au milieu de la baie se dresse la tour Direnni, le plus ancien édifice connu de Tamriel. Selon la légende, les dieux s’y sont réunis pour fixer les lois de l’univers.
          </p>
          <p>
            À l’est s’ouvrent les gorges de la Crevasse, qui se prolongent jusqu’en Bordeciel. Elles sont habitées par des clans qui ne reconnaissent aucun roi et suivent leurs propres sorcières. Certains attaquent les étrangers, et les caravanes préfèrent un détour de trois jours à la traversée des gorges.
          </p>
        </div>
        <div id="bordeciel" className="scroll-mt-24">
          <BookHeading>Bordeciel</BookHeading>
          <p>
            La province la plus septentrionale est celle des Nordiques. Elle est dominée par la Gorge du Monde, la plus haute montagne de Tamriel, où ce peuple situe sa naissance. Un escalier de sept mille marches conduit à un monastère bâti près du sommet. Ses moines, les Grises-Barbes, maîtrisent la langue des dragons. Leur voix peut déclencher une avalanche, et ils observent pour cette raison un silence presque constant.
          </p>
          <p>
            Bordeciel est divisée en neuf châtelleries, chacune gouvernée par un jarl. Il y a quelques décennies, à l’époque du jeu Skyrim, une guerre civile a opposé les jarls fidèles à l’Empire à ceux qui voulaient le quitter.
          </p>
          <p>
            Blancherive, au milieu des plaines, est le principal marché de la province. Vendeaume, à l’est, est la plus ancienne ville humaine encore habitée du continent et conserve le palais des premiers rois. Faillaise, au sud-est, doit sa réputation à une guilde de voleurs qui s’est longtemps cachée dans ses égouts.
          </p>
          <p>
            Le froid y tue plus de voyageurs que les loups. Pendant une tempête, la coutume oblige chaque foyer à accueillir et à nourrir quiconque frappe à sa porte, même un ennemi.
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
            Les Rougegardes, un peuple humain venu d’un continent englouti, vivent surtout dans les grands ports de la côte. Le plus connu, Sentinelle, donne sur la baie d’Iliaque. Ses maisons sont rafraîchies par des tours à vent, et ses quais servent de marché aux épices et aux chevaux.
          </p>
          <p>
            L’intérieur des terres est occupé par l’Alik’r, un désert si chaud que les caravanes y voyagent de nuit, en se guidant sur les étoiles. Chaque puits appartient à quelqu’un. Y boire sans permission est considéré comme un vol.
          </p>
          <p>
            Les tempêtes découvrent parfois les murs dorés de Volenfell, une ville des Dwemers, le peuple d’elfes ingénieurs disparu il y a des milliers d’années. La légende raconte que leur chef avait lancé son marteau vers l’ouest en jurant de s’établir là où il tomberait, et que son clan a traversé le continent pour le retrouver.
          </p>
          <p>
            Des montagnes séparent Lenclume de Cyrodiil, à l’est. D’anciens forts en gardent les cols. L’Empire en occupe encore quelques-uns. Les autres sont abandonnés et ne figurent plus sur les cartes récentes.
          </p>
        </div>
        <div id="morrowind" className="scroll-mt-24">
          <BookHeading>Morrowind</BookHeading>
          <p>
            Le pays des Elfes noirs porte les traces de l’éruption du Mont Écarlate, qui a ravagé l’île de Vvardenfell il y a un peu plus de deux siècles. Les jours de vent, la cendre retombe encore sur les villes. Les habitants couvrent alors les puits et se protègent la bouche d’un foulard.
          </p>
          <p>
            Les survivants ont rebâti leurs villes sur le continent, sous l’autorité des Grandes Maisons, des familles qui se partagent le pouvoir. Les sorciers de la Maison Telvanni vivent dans des champignons géants, qu’ils font pousser par magie pendant des dizaines d’années jusqu’à leur donner la taille d’une tour. D’autres Elfes noirs se sont réfugiés au nord, sur l’île glacée de Solstheim.
          </p>
          <p>
            Morrowind était le principal foyer des Dwemers, et leurs villes souterraines y sont plus nombreuses que partout ailleurs. Beaucoup de villages connaissent l’entrée de l’une d’elles. Un guide se trouve facilement contre quelques pièces, mais rares sont ceux qui acceptent de dépasser la première salle.
          </p>
        </div>
        <div id="marais-noir" className="scroll-mt-24">
          <BookHeading>Marais noir</BookHeading>
          <p>
            Le Marais noir, au sud-est, est le pays des Argoniens, le peuple lézard. Les routes s’arrêtent à sa lisière, et les déplacements se font en barque, sous le couvert d’arbres immenses. De grandes pyramides de pierre émergent de l’eau. Les ancêtres des Argoniens les ont construites, puis abandonnées pour une raison inconnue.
          </p>
          <p>
            Chaque village est établi autour d’un Hist, un arbre très ancien et doué de pensée. Les Argoniens boivent sa sève pour recevoir ses conseils.
          </p>
          <p>
            L’Empire a tenté de s’implanter dans la région. Ses soldats ont été décimés par la fièvre, et ses forts s’enfoncent dans la vase. Les Argoniens, eux, résistent aux maladies comme aux poisons. Selon une rumeur tenace, certains traversent la province sous terre, dans le ventre de vers géants.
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
            Les Hauts-Elfes vivent sur un groupe d’îles, au large de la côte sud-ouest. Les rares récits de voyageurs comparent leur capitale, Alinor, à une ville de verre et d’ailes d’insectes. Ses tours décomposent la lumière du soleil, si bien que ses rues changent de couleur au fil de la journée.
          </p>
          <p>
            Au nord de l’île principale s’élevait la Tour de Cristal, la plus grande école de magie du monde. Elle s’est effondrée il y a un peu plus de deux siècles, pendant une invasion de Daedra, les démons d’Oblivion. Des milliers de réfugiés y ont trouvé la mort. Le Thalmor s’est servi de ce deuil pour prendre le pouvoir.
          </p>
          <p>
            Les étrangers n’obtiennent presque plus de permis d’entrée. Ceux qui sont admis reçoivent un guide, qui les accompagne en permanence et remet un rapport sur chacun d’eux.
          </p>
        </div>
        <div id="val-boise" className="scroll-mt-24">
          <BookHeading>Val-Boisé</BookHeading>
          <p>
            Une seule forêt couvre toute la province. Les Elfes des bois y habitent des villes perchées dans des arbres géants. Un serment ancien leur interdit de blesser les plantes de cette forêt, et leurs maisons sont des arbres vivants dont des chanteurs guident la croissance.
          </p>
          <p>
            Le plus grand de ces arbres, Falinesti, portait une ville entière et changeait de région à chaque saison. Il y a un peu plus de deux siècles, il s’est enraciné et n’a plus bougé. La cause en est inconnue.
          </p>
          <p>
            Le Thalmor contrôle les ports et les routes, mais ses soldats s’égarent dès qu’ils s’enfoncent dans la forêt. De nombreux fugitifs s’y cachent. Ils doivent renoncer à y faire du feu, car les habitants punissent quiconque coupe une branche.
          </p>
        </div>
        <div id="elsweyr" className="scroll-mt-24">
          <BookHeading>Elsweyr</BookHeading>
          <p>
            Le pays des Khajiits, le peuple chat, est partagé entre deux royaumes. Anequina, au nord, est une savane aride parcourue par les caravanes. Pelletine, au sud, est couverte de jungle. Ses temples enseignent un art du combat inspiré du mouvement des lunes.
          </p>
          <p>
            La province produit le sucrelune, un sucre que les Khajiits tiennent pour de la lumière de lune cristallisée. Ils l’emploient dans leur cuisine et dans leurs offrandes. Il agit comme une drogue sur les autres peuples. L’Empire en interdit le commerce, ce qui assure la fortune des contrebandiers.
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
          Des papiers sont exigés à l’entrée de l’Empire. Le Domaine en réclame davantage, et ses gardes examinent chaque cachet avec soin pour déceler les faux.
        </p>
        <p>
          La pièce d’or impériale, le septim, a cours dans toutes les provinces. Une langue commune, le tamriélique, y est également parlée partout, avec un accent propre à chaque région qui révèle vite l’origine d’un étranger.
        </p>
        <RuleBox label="Invention de campagne" title="Durée des voyages">
          <p>
            Les jeux vidéo n’indiquent pas le temps qui sépare les villes. La campagne utilise les durées suivantes.
          </p>
          <ul className="mb-4 list-disc space-y-2 pl-6">
            <li>Un village se trouve à une journée de marche de la ville voisine.</li>
            <li>La traversée d’une province par la route prend une à deux semaines.</li>
            <li>Un bateau va deux fois plus vite si le vent est favorable.</li>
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
          Chaque constellation, comme le Guerrier, la Dame ou l’Ombre, domine un mois de l’année et donne son signe à ceux qui y naissent. Le Serpent fait exception. Il se déplace dans le ciel, et une naissance sous son signe passe pour un mauvais présage.
        </p>
        <BookHeading>Au-delà du ciel</BookHeading>
        <p>
          L’étendue noire qui sépare les astres s’appelle le Vide. Selon les mages, elle fait partie d’Oblivion, le monde des Princes daedriques, des êtres presque aussi puissants que les dieux.
        </p>
        <p>
          Plus loin encore se trouve Aetherius, un monde de lumière. La tradition rapporte que le dieu Magnus, l’architecte de Nirn, s’y est enfui avant la fin des travaux en déchirant le ciel. Cette déchirure est le soleil. D’autres esprits l’ont suivi, et les étoiles sont les ouvertures qu’ils ont laissées. Toute la magie de Nirn provient de cette lumière.
        </p>
        <p>
          Des livres anciens mentionnent des navires volants partis explorer le ciel. La page <Link href="/univers/histoire">Histoire</Link> leur consacre sa dernière partie.
        </p>
      </BookSection>
    </BookPage>
  )
}
