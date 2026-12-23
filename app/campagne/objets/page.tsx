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
        subtitle="Au fond d’une ruine que plus personne ne visite, un cristal bleu chante dans le noir. Il ouvre une machine cachée sur la grande lune rouge, et deux camps vont se battre pour l’y porter."
      />

      <BookSection title="L’essentiel">
        <p>
          Dans cette campagne, on se bat pour des choses qui tiennent souvent dans une manche. Une carte volée conduit les personnages à une ruine, la ruine leur donne les plans d’un navire volant et un cristal, et ce cristal est la clé d’une machine posée sur la lune. Cette page vous présente ces objets dans l’ordre où les personnages les trouvent. Pour chacun, vous saurez à quoi il sert, qui d’autre le veut, et ce que devient l’aventure si le groupe le perd.
        </p>
        <p>
          La plupart ont été fabriqués par les Dwemers, un peuple d’ingénieurs qui vivait sous les montagnes. Ils ont tous disparu le même jour, il y a des milliers d’années, et leurs machines continuent de tourner dans les ruines. Aujourd’hui, le Thalmor, le parti qui gouverne les Hauts-Elfes, les rachète en secret. Il s’en sert pour reconstruire le Numidium, un géant de métal qui peut écraser une ville en marchant dessus.
        </p>
        <p>
          Aucune armée ne peut arrêter ce géant. Il s’immobilise seulement quand on voit Masser, la plus grande des deux lunes, et c’est sur Masser que se trouve le Pylône d’Aetherius, une vieille machine capable de l’arrêter pour de bon. Les personnages vont construire un navire pour y aller. Le chef du chantier, l’archimage haut-elfe <Pnj slug="archmage-vaelion-sul">Vaelion Sul</Pnj>, veut y aller aussi, parce que la même machine peut effacer l’Empire de l’histoire du monde. Il est le grand ennemi de la campagne, et presque tout ce qui suit l’intéresse.
        </p>
      </BookSection>

      <BookSection title="Les papiers de la prison">
        <p>
          La campagne commence à Fort Brisegrès, une prison de l’Empire perdue dans la montagne. Les personnages y sont enfermés, et ils s’évadent la nuit où le Thalmor l’attaque. Dans l’incendie, ils peuvent emporter plusieurs papiers. Une contrebandière qui s’enfuit avec eux en porte déjà un, cousu dans sa veste, et elle attendra un peu avant de le dire.
        </p>

        <BookHeading>Le dossier d’Ammar</BookHeading>
        <p>
          <Pnj slug="ammar-al-rihad">Ammar al-Rihad</Pnj> tenait les comptes d’un marchand quand il a découvert que le Thalmor achetait de vieilles machines dwemers par chariots entiers. Il a volé trois feuilles qui le prouvaient et il les a portées à l’Empire. L’Empire a eu peur d’une nouvelle guerre, alors il a enfermé Ammar à Fort Brisegrès, et les trois feuilles avec lui.
        </p>
        <p>
          Elles sont rangées dans un étui de cuir plat, qui se glisse sous une chemise. Dans toute la campagne, on l’appelle « le dossier ». Son cachet de cire montre trois plumes autour d’un œil, la marque des hommes du Thalmor qui travaillent en secret au géant de métal. Dessinez-la pour les joueurs, parce qu’ils la reverront sur des caisses, sur des lettres et sur une bague.
        </p>
        <p>
          La première feuille est une longue liste d’achats. On y lit que des centaines de pièces de machines ont été livrées sur un chantier près d’Alinor, la capitale des Hauts-Elfes. La deuxième est une carte couverte de chiffres et de signes. Elle mène à l’Airain creux, la ruine dwemer du scénario 6, et il faudra trouver quelqu’un de savant pour la lire. La troisième est un ordre signé Vaelion Sul, qui demande de faire taire tous ceux qui ont lu ces comptes. Dès que les personnages ouvrent l’étui, ils en font partie.
        </p>
        <p>
          Le groupe peut prendre le dossier au scénario 1, <Link href={scenarioHref('act-i/prison-escape')}>La Nuit où Brisegrès brûla</Link>. Ensuite, s’il le montre à quelqu’un que cette affaire inquiète, il a +2 au jet de Discours.
        </p>

        <BookHeading>La copie de la carte</BookHeading>
        <p>
          <Pnj slug="srifa">S’rifa</Pnj> est la contrebandière de la cellule d’en face, une Khajiite, donc une femme-chat. Trois semaines avant l’attaque, elle se promenait la nuit dans le fort et elle est tombée sur l’étui. Elle a décollé le cachet, elle a vu une carte, et elle a pensé à un trésor. Elle l’a recopiée en vitesse, avec le dessin des trois plumes, puis elle a recollé la cire et regagné sa cellule.
        </p>
        <p>
          Grâce à elle, l’aventure continue même si le dossier est perdu. La copie suffit pour trouver l’Airain creux, mais elle ne prouve rien, parce que n’importe qui aurait pu la dessiner. Si les personnages en ont besoin, S’rifa la leur donne au scénario 2 ou 3, en échange d’un service.
        </p>
        <p>
          S’ils se sont évadés sans elle, ou s’ils l’ont fâchée en route, elle l’a vendue à <Pnj slug="riven-sloane">Riven Sloane</Pnj>, un faussaire de Puits-Maigre, le village où le groupe se réfugie au scénario 3. C’est lui qui leur donne la carte.
        </p>
        <p>
          Si le Thalmor récupère le dossier, il remarque que la cire a été recollée. Il comprend qu’il existe une copie quelque part, et il se met à chercher ceux qui l’ont lue.
        </p>

        <BookHeading>La lettre du conseiller Daro</BookHeading>
        <p>
          <Pnj slug="councilor-vicentius-daro">Vicentius Daro</Pnj> siège au Conseil qui gouverne l’Empire avec l’empereur, et c’est lui qui a fait enfermer Ammar. Dans cette lettre, il ordonne au <Pnj slug="captain-rorik-varo">capitaine Rorik Varo</Pnj>, le commandant de la prison, de cacher cet homme et de n’en parler à personne. Elle prouve donc que l’Empire savait tout.
        </p>
        <p>
          Elle se trouve au scénario 1 sur la table de Varo, qui est en train de brûler ses autres papiers. Si les personnages le convainquent qu’ils ne sont pour rien dans l’attaque, il la leur donne. Ils peuvent aussi la voler. Dans les deux cas, ils doivent passer avant que la tour s’écroule.
        </p>
        <p>
          Elle servira au scénario 8, quand le groupe cherchera des alliés à la capitale. S’il la montre à Daro, il a +2 pour le convaincre, et s’il accepte de la lui rendre, Daro dit oui sans jet. Elle donne aussi +2 avec la <Pnj slug="legate-serena-aquilios">légate Serena Aquilios</Pnj>, une générale à qui il avait tout caché.
        </p>

        <BookHeading>La moitié d’un petit bâton en os</BookHeading>
        <p>
          Sur les routes du sud, quand deux caravaniers se font confiance, ils fendent un petit bâton en os dans la longueur et chacun garde une moitié. Des années plus tard, un inconnu peut se présenter de la part de l’un d’eux. Si les deux morceaux s’emboîtent, on lui ouvre la porte.
        </p>
        <p>
          Celui-ci appartient à Ammar et il le cache dans sa manche. Si les personnages l’ont sauvé, il leur donne sa moitié au scénario 3. Si les soldats l’emmènent, il la laisse tomber devant eux.
        </p>
        <p>
          Ammar a envoyé l’autre moitié à un ami en ville. Au début de l’acte II, les joueurs choisissent d’aller voir <Pnj slug="archivist-celinne-fairmont">Celinne Fairmont</Pnj>, une archiviste, ou <Pnj slug="factor-salim-jarin">Salim Jarin</Pnj>, un marchand, qui savent tous les deux lire la carte. Celui des deux qu’ils choisissent est cet ami. S’ils lui montrent leur moitié, ils ont +2 à leur premier jet de Discours avec lui.
        </p>
        <p>
          Rappelez de temps en temps aux joueurs qu’ils l’ont encore sur eux. Si Ammar est vivant à la fin de la campagne, il viendra le rechercher.
        </p>
      </BookSection>

      <BookSection title="Les trésors de l’Airain creux">
        <p>
          La carte du dossier mène à l’Airain creux, une ruine dwemer que les personnages explorent au scénario 6. Tout au fond, ils découvrent un atelier où les Dwemers préparaient un voyage vers la lune. Le jour où ce peuple a disparu, les outils sont restés sur les établis, et le groupe trouve là les trois objets dont il aura besoin pour finir leur travail.
        </p>
        <p>
          Au scénario 7, des mercenaires l’attendent à la sortie. Leur chef, le <Pnj slug="mercenary-captain-cassian-vel">capitaine Cassian Vel</Pnj>, est payé par le Thalmor pour lui prendre la tablette et le petit cristal bleu. Le groupe peut donc les perdre, et l’aventure le prévoit.
        </p>

        <BookHeading>La tablette avec les plans du navire</BookHeading>
        <p>
          C’est une plaque de métal large comme un plateau. Les plans du navire volant sont gravés dessus, et dans un coin, une ligne fine relie le monde à Masser. C’est la route à suivre pour y aller.
        </p>
        <p>
          Elle est très lourde et il faut la porter sur le dos. Le personnage qui s’en charge a -2 en Athlétisme et en Furtivité. Si le groupe s’arrête une demi-heure, il peut poser une feuille dessus et frotter avec du fusain. Il obtient une copie, sans jet.
        </p>
        <p>
          Si les personnages la sortent de son cadre en forçant, un coin peut casser. Il leur manquera alors un bout de la route, et le savant <Pnj slug="mananaut-savant-irius-quill">Irius Quill</Pnj> aura plus de mal à la calculer au scénario 10.
        </p>
        <p>
          Si le groupe perd la tablette, le journal des ingénieurs, présenté juste après, suffit pour construire le navire, et une carte du ciel trouvée au scénario 11 donnera la route. En revanche, si le Thalmor possède la tablette, ou une copie avec la route, Vaelion saura où se poser sur la lune. Pendant la bataille du scénario 14, il agira le premier.
        </p>

        <BookHeading>Le journal des ingénieurs</BookHeading>
        <p>
          C’est un carnet aux pages de métal, tenues par un anneau, où plusieurs ingénieurs dwemers se sont relayés pour expliquer leur navire. Il vole grâce à l’éthérium, un cristal bleu plein d’énergie. Ils l’ont choisi parce que la magie ordinaire monte et descend comme une marée, alors que l’éthérium donne toujours la même force, même très loin du monde.
        </p>
        <p>
          L’un d’eux a noté qu’il faut partir quand les deux lunes n’en font qu’une, c’est-à-dire le soir où la petite passe juste devant la grande. À l’acte III, cette phrase fixera le jour du départ.
        </p>
        <p>
          Si un personnage passe une soirée à l’étudier, le journal donne +2 à un jet qui concerne le navire ou le Vide, le grand espace noir entre le monde et les lunes. On peut s’en servir une fois par scénario.
        </p>
        <p>
          Personne n’a parlé de ce journal à Cassian et il ne le cherche pas. Quoi qu’il arrive, le groupe le garde.
        </p>

        <BookHeading>Le petit cristal bleu</BookHeading>
        <p>
          C’est un morceau d’éthérium froid, gros comme un pouce, qui faisait marcher toute la ruine à lui seul. Dans la campagne, on l’appelle « le fragment ». Il vibre, et sa note est si basse qu’on la sent dans les dents avant de l’entendre.
        </p>
        <p>
          C’est la clé du Pylône, la machine de la lune, et sans lui personne ne pourra l’éveiller. Les joueurs voudront peut-être s’en servir pour faire voler leur navire. Dites-leur qu’il est trop petit, et qu’il leur faudra une pierre beaucoup plus grosse.
        </p>
        <p>
          Quand on s’approche d’une machine dwemer qui marche encore, sa note devient plus aiguë. Le personnage qui le porte a +2 en Perception pour repérer ces machines. Elles l’entendent aussi, et elles attaquent ce personnage en premier.
        </p>
        <p>
          <Pnj slug="mercenary-mage-linneve">Linneve</Pnj>, la mage qui accompagne Cassian, le remarque à moins de dix pas. Plus tard, au bastion, la forteresse où il construit son navire, le groupe le rangera dans un coffret doublé de plomb pour le faire taire.
        </p>
        <p>
          Si les mercenaires le prennent au scénario 7, les personnages ont une nuit pour aller le leur reprendre. S’ils n’y arrivent pas, le Thalmor l’envoie à Anvil, un port de l’Empire où le groupe se rend au scénario 9, et là, il le récupère à coup sûr.
        </p>

        <BookHeading>Les ordres du capitaine Cassian</BookHeading>
        <p>
          Cassian garde une lettre dans la poche de sa veste. Elle lui demande de rapporter la tablette et le cristal, puis de tuer tous les témoins, et il n’a pas l’intention d’obéir à cette dernière partie. Les personnages peuvent la lui voler, ou la trouver sur lui après un combat.
        </p>
        <p>
          Elle est signée V. S., pour Vaelion Sul, et elle finit par sa phrase préférée : « Le ciel n’attend pas les empires. » Lisez-la lentement aux joueurs, parce qu’ils l’entendront de sa bouche au scénario 9. À la capitale, au scénario 8, cette lettre donne +2 pour convaincre la légate Serena, ou l’espionne <Pnj slug="whisper-agent-silene-noct">Silene Noct</Pnj>.
        </p>
      </BookSection>

      <BookSection title="Ce qu’il faut pour construire le navire">
        <p>
          À l’acte III, les personnages font construire leur navire volant, l’Espoir de Cyrodiil. Ils ont les plans, mais il leur manque une pierre assez puissante pour le soulever, puis trois pièces que plus personne ne sait fabriquer.
        </p>

        <BookHeading>La grosse pierre d’Anvil</BookHeading>
        <p>
          C’est un bloc d’éthérium gros comme une tête, le même cristal que le fragment. Dans sa caisse, il faut être deux pour le porter. On l’installe au milieu du navire, il le fait voler, et les ouvriers l’appellent « le cœur ».
        </p>
        <p>
          Vaelion l’avait acheté pour son propre navire. La douane d’Anvil a saisi la caisse par hasard, sans savoir ce qu’elle contenait, et elle l’a mise dans un entrepôt. Au scénario 9, <Link href={scenarioHref('act-iii/storm-over-cyrodiil')}>Tempête sur Cyrodiil</Link>, le groupe vient la chercher, et la flotte des Hauts-Elfes attaque la ville pour la reprendre.
        </p>
        <p>
          Le groupe repart toujours avec la pierre, et seul son état change. Elle est intacte si les personnages arrêtent les voleurs à l’entrepôt, ou s’ils coulent leur chaloupe dans le port. Si la chaloupe s’échappe, l’orage la retourne un peu plus loin et des pêcheurs rapportent la pierre, mais elle est fêlée, et le navire a une avarie. Une avarie est un défaut qui le rend un peu moins solide, et on vous explique plus bas comment les compter.
        </p>

        <BookHeading>Les trois pièces à rapporter au chantier</BookHeading>
        <p>
          Au scénario 11, <Link href={scenarioHref('act-iii/dawn-of-cyrodiil')}>L’Espoir de Cyrodiil</Link>, le groupe part chercher ces trois pièces une par une. Pendant ce temps, un saboteur payé par le Thalmor abîme le navire au chantier.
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
                <td>À Vilverin, une ruine elfique près de la capitale, où l’Empire a un dépôt</td>
                <td>C’est un anneau dwemer qu’on referme autour de la grosse pierre pour l’empêcher de chauffer</td>
                <td>Rien, si le groupe va la chercher lui-même</td>
              </tr>
              <tr>
                <td>
                  <strong>Carte du ciel</strong>
                </td>
                <td>Dans une bibliothèque hantée, sous la capitale</td>
                <td>Elle montre la route de Masser</td>
                <td>Si on se bat pour l’avoir, elle se déchire, et le navire sera plus dur à piloter au scénario 12</td>
              </tr>
              <tr>
                <td>
                  <strong>Plaques de verre de garde</strong>
                </td>
                <td>Dans un abri du Marais noir, que des soldats du Thalmor sont en train de vider</td>
                <td>Leur magie garde l’air et la chaleur autour du navire</td>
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
          C’est le navire du groupe. Les Dwemers en avaient construit la coque, et l’Empire la gardait depuis deux siècles dans un hangar, au bord du lac Rumare, sans que personne sache ce que c’était. Quand les artisans ont vu les plans de l’Airain creux, ils l’ont reconnue. Ils l’ont démontée, transportée en morceaux jusqu’au bastion, et remontée avec du vieux laiton et du bois si neuf qu’il sent encore la résine.
        </p>
        <p>
          Le pont est étroit, et tout vibre quand on accélère. Une quinzaine de personnes peuvent monter à bord, avec peu de bagages. Le nom vient d’un secrétaire qui devait bien écrire quelque chose dans une case, et les charpentiers, qui en ont ri pendant deux jours, ont fini par l’adopter.
        </p>
        <p>
          La solidité du navire se compte en points, qu’on appelle la Coque. Elle commence à 6, et chaque avarie lui enlève 1 point. Le saboteur en a peut-être causé que personne n’a vues, et vous les annoncez au décollage. Dites aux joueurs combien de points il leur reste, et rappelez-leur qu’il en faut au moins 2 pour rentrer. Au scénario 12, <Link href={scenarioHref('act-iii/course-to-the-stars')}>Cap sur les étoiles</Link>, vous verrez comment ils peuvent protéger la Coque pendant le voyage, et ce qui se passe si elle tombe à 0.
        </p>
      </BookSection>

      <BookSection title="Ce qui les attend sur la lune">

        <BookHeading>Le Pylône d’Aetherius</BookHeading>
        <p>
          C’est la machine que tout le monde veut atteindre. Une grande colonne de cristal et de métal se dresse dans une salle ronde, creusée sous la surface de Masser. Des mages l’ont construite il y a des milliers d’années, et on a oublié leurs noms. Autrefois, l’Empire envoyait des explorateurs dans le ciel, les Mananautes. Dans leurs carnets, ils l’appelaient la Clé du Treillis.
        </p>
        <p>
          Dans cet univers, le monde pourrait avoir plusieurs histoires différentes en même temps. Les deux lunes l’obligent à n’en garder qu’une, et le Pylône commande les lunes. Celui qui s’en sert peut donc choisir une autre histoire pour tout le monde. Vaelion en a trouvé une où l’Empire n’a jamais existé, et il vient la mettre à la place de la nôtre.
        </p>
        <p>
          Le Pylône peut aussi arrêter le Numidium, et c’est pour ça que les personnages font le voyage. Le géant n’existe que là où plusieurs histoires se mélangent, et les lunes n’en laissent qu’une. Si les joueurs demandent d’où vient ce lien, racontez-leur la légende. Le géant a été conçu pour marcher avec le cœur d’un dieu mort, Lorkhan, et les deux lunes seraient ce qui reste de son corps.
        </p>
        <p>
          Au scénario 14, <Link href={scenarioHref('act-iv/the-aetherius-pylon')}>La Lumière du Pylône</Link>, les personnages posent le fragment dans la colonne et ils réveillent la machine. Le géant s’arrête, mais le fragment n’a de force que pour une nuit, et tout repartira au lever du jour.
        </p>
        <p>
          Au scénario 15, <Link href={scenarioHref('act-iv/resolution-activation-or-failure')}>Le Prix de l’aube</Link>, ils ont donc jusqu’à l’aube pour trouver mieux. Il y a deux solutions, et chacune coûte cher. Expliquez bien les deux aux joueurs avant qu’ils choisissent.
        </p>
        <p>
          <strong>Détruire le Pylône.</strong> Le géant se brise, et le fragment aussi. Mais les lunes se dérèglent, la mer noie des ports, et la magie reste faible dans le monde entier pendant des années.
        </p>
        <p>
          <strong>Changer son réglage.</strong> La machine démonte le géant petit à petit, et personne n’en souffre en bas. Le fragment reste en place, et il faut que quelqu’un s’assoie dans le siège de pierre, au pied de la colonne, pour y passer le reste de sa vie. Une pilote khajiite, Jazhira, l’a fait il y a des siècles, et son corps y est encore.
        </p>

        <BookHeading>Le navire de Vaelion</BookHeading>
        <p>
          Il y a des milliers d’années, les elfes construisaient des navires volants, les Oiseaux du soleil. Vaelion en a retrouvé un dans une ruine et il l’a remis en état. De loin, il est magnifique, avec des dorures partout. Quand on s’approche, on voit que le bois est pourri depuis longtemps.
        </p>
        <p>
          Comme les personnages ont pris la grosse pierre d’Anvil, ce navire n’a plus rien pour voler. Vaelion le porte jusqu’à la lune avec sa propre magie, et il arrive épuisé, ce qui donne une chance au groupe de le battre.
        </p>
        <p>
          Pendant la bataille du scénario 14, le navire tire une fois sur la salle du Pylône, ou deux fois si le Thalmor a emporté du verre de garde. L’Espoir de Cyrodiil peut se mettre devant pour protéger les personnages, et il perd alors 2 points de Coque à chaque tir.
        </p>
        <RuleBox label="Canon" title="Les vrais Oiseaux du soleil">
          <p>
            Les Oiseaux du soleil et les Mananautes viennent vraiment des jeux Elder Scrolls. La campagne se passe pendant la Quatrième Ère, des milliers d’années après les premiers vols, et c’est nous qui avons imaginé qu’un de ces navires volait encore.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Le géant de métal">

        <BookHeading>Le Numidium</BookHeading>
        <p>
          C’est l’arme du Thalmor et la grande menace de la campagne, un géant de métal plus haut que les remparts d’une ville. Les gens l’appellent aussi Marche-Airain ou le Dieu d’airain.
        </p>
        <p>
          Les Dwemers l’ont conçu, et ils ont disparu avant de s’en servir. Bien plus tard, Tiber Septim, le fondateur de l’Empire, l’a réveillé avec une source d’énergie appelée la Mantella, et il a écrasé les Hauts-Elfes avec. Le géant a été détruit il y a plus de deux siècles, et les Hauts-Elfes en parlent encore à leurs enfants.
        </p>
        <p>
          Ce jour-là, plusieurs versions du monde se sont mélangées, et il est resté un morceau du géant dans chacune. Vaelion les a tous ramassés, et il a bouché les trous avec les vieilles machines qu’il achetait. Ses ouvriers finissent le travail pendant la bataille d’Anvil, au scénario 9, et le géant se met en marche juste après.
        </p>
        <p>
          Comme il est fait de morceaux de plusieurs mondes, il tient mal. Il apparaît et il disparaît en marchant. Deux témoins qui étaient côte à côte racontent des choses différentes, et ils disent la vérité tous les deux.
        </p>
        <p>
          On ne peut pas le combattre, donc il n’a ni Santé ni Garde. Un personnage qui veut s’approcher de lui fait un jet de Sang-froid DD 15 à chaque tour. Quand le groupe s’aperçoit qu’il a vécu deux versions de la même nuit, chacun fait un jet de Sang-froid DD 13. Tout est expliqué au scénario 10.
        </p>
        <p>
          Il s’arrête dès qu’on voit Masser dans le ciel, et il repart quand elle se couche. Les joueurs doivent le remarquer eux-mêmes au scénario 10, alors ne leur en parlez pas avant.
        </p>

        <RuleBox label="Option, invention de campagne" title="Un deuxième géant pour les amateurs de Morrowind">
          <p>
            Cet encadré s’adresse aux tables qui aiment le jeu Morrowind. Il se passe dans une province du même nom, et on y trouve un autre géant de métal, Akulakhan, une copie du Numidium cachée sous un volcan, le Mont Écarlate, et jamais terminée. Le héros du jeu, qu’on appelle le Nérévarine, la détruit en l’an 427 de la Troisième Ère. Un texte apocryphe, écrit en dehors des jeux, le montre pourtant aux commandes de ce géant.
          </p>
          <p>
            Vous pouvez faire arriver le Nérévarine et son géant pendant la bataille du scénario 14. Quelqu’un a pu reconstruire Akulakhan. Il peut aussi venir d’une Cassure du Dragon, un de ces moments où plusieurs histoires du monde existent ensemble.
          </p>
          <p>
            Le géant retient le navire de Vaelion, qui ne peut plus tirer, donc l’Espoir de Cyrodiil ne perd pas de Coque. Les personnages gardent le rôle principal, et c’est toujours à eux de s’occuper de Vaelion et du Pylône.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Les petits objets à trouver en chemin">
        <p>
          Un joueur finira par fouiller une armoire que vous n’aviez pas prévue. Choisissez alors un objet dans cette liste. Ils rendent tous service, et aucun ne rend un personnage trop fort.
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
                <td>Elle donne +2 pour manipuler un mécanisme. On peut aussi la verser par terre et y mettre le feu : le sol brûle pendant un tour et inflige 1d6 dégâts.</td>
              </tr>
              <tr>
                <td>Tige d’airain dwemer</td>
                <td>Elle donne +2 à un jet sur un mécanisme dwemer, une seule fois. On en trouve une au scénario 5, dans le coffret du fermier Odran Sel.</td>
              </tr>
              <tr>
                <td>Pierre de Welkynd</td>
                <td>Ce cristal éclaire encore quelques vieilles ruines elfiques. Il rend toute la Magie d’un personnage, puis il s’éteint pour toujours. Il est très rare.</td>
              </tr>
              <tr>
                <td>Sauf-conduit impérial</td>
                <td>C’est un papier officiel qui laisse passer son porteur. Il donne +2 en Discours avec un garde, tant qu’on peut croire au nom écrit dessus.</td>
              </tr>
              <tr>
                <td>Bague aux trois plumes</td>
                <td>Elle porte la marque secrète du Thalmor. Un homme du Thalmor prend celui qui la porte pour un des siens, le temps d’une conversation. Le mercenaire Cassian Vel en a une sur lui au scénario 7.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </BookSection>
    </BookPage>
  )
}
