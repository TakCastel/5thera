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

export const metadata: Metadata = { title: 'Premiers pas sur la lune rouge' }

export default function Page() {
  return (
    <ScenarioPage id="act-iv/ash-under-a-blue-world">
      <BookSection title="Introduction">
        <p>
          Les personnages viennent de se poser sur Masser, la grande lune rouge de Tamriel. Ils y cherchent le Pylône d’Aetherius, une machine très ancienne et la seule capable d’arrêter le Numidium, le géant de métal que les Hauts-Elfes ont lancé contre la capitale de l’Empire. Il leur reste un jour et une nuit pour la réveiller. Le Pylône se trouve au fond d’un puits, et ce puits s’ouvre dans un observatoire abandonné, enfoui sous la cendre.
        </p>
        <p>
          Ce scénario est une exploration. Masser n’a pas d’air, et la lanterne magique qui permet au groupe de respirer s’épuise à chaque lieu visité. Les personnages doivent donc choisir ce qu’ils prennent le temps d’explorer. Dans le dortoir de l’observatoire, le fantôme d’une pilote nommée Jazhira peut leur apprendre ce que coûte l’usage de la machine. Une fois le puits ouvert, le groupe découvre que son ennemi approche. Il doit alors décider de descendre aussitôt, malgré la fatigue, ou de se reposer d’abord.
        </p>

        <BookHeading>Contexte</BookHeading>
        <p>
          Le Pylône et l’observatoire ont été bâtis par des mages dont le nom est oublié. Des milliers d’années plus tard, une quarantaine de personnes s’y sont installées avec leurs enfants. Les unes étaient des Mananautes, les explorateurs du ciel de l’Empire, et les autres des Khajiits, le peuple des hommes-chats. Selon la forme des deux lunes à sa naissance, un Khajiit prend à l’âge adulte l’apparence d’un chat domestique, d’un homme-chat ou d’un tigre de combat. Les Khajiits vénèrent donc les lunes, et vivre sur Masser revenait pour eux à habiter chez leurs dieux.
        </p>
        <p>
          Le Pylône fournissait de l’air au village tant que quelqu’un occupait le siège de pierre placé à son pied. Les habitants s’y relayaient grâce à un cristal bleu, qui maintenait la machine éveillée pendant qu’ils changeaient de place. Un jour, la nourriture a manqué, et la moitié du village est partie chercher du grain sur Nirn à bord de son unique navire. Or ce navire avait besoin du cristal pour voler. Sans lui, le Pylône s’endort dès que l’occupant du siège se lève, et plus rien ne peut le réveiller.
        </p>
        <p>
          La pilote Jazhira s’est assise dans le siège pour deux mois. Le navire n’est jamais revenu. Elle a passé là le reste de sa vie, et elle y est morte. Son fantôme attend toujours les voyageurs, sans avoir compris qu’elle est morte.
        </p>
        <p>
          <Pnj slug="archmage-vaelion-sul">Vaelion Sul</Pnj>, l’archimage haut-elfe qui a fait reconstruire le Numidium, veut se servir du Pylône pour donner au monde une autre histoire, dans laquelle l’Empire n’aurait jamais existé. Il lui faut pour cela un cristal bleu semblable à celui du village. Les personnages en transportent un depuis le scénario 6, <strong>le fragment</strong>, découvert dans la ruine de l’Airain creux, et Vaelion vient le leur prendre. Son navire a décollé quelques heures après le leur. Comme il le porte par sa seule magie, sans cristal, il vole plus lentement et compte une dizaine d’heures de retard. Il se posera le soir même, et les personnages l’affronteront au scénario 14.
        </p>
        <RuleBox title="Les sources" label="Invention de campagne">
          <p>
            Les Mananautes et le lien entre les Khajiits et les lunes proviennent des jeux Elder Scrolls. L’observatoire, son village et Jazhira ont été créés pour cette campagne.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Préparer la partie">
        <p>
          Le scénario commence le matin, à bord de l’Espoir de Cyrodiil, le navire du groupe. Relevez sa Coque, qui mesure sa solidité depuis le scénario 11. Avec 2 points ou plus, le navire peut ramener les personnages sur Nirn. Avec 0 ou 1 point, il est couché sur le flanc et devra être réparé avant tout départ. Dites-le clairement aux joueurs, car leurs personnages n’ont pas d’autre moyen de rentrer.
        </p>
        <p>
          Demandez ensuite quel personnage porte le fragment. Le cristal est enfermé dans un coffret de plomb et vibre à l’approche du Pylône. Si les joueurs envisagent de le laisser à bord, un allié leur rappelle que la machine ne se réveillera pas sans lui. La grosse pierre d’Anvil, qui fait voler le navire, ne peut pas le remplacer : l’encoche de la machine a la taille d’un pouce, et la pierre exploserait si on tentait de la tailler.
        </p>

        <RuleBox title="La lanterne" label="Règle">
          <p>
            La lanterne crée une bulle d’air de dix pas autour de son porteur. Sa réserve est représentée par six crans. Dessinez six cases sur une feuille, placez-la à la vue de tous et barrez une case chaque fois que le groupe dépense 1 cran. Annoncez toujours aux joueurs le coût d’une action avant qu’ils ne se décident.
          </p>
          <p>
            Au moment où le groupe s’éloigne du navire (zone 1), barrez 1 cran pour chacune des situations suivantes qui s’applique à lui.
          </p>
          <ul className="mb-4 list-disc space-y-2 pl-6">
            <li>Les quatre alliés décrits en zone 1 accompagnent les personnages.</li>
            <li>Le navire s’est posé loin du cratère au scénario 12, ce qui allonge la marche.</li>
            <li>Le groupe n’a rapporté aucune plaque de verre enchanté au scénario 11. La lanterne a été montée avec des vitres de serre, et elle fuit.</li>
          </ul>
          <p>
            L’exploration coûte ensuite 1 cran à la fin de chacune des cinq scènes suivantes : la marche en surface (zones 1 et 2), la porte enterrée et son couloir (zones 3 et 4), la grande salle (zone 5), le dortoir (zone 6) et la serre (zone 7). Lorsque la lanterne est vide, chaque personnage perd 1d6 de Santé à la fin de chaque scène.
          </p>
        </RuleBox>
        <RuleBox title="Se déplacer sur Masser" label="Règle">
          <p>
            Les personnages ne pèsent presque plus rien. Ils sautent trois fois plus haut que sur Nirn et retombent en douceur, sans jet. Un saut risqué demande un jet d’Athlétisme DD 13. En cas d’échec, le personnage part trop loin et sort de la bulle d’air, ce qui lui fait perdre 1d6 de Santé, sauf si une corde le retient.
          </p>
        </RuleBox>
        <RuleBox title="Réussites et échecs" label="Règle">
          <p>
            Dans ce scénario, un jet n’est un échec que s’il manque au moins 5 points pour atteindre le DD. S’il en manque de 1 à 4, l’action réussit malgré tout, mais entraîne une complication mineure de votre choix. Le détail se trouve dans <Link href="/regles">les règles</Link>.
          </p>
        </RuleBox>

        <BookHeading>Retourner au navire</BookHeading>
        <p>
          Tant que le puits n’est pas ouvert, le groupe peut revenir une seule fois au navire pour remplir la lanterne. Le trajet prend plusieurs heures, et le groupe renonce ainsi au tour d’avance qu’une descente immédiate lui aurait donné sur Vaelion (voir « Descendre ou se reposer », zone 8). Les personnages peuvent en profiter pour dormir, avec les effets indiqués dans la même zone. Prévenez les joueurs qu’ils n’auront pas d’autre occasion de le faire avant le scénario 14.
        </p>

        <BookHeading>En cas de défaite</BookHeading>
        <p>
          Si tous les personnages s’effondrent, les compagnons restés à bord partent à leur recherche avec une seconde lanterne, conservée au navire pour ce genre de secours. Les personnages reprennent connaissance dans leurs hamacs avec une Blessure chacun, toute leur Santé, toute leur Magie et une lanterne pleine. Vaelion a rattrapé son retard pendant leur sommeil : considérez que le groupe est déjà retourné au navire et s’y est reposé.
        </p>
      </BookSection>

      <BookSection title="1. La plaine de cendre">
        <p>
          <Pnj slug="mananaut-savant-irius-quill">Irius Quill</Pnj>, le vieux savant à l’origine du voyage, attend cet instant depuis vingt ans et sort le premier. S’il est mort au scénario 11, Aude, une jeune mage du bord, tient son rôle pendant tout le scénario. Lorsque la passerelle s’abaisse, lisez ou paraphrasez le texte suivant.
        </p>
        <ALire>
          <p>
            La passerelle s’enfonce dans la cendre rouge sans produire le moindre bruit. Irius descend quelques marches, prend son élan et saute. Il s’élève jusqu’à la rambarde du navire en agitant les bras, puis retombe avec une extrême lenteur et atterrit de travers.
          </p>
          <p>
            La plaine s’étend jusqu’à une longue crête de roche, sous un ciel noir rempli d’étoiles. Derrière le navire se tient Nirn, votre monde, une immense sphère bleue où des nuages s’enroulent sur la mer.
          </p>
        </ALire>
        <Plan id="act-iv/ash-under-a-blue-world" cle="dehors" />
        <p>
          Demandez à chaque joueur quel est le premier geste de son personnage sur la lune. Au pied du navire, on respire encore l’air que retiennent les vitres du pont. Ces premiers instants ne coûtent donc aucun cran et permettent aux joueurs de se familiariser avec les règles de déplacement.
        </p>
        <p>
          Irius s’est foulé la cheville en retombant et ne peut pas accompagner le groupe. Il s’installe sur un tabouret à l’entrée du navire, avec les trois jeunes mages du bord, Aude, Corvus et Tibère, et demande aux personnages de tout observer pour le lui raconter, jusqu’aux cailloux. Si on lui propose de le porter, il refuse afin de ne pas épuiser la lanterne. « Je respire beaucoup, quand je suis content. »
        </p>

        <BookHeading>Les alliés</BookHeading>
        <p>
          Quatre alliés demandent à accompagner les personnages, s’ils ont pris part au voyage et sont encore en vie. Chacun de ceux qui viennent aidera le groupe une fois au scénario 14, pendant la bataille contre Vaelion, mais la présence des quatre coûte 1 cran. Expliquez la règle de la lanterne aux joueurs, puis demandez-leur qui ils emmènent.
        </p>
        <p>
          La magistère <Pnj slug="magister-calara-vorian">Calara Vorian</Pnj> étudie les cristaux bleus depuis quarante ans. Elle ne quitte pas le coffret des yeux et reprend son porteur dès qu’il l’incline.
        </p>
        <p>
          <Pnj slug="master-artificer-helvion-sarn">Helvion Sarn</Pnj>, l’artificier du navire, est terrifié à l’idée de sortir. Il s’attend à une catastrophe et tient à être présent pour la réparer.
        </p>
        <p>
          <Pnj slug="whisper-agent-silene-noct">Silene Noct</Pnj>, une espionne impériale, juge la machine trop dangereuse. Elle vient s’assurer que personne n’en copiera les plans, à commencer par Calara.
        </p>
        <p>
          <Pnj slug="redoran-envoy-vedran-relas">Vedran Relas</Pnj>, l’envoyé d’une grande famille d’Elfes noirs, est un homme digne et cérémonieux. Il a promis à sa fille de marcher sur la lune au nom de leur peuple.
        </p>

        <BookHeading>Les empreintes</BookHeading>
        <p>
          D’après Irius, l’entrée de l’observatoire se trouve au pied de la crête, quelque part sous la cendre. En chemin, les personnages découvrent des empreintes très anciennes, que l’absence de vent a conservées intactes. Des enfants se sont affrontés ici au saut en longueur, sous la surveillance d’un adulte. Celui-ci n’a pas bougé de tout le concours, et deux empreintes plus profondes marquent l’endroit où il tenait la lanterne. Un personnage peut tenter de battre le record des enfants avec un jet d’Athlétisme sans enjeu.
        </p>
        <p>
          Les empreintes se dirigent ensuite vers la crête et montent jusqu’au sommet (zone 2). Les villageois s’y rendaient chaque jour pour guetter le retour de leur navire. Au pied de la pente, un éboulement a recouvert les traces qui menaient à l’entrée de l’observatoire. Le sommet domine toute la plaine, ce qui en fait un bon point d’observation pour chercher cette entrée.
        </p>
      </BookSection>

      <BookSection title="2. La crête">
        <p>
          Au-delà du sommet, le sol tombe à pic dans un cratère immense. Vedran a gravi toute la pente d’un pas solennel, sans un seul bond. Sur la dernière pierre, son pied glisse. Il repousse par fierté la main qu’un compagnon lui tend, et ce geste suffit à le faire décoller. Il dérive à reculons au-dessus du vide, sans aucune prise, vers la limite de la bulle d’air.
        </p>
        <p>
          La chute serait lente et sans danger, mais Vedran étoufferait bien avant d’atteindre le fond. Il le comprend et regarde les personnages sans appeler à l’aide. Demandez aux joueurs comment ils réagissent.
        </p>

        <BookHeading>Rattraper Vedran</BookHeading>
        <p>
          Si les personnages se sont encordés avec lui avant l’ascension, ils le ramènent sans jet. Autrement, l’un d’eux peut lui lancer une corde en réussissant un jet d’Athlétisme ou de Survie DD 13. En cas d’échec, la corde le manque et Vedran s’agrippe à un rocher de la paroi, hors de la bulle d’air. Un personnage peut alors aller le chercher, ce qui lui fait perdre 1d6 de Santé. Si personne ne s’y risque, Vedran finit par lâcher prise.
        </p>
        <p>
          Un personnage peut aussi sauter derrière lui avec la lanterne, puis le ramener en s’aidant de la paroi. Le sauvetage réussit sans jet, mais coûte 2 crans, et les autres doivent retenir leur souffle au bord du cratère jusqu’à son retour.
        </p>
        <p>
          Une fois sauvé, Vedran s’assoit et regarde trembler ses mains. Il remercie plus tard, à voix basse, le personnage qui marche à côté de lui. Il estime désormais devoir la vie au groupe et acceptera, si on le lui demande au scénario 15, de prendre place dans le siège de la machine.
        </p>

        <BookHeading>Perdre Vedran</BookHeading>
        <p>
          Si les personnages le laissent partir ou ne parviennent pas à le ramener, Vedran retire sa chevalière, la bague aux armes de sa famille, et la lance de toutes ses forces vers eux. « Donnez-la à ma fille ! » Un personnage la rattrape. Vedran s’éloigne au-dessus du cratère et disparaît.
        </p>

        <BookHeading>En l’absence de Vedran</BookHeading>
        <p>
          Si Vedran n’accompagne pas le groupe, Helvion glisse à sa place. Sans secours, il lance aux personnages son carnet de réparations. Si Helvion est absent lui aussi, l’accident arrive à Corvus, le plus jeune des mages. Il devait rester au navire, mais il a supplié Irius de le laisser porter les cordes, et le savant a cédé. Sans secours, Corvus crie aux personnages de prévenir sa mère.
        </p>

        <BookHeading>Contourner la crête</BookHeading>
        <p>
          Si les personnages refusent de monter, ils cherchent l’entrée depuis la plaine, avec le jet décrit en zone 3. Une fois la porte trouvée, Vedran leur demande une minute pour aller voir le cratère depuis le sommet. Comme il ne peut pas s’éloigner de la lanterne, le groupe doit monter avec lui, et l’accident se produit. Si les personnages refusent encore, l’accident n’a pas lieu : Vedran n’est ni sauvé ni perdu.
        </p>
      </BookSection>

      <BookSection title="3. La porte enterrée">
        <p>
          Depuis le sommet, un personnage qui réussit un jet de Perception ou de Savoir (ciel et étoiles) DD 13 remarque, au pied de la crête, une ligne trop droite pour être naturelle. En cas d’échec, les personnages doivent redescendre fouiller les éboulis et trouvent la porte après avoir dépensé 1 cran.
        </p>
        <p>
          Cette ligne est le linteau d’une porte de pierre presque entièrement ensevelie. Les deux lunes y sont gravées. Lorsque le porteur du fragment s’en approche, une faible lueur apparaît au fond des traits, ce qui laisse deviner que le cristal peut servir de clé.
        </p>

        <BookHeading>Ouvrir la porte</BookHeading>
        <p>
          Si un personnage sort le fragment du coffret et le tend vers la gravure, avertissez les joueurs que la lueur grandit et qu’une telle lumière sera visible de très loin. S’il insiste, les deux lunes s’embrasent, la porte pivote et un rayon s’élève droit dans le ciel. Vaelion sait désormais où se poser, et ses gardes et lui agiront les premiers au scénario 14.
        </p>
        <p>
          Les personnages peuvent aussi dégager la porte à la main, ce qui coûte 1 cran. Le contour des deux lunes apparaît alors en entier, usé par les doigts des villageois. Il suffit de le suivre à son tour, une lune après l’autre dans l’ordre de leur lever, pour que la porte pivote sans émettre de lumière. Vaelion ne remarque rien.
        </p>
      </BookSection>

      <BookSection title="4. Le couloir des gardes">
        <ALire>
          <p>
            Un couloir large de trois mètres s’enfonce sous la crête, dans l’obscurité. Trois fosses le coupent sur toute sa largeur. Au-delà de la première, deux silhouettes en armure font les cent pas devant une grosse chaîne scellée au mur. Votre lumière les atteint, et elles se tournent ensemble vers vous. Derrière la vitre de leurs casques, il n’y a personne.
          </p>
        </ALire>
        <Plan id="act-iv/ash-under-a-blue-world" cle="couloir" />
        <p>
          Un petit bond suffit pour franchir chaque fosse, sans jet, à condition de baisser la tête à cause du plafond. Les deux gardes se tiennent entre la première et la deuxième.
        </p>
        <p>
          Ces hommes appartenaient au village. Dravi, le capitaine du navire disparu, leur avait demandé de lui ouvrir à son retour, et la mort ne les a pas libérés de cet ordre. Ils barrent le passage. « Halte ! Le mot de veille ? » Leur parler a tellement vieilli que les personnages doivent les faire répéter pour comprendre. Les gardes ne répondent à aucune question.
        </p>

        <BookHeading>Le mot de veille</BookHeading>
        <p>
          Un personnage qui lève la lanterne peut lire sur leurs cuirasses une consigne à demi effacée : « Ne quitte ton poste qu’à la relève. » Le mot attendu est « Relève », et toute phrase annonçant la fin de leur garde convient également. Une mauvaise réponse n’a pas de conséquence, et les gardes répètent leur question. Si les joueurs ne trouvent pas, attirez leur attention sur l’inscription.
        </p>
        <p>
          Lorsqu’ils entendent la réponse, les gardes ôtent leur casque et s’assoient côte à côte contre le mur, définitivement en repos. L’un des casques contient encore un peu d’air. Il permet à son porteur d’éviter, une seule fois, une perte de Santé due au manque d’air.
        </p>

        <BookHeading>Contourner ou combattre les gardes</BookHeading>
        <p>
          Les personnages peuvent reculer jusqu’à la porte, couvrir la lanterne et attendre que les gardes reprennent leur ronde. Ils sautent ensuite les deux premières fosses dans le noir et passent dans le dos des gardes. Chacun effectue un jet de Furtivité DD 14, puis un jet d’Athlétisme DD 13. Le groupe passe si au moins la moitié des personnages réussissent leurs deux jets. Dans le cas contraire, les gardes lui barrent de nouveau le chemin et redemandent le mot.
        </p>
        <p>
          Si les personnages attaquent, un garde tire la chaîne dès le premier coup. Un grondement monte des profondeurs : dans le puits du Pylône, de grandes lames de pierre destinées à arrêter les voleurs se mettent à tourner. Le groupe devra les traverser au scénario 14. Les gardes ne poursuivent pas les personnages qui s’enfuient, et le mot de veille met fin au combat à tout moment.
        </p>
      </BookSection>

      <BookSection title="5. La grande salle">
        <ALire>
          <p>
            Le couloir débouche dans une salle ronde de vingt mètres de large, coiffée d’une coupole. Un instrument colossal en occupe le centre, fait de cercles de laiton et de pierre emboîtés, dont les longs bras immobiles passent au-dessus de vos têtes. À gauche, derrière une petite porte basse, quelqu’un fredonne.
          </p>
        </ALire>
        <Plan id="act-iv/ash-under-a-blue-world" cle="salle" />
        <p>
          La porte basse est celle du dortoir (zone 6). À droite, une arche tapissée de cristaux brillants s’ouvre sur la serre (zone 7). Des marches passent sous l’instrument et mènent à une porte de pierre ronde, l’entrée du puits (zone 8). Rappelez aux joueurs le nombre de crans restants et le coût de chaque salle, soit 1 cran. Ils peuvent aussi se rendre directement au puits.
        </p>

        <BookHeading>L’instrument</BookHeading>
        <p>
          Les villageois utilisaient cet instrument pour observer Nirn, où vivaient leurs familles. Il s’est arrêté en même temps que le Pylône, à la mort de Jazhira. La présence du fragment suffit à le ranimer, à condition d’aligner ses bras sur les deux lunes.
        </p>
        <p>
          La manœuvre demande un jet de Savoir (ciel et étoiles) ou d’Altération DD 15. Sur une réussite, les joueurs désignent le personnage qui l’a observée avec le plus d’attention. Celui-ci bénéficiera d’un bonus de +2 au scénario 14 pour accorder le fragment, c’est-à-dire pour régler le cristal dans la machine. En cas d’échec, l’instrument s’allume malgré tout, mais personne ne gagne ce bonus. Le personnage qui a fait le jet est ébloui et subit un malus de -2 aux jets de Perception jusqu’à son prochain repos. Dans les deux cas, lisez ou paraphrasez le texte suivant.
        </p>
        <ALire>
          <p>
            Les cercles se mettent à tourner en silence, et l’image de Nirn emplit la salle jusqu’à la coupole. Au sud de la Cité impériale, un point de laiton traverse les champs. Autour de lui, chaque village apparaît en double, à la fois intact et en flammes. Puis l’une des deux images s’efface, et il ne reste parfois que l’incendie.
          </p>
          <p>
            Une seconde lumière, petite et dorée, brille loin au-dessus des nuages. Elle a déjà parcouru plus de la moitié de la distance qui sépare Nirn de Masser.
          </p>
        </ALire>
        <p>
          Le point de laiton est le Numidium, et la lumière dorée le navire de Vaelion. Les personnages connaissent l’existence de ce navire s’ils ont lu les papiers de Lucan, le saboteur du scénario 11. Sinon, un allié reconnaît un Oiseau du soleil, un antique vaisseau haut-elfe que seul l’archimage Vaelion sait encore piloter. À cette vitesse, il arrivera le soir même.
        </p>

        <BookHeading>Les inscriptions</BookHeading>
        <p>
          Le socle de l’instrument porte les mêmes signes que la carte du ciel qui a guidé le navire. Les personnages les ont eus sous les yeux pendant toute la traversée et les déchiffrent sans jet. Ces signes décrivent le rôle du Pylône, que vous pouvez expliquer aux joueurs à l’aide de l’encadré suivant.
        </p>
        <RuleBox title="Le rôle des lunes" label="À dire aux joueurs">
          <p>
            Le monde ressemble à un bateau à quai, qui pourrait dériver vers plusieurs histoires. Dans l’une, un village est debout. Dans une autre, il a brûlé. Les deux lunes sont la corde qui retient ce bateau et qui garantit qu’une seule histoire existe.
          </p>
          <p>
            Le Numidium secoue le bateau. Il mélange les histoires autour de lui et ne peut marcher que dans ce mélange. Lorsque Masser brille au-dessus de lui, la corde se tend et il s’arrête.
          </p>
          <p>
            Le Pylône commande les lunes. Il peut tendre la corde au maximum et immobiliser le géant.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="6. Le dortoir">
        <ALire>
          <p>
            Une quarantaine de hamacs, dont plusieurs très petits, pendent le long des murs de cette salle basse. Près de l’entrée, un poteau de bois porte des marques à hauteur d’enfant, chacune accompagnée d’un prénom. Les deux dernières indiquent Nisha et Zaïra.
          </p>
          <p>
            Au fond, sous une fresque où des chats de toutes tailles marchent vers deux lunes, une Khajiite au museau blanc est assise par terre, un châle bleu sur les épaules. Elle recoud un petit hamac en fredonnant une berceuse. L’aiguille passe et repasse, mais le trou reste ouvert. La fresque est visible à travers son corps.
          </p>
        </ALire>
        <Plan id="act-iv/ash-under-a-blue-world" cle="dortoir" />
        <p>
          Jazhira est une grand-mère bavarde et un peu grondeuse, ravie de recevoir de la visite. Comme beaucoup de Khajiits, elle parle d’elle-même à la troisième personne. Elle commence par demander aux personnages de fermer la porte, puis se plaint de Nisha, qui a déchiré son hamac en y montant avec ses bottes. Nisha et Zaïra, les deux filles du forgeron, sont parties avec le navire.
        </p>
        <p>
          Lorsqu’elle comprend que les visiteurs viennent de Nirn, elle suppose qu’ils y ont vu les siens et leur demande des nouvelles de Dravi, des petites et des autres passagers. « Ils allaient chercher du grain, deux mois, pas plus. Est-ce qu’ils sont bien arrivés ? » Rappelez aux joueurs ce qu’Irius leur a raconté pendant la traversée : un jour, les navires ont cessé de rentrer de Masser, et en vingt ans de recherches il n’a pas retrouvé une seule trace de leurs passagers.
        </p>

        <BookHeading>Répondre à Jazhira</BookHeading>
        <p>
          La réponse des personnages détermine ce que Jazhira acceptera de leur dire. Dans tous les cas, elle leur explique le fonctionnement du siège. Un personnage khajiit bénéficie d’un bonus de +2 aux jets suivants, car elle est heureuse de retrouver quelqu’un de son peuple. Un personnage qui possède une véritable aiguille et recoud le petit hamac bénéficie du même bonus. Jazhira regarde le trou se refermer enfin et lui demande de continuer.
        </p>
        <p>
          <strong>Dire la vérité.</strong> Annoncer à Jazhira que le navire a disparu demande un jet de Discours DD 13. Sur une réussite, elle a du chagrin, mais remercie les personnages de leur franchise et répond à toutes leurs questions. Elle leur enseigne aussi son geste contre la peur : toucher chaque doigt avec le pouce, en prononçant à chaque fois le prénom d’une personne aimée. Ce geste permettra à un personnage de relancer un jet de Sang-froid au scénario 14. En cas d’échec, l’annonce est trop brutale : Jazhira pleure, explique le siège, puis reprend son ouvrage et se tait.
        </p>
        <p>
          <strong>Mentir.</strong> Lui faire croire que les siens sont arrivés demande un jet de Discours DD 14. Sur une réussite, elle réclame des détails. Elle veut savoir quel temps il faisait, ce que les petites ont mangé et comment Dravi s’est excusé de son retard, et le joueur doit inventer les réponses. Elle explique ensuite le siège et ne répond qu’à une seule autre question. En cas d’échec, elle devine le mensonge sans se fâcher, explique le siège, puis demande à rester seule.
        </p>
        <p>
          <strong>Garder le silence.</strong> Jazhira comprend que le navire n’est pas arrivé. Elle explique le siège, puis demande à rester seule.
        </p>

        <BookHeading>Le regret de Jazhira</BookHeading>
        <p>
          Cette scène se produit seulement si les personnages ont dit la vérité à Jazhira et réussi leur jet. Elle prend conscience que des siècles ont passé. Elle leur confie qu’en tant que pilote, elle aurait dû tenir la barre. Comme elle occupait le siège, Dravi l’a tenue à sa place. Elle lui avait signalé un défaut dans la voile de gauche et demandé d’attendre la réparation, mais les enfants avaient faim, et il est parti. Elle demande au personnage le plus proche si le navire serait arrivé avec elle à la barre.
        </p>
        <p>
          Personne ne connaît la réponse, et aucune n’est meilleure qu’une autre. Laissez le joueur répondre librement. Jazhira tente ensuite de prendre la main du personnage, et ses doigts passent au travers. Elle comprend alors qu’elle est morte elle aussi.
        </p>

        <BookHeading>L’explication du siège</BookHeading>
        <p>
          Jazhira entend vibrer le fragment et devine que les personnages veulent réveiller le Pylône, qu’elle appelle « le pilier ». Elle refuse de les laisser descendre sans leur en apprendre le prix. Un cristal comme le leur réveille la machine, qui fournit alors de l’air et maintient les lunes en place. Mais s’il y reste une nuit entière, il est vide pour un an. Les villageois préféraient donc confier la machine à l’un d’eux, car elle fonctionne sans cristal tant que le siège est occupé.
        </p>
        <p>
          Interrogée sur la possibilité de quitter le siège, elle explique que les villageois se relayaient tous les soirs. Ils posaient la pierre, changeaient de place, puis la reprenaient, ce qui l’usait à peine. Lorsque Dravi l’a emportée pour faire voler le navire, tout relais est devenu impossible. Si Jazhira s’était levée, le pilier se serait endormi, et le village n’aurait plus eu d’air que pour quelques jours. Ses propres enfants étaient grands, et elle s’est portée volontaire.
        </p>
        <p>
          À qui veut savoir comment elle a tenu, elle répond que le pilier nourrit son occupant et lui permet de dormir. Au début, les villageois descendaient chaque jour lui raconter leurs disputes. Puis ils ont vieilli et sont morts les uns après les autres. Depuis la mort du dernier, elle chante.
        </p>
        <p>
          La fin de son récit varie selon ce qu’elle sait. Si elle a compris qu’elle est morte, elle raconte qu’elle s’est éteinte un soir dans le siège, que le pilier s’est arrêté et que ses mains le traversent lorsqu’elle essaie de le remettre en marche. Sinon, elle croit s’être endormie et attribue à la fatigue le fait que ses mains glissent désormais sur la pierre. Laissez les joueurs décider s’ils la détrompent. Son squelette est toujours assis au pied de la machine, vêtu du même châle bleu, et les personnages le découvriront au scénario 14.
        </p>
        <RuleBox title="Le prix de la machine" label="Règle">
          <p>
            La fin de la campagne repose sur les quatre points suivants. Assurez-vous que tous les joueurs les ont compris.
          </p>
          <ul className="mb-4 list-disc space-y-2 pl-6">
            <li><strong>Arrêter le Numidium pour une nuit.</strong> Le fragment suffit. Le géant reste immobile jusqu’au matin, puis le cristal est vide pour un an.</li>
            <li><strong>L’arrêter pour toujours.</strong> Quelqu’un doit passer sa vie dans le siège, sur Masser. S’il se lève, le Numidium repart.</li>
            <li><strong>Se relayer.</strong> Un relais demande un cristal plein, donc un nouveau voyage un an plus tard.</li>
            <li><strong>Détruire la machine.</strong> C’est possible, mais Jazhira en ignore les conséquences. Les personnages les apprendront au scénario 15.</li>
          </ul>
        </RuleBox>

        <BookHeading>La demande de Jazhira</BookHeading>
        <p>
          Au moment où les personnages quittent le dortoir, Jazhira les rappelle, même si elle avait demandé à rester seule. Elle voudrait qu’à leur retour ils cherchent la trace des siens en Elsweyr, le pays des Khajiits, où quelqu’un se souvient peut-être de Nisha, de Zaïra ou de Dravi. Si elle les croit arrivés à bon port, elle confie seulement aux personnages un message pour les petites : leur hamac est prêt. Elle reprend ensuite sa berceuse.
        </p>
        <p>
          Notez les promesses des personnages et le fait qu’ils ont entendu cet air. Les deux fillettes ont en réalité survécu et fondé une famille. L’une de leurs descendantes, une très vieille femme, chantera la suite de la berceuse dans les épilogues du scénario 15. Ne le révélez pas aux joueurs.
        </p>

        <BookHeading>Si les personnages évitent le dortoir</BookHeading>
        <p>
          La berceuse se fait de nouveau entendre lorsque les personnages s’apprêtent à ouvrir le puits. S’ils descendent sans avoir rencontré Jazhira, elle viendra leur expliquer le siège au scénario 15.
        </p>
      </BookSection>

      <BookSection title="7. La serre">
        <ALire>
          <p>
            La lumière de la lanterne se reflète dans des milliers de cristaux, qui recouvrent les murs du sol au plafond. Des bacs de terre sont encore alignés au milieu de la salle, chacun avec un nom inscrit sur une planchette. Au fond se dressent une vingtaine de petites pierres gravées.
          </p>
        </ALire>
        <Plan id="act-iv/ash-under-a-blue-world" cle="serre" />
        <p>
          Le village cultivait ici ses légumes. La serre pouvait nourrir vingt personnes, et le village en comptait quarante, d’où le voyage de Dravi. Les pierres du fond portent chacune un prénom. Ce sont les tombes des derniers habitants, et l’une d’elles est celle du fils de Jazhira.
        </p>

        <BookHeading>Les cristaux de sucrelune</BookHeading>
        <p>
          Les Khajiits cultivaient aussi la canne à sucrelune. Ils en tirent un sucre qui provoque des visions et qu’ils considèrent comme de la lumière de lune tombée sur la terre. Au fil des siècles, ce sucre a cristallisé sur les murs en emprisonnant un peu d’air, et un souffle tiède suffit à le faire fondre. Le groupe peut ainsi remplir en partie sa lanterne, à condition de respirer le sucre avec l’air. Avertissez les joueurs de ce risque.
        </p>
        <p>
          Si les personnages font fondre les cristaux, la lanterne regagne 2 crans en tout, sans dépasser son niveau de départ. Chacun effectue ensuite un jet de Sang-froid DD 13. Sur une réussite, le personnage perçoit seulement quelques couleurs dansantes et garde un goût sucré sur la langue. En cas d’échec, il a une vision.
        </p>
        <p>
          Au scénario 11, un personnage a peut-être dit la vérité au fantôme de la bibliothèque et obtenu ainsi un bonus de +2 à un seul jet de Sang-froid. Avant le jet, rappelez à son joueur que, s’il l’utilise ici, il n’en disposera plus devant le Pylône.
        </p>
        <RuleBox title="Une vision du sucrelune" label="Événement étrange">
          <p>
            Le personnage voit la vie qu’il aurait menée s’il n’avait jamais été emprisonné. Demandez à son joueur de la décrire en deux ou trois phrases, en précisant la maison qu’il habite et les personnes qui partagent sa table. Cette vie est heureuse, mais aucun de ses compagnons n’en fait partie, puisqu’ils ne se sont jamais rencontrés. La vision prend fin lorsqu’un autre personnage lui saisit le bras.
          </p>
          <p>
            Notez les mots exacts du joueur. Au scénario 14, Vaelion proposera au personnage de lui donner réellement cette vie. Si plusieurs personnages ont eu une vision, conservez la plus tentante.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="8. Le puits">
        <p>
          Au bas des marches, une porte ronde semblable à une meule de moulin ferme l’entrée du puits. Elle a roulé en place lorsque le Pylône s’est arrêté et retient depuis tout l’air qui se trouve derrière elle. Sa serrure est formée d’anneaux gravés de lunes, qu’il faut tourner jusqu’à la lune du jour. Il s’agit d’un croissant presque invisible, car la nouvelle lune est pour le lendemain.
        </p>

        <BookHeading>Ouvrir la porte ronde</BookHeading>
        <p>
          Vaelion devra emprunter le même chemin que les personnages. Chaque obstacle qu’ils laissent derrière eux leur donne 1 tour d’avance devant la machine, au scénario 14. Prévenez-en les joueurs.
        </p>
        <p>
          Aligner les anneaux demande un jet de Savoir (ciel et étoiles) ou de Crochetage DD 14. Sur une réussite, la porte s’ouvre et les personnages pourront la refermer derrière eux, ce qui obligera Vaelion à la forcer. Le groupe gagne 1 tour d’avance. En cas d’échec, un anneau se tord. La porte s’ouvre au bout d’une heure, mais ne peut plus être refermée, et le groupe ne gagne pas d’avance.
        </p>
        <p>
          Un pied-de-biche vient rapidement à bout de la serrure, sans jet. La porte reste alors ouverte pour Vaelion, et le groupe ne gagne pas d’avance non plus.
        </p>
        <p>
          Si les personnages ont capturé vivant le saboteur Lucan au scénario 11, celui-ci leur a appris que Vaelion viendrait, et ils ont emporté des câbles en prévision. Une fois la porte ouverte, ils peuvent les tendre en travers du puits et y arrimer de grosses pierres, en laissant un passage par lequel ils se glisseront pour descendre. Demandez à un joueur de décrire cette barricade. Elle donne 1 tour d’avance, qui s’ajoute à celui de la porte.
        </p>

        <BookHeading>Le retour de l’air</BookHeading>
        <p>Lorsque la porte s’ouvre, lisez ou paraphrasez le texte suivant.</p>
        <ALire>
          <p>
            La porte ronde roule sur le côté, et un vent froid vous frappe au visage. Il siffle entre les bras de l’instrument et s’engouffre dans le couloir, au bout duquel la porte aux deux lunes claque. La flamme de la lanterne se couche, puis se redresse.
          </p>
          <p>
            Un puits immense s’ouvre à vos pieds, avec des paliers de pierre accrochés à la paroi. Tout au fond, une lumière pâle s’allume et s’éteint lentement. Le cristal bat au même rythme dans son coffret.
          </p>
        </ALire>
        <p>
          L’air du puits a rempli l’observatoire pour plusieurs jours, ainsi que la lanterne. Cessez de compter les crans. La porte extérieure se rouvre d’une simple poussée, et le trajet jusqu’au navire est désormais sans danger. Les personnages peuvent aussi visiter les salles qu’ils ont négligées. La première visite est sans conséquence, mais la deuxième leur fait perdre le tour d’avance d’une descente immédiate.
        </p>

        <BookHeading>Le message d’Irius</BookHeading>
        <p>
          Depuis l’ouverture du puits, le fragment et la grosse pierre du navire vibrent ensemble et transmettent la voix d’Irius, qui sort du coffret en grésillant. Le savant a vu dans le ciel une lumière dorée qui grossit et se dirige vers eux. « L’archimage arrive ! Pardon, je commence par la fin. Vous m’entendez ? »
        </p>
        <p>
          Irius explique la situation. Vaelion veut le cristal. Le lendemain, la nouvelle lune ne retiendra plus le Numidium, et la machine doit donc être réveillée cette nuit. S’ils partent sur-le-champ, les personnages la rejoindront avant l’archimage. S’ils dorment quelques heures, il leur restera juste assez de nuit. Vaelion, qui ne peut rien faire de la machine sans leur cristal, guettera alors leur départ et les suivra de près.
        </p>
        <p>
          L’archimage ne s’intéresse qu’au coffret, et l’équipage ne court aucun danger tant que les personnages l’ont avec eux. S’ils reviennent dormir à bord, Irius éteindra toutes les lampes pour cacher le navire. Si les personnages lui parlent de Jazhira et du siège, il reste un moment silencieux, puis demande si elle est restée longtemps seule.
        </p>

        <BookHeading>Descendre ou se reposer</BookHeading>
        <p>
          Les personnages doivent maintenant choisir l’une des possibilités suivantes. S’ils sont déjà retournés au navire pour remplir la lanterne, ils ont perdu leur tour d’avance et pris leur repos : ils ne peuvent plus que descendre.
        </p>
        <p>
          <strong>Descendre immédiatement.</strong> Les personnages conservent leurs blessures et ne récupèrent pas de Magie. Ils gagnent 1 tour d’avance au scénario 14, qui s’ajoute à ceux de la porte et de la barricade.
        </p>
        <p>
          <strong>Dormir au navire.</strong> Quelques heures de sommeil rendent à chaque personnage toute sa Santé et toute sa Magie. Si Helvion est vivant, il en profite pour effectuer des réparations, et la Coque gagne 1 point. Le groupe ne gagne pas de tour d’avance.
        </p>
        <p>
          <strong>Dormir dans le dortoir.</strong> Les personnages récupèrent également toute leur Santé et toute leur Magie, mais le navire n’est pas réparé et le groupe ne gagne pas de tour d’avance. S’ils connaissent Jazhira, elle veille sur eux en fredonnant. Des bruits de pas dans le couloir les réveillent : Vaelion vient d’entrer dans l’observatoire. Ils ont tout juste le temps de courir au puits et d’y sauter.
        </p>
      </BookSection>

      <Adversaires
        liste={[
          { nom: 'Garde mort du couloir', nombre: '2 en zone 4', sante: 14, garde: 12, attaque: 14, degats: '1d8', note: 'Un sort de Guérison lui inflige 1d6 dégâts supplémentaires. Il cesse le combat s’il entend le mot « Relève ».' }
        ]}
      />

      <BookSection title="Conclusion">
        <p>
          Lorsque les personnages s’apprêtent à descendre, la berceuse s’interrompt. Jazhira est sortie du dortoir et se tient en haut des marches. Elle leur montre, par la porte basse restée ouverte, une couverture pliée sur un hamac. « Emportez-la, il fait froid en bas. Le jour où Jazhira s’est assise, elle n’y a pas pensé. » Demandez aux joueurs quel personnage va chercher la couverture, et laissez-leur le temps de répondre.
        </p>
        <p>
          Cette rencontre n’a pas lieu si les personnages n’ont jamais vu Jazhira ou s’ils fuient devant Vaelion. Ils entendent alors seulement la berceuse, très faible, derrière la porte basse.
        </p>
        <p>
          Demandez enfin quel personnage saute le premier. Le scénario s’achève lorsqu’il s’élance vers le premier palier, et le scénario 14 commence dans le puits.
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
            { fait: 'Le groupe a ouvert la porte enterrée avec le fragment.', change: 'Vaelion a vu la lumière. Ses gardes et lui agissent les premiers pendant la bataille.', quand: 'Scénario 14' },
            { fait: 'Le groupe a combattu les deux gardes morts.', change: 'Des lames de pierre tournent dans le puits, et il faut les traverser.', quand: 'Scénario 14' },
            { fait: 'Le groupe a réussi à aligner les bras de l’instrument.', change: 'Le personnage désigné par les joueurs a un bonus de +2 pour accorder le fragment au Pylône.', quand: 'Scénario 14' },
            { fait: 'Le groupe a dit la vérité à Jazhira et réussi son jet.', change: 'Son geste contre la peur permet à un personnage de relancer un jet de Sang-froid.', quand: 'Scénario 14' },
            { fait: 'Jazhira sait qu’elle est morte.', change: 'Elle peut tenir compagnie au gardien, si quelqu’un reste sur Masser.', quand: 'Scénario 15' },
            { fait: 'Le groupe n’a pas rencontré Jazhira.', change: 'Elle vient elle-même lui expliquer le siège.', quand: 'Scénario 15' },
            { fait: 'Un personnage a promis à Jazhira de chercher les passagers du navire.', change: 'Il se rend en Elsweyr, où la berceuse se chante encore.', quand: 'Épilogues du scénario 15' },
            { fait: 'Un personnage a eu une vision dans la serre.', change: 'Vaelion lui propose cette vie, décrite avec les mots exacts du joueur.', quand: 'Scénario 14' },
            { fait: 'Le groupe a sauvé Vedran.', change: 'Vedran estime lui devoir la vie. Si on le lui demande, il accepte de prendre place dans le siège.', quand: 'Scénario 15' },
            { fait: 'Vedran a disparu au-dessus du cratère.', change: 'Il manque pendant la bataille, et sa bague doit être rapportée à sa fille, en Morrowind.', quand: 'Scénarios 14 et 15' },
            { fait: 'Helvion ou Corvus a disparu à la place de Vedran.', change: 'Il est mort. Calara ou Silene reprend le rôle d’Helvion dans les scènes où il devait intervenir, et Aude celui de Corvus.', quand: 'Scénarios 14 et 15' },
            { fait: 'Le groupe a aligné les anneaux de la porte ronde.', change: 'Il peut la refermer derrière lui et gagne 1 tour d’avance.', quand: 'Scénario 14' },
            { fait: 'Le groupe a construit une barricade en haut du puits.', change: 'Vaelion doit la dégager. Le groupe gagne 1 tour d’avance.', quand: 'Scénario 14' },
            { fait: 'Le groupe est descendu sans se reposer.', change: 'Il conserve ses blessures et gagne 1 tour d’avance, sauf s’il est retourné au navire pour remplir la lanterne ou s’il a visité deux salles après l’ouverture du puits.', quand: 'Scénario 14' }
          ]}
        />
      </BookSection>
    </ScenarioPage>
  )
}
