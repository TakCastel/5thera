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
          Imaginez une roue, avec Cyrodiil au milieu et les autres provinces tout autour. Une armée qui va du nord au
          sud est obligée de passer par Cyrodiil, et un marchand de fromages aussi. On s’est donc beaucoup battu pour l’avoir.
        </p>
        <p>
          Voici d’abord la carte en quelques lignes. Ensuite, on part en voyage.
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
                <td>Des jarls, pour ou contre l’Empire</td>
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
          Vous verrez la capitale bien avant d’y arriver. La Cité impériale occupe une île au milieu du lac Rumare, et
          la Tour d’Or Blanc se dresse en son centre. Elle est si haute que les bergers s’en servent pour retrouver leur
          chemin.
        </p>
        <p>
          La Tour est plus vieille que l’Empire. Un peuple d’elfes l’a bâtie, les Ayléides, du temps où les humains
          étaient leurs esclaves.
        </p>
        <p>
          À l’ouest du lac, vous entrez en Colovie. La route monte entre les vignes jusqu’à des villes de garnison comme
          Chorrol et Skingrad. Chaque famille a un enfant à la Légion, et on s’y méfie des gens qui parlent bien.
        </p>
        <p>
          À l’est coule le Niben, un fleuve large et lent. Ses riverains sont plus riches et ils adorent négocier.
          Comptez une heure pour acheter un tapis, thé compris.
        </p>
        <p>
          Tout au nord, Bruma se serre contre les montagnes. Il y neige, on y mange comme en Bordeciel, et la moitié des
          habitants ont un grand-père nordique.
        </p>
        <p>
          Au bout de la route de l’ouest, passé Kvatch, vous trouverez la mer et le port d’Anvil. La ville se lève tôt
          et sent le poisson et le goudron. Des marins de tout le continent y boivent ensemble, et les nouvelles y
          arrivent souvent avant d’atteindre la capitale.
        </p>
        <BookHeading>Hauteroche</BookHeading>
        <p>
          Les Bretons vivent dans un pays de landes et de forêts mouillées, découpé en petits royaumes qui se
          surveillent. Daguefilante et Haltevoie sont les plus puissants et se partagent le commerce de la baie
          d’Iliaque. Camlorn et Évermore ont leurs propres querelles.
        </p>
        <p>
          En une semaine de route, vous changerez trois fois de seigneur et vous paierez trois péages. Le soir, votre
          hôte vous expliquera quel duc est fâché avec quel autre depuis cent ans. Il a même gardé les lettres
          d’insultes.
        </p>
        <p>
          À l’est, la route monte et vous entrez dans la Crevasse, un massif de montagnes à cheval sur Bordeciel. Des
          clans y vivent sans roi ni jarl. Les voyageurs prudents font le détour.
        </p>
        <BookHeading>Bordeciel</BookHeading>
        <p>
          Au nord, les Nordiques ont les montagnes et de très longs hivers. Leur pays est partagé en neuf châtelleries.
          Dans chacune, un seigneur appelé le jarl lève les soldats et rend la justice, souvent en mangeant.
        </p>
        <p>
          Blancherive est posée au milieu des plaines, et tout le commerce y passe. Vendeaume est l’ancienne capitale,
          et ses habitants vous le diront avant de vous dire bonjour. À Faillaise, au sud-est, gardez une main sur votre
          bourse et faites vos affaires avant la nuit.
        </p>
        <p>
          Quand un Nordique vous conseille d’attendre demain pour partir, écoutez-le. Le froid tue plus de voyageurs que
          les loups. Pendant une tempête, on ouvre à tous les gens qui frappent, même quand leur tête ne plaît à
          personne.
        </p>
      </BookSection>

      <BookSection title="Les terres libres">
        <BookHeading>Lenclume</BookHeading>
        <p>
          Chez les Rougegardes, tout commence par la mer. Au nord, les ports de la baie d’Iliaque sentent les épices et
          le cheval. À Sentinelle, le moindre marchand sait vous arnaquer en quatre langues.
        </p>
        <p>
          Derrière la côte s’ouvre le désert de l’Alik’r. On y marche la nuit, à la fraîche, et on dort le jour sous une
          toile. Chaque puits appartient à quelqu’un. Avant de savoir lire, les enfants apprennent à demander la
          permission de boire.
        </p>
        <p>
          À l’est, le sable laisse la place à des collines sèches, puis aux montagnes de la frontière. On s’y est
          tellement battu qu’il y a un fort sur chaque bosse. L’Empire en occupe encore quelques-uns. Il en a abandonné
          d’autres, et les cartes récentes ne les montrent même plus.
        </p>
        <BookHeading>Morrowind</BookHeading>
        <p>
          Les Elfes noirs vivaient autour d’un volcan, le Mont Écarlate, en plein milieu de l’île de Vvardenfell. Au
          début de la Quatrième Ère, il a explosé et presque tout détruit. La cendre tombe encore. Le matin, on balaie
          son seuil. Quand le vent se lève, on couvre le puits et on remonte son foulard sur sa bouche.
        </p>
        <p>
          Les survivants ont rebâti sur le continent, ou plus au nord, sur l’île froide de Solstheim. Sous leurs pieds
          dorment plus de ruines dwemers que partout ailleurs. Dans chaque village, quelqu’un connaît une entrée.
          Payez-lui à boire, et demandez-lui aussi comment on ressort.
        </p>
        <BookHeading>Marais noir</BookHeading>
        <p>
          La route s’arrête, et la terre des Argoniens commence. Vous avancez dans une eau noire, sous des arbres dont
          les racines passent au-dessus de votre tête. Les insectes vous ont déjà trouvé.
        </p>
        <p>
          Les plus vieux de ces arbres s’appellent les Hist. Les Argoniens vous diront qu’ils pensent, et qu’ils étaient
          là avant les dieux. Chaque village vit autour du sien.
        </p>
        <p>
          L’Empire a voulu s’installer et il a bâti des forts. Les soldats ont attrapé les fièvres, on les a rappelés,
          et les forts s’enfoncent doucement dans la vase. Les Argoniens, eux, respirent sous l’eau et les poisons ne
          leur font rien. Ils ont regardé les soldats repartir.
        </p>
      </BookSection>

      <BookSection title="Les terres du Domaine">
        <BookHeading>L’Archipel de l’Automne</BookHeading>
        <p>
          Les Hauts-Elfes habitent des îles au large, au sud-ouest. Les vergers y sont taillés au cordeau et les tours
          sont en verre et en corail. Alinor serait la plus belle ville du monde. Il faudra croire les livres, parce
          qu’on n’y laisse entrer presque personne.
        </p>
        <p>
          Les rares visiteurs ont un guide du matin au soir. Il est charmant et il note tout. Le premier soir, ils
          parlent d’aller se promener seuls, et le guide sourit. Le deuxième soir, ils n’en parlent plus.
        </p>
        <BookHeading>Val-Boisé</BookHeading>
        <p>
          Une seule forêt couvre toute la province. Des villes entières tiennent dans les branches, et les enfants
          apprennent à marcher sur des passerelles. Les Elfes des bois ont juré de ne jamais blesser une plante de cette
          forêt. Si vous cassez une branche pour votre feu, vous dînerez seul.
        </p>
        <p>
          Le Thalmor gouverne et tient les ports. Mais dès que ses soldats s’enfoncent sous les arbres, ils se perdent.
          Alors ils rentrent toujours avant la nuit.
        </p>
        <BookHeading>Elsweyr</BookHeading>
        <p>
          Les Khajiits ont deux pays. Au nord, Anequina est une savane sèche coupée de canyons, et les caravanes la
          traversent en file. Au sud, Pelletine est verte et moite. On y cultive la canne à sucrelune, un sucre magique.
          Il quitte les ports dans des caisses, et ce qui est écrit dessus est rarement vrai.
        </p>
        <p>
          Jusqu’en 4E 115, il y a un peu plus d’un siècle, les deux royaumes n’en faisaient qu’un. Beaucoup de
          Khajiits voudraient les recoller, et le Domaine préférerait qu’ils parlent d’autre chose.
        </p>
      </BookSection>

      <BookSection title="Voyager">
        <p>
          La plupart des gens meurent à une journée de marche de l’endroit où ils sont nés. Les autres voyagent en
          groupe, si possible avec une caravane, et s’arrêtent avant la nuit.
        </p>
        <p>
          Emportez vos papiers pour passer une frontière impériale. Pour le Domaine, emportez-en beaucoup plus, les
          gardes regardent chaque cachet à la lumière. Côté argent, c’est plus simple. On accepte à peu près partout le
          septim, la pièce d’or de l’Empire. Certains marchands la retournent quand même, pour ne pas voir la tête de
          l’empereur.
        </p>
        <p>
          Tout le monde parle le tamriélique, et on se comprend d’un bout à l’autre du continent. Mais votre accent vous
          trahira. L’aubergiste saura d’où vous venez avant la fin de votre phrase, et le prix de la chambre peut
          changer en route.
        </p>
        <RuleBox label="Invention de campagne" title="Compter le temps">
          <p>
            Il faut une journée à pied entre un village et la ville voisine, et une à deux semaines pour traverser une
            province par la route. En bateau, avec un bon vent, comptez deux fois moins. À travers champs, comptez le
            double. Les jeux ne donnent pas de distances fiables, alors nous avons choisi des durées faciles à retenir.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Au-dessus de Nirn">
        <p>
          Levez la tête. Deux lunes brillent au-dessus de Nirn, votre monde. La grande est un peu rousse et s’appelle
          Masser. La petite, plus pâle, s’appelle Secunda. Les paysans les regardent avant de semer, et les marins avant
          de prendre la mer.
        </p>
        <p>
          Pour un Khajiit, elles comptent bien plus. S’il est petit comme un chat ou grand comme un tigre, il le doit
          aux lunes de sa nuit de naissance. Ses prêtres racontent qu’en tournant, elles tissent une grille qui protège
          le monde. Ils appellent cette grille Ja-Kha’jay, et les savants disent le Treillis lunaire.
        </p>
        <p>
          Demandez à un paysan ce que sont les étoiles, il vous dira sous quel signe vous êtes né. Posez la même
          question à un mage, et il vous répondra que ce sont des trous.
        </p>
        <p>
          D’après ce mage, le monde flotte au milieu d’Oblivion, le royaume des Princes daedriques. Le noir de la nuit,
          c’est Oblivion, et les vieux récits l’appellent le Vide. Derrière se trouve Aetherius, un monde de lumière et
          de magie. Le soleil et les étoiles sont des ouvertures, et la lumière d’Aetherius passe au travers.
        </p>
        <p>
          Vous ne connaissez personne qui soit allé vérifier. Quelques vieux livres parlent pourtant de gens qui ont essayé.
          Leur aventure est racontée à la fin de la page <Link href="/univers/histoire">Histoire</Link>.
        </p>
      </BookSection>
    </BookPage>
  )
}
