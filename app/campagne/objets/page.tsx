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
        subtitle="Une carte recopiée en cachette, un cristal qui chante dans le noir, un navire qui attend son équipage depuis des milliers d’années."
      />

      <BookSection title="L’essentiel">
        <p>
          Cette page présente les objets importants de la campagne, dans l’ordre où les personnages les trouvent. Pour chacun, on vous dit ce que c’est, à quoi il sert, et ce qui se passe si le groupe le perd.
        </p>
        <p>
          Voici l’histoire en deux mots, pour comprendre pourquoi tout le monde court après ces objets. Le Thalmor, le parti qui gouverne les Hauts-Elfes, reconstruit en secret un géant de métal, le Numidium. Rien ne l’arrête, sauf la lumière de Masser, la plus grande des deux lunes. Sur Masser, il y a une très vieille machine, le Pylône d’Aetherius, qui peut l’arrêter pour de bon. Les personnages vont construire un navire volant pour y aller.
        </p>
        <p>
          Le chef du chantier s’appelle <Pnj slug="archmage-vaelion-sul">Vaelion Sul</Pnj>. C’est un mage haut-elfe et le grand méchant de la campagne. Il veut aller sur la lune lui aussi, pour se servir de cette machine à sa façon.
        </p>
        <p>
          Beaucoup de ces objets ont été fabriqués par les Dwemers. C’était un peuple d’ingénieurs, et il a disparu il y a des milliers d’années. On trouve encore leurs machines dans de vieilles ruines.
        </p>
      </BookSection>

      <BookSection title="Les papiers de la prison">
        <p>
          La campagne commence à Fort Brisegrès, une prison de l’Empire. Les personnages y sont enfermés, et ils s’évadent pendant que le Thalmor attaque. Ils peuvent emporter plusieurs papiers. Une contrebandière qui s’évade avec eux en a aussi un sur elle.
        </p>

        <BookHeading>Le dossier d’Ammar</BookHeading>
        <p>
          <Pnj slug="ammar-al-rihad">Ammar al-Rihad</Pnj> tenait les comptes d’un marchand. Il a découvert que le Thalmor achetait des quantités de vieilles machines dwemers. Il a volé trois feuilles qui le prouvent et il les a données à l’Empire. L’Empire a eu peur d’une nouvelle guerre, et il a tout caché à Fort Brisegrès, Ammar et ses papiers.
        </p>
        <p>
          Ces trois feuilles sont rangées dans un étui en cuir plat, assez petit pour se glisser sous une chemise. Dans toute la campagne, on l’appelle « le dossier ». Il est fermé par un cachet de cire qui montre trois plumes autour d’un œil. C’est la marque des hommes du Thalmor qui travaillent en secret au géant de métal. Décrivez bien ce dessin, les joueurs vont le revoir plusieurs fois.
        </p>
        <p>
          La première feuille est une longue liste d’achats. On y lit que des centaines de pièces de machines ont été livrées sur un chantier près d’Alinor, la capitale des Hauts-Elfes.
        </p>
        <p>
          La deuxième est une carte. Elle mène à l’Airain creux, une ruine dwemer dans la montagne, où les personnages iront au scénario 6. Elle est pleine de chiffres et de signes, et il faudra trouver quelqu’un de savant pour la lire.
        </p>
        <p>
          La troisième est un ordre signé Vaelion Sul. Il demande de faire taire tous ceux qui ont lu ces comptes. Les personnages en font maintenant partie.
        </p>
        <p>
          Le groupe peut prendre le dossier au scénario 1, <Link href={scenarioHref('act-i/prison-escape')}>La Nuit où Brisegrès brûla</Link>. Ensuite, s’il le montre à quelqu’un que cette affaire inquiète, il a +2 au jet de Discours.
        </p>

        <BookHeading>La copie de la carte</BookHeading>
        <p>
          <Pnj slug="srifa">S’rifa</Pnj> est une contrebandière khajiite, donc une femme-chat, enfermée dans la cellule d’en face. Trois semaines avant l’attaque, elle se promenait la nuit dans le fort et elle est tombée sur le dossier. Elle a décollé le cachet, elle a vu une carte, et elle a pensé à un trésor. Elle l’a recopiée en vitesse, avec le dessin des trois plumes, puis elle a recollé la cire. La copie est cousue dans sa veste.
        </p>
        <p>
          Cette copie vous sert de roue de secours. Si le groupe n’a pas le dossier, elle suffit pour trouver l’Airain creux et l’aventure continue. Par contre, elle ne prouve rien, parce que n’importe qui aurait pu la dessiner.
        </p>
        <p>
          Si les personnages en ont besoin, S’rifa la leur donne au scénario 2 ou 3, en échange d’un service. S’ils se sont évadés sans elle, ou s’ils l’ont fâchée en route, elle la vend à <Pnj slug="riven-sloane">Riven Sloane</Pnj>, un faussaire. Il est à Puits-Maigre, le village où le groupe se réfugie au scénario 3, et il leur donne la carte.
        </p>
        <p>
          Il y a une conséquence. Si le Thalmor récupère le dossier, il voit que la cire a été recollée. Il comprend que quelqu’un a fait une copie, et il se met à la chercher.
        </p>

        <BookHeading>La lettre du conseiller Daro</BookHeading>
        <p>
          <Pnj slug="councilor-vicentius-daro">Vicentius Daro</Pnj> est un homme très puissant à la capitale de l’Empire. C’est lui qui a fait enfermer Ammar. Dans cette lettre, il ordonne au <Pnj slug="captain-rorik-varo">capitaine Rorik Varo</Pnj>, le commandant de la prison, de le cacher et de se taire. Elle prouve donc que l’Empire savait tout.
        </p>
        <p>
          On la trouve au scénario 1, dans le bureau de Varo. Si les personnages arrivent à convaincre le capitaine qu’ils sont innocents, il la leur donne. Sinon, ils peuvent la voler. Dans les deux cas, ils doivent passer avant que la tour s’écroule.
        </p>
        <p>
          Elle servira au scénario 8, quand le groupe cherchera des alliés à la capitale. Daro n’a pas envie qu’on la lise. Si le groupe la lui montre, il a +2 pour le convaincre, et s’il la lui rend, Daro accepte sans jet. Elle donne aussi +2 avec la <Pnj slug="legate-serena-aquilios">légate Serena Aquilios</Pnj>, une générale à qui il avait tout caché.
        </p>

        <BookHeading>La moitié d’un petit bâton en os</BookHeading>
        <p>
          C’est un petit bâton en os fendu en deux dans la longueur. Il tient dans une manche. Les caravaniers s’en servent entre eux pour se reconnaître : chacun garde une moitié, et si les deux morceaux s’emboîtent, on sait qu’on parle à un ami.
        </p>
        <p>
          Cette moitié-là appartient à Ammar. Si les personnages l’ont sauvé, il la leur donne au scénario 3. Si les soldats l’emmènent, il la laisse tomber devant eux.
        </p>
        <p>
          L’autre moitié est en ville. À l’acte II, les joueurs choisissent d’aller voir <Pnj slug="archivist-celinne-fairmont">Celinne Fairmont</Pnj>, une archiviste, ou <Pnj slug="factor-salim-jarin">Salim Jarin</Pnj>, un marchand. Ce sont deux amis d’Ammar, et ils savent lire la carte. La personne qu’ils vont voir a l’autre moitié. Si le groupe montre la sienne, il a +2 à son premier jet de Discours avec elle.
        </p>
        <p>
          Dites aux joueurs de bien garder ce petit bâton. Si Ammar est vivant à la fin de la campagne, il viendra le rechercher.
        </p>
      </BookSection>

      <BookSection title="Les objets trouvés dans l’Airain creux">
        <p>
          L’Airain creux est la ruine dwemer où mène la carte du dossier. Les personnages l’explorent au scénario 6. Tout au fond, il y a un atelier où les Dwemers construisaient un navire volant pour aller sur la lune. Le groupe y trouve trois objets.
        </p>
        <p>
          Quand il ressort, au scénario 7, des mercenaires l’attendent. Leur chef, le <Pnj slug="mercenary-captain-cassian-vel">capitaine Cassian Vel</Pnj>, est payé par le Thalmor pour lui prendre la tablette et le petit cristal bleu. Il est donc possible que le groupe les perde, et c’est prévu.
        </p>
        <BookHeading>La tablette avec les plans du navire</BookHeading>
        <p>
          C’est une plaque de métal large comme un plateau. Les plans du navire volant sont gravés dessus. Dans un coin, on voit aussi la route à suivre pour aller jusqu’à Masser.
        </p>
        <p>
          Elle est très lourde et il faut la porter sur le dos. Le personnage qui s’en charge a -2 en Athlétisme et en Furtivité.
        </p>
        <p>
          On peut en faire une copie. Il suffit de poser une feuille dessus et de frotter avec du fusain. Ça prend une demi-heure et il n’y a pas de jet à faire.
        </p>
        <p>
          Si les personnages la sortent de son cadre en forçant, un coin peut casser. Il leur manquera alors un bout de la route, et le savant Irius Quill aura plus de mal à la calculer au scénario 10.
        </p>
        <p>
          Si le groupe perd la tablette, l’aventure continue. Le journal des ingénieurs, juste en dessous, suffit pour construire le navire. Pour la route, une carte du ciel trouvée au scénario 11 fera l’affaire.
        </p>
        <p>
          Mais si le Thalmor a la tablette, ou une copie avec la route, Vaelion saura où se poser sur la lune. Pendant la bataille du scénario 14, c’est lui qui agira le premier.
        </p>

        <BookHeading>Le journal des ingénieurs</BookHeading>
        <p>
          C’est un carnet dont les pages sont en métal, tenues par un anneau. Plusieurs ingénieurs dwemers y ont écrit comment marche leur navire. Ils expliquent qu’il vole grâce à l’éthérium, un cristal bleu plein d’énergie. La magie ordinaire monte et descend comme une marée, alors que l’éthérium donne toujours la même force.
        </p>
        <p>
          On y lit aussi qu’il faut partir quand les deux lunes n’en font qu’une. Ça veut dire le soir où la petite lune passe juste devant la grande. À l’acte III, c’est cette phrase qui fixera le jour du départ.
        </p>
        <p>
          Si un personnage passe une soirée à l’étudier, le journal donne +2 à un jet qui concerne le navire ou le Vide, le grand espace noir entre le monde et les lunes. On peut s’en servir une fois par scénario.
        </p>
        <p>
          Personne n’a parlé de ce journal à Cassian, donc il ne le cherche pas. Quoi qu’il arrive, le groupe le garde.
        </p>

        <BookHeading>Le petit cristal bleu</BookHeading>
        <p>
          C’est un morceau d’éthérium froid, pas plus gros qu’un pouce. Dans la campagne, on l’appelle « le fragment ». Il vibre, et il fait une note si basse qu’on la sent dans les dents avant de l’entendre. Les Dwemers s’en servaient pour faire marcher toute la ruine.
        </p>
        <p>
          C’est surtout la clé du Pylône, la machine qui se trouve sur Masser. Il est donc indispensable. Les joueurs voudront peut-être s’en servir pour faire voler leur navire. Il est trop petit pour ça, et il leur faudra une pierre beaucoup plus grosse.
        </p>
        <p>
          Quand on s’approche d’une machine dwemer qui marche encore, sa note devient plus aiguë. Le personnage qui le porte a +2 en Perception pour repérer ces machines. L’ennui, c’est qu’elles l’entendent aussi, et elles attaquent ce personnage en premier.
        </p>
        <p>
          D’autres peuvent l’entendre. <Pnj slug="mercenary-mage-linneve">Linneve</Pnj>, la mage qui accompagne Cassian, le remarque à moins de dix pas. Plus tard, le groupe le rangera dans un coffret doublé de plomb, au bastion, la forteresse où il construit son navire.
        </p>
        <p>
          Si les mercenaires le prennent au scénario 7, le groupe a une nuit pour le leur reprendre. S’il n’y arrive pas, le Thalmor l’envoie à Anvil, un port de l’Empire. Le groupe y va au scénario 9 et il le récupère à coup sûr.
        </p>

        <BookHeading>Les ordres du capitaine Cassian</BookHeading>
        <p>
          Cassian garde une lettre dans la poche de sa veste. Elle lui demande de rapporter la tablette et le cristal, et de tuer tous les témoins. Il n’a pas l’intention d’obéir à cette partie-là. Les personnages peuvent la lui voler, ou la trouver sur lui après un combat.
        </p>
        <p>
          Elle est signée V. S., pour Vaelion Sul, et elle finit par sa phrase préférée : « Le ciel n’attend pas les empires. » Lisez-la lentement aux joueurs, parce qu’ils l’entendront de sa bouche au scénario 9. À la capitale, au scénario 8, cette lettre donne +2 pour convaincre la légate Serena, ou l’espionne <Pnj slug="whisper-agent-silene-noct">Silene Noct</Pnj>.
        </p>
      </BookSection>

      <BookSection title="Ce qu’il faut pour construire le navire">
        <p>
          À l’acte III, les personnages font construire leur navire volant, l’Espoir de Cyrodiil. Ils ont les plans, mais il leur manque une pierre pour le faire voler, puis trois pièces très rares.
        </p>
        <BookHeading>La grosse pierre d’Anvil</BookHeading>
        <p>
          C’est un bloc d’éthérium gros comme une tête, le même cristal que le fragment. Dans sa caisse, il faut être deux pour le porter. On l’installe au milieu du navire et il le fait voler. C’est pour ça qu’on l’appelle aussi « le cœur ».
        </p>
        <p>
          Vaelion l’avait acheté pour son propre navire. Mais la douane d’Anvil a saisi la caisse par hasard et elle l’a mise dans un entrepôt. Au scénario 9, <Link href={scenarioHref('act-iii/storm-over-cyrodiil')}>Tempête sur Cyrodiil</Link>, le groupe vient la chercher, et la flotte des Hauts-Elfes attaque la ville pour la reprendre.
        </p>
        <p>
          Rassurez-vous, le groupe repart toujours avec la pierre. Ce qui change, c’est son état. Elle est intacte si les personnages arrêtent les voleurs à l’entrepôt, ou s’ils coulent leur chaloupe dans le port. Si la chaloupe s’échappe, l’orage la retourne un peu plus loin. Des pêcheurs rapportent la pierre, mais elle est fêlée, et le navire aura un défaut.
        </p>
        <p>
          Ces défauts s’appellent des avaries. Chacune rend le navire un peu moins solide. On vous explique comment les compter un peu plus bas.
        </p>

        <BookHeading>Les trois pièces à rapporter au chantier</BookHeading>
        <p>
          Au scénario 11, <Link href={scenarioHref('act-iii/dawn-of-cyrodiil')}>L’Espoir de Cyrodiil</Link>, il manque trois pièces que plus personne ne sait fabriquer. Le groupe doit aller les chercher une par une. Pendant ce temps, un saboteur payé par le Thalmor abîme le navire au chantier.
        </p>
        <div className="table-wrap">
          <table className="stat-table">
            <thead>
              <tr>
                <th>Pièce</th>
                <th>Où la trouver</th>
                <th>À quoi elle sert</th>
                <th>Ce qui peut lui arriver</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <strong>Bride d’éthérium</strong>
                </td>
                <td>À Vilverin, une vieille ruine elfique près de la capitale, où l’Empire a un dépôt</td>
                <td>Elle empêche la grosse pierre de s’emballer</td>
                <td>Rien, si le groupe va la chercher lui-même</td>
              </tr>
              <tr>
                <td>
                  <strong>Carte du ciel</strong>
                </td>
                <td>Dans une bibliothèque hantée, sous la capitale</td>
                <td>Elle montre la route de Masser</td>
                <td>Elle se déchire si on se bat pour l’avoir, et le navire sera plus dur à piloter au scénario 12</td>
              </tr>
              <tr>
                <td>
                  <strong>Plaques de verre de garde</strong>
                </td>
                <td>Dans un abri du Marais noir, que des soldats du Thalmor sont en train de vider</td>
                <td>Ce verre magique garde l’air et la chaleur autour du navire</td>
                <td>S’il en manque, ou si l’une d’elles est fêlée, le navire a une avarie</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          Si le groupe refuse d’aller chercher une pièce, quelqu’un d’autre y va à sa place. Elle arrive en mauvais état, et ça compte aussi pour une avarie.
        </p>
        <p>
          Il faut six plaques de verre. Celles que le Thalmor emporte vont sur le navire de Vaelion, et une seule suffit pour qu’il tire deux fois sur les personnages au scénario 14, au lieu d’une.
        </p>

        <BookHeading>L’Espoir de Cyrodiil</BookHeading>
        <p>
          C’est le navire du groupe. Les Dwemers en avaient construit la coque, et elle dormait depuis deux siècles dans un hangar de l’Empire, au bord du lac Rumare. Personne ne savait ce que c’était. Les artisans l’ont reconnue grâce aux plans de l’Airain creux, et ils l’ont transportée en morceaux jusqu’au bastion.
        </p>
        <p>
          Ils l’ont réparée avec du vieux laiton et du bois si neuf qu’il sent encore la résine. Le pont est étroit, et tout vibre quand on accélère. Une quinzaine de personnes peuvent monter à bord, avec peu de bagages.
        </p>
        <p>
          La solidité du navire se compte en points, qu’on appelle la Coque. Elle commence à 6, et chaque avarie lui enlève 1 point. Le saboteur en cause peut-être quelques-unes que personne n’a vues, et vous les annoncez au décollage. Dites aux joueurs combien il en reste, et rappelez-leur qu’il en faut au moins 2 pour rentrer chez eux. Au scénario 12, <Link href={scenarioHref('act-iii/course-to-the-stars')}>Cap sur les étoiles</Link>, vous verrez comment ils peuvent la protéger pendant le voyage, et ce qui se passe si elle tombe à 0.
        </p>
      </BookSection>

      <BookSection title="Ce qui les attend sur la lune">
        <BookHeading>Le Pylône d’Aetherius</BookHeading>
        <p>
          C’est la vieille machine que tout le monde veut atteindre. Imaginez une grande colonne de cristal et de métal, dans une salle ronde creusée sous la surface de Masser. Des mages l’ont construite il y a des milliers d’années, et on a oublié leurs noms. Autrefois, l’Empire envoyait des explorateurs dans le ciel, les Mananautes. Dans leurs carnets, ils l’appelaient la Clé du Treillis.
        </p>
        <p>
          Voici à quoi elle sert. Dans cet univers, le monde pourrait avoir plusieurs histoires différentes en même temps. Ce sont les deux lunes qui l’obligent à n’en garder qu’une seule, et le Pylône commande les lunes. Avec lui, on peut donc choisir une autre histoire. C’est ce que veut faire Vaelion. Il en a trouvé une où l’Empire n’a jamais existé.
        </p>
        <p>
          Le Pylône peut aussi arrêter le Numidium, et c’est ce qui intéresse les personnages. Le géant n’existe que là où plusieurs histoires se mélangent, et les lunes n’en laissent qu’une. Si les joueurs demandent d’où vient ce lien, racontez-leur la légende. Le géant a été conçu pour marcher avec le cœur d’un dieu mort, Lorkhan, et les lunes seraient ce qui reste de ce dieu.
        </p>
        <p>
          Au scénario 14, <Link href={scenarioHref('act-iv/the-aetherius-pylon')}>La Lumière du Pylône</Link>, les personnages posent le fragment dans la colonne et ils réveillent la machine. Le géant s’arrête, mais seulement jusqu’au lever du jour.
        </p>
        <p>
          Il leur reste donc une nuit pour trouver mieux. C’est le scénario 15, <Link href={scenarioHref('act-iv/resolution-activation-or-failure')}>Le Prix de l’aube</Link>. Ils ont deux solutions, et chacune coûte cher. Expliquez bien les deux aux joueurs avant qu’ils choisissent.
        </p>
        <p>
          <strong>Détruire le Pylône.</strong> Le géant se brise, et le fragment aussi. Mais les lunes se dérèglent, la mer noie des ports, et la magie reste faible dans le monde entier pendant des années.
        </p>
        <p>
          <strong>Changer son réglage.</strong> La machine démonte le géant petit à petit, et personne n’en souffre en bas. Le fragment reste en place. Mais il faut que quelqu’un s’assoie dans le siège de pierre, au pied de la colonne, et qu’il y passe sa vie. Une pilote khajiite, Jazhira, l’a fait il y a des siècles, et son corps y est encore.
        </p>

        <BookHeading>Le navire de Vaelion</BookHeading>
        <p>
          Les Oiseaux du soleil sont des navires volants que les elfes ont construits il y a des milliers d’années. Vaelion en a retrouvé un dans une ruine et il l’a remis en état. De loin, il est magnifique, avec des dorures partout. De près, on voit que le bois est pourri depuis longtemps.
        </p>
        <p>
          Comme les personnages ont pris la grosse pierre d’Anvil, ce navire n’a plus rien pour voler. Vaelion le porte jusqu’à la lune avec sa propre magie. Il arrive donc épuisé, et c’est une chance pour le groupe.
        </p>
        <p>
          Pendant la bataille du scénario 14, le navire tire une fois sur la salle du Pylône, ou deux fois si le Thalmor a emporté du verre de garde. L’Espoir de Cyrodiil peut se mettre devant pour protéger les personnages. Il perd alors 2 points de Coque à chaque tir.
        </p>
        <RuleBox label="Canon" title="Les vrais Oiseaux du soleil">
          <p>
            Les Oiseaux du soleil et les Mananautes existent vraiment dans les jeux Elder Scrolls. Par contre, l’idée qu’un de ces navires vole encore à l’époque où se passe la campagne, la Quatrième Ère, est inventée.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Le géant de métal">
        <BookHeading>Le Numidium</BookHeading>
        <p>
          C’est l’arme du Thalmor, et la grande menace de la campagne. Imaginez un géant de métal qui peut écraser une ville en marchant dessus. Les gens l’appellent aussi Marche-Airain ou le Dieu d’airain.
        </p>
        <p>
          Les Dwemers l’ont conçu, mais ils ont disparu avant de s’en servir. Bien plus tard, Tiber Septim, le fondateur de l’Empire, l’a réveillé avec une source d’énergie appelée la Mantella. Il s’en est servi pour écraser les Hauts-Elfes. Le géant a été détruit il y a plus de deux siècles.
        </p>
        <p>
          Ce jour-là, il s’est passé quelque chose de très étrange. Plusieurs versions du monde se sont mélangées, et il est resté un morceau du géant dans chacune. Vaelion les a tous ramassés, et il a bouché les trous avec les vieilles machines qu’il achetait. Ses ouvriers finissent le travail pendant la bataille d’Anvil, au scénario 9, et le géant se met en marche juste après.
        </p>
        <p>
          Comme il est fait de morceaux de plusieurs mondes, il tient mal. Il apparaît et il disparaît en marchant. Deux témoins qui étaient côte à côte ne racontent pas la même chose, et aucun des deux ne ment.
        </p>
        <p>
          On ne peut pas le combattre, donc il n’a ni Santé ni Garde. Un personnage qui veut s’approcher de lui fait un jet de Sang-froid DD 15 à chaque tour. Quand le groupe s’aperçoit qu’il a vécu deux versions de la même nuit, chacun fait un jet de Sang-froid DD 13. Tout est expliqué au scénario 10.
        </p>
        <p>
          Il a un seul point faible. Il s’arrête dès qu’on voit Masser dans le ciel, et il repart quand elle se couche. C’est aux joueurs de le remarquer, au scénario 10.
        </p>

        <RuleBox label="Option, invention de campagne" title="Un deuxième géant pour les amateurs de Morrowind">
          <p>
            Ne lisez ceci que si vos joueurs aiment le jeu Morrowind. Il se passe dans une province du même nom, et on y trouve un autre géant de métal, Akulakhan. C’est une copie du Numidium qui n’a jamais été finie, cachée sous un volcan, le Mont Écarlate. Le héros du jeu, qu’on appelle le Nérévarine, la détruit en l’an 427 de la Troisième Ère. Un texte apocryphe, écrit en dehors des jeux, le montre pourtant aux commandes de ce géant.
          </p>
          <p>
            Vous pouvez faire arriver le Nérévarine et son géant pendant la bataille du scénario 14. Quelqu’un a pu reconstruire Akulakhan. Il peut aussi venir d’une Cassure du Dragon, un de ces moments où plusieurs histoires du monde existent ensemble.
          </p>
          <p>
            Le géant retient le navire de Vaelion, qui ne peut plus tirer, donc l’Espoir de Cyrodiil ne perd pas de Coque. Les personnages gardent le rôle principal. C’est toujours à eux de s’occuper de Vaelion et du Pylône.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Les petits objets à trouver en chemin">
        <p>
          Les joueurs vont fouiller des pièces que vous n’aviez pas préparées, c’est sûr. Prenez alors un objet dans cette liste. Ils sont utiles, mais aucun ne rend les personnages trop forts.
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
                <td>Elle rend 1d6 Santé. La boire prend une action.</td>
              </tr>
              <tr>
                <td>Potion de magie</td>
                <td>Elle rend 3 Magie. La boire prend une action.</td>
              </tr>
              <tr>
                <td>Trousse de bandages (3 usages)</td>
                <td>Elle donne +2 en Survie pour stabiliser un blessé.</td>
              </tr>
              <tr>
                <td>Bons crochets</td>
                <td>Si un jet de Crochetage est raté, le personnage perd du temps, mais son outil ne casse pas.</td>
              </tr>
              <tr>
                <td>Fiole d’huile dwemer</td>
                <td>Elle donne +2 pour manipuler un mécanisme. On peut aussi la verser par terre et y mettre le feu. Le sol brûle pendant un tour et inflige 1d6 dégâts.</td>
              </tr>
              <tr>
                <td>Tige d’airain dwemer</td>
                <td>Elle donne +2 à un jet sur un mécanisme dwemer, une seule fois. On en trouve une au scénario 5, dans le coffret du fermier Odran Sel.</td>
              </tr>
              <tr>
                <td>Pierre de Welkynd</td>
                <td>C’est un cristal qu’on trouve dans les vieilles ruines elfiques. Il rend toute la Magie d’un personnage, puis il s’éteint. Il est très rare.</td>
              </tr>
              <tr>
                <td>Sauf-conduit impérial</td>
                <td>C’est un papier officiel qui laisse passer son porteur. Il donne +2 en Discours avec un garde, tant qu’on peut croire au nom écrit dessus.</td>
              </tr>
              <tr>
                <td>Bague aux trois plumes</td>
                <td>Elle porte la marque secrète du Thalmor. Un homme du Thalmor prend celui qui la porte pour un des siens, le temps d’une conversation. Le mercenaire Cassian Vel en a une au scénario 7.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </BookSection>
    </BookPage>
  )
}
