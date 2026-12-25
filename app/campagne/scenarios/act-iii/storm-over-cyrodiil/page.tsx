import type { Metadata } from 'next'
import Link from 'next/link'
import { Adversaires } from '@/components/Adversaires'
import { ALire } from '@/components/ALire'
import { Bilan } from '@/components/Bilan'
import { BookHeading } from '@/components/BookHeading'
import { BookSection } from '@/components/BookSection'
import { Plan } from '@/components/Plan'
import { Pnj } from '@/components/Pnj'
import { RuleBox } from '@/components/RuleBox'
import { ScenarioPage } from '@/components/ScenarioPage'

export const metadata: Metadata = { title: 'Tempête sur Cyrodiil' }

export default function Page() {
  return (
    <ScenarioPage id="act-iii/storm-over-cyrodiil">
      <BookSection title="Introduction">
        <p>
          Les personnages se rendent à Anvil, un port de la côte ouest de l’Empire, pour y prendre possession d’une grosse pierre d’éthérium. Ce cristal bleu doit alimenter le navire volant que l’on construit pour eux et leur permettre d’atteindre Masser, la grande lune rouge. La pierre est enfermée dans un entrepôt militaire, qui ne peut être ouvert que sur un ordre écrit.
        </p>
        <p>
          Le groupe attend cet ordre pendant trois jours, parmi les habitants du port. À l’aube du quatrième, une flotte haut-elfe attaque la ville, et les personnages doivent aider la garnison à tenir jusqu’à ce qu’une tempête oblige les navires à se retirer. Au plus fort de la bataille, quarante habitants sont pris au piège dans un bâtiment en feu. Au même moment, des voleurs emportent la pierre à l’autre extrémité du quai.
        </p>
        <p>
          La pierre revient au groupe quoi qu’il arrive, intacte ou fêlée. Les habitants qui meurent pendant ce scénario, en revanche, sont définitivement perdus.
        </p>

        <BookHeading>Contexte</BookHeading>
        <p>
          La pierre appartient à <Pnj slug="archmage-vaelion-sul">Vaelion Sul</Pnj>, l’archimage haut-elfe qui est l’adversaire principal de la campagne. Elle devait porter son propre navire volant jusqu’à Masser. Le mois dernier, la douane d’Anvil a saisi la caisse à cause de faux papiers, sans comprendre la valeur de ce qu’elle contenait. Privé de sa pierre, Vaelion devra soulever son navire par sa seule magie et atteindra la lune épuisé.
        </p>
        <p>
          Un greffier corrompu a vendu le numéro de l’entrepôt au Thalmor, la faction qui gouverne les Hauts-Elfes. Quelques voleurs suffiraient à reprendre la pierre, et la flotte n’est qu’une diversion. Près d’Alinor, la capitale des Hauts-Elfes, Vaelion fait achever le Numidium, un géant de métal capable de raser une ville. L’Empire ne doit rien remarquer avant sa mise en marche.
        </p>
        <p>
          Trois jours avant la bataille, d’autres navires ont attaqué Hauteroche, une province du nord-ouest. La moitié de la Légion, l’armée impériale, est partie s’y battre, et Anvil n’a presque plus personne à appeler à l’aide.
        </p>
      </BookSection>

      <BookSection title="Préparer la partie">
        <p>
          Les événements des scénarios 1 et 7 déterminent qui se trouve à Anvil. Consultez vos notes et retenez les cas qui s’appliquent à votre groupe.
        </p>
        <ul className="mb-4 list-disc space-y-2 pl-6">
          <li><strong>La sergente Dalia a survécu au scénario 1.</strong> Elle commande les vingt miliciens chargés de la porte du port, appelés ici <strong>l’escouade</strong>.</li>
          <li><strong>Dalia est morte.</strong> Le caporal Tarn, un pêcheur entré dans la milice le mois dernier, la remplace dans toutes les scènes. Il n’a jamais combattu et le reconnaît volontiers.</li>
          <li><strong>Cassian et le groupe se sont quittés en bons termes, et au moins un de ses compagnons est vivant.</strong> Cet ancien capitaine mercenaire se cache à l’auberge avec ses compagnons Tomas et Linneve, ou avec celui des deux qui a survécu. Syllandil, un inquisiteur du Thalmor, commande les voleurs.</li>
          <li><strong>Le groupe a dépouillé Cassian de ses armes et de ses mules, ou tué l’un de ses deux compagnons alors qu’il se rendait.</strong> Le Thalmor a repris Cassian à son service sous la menace de la corde. Il commande les voleurs et n’apparaît pas avant la scène 5.</li>
          <li><strong>Dans tous les autres cas,</strong> notamment si Cassian est mort ou a perdu ses deux compagnons, il est absent et Syllandil commande les voleurs. Si Syllandil est mort, un officier du Thalmor le remplace.</li>
        </ul>
        <Plan id="act-iii/storm-over-cyrodiil" cle="port" />
        <p>
          Le quai s’étend du nord au sud sur deux cents pas. L’entrepôt numéro 7 se trouve à son extrémité nord, près de la passe qui relie le bassin à la mer. La halle aux filets, un grand hangar de bois, est à l’autre bout, à quelques pas de la porte du port, un passage étroit qui donne sur la plage. Trois cents familles de marins vivent dans le quartier du port, entre le quai et les remparts de la ville. La garnison compte cinquante légionnaires et cent miliciens pour toute la ville, dont les vingt de l’escouade.
        </p>

        <RuleBox title="Le Moral de l’escouade" label="Règle">
          <p>
            Le Moral représente la capacité de l’escouade à tenir la porte du port. Il commence à 5 et varie selon les actions du groupe, y compris celles qui précèdent la bataille. Expliquez cette règle au début de la scène 3 et laissez le total à la vue de tous.
          </p>
          <p>
            L’ennemi attaque en trois vagues. Chacune pose deux problèmes simultanés, dont doivent se charger deux personnages différents. Les autres peuvent les Aider, ce qui donne un bonus de +2 au jet. Le joueur décrit son action et vous choisissez la compétence, par exemple Archerie pour un tir ou Discours pour un ordre, toujours contre un DD de 14.
          </p>
          <ul className="mb-4 list-disc space-y-2 pl-6">
            <li><strong>Réussite.</strong> Le problème est réglé sans perte.</li>
            <li><strong>Il manque de 1 à 4 points.</strong> Le problème est réglé, mais le joueur choisit entre 1d6 dégâts pour son personnage et la perte de 1 point de Moral.</li>
            <li><strong>Il manque au moins 5 points.</strong> Le problème n’est pas réglé et l’escouade perd 1 point de Moral.</li>
            <li><strong>Personne ne s’en occupe.</strong> L’escouade perd 2 points de Moral. Annoncez ce coût avant que les joueurs ne se répartissent les tâches.</li>
          </ul>
          <p>
            Si le Moral tombe à 0, l’escouade prend la fuite et la porte est prise. Olvar, le capitaine du port, meurt en couvrant la retraite, et Dalia conduit les survivants à la chapelle de Dibella, derrière les remparts. Passez immédiatement à la scène 5.
          </p>
        </RuleBox>
        <RuleBox title="Réussites et échecs" label="Règle">
          <p>
            En dehors des vagues, un jet n’est un échec que s’il manque au moins 5 points pour atteindre le DD. S’il en manque de 1 à 4, l’action réussit malgré tout, mais entraîne une complication mineure de votre choix. Les exceptions sont signalées dans le texte. Le détail se trouve dans <Link href="/regles">les règles</Link>.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="1. L’attente à Anvil">
        <p>
          Les personnages arrivent à Anvil après huit jours de route. À l’entrée de la ville se dresse une immense sirène de pierre, plus ancienne que les maisons qui l’entourent. Au premier repas à l’auberge, deux dockers demandent aux personnages de trancher une vieille dispute. L’un affirme que la statue représente la Selkie de West Skerry, une femme-phoque qui guide les marins dans la brume. L’autre y voit Azura, la déesse du crépuscule, sculptée par un peuple de la mer. Notez la réponse des personnages, qui est reprise plus tard.
        </p>

        <BookHeading>Le capitaine du port</BookHeading>
        <p>
          Le <Pnj slug="captain-olvar-reet">capitaine Olvar Reet</Pnj>, un officier de cinquante ans qui connaît tous les enfants du quai par leur prénom, commande la garnison. Il réclame des renforts depuis le printemps. Pour toute réponse, la capitale lui a ordonné de protéger d’abord l’entrepôt numéro 7. Il ignore ce que contient la caisse et supporte mal de la faire passer avant les habitants.
        </p>
        <p>
          Demandez aux joueurs quel laissez-passer ils ont reçu de leur allié à la fin du scénario 8. Olvar les autorise à circuler dans le port, mais n’ouvrira l’entrepôt que sur un ordre de la légate Serena, la générale de la Légion dans la région. Elle inspecte les forts de l’ouest, et son secrétaire, Caeso, est parti la rejoindre. Aucun jet ne fait changer Olvar d’avis, même au vu d’un sauf-conduit de la légate. S’il désobéit, il sera remplacé par un officier qui laissera brûler le quartier.
        </p>
        <p>
          Un groupe qui a refusé tous les alliés au scénario 8 voyage sous un faux nom et ne possède aucun laissez-passer. Olvar le chasse de l’entrepôt, et aucun ordre n’est attendu pour lui. Il ne peut devancer les voleurs qu’en forçant la serrure, de nuit ou pendant la bataille.
        </p>

        <BookHeading>La sergente Dalia</BookHeading>
        <p>
          La <Pnj slug="sergeant-dalia-cassia">sergente Dalia Cassia</Pnj>, rencontrée à Fort Brisegrès auprès de deux soldats blessés, rejoint la table du groupe le premier soir. Si les personnages l’avaient aidée à transporter ces hommes, tous deux ont survécu, et l’un d’eux vient d’avoir une fille. Sinon, l’un des deux est mort sur la route. Dalia l’a enterré seule et le raconte sans faire de reproche.
        </p>
        <p>
          Ses vingt recrues n’ont jamais combattu, et elle demande aux personnages une heure d’entraînement. Profitez-en pour présenter deux miliciens qui se battront à leurs côtés. Berthe, la boulangère du quai, corrige la posture de tout le monde, instructeurs compris. Josse, seize ans, attend que les autres soient occupés pour poser sa question à un personnage. « La première fois, vous avez eu peur ? »
        </p>

        <BookHeading>La demande de Cassian</BookHeading>
        <p>
          Si <Pnj slug="mercenary-captain-cassian-vel">Cassian Vel</Pnj> est venu en ami, il attend les personnages le deuxième soir au fond de la salle de l’auberge. Au scénario 7, le Thalmor l’avait engagé pour voler leur découverte et tuer les témoins. Il les a épargnés, et sa tête est désormais mise à prix, ainsi que celles de Tomas et de Linneve. Il demande au groupe d’accueillir ses compagnons au bastion, le refuge où l’on construit le navire. Si on l’invite à s’y installer lui aussi, il refuse, car il est suivi.
        </p>
        <p>
          Si les personnages acceptent, Cassian promet de défendre la porte avec l’escouade, qui gagne aussitôt 1 point de Moral. Si le groupe avait une dette envers lui, elle est effacée. S’ils refusent, il embarque dans la nuit avec les siens et n’apparaît plus avant l’épilogue de la campagne.
        </p>

        <BookHeading>La troisième soirée</BookHeading>
        <p>
          Jouez cette soirée en détail, car la flotte arrive au matin. Demandez à chaque joueur ce que fait son personnage, puis introduisez Odalie, qui répare les filets du port, et Nilo, le petit-fils de sept ans qu’elle élève seule. Nilo vient d’apprendre à compter et compte tout ce qu’il voit. Depuis trois jours, il suit partout le plus grand des personnages.
        </p>
        <p>
          Caché sous une table, Nilo a entendu parler de l’évasion de Fort Brisegrès et réclame l’histoire à l’un des personnages. Laissez le joueur la raconter et interrompez-le avec les questions de l’enfant. « Il y avait combien de gardes ? Et combien de portes ? Et leur chef, il était grand ? » Nilo s’endort avant la fin et demandera la suite plus tard.
        </p>
        <p>
          Odalie avait son âge lorsque les Hauts-Elfes ont pris Anvil, il y a une soixantaine d’années, pendant la Grande Guerre. Sa mère l’avait cachée sous les cordages de la halle aux filets, où aucun soldat n’est entré. Elle le raconte si on l’interroge, et annonce qu’une tempête éclatera le lendemain, avant le soir.
        </p>

        <BookHeading>Le plan de défense</BookHeading>
        <p>
          Une fois la salle vide, Olvar étale un plan du port sur une table. Des pêcheurs ont aperçu des voiles au loin, et il souhaite l’avis de gens qui ont déjà affronté les Hauts-Elfes. « À leur place, vous attaqueriez par où ? » Donnez aux joueurs le plan du port (voir « Préparer la partie »).
        </p>
        <p>
          La défense présente deux faiblesses. Une charrette de sel à l’essieu brisé empêche de fermer l’un des battants de la porte. Quant à la digue, d’où des archers pourraient tenir tout le quai sous leurs tirs, elle n’est surveillée que par deux vieux gardes. Si les joueurs proposent une bonne solution pour l’une ou l’autre, l’escouade gagne 1 point de Moral. Ce gain n’est accordé qu’une fois.
        </p>
        <p>
          Les personnages peuvent aussi tenter d’évacuer le quartier pendant la nuit, avec l’aide d’Olvar. La plupart des habitants ont souvent vu passer des voiles et refusent de se lever, mais une dizaine de familles gagnent l’abri des remparts. Odalie ne veut pas réveiller Nilo et promet de partir au matin.
        </p>

        <BookHeading>Voler la pierre</BookHeading>
        <p>
          Deux légionnaires font le tour de l’entrepôt. À chaque ronde, ils laissent la porte sans surveillance le temps de compter jusqu’à cinquante. L’intérieur renferme des centaines de caisses semblables, mais l’éthérium fait vibrer le métal, et les clous de la bonne caisse tremblent dans l’obscurité. La pierre a la taille d’une tête. Sa caisse n’est pas plus grosse qu’un tonnelet, mais il faut être deux pour la porter.
        </p>
        <p>
          Ouvrir la serrure demande un jet de Crochetage DD 14. En cas de réussite, le groupe emporte la pierre et choisit sa cachette. Olvar ne s’aperçoit pas du vol avant la bataille, et les voleurs du Thalmor trouveront un entrepôt vide (voir « Le marché de Syllandil », scène 5). En cas d’échec, un garde donne l’alerte. Les personnages s’enfuient sans être reconnus, mais la caisse reste en place et Olvar double les rondes.
        </p>
        <p>
          Si le groupe quitte Anvil avec la pierre, la bataille se déroule en son absence. La porte est prise, Olvar est tué et vingt personnes meurent dans l’incendie de la halle, dont Odalie. Le soir même, le chef des voleurs et ses quatre soldats rattrapent les personnages sur la route de l’est. S’ils sont vainqueurs, le régiment de Serena les croise et les ramène à Anvil pour la scène 7. S’ils sont vaincus, reportez-vous à « En cas de défaite », à la fin de la scène 6.
        </p>
      </BookSection>

      <BookSection title="2. L’arrivée de la flotte">
        <p>
          Au matin du quatrième jour, les personnages prennent leur repas sur le quai en compagnie d’Odalie et de Nilo. Lisez ou paraphrasez le texte suivant.
        </p>
        <ALire>
          <p>
            Une brume rosée flotte sur la mer, et le pain que l’on se passe sur les marches du quai est encore chaud. Odalie raccommode un filet. À côté d’elle, Nilo compte à voix haute les bateaux qui apparaissent au large. Il vient d’arriver à douze.
          </p>
          <p>
            Lorsqu’il atteint vingt, les pêcheurs cessent de parler. À vingt-cinq, la brume se déchire sur une rangée de voiles gigantesques qui couvre tout l’horizon. Une cloche sonne dans la ville. Odalie range le pain, prend sa cruche et saisit la main de l’enfant.
          </p>
          <p>
            « Attends, j’ai pas fini ! »
          </p>
        </ALire>
        <p>
          Un vieux pêcheur adresse une prière à la grande sirène et lui donne le nom que les personnages ont choisi. Laissez les joueurs réagir, puis lisez la suite.
        </p>
        <ALire>
          <p>
            L’eau frémit dans la cruche d’Odalie, et une voix d’homme s’en élève, courtoise et un peu lasse. La même voix sort des seaux, des marmites et du bassin tout entier.
          </p>
          <p>
            « Gens d’Anvil, mon nom est Vaelion Sul. Avant midi, ce port sera à moi. Restez dans vos maisons, déposez vos armes, et je vous donne ma parole qu’aucun de vous ne mourra aujourd’hui. Le ciel n’attend pas les empires. »
          </p>
          <p>La surface de l’eau s’immobilise. Tout le quai fait silence.</p>
        </ALire>
        <p>
          Laissez les joueurs reconnaître ce nom et cette phrase. Vaelion a signé l’ordre caché dans la prison au scénario 1, et la lettre du Thalmor, au scénario 7, se terminait par les mêmes mots. Il parle au moyen d’un sort lancé depuis l’un des navires, sans qu’il soit possible de déterminer lequel. Cet effort l’a épuisé, et il n’intervient plus de la journée.
        </p>

        <BookHeading>Rassurer les miliciens</BookHeading>
        <p>
          Les miliciens hésitent, et l’un d’eux a déjà posé sa pique contre un mur. Un personnage peut répondre publiquement à Vaelion en réussissant un jet de Discours DD 13. Demandez au joueur les mots exacts qu’il prononce. En cas de réussite, l’escouade gagne 1 point de Moral, et la réponse restera célèbre dans les tavernes d’Anvil. En cas d’échec, dix miliciens rentrent chez eux. Trois d’entre eux appartiennent à l’escouade, qui perd 1 point de Moral.
        </p>
        <p>
          Si aucun personnage ne prend la parole, Dalia s’en charge. « J’étais à Brisegrès. Ces gens-là ne voulaient laisser personne en vie. Reprenez vos piques. Merci. » Tarn, à sa place, appelle ses voisins un par un par leur prénom. Dans les deux cas, chacun reprend son poste et le Moral ne change pas.
        </p>

        <BookHeading>L’ordre de la légate</BookHeading>
        <p>
          <Pnj slug="aide-caeso-vibius">Caeso Vibius</Pnj>, le secrétaire de Serena, arrive à cheval après une nuit de route. Il apporte l’ordre d’ouvrir l’entrepôt, signé la veille à Kvatch, et de mauvaises nouvelles. Hauteroche est attaquée depuis trois jours, et la légate ne dispose plus que d’un régiment. Elle se mettra en marche dès qu’elle verra le feu d’alarme, mais n’atteindra pas Anvil avant le soir. Olvar fait aussitôt allumer ce feu.
        </p>
        <p>
          Rappelez alors aux joueurs la tempête annoncée par Odalie. Une flotte si proche des rochers devra regagner le large dès que le vent se lèvera, et la garnison n’a besoin de tenir que jusque-là.
        </p>
        <p>
          Si le groupe n’a aucun allié, Caeso ne s’adresse qu’à Olvar. Il reconnaît les personnages et ne les dénonce pas, mais son ordre ne les concerne pas et l’entrepôt leur reste fermé.
        </p>

        <BookHeading>Choisir un poste</BookHeading>
        <p>
          Les grands navires ne peuvent pas franchir la passe, trop étroite, et les premières chaloupes accostent sur la plage. Pour atteindre les maisons, l’ennemi doit franchir la porte du port, que vingt miliciens suffisent à défendre. Olvar a besoin de deux heures pour conduire les familles derrière les remparts.
        </p>
        <p>
          Mais des soldats ont débarqué trois balistes sur la digue, dont les gardes, même renforcés pendant la nuit, ont dû s’enfuir à la nage. Ces arbalètes géantes visent la porte. Chaque baliste détruite rend 1 point de Moral à l’escouade.
        </p>
        <p>
          Olvar rappelle aux personnages qu’ils ne sont pas sous ses ordres et leur demande où ils souhaitent se battre.
        </p>
        <ul className="mb-4 list-disc space-y-2 pl-6">
          <li><strong>Défendre la porte.</strong> Jouez la scène 3.</li>
          <li><strong>Détruire les balistes.</strong> Jouez la scène 4. Si tous les personnages s’y rendent, les vagues ont lieu sans eux et le Moral n’est plus utilisé. Dalia conserve la porte si au moins une baliste est détruite. Dans le cas contraire, la porte est prise et Olvar est tué.</li>
          <li><strong>Se répartir entre les deux.</strong> Alternez une vague et une baliste. Prévenez les joueurs qu’un défenseur seul laissera un problème sans réponse à chaque vague, et que l’escouade ne tiendra que si leurs compagnons réussissent sur la digue.</li>
          <li><strong>Mettre d’abord la pierre à l’abri.</strong> Si l’ordre de la légate vaut pour le groupe, Olvar fait remettre la clé. Sinon, il faut réussir un jet de Crochetage DD 14. L’entrepôt n’est plus gardé, car Olvar a envoyé les légionnaires évacuer les familles. Les personnages qui transportent la caisse manquent la première vague. Une fois la pierre cachée, l’incendie de la scène 5 donne lieu au marché de Syllandil. En cas d’échec, la serrure résiste et la cloche rappelle les personnages au port. Ils ont manqué la première vague, la pierre reste dans l’entrepôt et la scène 5 se déroule normalement.</li>
        </ul>
      </BookSection>

      <BookSection title="3. La porte du port">
        <p>
          La charrette de sel bloque toujours la porte, et les miliciens ont complété cette barricade avec des sacs. Si le groupe l’avait fait dégager pendant la nuit, ils l’ont remise en travers du passage pour renforcer les battants. Josse se tient au premier rang, et Berthe distribue du pain. Présentez-les si les personnages ne les connaissent pas encore. Cassian est également là s’il a promis son aide.
        </p>
        <Plan id="act-iii/storm-over-cyrodiil" cle="porte" />

        <BookHeading>Première vague</BookHeading>
        <p>
          Dix soldats remontent la plage sous un toit de boucliers dorés en portant un tronc d’arbre. À leur approche, Josse lâche sa pique et s’enfuit vers la ville, sous les yeux de ses camarades.
        </p>
        <p>
          <strong>Le bélier.</strong> Les personnages peuvent tirer entre les boucliers, répandre de l’huile sous les pieds des porteurs ou caler le battant avec une poutre. En cas de réussite, les soldats abandonnent le tronc et se replient. En cas d’échec, le choc fait reculer la charrette et bouscule les miliciens qui s’y appuient.
        </p>
        <p>
          <strong>Josse.</strong> Un personnage peut le raisonner ou le ramener de force. En cas de réussite, le garçon reprend sa place et ses voisins lui rendent son arme sans se moquer de lui. En cas d’échec, il disparaît dans les rues, et deux hommes jettent leur casque pour le suivre.
        </p>

        <BookHeading>Deuxième vague</BookHeading>
        <p>
          Une demi-heure plus tard, un mage posté derrière une barque retournée lance des éclairs qui se propagent d’un bouclier à l’autre. L’un d’eux met le feu à la charrette, et une fumée épaisse recouvre la barricade. Aveuglés, les miliciens commencent à se frapper entre eux.
        </p>
        <p>
          <strong>Le mage.</strong> Les personnages peuvent viser sa main lorsqu’elle dépasse de la coque, absorber la foudre par magie ou ordonner aux miliciens de jeter leurs boucliers cerclés de fer. En cas de réussite, le mage se retire, blessé à la jambe. En cas d’échec, un éclair traverse tout le premier rang.
        </p>
        <p>
          <strong>La fumée.</strong> Il faut éteindre le feu, ou se faire entendre par-dessus le tumulte pour que chacun retrouve son poste. En cas d’échec, un milicien est abattu par ses propres camarades.
        </p>
        <p>
          Après cette vague, un trait de baliste tiré depuis un navire fait s’écrouler une façade en travers de la rue du sud, qui passe derrière la halle aux filets. La grande rue est déjà encombrée par la foule, et les dernières familles qui se dirigeaient vers les remparts sont refoulées vers le quai.
        </p>

        <BookHeading>Troisième vague</BookHeading>
        <p>
          Une heure plus tard, les soldats dressent des échelles contre le mur, à côté de la porte. Ils gagnent les toits des maisons voisines et courent sur les tuiles pour prendre l’escouade à revers. Au même moment, Berthe reçoit une flèche dans la cuisse. Elle tombe du mauvais côté de la barricade et appelle à l’aide. Ses camarades s’apprêtent à la rejoindre sous le tir des archers.
        </p>
        <p>
          <strong>Les toits.</strong> Les personnages peuvent attendre les grimpeurs sur les tuiles ou renverser les échelles. En cas de réussite, aucun assaillant n’atteint la rue vivant. En cas d’échec, deux soldats sautent au milieu des miliciens et en blessent plusieurs avant d’être abattus.
        </p>
        <p>
          <strong>Berthe.</strong> Un personnage peut aller la chercher et la ramener sur son dos. Il peut aussi retenir ses camarades et renoncer à la secourir. Le problème est alors réglé si le jet réussit, mais Berthe meurt sur la plage après avoir appelé chacun d’eux par son prénom. En cas d’échec, les soldats l’atteignent avant tout secours et la tuent.
        </p>

        <BookHeading>Les réfugiés de la halle</BookHeading>
        <p>
          Pendant la troisième vague, les personnages voient passer Odalie et Nilo parmi les familles refoulées. Ne pouvant atteindre les remparts, Odalie conduit ses voisins à la halle aux filets, où elle s’était cachée enfant. Quarante personnes s’y enferment.
        </p>
        <p>
          Un personnage qui renonce à agir pendant cette vague peut ouvrir un passage à Odalie et à Nilo dans la foule de la grande rue et les conduire jusqu’aux remparts, sans jet. Tous deux sont alors hors de danger pour le reste du scénario, mais leurs voisins restent dans la halle. Après cette vague, l’ennemi se replie. Passez à la scène 5.
        </p>
      </BookSection>

      <BookSection title="4. La digue">
        <p>
          La digue est une étroite bande de pierre mouillée. Les trois balistes y sont installées à trente pas les unes des autres, chacune servie par deux soldats. Le claquement des câbles couvre les bruits pendant les tirs, mais le silence revient à chaque rechargement.
        </p>
        <Plan id="act-iii/storm-over-cyrodiil" cle="digue" />

        <BookHeading>Approcher de la digue</BookHeading>
        <p>
          Les personnages peuvent traverser le bassin allongés dans une barque, sous une bâche. Ils peuvent aussi longer la digue à pied du côté du large, sur les algues découvertes par la marée. Ce second chemin part de la plage, de l’autre côté de la porte du port, et doit être emprunté avant la première vague.
        </p>
        <p>
          Dans les deux cas, l’approche demande un jet de groupe de Furtivité DD 13, réussi si au moins la moitié des personnages y parvient. En cas de réussite, le premier jet effectué contre une baliste bénéficie d’un bonus de +2. En cas d’échec, un servant se penche au-dessus de l’eau. Un personnage peut le réduire au silence avec un jet DD 14, dans la compétence de son choix. Si ce jet échoue à son tour, l’alerte est donnée.
        </p>

        <BookHeading>Détruire les balistes</BookHeading>
        <p>
          <strong>Saboter.</strong> Arracher une goupille ou trancher un câble demande un jet de Crochetage ou d’Athlétisme DD 14 pour chaque baliste. En cas de réussite, l’escouade gagne 1 point de Moral. En cas d’échec, l’arme reste en état de tirer. L’alerte est donnée au deuxième jet qui n’atteint pas le DD, même s’il ne manque que 1 à 4 points.
        </p>
        <p>
          <strong>Attaquer les servants.</strong> Le combat doit être terminé en deux tours. Au-delà, le dernier soldat debout donne l’alerte. La baliste abandonnée peut ensuite être détruite sans jet, ce qui rapporte 1 point de Moral.
        </p>
        <p>
          <strong>Incendier la réserve d’huile.</strong> Des tonneaux sont entreposés entre les deux balistes les plus proches de la plage. Un jet de Destruction DD 14 provoque une explosion qui détruit les deux armes et rapporte 2 points de Moral. L’alerte est donnée que le jet soit réussi ou non. En cas d’échec, l’huile brûle sans endommager les balistes.
        </p>
        <p>
          Une baliste dont les personnages s’emparent peut aussi être retournée contre la plage. Elle compte alors comme détruite.
        </p>

        <BookHeading>L’alerte</BookHeading>
        <p>
          Lorsque l’alerte est donnée, un mage de bataille et trois soldats accourent depuis la plage. Les personnages peuvent les affronter ou plonger dans le bassin et rentrer à la nage, sans jet. Si l’alerte n’est jamais donnée, ils quittent la digue quand ils le souhaitent. En barque comme à la nage, ils peuvent accoster à l’endroit du quai de leur choix. Passez ensuite à la scène 5.
        </p>
      </BookSection>

      <BookSection title="5. L’incendie de la halle">
        <p>
          Cette scène commence à la fin de la troisième vague ou dès que la porte est prise. Lisez ou paraphrasez le texte suivant. Si la pierre a déjà été mise à l’abri, ne lisez que le premier paragraphe, puis reportez-vous à « Le marché de Syllandil ».
        </p>
        <ALire>
          <p>
            Un projectile enflammé passe en sifflant et traverse la toiture de la halle aux filets. Le bois goudronné s’embrase d’un seul coup, sur toute la longueur du bâtiment. La porte s’entrouvre à peine, puis se coince. Des doigts s’agrippent au battant, au milieu de la fumée. À l’intérieur, on tousse et on crie.
          </p>
          <p>
            À l’autre bout du quai, quatre soldats en armure dorée sortent de l’entrepôt numéro 7. Deux d’entre eux portent une caisse. Un cinquième personnage leur désigne une chaloupe amarrée au pied des marches.
          </p>
        </ALire>
        <Plan id="act-iii/storm-over-cyrodiil" cle="quai" />
        <p>
          Si Odalie et Nilo se trouvent dans la halle, un voisin en avertit les personnages. Le bâtiment est à quelques pas de la porte du port, et la pierre à deux cents. Dalia ne peut détacher aucun milicien, car l’ennemi se regroupe sur la plage. Si la porte a été prise, les soldats du Thalmor laissent passer tous ceux qui apportent de l’eau.
        </p>
        <p>
          L’<Pnj slug="inquisitor-syllandil">inquisiteur Syllandil</Pnj>, un vieux Haut-Elfe aux manières de professeur, dirige les voleurs. Les personnages ont pu l’espionner au scénario 4. Sa chaloupe est entrée par la passe pendant les combats, et il a trouvé l’entrepôt sans surveillance, car Olvar a désobéi à ses ordres et envoyé les gardes évacuer les familles. Selon les cas décrits dans « Préparer la partie », Cassian ou un officier tient son rôle.
        </p>
        <p>
          Accordez une minute de discussion aux joueurs, puis demandez à chacun où se rend son personnage.
        </p>
        <p>
          Si tout le groupe va à la halle, les voleurs embarquent la caisse. Si tout le groupe va à l’entrepôt, il rejoint les voleurs au bord de l’eau. Pendant ce temps, Olvar et quelques hommes, ou de simples habitants si le capitaine est mort, ne parviennent à sauver que vingt des quarante réfugiés. Si Odalie et Nilo étaient à l’intérieur, Nilo survit et sa grand-mère meurt.
        </p>
        <p>
          Si les personnages se séparent, jouez un tour de combat à l’entrepôt, puis le jet de la halle, puis la fin du combat.
        </p>

        <BookHeading>Sauver les réfugiés</BookHeading>
        <p>
          Une poutre est tombée derrière l’unique porte de la halle, et la foule la bloque davantage en poussant. Si Nilo est à l’intérieur, on l’entend compter à travers la fente. Odalie lui a promis que la porte s’ouvrirait avant cent, et il en est à soixante et onze.
        </p>
        <p>
          Le sauvetage se joue sur un seul jet. Demandez d’abord à chaque joueur ce que fait son personnage pour y contribuer, par exemple rassurer Nilo, calmer la foule ou jeter de l’eau sur les flammes. L’ensemble de ces actions donne un bonus de +2, quel que soit leur nombre.
        </p>
        <p>
          Ouvrir la porte demande un jet d’Athlétisme ou d’Altération DD 15. Une autre méthode, comme percer le mur à la hache, conserve le même DD avec la compétence appropriée. En cas de réussite, les quarante réfugiés sont sauvés. S’il manque de 1 à 4 points, ils le sont également, mais une poutre inflige 1d8 dégâts au sauveteur. En cas d’échec, le sauveteur subit 1d8 dégâts et quatre voisins meurent avant que la porte ne cède. Si Nilo est là, il compte les survivants, s’arrête à trente-six et recommence en touchant chaque épaule.
        </p>
        <p>
          Pendant le sauvetage, un personnage peut courir le long du quai et tenter de couler la chaloupe des voleurs avec un jet d’Archerie, de Destruction ou d’Athlétisme DD 14. Il ne pourra pas participer au dernier assaut (scène 6). En cas de réussite, l’embarcation sombre dans l’eau calme du bassin, et la caisse est repêchée avant le soir. La pierre est intacte. En cas d’échec, la chaloupe s’éloigne et les tireurs embarqués infligent 1d6 dégâts au personnage.
        </p>
        <p>
          Une chaloupe qui s’échappe chavire dans la passe lorsque la tempête éclate. Des pêcheurs retrouvent la caisse à la nuit tombée, sur les rochers du nord. La pierre est fêlée, ce qui cause une avarie, un défaut permanent du navire, au scénario 11.
        </p>

        <BookHeading>Reprendre la pierre</BookHeading>
        <p>
          La caisse est gardée par quatre soldats et leur chef. À chaque tour, deux des soldats la traînent vers l’eau au lieu d’attaquer. Les voleurs l’abandonnent et s’enfuient en chaloupe lorsqu’ils ont perdu deux soldats ou que leur chef a perdu la moitié de sa Santé. La pierre est alors intacte. Les personnages qui participent à ce combat sont trop loin de la porte du port pour prendre part au dernier assaut.
        </p>
        <p>
          Si Cassian commande les voleurs, il supplie les personnages de s’écarter. « Pardon. Laissez-moi passer, je vous en prie. Si je rentre sans cette caisse, mes compagnons seront pendus avec moi. » Tomas et Linneve, ou celui des deux qui a survécu, l’attendent à deux rues de là. Cassian change de camp si le groupe promet de les abriter et réussit un jet de Discours DD 14. Il se retourne alors contre ses quatre soldats, et ses compagnons rejoindront le bastion. Sans cette promesse, ou en cas d’échec, il s’excuse et attaque.
        </p>
        <p>
          Si les voleurs l’emportent ou si personne n’intervient, la chaloupe chavire dans la passe et la pierre revient fêlée. Sans secours à la halle, vingt réfugiés meurent, dont Odalie si elle s’y trouvait.
        </p>
        <p>
          Si Odalie est morte, Nilo demande après le combat à chaque passant où se trouve sa grand-mère. Il finit par poser la question au personnage qui lui a raconté l’évasion. Laissez au joueur le temps de répondre.
        </p>

        <BookHeading>Le marché de Syllandil</BookHeading>
        <p>
          Cette scène remplace les deux précédentes si la pierre a déjà été mise à l’abri. Devant l’entrepôt vide, Syllandil devine que les étrangers qui réclamaient la caisse depuis trois jours l’ont emportée. Il poste ses quatre soldats devant la halle en feu et envoie un habitant chercher les personnages. « Rendez-moi la pierre, et mes hommes vous aideront à ouvrir cette porte. Je vous en prie, décidez-vous vite. »
        </p>
        <p>
          Syllandil est sincère et s’offense qu’on l’accuse de vouloir brûler les réfugiés. Si on lui rappelle la promesse de Vaelion, il répond que le tir visait la porte et qu’il souhaite réparer cette erreur.
        </p>
        <p>
          Si les personnages rendent la pierre, il tient parole et les quarante réfugiés sont sauvés. Sa chaloupe chavire ensuite dans la passe, et la pierre revient le soir même, fêlée.
        </p>
        <p>
          S’ils l’attaquent ou tentent de forcer le passage, ses soldats se battent, puis s’enfuient à la deuxième perte ou lorsqu’il a perdu la moitié de sa Santé. La pierre reste cachée et intacte. Il faut encore ouvrir la halle, comme indiqué dans « Sauver les réfugiés ». Le dernier assaut a lieu à proximité, et les personnages peuvent y participer.
        </p>
        <p>
          S’ils lui remettent une fausse caisse, Syllandil pose la main sur le couvercle, ne sent aucune vibration et découvre la ruse. Une partie du toit s’effondre au même moment. Il ne reste plus aux personnages qu’à céder la pierre ou à combattre.
        </p>
        <p>
          S’ils refusent et s’en vont, Syllandil finit par faire ouvrir la halle malgré tout, mais il a trop attendu. Vingt réfugiés survivent. Si Odalie se trouvait à l’intérieur, elle meurt.
        </p>
        <p>
          Lorsque Cassian commande les voleurs, il propose le même marché à contrecœur, pour éviter la corde à ses compagnons et à lui-même. La promesse d’un abri et un jet de Discours DD 14 le font changer de camp, comme dans « Reprendre la pierre ».
        </p>

        <BookHeading>Le fragment</BookHeading>
        <p>
          Le fragment est le petit cristal bleu découvert au scénario 6. Il sert de clé à une machine de Masser et reste indispensable à la fin de la campagne. Si le groupe l’a perdu au scénario 7, il le retrouve obligatoirement ici. Dans le cas contraire, ignorez ce passage.
        </p>
        <p>
          Deux morceaux d’éthérium vibrent lorsqu’ils sont proches l’un de l’autre, et le chef des voleurs s’est servi du fragment pour repérer la pierre. Il le porte au cou dans un étui de plomb ouvert. L’étui tombe au cours d’un combat contre lui, ou est repêché avec la caisse si la chaloupe a coulé près du quai. Cassian le rend de lui-même s’il change de camp. Dans tous les autres cas, Nilo le ramasse sur le quai après la bataille et l’apporte à son personnage préféré.
        </p>
      </BookSection>

      <BookSection title="6. Le dernier assaut">
        <p>
          Si la porte est prise, ou si tout le groupe a passé la bataille sur la digue, passez directement à « La tempête ».
        </p>
        <ALire>
          <p>
            Le vent se lève brusquement. Les volets battent dans tout le quartier et des vagues se creusent dans le bassin. Au large, les navires de tête virent vers la haute mer.
          </p>
          <p>
            Sur la plage, les soldats se tournent vers leurs chaloupes. Un officier marche pourtant vers la porte, l’épée à la main, et monte sur la charrette calcinée. Deux hommes le suivent.
          </p>
        </ALire>
        <p>
          Dalia montre la mer aux miliciens. « Regardez, leurs navires s’en vont ! Encore un assaut, et c’est fini ! » Si Josse est toujours présent, il monte le premier sur les sacs.
        </p>
        <p>
          Les personnages qui se trouvent à la porte, y compris ceux qui reviennent de la halle, affrontent l’officier et ses deux soldats. Lorsqu’il a perdu la moitié de sa Santé, l’officier salue ses adversaires et se retire, et la porte est sauvée. Si les personnages sont vaincus ou prennent la fuite, la porte tombe, et Olvar meurt en la défendant.
        </p>
        <p>
          Si aucun personnage n’est disponible, l’escouade se bat seule et perd 2 points de Moral. S’il lui reste au moins 1 point, Dalia repousse l’officier et la porte est sauvée. À 0, l’ennemi entre dans le port et Olvar est tué.
        </p>

        <BookHeading>La tempête</BookHeading>
        <p>
          Les vagues passent par-dessus la digue, et la flotte gagne le large en abandonnant les soldats débarqués. Si la porte a été prise, ces derniers occupent le quai et respectent la promesse de Vaelion : aucun habitant désarmé n’est maltraité. Sinon, ils restent sur la plage. Dans les deux cas, privés de navires, ils se rendent le soir même au régiment de Serena.
        </p>

        <BookHeading>En cas de défaite</BookHeading>
        <p>
          Si tout le groupe est vaincu au cours du scénario, le Thalmor le capture pour l’interroger. Les personnages reprennent connaissance dans la cale d’un navire, les poignets liés et les pieds dans l’eau. Leurs affaires ont été jetées près d’eux, avec un coffret qui contient le fragment. La caisse a glissé contre la coque. Si les personnages avaient caché la pierre, les soldats ont fini par la trouver.
        </p>
        <p>
          Demandez aux joueurs quel personnage se libère le premier et par quel moyen. Toute idée raisonnable fonctionne, et ce personnage détache ensuite les autres. Le navire heurte alors un rocher et se remplit rapidement. Il faut être deux pour porter la pierre, et chaque personnage doit abandonner un objet de son choix pour passer par la brèche. Le groupe regagne Anvil à pied, le long de la côte, avec le fragment et une pierre fêlée.
        </p>
        <p>
          La bataille s’est achevée sans les personnages. Si le dernier assaut n’avait pas encore eu lieu, l’escouade l’a livré seule, comme indiqué plus haut. Si la halle était toujours fermée, vingt réfugiés sont morts, dont Odalie si elle s’y trouvait.
        </p>
      </BookSection>

      <BookSection title="7. La chapelle de Dibella">
        <p>
          Le soir, les blessés sont rassemblés derrière les remparts, dans la chapelle de Dibella, la déesse de la beauté et de l’amour. La caisse s’y trouve également, apportée par le groupe ou par les pêcheurs qui l’ont récupérée. Prévoyez au moins une demi-heure de jeu pour cette scène.
        </p>
        <ALire>
          <p>
            La pluie martèle le toit de la chapelle. Les bancs ont été repoussés contre les murs, et les blessés occupent toute la nef. Une prêtresse taille des bandages dans la nappe brodée de l’autel. Une autre lave le visage des morts et peigne leurs cheveux.
          </p>
          <p>
            Dans un angle, les bougeoirs posés près d’une caisse vibrent sans arrêt. Des chevaux s’arrêtent dehors. Une grande femme aux cheveux gris entre, son manteau rouge trempé, et s’agenouille tour à tour auprès de chaque blessé.
          </p>
        </ALire>
        <p>
          Avant que la nouvelle venue ne s’adresse au groupe, laissez les personnages retrouver les habitants qu’ils connaissent. Nilo, appuyé contre Odalie, réclame la fin de l’évasion. Si sa grand-mère est morte, il est assis seul près de la caisse, le panier de pain sur les genoux. Si Berthe a survécu, elle cherche quelqu’un pour allumer son four avant l’aube.
        </p>

        <BookHeading>La légate Serena</BookHeading>
        <p>
          La <Pnj slug="legate-serena-aquilios">légate Serena Aquilios</Pnj> a marché toute la journée avec son régiment et arrive après la bataille. Elle demande le nombre des morts. Olvar en a compté soixante et un, et les recherches continuent. S’il a été tué, Dalia répond à sa place.
        </p>
        <p>
          Serena remet ensuite au groupe un papier saisi sur un officier ennemi, dont Caeso a noté la traduction dans la marge.
        </p>
        <RuleBox title="L’ordre de l’officier" label="Document">
          <p>
            « Prendre tout l’éthérium. Capturer les savants vivants. Récupérer les tablettes des Dwemers. Retenir l’Empire ici jusqu’à la fin de l’assemblage, sur la côte d’Alinor. »
          </p>
        </RuleBox>
        <p>
          Laissez les joueurs interpréter la dernière ligne. La liste d’achats du scénario 1 peut les aider. Elle recense des centaines de pièces fabriquées par les Dwemers, un peuple d’ingénieurs disparu, et livrées près d’Alinor. S’ils comprennent que l’attaque était une diversion, Serena le confirme. Sinon, elle leur pose la question. « Ils ont envoyé vingt-cinq navires. Cinq voleurs suffisaient. Pourquoi les autres ? » Elle ignore quelle machine est assemblée là-bas.
        </p>
        <p>
          Elle sait en revanche que le Conseil, à la capitale, veut conserver la pierre. L’ordre est déjà en route et arrivera le lendemain vers midi. Elle invite donc les personnages à partir avec la caisse dès l’aube. En contrepartie, Caeso s’installera au bastion, embauchera les ouvriers et lui rendra compte de tout ce qui s’y passe. Le secrétaire l’apprend en même temps que le groupe. « Pardon. Est-ce que ma chambre aura une fenêtre ? »
        </p>

        <BookHeading>L’ordre d’arrestation</BookHeading>
        <p>
          Serena est venue arrêter les personnages s’ils ont refusé tous les alliés au scénario 8, ou s’ils ont livré à Vedran, l’envoyé de Morrowind, une copie du journal des Dwemers sans son accord à elle. Elle leur montre l’ordre, puis le range. Ce soir-là, un navire lui est plus utile qu’un procès, mais elle ne garantit rien pour la suite. La pierre et Caeso partent tout de même avec le groupe. Si Serena était l’alliée des personnages, cette alliance est rompue, et sa signature ne leur sera d’aucune aide au scénario 11.
        </p>

        <BookHeading>Trésor</BookHeading>
        <p>
          Si Olvar a survécu, il demande enfin aux personnages ce que contient la caisse. Quelle que soit leur réponse, il rédige pour eux un ordre au nom de la Légion et laisse en blanc l’objet de la demande. Au scénario 11, ce document donne un bonus de +2 auprès de Hestor Valens, le gardien d’un dépôt militaire.
        </p>
      </BookSection>

      <Adversaires
        liste={[
          { nom: 'Soldat du Thalmor', nombre: '2 à 4', sante: 12, garde: 12, attaque: 13, degats: '1d8', note: 'Deux par baliste, trois après l’alerte, quatre avec les voleurs, deux au dernier assaut. Vise en priorité le personnage qui donne les ordres.' },
          { nom: 'Mage de bataille', nombre: '1 sur la digue', sante: 12, garde: 13, attaque: 14, degats: '1d10', note: 'Se tient à distance et tire à travers la fumée.' },
          { nom: 'Officier du Thalmor', nombre: '1 au dernier assaut', sante: 22, garde: 14, attaque: 14, degats: '1d8', note: 'Deux attaques par tour. Se retire à la moitié de sa Santé. Mêmes chiffres pour Syllandil et Cassian.' }
        ]}
      />

      <BookSection title="Conclusion">
        <p>
          Avant le départ, chaque joueur choisit une personne à qui son personnage fait ses adieux. Si le groupe a promis un abri aux compagnons de Cassian, ils prennent place dans le chariot de Caeso. Cassian reste à Anvil pour renforcer l’escouade. Lisez ou paraphrasez ensuite le texte suivant.
        </p>
        <ALire>
          <p>
            Le chariot quitte Anvil au lever du jour, sous une pluie fine. À la sortie de la ville, l’eau ruisselle sur le visage de la grande sirène. Une roue s’enfonce dans la boue à ses pieds, et la caisse vibre doucement sous sa bâche.
          </p>
        </ALire>
        <p>
          Un docker salue la statue par le nom que les personnages lui ont donné, puis les aide à dégager la roue. Le scénario s’achève sur la route de l’est.
        </p>
        <p>
          Pendant la bataille, les Hauts-Elfes ont posé la dernière pièce du Numidium, qui s’est mis en marche. N’en dites rien aux joueurs. Leurs personnages rencontreront le géant trois jours plus tard, au scénario 10.
        </p>

        <BookHeading>Progression</BookHeading>
        <p>
          Chaque personnage gagne +1 dans une compétence qu’il a utilisée pendant ce scénario.
        </p>

        <BookHeading>Conséquences</BookHeading>
        <p>
          Notez les événements qui se sont produits pendant la partie. Le tableau suivant indique leurs effets sur la suite de la campagne.
        </p>
        <Bilan
          lignes={[
            { fait: 'La pierre d’éthérium est intacte.', change: 'Elle devient le cœur du navire et le porte sans défaut.', quand: 'Scénario 11' },
            { fait: 'La pierre est fêlée.', change: 'Le navire subit une avarie.', quand: 'Scénario 11' },
            { fait: 'Le groupe a repris le fragment perdu au scénario 7.', change: 'Il détient de nouveau la clé de la machine de Masser.', quand: 'Scénario 14' },
            { fait: 'Les quarante réfugiés sont sauvés.', change: 'Odalie et Nilo sont en vie, et tout le port connaît le nom des personnages.', quand: 'Scénario 15' },
            { fait: 'Trente-six réfugiés sont sauvés.', change: 'Odalie et Nilo sont en vie, mais quatre de leurs voisins sont morts.', quand: 'Scénario 15' },
            { fait: 'Vingt réfugiés sont morts.', change: 'Odalie est morte, sauf si un personnage l’a conduite aux remparts. Dalia recueille alors Nilo, ou une voisine si Dalia est morte. Une partie du port en veut aux personnages.', quand: 'Scénario 15' },
            { fait: 'La porte du port a tenu.', change: 'Olvar est en vie. Son ordre écrit donne un bonus de +2 auprès de Hestor Valens, le gardien du dépôt.', quand: 'Scénario 11' },
            { fait: 'La porte du port a été prise.', change: 'Olvar est mort, et le groupe ne possède pas son ordre écrit.', quand: 'Scénario 11' },
            { fait: 'Le groupe a promis un abri à Tomas et à Linneve.', change: 'Ils s’installent au bastion, ou celui des deux qui a survécu. Cassian reste un ami, et la dette contractée envers lui au scénario 7 est effacée.', quand: 'Scénarios 11 et 15' },
            { fait: 'Cassian a commandé les voleurs jusqu’au bout.', change: 'S’il a survécu, il disparaît avec ses compagnons et ne revient que dans l’épilogue du scénario 15.' },
            { fait: 'Serena a laissé partir la pierre.', change: 'Caeso vit au bastion, embauche les ouvriers et parle au nom de la légate.', quand: 'Scénarios 10 et 11' },
            { fait: 'Serena avait un ordre d’arrestation.', change: 'Une éventuelle alliance avec elle est rompue, et sa signature n’aide plus le groupe.', quand: 'Scénario 11' },
            { fait: 'Le groupe a lu l’ordre de l’officier.', change: 'Il sait que la guerre dissimule l’assemblage d’une machine près d’Alinor.', quand: 'Scénario 10' }
          ]}
        />
      </BookSection>
    </ScenarioPage>
  )
}
