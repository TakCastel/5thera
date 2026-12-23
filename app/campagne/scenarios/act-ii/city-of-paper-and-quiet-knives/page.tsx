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

export const metadata: Metadata = { title: 'Murmures dans la grande ville' }

export default function Page() {
  return (
    <ScenarioPage id="act-ii/city-of-paper-and-quiet-knives">
      <BookSection title="L’essentiel">
        <p>
          Après dix jours de route, les personnages arrivent dans une grande ville. C’est Haltevoie ou Sentinelle, selon ce
          qu’ils ont choisi à la fin du scénario 3. Ils ont sur eux un dossier volé au Thalmor, c’est-à-dire aux Hauts-Elfes
          qui dirigent le Domaine aldmeri, le grand ennemi de l’Empire. S’ils ont perdu ce dossier, il leur reste au moins la
          copie d’une de ses feuilles. Cette feuille indique où se trouve une ruine, mais elle est écrite dans le langage des
          arpenteurs et ils ne savent pas la lire. Ils viennent donc voir la seule personne de la ville qui saura la déchiffrer.
          Nous l’appellerons le contact.
        </p>
        <p>
          Les joueurs doivent entrer en ville, trouver ce contact et gagner sa confiance. Il leur apprendra que des agents du
          Thalmor se réunissent en secret le lendemain soir, et ils iront écouter cette réunion. Ils y découvriront qu’une
          expédition part dans huit jours pour piller la ruine de leur feuille, qui s’appelle l’Airain creux.
        </p>
        <p>
          Le choix du scénario tient dans une question que les joueurs se poseront sans cesse : faut-il chercher à en savoir
          plus, ou rester discret ? Chaque risque peut leur apprendre quelque chose sur le Thalmor, mais chaque maladresse
          apprend au Thalmor quelque chose sur eux. S’il en apprend trop, il les arrête et les interroge. Ils en sortiront
          vivants et l’histoire continuera, avec un ennemi mieux renseigné.
        </p>
      </BookSection>

      <BookSection title="Un dossier que personne ne sait lire">
        <p>
          Rappelez d’abord aux joueurs d’où ils viennent. Au scénario 1, le Thalmor a brûlé Fort Brisegrès, un fort de l’Empire
          où ils étaient prisonniers. Il venait y reprendre le dossier et capturer l’homme qui l’avait
          volé, <Pnj slug="ammar-al-rihad">Ammar al-Rihad</Pnj>. Les personnages se sont enfuis, puis ils se sont réfugiés à
          Puits-Maigre, un village de caravaniers. C’est là qu’on leur a donné le nom du contact. Ils l’ont appris d’Ammar s’ils
          l’ont sauvé, ou bien de la contrebandière <Pnj slug="srifa">S’rifa</Pnj>, ou encore du
          faussaire <Pnj slug="riven-sloane">Riven Sloane</Pnj>.
        </p>
        <p>
          Faites ensuite l’inventaire de ce qu’ils transportent. Le dossier complet compte trois feuilles, dans un étui fermé par
          un cachet qui représente trois plumes autour d’un œil. La première est une liste d’achats : le Thalmor fait livrer des
          centaines de pièces de machines dwemers à un chantier sur la côte d’Alinor, sa capitale. Les Dwemers sont un peuple
          d’ingénieurs disparu depuis des milliers d’années. La deuxième donne la position de l’Airain creux, une de leurs
          ruines. La troisième est l’ordre de faire taire tous ceux qui ont lu ces papiers. Elle est signée de l’archimage
          Vaelion Sul, qui dirige tout le projet et que les joueurs affronteront à la fin de la campagne.
        </p>
        <p>
          Un groupe qui a perdu l’étui possède au moins une copie de la deuxième feuille. S’rifa l’avait faite trois semaines
          avant l’attaque du fort, en recopiant aussi le dessin des trois plumes. Cette copie suffit pour trouver la ruine. Les
          originaux, eux, serviront plus tard à prouver aux puissants de l’Empire ce que prépare le Thalmor.
        </p>
        <p>
          Les personnages ont enfin la moitié d’un bâtonnet d’os. Ammar et le contact s’écrivaient sans s’être jamais vus, et
          Ammar avait envoyé l’autre moitié avec sa première lettre. Si le groupe montre la sienne, le contact constate que les
          deux morceaux s’emboîtent et sait qui lui envoie ces inconnus. Cela donne +2 au premier test de Discours face à lui.
        </p>
        <p>
          Le Thalmor les attend. <Pnj slug="justiciar-larethil">Larethil</Pnj>, l’officière qui a brûlé le fort et les a
          poursuivis dans les collines, a échoué, et ses chefs l’ont rappelée à Alinor pour la punir. L’affaire a été confiée
          à <Pnj slug="agent-vaelor">l’agent Vaelor</Pnj>. Il se trouvait déjà dans cette ville, parce que les achats de pièces
          dwemers passent par ici. Il s’est dit que des gens qui ont lu le dossier viendraient tôt ou tard y poser des
          questions. Il interroge donc les aubergistes, les guérisseurs et les marchands, et il attend.
        </p>
        <p>
          Si les personnages ont encore l’étui, l’agent Vaelor veut le reprendre. Si le Thalmor l’a récupéré au scénario 1 ou 2, il a
          remarqué que le cachet avait été décollé puis recollé. Il sait donc qu’on a lu ces papiers et sans doute qu’on les a
          copiés. Dans ce cas, l’agent cherche la copie et la liste de ceux qui l’ont eue sous les yeux.
        </p>
        <RuleBox title="L’Attention" label="Règle">
          <p>
            L’Attention est un compteur de 0 à 6 qui mesure ce que le Thalmor sait du groupe. Laissez-le bien en vue des
            joueurs. Il part de 0. Il part de 1 si le Thalmor a déjà une bonne description des personnages, soit parce que
            l’avis de recherche affiché contre eux au scénario 3 était ressemblant, soit parce qu’un éclaireur qui les avait vus à Puits-Maigre est
            rentré vivant. Ces deux raisons ne s’ajoutent pas. Ajoutez 1 s’ils se présentent en ville avec de l’équipement de la Légion, l’armée de l’Empire,
            bien visible.
          </p>
          <p>
            Ensuite, chaque test raté en ville fait monter l’Attention de 1. C’est vrai aussi quand le personnage a raté de peu
            et qu’il obtient quand même ce qu’il voulait.
          </p>
          <p>
            À 3, l’agent Vaelor possède une description du groupe. Le contact l’apprend, prend peur et donne ses rendez-vous dans une
            cave au lieu de la librairie. L’aubergiste, à qui l’on a posé des questions, prétend qu’il n’a plus de chambre. Le
            groupe peut alors dormir au dispensaire de Maren, où l’on ne demande pas de nom.
          </p>
          <p>
            À 6, l’agent Vaelor fait arrêter les personnages. Jouez alors la scène « Face à l’inquisiteur », plus bas, puis redescendez
            l’Attention à 3.
          </p>
          <p>
            Les joueurs ont trois moyens de la faire baisser de 1, et chacun ne marche qu’une fois. Ils peuvent changer de tenue
            et d’auberge. Ils peuvent payer quelqu’un pour qu’il corrige un registre ou une description. Ils peuvent aussi rester
            cachés pendant toute une journée. Le compteur gardera sa valeur au scénario 5.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Deux villes au bout de la route">
        <p>
          Vous ne jouerez qu’une seule des deux villes. L’histoire et les rues sont les mêmes, mais le contact change, ainsi que
          la maison où se tient la réunion et la façon dont le Thalmor s’y comporte. Ce tableau dit qui remplace qui. Gardez
          sous les yeux la colonne de votre ville et oubliez l’autre.
        </p>
        <div className="table-wrap">
          <table className="stat-table">
            <thead>
              <tr>
                <th />
                <th>Haltevoie, en Hauteroche</th>
                <th>Sentinelle, en Lenclume</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Le contact</td>
                <td>Celinne Fairmont, archiviste de la ville</td>
                <td>Salim Jarin, courtier sur le port</td>
              </tr>
              <tr>
                <td>Son lieu de travail (8 sur le plan)</td>
                <td>Les archives, sur leur colline</td>
                <td>Son comptoir, sur le quai</td>
              </tr>
              <tr>
                <td>Ce qu’il propose pour le dossier</td>
                <td>Celinne en fait une copie</td>
                <td>Salim cache l’original</td>
              </tr>
              <tr>
                <td>Le lieu de la réunion (9 sur le plan)</td>
                <td>La maison du traducteur Marelle, rue des Relieurs</td>
                <td>L’entrepôt des Trois Jarres, sur le quai</td>
              </tr>
              <tr>
                <td>Le lieu de l’interrogatoire (D sur le plan)</td>
                <td>Une salle d’audience, à côté des archives</td>
                <td>La cale d’un bateau à quai</td>
              </tr>
              <tr>
                <td>Le Thalmor en ville</td>
                <td>Il enquête au grand jour, et la garde doit l’aider</td>
                <td>Il est interdit et se cache sous de faux métiers</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          Tous les autres habitants se trouvent dans les deux villes, à une exception près, le scribe Pellan Wyr, qui ne vit qu’à
          Haltevoie. Quand ce texte dit « le contact », lisez Celinne ou Salim, et mettez les répliques au féminin s’il
          s’agit de Celinne. Quand une scène change vraiment, elle est écrite
          deux fois, et la première phrase vous dit laquelle est la vôtre.
        </p>

        <RuleBox title="Haltevoie sous le regard des justiciers" label="Si vous jouez à Haltevoie">
          <p>
            Hauteroche appartient à l’Empire, et l’Empire a signé la paix avec le Thalmor. Cet accord, le Traité de l’Or Blanc,
            interdit de prier le dieu Talos et permet aux justiciers du Thalmor de poursuivre ses fidèles partout. Ils s’en
            servent comme prétexte pour enquêter en ville. Ils se promènent en plein jour avec un mandat, et la garde est obligée
            de les aider. Un personnage qui les dénoncerait dans la rue se ferait arrêter à leur place.
          </p>
          <p>
            Dans cette ville, on obéit à ceux qui ont un titre ou un document tamponné. Un faux papier crédible donne donc +2 en
            Discours. Mais tout est noté quelque part, et si l’on découvre un faux, l’Attention monte de 2 points au lieu d’un.
          </p>
          <p>
            Pour faire sentir la présence du Thalmor avant de le montrer, placez sur le chemin du groupe le
            scribe <Pnj slug="scribe-pellan-wyr">Pellan Wyr</Pnj>, qui travaille aux archives avec Celinne. Il se plaint à qui
            veut l’entendre qu’on a réservé neuf rayons entiers en une seule nuit et qu’il n’a plus le droit d’y toucher. Tous
            ces livres parlent des Dwemers ou des lunes. Laissez les joueurs s’étonner de ces lunes. C’est le premier indice
            d’un voyage que l’archimage Vaelion Sul prépare en secret, et la ruine de l’Airain creux leur en dira plus au scénario 6.
          </p>
        </RuleBox>
        <RuleBox title="Les faux savants de Sentinelle" label="Si vous jouez à Sentinelle">
          <p>
            Pendant la Grande Guerre, il y a une génération, le Domaine aldmeri a envahi Lenclume. L’Empire a signé la paix et
            abandonné la province. Les Rougegardes, le peuple de Lenclume, ont continué la guerre et ils ont chassé les Hauts-Elfes tout seuls. Le
            Thalmor n’a donc aucun droit ici. Ses agents se font passer pour des savants ou des acheteurs d’antiquités, et comme
            ils paient bien, on évite de leur poser des questions.
          </p>
          <p>
            Dans cette ville, on avance avec de l’argent et des services rendus. Un pot-de-vin donne +2 en Discours. Mais la première fois que l’Attention atteint 3, la personne que le groupe a payée prend peur et raconte au Thalmor ce qu’elle sait. L’Attention monte alors de 1, et cela n’a pas d’autre conséquence.
          </p>
          <p>
            Pour annoncer le Thalmor, faites parler les marchands du port. Ils racontent que des acheteurs étrangers paient la
            ferraille dwemer au poids de l’argent, puis qu’ils reviennent menacer ceux qui refusent de vendre.
          </p>
          <p>
            Les personnages peuvent dénoncer un de ces agents en public. Une foule furieuse se rassemble aussitôt et l’homme doit
            fuir la ville. Ses collègues savent alors qui les a dénoncés. L’Attention monte de 2, et deux soldats du Thalmor en
            civil viennent attaquer le groupe la nuit suivante pour se venger.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Sous les remparts de la grande ville">
        <p>
          Les chiffres renvoient au plan. On entre par la porte du sud (1), où un commis inscrit les voyageurs. La Grande Rue monte de là jusqu’à la place du
          marché (2), au centre. L’auberge de la Lanterne sourde (3) donne sur cette place, du côté est, et sa porte de derrière ouvre
          sur une petite cour. Du côté ouest, une ruelle mène à la boutique de Lysa (4), qui rachète les objets volés. Le
          dispensaire de Maren (6), où l’on soigne les blessés, se trouve plus loin vers l’est, contre le rempart.
        </p>
        <p>
          La librairie de Nahla (5) est au nord-ouest de la place, dans une rue étroite. C’est cette libraire qui arrangera la
          rencontre avec le contact. Lui travaille tout au nord (8), et la réunion secrète du Thalmor se tiendra dans le même
          quartier (9). À Haltevoie, ce quartier est une colline couverte d’archives. À
          Sentinelle, c’est le port. Une seconde porte, au nord (10), mène vers la montagne, et les personnages l’emprunteront
          peut-être à la fin du scénario 5. On va d’un bout à l’autre de la ville en vingt minutes.
        </p>
        <p>
          L’histoire tient en trois jours. Le premier, les personnages passent la porte et trouvent où dormir. Le deuxième, ils
          rendent un service à la libraire Nahla et rencontrent le contact le soir. Le troisième, ils ont la journée pour se
          préparer, ou pour rester cachés et faire baisser l’Attention, et ils vont écouter la réunion à la nuit tombée.
        </p>
      </BookSection>

      <BookSection title="De faux noms pour le registre">
        <ALire>
          <p>
            Vous attendez depuis près d’une heure devant la porte de la ville. La file avance de quelques pas, puis elle s’arrête,
            et vous avez eu tout le temps de regarder les gens qui vous précèdent. Il y a une famille avec une chèvre, et un
            marchand de tissus qui s’éponge le front. Quand leur tour approche, tous se redressent un peu et parlent moins fort.
          </p>
          <p>
            Au bout de la file, sous l’arche, un homme est assis derrière une table et remplit un grand registre. Il pose les
            trois mêmes questions à tout le monde, il écrit les réponses, puis il fait signe au suivant. Parfois il s’arrête
            d’écrire et relève la tête, et le voyageur qui se trouve devant lui recommence son histoire depuis le début. Il
            laisse entrer la famille et sa chèvre. Il ne reste que quatre personnes devant vous, et vous n’avez pas encore décidé
            comment vous vous appelez.
          </p>
        </ALire>
        <p>
          La séance commence ici, parce que c’est le premier endroit où le Thalmor peut retrouver la trace du groupe. À Haltevoie,
          Riven Sloane a guidé les personnages jusqu’aux dernières collines, puis il leur a remis de faux papiers avant de faire
          demi-tour. À Sentinelle, le marchand Ra’zzir les a déposés devant la file et il entre par la porte réservée aux
          caravanes. Ils sont donc seuls. Pendant que la file avance, les joueurs se mettent d’accord sur de faux noms, un métier
          et une raison de venir.
        </p>
        <p>
          <Pnj slug="gate-clerk-oren-hale">Oren Hale</Pnj>, le commis, tient ce registre depuis onze ans et il s’ennuie. Il se
          doute que la moitié des voyageurs lui mentent et cela lui est égal, du moment que sa page est propre. Il devient
          soupçonneux seulement quand les réponses se contredisent. Il voudrait donc qu’un seul personnage parle pour tout le
          groupe.
        </p>
        <p>
          « Nom, métier, motif de la visite. » Il trempe sa plume. « Vous êtes ensemble, tous ? » On lui répond que oui.
          « Alors un seul qui parle, s’il vous plaît, sinon on y est encore ce soir. Vous venez vendre quoi ? Ah, vous ne vendez
          pas. Vous rendez visite à quelqu’un, donc. À qui ? »
        </p>
        <p>
          Pour le tromper, il faut réussir un test de Discours DD 11. À Haltevoie, les faux papiers de Riven donnent +2. En cas
          d’échec, Oren laisse entrer le groupe, mais il écrit « à revoir » dans la marge. L’agent Vaelor lira cette note, et l’Attention
          monte de 1. Elle ne monte pas de 2, même avec les papiers de Riven, car Oren a un doute sur l’histoire des voyageurs
          sans avoir découvert que les papiers étaient faux. Si les personnages donnent leurs vrais noms, elle monte aussi de 1, parce que l’agent a la liste des
          prisonniers du fort. Les vrais noms sont pourtant sans danger si la sergente Dalia Cassia les a déclarés morts au
          scénario 1, puisque plus personne ne les cherche sur cette liste.
        </p>
        <p>
          Les joueurs peuvent aussi glisser vingt septims à Oren, dans la monnaie de l’Empire, pour qu’il écrive ce qu’ils lui dictent. Il accepte sans test, car on le lui
          propose toutes les semaines. Mais il garde pour lui une seconde page, avec une description fidèle des voyageurs, et il
          la vend ensuite. L’agent Vaelor l’achètera le soir de la réunion, et l’Attention montera de 1 à ce moment-là.
        </p>
        <p>
          Pip, le garçon de courses de l’auberge, connaît cette habitude d’Oren et en parlera si on est aimable avec lui. Les
          personnages peuvent alors racheter la page avant l’agent Vaelor, pour quarante septims. L’Attention
          ne monte donc pas le soir de la réunion. Comme c’est une façon de corriger un registre, elle baisse même de 1, à
          condition que le groupe n’ait pas déjà utilisé ce moyen ailleurs.
        </p>
      </BookSection>

      <BookSection title="Première nuit à la Lanterne sourde">
        <p>
          Une fois la porte passée, les personnages voudront de l’argent, un lit et quelqu’un pour soigner leurs blessures. Trois
          adresses peuvent les aider. Vaelor, l’agent qui les recherche, est déjà passé dans chacune pour payer ou interroger les
          gens. Laissez les joueurs aller où ils veulent, dans l’ordre qu’ils veulent, et faites-leur sentir peu à peu qu’on
          demande déjà de leurs nouvelles.
        </p>

        <BookHeading>Les bonnes affaires de Lysa Venn</BookHeading>
        <p>
          <Pnj slug="fence-lysa-venn">Lysa Venn</Pnj> tient une boutique de vaisselle dans la ruelle derrière le marché. En
          réalité, elle rachète les objets volés, tout de suite et à moitié prix, sans demander d’où ils viennent. C’est une
          petite femme bavarde qui appelle les gens « mon cœur » et qui retient très bien les visages. Un rideau, au fond de sa
          boutique, cache une deuxième sortie sur la ruelle de l’ouest. Elle laisse les clients s’en servir contre une pièce.
        </p>
        <p>
          Lysa est payée par l’agent Vaelor pour lui décrire les nouveaux venus. Quand l’Attention arrive à 3, c’est elle qui a parlé du
          groupe. La libraire Nahla, que les personnages rencontreront le lendemain, le sait et le leur dira contre vingt septims. Ils peuvent alors retourner voir Lysa et lui donner dix septims pour qu’elle décrive des gens qui ne leur ressemblent pas. Elle commence à
          avoir peur de l’agent et elle accepte volontiers. Cela compte comme corriger une description,
          et l’Attention baisse de 1 si le groupe n’a pas déjà utilisé ce moyen.
        </p>
        <p>
          Les joueurs peuvent préférer un marchand honnête du marché. Il paie le juste prix, mais il exige une signature sur un
          reçu. L’agent Vaelor se fait montrer ces reçus chaque soir, et l’Attention monte de 1. À Haltevoie, la garde est obligée de les lui apporter. À Sentinelle, où il n’a aucun droit, il paie un employé de la douane pour les voir.
        </p>

        <BookHeading>Le visiteur du dispensaire</BookHeading>
        <p>
          <Pnj slug="healer-maren-dusk">Maren Dusk</Pnj> dirige un dispensaire consacré à Mara, la déesse de la compassion. Elle
          soigne une Blessure par nuit, sans test. On peut dormir chez elle sans donner de nom, à condition de porter des seaux
          et de changer des draps avec ses aides. L’agent Vaelor est venu la voir, parce qu’il pense que les évadés du fort ont des
          brûlures à faire soigner. Le deuxième jour, elle prend un personnage à part pour le prévenir. Si le groupe ne va pas
          chez elle, elle le lui dira quand il y conduira la jeune Sera, une apprentie en danger qu’il rencontrera ce
          jour-là. S’il n’y va pas du tout, Pip, le garçon de courses, répétera l’histoire à l’auberge.
        </p>
        <p>
          « Il y a un monsieur qui vient me voir en ce moment, un Haut-Elfe. Très poli. Il me demande qui j’ai soigné, d’où ils
          venaient, s’ils avaient des brûlures. J’ai pensé à vous. » Elle essore son linge. « Je lui ai donné des noms de gens qui
          sont morts l’hiver dernier. Mais il reviendra, et je mens très mal, vous savez. »
        </p>

        <BookHeading>Des pas mouillés au pied de l’escalier</BookHeading>
        <p>
          La plupart des voyageurs dorment à la Lanterne sourde, l’auberge de <Pnj slug="innkeeper-bren-kastor">Bren
          Kastor</Pnj>, sur la place du marché. Chaque soir, Bren ferme à clé sa porte de derrière. Pourtant, le matin, les
          personnages voient des traces de pas mouillées qui partent de cette porte et qui s’arrêtent au pied de l’escalier.
          Signalez-les, puis passez à autre chose, car ce mystère ne sera résolu qu’au
          scénario suivant.
        </p>
        <p>
          Vous devez savoir que ces traces sont celles de Kesta Rook, une voleuse qui vit en cachette sous l’escalier et qui
          espionne les clients pour le Thalmor. L’une des affaires du scénario 5 lui est consacrée. Si vos joueurs enquêtent dès
          maintenant, Bren jure que sa porte était fermée et personne ne se souvient d’avoir croisé une inconnue. Kesta porte en
          effet une broche enchantée qui fait oublier son visage. Dites-leur qu’il faudrait une soirée entière de surveillance,
          et que c’est justement ce que Bren leur demandera au scénario 5.
        </p>
      </BookSection>

      <BookSection title="Du thé chez la libraire Nahla">
        <p>
          Le deuxième jour, les personnages cherchent le contact, la seule personne qui puisse leur expliquer la feuille. Il se cache parce qu’il a peur, et il a une bonne raison. Ammar lui écrivait chaque
          mois, et ses lettres se sont arrêtées d’un coup, il y a plus d’une saison, quand l’Empire l’a enfermé au fort. Le
          contact ne connaît pas la cause de ce silence. Il craint qu’Ammar ait été pris par le Thalmor et qu’il ait donné des
          noms. En fait, Ammar n’a rien dit, et cela reste vrai même si Larethil l’a emmené à Alinor.
        </p>
        <p>
          Le contact fait donc répondre à tous les inconnus qu’il est en voyage. C’est ce que les personnages entendent s’ils se
          présentent à son travail, de la bouche du scribe Pellan aux archives de Haltevoie, ou d’un porteur au comptoir de
          Sentinelle. L’aubergiste Bren leur fait la même réponse. Il leur faut quelqu’un qui connaisse les habitudes de la ville.
        </p>

        <BookHeading>Un gamin au manteau trop grand</BookHeading>
        <p>
          Ce quelqu’un est <Pnj slug="tavern-runner-pip">Pip</Pnj>, le garçon de courses de la Lanterne sourde. Il a treize ans et
          un manteau d’adulte dont les manches lui couvrent les mains. Il a entendu les personnages demander le contact et il
          vient leur expliquer comment on s’y prend, parce qu’il espère gagner deux pièces. S’ils n’ont posé leur question à
          personne ou s’ils dorment ailleurs, c’est la libraire Nahla qui l’envoie, car on lui a signalé des étrangers.
        </p>
        <p>
          « Faut pas demander comme ça, le nom des gens, tout haut au comptoir ! Bien sûr qu’il est pas en voyage, votre ami. Mais
          il voit personne sans passer par madame Nahla, la libraire. Il faut lui écrire un mot et payer quelqu’un qui le porte.
          Moi je peux, hein. C’est deux septims. Trois si c’est pressé. C’est pressé ? »
        </p>
        <p>
          <Pnj slug="bookseller-nahla-bint-sahir">Nahla bint-Sahir</Pnj> arrange des rencontres entre des gens qui ne veulent pas
          être vus ensemble, et le contact lui fait confiance pour trier ses visiteurs. Sa boutique est étroite et très chaude.
          Elle a bourré de feutre la clochette de la porte pour qu’on entre sans bruit. Elle reçoit le groupe avec du thé et
          promet un rendez-vous pour le soir même, mais elle demande d’abord un service. Le Thalmor cherche un livre qu’elle a
          prêté, et elle a menti en disant qu’elle ne l’avait jamais eu.
        </p>
        <p>
          « C’est un vieux relevé de mines, dit Nahla. Des puits, des galeries, rien qui se lise pour le plaisir. Je l’ai prêté à
          la petite <Pnj slug="apprentice-sera-linne">Sera Linne</Pnj>, qui apprend le métier chez maître Marelle, le
          traducteur. Mon nom est écrit dedans. Si ces messieurs le trouvent chez elle, ils sauront que j’ai menti. Rapportez-le-moi,
          et ce soir vous voyez votre ami. »
        </p>
        <p>
          Les joueurs qui refusent ce service peuvent payer vingt septims à la place. Nahla arrange alors le rendez-vous et
          envoie Pip chercher le livre. Dans ce cas, les personnages ne rencontrent pas Sera, et tout se passe comme s’ils
          l’avaient laissée dans la rue.
        </p>

        <BookHeading>Une jeune fille suivie dans la rue</BookHeading>
        <p>
          Sera a vingt ans. Nahla a indiqué aux personnages la rue où elle habite, chez son maître. Le vieux Théodric Marelle sait traduire la langue des Dwemers, et le Thalmor l’oblige à
          travailler pour lui. La jeune fille a servi le thé le jour où les Hauts-Elfes sont venus chez eux, et elle a compris que
          son maître n’avait pas le droit de refuser. Quand le groupe la trouve, elle est debout au coin de sa rue, son sac serré
          contre la poitrine, et elle n’ose pas rentrer. Un soldat du Thalmor en civil la suit depuis le matin. À trente pas de
          là, il fait semblant de choisir un poisson.
        </p>
        <p>
          « C’est vous qui venez pour le livre de madame Nahla ? Pardon, je… Oui, je l’ai, il est dans mon sac. Vous le voyez,
          l’homme derrière moi, devant les poissons ? Ne vous retournez pas. Il était déjà là quand je suis sortie acheter du pain.
          Les Hauts-Elfes sont venus à la maison, ils ont été très gentils avec mon maître, ils lui ont dit qu’il allait
          travailler pour eux, et depuis il ne mange plus. »
        </p>
        <p>
          Le groupe peut la conduire au dispensaire, où Maren acceptera de la cacher parmi ses aides. Pour semer l’homme en
          chemin, il faut un test de groupe en Furtivité DD 12, que la moitié des personnages doit réussir. S’ils échouent, ils
          finissent par le semer aussi, mais il a bien vu leurs visages et l’Attention monte de 1. S’ils préfèrent
          l’assommer dans une ruelle, prenez le profil du soldat en civil, dans le tableau des adversaires. L’agent Vaelor s’aperçoit le soir même que son homme manque, et
          l’Attention monte également de 1.
        </p>
        <p>
          Une fois à l’abri, Sera rend le livre. Elle a lu un billet adressé à son maître et elle sait que les Hauts-Elfes ont
          besoin de lui demain soir pour traduire un texte devant plusieurs personnes. Elle connaît les lieux et les décrit au groupe. À Haltevoie, c’est la maison où elle habite. À Sentinelle, c’est l’entrepôt des Trois Jarres, où l’on a déjà fait travailler son maître. Grâce à elle, le groupe aura +2 à son premier test pendant la réunion.
        </p>
        <p>
          Les personnages peuvent aussi prendre le livre et la laisser dans la rue. Ils ne courent aucun risque, et Nahla
          tient parole en leur faisant rencontrer le contact le soir même. Mais Sera disparaît la nuit suivante. L’agent Vaelor l’a fait enlever, parce qu’un vieil homme qui veut revoir son
          apprentie ne refuse plus rien. Pip apporte la nouvelle au matin du troisième jour.
        </p>
      </BookSection>

      <BookSection title="Rendez-vous dans l’arrière-boutique">
        <p>
          Le soir du deuxième jour, Nahla ferme sa librairie et fait entrer les personnages dans la pièce du fond, où le contact
          les attend. Si l’Attention a déjà atteint 3, elle les conduit plutôt dans une cave du voisinage. Les joueurs vont enfin
          comprendre ce qu’ils transportent. De son côté, le contact veut savoir s’il peut faire confiance à ces inconnus.
        </p>
        <p>
          Avant même de les saluer, il cherche des yeux les trois plumes autour d’un œil, sur le cachet du dossier. Si le groupe a
          perdu l’étui, il regarde le dessin que S’rifa a recopié au bas de sa feuille, ou l’avis de recherche arraché à Puits-Maigre,
          qui porte la même marque. Il l’a déjà vue en ville, sur un
          document signé par l’agent Vaelor. Il comprend
          que ceux qui pourchassent les personnages sont déjà à l’œuvre dans sa propre ville, et il a peur. Faites faire le test
          pour gagner sa confiance, en Discours ou en Savoir, DD 13, avec +2 si l’on montre le bâtonnet d’os d’Ammar. S’il est
          raté, le contact parle quand même, mais il demande un gage, qui peut être une arme de valeur ou une feuille du dossier.
          Il le rendra après la réunion.
        </p>

        <BookHeading>Celinne sous la lampe</BookHeading>
        <p>
          Jouez cette rencontre à Haltevoie. <Pnj slug="archivist-celinne-fairmont">Celinne Fairmont</Pnj> est une Bretonne, c’est-à-dire une femme de
          Hauteroche, d’une cinquantaine d’années, qui parle avec la patience d’une institutrice. Elle travaille aux archives depuis trente ans.
          C’est elle qui a dû obéir quand le Thalmor a fait réserver neuf rayons de livres, et l’ordre portait les trois plumes.
          Elle en a honte et elle voudrait se rattraper.
        </p>
        <p>
          « Asseyez-vous, je vous en prie. Je vais être franche, j’ai failli ne pas venir. J’ai une place à perdre, et je l’aime
          beaucoup. » Elle met ses lunettes et tire la lampe à elle. « Mais ces gens-là prennent mes livres depuis un mois, avec
          ce même cachet, et je voudrais comprendre pourquoi. Montrez-moi vos papiers. »
        </p>
        <p>
          Elle compare de mémoire la liste d’achats avec ses registres et s’aperçoit que toutes ces ventes ont été rayées des
          comptes de la ville, le même jour et de la même main. Elle se souvient très bien du
          visiteur qui est venu consulter ces comptes. C’était un Haut-Elfe très poli
          qui avait un mandat et qui s’appelait Vaelor.
        </p>

        <BookHeading>Salim et les caisses de chaudrons</BookHeading>
        <p>
          Jouez cette rencontre à Sentinelle. <Pnj slug="factor-salim-jarin">Salim Jarin</Pnj> est un Rougegarde corpulent qui fait
          passer les marchandises des caravanes aux bateaux. Il connaît les trois plumes, parce qu’elles figurent sur le bail
          d’un entrepôt qu’il loue, les Trois Jarres. Il avait remarqué que la société qui le loue n’existait pas, et il a
          continué à toucher le loyer. Il embrasse tout le monde et ferme la porte d’un coup de talon.
        </p>
        <p>
          « Vous venez de la part d’Ammar ? Il va bien ? Non, attendez, buvez d’abord, vous me le direz après. » Il s’assied, puis
          il déplie les feuilles à bout de bras, parce qu’il voit mal de près. « Ah. Ah non. Ces caisses-là, je les connais,
          elles sont passées par mon quai, et c’est moi qui ai signé. On m’avait dit des chaudrons. Des chaudrons ! Si on apprend
          que j’ai fait passer ça pour le Thalmor, on me pend. J’ai trois filles, moi. »
        </p>

        <BookHeading>Le secret des trois feuilles</BookHeading>
        <p>
          Le contact explique ensuite les papiers un par un. S’il manque des feuilles, les personnages racontent ce que S’rifa ou
          Ammar leur en a dit, et le contact complète avec ce qu’il a vu lui-même, les ventes rayées pour Celinne ou les fausses
          caisses de chaudrons pour Salim. Il les croit, parce que tout concorde. Il les avertit cependant que, sans les
          originaux, personne d’autre ne les croira.
        </p>
        <p>
          La liste d’achats énumère des rotules, des conduits et des joints larges comme des roues de chariot. Le contact n’y voit
          qu’une explication : quelqu’un construit une machine énorme près d’Alinor. Il ne sait pas laquelle. Vous, vous savez
          qu’il s’agit du Numidium, un colosse de guerre, mais les joueurs ne l’apprendront qu’au scénario 10.
        </p>
        <p>
          La deuxième feuille place l’Airain creux dans les montagnes voisines de la ville, à deux jours de marche. Elle mesure le
          chemin à partir d’une vieille borne de pierre qui porte le numéro sept. Celui qui trouvera cette borne trouvera la
          ruine. Mais le contact ignore où elle se dresse. Le relevé de mines de Nahla montre bien les galeries creusées autour de l’Airain creux et les vieilles bornes plantées au-dessus, et c’est pour cela que le Thalmor le cherche. Seulement, il ne donne ni le numéro de ces bornes ni la route qui les relie à la ville. Trouver la borne sera le but du scénario 5.
        </p>
        <p>
          La troisième feuille est l’ordre de l’archimage Vaelion Sul : quiconque a lu ces comptes ne doit plus pouvoir en parler.
          Le contact s’arrête sur cette ligne et repose la feuille, parce qu’il vient de les lire à son tour. Si les joueurs demandent comment ces trois
          papiers se sont retrouvés ensemble, il peut répondre. Le négociant qui employait Ammar livrait des pièces à Alinor et
          devait envoyer du matériel à la ruine, donc il avait reçu la position et les consignes avec la commande.
        </p>
        <p>
          Il leur parle enfin de la réunion. À Haltevoie, Celinne a reçu l’ordre de faire porter trois livres dwemers chez le
          traducteur Marelle, demain, une heure après le coucher du soleil, et d’y prévoir quatre sièges. À Sentinelle, on a
          demandé à Salim de laisser des lampes dans le bureau des Trois Jarres pour la même heure et de renvoyer le gardien. Dans les deux cas, le
          contact est sûr que ces gens vont se retrouver là. Il n’ose pas y aller, et il aimerait que le groupe écoute à sa place.
        </p>

        <BookHeading>Une cachette pour le dossier</BookHeading>
        <p>
          Avant de se séparer, le contact propose de mettre les papiers à l’abri, quels qu’ils soient, les originaux ou la copie
          de S’rifa. À Haltevoie, Celinne demande à les recopier dans la nuit. Le groupe garde ses feuilles et il en existe un
          double si on les lui vole. Le risque est que le Thalmor fouille un jour chez elle et trouve ce double.
        </p>
        <p>
          À Sentinelle, Salim propose de garder les feuilles et de les cacher dans un chargement de sel jusqu’au départ du groupe.
          Si l’on fouille les personnages, on ne trouvera rien. En échange, ils dépendent de lui, et il le reconnaît volontiers.
        </p>
        <p>
          Les joueurs peuvent refuser. Le contact continuera de les aider, mais il pensera qu’on ne lui fait pas confiance, et il
          n’enverra personne à leur secours s’ils sont arrêtés.
        </p>
      </BookSection>

      <BookSection title="Complot à la lueur d’une lampe">
        <p>
          Le soir du troisième jour, les personnages vont écouter le Thalmor. Ils savent où il se réunit, mais ils ignorent
          pourquoi. S’ils réussissent, ils sauront quand l’ennemi part pour l’Airain creux et comment il compte y entrer. S’ils
          se font remarquer, l’agent Vaelor saura qu’ils sont dans la ville. Deux soldats en manteau civil gardent la rue, et il faut
          d’abord choisir d’où écouter. Un petit plan détaille le lieu de la réunion dans chacune des deux villes.
        </p>
        <p>
          Un joueur s’étonnera peut-être que le Thalmor se cache à Haltevoie, où il a le droit d’enquêter en plein jour. C’est que les autres justiciers de la ville ignorent tout du projet de l’archimage Vaelion Sul, et que ceux qui le préparent tiennent à ce qu’ils n’en sachent rien.
        </p>
        <p>
          Si le groupe décide de ne pas y aller, il ne risque rien. Le lendemain, le contact apprend par un porteur qu’une
          expédition se prépare pour la ruine. Il lui faudra une journée de plus pour en connaître la date, et les joueurs
          n’auront aucun des autres renseignements.
        </p>

        <BookHeading>Sur les toits de la rue des Relieurs</BookHeading>
        <p>
          Jouez ce lieu à Haltevoie. La réunion se tient chez le traducteur Marelle, au troisième étage. Trois
          endroits permettent d’écouter. On peut monter par l’escalier de service, à l’arrière, jusqu’à la porte du palier, en se
          méfiant de la sixième marche, qui craque. On peut s’installer sur le balcon de la maison d’en face, de l’autre côté de
          la rue. On peut aussi passer par les toits pour entrer dans le grenier, juste au-dessus de la pièce, où le conduit de la
          cheminée laisse monter les voix.
        </p>

        <BookHeading>Dans l’ombre des Trois Jarres</BookHeading>
        <p>
          Jouez ce lieu à Sentinelle. La réunion se tient dans le bureau d’un entrepôt, au fond d’une grande salle pleine de
          caisses. On peut se mêler aux porteurs de nuit qui déchargent dans cette salle. On peut se glisser sous le plancher du
          bureau, dans la trappe du monte-charge. On peut aussi grimper sur le toit jusqu’à la tour à vent, une cheminée qui fait
          descendre l’air frais dans le bureau et par laquelle on entend les conversations.
        </p>
        <p>
          À Sentinelle, les joueurs auront peut-être l’idée d’amener une foule en colère, puisque le Thalmor y est interdit. Salim
          les supplie de ne pas le faire, car l’entrepôt est à lui et on le pendrait avec les espions. S’ils passent outre, la
          réunion s’interrompt avant qu’on ait rien appris de précis et les conspirateurs s’enfuient par le quai. Comptez les
          2 points d’Attention d’une dénonciation publique. Salim perd son commerce, et il devra se cacher chez Nahla pour
          continuer à aider le groupe.
        </p>

        <BookHeading>Les bergers perdus de la montagne</BookHeading>
        <p>
          Le reste se déroule de la même façon dans les deux villes. Lisez ce texte quand les personnages sont installés, quel que
          soit l’endroit choisi. Ceux qui sont mal placés pour voir aperçoivent la scène par une fente, le temps de s’en faire
          une idée.
        </p>
        <ALire>
          <p>
            Une seule lampe éclaire la pièce. Autour d’une table trop petite, vous comptez quatre personnes. Celui qui préside est un
            Haut-Elfe âgé, aux cheveux presque blancs, vêtu d’une robe sombre. Il range les papiers des autres en une pile bien
            droite pendant qu’ils parlent. Un deuxième elfe, plus jeune, se tient près de la porte et n’a pas enlevé son manteau.
          </p>
          <p>
            En face d’eux, un vieil homme transpire dans son col. Il a devant lui un livre ouvert et un verre d’eau qu’il n’a pas
            touché. Le quatrième est un Impérial solide à la barbe courte, qui porte un foulard autour du cou et une chevalière
            neuve au doigt. Il s’est assis de travers sur sa chaise et regarde souvent la fenêtre, comme un homme qui voudrait
            être déjà parti.
          </p>
        </ALire>
        <p>
          Celui qui préside est <Pnj slug="inquisitor-syllandil">Syllandil</Pnj>, un inquisiteur du Thalmor. Il doit fournir au
          chantier d’Alinor les pièces et les savants dont il a besoin. Le plus jeune est Vaelor, l’agent qui recherche les
          personnages. Le vieil homme est Théodric Marelle, le maître de Sera, qu’on force à traduire. L’Impérial est un capitaine
          de mercenaires, <Pnj slug="mercenary-captain-cassian-vel">Cassian Vel</Pnj>, engagé pour mener l’expédition dans la
          ruine. Les personnages le trouveront sur leur chemin au scénario 7. Où qu’ils soient placés, ils entendent le début de la
          conversation sans faire de test. Jouez-la en entier, en laissant deviner que Marelle pense surtout à son apprentie et
          que Syllandil cache quelque chose au capitaine.
        </p>
        <p>
          « Avant de commencer, Vaelor, dit Syllandil. A-t-on des nouvelles des évadés de Fort Brisegrès ? »
        </p>
        <p>
          « La justicière Larethil les a perdus à la frontière, répond le jeune elfe. On l’a rappelée à Alinor, et c’est moi qui
          m’en occupe. Ils ont lu nos papiers. Ils viendront poser des questions ici, puisque tout ce que nous achetons passe par
          cette ville. »
        </p>
        <p>
          « Bien. Vous n’avez pas bu, maître Marelle. L’eau n’est pas bonne ? »
        </p>
        <p>
          « Si, si. Elle est très bonne. Est-ce que… » Le vieil homme tourne une page, puis revient à la précédente. « Ma petite
          Sera, mon apprentie, elle n’est pas rentrée hier soir. Je me demandais si vos gens l’avaient vue. »
        </p>
        <p>
          « Nous allons nous renseigner. Prenez votre temps pour ce passage, je vous en prie, il est difficile. »
        </p>
        <p>
          « Moi, j’aimerais bien qu’on se presse, dit l’Impérial. J’ai des hommes à nourrir. On va chercher quoi, au juste, dans
          cette ruine de l’Airain creux ? »
        </p>
        <p>
          « Des objets dwemers, capitaine. Vous aurez la liste avant de partir. Personne n’a jamais pillé cet endroit, et
          l’archimage tient beaucoup à ce qu’il contient. Trois bergers du col sont partis il y a une semaine pour repérer
          l’entrée. Vous n’aurez qu’à suivre leurs traces. »
        </p>
        <p>
          « Et ils en disent quoi, vos bergers ? »
        </p>
        <p>
          Syllandil regarde l’agent Vaelor. « Nous n’avons pas encore de nouvelles, répond l’agent depuis la porte. Vous serez payé de
          toute façon. »
        </p>
        <p>
          Même un groupe qui rate tous ses tests repart avec l’essentiel. Le Thalmor va envoyer des mercenaires dans la ruine
          de leur feuille. Il y a déjà envoyé trois bergers, qui ne sont pas revenus. Les joueurs les retrouveront au scénario 6.
        </p>

        <BookHeading>À portée de voix des conspirateurs</BookHeading>
        <p>
          Pour en apprendre davantage, les personnages doivent s’approcher ou rester plus longtemps. Il y a trois renseignements à
          obtenir. Chacun demande un test, détaillé dans « En jeu », et chaque personnage ne peut en tenter qu’un seul. Après
          chaque essai, annoncez la valeur de l’Attention et demandez au groupe s’il reste ou s’il s’en va.
        </p>
        <p>
          Le premier renseignement est la date du départ. Syllandil annonce que l’expédition partira dans huit jours.
          Ses premiers éclaireurs prendront la route dans quatre jours, et le scénario 5 comptera le temps jusqu’à leur départ. Si
          les personnages ne l’entendent pas, le contact mettra une journée à l’obtenir, et ils perdront cette journée au
          scénario 5, où le temps leur est
          compté.
        </p>
        <p>
          Le deuxième est le chemin. Marelle traduit un passage qui explique que la grande porte de la ruine est condamnée et qu’il
          faut entrer par un puits, le « puits d’admission ». Un groupe qui le sait emportera de quoi descendre et aura +2 au test
          de descente du scénario 6.
        </p>
        <p>
          Le troisième est une liste de paiements, posée sur la table à côté de la lampe. Elle prouve que le Thalmor paie quelqu’un
          à l’auberge de la Lanterne sourde pour lui décrire les voyageurs. On peut la lire de deux façons. Un personnage
          peut crocheter la porte de la pièce voisine et se pencher par l’entrebâillement (Crochetage DD 13). Il peut aussi
          détourner les regards avec un sort d’Illusion, le temps d’avancer jusqu’à la table (Illusion DD 15). Cette liste
          donnera +2 à l’enquête sur l’auberge, au scénario 5.
        </p>

        <BookHeading>Surgir au milieu de la réunion</BookHeading>
        <p>
          Certains groupes voudront attaquer. Prévenez-les que cela fera beaucoup de bruit et que l’agent Vaelor se bat bien. S’ils y
          vont quand même, les deux soldats accourent de la rue et l’agent les aide jusqu’à sa première blessure. Syllandil remplit
          la pièce de fumée par magie et s’enfuit avec lui. Cassian emmène ses affaires et s’en va, parce qu’il est payé pour une
          expédition et pas pour cette bagarre. Marelle reste caché sous la table. Il apprend au groupe les trois
          renseignements, c’est-à-dire la date, le chemin et l’existence d’un espion payé à la Lanterne sourde, mais l’Attention monte de 2 et l’expédition partira quand même à la date prévue.
        </p>
      </BookSection>

      <BookSection title="Fuite dans les rues endormies">
        <p>
          Les personnages ont entendu ce qu’ils pouvaient et ils doivent maintenant repartir. La valeur de l’Attention dit si quelqu’un les a
          remarqués. N’oubliez pas d’ajouter 1 si l’agent Vaelor a acheté ce soir la seconde page d’Oren, le commis de la porte. Si les
          joueurs viennent d’attaquer la réunion, les conspirateurs sont déjà partis : passez directement à Marelle, sauf si
          l’Attention a atteint 6.
        </p>
        <p>
          À 2 ou moins, personne n’a rien vu. Le groupe s’en va tranquillement et peut même s’attarder pour parler à Marelle.
        </p>
        <p>
          Entre 3 et 5, l’agent Vaelor a entendu quelque chose. Une chaise racle le plancher et il dit « Là », en montrant l’endroit où
          se cache le groupe. Il faut s’enfuir, avec un test de groupe en Athlétisme ou en Furtivité DD 12. En cas d’échec, les
          joueurs choisissent ce qu’ils perdent. Ils peuvent abandonner un sac dans la course. Ils peuvent aussi le garder, mais
          l’agent voit alors l’un d’eux en pleine lumière et l’Attention monte de 1.
        </p>
        <p>
          L’agent Vaelor arrête la poursuite au premier carrefour. Un personnage caché tout près peut l’entendre donner ses ordres.
          « Laissez-les partir, dit-il aux soldats. Je préfère savoir où ils dorment et qui ils vont voir. Vous, vous restez ici
          cette nuit, et vous notez qui sort. » Il
          compte sur les personnages pour le mener à d’autres gens qui ont lu le dossier.
        </p>
        <p>
          À 6, des soldats attendent déjà le groupe à la sortie. Passez à la scène suivante, qui raconte l’interrogatoire.
        </p>

        <BookHeading>Le vieux traducteur et son apprentie</BookHeading>
        <p>
          Si personne ne les poursuit, les personnages peuvent aborder Théodric Marelle, le traducteur que le Thalmor force à
          travailler. À Haltevoie, il est chez lui. Les autres sont partis, et il reste assis devant son verre d’eau, la porte du
          palier ouverte. À Sentinelle, il quitte l’entrepôt seul et rentre à petits pas le long du quai. Si les joueurs ont attaqué la réunion, il est encore caché
          sous la table. Il prend d’abord les personnages pour des hommes de l’agent Vaelor et il a très peur.
        </p>
        <p>
          Il ne pense qu’à Sera, son apprentie, qui n’est pas rentrée la veille. Si le groupe l’a mise à l’abri au dispensaire et
          le lui dit, il se met à pleurer de soulagement. Pour remercier les
          personnages, il leur répète aussitôt ce qu’il a traduit ce soir : la grande porte est condamnée et il faut passer par le
          puits d’admission. Ils obtiennent ainsi ce renseignement s’ils l’avaient manqué. Il continuera de travailler pour le
          Thalmor, parce qu’un traducteur qui disparaît ferait chercher son apprentie partout.
        </p>
        <p>
          Si Sera a été enlevée, il supplie le groupe de la retrouver. Il a reconnu le châle de la jeune fille au bras d’un garde,
          devant le lieu où Syllandil conduit ses interrogatoires, et il y mène les personnages. C’est la salle d’audience à
          Haltevoie, ou le bateau à quai à Sentinelle. Deux soldats en civil la gardent. On la libère avec un test de groupe en
          Furtivité DD 12, ou en se battant contre eux, ce qui fait monter l’Attention de 1. Elle va se cacher chez Maren, et
          Marelle donne le même renseignement.
        </p>
        <p>
          Si Sera a été enlevée et que le groupe refuse d’y aller, qu’il échoue ou qu’il a dû s’enfuir sans parler au vieil
          homme, elle reste prisonnière. Elle n’est pas perdue pour toujours. Syllandil la rendra à son maître quand l’expédition
          sera partie, car il n’aura plus besoin de traduction. Mais ni elle ni Marelle ne voudront plus parler aux personnages, parce qu’ils leur
          reprocheront de ne pas l’avoir aidée.
        </p>
      </BookSection>

      <BookSection title="Face à l’inquisiteur">
        <p>
          Cette scène se joue seulement si l’Attention atteint 6, à la sortie de la réunion ou à un autre moment. L’agent Vaelor fait
          arrêter le groupe, et c’est Syllandil, l’inquisiteur aux cheveux blancs, qui l’interroge. À Haltevoie, la garde de la
          ville conduit les personnages dans une salle d’audience, avec un greffier et une convocation au nom qu’ils ont donné à
          la porte. À Sentinelle, où le Thalmor n’a pas le droit d’arrêter les gens, on les enlève de nuit et ils se retrouvent
          dans la cale d’un bateau à quai.
        </p>
        <p>
          Dites aux joueurs qu’ils en sortiront vivants, quoi qu’ils répondent. L’archimage a pourtant ordonné de faire taire tous
          ceux qui ont lu le dossier. Mais Syllandil pense qu’il faut d’abord en connaître la liste complète. Tant que les
          personnages peuvent le conduire à d’autres lecteurs, il préfère les laisser partir et les faire suivre.
        </p>
        <p>
          On les a fouillés en arrivant. Demandez aux joueurs où étaient leurs papiers. Les feuilles qu’ils portaient sur eux sont
          maintenant dans la main de Syllandil, et elles sont perdues. Celles qu’ils avaient cachées ou confiées à Salim
          sont en sécurité, comme le double que Celinne a pu recopier. Même s’ils perdent tout, ils n’oublient pas où se trouve la ruine. Le contact a lu la feuille et s’en
          souvient. S’ils ne l’ont pas encore rencontré, l’un d’eux a tellement regardé cette feuille pendant dix jours
          de route qu’il saura la redessiner. On leur rendra leurs armes à la sortie, ou ils les trouveront dans le couloir s’ils s’évadent.
        </p>
        <p>
          « Je suis désolé de vous recevoir ici, dit Syllandil en leur montrant des chaises. Vous devez être fatigués. Je tiens à
          vous dire que je n’accuse personne. Un dossier nous a été volé il y a quelques mois, et je pense que vous l’avez eu entre
          les mains. » Il attend un peu. « Je voudrais seulement savoir une chose. À part vous, qui d’autre l’a lu ? »
        </p>
        <p>
          Si le Thalmor avait déjà récupéré l’étui, il ajoute : « Nous l’avons retrouvé, mais le cachet avait été recollé.
          Quelqu’un l’a donc ouvert avant nous. » Il répète sa question aussi souvent qu’il le faut. Si les personnages
          ont déjà rencontré le contact, c’est lui que cette question met en danger, puisqu’il a lu ces papiers à son tour. Les joueurs ont quatre façons de répondre.
        </p>

        <BookHeading>Un mensonge bien raconté</BookHeading>
        <p>
          Les personnages peuvent inventer une réponse, avec un test de Discours DD 15. S’ils réussissent, Syllandil les croit, les
          relâche et envoie l’agent Vaelor sur une fausse piste pendant quelques jours. S’ils échouent, il les relâche aussi, en les
          remerciant, mais il a compris qu’ils mentaient. L’agent les suit. Ils peuvent le semer avec un test de Furtivité DD 14. S’ils n’y pensent pas ou
          s’ils ratent ce test, il découvre à qui ils parlent et l’Attention, qui venait de redescendre à 3, remonte à 4.
        </p>

        <BookHeading>Une feuille contre la liberté</BookHeading>
        <p>
          S’il leur reste une feuille cachée quelque part, ils peuvent dire où elle se trouve. Syllandil l’envoie chercher, puis
          il tient parole et les laisse partir. Le groupe a perdu cette feuille, et le Thalmor a la preuve qu’il connaît
          l’existence du chantier et de la ruine. Si elle était chez Salim, celui-ci doit se cacher chez Nahla, comme on le raconte dans la partie suivante.
        </p>

        <BookHeading>Le nom d’un ami</BookHeading>
        <p>
          Ils peuvent dénoncer quelqu’un. Syllandil les relâche, et ses soldats vont chercher cette personne la nuit même. S’il
          s’agit du contact, le groupe a une chance de le prévenir, car il sait où le trouver. Celinne loge au-dessus des archives
          de Haltevoie, et Salim au-dessus de son comptoir, sur le quai de Sentinelle. Il faut un test de groupe en Athlétisme
          DD 12 pour y arriver avant les soldats. Le contact se cache alors dans la cave de Nahla et continue d’aider les
          personnages depuis là.
        </p>
        <p>
          Si personne ne le prévient, il est arrêté. Les soldats trouvent la copie du dossier chez Celinne, si elle en avait fait
          une. À Sentinelle, Nahla a le temps de sortir les feuilles du sel de Salim. C’est elle qui remplace le contact, dans la
          fin de ce scénario et jusqu’au scénario 8. Si c’est Nahla elle-même qu’on dénonce, Pip l’apprend d’un garde et l’avertit à temps. Elle échappe toujours
          au Thalmor, parce que la suite de l’histoire a besoin d’elle.
        </p>

        <BookHeading>Une porte ouverte avant l’aube</BookHeading>
        <p>
          Ils peuvent enfin se taire et attendre dans la pièce où on les enferme. Si le contact leur fait confiance, parce qu’ils ont accepté que Celinne recopie le dossier
          ou que Salim le cache, il a envoyé quelqu’un payer à boire à l’un des gardes. Un peu avant l’aube, ils trouvent la porte
          ouverte et s’en vont sans test.
        </p>
        <p>
          Sinon, ils peuvent sortir de force, avec deux soldats du Thalmor à affronter dans le couloir. S’ils perdent ou s’ils n’essaient
          pas, Syllandil les fait relâcher au matin et l’agent Vaelor les suit, comme après
          un mensonge raté, avec le même test pour le semer.
        </p>

        <BookHeading>Arrêtés avant la réunion</BookHeading>
        <p>
          Si l’arrestation a lieu avant la réunion, les personnages sont dehors l’après-midi du troisième jour au plus tard, car Syllandil a besoin de sa soirée pour présider la réunion. La réunion se tient à l’heure prévue, avec l’Attention à 3. S’ils n’avaient pas encore
          vu le contact, Pip les attend dehors et les conduit chez Nahla, où la rencontre a lieu tout de suite. Si le contact a été
          arrêté entre-temps, Nahla explique les feuilles et donne le lieu de la réunion à sa place, parce qu’il lui avait tout
          raconté.
        </p>
      </BookSection>

      <EnJeu
        tests={[
          {
            situation: 'Passer la porte sans marquer Oren',
            competence: 'Discours',
            dd: 11,
            reussite: 'Il se doute bien qu’on lui ment, mais tout le monde a dit la même chose. Il écrit les faux noms et appelle le suivant.',
            echec: 'Il laisse entrer le groupe mais note « à revoir » dans la marge du registre. L’agent Vaelor lira cette note.'
          },
          {
            situation: 'Conduire Sera au dispensaire',
            competence: 'Furtivité, test de groupe',
            dd: 12,
            reussite: 'Le soldat qui la suivait la perd dans la foule et n’a remarqué personne.',
            echec: 'Sera arrive à l’abri, mais le soldat a vu les personnages et les décrira à l’agent Vaelor.'
          },
          {
            situation: 'Gagner la confiance du contact',
            competence: 'Discours ou Savoir (politique, commerce)',
            dd: 13,
            reussite: 'Il explique tout ce qu’il a compris et donne l’heure de la réunion.',
            echec: 'Il explique et donne l’heure, mais il garde en gage une arme de valeur ou une feuille du dossier jusqu’au retour de la réunion.'
          },
          {
            situation: 'Approcher la réunion pour entendre la date',
            competence: 'Furtivité',
            dd: 12,
            reussite: 'Le personnage est assez près pour entendre Syllandil dire que l’expédition part dans huit jours.',
            echec: 'Raté de 1 à 4 points, il entend la date, mais l’agent Vaelor tourne la tête vers lui. Au-delà, il doit reculer avant de l’avoir entendue.'
          },
          {
            situation: 'Suivre la voix du traducteur pour connaître l’entrée',
            competence: 'Perception',
            dd: 12,
            reussite: 'Marelle répète les mots « puits d’admission » en les écrivant, et on les entend très bien.',
            echec: 'Raté de 1 à 4 points, on les entend, mais il a fallu se découvrir. Au-delà, on ne retient que le mot « puits », et cela ne donne pas le bonus au scénario 6.'
          },
          {
            situation: 'Lire la liste de paiements sur la table',
            competence: 'Crochetage par la pièce voisine, ou Illusion',
            dd: '13 (15 avec Illusion)',
            reussite: 'On y lit le nom de l’auberge, la Lanterne sourde, une somme et trois dates.',
            echec: 'Raté de 1 à 4 points, on a le temps de lire la ligne, puis une bougie s’éteint, les têtes se lèvent et il faut partir. Au-delà, le loquet claque et il faut partir sans avoir rien lu.'
          },
          {
            situation: 'Mentir à Syllandil pendant l’interrogatoire',
            competence: 'Discours',
            dd: 15,
            reussite: 'Il croit le groupe, le relâche et envoie l’agent Vaelor sur une fausse piste.',
            echec: 'Il relâche aussi le groupe, mais il a compris le mensonge et l’agent Vaelor suit les personnages.'
          }
        ]}
      >
        <p>Chaque échec en ville fait aussi monter l’Attention de 1, sauf pendant l’interrogatoire, où elle vient de redescendre à 3.</p>
      </EnJeu>

      <Adversaires
        liste={[
          { nom: 'Garde de la ville', nombre: '2 à 4', sante: 8, garde: 11, attaque: 11, degats: '1d6', note: 'Fuit à la moitié de sa Santé. À Haltevoie, en blesser un coûte 2 points d’Attention.' },
          { nom: 'Soldat du Thalmor en civil', nombre: '2', sante: 12, garde: 12, attaque: 13, degats: '1d8', note: 'S’en prend d’abord à celui qui porte le dossier.' },
          { nom: 'Agent Vaelor', sante: 22, garde: 14, attaque: 14, degats: '1d8', note: 'Deux attaques. Il se retire dès qu’il est touché, car il préfère revenir un jour où il aura l’avantage.' }
        ]}
      />

      <BookSection title="Soupe de minuit chez Nahla">
        <p>
          La séance se termine chez Nahla, tard dans la nuit, quand les personnages viennent raconter au contact ce qu’ils ont
          entendu. S’ils ont été arrêtés après la réunion, la scène a lieu le lendemain soir. Si l’Attention est à 3 ou plus, elle se passe dans la cave du voisinage, avec la même table, la même bougie et les mêmes lettres. Gardez dix minutes pour ce moment, car les joueurs ont rencontré beaucoup de monde
          en trois jours et ils ont besoin de remettre l’histoire en ordre.
        </p>
        <ALire>
          <p>
            Nahla vous ouvre avant que vous ayez frappé. Elle regarde la rue derrière vous, puis elle tire le verrou et vous pousse
            vers la pièce du fond, où il fait chaud et où il reste de la soupe. Pip s’est endormi sur un tas de vieux journaux de
            bord, enroulé dans son grand manteau.
          </p>
          <p>
            Quelqu’un vous attend depuis des heures à la petite table. La bougie est presque finie. À côté d’elle, il y a une carte
            des montagnes, toute déchirée aux plis, et trois lettres coincées sous un verre. On vous fait de la place, on remplit
            vos bols, et on attend que vous ayez un peu mangé avant de vous demander ce que vous avez entendu.
          </p>
        </ALire>
        <p>
          Laissez les joueurs raconter la réunion avec leurs mots. Puis le contact résume, pour que tout le monde reparte avec la
          même histoire en tête. C’est Celinne à Haltevoie, Salim à Sentinelle, et Nahla s’il a été arrêté. Adaptez ce qu’il dit
          si le groupe n’a pas entendu la date ou n’est pas allé à la réunion.
        </p>
        <p>
          Celinne pose un doigt sur la carte. « Reprenons depuis le début. Le Thalmor construit une énorme machine à Alinor, et il
          achète toutes les pièces dwemers qu’il trouve. Maintenant, il veut autre chose, et cette chose est dans l’Airain creux,
          la ruine de votre feuille. Il y envoie des mercenaires dans huit jours. Vous pourriez y être avant eux, c’est à deux
          jours de marche. Seulement, il faut d’abord trouver la borne sept. Le registre des bornes était dans les livres qu’ils
          m’ont pris. »
        </p>
        <p>
          Salim dit la même chose à sa façon. « Donc ils bâtissent une machine à Alinor, avec mes chaudrons. Et là, dans huit
          jours, ils vont vider l’Airain creux, la ruine de votre feuille. On ne sait pas ce qu’ils y cherchent, mais ils y
          tiennent. C’est à deux jours d’ici, vous pouvez passer avant eux ! Il nous manque la borne sept, c’est tout. Mes
          caravanes ne prennent plus la vieille route depuis mon grand-père, et plus personne ne sait où sont les pierres. »
        </p>
        <p>
          Nahla, si c’est elle qui parle, leur dit d’abord que le contact a été emmené cette nuit et qu’elle prend sa suite. Elle
          résume ensuite la situation comme Celinne, et elle explique que les bornes n’étaient notées que dans un registre des
          archives, que le Thalmor a emporté.
        </p>
        <p>
          Montrez alors les trois lettres posées sur la table. Le contact les a déjà lues. Elles viennent de gens à qui la garde a refusé son aide et qui ont écrit au contact,
          parce qu’il a la réputation de répondre. Deux ont été envoyées d’endroits qui se trouvent sur l’ancienne route des mines,
          celle qu’on avait jalonnée de bornes numérotées. La troisième vient de Bren Kastor, le patron de la Lanterne sourde. On
          vole ses clients, et beaucoup de voyageurs qui logent chez lui arrivent de cette route. Le contact pense donc
          qu’en aidant l’un de ces gens, le groupe finira par trouver la borne.
        </p>
        <p>
          « On les lira ensemble demain, dit le contact. Pour ce soir, vous dormez debout. » Les personnages savent désormais ce qu’ils ont à faire.
          Ils doivent trouver la borne sept, puis atteindre l’Airain creux avant les mercenaires de Cassian. Le scénario 5
          commence à l’auberge de la Lanterne sourde, où le contact leur donne rendez-vous pour lire les trois lettres. C’est le lendemain matin, ou le surlendemain si le
          contact a dû chercher la date du départ.
        </p>
      </BookSection>

      <BookSection title="Derniers murmures de la ville">
        <p>
          Avant de ranger les dés, notez la valeur de l’Attention, puis gardez les lignes qui correspondent à votre partie. Chaque
          personnage gagne aussi +1 dans une compétence qu’il a utilisée quand quelque chose était en jeu.
        </p>
        <Bilan
          lignes={[
            {
              fait: 'L’Attention a une certaine valeur ce soir.',
              change: 'Elle garde cette valeur au scénario suivant. Plus elle est haute, plus le Thalmor gênera le départ du groupe vers la montagne.',
              quand: 'Scénario 5'
            },
            {
              fait: 'Le groupe a entendu la date du départ.',
              change: 'L’expédition part dans huit jours, mais ses premiers éclaireurs prendront la route dans quatre jours. Le groupe commence avec 4 points d’Avance, le compteur qui mesure ce temps.',
              quand: 'Scénario 5'
            },
            {
              fait: 'Le groupe n’a pas entendu la date.',
              change: 'Le contact met une journée à l’obtenir. Le groupe commence avec 3 points d’Avance au lieu de 4.',
              quand: 'Scénario 5'
            },
            {
              fait: 'Le groupe sait qu’on entre par le puits d’admission.',
              change: 'Il l’a entendu à la réunion ou appris du traducteur Marelle. Il emporte le bon matériel et a +2 au test pour descendre dans la ruine.',
              quand: 'Scénario 6'
            },
            {
              fait: 'Le groupe a lu la liste de paiements.',
              change: 'Il sait que le Thalmor a un espion à la Lanterne sourde. Il a +2 dans l’enquête sur les vols de cette auberge.',
              quand: 'Scénario 5'
            },
            {
              fait: 'À Haltevoie, Celinne a recopié le dossier.',
              change: 'Son double vaudra les originaux quand il faudra convaincre les puissants de l’Empire. Mais si l’Attention atteint 6 avant le départ de la ville, le Thalmor le trouvera chez elle.',
              quand: 'Scénarios 5 et 8'
            },
            {
              fait: 'À Sentinelle, Salim a caché le dossier dans le sel.',
              change: 'Le Thalmor ne pourra pas le voler au groupe. Salim le rendra au moment du départ, ou Nahla s’il a été arrêté.',
              quand: 'Scénario 5'
            },
            {
              fait: 'Le groupe a perdu des feuilles pendant l’interrogatoire.',
              change: 'Il peut toujours trouver la ruine, puisque le contact se souvient de la position. Il aura moins de preuves à montrer à la Cité impériale.',
              quand: 'Scénario 8'
            },
            {
              fait: 'Le contact a été dénoncé et arrêté.',
              change: 'La libraire Nahla prend sa place. Elle propose les trois affaires, mais elle se fait payer.',
              quand: 'Scénarios 5 à 8'
            },
            {
              fait: 'Sera est à l’abri au dispensaire.',
              change: 'Elle y reste cachée avec l’accord de Maren. La guérisseuse n’a de place que pour une seule personne en fuite et ne pourra pas en cacher une deuxième.',
              quand: 'Scénario 5'
            },
            {
              fait: 'Sera est restée aux mains du Thalmor.',
              change: 'Elle sera rendue à son maître au départ de l’expédition. Marelle et elle ne feront plus confiance au groupe, mais Maren a une place libre au dispensaire.',
              quand: 'Scénario 5'
            }
          ]}
        />
      </BookSection>
    </ScenarioPage>
  )
}
