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
          Tamriel a la forme d’une roue mal taillée. Une province occupe le milieu, Cyrodiil, et les huit autres l’entourent. Presque toutes les grandes routes passent par le centre, et tous les conquérants ont donc commencé par lui.
        </p>
        <p>
          L’Empire des humains gouverne depuis Cyrodiil. Son grand ennemi, le Domaine aldmeri, est le royaume des Hauts-Elfes, au sud-ouest, dirigé par un parti appelé le Thalmor. Ils se sont fait la guerre il y a une soixantaine d’années, et la page <Link href="/univers/histoire">Histoire</Link> vous la raconte en entier.
        </p>
        <p>
          Lisez d’abord la province de votre personnage en touchant son nom dans le tableau. Les autres vous serviront le jour où il y passera.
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
            On voit la capitale bien avant d’y arriver. La Cité impériale couvre une île du lac Rumare, et en son centre se dresse la Tour d’Or Blanc, si haute qu’elle sert de repère aux bergers de toute la plaine. Des elfes, les Ayléides, l’ont bâtie du temps où les humains étaient leurs esclaves.
          </p>
          <p>
            Dans cette tour, des prêtres gardaient les Parchemins des Anciens, les rouleaux qui ont donné leur nom aux jeux vidéo. On y lirait tout le passé et tous les futurs possibles. Chaque lecture abîme pourtant les yeux, et beaucoup de ces prêtres finissent aveugles. À la fin de la dernière guerre, tous les parchemins ont disparu de la bibliothèque. On en a retrouvé une partie, et des prêtres cherchent encore les autres sur les routes.
          </p>
          <p>
            L’ouest, la Colovie, est un pays de vignes et de villes fortifiées comme Chorrol ou Skingrad. Presque chaque famille y a un soldat dans la Légion, l’armée de l’Empire. À l’est, au bord du fleuve Niben, on cultive le riz, on porte des étoffes vives et on se fait tatouer le signe de son dieu.
          </p>
          <p>
            Tout au nord, Bruma est une ville de neige, à moitié nordique. Sur la côte ouest, le port d’Anvil accueille des marins de tout le continent, et les nouvelles y arrivent souvent avant d’atteindre la capitale.
          </p>
        </div>
        <div id="hauteroche" className="scroll-mt-24">
          <BookHeading>Hauteroche</BookHeading>
          <p>
            Il pleut sur la lande, et chaque colline a son château. Les Bretons, des humains aux lointains ancêtres elfes, ont découpé leur pays en petits royaumes rivaux. En une semaine de route, on change trois fois de seigneur et on paie trois péages.
          </p>
          <p>
            Au sud s’étend la baie d’Iliaque, toujours couverte de voiles. Deux ports bretons, Daguefilante et Haltevoie, s’y disputent le commerce. Sur une île au milieu de la baie se dresse la tour Direnni, la plus vieille tour du monde. D’après la légende, les dieux s’y sont réunis pour décider des lois de l’univers.
          </p>
          <p>
            À l’est, les gorges de la Crevasse s’étendent jusqu’en Bordeciel. Des clans y vivent sans roi, avec leurs propres sorcières, et certains attaquent les étrangers. Les caravanes font un détour de trois jours pour les éviter.
          </p>
        </div>
        <div id="bordeciel" className="scroll-mt-24">
          <BookHeading>Bordeciel</BookHeading>
          <p>
            Les Nordiques disent que leur peuple est né du souffle du ciel sur la plus haute montagne de Tamriel, la Gorge du Monde. Un escalier de sept mille marches y monte jusqu’à un monastère. Ses vieux moines, les Grises-Barbes, parlent la langue des dragons, et leur voix est si puissante qu’un seul mot peut déclencher une avalanche. Ils passent donc presque toute leur vie en silence.
          </p>
          <p>
            La province compte neuf châtelleries, chacune gouvernée par un seigneur, le jarl. Il y a quelques décennies, à l’époque du jeu Skyrim, une guerre civile a opposé les jarls fidèles à l’Empire et les jarls rebelles.
          </p>
          <p>
            Blancherive, au milieu des plaines, est la ville des marchands. Vendeaume, à l’est, est la plus vieille ville humaine encore habitée du continent, et le palais des premiers rois y est toujours debout. Faillaise, au sud-est, est la ville des voleurs, et leur guilde s’est longtemps cachée dans ses égouts.
          </p>
          <p>
            L’hiver, le froid tue plus de voyageurs que les loups. Pendant une tempête, la coutume oblige chacun à ouvrir sa porte, même à un ennemi, et à le nourrir jusqu’au retour du calme.
          </p>
        </div>
      </BookSection>

      <BookSection title="Les provinces indépendantes">
        <p>
          Ces trois provinces ont appartenu à l’Empire. Elles se gouvernent maintenant toutes seules, et le Thalmor n’y commande pas non plus.
        </p>
        <div id="lenclume" className="scroll-mt-24">
          <BookHeading>Lenclume</BookHeading>
          <p>
            Les Rougegardes, un peuple humain, sont arrivés par la mer d’un continent englouti. Ils habitent surtout de grands ports. Le plus connu, Sentinelle, donne sur la baie d’Iliaque. Des tours à vent y rafraîchissent les maisons, et l’on vend des épices et des chevaux jusque sur les quais.
          </p>
          <p>
            Derrière la côte commence l’Alik’r, un désert si chaud qu’on y voyage la nuit, en suivant les étoiles. Chaque puits a un propriétaire, et boire sans sa permission est un vol.
          </p>
          <p>
            Après une tempête, on aperçoit parfois entre les dunes les murs dorés de Volenfell. C’était une ville des Dwemers, un peuple d’elfes ingénieurs disparu il y a des milliers d’années. Selon la légende, leur chef avait lancé son marteau vers l’ouest en jurant de s’installer à l’endroit de sa chute, et tout son clan a traversé le continent pour le retrouver.
          </p>
          <p>
            À l’est, des montagnes séparent la province de Cyrodiil. De vieux forts y gardent les cols. L’Empire en occupe encore quelques-uns, et les autres, abandonnés, ont disparu des cartes récentes.
          </p>
        </div>
        <div id="morrowind" className="scroll-mt-24">
          <BookHeading>Morrowind</BookHeading>
          <p>
            Le pays des Elfes noirs sent la cendre. Il y a un peu plus de deux siècles, son grand volcan, le Mont Écarlate, a explosé et ravagé l’île de Vvardenfell. La cendre retombe encore les jours de vent. On couvre alors le puits, on noue un foulard sur sa bouche, et le lendemain toute la rue balaie devant sa porte.
          </p>
          <p>
            Les survivants ont rebâti leurs villes sur le continent, sous l’autorité de familles puissantes, les Grandes Maisons. Les sorciers de la Maison Telvanni habitent des champignons géants. Ils les font pousser par magie pendant des dizaines d’années, jusqu’à ce qu’ils aient la taille d’une tour. D’autres Elfes noirs se sont réfugiés plus au nord, sur l’île glacée de Solstheim.
          </p>
          <p>
            Les Dwemers vivaient surtout ici, et leurs villes souterraines sont encore gardées par des automates. Dans presque chaque village, un ancien en connaît une entrée. Il vous y conduira contre quelques pièces, mais il n’ira pas plus loin que la première salle.
          </p>
        </div>
        <div id="marais-noir" className="scroll-mt-24">
          <BookHeading>Marais noir</BookHeading>
          <p>
            Au sud-est, les routes s’arrêtent au bord de l’eau et l’on continue en barque, sous des arbres énormes. De grandes pyramides de pierre dépassent du marais. Les ancêtres des Argoniens, le peuple lézard, les ont construites puis abandonnées, et on ignore pourquoi.
          </p>
          <p>
            Chaque village entoure un Hist, un arbre très ancien et doué de pensée. Les Argoniens boivent sa sève pour recevoir ses conseils.
          </p>
          <p>
            L’Empire a essayé de s’installer ici, mais la fièvre a décimé ses soldats, et ses forts s’enfoncent dans la vase. Les Argoniens résistent aux maladies et aux poisons. On raconte même que certains voyagent sous le marais dans le ventre de vers géants, et qu’il suffit d’en sortir au bon endroit.
          </p>
        </div>
      </BookSection>

      <BookSection title="Les provinces du Domaine aldmeri">
        <p>
          Le Thalmor gouverne directement les deux premières. En Elsweyr, il a laissé les rois sur leur trône, et il leur dicte les décisions importantes.
        </p>
        <div id="archipel" className="scroll-mt-24">
          <BookHeading>L’Archipel de l’Automne</BookHeading>
          <p>
            Les Hauts-Elfes habitent des îles au large de la côte sud-ouest. Un voyageur a décrit leur capitale, Alinor, comme une ville de verre et d’ailes d’insectes. Ses tours décomposent la lumière du soleil, et ses rues changent de couleur à chaque heure du jour.
          </p>
          <p>
            Au nord de l’île principale s’élevait la Tour de Cristal, la plus grande école de magie du monde. Elle s’est effondrée il y a un peu plus de deux siècles, pendant une invasion de démons, sur les milliers de réfugiés qu’elle abritait. Les Hauts-Elfes portent encore ce deuil, et le Thalmor s’en est servi pour prendre le pouvoir.
          </p>
          <p>
            Il n’accorde presque plus de permis aux étrangers. Les rares visiteurs sont accompagnés du matin au soir par un guide charmant, qui remet ensuite un rapport sur eux.
          </p>
        </div>
        <div id="val-boise" className="scroll-mt-24">
          <BookHeading>Val-Boisé</BookHeading>
          <p>
            Une seule forêt couvre toute la province. Les Elfes des bois y habitent des villes perchées dans des arbres géants, où tout le quartier se balance les jours de vent. Ils ont juré de ne jamais blesser une plante de cette forêt. Leurs maisons sont donc des arbres vivants, que des chanteurs persuadent de pousser dans la bonne forme.
          </p>
          <p>
            Le plus grand de ces arbres, Falinesti, était une capitale ambulante. À chaque saison, il changeait de région en emportant tous ses habitants. Il y a un peu plus de deux siècles, il a pris racine pour la première fois, et on n’a jamais su pourquoi.
          </p>
          <p>
            Le Thalmor tient les ports et les routes, mais ses soldats se perdent dans la forêt. Les fugitifs le savent et s’y cachent. Ils doivent seulement se passer de feu de bois, car les habitants ne pardonnent pas une branche coupée.
          </p>
        </div>
        <div id="elsweyr" className="scroll-mt-24">
          <BookHeading>Elsweyr</BookHeading>
          <p>
            Le pays des Khajiits, le peuple chat, est coupé en deux royaumes. Au nord, Anequina est une savane sèche, sillonnée par les caravanes. Au sud, Pelletine est une jungle, avec des temples où l’on apprend à se battre en imitant la danse des lunes.
          </p>
          <p>
            On y cultive la canne à sucrelune. Pour les Khajiits, ce sucre est de la lumière de lune cristallisée, et ils en mettent dans leurs gâteaux comme dans leurs offrandes. Sur les autres peuples, il agit comme une drogue. L’Empire l’interdit, et il est devenu la marchandise préférée des contrebandiers.
          </p>
          <p>
            Les deux royaumes n’en formaient qu’un il y a un peu plus d’un siècle. Beaucoup de Khajiits voudraient les réunir, et le Thalmor entretient leurs querelles pour l’empêcher.
          </p>
        </div>
      </BookSection>

      <BookSection title="Prendre la route">
        <p>
          Les voyageurs se joignent à une caravane dès qu’ils le peuvent, à cause des bandits et des bêtes, et ils s’arrêtent avant la nuit dans une auberge ou une ferme.
        </p>
        <p>
          Il faut des papiers pour entrer dans l’Empire. Le Domaine en réclame beaucoup plus, et ses gardes grattent les cachets de l’ongle pour repérer les faux.
        </p>
        <p>
          On paie partout avec la pièce d’or de l’Empire, le septim, et l’on parle partout la même langue, le tamriélique. Mais chaque région a son accent, et le vôtre trahit votre pays dès la première phrase.
        </p>
        <RuleBox label="Invention de campagne" title="Combien de temps dure un voyage">
          <p>
            Les jeux vidéo ne disent pas combien de jours séparent les villes. Nous avons donc fixé des durées simples.
          </p>
          <p>
            D’un village à la ville voisine, comptez une journée à pied. Pour traverser une province par la route, comptez une à deux semaines.
          </p>
          <p>
            En bateau, si le vent est bon, on va deux fois plus vite. Si on quitte la route pour passer à travers champs, on met deux fois plus de temps.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Le ciel de Nirn">
        <p>
          Deux lunes éclairent Nirn, le monde dont Tamriel est un continent. Masser est immense et rouge, Secunda petite et blanche. Elles provoquent les marées, et les paysans les consultent avant de semer.
        </p>
        <p>
          Pour les Khajiits, elles sont sacrées, car leur forme décide du corps de chaque nouveau-né. Leurs prêtres enseignent aussi que les deux lunes tissent en tournant une grille autour du monde et le protègent de l’extérieur. Ils l’appellent Ja-Kha’jay, et les savants le Treillis lunaire.
        </p>
        <p>
          Les constellations, comme le Guerrier, la Dame ou l’Ombre, ont chacune leur mois, et l’on naît sous leur signe. Seul le Serpent se déplace dans le ciel, et une naissance sous le Serpent inquiète toute la famille.
        </p>
        <p>
          Le noir entre les étoiles s’appelle le Vide. D’après les mages, il fait partie d’Oblivion, le monde des Princes daedriques, des êtres presque aussi puissants que les dieux et bien plus dangereux.
        </p>
        <p>
          Au-delà brille Aetherius, un monde de lumière. On raconte que le dieu Magnus, l’architecte de Nirn, s’est enfui là-bas avant la fin des travaux en déchirant le ciel. Cette déchirure est le soleil. D’autres esprits l’ont suivi, et les étoiles sont les trous de leur passage. Toute la magie de Nirn tombe par ces ouvertures.
        </p>
        <p>
          De vieux livres parlent de navires volants partis vers cette lumière. Leur histoire termine la page <Link href="/univers/histoire">Histoire</Link>.
        </p>
      </BookSection>
    </BookPage>
  )
}
