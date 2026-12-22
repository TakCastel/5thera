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
          Imaginez un continent en forme de roue, avec Cyrodiil au milieu et les autres provinces tout autour. Presque toutes
          ont une frontière commune avec elle, et c’est pourquoi l’on s’est tant battu pour la posséder. Une armée qui veut
          aller du nord au sud doit passer par là, et un marchand aussi. Le tableau ci-dessous vous donne l’essentiel ; la
          suite raconte à quoi ressemblent ces pays quand on y vit.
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
                <td>Des jarls, qui ne s’entendent pas sur l’Empire</td>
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
                <td>Deux royaumes, sous l’influence du Domaine</td>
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
          Quand on arrive par la route, on voit la capitale longtemps avant de l’atteindre. La Cité impériale est construite
          sur une île, au milieu du lac Rumare, et la Tour d’Or Blanc se dresse en son centre, si haute que les gens du coin
          s’en servent pour s’orienter. Elle est plus vieille que l’Empire lui-même. Les Ayléides l’ont bâtie à l’époque où ces
          Elfes régnaient sur la région et où les humains étaient leurs esclaves.
        </p>
        <p>
          Le reste de la province change beaucoup selon le côté du lac où l’on habite. À l’ouest commence la Colovie, un pays
          de collines et de vignes, avec des villes de garnison comme Chorrol et Skingrad. Les familles y envoient volontiers
          un enfant à la Légion et l’on n’y aime pas les beaux parleurs. À l’est, le long du fleuve Niben, les gens sont plus
          riches, ils commercent, et ils prennent plaisir à discuter d’un prix pendant une heure. Bruma se trouve tout au nord,
          au pied des montagnes. Il y neige, on y mange comme en Bordeciel, et la moitié des habitants ont un grand-père
          nordique.
        </p>
        <p>
          Si vous continuez vers l’ouest, au-delà de Kvatch, vous finissez par atteindre la mer et Anvil, le grand port de la
          Côte d’Or. C’est une ville qui se lève tôt et qui sent le poisson et le goudron. Des marins de tout le continent s’y
          croisent, et l’on y apprend souvent les nouvelles avant la capitale.
        </p>
        <BookHeading>Hauteroche</BookHeading>
        <p>
          La province des Bretons est une terre de landes et de forêts humides, découpée en petits royaumes qui se surveillent
          les uns les autres. Daguefilante et Haltevoie, les plus puissants, dominent la baie d’Iliaque et son commerce, tandis
          que Camlorn et Évermore poursuivent leurs propres querelles. En voyageant une semaine, vous pouvez donc changer
          plusieurs fois de seigneur, de péage et de blason. Les Bretons ont l’habitude. Ils savent quel duc est fâché avec
          quel autre, et ils gardent dans leurs archives de quoi prouver que le tort vient d’en face.
        </p>
        <p>
          À l’est, le pays se relève et devient la Crevasse, un massif de montagnes à cheval sur la frontière de Bordeciel. Les
          clans qui y vivent n’obéissent ni aux rois bretons ni aux jarls, et les voyageurs prudents font le détour.
        </p>
        <BookHeading>Bordeciel</BookHeading>
        <p>
          C’est le pays des Nordiques, au nord, un pays de montagnes et de longs hivers. Il est partagé en neuf châtelleries,
          et dans chacune c’est un jarl qui rend la justice, lève les hommes et reçoit les plaintes. Blancherive, au milieu des
          plaines, est la plus facile d’accès et la plus commerçante. Vendeaume est l’ancienne capitale, et ses habitants
          n’oublient jamais de vous le rappeler. Quant à Faillaise, au sud-est, elle a la réputation d’une ville où beaucoup
          d’affaires se concluent après la tombée de la nuit.
        </p>
        <p>
          Si un Nordique vous conseille de ne pas prendre la route, écoutez-le, parce que le froid tue chaque hiver plus de
          voyageurs que les loups. Il est d’usage de laisser entrer celui qui frappe à la porte
          pendant une tempête, même si l’on n’aime pas sa tête.
        </p>
      </BookSection>

      <BookSection title="Les terres libres">
        <BookHeading>Lenclume</BookHeading>
        <p>
          La province des Rougegardes se divise en trois pays. Au nord, la côte de la baie d’Iliaque vit de ses ports, dont
          Sentinelle, où l’on trouve des épices, des chevaux et des marchands qui parlent quatre langues. Le centre est occupé
          par le désert de l’Alik’r. On y voyage la nuit pour échapper à la chaleur, et l’on n’y boit pas à n’importe quel
          puits, car chacun appartient à quelqu’un. Demander la permission est la première chose que l’on apprend aux enfants.
        </p>
        <p>
          À l’est enfin, le désert laisse place à des collines sèches puis à des montagnes, qui touchent à la fois Cyrodiil et
          Bordeciel. Après tant de guerres, cette frontière est couverte de fortins. L’Empire en occupe encore quelques-uns, il
          en a abandonné d’autres, et il en existe que les cartes récentes ne mentionnent plus du tout.
        </p>
        <BookHeading>Morrowind</BookHeading>
        <p>
          Le pays des Elfes noirs a connu la pire catastrophe de l’époque. Au début de la Quatrième Ère, le Mont Écarlate, un
          volcan énorme planté au milieu de l’île de Vvardenfell, est entré en éruption et a presque tout détruit autour de
          lui. Il tombe encore de la cendre aujourd’hui. On balaie son seuil le matin, on couvre les puits, et l’on porte un
          foulard sur la bouche dès que le vent se lève.
        </p>
        <p>
          Les survivants ont rebâti ailleurs, sur le continent, et certains sont partis jusqu’à Solstheim, une île froide au
          nord. La province est aussi celle où l’on trouve le plus de ruines dwemers. Beaucoup d’habitants savent où elles se
          trouvent, et quelques-uns savent même y entrer et en ressortir, ce qui leur assure un bon revenu.
        </p>
        <BookHeading>Marais noir</BookHeading>
        <p>
          La terre des Argoniens commence là où les routes s’arrêtent. Ensuite on avance dans l’eau noire, au milieu des
          insectes et des fièvres, sous des arbres dont les racines sont plus hautes qu’un homme. Les plus anciens sont les
          Hist. Les Argoniens les considèrent comme des êtres vivants et pensants, plus vieux que les dieux, et chaque village
          s’organise autour du sien.
        </p>
        <p>
          L’Empire a essayé de s’installer et il a construit des forts. Les garnisons sont tombées malades et l’on a fini par
          rappeler les hommes, de sorte que ces bâtiments s’enfoncent aujourd’hui dans la vase. Les Argoniens, qui respirent
          sous l’eau et ne craignent pas les poisons du marais, n’ont jamais eu besoin de grandes murailles.
        </p>
      </BookSection>

      <BookSection title="Les terres du Domaine">
        <BookHeading>L’Archipel de l’Automne</BookHeading>
        <p>
          Les Hauts-Elfes vivent au large, au sud-ouest du continent, sur des îles où tout paraît entretenu, des vergers
          jusqu’aux tours de verre et de corail. Alinor est la plus belle de leurs villes, à ce que l’on dit. Il est difficile
          de le vérifier, car on n’y admet presque aucun étranger. Ceux qui obtiennent la permission d’y débarquer sont
          accompagnés, on note leurs allées et venues, et ils comprennent vite qu’il vaut mieux ne pas sortir seul. Les récits
          qui circulent ailleurs sur l’Archipel sont donc vieux ou inventés, et les Hauts-Elfes ne prennent pas la peine de les
          corriger.
        </p>
        <BookHeading>Val-Boisé</BookHeading>
        <p>
          C’est une forêt qui couvre toute une province. Certains arbres sont si grands que des villes entières tiennent dans
          leurs branches, et les enfants y apprennent à marcher sur des passerelles. Les Elfes des bois ont juré de ne pas
          blesser cette forêt. Ils ne coupent rien, ils ne cueillent rien, et ils regardent de travers le voyageur qui casse
          une branche pour son feu. Le Thalmor gouverne le pays et tient fermement les ports. À l’intérieur, ses soldats se
          perdent facilement et ils n’aiment pas y rester la nuit.
        </p>
        <BookHeading>Elsweyr</BookHeading>
        <p>
          Le pays des Khajiits en contient deux. Anequina, au nord, est une terre sèche de savanes et de canyons, parcourue par
          des clans de caravaniers. Pelletine, au sud, est humide et verte. On y cultive la canne dont on tire le sucrelune, et
          ses ports l’expédient, ouvertement ou non, vers le reste du continent. Les deux royaumes n’en faisaient qu’un
          jusqu’en 4E 115. Beaucoup de Khajiits regrettent cette époque et voudraient qu’ils se réunissent, ce qui n’arrange
          pas le Domaine.
        </p>
      </BookSection>

      <BookSection title="Voyager">
        <p>
          La plupart des gens ne quittent jamais leur province. Ceux qui le font voyagent en groupe, avec une caravane s’ils le
          peuvent, et ils s’arrêtent avant la nuit. Il faut des papiers pour franchir une frontière impériale, et il en faut
          bien davantage pour entrer dans le Domaine, où l’on examine chaque sceau. Pour l’argent, c’est plus simple. Le
          septim, la pièce d’or de l’Empire, est accepté à peu près partout, même par ceux qui n’aiment pas le visage gravé
          dessus.
        </p>
        <p>
          On se comprend également partout, puisque le tamriélique se parle d’un bout à l’autre du continent. Seulement, chacun
          le parle avec son accent. Un aubergiste saura d’où vous venez avant que vous ayez fini de demander une chambre, et
          selon la région, cela peut changer le prix ou l’accueil.
        </p>
        <RuleBox label="Invention de campagne" title="Compter le temps">
          <p>
            Les jeux ne donnent pas de distances fiables, alors nous avons choisi des durées faciles à retenir. Comptez une
            journée à pied entre un village et la ville voisine, et une à deux semaines pour traverser une province par la
            route. Par la mer, c’est moitié moins si le vent est favorable. Si le groupe coupe à travers champs, doublez le
            temps.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Au-dessus de Nirn">
        <p>
          La nuit, on voit deux lunes. La grande, un peu rousse, s’appelle Masser, et la petite, plus pâle, s’appelle Secunda.
          Tout le monde les regarde pour savoir quand semer ou quand partir en mer, mais elles comptent davantage encore pour
          les Khajiits, car c’est leur phase au moment de la naissance qui décide de la forme qu’aura l’enfant. Les prêtres
          khajiits appellent Ja-Kha’jay le mouvement des deux lunes ensemble. Les savants disent plutôt le Treillis lunaire.
          Pour les premiers, c’est une protection posée autour du monde.
        </p>
        <p>
          Un paysan à qui vous demandez ce que sont les étoiles vous parlera des signes sous lesquels on naît, et vous dira le
          vôtre. Un mage vous répondra que ce sont des trous. D’après lui, notre monde est entouré par Oblivion, le royaume des
          Princes daedriques, et c’est lui que l’on voit quand on regarde le noir entre les étoiles. Les vieux récits
          l’appellent le Vide. Au-delà se trouve Aetherius, un plan immortel rempli de lumière, d’où vient toute la magie. Le
          soleil et les étoiles seraient des ouvertures percées dans Oblivion, par lesquelles cette lumière parvient jusqu’à
          nous.
        </p>
        <p>
          Vous ne connaissez personne qui soit allé vérifier. On trouve pourtant dans les bibliothèques quelques livres qui
          parlent de gens qui ont essayé, et la page <Link href="/univers/histoire">Histoire</Link> leur consacre un passage.
        </p>
      </BookSection>
    </BookPage>
  )
}
