import type { Metadata } from 'next'
import { Adversaires } from '@/components/Adversaires'
import { ALire } from '@/components/ALire'
import { BookHeading } from '@/components/BookHeading'
import { BookSection } from '@/components/BookSection'
import { EnJeu } from '@/components/EnJeu'
import { Pnj } from '@/components/Pnj'
import { RuleBox } from '@/components/RuleBox'
import { ScenarioPage } from '@/components/ScenarioPage'

export const metadata: Metadata = { title: 'Embuscade sous la falaise' }

export default function Page() {
  return (
    <ScenarioPage id="act-ii/courtesy-of-steel">
      <BookSection title="L’essentiel">
        <p>
          Les personnages viennent d’explorer l’Airain creux, une ruine bâtie sous la montagne par les Dwemers, un peuple
          d’ingénieurs disparu. Ils y ont trouvé une tablette gravée des plans d’un vaisseau, le journal de ses constructeurs et
          un fragment d’éthérium, un petit cristal bleu très rare. Dehors, un capitaine de mercenaires nommé Cassian Vel les
          attend avec son équipe. Il travaille pour le Thalmor, les Hauts-Elfes qui poursuivent le groupe depuis le premier
          scénario, et il est payé pour rapporter la tablette et le cristal.
        </p>
        <p>
          Le but des joueurs est de repartir avec leurs trouvailles, ou au moins avec une partie. Ils peuvent se battre, négocier
          ou s’enfuir. S’ils perdent quelque chose, ils ont encore une chance de le reprendre pendant la nuit, dans un relais de
          montagne où Cassian doit remettre sa livraison. Ce que le Thalmor aura obtenu, et la façon dont on aura traité
          Cassian, compteront aux actes III et IV.
        </p>
      </BookSection>

      <BookSection title="Le capitaine et sa commande">
        <p>
          <Pnj slug="mercenary-captain-cassian-vel">Cassian Vel</Pnj> dirige une petite compagnie de mercenaires, et il a
          accepté un contrat bien payé. Il doit rapporter la tablette et le fragment d’éthérium à un courrier du Thalmor, qui
          l’attend cette nuit même dans un relais de montagne, à deux heures de marche. En arrivant à l’Airain creux, il a
          compris que d’autres étaient descendus avant lui. Plutôt que de risquer ses gens dans une ruine pleine de pièges, il
          a décidé d’attendre à la sortie et de prendre les objets à ceux qui remonteraient.
        </p>
        <p>
          Seulement, il cache quelque chose à son équipe. La dernière ligne de son ordre écrit lui demande de ne laisser aucun
          témoin. Autrement dit, il devrait tuer les personnages, et sans doute aussi ses propres mercenaires, puisqu’ils ont vu
          la ruine. Cassian a tué des gens dans sa vie, mais jamais de cette façon, et il n’a pas l’intention d’obéir. Il
          n’a pas osé en parler à ses compagnons. Il espère récupérer les objets sans combat, toucher sa paie, et que personne ne
          lise jamais cette lettre, qu’il garde dans la poche de sa veste.
        </p>
        <p>
          La scène peut donc devenir un combat, une négociation ou une course dans les éboulis, et les trois donnent une bonne
          séance. Jouez Cassian comme un homme embarrassé, qui promet un peu trop souvent que tout le monde rentrera chez soi. Les
          joueurs sentiront qu’il cache quelque chose. S’ils découvrent la lettre et la montrent à ses compagnons, ceux-ci
          refuseront de continuer, et le groupe pourra partir sans se battre.
        </p>
      </BookSection>

      <BookSection title="Combien ils sont, et ce qu’ils savent">
        <p>
          Le nombre d’adversaires dépend de l’Avance, c’est-à-dire des jours que le groupe a gagnés sur l’expédition du Thalmor aux
          scénarios 5 et 6. À 2 ou plus, Cassian est venu en éclaireur, avec deux personnes seulement :{' '}
          <Pnj slug="mercenary-mage-linneve">Linneve</Pnj>, sa mage, et{' '}
          <Pnj slug="mercenary-archer-tomas-rell">Tomas Rell</Pnj>, son archer. À 1, ajoutez un homme de main. À 0 ou moins,
          ajoutez-en deux. S’il n’y a que deux ou trois joueurs à votre table, retirez un homme de main, ou bien Linneve s’il n’y en a
          aucun.
        </p>
        <p>
          Au scénario 4, les personnages ont pu espionner une réunion secrète du Thalmor en ville. Cassian y était. Ceux qui l’ont
          vu reconnaissent son foulard et sa chevalière, gravée de trois plumes autour d’un œil, la marque de ceux qui dirigent le projet du Thalmor. Ce sont eux qui lui ont prêté cette bague, pour prouver qu’il agit en leur nom. S’ils lui disent en face pour qui il travaille, il perd son assurance, parce qu’il en a honte.
          Le groupe gagne alors +2 à son premier test de Discours avec lui. Pensez aussi à proposer aux joueurs de souffler avant de sortir, s’ils ne l’ont pas fait depuis leur dernier combat. Dix minutes de pause rendent 1d6 de Santé et 2 de Magie.
        </p>
        <p>
          Il faut enfin savoir ce que le groupe a dit aux gens du col. Ce sont les bergers de la région. Trois des leurs avaient été
          engagés comme guides par le Thalmor et ne sont jamais remontés de la ruine. À la fin du scénario 6, l’un de ces bergers
          a demandé aux personnages ce qu’ils étaient devenus.
        </p>
        <p>
          Si le groupe lui a dit la vérité, ce berger le suit par les hauteurs et l’aidera une fois, au moment que les joueurs
          choisiront. Il peut faire rouler des pierres sur les mercenaires, ce qui inflige 1d8 dégâts à deux cibles. Il peut
          aussi, plus tard, conduire les personnages au relais par l’arrière, et ils entreront dans l’écurie sans test de
          Furtivité.
        </p>
        <p>
          Si le groupe lui a menti, aucun berger ne vient l’aider. Les gens du col ont même barré la pente d’éboulis par
          laquelle on peut s’enfuir, et le test pour la descendre passe de DD 12 à DD 14.
        </p>
        <p>
          Enfin, si le troisième guide a été ramené vivant, montrez-le à Cassian. Il peut raconter que le Thalmor l’a envoyé dans
          les pièges pour les tester. Cela donne +2 pour convaincre le capitaine que son client se débarrassera de lui aussi.
        </p>
        <p>
          Il reste un cas particulier. Si le groupe a laissé le fragment dans la ruine, inversez les rôles. Cassian est descendu le
          chercher, il remonte avec le cristal, et ce sont les personnages qui l’attendent dehors.
        </p>
      </BookSection>

      <BookSection title="Par où sortir">
        <p>
          Voici d’abord à quoi ressemblent les lieux. Le puits de la ruine s’ouvre au milieu d’un plateau de pierre nue. Au nord, une
          falaise ferme ce plateau. Le seul chemin, celui par lequel le groupe est monté, part vers l’ouest et descend dans un
          goulet, un passage étroit long de vingt pas et large de deux. La falaise le borde à droite et une paroi de roche à
          gauche.
        </p>
        <p>
          Dans la falaise, à six mètres au-dessus du goulet, il y a une corniche. C’est là que Tomas, l’archer, s’est installé.
          Cassian et Linneve se tiennent en bas du goulet. Juste au-dessus de la corniche s’ouvre la grande porte de la ruine,
          que l’on atteint de l’intérieur par un escalier caché. Enfin, la paroi de gauche est effondrée au milieu du goulet, et
          une longue pente de cailloux, l’éboulis, descend de là jusqu’au fond de la vallée.
        </p>
        <p>
          Reprenez l’histoire dans la ruine, au moment où le groupe se demande par où sortir. Il a trois possibilités. Avant
          qu’il se décide, donnez-lui une chance de deviner qu’on l’attend.
        </p>
        <RuleBox title="Trois signes que quelqu’un est passé" label="Règle">
          <p>
            Si Yara, la guide, a été payée pour monter la garde, elle a coupé sa corde bleue en voyant arriver les mercenaires, et la
            corde est tombée au fond du puits. Les personnages savent alors qu’il y a du monde là-haut. Les échelons sont
            toujours utilisables, mais ils peuvent préférer une autre sortie. Dans tous les cas, ils ne seront pas surpris, et le
            test de Perception pour l’initiative sera à DD 12 au lieu de 15.
          </p>
          <p>
            Autour du puits, un test de Perception DD 12 révèle des empreintes de bottes récentes dans la poussière, assez nettes
            pour compter les adversaires.
          </p>
          <p>
            Sur le sentier, à l’entrée du goulet, un jeton de laiton gravé de trois plumes est coincé sous une pierre. Tomas l’a
            posé là comme repère, parce qu’il connaît la distance exacte entre ce point et sa corniche. Si quelqu’un déplace le
            jeton, l’archer vise mal et sa première flèche est forcément ratée.
          </p>
        </RuleBox>
        <p>
          Le puits est la sortie que Cassian surveille. On en émerge un par un, les deux mains sur les échelons, puis on traverse le
          plateau et l’on s’engage dans le goulet. En Hauteroche, donc si vous jouez Haltevoie, il est plein de boue et de
          brouillard, et l’on tire au jugé au-delà de dix pas. En Lenclume, du côté de Sentinelle, la pierre est sèche et le
          soleil se couche à l’ouest, derrière les mercenaires. Il éblouit ceux qui descendent, à moins qu’ils ne parviennent à
          passer de l’autre côté. D’en bas, on ne peut monter sur la corniche de Tomas que par son bout ouest, et les cailloux y roulent sous les pieds. C’est avec cette sortie que la scène est la plus longue, car Cassian vient parler avant de tirer son épée.
        </p>
        <p>
          La grande porte s’ouvre dans la falaise, juste au-dessus de la corniche. Une rampe taillée dans la roche descend de la porte jusqu’à cette corniche, et l’on rejoint ensuite le bas du goulet par les cailloux de son bout ouest. Cassian a vu cette porte de l’extérieur, il la croit condamnée et
          il n’y a mis personne. Le groupe arrive donc dans le dos de Tomas. S’il réussit un test de Furtivité DD 12, il peut
          attaquer en premier, avec +1d6 dégâts, ou bien interpeller le capitaine depuis les hauteurs. Comme son archer est
          alors à la merci des personnages, ils ont +2 en Discours.
        </p>
        <p>
          On peut enfin rester à l’intérieur. Au bout d’une heure, Cassian perd patience et descend avec toute son équipe. Au scénario
          6, le groupe a pu éteindre la ruine en jouant la mélodie à l’envers. S’il ne l’a pas fait, les pièges fonctionnent
          encore et il peut les retourner contre les mercenaires, par exemple en réarmant les lames du couloir avec leur levier.
          Chaque piège réarmé met un homme de main hors de combat ou inflige 1d8 dégâts à Cassian, à Linneve ou à Tomas. Si la
          ruine est éteinte, il ne reste aux personnages que l’obscurité pour se cacher.
        </p>
      </BookSection>

      <BookSection title="La conversation">
        <ALire>
          <p>
            Après la chaleur de la ruine, l’air vous paraît glacé et vos yeux pleurent un peu. Le sentier descend devant vous
            entre deux parois de roche. Il est vide. Vous avez fait une dizaine de pas quand un homme sort de l’ombre, plus bas,
            et s’arrête au milieu du passage. Il écarte les bras pour que vous voyiez bien ses mains.
          </p>
          <p>
            C’est un Impérial d’une quarantaine d’années, solide, avec une barbe courte et des tempes grises. Son armure a beaucoup servi et quelqu’un
            en prend soin. Il porte un foulard couleur de poussière, une épée au côté, et il ne s’est pas rasé les joues depuis plusieurs jours. Il ne s’approche pas. Il vous compte du regard, il s’attarde sur vos sacs, puis
            il lève les yeux vers quelque chose, au-dessus de vous, et fait un petit signe de tête.
          </p>
        </ALire>
        <p>
          « Bonjour, dit-il. Tout le monde va bien ? Il n’y a pas de blessé ? » Il attend vraiment la réponse. « Tant mieux. Je
          m’appelle Cassian Vel. Vous êtes descendus chercher quelque chose qu’on m’a chargé de rapporter, et je suis désolé,
          mais je vais devoir vous le demander. Une tablette en métal et un cristal bleu. Vous les posez par terre et vous
          rentrez chez vous. J’ai un archer là-haut, je préfère vous le dire tout de suite. »
        </p>
        <p>
          Il ne parle pas du journal, car il ignore qu’il existe. Les joueurs attentifs s’en apercevront et pourront le garder sans
          rien dire. Il est aussi plus pressé qu’il ne le montre. Il doit être au relais avant l’aube, et c’est là-bas que le
          courrier lui versera le reste de sa paie. Tant que personne ne fait de geste brusque, il écoute et il répond. Il
          propose même de fouiller les sacs lui-même, « pour que ça aille plus vite, et qu’on puisse tous s’en aller ».
        </p>
        <p>
          Si <Pnj slug="guide-yara-stonepath">Yara</Pnj>, la guide, faisait le guet et que l’Avance était à 0 ou moins, elle a eu le
          temps de couper sa corde, mais pas celui de s’enfuir. Les mercenaires l’ont prise. Elle est assise près de leurs mules,
          en bas du goulet, avec une couverture sur les épaules et un homme à côté d’elle. Cassian prévient le groupe, parce qu’il
          trouve normal de le faire. « Votre guide est avec nous. Elle a mangé. Je la laisserai partir avec vous, évidemment,
          quand on aura terminé. » Il est sincère et ne lui fera aucun mal. Les joueurs, eux, penseront qu’il la garde en otage, et
          vous n’avez pas à les détromper tout de suite.
        </p>

        <BookHeading>Ce qu’il peut accepter</BookHeading>
        <p>
          Les joueurs vont sans doute essayer de le tromper avec un faux. Cassian ne connaît rien aux Dwemers. Un cristal
          quelconque, un morceau de laiton gravé et une bonne histoire peuvent suffire, avec un test de Discours DD 14. La
          difficulté vient de Linneve. Elle a un don particulier : à moins de dix pas, elle entend l’éthérium, qui émet pour elle
          une sorte de note. Si le vrai fragment est dans un sac tout près, elle saura qu’on ment. Il faut donc le tenir loin
          d’elle ou détourner son attention.
        </p>
        <p>
          Il acceptera également une copie de la tablette, sans test. On la fait en une demi-heure, en frottant du fusain sur une
          feuille posée contre le métal. Il jurera à son client que l’original était en morceaux. Les personnages gardent
          ainsi la tablette et le fragment. En contrepartie, le Thalmor connaîtra lui aussi la route de Masser, la lune où le
          vaisseau devait se rendre.
        </p>
        <p>
          Ils peuvent aussi lui céder le fragment et conserver la tablette, là encore sans test. Il empoche le cristal et s’en
          va. Il reste possible de le lui reprendre pendant la nuit, au relais.
        </p>
        <p>
          Le plus intéressant est de lui faire comprendre que son client le tuera lui aussi. Le groupe peut lui montrer le troisième
          feuillet du dossier récupéré au scénario 1. C’est un ordre de l’archimage Vaelion Sul, le chef du projet, qui demande de
          faire taire tous ceux qui ont lu ses comptes. Il peut aussi lui raconter comment on a envoyé trois bergers mourir dans
          la ruine. C’est un test de Discours DD 14. Cassian savait que son client était dur, mais il n’avait pas pensé que son
          équipe en avait vu autant que ces bergers. « Attendez, dit-il. Une minute, s’il vous plaît. » Il regarde Tomas sur sa
          corniche, puis Linneve, et il ne parle plus du tout de la tablette. « Vous pensez qu’ils feraient ça aux miens ? »
          S’il est convaincu, il laisse passer le groupe avec tout ce qu’il porte.
        </p>

        <BookHeading>La lettre dans sa veste</BookHeading>
        <p>
          L’ordre écrit de Cassian est dans la poche de sa veste. Quand quelqu’un prononce le mot « témoin », il y porte la main sans
          s’en rendre compte. Un test de Perception DD 13 permet de le remarquer. On peut voler la lettre pendant qu’il fouille
          les sacs, ce qui est décrit dans « En jeu ». Elle porte le cachet aux trois plumes. Voici ce qu’elle dit : « Reprenez
          la tablette. Préservez l’éthérium. Ne laissez aucun témoin capable de parler. Le ciel n’attend pas les empires.
          V. S. » Ces initiales sont celles de Vaelion Sul.
        </p>
        <p>
          Si quelqu’un la lit à voix haute, Tomas et Linneve découvrent ce que leur capitaine leur a caché. Jouez leur échange
          jusqu’au bout avant de rendre la parole aux joueurs.
        </p>
        <p>
          « C’est quoi, ça ? » lance Tomas depuis sa corniche. Il a baissé son arc. « Capitaine, c’est quoi, cette histoire de
          témoins ? »
        </p>
        <p>« C’est la fin du contrat, répond Cassian. J’allais vous en parler. »</p>
        <p>« Quand ? »</p>
        <p>« Après. Quand on aurait été payés. » Il n’ose pas lever les yeux vers la corniche. « Je ne comptais pas le faire, Tomas. »</p>
        <p>
          « Et nous ? dit Linneve d’une petite voix. On a vu la ruine, nous aussi. On est là depuis ce matin. Alors on est des
          témoins, non ? Celui qui a signé ça, il comptait faire quoi de nous, après ? »
        </p>
        <p>
          Cassian ne trouve rien à répondre. Linneve recule d’un pas, Tomas garde son arc baissé, et leur capitaine se retrouve
          seul. À partir de là, il laissera passer le groupe sans se battre et sans rien réclamer, sauf si on l’attaque.
        </p>
      </BookSection>

      <BookSection title="Quand ça tourne mal">
        <p>
          Le combat peut éclater pour plusieurs raisons. Un personnage dégaine, Linneve entend le fragment dans un sac alors qu’on
          prétendait ne pas l’avoir, ou un homme de main s’avance trop tôt. Il se peut aussi que la discussion s’éternise et que
          Cassian n’ait plus le temps d’attendre. Il a l’honnêteté de prévenir. « Dommage », dit-il, et il tire son épée.
        </p>
        <p>
          Ses gens ont l’habitude de travailler ensemble. Tomas tire dans les jambes de celui qui porte la tablette. Cassian lui a demandé de ne tuer personne, sauf si ce porteur s’enfuit avec elle. Linneve lance un rideau de fumée dès le premier tour,
          ce qui donne -2 à toutes les attaques à distance, y compris celles de Tomas, qui s’en plaint à chaque contrat. Cassian traverse la fumée et va droit vers le personnage qui porte la tablette, pour lui prendre son sac.
        </p>
        <p>
          Dans le goulet, deux personnes seulement peuvent se tenir de front, ce qui aide un petit groupe à résister. Monter
          jusqu’à Tomas demande un tour et un test d’Athlétisme DD 12. Une fois rejoint, il jette son arc et lève les mains.
          Depuis la corniche, on peut aussi faire tomber une grosse pierre et infliger 1d8 dégâts à deux cibles. Cassian siffle la retraite
          quand il lui reste 11 de Santé ou moins, ou quand Tomas et Linneve sont tous deux hors de combat. Il ne part pas sans
          ses blessés. Si les personnages ont eux aussi des blessés, ils devront choisir entre le poursuivre et rester auprès d’eux.
        </p>
        <p>
          Le groupe peut préférer s’enfuir par l’éboulis, la pente de cailloux qui part du milieu du goulet et descend tout droit
          vers la vallée. C’est un test de groupe, avec un seul jet par personnage. Tout le monde arrive en bas quoi qu’il
          arrive, mais ceux qui ont raté leur jet se blessent ou perdent leur sac, comme l’explique « En jeu ». Yara connaît
          cette descente. Si elle est avec le groupe, elle donne +2.
        </p>
        <p>
          Si les personnages se rendent, ou s’ils sont tous à terre, Cassian prend la tablette et le fragment, et il ne tue
          personne. Il fait panser les blessés et ligoter tout le monde. Puis il plante un couteau dans le sol, assez loin pour
          qu’il leur faille une dizaine de minutes de contorsions avant de l’atteindre et de couper leurs liens.
        </p>
        <p>« Vous leur laissez un couteau ? » demande Tomas.</p>
        <p>« Il va geler, cette nuit. S’ils restent attachés, ils vont mourir. »</p>
        <p>« Ils vont nous courir après, capitaine. »</p>
        <p>« Oui, c’est possible. Prends les mules, s’il te plaît. »</p>
      </BookSection>

      <BookSection title="Au relais, avant l’aube">
        <p>
          Jouez cette partie seulement si le groupe a perdu quelque chose et veut le récupérer. Le relais du col est un bâtiment
          isolé au bord de la route, à deux heures de marche en contrebas, où les voyageurs changent de chevaux. Il se compose
          d’une salle commune au centre, d’une écurie collée à gauche, qui communique avec la salle par une petite porte, et de
          trois chambres à l’étage. Un vieux veilleur sourd s’en occupe.
        </p>
        <p>
          Cassian est attablé dans la salle commune en face du courrier du Thalmor. C’est un jeune Haut-Elfe dont c’est
          visiblement la première mission importante. La sacoche qui contient les objets est posée entre eux. Deux soldats
          déguisés en voyageurs sont assis près de la porte d’entrée. Les personnages ont une heure avant le lever du jour.
        </p>
        <p>
          Par la fenêtre, on entend leur conversation. Le jeune homme doit remplir un rapport où l’on demande si les témoins ont été tués, et Cassian évite de répondre.</p> <p>« Et les témoins ? demande le jeune homme en consultant une feuille. Il est écrit qu’il ne doit pas en rester. Je dois noter que c’est fait. »</p> <p>« Notez que je voudrais être payé », répond Cassian.</p> <p>« Oui, bien sûr. Mais si je laisse la case vide, on va me demander pourquoi. C’est moi qui signe, vous comprenez. »</p> <p>« Je comprends très bien. L’argent d’abord. »
        </p>
        <p>
          Le groupe peut voler la sacoche. Soit il entre par l’écurie et attend que les deux hommes regardent ailleurs, avec un test
          de Furtivité DD 13, soit quelqu’un entre dans la salle comme un client ordinaire et la prend sous leur nez, avec un
          test de Vol à la tire DD 14.
        </p>
        <p>
          Il peut aussi parler à Cassian en cachette. Le capitaine est prêt à abandonner son contrat pour cent septims, ou contre
          un service qu’il réclamera un jour. Dans ce cas il annonce qu’il sort prendre l’air et ne revient pas. Le courrier
          reste seul avec ses deux soldats, et les personnages n’ont plus que ces trois-là devant eux.
        </p>
        <p>
          Un groupe patient peut enfin attendre le matin et suivre le jeune homme, qui rejoint une escorte de quatre soldats
          et un convoi de caisses. On apprend ainsi que tout part vers le port d’Anvil, au bord de la mer. En revanche, l’objet
          volé part avec le convoi.
        </p>
      </BookSection>

      <EnJeu
        tests={[
          {
            situation: 'Flairer l’embuscade à la sortie',
            competence: 'Perception',
            dd: '15 (12 si prévenus)',
            reussite: 'Le personnage voit l’archer avant d’être vu et agit avant l’ennemi.',
            echec: 'Il agit après l’ennemi, en terrain découvert.'
          },
          {
            situation: 'Vendre un leurre à Cassian',
            competence: 'Discours',
            dd: 14,
            reussite: 'Il est trop pressé pour vérifier et repart avec le faux. Il ne comprendra que le lendemain.',
            echec: 'De 1 à 4 points, il prend le leurre mais exige une page des plans en plus. Au-delà, il n’y croit pas et Linneve se prépare à lancer un sort.'
          },
          {
            situation: 'Voler la lettre de Cassian pendant la fouille',
            competence: 'Vol à la tire',
            dd: 14,
            reussite: 'La lettre change de poche, et le personnage la lira quand il voudra.',
            echec: 'De 1 à 4 points, il n’en arrache que le bas, avec la signature et le cachet. Au-delà, Cassian lui attrape le poignet.'
          },
          {
            situation: 'Dévaler l’éboulis',
            competence: 'Athlétisme ou Survie (test de groupe)',
            dd: '12 (14 si on a menti aux gens du col)',
            reussite: 'Les mercenaires renoncent dès le premier virage.',
            echec: 'Tout le monde passe. Chaque personnage qui a raté son jet choisit entre 1d6 dégâts et la perte de son sac, resté là-haut. La tablette et le fragment sont chacun dans un sac.'
          },
          {
            situation: 'Convaincre Tomas ou Linneve d’abandonner Cassian',
            competence: 'Discours',
            dd: '13 (sans test avec l’ordre en main)',
            reussite: 'L’un des deux refuse de continuer à se battre et quitte le goulet.',
            echec: 'Il hésite pendant un tour, puis il continue à se battre. Cassian a vu qu’on essayait de le retourner.'
          }
        ]}
      />

      <Adversaires
        liste={[
          {
            nom: 'Cassian Vel',
            sante: 22,
            garde: 14,
            attaque: 14,
            degats: '1d8',
            note: 'Deux attaques. Il se retire à 11 de Santé ou moins.'
          },
          {
            nom: 'Linneve',
            sante: 12,
            garde: 13,
            attaque: 14,
            degats: '1d10',
            note: 'Fumée au premier tour, puis éclairs à distance. Elle se rend si on l’atteint au contact.'
          },
          {
            nom: 'Tomas Rell',
            sante: 12,
            garde: 12,
            attaque: 13,
            degats: '1d8',
            note: 'Sur la corniche, il a +2 en Garde contre les tirs. Il vise les jambes du porteur.'
          },
          {
            nom: 'Homme de main',
            nombre: '0 à 2, selon l’Avance',
            sante: 8,
            garde: 11,
            attaque: 11,
            degats: '1d6',
            note: 'Fuit à la moitié de sa Santé.'
          },
          {
            nom: 'Soldat du Thalmor',
            nombre: '2, au relais',
            sante: 12,
            garde: 12,
            attaque: 13,
            degats: '1d8',
            note: 'Escorte du courrier. On ne négocie pas avec lui.'
          }
        ]}
      />

      <BookSection title="Ce qu’il advient de chacun">
        <p>
          Si le groupe gagne le combat, il garde tout et trouve sur Cassian la lettre signée V. S. C’est une preuve écrite contre
          l’archimage, et elle sera précieuse à la Cité impériale, au scénario 8. Si le capitaine a réussi à s’enfuir, il a laissé
          tomber sa veste, et la lettre se trouve dedans.
        </p>
        <p>
          Si un marché a été conclu, tout le monde rentre chez soi. Notez si Cassian est reparti avec la tablette ou avec sa copie.
          Dans ce cas, l’archimage Vaelion Sul connaît la route de Masser et le plan des lieux. Quand les personnages
          l’affronteront là-bas, au scénario 14, il agira avant eux au premier tour.
        </p>
        <p>
          Si le groupe s’est enfui par l’éboulis, il garde ce qu’il a dans ses sacs, mais la lettre reste dans la poche de Cassian et
          les joueurs n’ont peut-être jamais lu la phrase favorite de Vaelion Sul, « Le ciel n’attend pas les empires. » Ils
          doivent la connaître avant l’acte III, parce qu’au scénario 9 ils entendront l’archimage la prononcer. Le message de
          leur contact, un peu plus bas, leur parlera donc d’un billet saisi en ville où elle est écrite.
        </p>
        <p>
          Même s’ils ont tout perdu et n’ont rien repris au relais, les personnages ont encore le journal, puisque Cassian ne savait
          pas qu’il fallait le chercher. Le fragment part dans un convoi du Thalmor et ils pourront le reprendre au port
          d’Anvil, au scénario 9. La tablette, elle, est perdue pour de bon. Le journal et les archives impériales la
          remplaceront, mais un test du scénario 10, celui où l’on vérifie la route vers Masser, sera plus difficile.
        </p>
        <RuleBox title="Laissez vivre Cassian si vous le pouvez" label="Conseil">
          <p>
            Il tient ses promesses et ne garde pas rancune à ceux qui l’ont battu. Comme il a refusé de tuer les témoins, le Thalmor
            finira par se retourner contre lui. S’il survit, il revient au scénario 9, pendant la bataille du port d’Anvil. Il se
            battra aux côtés du groupe si on l’a épargné ou si on lui a dit la vérité sur son client. Si on l’a humilié, il sera
            dans l’autre camp, avec la troupe du Thalmor qui attaque l’entrepôt que les personnages défendent.
          </p>
        </RuleBox>

        <BookHeading>Dernières nouvelles de la vallée</BookHeading>
        <p>
          Une fois redescendus, les personnages reçoivent un mot de leur contact en ville, l’archiviste Celinne Fairmont ou le
          courtier Salim Jarin. Personne dans la région ne sait lire ces plans jusqu’au bout. Deux organisations de mages en sont
          peut-être capables, le Synode et le Collège des Murmures, et toutes deux ont leur siège à la Cité impériale, la
          capitale de l’Empire. Il faut donc aller là-bas. Les joueurs hésiteront peut-être, et ils auront raison, car c’est ce
          même Empire qui avait enfermé Ammar al-Rihad au fort, au scénario 1, pour étouffer ce que révélait son dossier.
        </p>
        <p>
          L’acte II s’arrête ici. Chaque personnage gagne +1 dans une compétence qu’il a utilisée quand quelque chose était en
          jeu, puis un +1 de plus pour la fin de l’acte.
        </p>
      </BookSection>
    </ScenarioPage>
  )
}
