import type { Metadata } from 'next'
import { Adversaires } from '@/components/Adversaires'
import { ALire } from '@/components/ALire'
import { Bilan } from '@/components/Bilan'
import { BookHeading } from '@/components/BookHeading'
import { BookSection } from '@/components/BookSection'
import { EnJeu } from '@/components/EnJeu'
import { Pnj } from '@/components/Pnj'
import { RuleBox } from '@/components/RuleBox'
import { ScenarioPage } from '@/components/ScenarioPage'

export const metadata: Metadata = { title: 'L’Espoir de Cyrodiil' }

export default function Page() {
  return (
    <ScenarioPage id="act-iii/dawn-of-cyrodiil">
      <BookSection title="L’essentiel">
        <p>
          Les personnages sont au bastion, la forteresse où leurs alliés construisent un vaisseau capable de quitter le
          monde. Ils veulent s’en servir pour rejoindre Masser, la grande lune rouge, parce qu’une machine ancienne y
          commande les lunes et qu’elle seule peut arrêter le Numidium. Ce géant de laiton a été lancé contre l’Empire
          par le Thalmor, le gouvernement des Hauts-Elfes. Il s’immobilise chaque fois qu’on voit Masser dans le ciel,
          mais on ne la verra plus à la prochaine nouvelle lune. Le navire doit donc partir avant, le soir où les deux
          lunes s’alignent, et ce soir arrive dans un peu plus de deux semaines.
        </p>
        <p>
          Il manque trois pièces au vaisseau. Les personnages vont les chercher dans l’ordre qu’ils veulent : l’une dans
          un dépôt de l’Empire, une autre dans une bibliothèque hantée, la dernière dans un marais occupé par l’ennemi.
          Chaque fois qu’ils s’absentent, un employé du chantier payé par le Thalmor en profite pour abîmer le navire en
          cachette. Ils doivent aussi découvrir qui c’est.
        </p>
        <p>
          Le vaisseau partira de toute façon à la fin du scénario, et le choix des joueurs porte sur la manière dont ils
          se préparent. S’ils se dépêchent, ils décolleront avant l’arrivée de l’armée ennemie, mais dans un navire
          fragile. S’ils prennent le temps d’aider les gens et de surveiller le chantier, le navire sera plus solide,
          mais l’ennemi aura le temps d’approcher.
        </p>
      </BookSection>

      <BookSection title="Un navire volant sous la cour">
        <p>
          Quatre jours ont passé depuis le conseil du scénario 10, où le groupe a décidé d’aller sur la lune. Le
          vaisseau prend forme dans la cale sèche, l’immense cave creusée sous la cour du bastion. Une quarantaine
          d’ouvriers y travaillent jour et nuit sur une vieille coque de navire volant, fabriquée par les Dwemers, le
          peuple d’ingénieurs disparu. L’Empire la gardait depuis deux siècles dans un hangar du lac Rumare sans savoir
          ce que c’était. On
          l’a apportée en morceaux et remontée ici.{' '}
          <Pnj slug="aide-caeso-vibius">Caeso Vibius</Pnj>, l’assistant de la légate Serena, vit au bastion depuis la
          bataille d’Anvil et s’occupe des embauches, du courrier et des vivres. Il fallait un nom pour ses papiers, et
          il a inscrit « l’Espoir de Cyrodiil ». Les charpentiers en ont ri pendant deux jours, puis ils s’y sont
          habitués, et maintenant ils disent « l’Espoir ».
        </p>
        <p>
          Deux assemblées de mages rivales, le Synode et le Collège des Murmures, ont envoyé du monde sur le chantier.
          Elles l’ont fait même si le groupe ne s’est allié ni à l’une ni à l’autre, car la guerre a commencé et ce
          navire est la
          seule réponse qu’on ait trouvée au Numidium. Rappelez-vous que la{' '}
          <Pnj slug="magister-calara-vorian">magistère Calara Vorian</Pnj>, qui représente le Synode, refusait au scénario 8
          qu’un mage du Collège approche de son travail. Elle a changé d’avis en apprenant ce qu’est le géant. Elle a
          proposé une trêve à Silene Noct, l’espionne du Collège, et elles travaillent maintenant dans la même cale.
          Elles se parlent surtout par l’intermédiaire des ouvriers.
        </p>

        <BookHeading>Deux pierres qui chantent ensemble</BookHeading>
        <p>
          Il y a deux morceaux d’éthérium au bastion, ce cristal bleu chargé d’énergie, et vos joueurs risquent de les
          confondre. La grosse pierre vient du port d’Anvil, où le groupe l’a sauvée au scénario 9. Elle est installée
          au centre du navire, qu’elle fera voler, et tout le monde l’appelle le cœur. L’autre est le fragment, un
          cristal de la taille d’un pouce trouvé au scénario 6 dans la ruine de l’Airain creux. Il servira de clé pour
          réveiller la machine de la lune.
        </p>
        <p>
          Depuis le conseil, c’est Calara qui garde le fragment. Elle porte son coffret de plomb sur elle, jour et nuit, et personne d’autre ne peut s’en approcher. Il reste au bastion pendant
          les voyages, car si l’ennemi le prenait en route, il n’y aurait plus de raison de partir. Au début de la
          séance, faites-la passer avec le coffret ouvert devant le cœur du navire. Les deux pierres se mettent à vibrer
          et à chanter ensemble, la petite avec un son plus aigu. Les joueurs ne les confondront plus, et ils
          reconnaîtront ce chant sur la lune.
        </p>
      </BookSection>

      <BookSection title="Une course contre l’armée ennemie">
        <p>
          Deux compteurs vont suivre le groupe jusqu’au départ. Le premier montre l’armée ennemie qui approche. Le
          second dit si le navire est solide. Posez-les tous les deux devant les joueurs, puisque leurs décisions
          consisteront souvent à abîmer l’un pour protéger l’autre.
        </p>
        <RuleBox title="L’horloge de l’armée ennemie" label="Règle">
          <p>
            Cette horloge est une simple rangée de cases que vous cochez à mesure que l’armée avance, et chacune
            représente environ deux jours. Reprenez celle du scénario 10 avec les cases déjà cochées, deux au maximum.
            Elle a huit cases, ou neuf si le groupe a gardé la dépêche de Livia, la messagère de l’auberge. Cette lettre donnait les routes que l’armée allait fouiller, et de fausses traces laissées là-bas la font dévier. Effacez une
            case si au moins deux des puissants rencontrés au scénario 8, comme la légate Serena ou la magistère Calara,
            sont encore les alliés du groupe, parce que leurs ouvriers réunis avancent plus vite. Cochez-en une, et une seule, si le groupe a rompu son accord avec celui qui lui a prêté le bastion, parce que ses ouvriers sont repartis.
          </p>
          <p>
            La date du départ ne bouge pas. On ne peut traverser que le soir où la petite lune passe devant la grande,
            et Irius a calculé que ce soir tombe deux jours avant la nouvelle lune. L’horloge mesure donc le temps que
            met l’armée du Domaine aldmeri, le pays des Hauts-Elfes, à trouver le bastion et à l’atteindre. L’agent Vaelor l’a envoyée dans la bonne région sans lui donner
            l’adresse, et il le fait exprès. Son maître, l’archimage Vaelion Sul, a besoin du fragment pour commander la
            machine de la lune. Il veut que le groupe le lui apporte là-haut, dans un navire fini trop vite qui ne pourra
            pas revenir. L’armée est là pour presser les ouvriers.
          </p>
          <p>
            Le voyage à Vilverin coche une case, celui de la bibliothèque une aussi, et celui du Marais noir trois. Ces
            prix comprennent l’aller et le retour, quel que soit le bastion choisi. Cochez une case de plus quand le
            groupe perd du temps, par exemple s’il prend deux jours de repos ou s’il fouille tout le chantier. Annoncez
            toujours ce prix avant que les joueurs décident.
          </p>
          <p>
            Quand toutes les cases sont cochées, l’agent Vaelor donne enfin l’adresse et l’armée arrive. Le groupe peut quand même finir ses voyages :
            Silene le fait entrer et sortir de nuit par un passage que les assiégeants n’ont pas vu. Le navire subit une
            avarie et décollera sous les flèches, mais les cases suivantes ne comptent plus. Si les personnages ont fait
            attaquer Alinor, la capitale des Hauts-Elfes, au scénario 10, cette armée est restée là-bas pour la
            défendre. L’horloge pleine n’a alors aucun effet, puisque personne ne vient assiéger le bastion.
          </p>
        </RuleBox>
        <RuleBox title="La Coque du navire" label="Règle">
          <p>
            La Coque mesure la solidité du vaisseau. Elle commence à 6. Chaque avarie, c’est-à-dire chaque défaut grave,
            lui retire 1 point, sans jamais la faire descendre sous 2 avant le décollage. Il faudra au moins 2 points
            pour se poser sur la lune sans casse et pour en revenir.
          </p>
          <p>
            Comptez tout de suite une avarie si le groupe a refusé tous les puissants du scénario 8, car son chantier
            est mal équipé. Comptez-en une autre si la pierre d’Anvil, celle qui sert de cœur au navire, s’est fêlée au scénario 9, et une encore si des artisans sont partis avec la flotte qui attaque Alinor, au scénario 10. Écrivez le total là où tout le monde le voit, et gardez pour vous les avaries que personne n’a
            remarquées : vous les révélerez au décollage.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="La liste d’Irius Quill">
        <p>
          La séance s’ouvre dans la cale, le matin du quatrième jour. Les personnages se sont reposés et leur navire a
          changé depuis leur dernière visite.
        </p>
        <ALire>
          <p>
            On vous avait prévenus que la cale était grande. Il faut tout de même lever la tête deux fois pour voir le
            navire en entier. Il est suspendu à ses chaînes au-dessus des échafaudages, avec sa vieille coque couleur de
            miel sombre et des plaques toutes neuves là où il y avait des trous. Une quarantaine de personnes
            travaillent autour. On cogne, on se dispute en trois langues, et l’odeur de l’huile chaude vous prend à la
            gorge dès l’escalier.
          </p>
          <p>
            Une lumière bleue sort par une trappe ouverte au milieu de la coque. C’est la pierre que vous avez rapportée
            d’Anvil. Elle bourdonne doucement dans un berceau de pinces, et les ouvriers font un détour pour ne pas
            passer trop près. Sur le mur du fond, quelqu’un a peint deux lunes l’une devant l’autre. En dessous, il a
            tracé un trait à la craie pour chaque jour qui reste, et il en a déjà effacé quatre.
          </p>
        </ALire>
        <p>
          <Pnj slug="mananaut-savant-irius-quill">Irius Quill</Pnj> descend à la rencontre du groupe avec un rouleau de plans
          sous chaque bras. C’est le savant qui a proposé d’aller sur Masser. Il a passé vingt ans à étudier les
          Mananautes, les explorateurs que l’Empire envoyait autrefois vers les lunes, et comme personne d’autre n’a lu
          leurs carnets, on lui a confié la direction des travaux. Il n’a jamais commandé personne et cela se voit, mais
          les ouvriers l’aiment bien, parce qu’il les remercie.
        </p>
        <p>
          Il ne veut pas parler devant tout le monde. Depuis qu’on a trouvé une lettre de Vaelor, l’agent du Thalmor qui
          suit les personnages, il se méfie des oreilles qui traînent. Il les fait donc monter dans le navire et il
          ferme la trappe.
        </p>
        <p>
          « Il tiendra. Je crois qu’il tiendra. Seulement il me manque trois choses. » Il cherche où poser ses rouleaux
          et finit par les donner à la personne la plus proche. « D’abord une bride. C’est un anneau dwemer qui se
          referme autour du cœur et qui le calme, sinon il s’emballera dès que nous monterons. Il y en a une à Vilverin,
          dans un dépôt de l’Empire, et Caeso a déjà écrit au gardien. Ensuite, il me faut une carte du ciel. Je sais où
          est Masser vue d’ici, mais une fois là-haut, je ne saurai plus. Elle est dans l’ancienne bibliothèque, sous la
          Cité impériale. »
        </p>
        <p>
          Il baisse encore la voix. « Et puis du verre de garde, six plaques. C’est un verre enchanté qui retient l’air.
          Sans lui, on ne respirera pas. Calara a retrouvé dans les archives du Synode l’endroit où ses anciens en
          avaient caché. C’est au Marais noir. Il vous faudra trois jours pour y aller et trois pour revenir, je suis
          désolé. De ce voyage-là, je n’ai parlé à personne d’autre qu’à
          vous. »
        </p>
        <p>
          Il se peut que les joueurs refusent l’un de ces voyages. Caeso envoie alors quelqu’un à leur place. Les cases se
          cochent quand même, puisqu’il faut attendre son retour, et la pièce qu’il rapporte est en mauvais état. Elle
          servira, mais le navire subit une avarie.
        </p>

        <BookHeading>Trois suspects dans la cale</BookHeading>
        <p>
          Avant le premier départ, laissez le groupe se promener sur le chantier. Présentez-lui trois personnes qui
          auront toutes une raison d’être soupçonnées plus tard. La troisième est le saboteur, et un détail permettra de
          le reconnaître : il est gaucher et il le cache.
        </p>
        <p>
          La première est <Pnj slug="master-artificer-helvion-sarn">Helvion Sarn</Pnj>, le maître artificier du Synode, qui
          construit le navire avec les ouvriers. C’est un homme bourru aux mains noires d’huile. Il revient seul la nuit
          démonter ce qu’on a monté le jour, et il refuse d’expliquer pourquoi. En réalité, il corrige de vraies
          erreurs. Il a autrefois signé une machine sans la vérifier et deux hommes en sont morts, alors il contrôle
          tout et il en a honte. Faites-lui signer un papier devant les joueurs, pour qu’ils puissent se rappeler qu’il
          est droitier.
        </p>
        <p>
          La deuxième est <Pnj slug="whisper-agent-silene-noct">Silene Noct</Pnj>, l’espionne du Collège des Murmures. On la
          croise dans la cale à des heures où elle n’a rien à y faire, et elle ne signe jamais le registre des entrées.
          Elle a compris qu’il y a un traître sur le chantier et elle le cherche de son côté. Elle ne le dira que si on
          l’accuse en face, parce qu’elle soupçonne tout le monde, y compris les amis du groupe.
        </p>
        <p>
          Le troisième est <Pnj slug="saboteur-lucan-meroval">Lucan Meroval</Pnj>, un Impérial d’une quarantaine d’années que
          Caeso a embauché juste avant le retour du groupe. Il reçoit le courrier et le porte à Caeso, contrôle les
          pièces à leur arrivée et signe les bons. Il est toujours prêt à rendre service et connaît le prénom de tout le
          monde. Il reste propre et bien coiffé au milieu de gens couverts d’huile, ce qui fait un peu rire. Il signe de
          la main droite quand on le regarde, mais si on lui lance un outil, il l’attrape de la gauche. Montrez ce geste
          une fois, sans insister.
        </p>
        <p>
          Lucan veut se faire aimer, alors il s’occupe des personnages dès qu’ils redescendent du navire. « Vous devez
          être épuisés. J’ai fait mettre des draps propres dans vos chambres. Et quand vous rapporterez vos pièces,
          donnez-les-moi, je les inscrirai tout de suite et vous n’aurez plus à y penser. » Derrière lui, Helvion grogne
          qu’il voudrait bien les examiner avant qu’on les inscrive. « Bien sûr, maître Sarn, répond Lucan. Je vous les
          mettrai de côté. » Helvion hausse les épaules et s’en va. Les joueurs trouveront sans doute Helvion
          désagréable et Lucan charmant, ce qui les aidera à soupçonner le mauvais homme.
        </p>

        <BookHeading>Le secret de Lucan Meroval</BookHeading>
        <p>
          Voici ce que vous seul savez. Lucan travaille pour Vaelor, l’agent du Thalmor qui suit les personnages. Ne confondez pas l’agent Vaelor avec son maître, l’archimage Vaelion Sul, qui a lancé le géant et qui convoite la machine de la lune. Au scénario 8, c’est déjà Lucan qui achetait la liste des visiteurs du palais au greffier Tullus
          Adrio, et il lui rendait ses feuilles avec les fautes corrigées. Il a gardé la même manie sur le chantier, où
          il réécrit les étiquettes mal orthographiées. Si les joueurs ont l’idée de faire venir Tullus au bastion, le
          greffier le reconnaîtra tout de suite.
        </p>
        <p>
          Comme tous les nouveaux, il ignorait l’adresse du bastion avant d’y arriver. Il vient de la transmettre à l’agent Vaelor, qui la garde pour lui tant que l’horloge n’est pas pleine. Il ne connaît en revanche que les projets qui passent
          par le courrier. Il a lu la lettre de Caeso au gardien de Vilverin et il a prévenu l’agent Vaelor. Il n’a rien lu au
          sujet du Marais noir.
        </p>
        <p>
          L’agent Vaelor lui a demandé d’affaiblir le navire pour qu’il arrive sur Masser et ne puisse plus en repartir. L’archimage Vaelion compte en effet prendre le fragment au groupe une fois là-haut. Mais Lucan a son
          propre plan, et il n’en a parlé à personne. Il veut que le navire se perde en route, parce qu’il croit que le
          Numidium le suivra dans le ciel et laissera les gens tranquilles. Il ne provoque donc jamais de gros accident,
          qu’on réparerait avant le départ. À chaque absence du groupe, il ajoute un petit défaut qui ne se verra qu’en
          plein vol.
        </p>
        <RuleBox title="Un sabotage à chaque retour" label="Règle">
          <p>
            Il y a un sabotage par voyage. Dans les pages qui suivent, chaque voyage est suivi du retour au bastion et
            du sabotage que le groupe peut y découvrir. Si vos joueurs choisissent un autre ordre, changez l’ordre des
            voyages et gardez celui des retours.
          </p>
          <p>
            À chaque retour, un seul personnage fait un test de Perception pendant qu’on installe la nouvelle pièce. Lancez
            le dé vous-même, derrière votre main, pour que les joueurs ne sachent pas s’il y avait quelque chose à voir. Si
            le test est réussi, le sabotage est découvert et réparé à temps, et le personnage trouve un indice. S’il est
            raté, comptez une avarie en secret. Raté de 1 à 4 points, dites au joueur que son personnage sent que quelque
            chose cloche, sans trouver quoi. Raté de plus, dites-lui que tout a l’air normal. Le groupe peut aussi accepter de cocher une case pour faire fouiller tout le chantier. Il trouve alors le sabotage du moment et son indice sans lancer
            de dé.
          </p>
          <p>
            Quand Lucan est arrêté, mort ou en fuite, il n’y a plus de sabotage. Passez les tests qui restent.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Les deux lettres de Vilverin">
        <p>
          La bride se trouve à Vilverin, et le voyage prend une case d’horloge. C’est une ruine construite par les
          Ayléides, d’anciens elfes disparus, au bord du lac Rumare, celui qui entoure la Cité impériale. L’Empire y a
          installé un dépôt pour les objets dangereux ou gênants, puis il l’a presque oublié. Caeso a prévenu le gardien
          par courrier dès le soir du conseil, donc le groupe s’attend à une simple formalité.
        </p>
        <p>
          Un escalier descend du rivage jusqu’au poste de garde, une petite pièce avec une table et trois lits. Au fond,
          une grille fermée à clé donne sur la réserve, une longue salle remplie de caisses numérotées. Au bout de la
          réserve, une arche ouvre sur l’annexe, la partie la plus ancienne, où se trouve la bride. Il existe un second
          accès : une galerie inondée part du lac, à une centaine de pas de l’escalier, et ressort par un puits dans la
          réserve, derrière la grille. On la trouve en faisant le tour de la ruine.
        </p>

        <BookHeading>Un vieux gardien dans l’embarras</BookHeading>
        <p>
          <Pnj slug="vault-warden-hestor-valens">Hestor Valens</Pnj> garde ce dépôt depuis dix-neuf ans avec deux jeunes recrues.
          C’est un homme de soixante ans, droit et lent, qui note tout ce qui se passe dans son registre et qui n’y a
          jamais écrit un mensonge. Il fait asseoir le groupe devant sa table et pose deux feuilles bien alignées.
        </p>
        <p>
          « Vous venez pour la caisse quarante et un. J’ai reçu deux lettres à ce sujet. Celle-ci me demande de vous la
          donner. Celle-là me demande de relever vos noms et de vous renvoyer. Elles ont toutes les deux un sceau
          officiel. J’ai relu le règlement hier soir, il ne prévoit pas ce cas. Qu’est-ce que vous feriez, vous, à ma
          place ? »
        </p>
        <p>
          Sa question est sincère. La première lettre est celle de Caeso. La seconde est un faux. L’agent Vaelor l’a écrite pour retarder le chantier, parce que Lucan, qui avait lu le courrier de Caeso, l’avait prévenu. Le groupe peut prouver
          que ce sceau est faux, ou simplement convaincre Hestor de lui faire confiance. Les deux tests sont donnés dans
          « En jeu ». Un ordre de mission signé par le capitaine Olvar après la bataille d’Anvil donne +2 à l’un comme à
          l’autre. Si la légate Serena est une alliée, sa signature, que Hestor connaît bien, donne aussi +2 pour le
          convaincre.
        </p>
        <p>
          Quand il ouvre enfin la grille, Hestor est si soulagé qu’il montre son registre. Il y a quelques jours, un
          homme est venu examiner la caisse quarante et un avec un laissez-passer du bastion. C’était Lucan, sous un
          faux nom. Il pensait abîmer la bride, mais il n’a pas osé toucher au coffret, pour une raison que le groupe va
          découvrir. Sa signature penche vers la gauche, comme celle de beaucoup de gauchers. Hestor laisse recopier la
          page.
        </p>
        <p>
          Aidez les joueurs à en tirer la conclusion, au besoin en la faisant dire à Hestor. Seuls les gens du bastion
          savaient que le groupe viendrait chercher cette caisse. Quelqu’un, là-bas, renseigne donc l’ennemi.
        </p>

        <BookHeading>Par la galerie noyée</BookHeading>
        <p>
          Le groupe peut aussi éviter Hestor en nageant dans la galerie inondée jusqu’au puits de la réserve, sans aucun
          test. Il ne verra pas le registre et ne saura rien du visiteur. De son côté, Hestor trouvera des traces de pas
          mouillés et la caisse vide. Il écrira dans son livre le nom des personnages, qu’il connaît par les lettres. Il
          fera de même s’ils lui prennent ses clés par la force, car ni lui ni ses recrues ne savent se battre.
        </p>
        <p>
          L’agent Vaelor lira cette page et comprendra que sa fausse lettre n’a servi à rien et que le groupe a la bride. Il devinera que les personnages cherchent aussi du verre de garde pour respirer là-haut, puisque l’archimage Vaelion en cherche
          pour son propre navire, et il enverra deux soldats de plus au Marais noir. Cela n’a pas d’effet si le groupe
          est déjà allé au marais. Il se peut aussi que l’agent Vaelor ait appris l’adresse du bastion dès la fin du scénario
          10. Dans ce cas, il a fait suivre le groupe et il a envoyé ces deux soldats quoi qu’il arrive à Vilverin, donc
          n’en ajoutez pas d’autres.
        </p>

        <BookHeading>Les dormeurs de la salle blanche</BookHeading>
        <p>
          Que le groupe soit passé par la grille ou par le puits, il lui reste à prendre la bride au fond de l’annexe.
          Cette longue salle de pierre blanche est éclairée par des cristaux que les Ayléides ont fixés aux murs. Entre
          les cristaux, des morts sont couchés dans des niches, un par personnage. Ce sont des gardiens, et ils dorment
          tant que la lumière brille. Au fond, sur un socle, un coffret dwemer est relié aux cristaux par des fils de
          cuivre. C’est la fameuse caisse quarante et un.
        </p>
        <p>
          Si l’on arrache le coffret, les cristaux s’éteignent et les morts se lèvent entre le groupe et la sortie. Ils
          ne franchiront pas l’arche, donc il suffit de la passer pour leur échapper. Faites comprendre ce mécanisme
          avant que quelqu’un touche au coffret : quand on frôle un fil, la lumière baisse et l’un des morts remue.
        </p>
        <p>
          On peut éviter le combat en débranchant les fils dans le bon ordre, avec un test de Savoir (Ayléides ou
          Dwemers) ou d’Altération DD 14. Un échec éteint la lumière et réveille les morts. On peut aussi créer une
          lumière magique qui remplace celle des cristaux au moment où l’on prend le coffret. Elle coûte 3 de Magie et
          dure dix minutes, ce qui laisse le temps de ressortir.
        </p>
        <p>
          Si tout le groupe tombe, les cristaux se rallument peu à peu et les morts retournent se coucher. Hestor et ses
          recrues traînent les personnages dehors, soignent leurs blessures et leur donnent la bride, que quelqu’un
          tenait encore. Cochez une case pour le temps qu’il leur faut avant de pouvoir marcher. Si Hestor est mort en
          les accompagnant, ses recrues s’en chargent, puis racontent tout dans le registre. L’agent Vaelor lira leur récit et
          enverra au Marais noir les deux soldats de plus dont il est question plus haut.
        </p>
      </BookSection>

      <BookSection title="Une pince fendue près du cœur">
        <p>
          Le groupe rentre au bastion pour la première fois. Il y passe une nuit, le temps qu’on installe la pièce
          rapportée. Commencez par les nouvelles que Caeso a reçues de la guerre. « Le géant a écrasé un bourg de la
          Côte d’Or, raconte-t-il. La moitié des habitants jurent que le bourg est toujours debout, et ils continuent
          d’y dormir. Je ne sais pas si je dois les inscrire avec les morts ou avec les vivants. » Le Numidium avance en
          effet vers la Cité impériale, et il dérègle le monde autour de lui. Là où il passe, un même événement peut
          avoir deux versions contraires, et les gens ne se souviennent pas tous de la même.
        </p>
        <p>
          Voici ce qui est arrivé au bastion pendant l’absence du groupe. Lucan, l’employé qui travaille pour le
          Thalmor, avait remarqué que tout le monde évitait le cœur du navire. Il est donc allé fendre l’une des pinces
          qui tiennent la pierre, là où personne ne regarderait de près. Elle tiendra dans la cale, mais elle lâcherait
          dans les secousses du vol.
        </p>
        <p>
          Demandez le test de Perception qui permet de découvrir ce sabotage, DD 12. Le personnage a +2 si le groupe a trouvé au scénario 10 la sacoche de l’agent Vaelor, car elle contenait un laissez-passer rempli par un gaucher, et il sait donc quoi chercher. Il a -2 si les ouvriers sont épuisés par un troisième retard au scénario 10, parce que plus personne ne vérifie rien. En cas de réussite, un personnage voit la fente. Juste à côté, au tableau où l’on accroche les
          outils, la lime qui a servi a été remise à l’envers, comme le ferait quelqu’un qui se sert de sa main gauche.
        </p>
        <p>
          Cette nuit-là, le groupe entend aussi du bruit dans la cale. C’est Helvion, le maître artificier, qui démonte
          seul une pièce posée l’après-midi, parce qu’il ne peut pas dormir avant d’avoir tout vérifié. « Elle était de
          travers, grogne-t-il. Allez dormir. » Il dit la vérité, mais il refuse d’en raconter davantage, et les joueurs
          auront de quoi se méfier de lui.
        </p>
      </BookSection>

      <BookSection title="Le fantôme de la bibliothèque">
        <p>
          La carte du ciel dont Irius a besoin est conservée sous la Cité impériale, et ce voyage prend une case. Il
          s’agit d’une très vieille bibliothèque, si grande que les archivistes n’y descendent plus. Irius connaît la
          porte qui y mène, au fond d’une cave, mais il n’a jamais osé aller plus loin que l’escalier. En bas, il y a
          une salle avec un comptoir. Derrière commencent des allées de rayonnages qui se perdent dans le noir. La carte
          est enfermée dans un meuble, au bout de l’allée centrale.
        </p>

        <BookHeading>Trois questions pour les visiteurs</BookHeading>
        <p>
          Le greffier qui tient le comptoir est mort depuis des siècles. C’est un fantôme, un petit homme au col
          boutonné qui continue son travail. Il n’a pas eu de lecteurs depuis très longtemps, si bien qu’il lève sa
          plume avec empressement en entendant des pas. Il veut bien ouvrir le meuble de la carte, à condition que
          chaque personnage soit d’abord inscrit dans son livre.
        </p>
        <p>
          « Votre nom, je vous prie, et votre métier. » Il écrit, puis il attend, la tête penchée. « Et qu’est-ce que
          vous êtes venu réparer dans votre vie ? Une faute, une dispute, quelque chose que vous regrettez. C’est la
          troisième ligne du formulaire, je ne peux pas la laisser en blanc. »
        </p>
        <p>
          Posez vraiment la question à chaque joueur. Après dix scénarios, leurs personnages ont tous quelque chose à
          regretter. Notez leurs réponses, elles vous serviront pour l’épilogue. Celui qui dit la vérité est inscrit
          aussitôt, et il en repart plus léger. Une fois sur la lune, il pourra ajouter +2 à un test de Sang-froid de
          son choix.
        </p>
        <p>
          Celui qui préfère mentir fait un test de Discours DD 14. Il est inscrit dans tous les cas, mais si le test est
          raté, le greffier se vexe et lui prend sa voix. Le personnage reste muet jusqu’au lendemain. Celui qui ne veut
          rien répondre peut remonter attendre ses compagnons en haut de l’escalier. Le greffier n’inscrit alors que
          ceux qui restent dans la salle, puis il leur ouvre le meuble.
        </p>

        <BookHeading>Des morts entre les rayonnages</BookHeading>
        <p>
          Si tout le groupe refuse de répondre au greffier, le meuble reste fermé et il faut casser la serrure pour
          avoir la carte. Des morts gardiens sortent alors des allées, un par personnage, et la carte se déchire dans la
          bousculade. On l’emporte quand même, mais il manquera un morceau de ciel. Au scénario 12, quand il faudra
          corriger la route du navire, le test de barre passera de DD 14 à DD 16.
        </p>
        <p>
          Ces morts défendent les livres et ne dépassent pas le comptoir. Les personnages peuvent donc se battre dans
          l’allée centrale ou courir jusqu’à la première salle. S’ils tombent tous, le greffier les fait déposer sur
          l’escalier avec la carte déchirée. Il les a inscrits dans son livre à la page des dégradations.
        </p>

        <BookHeading>Le vrai nom de la machine</BookHeading>
        <p>
          Quand le groupe déroule la carte, Masser y figure avec tous ses cratères. L’un d’eux est entouré d’un trait
          doré, à l’endroit exact où Irius situait la machine qu’il appelle la Clé du Treillis. Mais la carte lui donne
          un autre nom : le Pylône d’Aetherius. C’est bien la même machine, et tout le monde emploiera les deux noms à
          partir de maintenant.
        </p>
        <p>
          Cette carte remplace aussi la tablette dwemer du scénario 6, qui montrait la route de la lune. Si le groupe
          l’a perdue ou n’en a qu’une partie, il a de nouveau une route complète, et cette perte ne lui coûtera plus
          rien.
        </p>
      </BookSection>

      <BookSection title="Une étoile à la mauvaise place">
        <p>
          C’est le deuxième retour au bastion. Les nouvelles sont plus mauvaises que la première fois, et Caeso les lit
          sans lever les yeux de sa feuille. « Le géant a pris Kvatch. Cette fois, tous les témoins racontent la même
          chose, et ils disent tous que la ville est détruite. » On ne peut donc plus espérer une version où elle serait
          encore debout, et le géant s’est rapproché de la Cité impériale. Sur le chantier, les ouvriers parlent moins
          fort et travaillent plus vite.
        </p>
        <p>
          On fixe la carte du ciel près de la barre, à l’avant du navire. Dès qu’elle est en place, Lucan attend que la
          cale se vide et la décale d’un cheveu. C’est le sabotage qui lui tient le plus à cœur. Un navire mal dirigé
          passerait à côté de Masser et ne reviendrait jamais, et Lucan croit que le géant se perdrait dans le ciel avec
          lui. Pour qu’on ne sache pas qu’il est resté le dernier auprès de la carte, il réécrit la ligne du registre
          qui note son arrivée.
        </p>
        <p>
          Le test de Perception est à DD 13, le lendemain matin. En cas de réussite, un personnage s’aperçoit qu’une
          étoile n’est plus en face de son repère. En ouvrant le registre pour savoir qui a installé la carte, il voit
          que l’encre de la ligne a bavé. Cela arrive souvent aux gauchers, dont la main frotte ce qu’ils viennent
          d’écrire.
        </p>
        <p>
          Si le groupe n’a pas encore rapporté la carte, jouez ici le sabotage du troisième retour, celui du signe
          magique, et gardez celui-ci pour plus tard. Les DD restent dans l’ordre : 13 maintenant, 14 la prochaine fois.
        </p>
        <p>
          Le même soir, un personnage qui n’arrive pas à dormir aperçoit Silene, l’espionne, assise dans le noir
          derrière une pile de planches. Elle surveille le navire, parce qu’elle cherche elle aussi le traître, mais
          elle ne veut pas l’avouer. Quand on lui demande ce qu’elle fait là, elle répond : « Je digère. La cuisinière
          met trop de chou. » Elle n’a pas signé le registre des entrées, et cela se vérifie facilement.
        </p>
      </BookSection>

      <BookSection title="Les prisonniers du Marais noir">
        <p>
          Le verre de garde, qui retiendra l’air dans le navire, est au Marais noir, et ce voyage prend trois cases.
          Autrefois, les mages du Synode ont caché six plaques dans un abri de pierre enterré près d’un village. Ils
          n’ont rien dit aux habitants, des pêcheurs argoniens, c’est-à-dire des hommes-lézards capables de respirer
          sous l’eau. Le groupe descend le Niben en bateau, puis il continue à pied avec un pêcheur du village, qui
          rentrait chez lui et a accepté de le guider.
        </p>
        <ALire>
          <p>
            Vous avez quitté le bateau hier, et depuis vous marchez dans l’eau. Tout est vert et noir, il fait lourd, et
            des insectes gros comme le pouce se posent sur vous dès que vous vous arrêtez. Votre guide vous fait signe
            de vous baisser. Entre les roseaux, vous apercevez son village, une vingtaine de maisons de jonc sur
            pilotis, reliées par des passerelles. C’est l’heure du repas, et aucune fumée ne sort des toits.
          </p>
          <p>
            Les habitants sont un peu plus loin. Ils font la chaîne dans la tourbe, avec de l’eau jusqu’à la taille, les
            vieux comme les jeunes. Ils se passent des paniers de boue qui sortent d’une porte de pierre à moitié
            enfoncée dans le sol. Des soldats en armure dorée les surveillent depuis une passerelle de planches. L’un
            d’eux s’ennuie et jette des cailloux dans l’eau.
          </p>
        </ALire>
        <p>
          Ces soldats sont venus chercher le même verre que le groupe. Leur maître, l’archimage Vaelion Sul, a lui aussi
          un navire, l’Oiseau du soleil, avec lequel il compte aller sur Masser. Il a déjà assez de verre pour la
          traversée. Avec ces plaques en plus, il pourrait rester longtemps au-dessus de la lune et y attaquer plusieurs
          fois. Il a appris l’existence de l’abri dans de vieux livres, et depuis deux jours ses soldats forcent les
          pêcheurs à le vider de sa boue.
        </p>
        <p>
          Le village est au nord et l’abri au sud, à une centaine de pas, au milieu d’une tourbe où l’on s’enfonce
          jusqu’à la taille. La passerelle relie les deux, et les soldats s’y tiennent. Ils sont trois, ou cinq si l’agent Vaelor a envoyé du renfort après le voyage à Vilverin ou dès la fin du scénario 10. Si le greffier Tullus lui vend de faux renseignements pour le compte du groupe depuis le scénario 8, une partie de ses soldats est partie au mauvais endroit. Il n’y en a alors que trois au lieu de cinq, ou deux au lieu de trois. Le groupe est à l’ouest,
          dans les roseaux, où un fil enchanté sert d’alarme. Pour s’approcher sans le toucher, il faut réussir un test
          de Furtivité DD 14. Au moment où il arrive, deux plaques sont déjà sur la passerelle et les quatre autres sont
          encore dans l’abri.
        </p>

        <BookHeading>Le masque de cuivre</BookHeading>
        <p>
          L’officière qui commande ces soldats porte un masque de cuivre contre les insectes. Elle donne deux ou trois
          ordres d’une voix égale, et les
          joueurs la reconnaîtront peut-être avant que vous la nommiez. C’est la{' '}
          <Pnj slug="justiciar-larethil">justicière Larethil</Pnj>, qui avait attaqué Fort Brisegrès au scénario 1, la nuit de
          leur évasion. Elle ne devait laisser aucun témoin, et ils lui ont échappé. Ses chefs l’ont punie en l’envoyant
          dans ce marais. Si elle est morte plus tôt dans la campagne, une autre officière commande ici, avec le même
          profil et la même offre.
        </p>
        <p>
          Larethil n’a plus envie de mourir pour des chefs qui l’ont humiliée. Elle sait aussi que ses soldats sont peu
          nombreux et que l’abri se remplira d’eau à la prochaine pluie. Si elle voit les personnages, ou s’ils se
          montrent, elle préfère donc leur parler.
        </p>
        <p>
          « Je me demandais si ce serait vous. J’ai lu tellement de rapports à votre sujet. » Elle regarde les pêcheurs,
          puis l’eau noire. « Il y a six plaques. J’en ai besoin, vous aussi. J’ai deux sœurs à Alinor qui vivent de ma
          solde, et si je rentre les mains vides, on leur retirera cet argent. Trois pour vous, trois pour moi, et
          personne ne se bat. Réfléchissez, mais décidez avant la pluie. »
        </p>
        <p>
          Les joueurs peuvent accepter, attaquer, tendre une embuscade ou libérer d’abord les pêcheurs. Aucune de ces
          solutions n’est parfaite, et vous pouvez leur dire franchement ce que chacune risque de coûter.
        </p>

        <BookHeading>Trois plaques pour chaque camp</BookHeading>
        <p>
          Larethil est sincère et tiendra parole. Elle laisse partir les pêcheurs dès que les six plaques sont sorties,
          et chacun emporte les siennes. Le groupe rentre sans se battre et sans faire de test pour le transport. Mais
          trois plaques ne suffisent pas à bien protéger l’Espoir, qui subit une avarie, et celles de Larethil iront sur
          le navire de l’archimage Vaelion.
        </p>

        <BookHeading>À l’assaut de la passerelle</BookHeading>
        <p>
          Le groupe attaque tout de suite, pendant que quatre plaques sont encore dans l’abri de pierre. Il prend aussi
          ce chemin si l’alarme a sonné et qu’il refuse de discuter. Larethil ordonne la retraite dès qu’elle a perdu la
          moitié de sa Santé. Les soldats encore debout essaient alors d’emporter les deux plaques de la passerelle. Ils
          n’y arrivent pas si un personnage s’est placé devant ou si tous les soldats sont à terre. S’ils y parviennent,
          l’Espoir subit une avarie faute de verre, et ces plaques serviront à l’archimage Vaelion.
        </p>

        <BookHeading>Embuscade dans les roseaux</BookHeading>
        <p>
          Le groupe attend caché que les soldats aient sorti toutes les plaques, puis il attaque quand ils s’en vont les
          bras chargés. S’il réussit son test de Furtivité, il les surprend. S’il le rate, les soldats sont prévenus de
          sa présence avant d’avoir vidé l’abri, et Larethil propose son marché. Le risque de l’embuscade est de casser
          ce que l’on est venu chercher. Quand un porteur tombe, les plaques qu’il tenait se brisent, sauf si un
          personnage à côté de lui passe son tour à les rattraper. Larethil se replie dès qu’elle a perdu la moitié de
          sa Santé, comme dans l’assaut, et un porteur qui s’enfuit garde les siennes.
        </p>

        <BookHeading>Les pêcheurs sous l’eau noire</BookHeading>
        <p>
          Avec le même test de Furtivité que pour l’embuscade, le groupe peut rejoindre la chaîne des prisonniers sans
          être vu. La doyenne du village, Wuleen, comprend très vite. Les Argoniens respirent sous l’eau et connaissent
          chaque trou de la tourbe. Ils se passent donc les plaques de main en main sous la surface, y compris les deux
          de la passerelle, puis ils plongent tous ensemble. Quand les soldats s’aperçoivent que la chaîne a disparu,
          les six plaques sont à plat dans des pirogues, à l’abri des roseaux.
        </p>
        <p>
          Larethil n’a plus rien à emporter et plus personne pour creuser. Elle se retire si le groupe ne l’attaque pas.
          C’est la meilleure solution pour le navire, puisque l’archimage Vaelion n’obtient rien et que les pirogues évitent le test
          de transport.
        </p>

        <BookHeading>Un village en danger</BookHeading>
        <p>
          Chaque fois que le groupe a pris le verre sans l’accord de Larethil, Wuleen, la doyenne du village, vient lui
          parler avant son départ. Elle a peur des représailles, et elle a raison. « Et nous, qu’est-ce que nous
          deviendrons quand vous serez partis ? Les soldats reviendront. Ils ne vous trouveront pas, alors ils brûleront
          ce qu’ils trouveront. »
        </p>
        <p>
          Aider les habitants à démonter leurs maisons et à les remonter plus loin dans le marais coche une case. Si le
          groupe refuse, le Domaine brûle le village pour se venger. Le pêcheur qui lui servait de guide viendra le
          raconter au bastion, le dernier soir.
        </p>

        <BookHeading>Du verre à dos d’homme</BookHeading>
        <p>
          Il faut encore rapporter les plaques jusqu’au bateau. À pied dans la vase, c’est un test de groupe. Si Vedran
          Relas, l’envoyé des Elfes noirs rencontré au scénario 8, est un allié, ses passeurs connaissent ces marais et
          donnent +2. Le test est inutile si les plaques voyagent à plat dans les pirogues des pêcheurs. C’est le cas
          quand le groupe a commencé par libérer ces gens, et Wuleen prête aussi ses pirogues à ceux qui acceptent de
          déplacer le village.
        </p>
        <p>
          Faites ensuite le compte une seule fois. Si une ou plusieurs des six plaques manquent ou sont fêlées, quelle
          qu’en soit la raison, le navire subit une avarie en tout. Si des soldats en ont emporté au moins une, le
          navire de l’archimage Vaelion en profitera. Il pourra rester plus longtemps au-dessus de la lune et tirera deux fois sur
          le groupe au scénario 14, au lieu d’une. L’effet est le même si Larethil a obtenu une plaque
          ou quatre.
        </p>
        <p>
          Il peut arriver que le groupe rentre sans aucune plaque. Calara fait alors fondre les vitres de sa serre pour en
          tirer du mauvais verre. Il gardera l’air pendant la traversée, et le navire n’a toujours qu’une avarie. Mais la
          lanterne taillée dans ce verre, qui servira à respirer sur la lune, aura un cran d’air de moins au scénario 13.
        </p>
        <p>
          Si Larethil s’en va libre, elle rentre à Alinor sur un navire rapide, et l’archimage Vaelion la reprendra dans sa garde
          même les mains vides, parce qu’il a peu de soldats prêts à le suivre sur la lune. Le groupe la reverra donc au
          scénario 14. S’il la capture, la légate Serena l’enferme et on ne la reverra pas sur la lune.
        </p>
        <p>
          Si tous les personnages tombent pendant le combat, la pluie les sauve. Larethil part en hâte avec quatre
          plaques avant que l’abri soit inondé. Les pêcheurs tirent les blessés hors de l’eau et plongent pour leur
          rapporter les deux dernières. Le navire subit une avarie, l’archimage Vaelion a du verre, et le groupe rentre vivant.
        </p>
      </BookSection>

      <BookSection title="Un signe tracé à l’envers">
        <p>
          C’est le troisième retour, le plus long voyage est terminé et le navire a toutes ses pièces. Caeso attend le
          groupe dans la cour avec les dernières nouvelles. « Le géant s’arrête encore quand on voit la grande lune,
          dit-il. Mais elle se montre de moins en moins longtemps, et nos éclaireurs aperçoivent ses feux depuis les
          collines. » Dans la cale, il ne reste que quelques traits de craie sous les deux lunes peintes au mur.
        </p>
        <p>
          Lucan a eu presque une semaine devant lui, puisque le voyage au Marais noir en prend autant. Il s’est attaqué
          aux signes magiques peints sur la coque, qui la protègent du froid et des créatures du Vide, l’espace noir
          qu’il faut traverser entre Nirn, le monde des personnages, et la lune. Il en a effacé un, puis il l’a retracé
          à l’envers. Il a aussi mis de l’eau dans le tonique qui aide les mages à rester concentrés, pour qu’ils se
          fatiguent plus vite pendant le vol.
        </p>
        <p>
          Le test de Perception est à DD 14. Si Calara est une alliée du groupe, ses apprentis relisent les signes avec le personnage, ce qui donne +2. En cas de réussite, on trouve le signe retourné et on s’aperçoit que le tonique a un
          goût fade. Les deux se réparent ensemble et ne comptent que pour un sabotage. La peinture montre que le trait
          a été tiré de droite à gauche, comme le ferait un gaucher.
        </p>
        <p>
          Profitez de ce retour pour donner aux joueurs une occasion de comprendre. Lucan vient aider à décharger les
          caisses, tout sourire, et un ouvrier lui lance une corde. Il l’attrape de la main gauche. Si le groupe a déjà
          trouvé deux indices, il sait qu’il cherche un gaucher, et il n’a plus qu’à regarder les mains des gens autour
          de lui.
        </p>
      </BookSection>

      <BookSection title="Un traître sur le chantier">
        <p>
          Cette scène arrive quand les joueurs accusent quelqu’un, après n’importe quel retour. L’enjeu est de prendre
          vivant Lucan Meroval, le saboteur, car il peut montrer ce qu’il a abîmé et révéler ce que prépare l’archimage Vaelion.
          S’ils n’accusent jamais personne, sautez cette partie. Helvion Sarn, le maître artificier, découvrira le
          coupable au scénario 12, en plein décollage.
        </p>

        <BookHeading>Quand on accuse un innocent</BookHeading>
        <p>
          Les joueurs se tromperont peut-être, et c’est prévu. Fouiller les affaires d’un innocent et l’interroger prend
          du temps, donc cochez une case. En échange, cette personne leur apprend quelque chose, à condition qu’ils
          s’excusent.
        </p>
        <p>
          Si on accuse Helvion, il devient tout rouge, pose ses outils et finit par avouer pourquoi il revient la nuit.
          Il y a douze ans, à Cheydinhal, il a signé une pompe de mine sans la vérifier. Elle a cédé, et deux hommes
          sont morts dessous. Depuis, il ne dort pas tant qu’il n’a pas tout contrôlé. Il se souvient aussi que
          quelqu’un range les outils du mauvais côté depuis une dizaine de jours, et que cela l’agace.
        </p>
        <p>
          Si on accuse Silene, elle éclate de rire, puis elle referme la porte pour qu’on ne l’entende pas. Elle cherche
          le même traître que le groupe et elle a une piste : quelqu’un ouvre les lettres de Caeso et les recachette
          avant de les lui donner. Il suffit alors de demander qui reçoit le courrier du chantier. C’est Lucan.
        </p>

        <BookHeading>Les aveux de Lucan Meroval</BookHeading>
        <p>
          Si les personnages préviennent Caeso avant d’accuser Lucan, il fait fermer les portes de la cale. Il est
          livide, parce que c’est lui qui a embauché cet homme. Il lui avait demandé des lettres de recommandation, puis
          il avait écrit à ses anciens patrons pour les vérifier, comme le veut le règlement.
        </p>
        <p>« J’ai écrit à Skingrad, dit Caeso. J’ai même écrit deux fois. »</p>
        <p>
          « Je sais. C’est moi qui recevais votre courrier, alors c’est moi qui vous ai répondu, dit Lucan. Je le
          regrette, Caeso. Vous avez toujours été correct avec moi. »
        </p>
        <p>
          Il ne crie pas et ne nie rien. Quand il avait onze ans, l’armée des Hauts-Elfes a pillé la Cité impériale, et
          il a vu mourir beaucoup de gens de son quartier. Il en a gardé la conviction que chaque fois que l’Empire
          résiste, ce sont les pauvres qui paient. Il est persuadé que le Numidium suivra le navire dans le ciel, et il
          l’explique aux personnages pour qu’ils comprennent son geste. « Le géant ira où vous irez. S’il vous suit, il
          y aura une dizaine de morts là-haut. S’il reste, ce seront des villes entières ici. Dites-moi que vous n’y
          avez jamais pensé. »
        </p>
        <p>
          Il se trompe. Le géant marche vers la Cité impériale parce que l’archimage Vaelion le lui a ordonné, et il ne quittera pas le sol. L’agent Vaelor le sait très bien, mais il a laissé Lucan y croire, car cela le rendait plus docile. Irius peut
          le lui expliquer, et c’est à cet instant que Lucan perd son assurance.
        </p>

        <BookHeading>Fuite dans les échafaudages</BookHeading>
        <p>
          Lucan se rend si les portes sont fermées et si on lui parle avant de le frapper. Sinon, il court vers
          l’escalier à travers les échafaudages. Il lui faut trois tours pour l’atteindre, et on peut lui barrer la
          route ou le combattre. Prévenez les joueurs que les sorts sont dangereux si près du cœur. Un sort qui manque
          Lucan touche une conduite d’énergie, et l’explosion inflige 1d6 dégâts à tous ceux qui se trouvent autour.
        </p>
        <p>
          S’il est pris vivant, il montre tout ce qu’il a abîmé, et Helvion a le temps de réparer une avarie au choix du
          groupe, même si elle vient d’ailleurs. On trouve aussi dans sa chambre des papiers qui parlent de l’Oiseau du
          soleil, le navire de l’archimage Vaelion Sul, prêt à quitter Alinor pour Masser. Le groupe sait maintenant qu’il ne sera
          pas seul sur la lune. Il pourra préparer ses défenses et bloquer l’entrée de la machine, ce qui lui donnera un
          tour d’avance au scénario 14.
        </p>
        <p>
          Un détail doit inquiéter les joueurs. Si on lui demande quels étaient ses ordres, Lucan répond que l’agent Vaelor tenait beaucoup à ce que le navire arrive. « Il ne voulait pas que vous puissiez revenir, c’est tout. Je n’ai
          pas demandé pourquoi. » Helvion pense que l’archimage Vaelion cherche simplement à protéger son géant. Irius n’en est pas
          sûr, car dans ce cas il aurait suffi d’empêcher le navire de partir. « Et si l’archimage Vaelion voulait se servir de la
          machine, lui aussi ? » Il a raison, puisque l’archimage compte prendre le fragment au groupe une fois là-haut,
          mais personne ne peut encore le vérifier.
        </p>
        <p>
          Si Lucan meurt pendant le combat, ses papiers sont encore dans sa chambre et le groupe apprend quand même l’existence du navire de l’archimage Vaelion. En revanche, plus personne ne peut lui expliquer ce que l’archimage prépare, donc il ne gagnera pas de tour d’avance au scénario 14. Personne ne peut non plus montrer ce qui a été abîmé, et l’on ne répare rien.
        </p>
        <p>
          Si Lucan s’échappe, il brûle ses papiers avant de partir et on ne le retrouve pas. Il n’y aura plus de sabotage,
          mais le groupe ne répare rien et n’apprend pas que l’archimage Vaelion a un navire. Les joueurs reverront Lucan à
          l’épilogue, sous un autre nom, devenu un fonctionnaire apprécié de tous.
        </p>
      </BookSection>

      <BookSection title="Irius et la lumière brûlante">
        <p>
          Les trois pièces sont montées, et il reste une chose à vérifier avant le départ. Personne n’a encore allumé le
          cœur à pleine puissance avec la bride autour. Irius demande qu’on le fasse dans la cale, où l’on peut encore
          réparer. Toute l’équipe est là pour regarder. Rappelez aux joueurs qui est Irius à ce moment-là. C’est l’homme
          qui a trouvé comment arrêter le géant, et il attend ce jour depuis vingt ans.
        </p>
        <p>
          Pendant une minute, tout se passe si bien que les ouvriers commencent à applaudir. Puis une vieille conduite
          dwemer éclate au-dessus de la bride. Elle avait des milliers d’années et rien ne montrait qu’elle céderait.
          L’énergie de la pierre s’échappe en une lumière brûlante. Irius est juste à côté. Il plonge les deux mains
          dedans pour tenir la bride fermée, parce que toute la cale prendra feu s’il la lâche.
        </p>
        <p>
          « Ne me touchez pas ! crie-t-il. Je le tiens, je le tiens. Est-ce que quelqu’un peut… Non, je ne crois pas que
          je le tienne. »
        </p>
        <p>
          Les joueurs n’ont qu’un instant pour réagir. Donnez-leur clairement les trois possibilités, avec leur prix.
        </p>
        <p>
          Un personnage peut tirer Irius en arrière et refermer la bride à sa place, avec un test d’Athlétisme DD 14.
          S’il réussit, Irius survit avec des brûlures, et ses mains trembleront chaque fois que le navire vibrera. S’il
          échoue, il est repoussé par la chaleur. Irius tient jusqu’à ce que l’anneau se verrouille, et il en meurt. Le
          cœur est intact dans les deux cas, et la bride verrouillée tiendra pendant le vol. Si personne ne réagit,
          Irius tient aussi la bride jusqu’au bout et il en meurt.
        </p>
        <p>
          Un personnage peut aussi se mettre entre la lumière et lui, sans aucun test. Il encaisse 2d6 dégâts, le temps
          que l’anneau se verrouille, et Irius est sauvé sans une brûlure.
        </p>
        <p>
          Quelqu’un peut enfin abaisser le levier d’arrêt, à l’autre bout de la cale. Le cœur s’éteint d’un coup et
          Irius est sauvé, mais le choc tord une partie du navire, qui subit une avarie.
        </p>
        <p>
          Il existe un cas particulier, qui dépend du scénario 8. Calara y avait mesuré la force du fragment, la petite
          pierre d’éthérium, et le groupe a pu fausser cet essai pour lui faire croire que l’éthérium était faible. Si
          c’est ce qui est arrivé, elle s’est fiée à cette mesure pour le cœur du navire et elle a prévu des protections trop légères. La lumière traverse donc tout. Le test pour refermer la bride passe à DD 16. Calara comprend ce
          soir-là pourquoi ses calculs étaient faux. Elle regarde les personnages un long moment et ne leur en parle
          pas, mais elle s’en souviendra à l’épilogue.
        </p>
        <p>
          Si Irius est mort, laissez aux joueurs le temps d’une courte veillée. Les ouvriers qu’il remerciait toujours
          viennent chacun dire un mot. Calara rassemble ses notes, car personne d’autre ne peut le remplacer comme
          savant, et c’est elle qui les lira pendant la traversée.
        </p>
      </BookSection>

      <EnJeu
        tests={[
          {
            situation: 'Convaincre Hestor d’ouvrir le dépôt',
            competence: 'Discours',
            dd: 14,
            reussite: 'Il ouvre la grille et montre dans son registre la page du visiteur venu quelques jours plus tôt.',
            echec: 'Il ouvre la grille, mais il insiste pour accompagner le groupe jusqu’à la bride. Il ne sait pas se battre et il faudra le ramener vivant. Il montrera son registre au retour.'
          },
          {
            situation: 'Prouver à Hestor que la seconde lettre est un faux',
            competence: 'Savoir (politique) ou Perception',
            dd: 13,
            reussite: 'Hestor se range du côté du groupe, ouvre la grille, montre son registre et donne la fausse lettre. Elle prouve que quelqu’un, au bastion, renseigne l’agent Vaelor.',
            echec: 'Il hésite et envoie l’une de ses recrues vérifier à la Cité. Cela coûte une case d’horloge. Elle revient avec la confirmation de la légate, et Hestor ouvre la grille.'
          },
          {
            situation: 'Débrancher le coffret de la bride',
            competence: 'Savoir (Ayléides ou Dwemers) ou Altération',
            dd: 14,
            reussite: 'Les cristaux restent allumés, et les morts continuent de dormir.',
            echec: 'La lumière s’éteint. Les morts gardiens se lèvent entre le groupe et l’arche.'
          },
          {
            situation: 'Mentir au greffier fantôme',
            competence: 'Discours',
            dd: 14,
            reussite: 'Il écrit le mensonge sans rien remarquer.',
            echec: 'Il écrit quand même, mais il prend la voix du menteur, qui reste muet jusqu’au lendemain.'
          },
          {
            situation: 'Approcher dans les roseaux sans déclencher l’alarme magique',
            competence: 'Furtivité',
            dd: 14,
            reussite: 'Le groupe peut attaquer par surprise ou rejoindre les pêcheurs prisonniers sans être vu.',
            echec: 'Quelqu’un accroche le fil enchanté tendu entre les roseaux. Les soldats sont prévenus, et des nuages d’insectes s’envolent, ce qui donne -2 en Archerie à tout le monde.'
          },
          {
            situation: 'Transporter les plaques de verre à travers le marais',
            competence: 'Survie ou Athlétisme, test de groupe',
            dd: 14,
            reussite: 'Toutes les plaques récupérées arrivent intactes au bastion.',
            echec: 'L’une d’elles se fêle pendant le trajet. Le navire subit une avarie, sauf s’il en a déjà une à cause du verre.'
          },
          {
            situation: 'Découvrir un sabotage au retour d’un voyage',
            competence: 'Perception, un seul personnage, dé lancé par le MJ derrière sa main',
            dd: '12, puis 13, puis 14',
            reussite: 'Le défaut est réparé à temps, et le groupe trouve un indice qui désigne un gaucher.',
            echec: 'Comptez une avarie en secret. Raté de 1 à 4 points, le personnage sent que quelque chose cloche sans trouver quoi. Raté de plus, tout lui paraît normal.'
          },
          {
            situation: 'Faire parler Lucan une fois capturé',
            competence: 'Discours',
            dd: 15,
            reussite: 'Il décrit l’Oiseau du soleil, le navire de l’archimage Vaelion Sul, et prévient que l’archimage partira le même soir que le groupe, quelques heures après lui.',
            echec: 'Il répète la phrase qu’on lui a apprise : « Le ciel n’attend pas les empires. » Ses papiers révèlent quand même l’existence du navire.'
          },
          {
            situation: 'Refermer la bride à la place d’Irius',
            competence: 'Athlétisme',
            dd: '14 (16 si l’essai de Calara a été faussé)',
            reussite: 'Irius survit, avec des brûlures et des mains qui trembleront.',
            echec: 'Il tient la bride jusqu’au bout et il en meurt.'
          }
        ]}
      />

      <Adversaires
        liste={[
          { nom: 'Mort gardien', nombre: 'un par personnage, à Vilverin ou à la bibliothèque', sante: 14, garde: 12, attaque: 14, degats: '1d8', note: 'Un sort de Guérison lui inflige +1d6. À Vilverin, il ne franchit pas l’arche. À la bibliothèque, il ne dépasse pas le comptoir.' },
          { nom: 'Soldat du Thalmor', nombre: 'trois au Marais noir, cinq avec les renforts de l’agent Vaelor, un ou deux de moins si Tullus l’a trompé', sante: 12, garde: 12, attaque: 13, degats: '1d8', note: 'Il vise celui qui porte les plaques.' },
          { nom: 'Larethil', sante: 22, garde: 14, attaque: 14, degats: '1d8', note: 'Deux attaques. Elle se replie quand elle tombe à 11 de Santé.' },
          { nom: 'Lucan Meroval', sante: 10, garde: 12, attaque: 12, degats: '1d6', note: 'On le combat au milieu des échafaudages. Un sort raté contre lui touche une conduite et inflige 1d6 à tous ceux qui sont près du cœur.' }
        ]}
      />

      <BookSection title="Dernière nuit sur la terre ferme">
        <p>
          Le navire est prêt et les deux lunes s’aligneront demain soir. Gardez une demi-heure pour cette veille de
          départ. Les joueurs ont couru d’un bout à l’autre de la province, et ils doivent savoir clairement où ils en
          sont avant de quitter le monde.
        </p>
        <ALire>
          <p>
            Pour la première fois depuis des semaines, personne ne tape sur rien. Les ouvriers ont rangé leurs outils et
            ils se sont assis sur les échafaudages, les jambes dans le vide. Au milieu de la cale, l’Espoir de Cyrodiil
            flotte à un pied du sol. On a détaché ses chaînes ce matin, et il est resté là tout seul, avec sa lumière
            bleue qui bouge un peu sur les murs.
          </p>
          <p>
            Il n’y a plus qu’un trait de craie sous les deux lunes peintes. Au-dessus de vos têtes, on a enlevé les
            cales des grands panneaux qui ferment la cour. Demain, au coucher du soleil, on les ouvrira. Une femme en
            manteau de voyage descend l’escalier, et les soldats de garde se redressent. C’est la légate Serena.
          </p>
        </ALire>
        <p>
          La <Pnj slug="legate-serena-aquilios">légate Serena Aquilios</Pnj> commande les troupes impériales de la
          région. Elle est venue donner l’ordre de départ elle-même, y compris à un groupe qui avait refusé son aide au
          scénario 8. Caeso lui écrit chaque semaine depuis le bastion, et elle sait que l’Empire n’a pas d’autre moyen
          d’arrêter le Numidium. Elle veut que tous ceux qui embarquent repartent avec la même histoire en tête, alors
          elle la raconte devant tout le monde. Si le bastion est assiégé, elle est entrée par le passage secret de
          Silene.
        </p>
        <p>
          « Le géant a pris Kvatch et il marche sur la Cité impériale, dit-elle. Mes soldats ne peuvent pas le blesser.
          Il s’arrête quand la grande lune se montre, et dans trois jours elle ne se montrera plus. Il y a sur Masser
          une machine qui peut le tenir. Elle s’appelle la Clé du Treillis, ou le Pylône d’Aetherius, comme vous
          voudrez. Vous avez la petite pierre qui la met en marche. Vous partez demain soir, vous la réveillez, et vous
          revenez. »
        </p>
        <p>
          « Et si le Thalmor y va aussi ? » demande Calara, la magistère qui garde cette pierre dans son coffret.
        </p>
        <p>
          « Alors arrivez avant lui. » Serena regarde le navire. Elle voudrait ajouter quelque chose et ne trouve pas
          quoi. « Vous avez assez de couvertures ? »
        </p>

        <BookHeading>L’appel des voyageurs</BookHeading>
        <p>
          Caeso lit ensuite la liste de ceux qui embarquent, et chacun répond à son nom. Les personnages passent en
          premier. Viennent Helvion Sarn, l’artificier qui a construit le navire, puis Silene Noct, l’espionne du
          Collège, que Caeso appelle seulement « la dame » parce qu’elle n’a jamais voulu signer un registre. Calara
          Vorian répond avec ses trois jeunes mages, Aude, Corvus et Tibère. Ils sont du voyage quels que soient les
          accords du groupe, car personne d’autre ne saurait porter le navire par la magie.
        </p>
        <p>
          Deux noms dépendent de votre partie. Irius Quill embarque s’il a survécu au dernier essai. Dans le cas
          contraire, Caeso lit
          tout de même son nom, et c’est Helvion qui répond « présent » pour lui. <Pnj
          slug="redoran-envoy-vedran-relas">Vedran Relas</Pnj>,
          l’envoyé des Elfes noirs, embarque s’il est devenu un allié au scénario 8 et l’est resté. Tous les autres
          restent à terre, y compris Serena et Caeso.
        </p>

        <BookHeading>Une lettre à garder</BookHeading>
        <p>
          La soirée appartient ensuite aux personnages. Demandez à chaque joueur à qui le sien va dire au revoir, et
          jouez cette scène en quelques phrases. Il peut s’agir d’un ouvrier du chantier ou de la cuisinière du bastion. Si le groupe a abrité Tomas et Linneve, les compagnons du mercenaire Cassian, ils descendent de l’écurie avec un sac de pommes pour le voyage.
          On peut aussi écrire à quelqu’un qui se trouve loin d’ici.
        </p>
        <p>
          Si le groupe a refusé d’aider les Argoniens du Marais noir à déplacer leur village, leur guide arrive ce
          soir-là au bastion. Le Domaine a brûlé les maisons pour se venger de la perte du verre. Il l’annonce
          simplement, puis il demande si ces plaques ont au moins servi à quelque chose.
        </p>
        <p>
          La <Pnj slug="sergeant-dalia-cassia">sergente Dalia Cassia</Pnj> vient trouver celui qu’elle connaît le mieux.
          C’est la sergente de Fort Brisegrès, la prison où tout a commencé, et le groupe l’a revue à la bataille
          d’Anvil. Caeso, qui cherchait des gens sûrs, l’a fait venir de là-bas pour garder la porte du bastion. Si elle
          est morte, donnez son rôle au caporal Tarn, qui défendait le port d’Anvil à sa place.
        </p>
        <p>
          « Je garde la porte jusqu’à ce que vous rentriez, dit-elle. J’ai des vivres pour l’hiver. » Elle a apporté du
          papier et une plume, et elle ne sait pas bien comment demander qui il faudra prévenir si l’équipage ne revient
          pas. « Il me faudrait le nom de quelqu’un à qui écrire, si jamais. Je n’enverrai rien avant d’être sûre. »
        </p>
        <p>
          Terminez la séance sur la réponse du personnage. Le scénario 12 commence le lendemain, au coucher du soleil,
          quand on ouvre les panneaux de la cour et qu’une tempête de pluie s’engouffre dans la cale. Si l’horloge est
          pleine et que l’armée ennemie est là, montrez dès ce soir ses feux de camp autour du bastion, pour que les
          joueurs sachent qu’ils décolleront sous les flèches.
        </p>
      </BookSection>

      <BookSection title="Ce que le navire emporte avec lui">
        <p>
          Avant de ranger, notez la Coque du navire, avec les avaries secrètes que vous seul connaissez. Gardez ensuite
          les lignes de cette liste qui correspondent à votre partie. Chaque personnage gagne aussi +1 dans une
          compétence qu’il a utilisée quand quelque chose était en jeu.
        </p>
        <Bilan
          lignes={[
            {
              fait: 'L’horloge s’est remplie et Alinor n’a pas été attaquée.',
              change: 'L’armée ennemie entoure le bastion. Le navire a une avarie, et ses archers tireront pendant le décollage : le test du pont passera à DD 15.',
              quand: 'Scénario 12'
            },
            {
              fait: 'Le groupe n’a pas remarqué un ou plusieurs sabotages.',
              change: 'Chacun a retiré 1 point à la Coque en secret. Vous révélerez ces avaries quand on allumera les machines.',
              quand: 'Scénario 12'
            },
            {
              fait: 'Lucan Meroval a été pris vivant.',
              change: 'Une avarie est réparée. Le groupe sait que l’archimage Vaelion Sul viendra sur la lune avec son propre navire. Il pourra bloquer l’entrée de la machine, ce qui lui donnera un tour d’avance.',
              quand: 'Scénario 14'
            },
            {
              fait: 'Lucan est mort pendant sa capture.',
              change: 'Rien n’est réparé. Ses papiers ont appris au groupe que l’archimage a un navire, mais sans ses explications il n’y aura pas de tour d’avance.',
              quand: 'Scénario 14'
            },
            {
              fait: 'Lucan s’est enfui.',
              change: 'Il a brûlé ses papiers, et le groupe ignore que l’archimage Vaelion a un navire. Lucan refait sa vie sous un autre nom.',
              quand: 'Scénario 15'
            },
            {
              fait: 'Lucan n’a jamais été démasqué.',
              change: 'Helvion trouvera sa signature sur le bon d’une pièce abîmée, au moment du décollage. Il sera trop tard pour réparer.',
              quand: 'Scénario 12'
            },
            {
              fait: 'Un personnage a dit la vérité au greffier fantôme.',
              change: 'Il ajoutera +2 à un test de Sang-froid de son choix, une seule fois. Gardez aussi ce qu’il a avoué pour son épilogue.',
              quand: 'Scénarios 13 à 15'
            },
            {
              fait: 'La carte du ciel a été déchirée.',
              change: 'Le navire sera plus difficile à remettre sur sa route au milieu de la traversée : le test de barre passera de DD 14 à DD 16.',
              quand: 'Scénario 12'
            },
            {
              fait: 'Les soldats de Larethil ont emporté du verre de garde.',
              change: 'Le navire de l’archimage Vaelion pourra rester plus longtemps au-dessus de la lune. Il tirera deux fois sur le groupe au lieu d’une.',
              quand: 'Scénario 14'
            },
            {
              fait: 'Le groupe n’a rapporté aucune plaque de verre.',
              change: 'Calara a fondu les vitres de sa serre. L’air tiendra pendant la traversée, mais la lanterne qui sert à respirer sur la lune commencera avec un cran de moins.',
              quand: 'Scénario 13'
            },
            {
              fait: 'Larethil est vivante et libre.',
              change: 'L’archimage Vaelion l’a reprise dans sa garde. Le groupe la retrouvera sur Masser à la place d’un soldat ordinaire, et il pourra essayer de la faire changer de camp.',
              quand: 'Scénario 14'
            },
            {
              fait: 'Irius Quill a survécu au dernier essai.',
              change: 'Il est à bord et guidera le navire. Il aidera aussi le groupe à comprendre ce que coûte la machine de la lune.',
              quand: 'Scénarios 12 à 15'
            },
            {
              fait: 'Irius est mort en tenant la bride.',
              change: 'Calara lira ses notes à voix haute pendant le voyage. Elle le remplacera chaque fois qu’il faudrait un savant.',
              quand: 'Scénarios 12 à 15'
            },
            {
              fait: 'Le groupe a laissé les pêcheurs du Marais noir sans protection.',
              change: 'Le Domaine a brûlé leur village. Leur guide vient l’annoncer la veille du départ, et il demande seulement si le verre a servi à quelque chose.',
              quand: 'Dernier soir au bastion'
            }
          ]}
        />
      </BookSection>
    </ScenarioPage>
  )
}
