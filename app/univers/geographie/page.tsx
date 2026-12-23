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
          Au nord, on marche dans la neige. À l’ouest, dans le sable. Et au sud-ouest, il y a une forêt où les habitants n’ont pas le droit de couper un seul arbre. Tout ça, c’est Tamriel, le continent où se passe la campagne. Il est divisé en neuf provinces, et chacune est le pays d’un peuple. Lisez cette page comme on regarde une carte avant un voyage, et choisissez où votre personnage est né.
        </p>
        <p>
          Pour vous repérer, imaginez une roue. Au milieu, il y a Cyrodiil, la province des Impériaux. Les autres sont autour. Quand on veut traverser le continent, on passe presque toujours par Cyrodiil, et c’est pour ça qu’on s’est tellement battu pour l’avoir.
        </p>
        <p>
          Deux noms vont revenir souvent. Le premier, c’est l’Empire. Des humains le dirigent depuis Cyrodiil, et il gouvernait autrefois presque tout Tamriel, mais beaucoup de provinces l’ont quitté. Le second, c’est le Domaine aldmeri, le royaume des Hauts-Elfes, dans le sud-ouest. Il est gouverné par le Thalmor, un parti qui pense que les elfes devraient commander partout.
        </p>
        <p>
          Il y a une soixantaine d’années, ces deux-là se sont fait la guerre pendant quatre ans. On l’appelle la Grande Guerre. Ils sont en paix depuis, mais ils se détestent toujours.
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
                <td>Des rois et des ducs fidèles à l’Empire</td>
              </tr>
              <tr>
                <td>Bordeciel</td>
                <td>Nord</td>
                <td>Nordiques</td>
                <td>Des seigneurs, les jarls, pour ou contre l’Empire</td>
              </tr>
              <tr>
                <td>Lenclume</td>
                <td>Ouest</td>
                <td>Rougegardes</td>
                <td>Les Rougegardes, qui ont quitté l’Empire</td>
              </tr>
              <tr>
                <td>Morrowind</td>
                <td>Nord-est</td>
                <td>Elfes noirs</td>
                <td>De grandes familles, les Grandes Maisons</td>
              </tr>
              <tr>
                <td>Marais noir</td>
                <td>Sud-est</td>
                <td>Argoniens, le peuple lézard</td>
                <td>Les Argoniens</td>
              </tr>
              <tr>
                <td>Archipel de l’Automne</td>
                <td>Des îles au sud-ouest</td>
                <td>Hauts-Elfes</td>
                <td>Le Domaine aldmeri</td>
              </tr>
              <tr>
                <td>Val-Boisé</td>
                <td>Sud-ouest</td>
                <td>Elfes des bois</td>
                <td>Le Domaine aldmeri</td>
              </tr>
              <tr>
                <td>Elsweyr</td>
                <td>Sud</td>
                <td>Khajiits, le peuple chat</td>
                <td>Deux royaumes qui obéissent souvent au Domaine</td>
              </tr>
            </tbody>
          </table>
        </div>
      </BookSection>

      <BookSection title="Les provinces de l’Empire">
        <BookHeading>Cyrodiil</BookHeading>
        <p>
          C’est le pays des Impériaux et le cœur de l’Empire. Sa capitale s’appelle la Cité impériale. Elle est construite sur une île, au milieu d’un grand lac, le lac Rumare.
        </p>
        <p>
          Au centre de la ville, il y a une tour immense, la Tour d’Or Blanc. On la voit de si loin que les bergers s’en servent pour retrouver leur chemin. Elle est plus vieille que l’Empire. Ce sont des elfes qui l’ont construite, les Ayléides, à l’époque où les humains étaient leurs esclaves.
        </p>
        <p>
          La région à l’ouest du lac s’appelle la Colovie. C’est la campagne, avec des vignes et des villes fortifiées comme Chorrol et Skingrad. Les gens y sont directs, et dans presque chaque famille, quelqu’un s’est engagé dans la Légion, l’armée de l’Empire.
        </p>
        <p>
          À l’est du lac coule un grand fleuve, le Niben. Ceux qui vivent au bord sont plus riches, et ils adorent le commerce. Si vous voulez leur acheter un tapis, prévoyez une heure, parce qu’ils vont d’abord vous offrir le thé.
        </p>
        <p>
          Tout au nord, il y a Bruma, une ville de montagne où il neige souvent. La frontière de Bordeciel est juste à côté, et la moitié des habitants ont un grand-père nordique. À l’autre bout du pays, au bord de la mer, il y a le port d’Anvil. Des marins de tout le continent s’y arrêtent, donc on y apprend souvent les nouvelles avant la capitale.
        </p>
        <BookHeading>Hauteroche</BookHeading>
        <p>
          C’est le pays des Bretons, au nord-ouest. Il y pleut beaucoup, et on y trouve surtout de la lande et des forêts.
        </p>
        <p>
          Hauteroche est découpée en petits royaumes qui se surveillent les uns les autres. Les deux plus puissants sont Daguefilante et Haltevoie. Ce sont deux ports de la baie d’Iliaque, une grande baie entre Hauteroche et Lenclume, et ils se partagent presque tout son commerce.
        </p>
        <p>
          Pour un voyageur, tous ces royaumes sont un peu pénibles. En une semaine de route, on change trois fois de seigneur et on paie trois péages. Et le soir, l’aubergiste vous explique quel duc est fâché avec quel autre, et depuis combien de temps.
        </p>
        <p>
          À l’est, le pays devient montagneux. Cette région s’appelle la Crevasse, et une partie se trouve de l’autre côté de la frontière, en Bordeciel. Des clans y vivent sans obéir à aucun roi. Certains attaquent les étrangers, alors les voyageurs prudents font le détour.
        </p>
        <BookHeading>Bordeciel</BookHeading>
        <p>
          C’est le pays des Nordiques, tout au nord, et c’est là que se passe le jeu Skyrim. Il y a de hautes montagnes et l’hiver dure très longtemps.
        </p>
        <p>
          Bordeciel est partagée en neuf régions, les châtelleries. Chacune a son seigneur, qu’on appelle le jarl. C’est lui qui rassemble les soldats et qui rend la justice. Il y a quelques décennies, une guerre civile a coupé le pays en deux. Certains jarls voulaient rester dans l’Empire et les autres voulaient en sortir.
        </p>
        <p>
          La ville de Blancherive est au milieu des plaines, et tout le commerce passe par là. Vendeaume est l’ancienne capitale, et ses habitants en sont très fiers. À Faillaise, au sud-est, il y a beaucoup de voleurs, donc surveillez votre bourse.
        </p>
        <p>
          Si un Nordique vous dit d’attendre le lendemain pour partir, écoutez-le. Là-bas, le froid tue plus de voyageurs que les loups. Les habitants ont d’ailleurs une règle : pendant une tempête, on ouvre sa porte à tous ceux qui frappent, même à ceux qu’on n’aime pas.
        </p>
      </BookSection>

      <BookSection title="Les provinces indépendantes">
        <p>
          Trois provinces n’obéissent ni à l’Empire ni aux Hauts-Elfes. Elles ont fait partie de l’Empire autrefois, et elles l’ont quitté.
        </p>
        <BookHeading>Lenclume</BookHeading>
        <p>
          C’est le pays des Rougegardes, à l’ouest. Presque tout le monde habite sur la côte, dans de grands ports. Le plus connu est Sentinelle, au nord, au bord de la baie d’Iliaque. On y vend des épices et des chevaux, et ses marchands sont redoutables.
        </p>
        <p>
          Derrière la côte commence un grand désert, l’Alik’r. Il y fait si chaud qu’on marche la nuit et qu’on dort le jour, sous une toile. L’eau y est rare et chaque puits appartient à quelqu’un. Les enfants apprennent donc très tôt à demander la permission avant de boire.
        </p>
        <p>
          À l’est, des montagnes séparent Lenclume de Cyrodiil. On s’est beaucoup battu à cet endroit, et il y a de vieux forts un peu partout. L’Empire en utilise encore quelques-uns. Les autres sont abandonnés, et on ne les trouve même plus sur les cartes récentes.
        </p>
        <BookHeading>Morrowind</BookHeading>
        <p>
          C’est le pays des Elfes noirs, au nord-est. Beaucoup vivaient sur une île, Vvardenfell, autour d’un volcan qu’on appelle le Mont Écarlate. Il y a un peu plus de deux siècles, ce volcan a explosé et il a presque tout détruit.
        </p>
        <p>
          La cendre retombe encore aujourd’hui. Le matin, on balaie devant sa porte. Quand le vent se lève, on couvre le puits et on se met un foulard sur la bouche. Beaucoup d’habitants sont partis, et certains vivent maintenant à Solstheim, une île froide plus au nord. Ceux qui sont restés ont reconstruit leurs villes sur le continent.
        </p>
        <p>
          Morrowind est aussi connue pour ses ruines dwemers. Les Dwemers étaient un peuple d’elfes très doués pour fabriquer des machines. Ils vivaient sous terre et ils ont tous disparu il y a des milliers d’années. Dans presque chaque village, quelqu’un connaît l’entrée d’une de leurs villes. Si vous lui offrez un verre, il vous la montrera. Pensez à lui demander aussi comment on en ressort.
        </p>
        <BookHeading>Marais noir</BookHeading>
        <p>
          C’est le pays des Argoniens, le peuple lézard, au sud-est. Il n’y a presque pas de routes. On avance dans l’eau, sous des arbres énormes, au milieu des insectes.
        </p>
        <p>
          Les plus vieux de ces arbres s’appellent les Hist. Les Argoniens disent qu’ils pensent et qu’ils leur parlent. Chaque village est construit autour du sien.
        </p>
        <p>
          L’Empire a essayé de s’installer là-bas et il y a bâti des forts. Mais les soldats sont tombés malades les uns après les autres, et il a fallu les faire rentrer. Leurs forts s’enfoncent maintenant dans la boue. Les Argoniens, eux, vivent très bien ici. Ils respirent sous l’eau et les poisons ne leur font rien.
        </p>
      </BookSection>

      <BookSection title="Les provinces du Domaine aldmeri">
        <p>
          Dans ces trois provinces, c’est le Thalmor qui commande. En Elsweyr, il laisse les rois sur leur trône, mais ils l’écoutent beaucoup.
        </p>
        <BookHeading>L’Archipel de l’Automne</BookHeading>
        <p>
          Ce sont les îles des Hauts-Elfes, au large de la côte sud-ouest. On raconte que tout y est magnifique, avec des jardins parfaits et des tours en verre et en corail. La capitale s’appelle Alinor, et ce serait la plus belle ville du monde.
        </p>
        <p>
          C’est difficile à vérifier, parce que le Thalmor ne laisse entrer presque aucun étranger. Ceux qui y arrivent ont un guide avec eux du matin au soir. Il est charmant, et il note tout ce qu’ils disent. S’ils demandent à se promener seuls, il sourit et il ne répond pas.
        </p>
        <BookHeading>Val-Boisé</BookHeading>
        <p>
          C’est le pays des Elfes des bois. Une immense forêt couvre toute la province, et des villes entières sont construites dans les arbres.
        </p>
        <p>
          Il y a très longtemps, les Elfes des bois ont juré de ne jamais faire de mal aux plantes de cette forêt. Si vous coupez une branche pour allumer un feu, ils le prendront très mal.
        </p>
        <p>
          Le Thalmor gouverne le pays depuis les ports. Mais ses soldats ne connaissent pas la forêt et ils s’y perdent. Ceux qui veulent leur échapper savent donc où se cacher.
        </p>
        <BookHeading>Elsweyr</BookHeading>
        <p>
          C’est le pays des Khajiits, le peuple chat, au sud. Il est partagé en deux royaumes. Au nord, Anequina est une région sèche, avec de la savane et des canyons, que les marchands traversent en caravane.
        </p>
        <p>
          Au sud, Pelletine est chaude et humide. On y cultive une canne dont on tire le sucrelune, un sucre un peu magique que les Khajiits adorent. L’Empire l’interdit, alors on le fait sortir du pays en cachette, dans des caisses où il est écrit autre chose.
        </p>
        <p>
          Jusqu’à il y a un peu plus d’un siècle, les deux royaumes n’en faisaient qu’un. Beaucoup de Khajiits aimeraient les réunir. Le Thalmor n’en a pas envie, parce qu’il est plus facile de commander deux petits royaumes qu’un grand.
        </p>
      </BookSection>

      <BookSection title="Comment on voyage">
        <p>
          La plupart des gens passent toute leur vie près du village où ils sont nés. Ceux qui voyagent évitent de partir seuls, à cause des bandits et des bêtes. Ils se joignent à une caravane quand ils peuvent, et ils s’arrêtent avant la nuit.
        </p>
        <p>
          Pour passer la frontière de l’Empire, il faut montrer des papiers. Pour entrer dans le Domaine, il en faut beaucoup plus, et les gardes regardent chaque cachet de près.
        </p>
        <p>
          Pour payer, c’est simple. La pièce d’or de l’Empire s’appelle le septim, et on l’accepte à peu près partout, même chez ceux qui n’aiment pas l’Empire.
        </p>
        <p>
          Pour parler, c’est simple aussi, parce que tout Tamriel partage une langue commune, le tamriélique. Par contre, chaque région a son accent. Dès que votre personnage ouvre la bouche, les gens devinent d’où il vient, et ça peut changer la façon dont on le traite.
        </p>
        <RuleBox label="Invention de campagne" title="Combien de temps dure un voyage">
          <p>
            Les jeux vidéo ne donnent pas de vraies distances, alors nous avons choisi des durées faciles à retenir.
          </p>
          <p>
            D’un village à la ville voisine, comptez une journée à pied. Pour traverser une province par la route, comptez une à deux semaines.
          </p>
          <p>
            En bateau, si le vent est bon, on va deux fois plus vite. Si on quitte la route pour passer à travers champs, on met deux fois plus de temps.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Ce qu’il y a dans le ciel">
        <p>
          Le monde où se trouve Tamriel s’appelle Nirn. Il a deux lunes. La grande est un peu rousse et s’appelle Masser. La petite est plus pâle et s’appelle Secunda. Tout le monde les connaît, et les paysans comme les marins les regardent pour savoir quand semer ou prendre la mer.
        </p>
        <p>
          Pour les Khajiits, elles sont sacrées. Selon la forme des lunes la nuit de sa naissance, un Khajiit devient petit comme un chat ou grand comme un tigre. Leurs prêtres disent aussi que les deux lunes protègent le monde en tournant autour, comme si elles tissaient une grille. Ils l’appellent Ja-Kha’jay. Les savants, eux, disent le Treillis lunaire.
        </p>
        <p>
          Le noir entre les étoiles s’appelle le Vide. D’après les mages, il fait partie d’Oblivion, un autre monde où vivent des êtres très puissants, les Princes daedriques. On peut les voir comme des dieux dont il vaut mieux se méfier.
        </p>
        <p>
          Derrière le Vide, il y aurait encore un autre monde, Aetherius, fait de lumière et de magie. Les mages pensent que le soleil et les étoiles sont des trous dans le ciel, et que la lumière d’Aetherius passe au travers. C’est de là que viendrait toute la magie de Nirn.
        </p>
        <p>
          Votre personnage ne connaît personne qui soit allé vérifier. Pourtant, d’après de vieux livres, des gens ont essayé de voyager jusque là-haut. Leur histoire est racontée à la fin de la page <Link href="/univers/histoire">Histoire</Link>.
        </p>
      </BookSection>
    </BookPage>
  )
}
