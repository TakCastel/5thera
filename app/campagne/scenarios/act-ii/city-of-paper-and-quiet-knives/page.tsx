import type { Metadata } from 'next'
import { Adversaires } from '@/components/Adversaires'
import { ALire } from '@/components/ALire'
import { BookHeading } from '@/components/BookHeading'
import { BookSection } from '@/components/BookSection'
import { EnJeu } from '@/components/EnJeu'
import { Pnj } from '@/components/Pnj'
import { RuleBox } from '@/components/RuleBox'
import { ScenarioPage } from '@/components/ScenarioPage'

export const metadata: Metadata = { title: 'La Ville de papier et de couteaux' }

export default function Page() {
  return (
    <ScenarioPage id="act-ii/city-of-paper-and-quiet-knives">
      <BookSection title="L’essentiel">
        <p>
          Après leur évasion et leur fuite, les personnages arrivent dans une grande ville. Ils ont sur eux un dossier volé au
          Thalmor, c’est-à-dire aux Hauts-Elfes qui dirigent le Domaine aldmeri, le grand ennemi de l’Empire. Ces papiers
          parlent d’achats de vieilles machines dwemers et d’une ruine. Ils ont été écrits par des spécialistes et le groupe ne
          les comprend pas. Quelqu’un, dans cette ville, sait les lire. C’est ce qu’on appellera le contact.
        </p>
        <p>
          Les joueurs doivent entrer sans se faire remarquer, trouver ce contact et gagner sa confiance. Il leur parlera d’une
          réunion secrète du Thalmor, qu’ils iront espionner. Ils y apprendront qu’une expédition part dans huit jours pour une
          ruine appelée l’Airain creux. S’ils se font repérer, ils seront arrêtés et interrogés, puis relâchés ou libérés, et
          l’histoire continue avec un ennemi mieux renseigné.
        </p>
      </BookSection>

      <BookSection title="Pourquoi venir en ville">
        <p>
          Jusqu’ici, les personnages ont surtout couru. Ils savent que le Thalmor a tué pour récupérer ces papiers, mais ils ne
          savent pas pourquoi. À la fin de l’acte I, ils ont choisi entre deux villes, et chacune a son contact : l’archiviste
          Celinne Fairmont à Haltevoie, en Hauteroche, ou le courtier Salim Jarin à Sentinelle, en Lenclume. Vous ne jouerez
          que la ville choisie.
        </p>
        <p>
          Le Thalmor y est arrivé avant eux. Il se fait réserver des livres sur les Dwemers, ce peuple d’ingénieurs disparu depuis
          des milliers d’années. Il achète de vieux morceaux de leurs machines à des prix absurdes. Il note aussi le nom de tous
          ceux qui s’intéressent aux mêmes sujets. Les personnages vont donc poser des questions dans une ville où ces questions
          sont surveillées. Ils doivent comprendre ce que le Thalmor prépare avant qu’il comprenne qui ils sont.
        </p>
        <p>
          Le nom du contact vient d’<Pnj slug="ammar-al-rihad">Ammar al-Rihad</Pnj>, le prisonnier du
          scénario 1, celui qui avait volé le dossier. Il a longtemps travaillé par lettres avec le contact, sans vraiment le
          connaître. Si Ammar est mort ou prisonnier, c’est la contrebandière <Pnj slug="srifa">S’rifa</Pnj> ou le
          faussaire <Pnj slug="riven-sloane">Riven Sloane</Pnj> qui a donné ce nom, après avoir reconnu le cachet du dossier,
          trois plumes autour d’un œil. Ammar a aussi pu remettre au groupe la moitié d’un bâtonnet d’os. Le contact possède
          l’autre moitié. Si on lui montre que les deux s’emboîtent, il sait qu’on vient de la part d’Ammar, et cela donne +2
          au premier test de Discours face à lui.
        </p>
        <p>
          Vérifiez aussi ce qu’il reste du dossier. Au complet, il compte trois feuillets. Le premier est une liste d’achats de
          pièces dwemers, livrées à un chantier sur la côte d’Alinor, la capitale des Hauts-Elfes. Le deuxième indique où se
          trouve la ruine de l’Airain creux. Le troisième est un ordre signé de l’archimage Vaelion Sul, qui dirige tout ce
          projet et que les joueurs affronteront à la fin de la campagne. Un groupe qui a perdu le dossier possède au moins le
          deuxième feuillet, parce que S’rifa l’avait retiré à temps.
        </p>
        <RuleBox title="L’Attention" label="Règle">
          <p>
            L’Attention est un compteur qui mesure ce que le Thalmor sait du groupe. Elle part de 0, ou de 1 si, au scénario 3, un
            éclaireur du Thalmor s’est échappé du village de Puits-Maigre avec le signalement des personnages. Ajoutez 1 s’ils
            se présentent en ville avec de l’équipement de la Légion bien visible. Ensuite, chaque test raté en ville
            l’augmente de 1, même quand le personnage a raté de peu et réussit avec un prix. Elle continuera de compter au
            scénario suivant.
          </p>
          <p>
            À 3, le Thalmor possède une description du groupe. Le contact l’apprend, prend peur et choisit un autre lieu de
            rendez-vous. L’aubergiste, à qui l’on a posé des questions, n’a plus de chambre à leur donner. À 6, le Thalmor
            décide de les arrêter. Jouez la scène intitulée « Un entretien », plus bas, puis redescendez l’Attention à 3.
          </p>
          <p>
            On peut la faire baisser de 1 en changeant de tenue et d’auberge, en faisant « corriger » un registre, ou en
            restant caché toute une journée. Chacun de ces moyens ne marche qu’une fois.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Deux villes, deux façons de se cacher">
        <p>
          L’histoire est la même dans les deux cas, mais le Thalmor n’y a pas du tout la même position. Lisez l’encadré
          qui vous concerne et oubliez l’autre.
        </p>
        <RuleBox title="Haltevoie, où le Thalmor a tous les droits" label="Au choix">
          <p>
            Hauteroche appartient à l’Empire, et l’Empire a signé la paix avec le Thalmor. Cet accord, le Traité de l’Or Blanc,
            interdit de prier le dieu Talos et permet aux justiciers du Thalmor de poursuivre ses fidèles partout. C’est leur
            prétexte pour enquêter en ville. Ils se promènent en plein jour avec un mandat, et la garde est obligée de les
            aider. Un personnage qui les dénoncerait dans la rue se ferait arrêter à leur place.
          </p>
          <p>
            Le contact est <Pnj slug="archivist-celinne-fairmont">Celinne Fairmont</Pnj>, archiviste de la ville. En
            comparant la liste d’achats à ses registres, elle s’apercevra que toutes ces ventes ont été rayées des comptes de la
            ville le même jour, par une seule personne. Quelqu’un a donc voulu les cacher.
          </p>
          <p>
            Si vous voulez faire sentir la présence du Thalmor avant de le montrer, placez sur le chemin du groupe le
            scribe <Pnj slug="scribe-pellan-wyr">Pellan Wyr</Pnj>, qui travaille avec Celinne. Il se plaint à qui veut l’entendre
            qu’en une seule nuit, des inconnus ont fait réserver neuf rayons entiers de ses archives, et qu’il n’a plus le droit d’y toucher. Tous parlent des Dwemers ou des lunes.
          </p>
          <p>
            Dans cette ville, on obéit aux gens qui ont un titre ou un document tamponné. Un faux papier crédible donne +2 en
            Discours. En revanche, tout est noté quelque part, et si un faux est découvert, l’Attention monte de 2 points au lieu
            d’un.
          </p>
        </RuleBox>
        <RuleBox title="Sentinelle, où le Thalmor se cache aussi" label="Au choix">
          <p>
            Pendant la Grande Guerre, il y a deux générations, le Domaine aldmeri a envahi Lenclume. L’Empire a fini par signer la
            paix et l’abandonner. Les Rougegardes, eux, ont continué à se battre et ont chassé les Hauts-Elfes tout seuls.
            Aucun justicier n’a le droit de mettre les pieds ici. Les agents se font donc passer pour des savants ou pour des
            acheteurs d’antiquités, et comme ils paient bien, on évite de leur poser trop de questions.
          </p>
          <p>
            Le contact est <Pnj slug="factor-salim-jarin">Salim Jarin</Pnj>, courtier en caravanes. Il organise le passage des
            marchandises entre les caravanes et les bateaux. Sur la liste d’achats, il reconnaîtra des numéros de caisses qui
            sont passées par son propre quai, avec des papiers prétendant qu’elles contenaient des chaudrons.
          </p>
          <p>
            Pour annoncer le Thalmor, faites parler les marchands du port. Des « inspecteurs étrangers » achètent la ferraille
            dwemer au poids de l’argent, puis reviennent menacer ceux qui ont refusé de vendre.
          </p>
          <p>
            Ici, on avance avec de l’argent et des services rendus. Un pot-de-vin donne +2 en Discours. Mais quand l’Attention
            atteint 3, puis 6, la personne que le groupe a payée revend au Thalmor ce qu’elle sait de lui.
          </p>
          <p>
            Les personnages peuvent aussi dénoncer un agent du Thalmor en public. Une foule furieuse se rassemble très vite et
            l’homme doit fuir la ville. Ses collègues voudront se venger et viendront attaquer le groupe la nuit suivante, ce
            qui coûte 2 points d’Attention.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="La ville en quelques mots">
        <p>
          Les deux villes sont organisées de la même façon, et le plan vaut pour l’une comme pour l’autre. On entre par la porte
          du sud, où un commis inscrit les voyageurs. Une grande rue monte de là jusqu’à la place du marché, au centre. Derrière
          le marché, dans une ruelle à l’ouest, se trouve la boutique de Lysa, qui rachète les objets volés. L’auberge de la
          Lanterne sourde donne sur la place, côté est, et sa porte de derrière ouvre sur une cour.
        </p>
        <p>
          La librairie de Nahla est au nord-ouest, dans une rue étroite. Le dispensaire de Mara est à l’est, près des remparts.
          Au nord s’étend le quartier où travaille le contact : ce sont les archives à Haltevoie, les quais à Sentinelle. La
          réunion secrète a lieu tout près, rue des Relieurs dans un cas, à l’entrepôt des Trois Jarres dans l’autre. Une seconde
          porte, au nord, mène vers la montagne. On va d’un bout à l’autre de la ville en vingt minutes.
        </p>
      </BookSection>

      <BookSection title="La file devant la porte">
        <ALire>
          <p>
            Vous attendez depuis près d’une heure. La file avance de quelques pas, s’arrête, repart, et vous avez eu
            tout le temps de regarder les gens devant vous. Il y a une famille avec une chèvre, et un marchand de tissus
            qui s’éponge le front. Tous se redressent un peu quand leur tour approche, et tous parlent moins fort.
          </p>
          <p>
            Au bout, sous l’arche, un homme est assis derrière une table et remplit un grand registre. Il pose toujours
            les trois mêmes questions, il écrit la réponse, puis il fait signe au suivant. De temps en temps, il
            s’arrête d’écrire et relève la tête, et celui qui se trouve devant lui recommence son histoire depuis le début. On laisse passer la famille. Il reste quatre personnes avant vous, et vous n’avez toujours pas
            décidé comment vous vous appelez.
          </p>
        </ALire>
        <p>
          Commencez la séance là-dessus. Pendant que la file avance, les joueurs doivent se mettre d’accord sur de faux noms et sur une raison de venir. S’ils donnent les vrais, le Thalmor les retrouvera très vite.
        </p>
        <p>
          <Pnj slug="gate-clerk-oren-hale">Oren Hale</Pnj>, le commis, tient le registre de la porte depuis onze ans et il s’ennuie.
          Il doit écrire pour chaque voyageur un nom, un métier et une raison de venir. Il ne cherche pas vraiment à savoir si
          c’est vrai. Il devient soupçonneux seulement quand les réponses se contredisent.
        </p>
        <p>
          « Nom, métier, motif de la visite. » Il trempe sa plume. « Vous êtes ensemble, tous ? » On lui répond que oui.
          « Alors un seul qui parle, s’il vous plaît, sinon on y est encore ce soir. Vous venez vendre quoi ? Ah, vous
          ne vendez pas. Vous rendez visite à quelqu’un, donc. À qui ? »
        </p>
        <p>
          Les joueurs peuvent donc lui mentir, avec le test décrit dans « En jeu ». Ils peuvent aussi le payer, et il écrit alors
          ce qu’on lui dicte. Il a l’habitude, on le lui propose toutes les semaines. Seulement, il garde pour lui une seconde
          page, avec une description fidèle des voyageurs, et il la vend à qui en offre un bon prix. Le Thalmor finira par
          l’acheter. Si les personnages apprennent que cette page existe, par exemple grâce à Pip, le garçon de courses de l’auberge, ils peuvent l’acheter avant le Thalmor. Cela compte comme faire « corriger » un registre, et l’Attention baisse de 1.
        </p>
      </BookSection>

      <BookSection title="Trouver ses marques">
        <p>
          Les personnages voudront sans doute de l’argent, un lit et quelqu’un pour regarder leurs blessures. Voici trois adresses où
          ils trouveront tout cela. Le Thalmor y est déjà passé et a interrogé ou payé ces gens. Certains réapparaîtront au scénario suivant.
        </p>
        <p>
          Derrière le marché, <Pnj slug="fence-lysa-venn">Lysa Venn</Pnj> rachète tout ce qu’on lui apporte, tout de
          suite et à moitié prix, sans demander d’où cela vient. C’est une petite femme bavarde qui appelle les gens « mon
          cœur » et qui retient très bien les visages. Au fond de sa boutique, un rideau cache une deuxième sortie, qu’elle
          laisse utiliser contre de l’argent. Vous devez savoir qu’un agent du Thalmor la paie pour décrire les nouveaux venus.
          Quand l’Attention arrive à 3, c’est elle qui a parlé du groupe.
        </p>
        <p>
          Les joueurs peuvent préférer un marchand honnête. Il paie le juste prix, mais il exige une signature sur un reçu. Le
          Thalmor mettra la main sur ce reçu, et cela coûte 1 point d’Attention.
        </p>
        <p>
          Au dispensaire de Mara, la déesse de la compassion, la guérisseuse <Pnj slug="healer-maren-dusk">Maren Dusk</Pnj> soigne
          une Blessure par nuit, sans test. On peut y dormir sans donner de nom, à condition de porter des seaux et de changer
          des draps comme tout le monde. Le deuxième soir, elle prend un personnage à part. « Il y a un monsieur qui vient me
          voir en ce moment, un Haut-Elfe. Très poli. Il me demande qui j’ai soigné, d’où ils venaient, s’ils avaient des
          brûlures. J’ai pensé à vous. » Elle essore son linge. « Je lui ai donné des noms de gens qui sont morts l’hiver
          dernier. Mais il reviendra, et je mens très mal, vous savez. »
        </p>
        <p>
          Ce monsieur s’appelle Vaelor. C’est l’agent du Thalmor chargé de retrouver le dossier, et les brûlures dont il parle
          sont celles de l’incendie du fort. Les personnages le verront de leurs yeux à la réunion.
        </p>
        <p>
          Reste la Lanterne sourde, l’auberge de Bren Kastor, où la plupart des voyageurs finissent par poser leur sac. Bren ferme
          sa porte de derrière à clé chaque soir. Pourtant, le matin, des traces de pas mouillées en partent. C’est une voleuse
          qui habite en cachette dans l’auberge et qui espionne les clients pour le Thalmor. Signalez seulement les traces, sans
          rien expliquer. Les joueurs pourront enquêter là-dessus au scénario suivant.
        </p>

        <BookHeading>Comment rencontrer le contact</BookHeading>
        <p>
          Le contact se méfie, et il a donné la consigne de dire à tous les inconnus qu’il est en voyage. C’est donc ce qu’on répond
          aux personnages s’ils vont frapper chez lui ou s’ils le demandent autour d’eux.
          Heureusement, <Pnj slug="tavern-runner-pip">Pip</Pnj>, le garçon de courses de l’auberge, a entendu leur
          conversation. Il a treize ans, un manteau d’adulte trop grand, et il va leur expliquer comment on s’y prend.
        </p>
        <p>
          « Faut pas demander comme ça ! Vous avez dit son nom devant tout le monde, là, au comptoir, moi je vous ai entendus depuis
          l’escalier. Bien sûr qu’il est pas en voyage. Mais il voit personne sans passer par madame Nahla, la libraire. Il faut
          lui écrire un mot et payer quelqu’un qui le porte. Moi je peux, hein. C’est deux septims. Trois si c’est pressé. C’est
          pressé ? »
        </p>
        <p>
          Le mot part chez <Pnj slug="bookseller-nahla-bint-sahir">Nahla bint-Sahir</Pnj>, une libraire qui sert
          d’intermédiaire aux gens qui ne veulent pas être vus ensemble. Le contact lui fait confiance pour trier ses visiteurs.
          Sa boutique est étroite et très chaude, et l’on y entre sans bruit parce qu’elle a bourré la clochette de feutre. Elle
          reçoit le groupe avec du thé, puis elle lui demande un service avant d’arranger le rendez-vous.
        </p>
        <p>
          « J’ai prêté un livre, un relevé de mines, à la petite <Pnj slug="apprentice-sera-linne">Sera Linne</Pnj>.
          Elle apprend le métier chez maître Marelle, le traducteur. J’aimerais bien le ravoir, dit Nahla. Des Hauts-Elfes sont
          venus me demander ce livre la semaine dernière. J’ai répondu que je ne l’avais jamais eu. S’ils le trouvent chez elle
          avec mon nom dedans, ils sauront que j’ai menti. Vous me le rapportez, et ce soir, vous voyez votre ami. »
        </p>
        <p>
          Le maître de Sera, le vieux Théodric Marelle, traduit la langue des Dwemers. Le Thalmor l’oblige à travailler pour lui, et
          la jeune fille a vu les Hauts-Elfes entrer dans la maison. Quand le groupe la trouve, elle se tient au coin de sa rue,
          son sac serré contre la poitrine, et elle n’ose ni rentrer ni s’en aller. Elle a une vingtaine d’années et elle parle si
          vite qu’il faut souvent la faire répéter. Un homme bien habillé la suit depuis ce matin. C’est un soldat du Thalmor en
          civil. Il fait semblant de regarder l’étalage d’un marchand de poisson, à trente pas de là.
        </p>
        <p>
          « C’est vous qui venez pour le livre ? Pardon, je… Oui, je l’ai, il est là. Vous le voyez, lui, derrière ? Ne
          vous retournez pas. Il était déjà là quand je suis sortie acheter du pain. Les Hauts-Elfes sont venus à la maison, ils ont été très gentils avec mon maître, ils lui ont dit qu’il allait travailler pour eux, et depuis il ne mange plus. »
        </p>
        <p>
          Le groupe peut l’escorter jusqu’au dispensaire de Maren, où elle sera à l’abri. C’est un test de groupe en Furtivité DD 12
          pour semer l’homme qui la suit. Une fois en sécurité, elle rend le livre et explique où son maître a été convoqué
          demain soir. C’est la réunion secrète du Thalmor, et connaître les lieux à l’avance donnera +2 au premier test de cette
          scène.
        </p>
        <p>
          Les personnages peuvent aussi prendre le livre et la laisser dans la rue. Ils ne courent aucun risque et Nahla tiendra
          parole. Mais le lendemain, Sera aura disparu. Le Thalmor l’a enlevée, et son maître, qui veut la revoir, fera
          tout ce qu’on lui demande.
        </p>
      </BookSection>

      <BookSection title="Quelqu’un qui sait lire">
        <p>
          Le contact les attend dans l’arrière-boutique de Nahla, ou dans une cave du voisinage si l’Attention a déjà atteint 3 et
          qu’il se méfie. Avant même de regarder les visiteurs, il regarde le cachet du dossier. Il l’a déjà vu en ville. À
          Haltevoie, il figurait sur l’ordre de réserver les rayons des archives, et à Sentinelle, sur le bail d’un entrepôt du
          port. Il comprend que les mêmes gens sont derrière tout cela, et il a peur.
        </p>
        <p>
          Celinne a la cinquantaine et la patience d’une institutrice. « Asseyez-vous, je vous en prie. Je vais être
          franche, j’ai failli ne pas venir. J’ai une place à perdre, et je l’aime beaucoup. » Elle met ses lunettes et
          tire la lampe à elle. « Mais s’il s’agit bien des mêmes gens, ils prennent mes livres depuis un mois et je
          voudrais comprendre pourquoi. Montrez-moi. »
        </p>
        <p>
          Salim, lui, embrasse tout le monde et ferme la porte d’un coup de talon. « Ammar, il va bien ? Non, attendez,
          buvez d’abord, vous me le direz après. » Il finit par s’asseoir et par déplier les feuilles sur son ventre, à
          bout de bras, parce qu’il y voit mal de près. « Ah. Ah non. Ces caisses-là, je les connais, c’est moi qui ai signé. » Il relit la ligne, puis il se lève pour vérifier que la porte est bien fermée. « On m’avait dit des chaudrons. Des chaudrons ! Si on apprend que j’ai fait passer ça pour le Thalmor, on me pend. J’ai trois filles, moi. »
        </p>
        <p>
          C’est ici que les joueurs comprennent enfin ce qu’ils transportent. Le contact leur explique les trois feuillets l’un après
          l’autre. La liste d’achats énumère des rotules, des conduits et des joints larges comme des roues de chariot. Il n’y
          voit qu’une explication : quelqu’un construit une machine énorme sur la côte d’Alinor. Il ne sait pas laquelle.
        </p>
        <p>
          Le deuxième feuillet place la ruine de l’Airain creux en montagne, à trois jours de marche. Les distances y sont
          comptées à partir d’une vieille borne de pierre qui porte le numéro sept. Celui qui trouvera cette borne trouvera la
          ruine, mais personne en ville ne sait où elle se dresse. Ce sera l’objet du scénario 5.
        </p>
        <p>
          Quant à l’ordre, il est signé de l’archimage Vaelion Sul, un personnage si haut placé que même les agents du Thalmor
          évitent de parler de lui. S’il manque un feuillet au groupe, le contact complétera l’explication après la réunion,
          grâce à ce que les personnages y auront entendu.
        </p>
        <p>
          Il leur apprend enfin qu’une réunion de ces gens aura lieu le lendemain soir, et il demande quelque chose en échange.
          Celinne voudrait recopier le dossier. Si on le vole au groupe, il en restera ainsi un double. Le risque est que le
          Thalmor fouille chez elle et trouve cette copie.
        </p>
        <p>
          Salim, lui, propose de garder l’original et de le cacher dans un chargement de sel. Si l’on fouille les personnages, on
          ne trouvera plus rien. En contrepartie, le dossier est entre ses mains et le groupe dépend de lui, ce qu’il reconnaît
          volontiers.
        </p>
        <p>
          On peut refuser. Le contact continuera à aider pour la suite, mais il aura l’impression qu’on ne lui fait pas
          confiance. Si le groupe est arrêté plus tard, il n’enverra personne à son secours.
        </p>
      </BookSection>

      <BookSection title="La réunion">
        <p>
          La réunion secrète du Thalmor a lieu le lendemain, une heure après le coucher du soleil. Les personnages n’y sont évidemment pas invités et doivent
          trouver un endroit d’où écouter. Deux soldats du Thalmor en manteau civil gardent la rue.
        </p>
        <p>
          À Haltevoie, on se retrouve chez le traducteur Marelle, au troisième étage d’une maison de la rue des Relieurs. Le
          groupe peut monter par l’escalier de service, à l’arrière, dont la sixième marche craque. Il peut s’installer sur le
          balcon de la maison d’en face. Il peut aussi passer par le grenier, juste au-dessus de la pièce, où le conduit de la
          cheminée laisse monter les voix.
        </p>
        <p>
          À Sentinelle, on se retrouve dans le bureau de l’entrepôt des Trois Jarres, sur le quai. On peut se mêler aux porteurs
          de nuit qui déchargent dans la grande salle, juste à côté du bureau. On peut se glisser dans la trappe du monte-charge,
          sous le plancher. On peut enfin grimper sur le toit jusqu’à la tour à vent, une cheminée qui fait descendre l’air frais
          dans le bureau et par laquelle on entend les conversations.
        </p>
        <ALire>
          <p>
            Ils sont quatre autour d’une table trop petite. Celui qui préside est un Haut-Elfe aux cheveux presque
            blancs, en robe sombre, et il est en train de ranger les papiers des autres en une pile bien droite. Un
            deuxième elfe, plus jeune, est resté debout près de la porte avec son manteau sur le dos.
          </p>
          <p>
            En face d’eux, un vieil homme transpire dans son col. Il a devant lui un livre ouvert et un verre d’eau
            auquel il n’a pas touché. Le dernier est un Impérial solide, la barbe courte, avec un foulard autour du cou
            et une chevalière au doigt. Il s’est assis de travers sur sa chaise, et il a l’air de trouver la soirée
            longue.
          </p>
        </ALire>
        <p>
          L’homme qui préside s’appelle <Pnj slug="inquisitor-syllandil">Syllandil</Pnj>. C’est un inquisiteur du Thalmor, chargé
          de trouver les pièces et les savants dont le chantier d’Alinor a besoin. Près de la porte se
          tient <Pnj slug="agent-vaelor">Vaelor</Pnj>, l’agent qui recherche le dossier des personnages. Le vieil homme est
          Théodric Marelle, le maître de Sera, qu’on force à traduire. L’Impérial est un capitaine de
          mercenaires, <Pnj slug="mercenary-captain-cassian-vel">Cassian Vel</Pnj>. Le Thalmor l’engage pour mener l’expédition
          dans la ruine, et les personnages le retrouveront face à eux au scénario 7. Où que le groupe se soit installé, il
          entend le début de la conversation.
        </p>
        <p>
          « Vous n’avez pas bu, maître Marelle, remarque Syllandil. L’eau n’est pas bonne ? »
        </p>
        <p>
          « Si, si. Elle est très bonne. Est-ce que… » Le vieil homme tourne une page, puis revient à la précédente.
          « Ma petite Sera, mon apprentie, elle n’est pas rentrée hier soir. Je me demandais si vos gens l’avaient vue. »
        </p>
        <p>
          « Nous allons nous renseigner. Prenez votre temps pour ce passage, je vous en prie, il est difficile.
          J’ai écrit à l’archimage que cela demanderait encore quelques jours. »
        </p>
        <p>
          « Moi, j’aimerais bien qu’on se presse un peu, dit l’Impérial. J’ai des hommes à nourrir. On va chercher quoi, au juste, dans cette ruine ? »
        </p>
        <p>
          « Des objets dwemers, capitaine. Vous aurez la liste avant de partir. L’Airain creux n’a jamais été pillé, et le chantier d’Alinor attend. Trois guides du col partent demain repérer l’entrée. Vous n’aurez qu’à suivre. »
        </p>
        <p>
          « Et si on ne trouve rien ? »
        </p>
        <p>
          « On vous paiera tout de même », répond Vaelor depuis la porte.
        </p>
        <p>
          Cela, les personnages l’apprennent sans aucun test : le Thalmor prépare une expédition vers la ruine de leur feuillet, et
          elle a un rapport avec le chantier d’Alinor. Pour en savoir davantage, ils doivent s’approcher ou s’attarder. Il y a
          trois renseignements à obtenir, avec un test pour chacun, décrit dans « En jeu ». Chaque personnage ne peut en tenter
          qu’un seul. Après chaque essai, le groupe peut décider de s’en aller.
        </p>
        <p>
          Le premier renseignement est la date. Syllandil annonce que l’expédition partira dans huit jours. Le deuxième est le
          chemin. Marelle traduit à ce moment-là un passage expliquant que la grande porte de la ruine est condamnée et qu’il
          faut entrer par un puits, le « puits d’admission ».
        </p>
        <p>
          Le troisième est une liste de paiements, posée sur la table à côté de la lampe. Elle prouve que quelqu’un, à l’auberge
          de la Lanterne sourde, est payé pour décrire les voyageurs. Il y a deux façons de la lire. On peut crocheter la porte
          de la pièce voisine et se pencher par l’entrebâillement (Crochetage DD 13), ou bien détourner les regards avec un sort
          d’Illusion, le temps de s’avancer jusqu’à la table (Illusion DD 15).
        </p>

        <BookHeading>Rentrer sans se faire voir</BookHeading>
        <p>
          Quand ils s’en vont, regardez l’Attention. Si elle est à 2 ou moins, personne n’a rien remarqué, et ils
          peuvent même suivre l’un des participants. Le plus intéressant est Marelle, qui s’en
          va seul, à petits pas. Il aura très peur en les voyant, puis il les suppliera de protéger son apprentie Sera, ou
          de la chercher si elle a disparu, et leur promettra une traduction en échange.
        </p>
        <p>
          Entre 3 et 5, Vaelor a entendu quelque chose. Une chaise racle le plancher et il dit « Là ». Les personnages doivent
          s’enfuir, avec un test de groupe en Athlétisme ou en Furtivité, DD 12. En cas d’échec, laissez les joueurs choisir ce
          qu’ils perdent. Soit ils abandonnent un sac dans la fuite, soit Vaelor voit le visage de l’un d’eux en pleine lumière,
          et dans ce cas l’Attention monte de 1.
        </p>
        <p>
          Vaelor s’arrête au premier carrefour. « Laissez-les partir, dit-il aux soldats. Je préfère savoir où ils dorment et qui
          ils vont voir. Vous, vous restez ici cette nuit, et vous notez qui sort. »
        </p>
        <p>
          À 6, des soldats les attendent déjà en bas, devant la porte, et vous passez à la scène suivante.
        </p>
      </BookSection>

      <BookSection title="Un entretien">
        <p>
          Cette scène ne se joue que si le groupe est pris, ici ou à un autre moment du scénario. Quelle que soit la réponse des joueurs, ils en ressortiront vivants. À Haltevoie, on les conduit dans une salle d’audience avec un greffier et une
          convocation à leur nom. À Sentinelle, ils se retrouvent dans la cale d’un bateau qui lève l’ancre à la marée.
          Dans les deux cas, on les tient solidement, mais personne ne les frappe. C’est l’inquisiteur Syllandil qui les interroge, et il leur propose une chaise.
        </p>
        <p>
          « Je suis désolé de vous recevoir ici, dit Syllandil. Vous devez être fatigués. Je tiens à vous dire que je
          n’accuse personne. Un dossier nous a été volé, il y a quelques mois, et je pense que vous l’avez eu entre les mains. » Il attend un peu. « Je
          voudrais seulement savoir une chose. À part vous, qui d’autre l’a lu ? »
        </p>
        <p>
          Il n’a pas d’autre question, et il la reposera aussi souvent qu’il le faudra. Tous ceux qui ont lu le dossier sont
          en danger, à commencer par le contact. Les joueurs ont quatre façons de répondre.
        </p>
        <p>
          Ils peuvent mentir, avec un test de Discours DD 15. S’ils réussissent, Syllandil les croit, les relâche et s’en va
          suivre une fausse piste. S’ils échouent, il les relâche également, en les remerciant, mais il a compris. Vaelor les
          suivra pour voir où ils vont.
        </p>
        <p>
          Ils peuvent donner à Syllandil un feuillet du dossier. Il tient parole et les laisse partir. Seulement, le groupe perd ce feuillet, et Syllandil a maintenant la preuve qu’ils ont eu tout le dossier en main. Il sait donc qu’ils ont entendu parler du chantier d’Alinor et de l’Airain creux.
        </p>
        <p>
          Ils peuvent dénoncer quelqu’un. Des soldats iront chercher cette personne la nuit même. S’il s’agit du contact, il sera
          pris, sauf si le groupe arrive chez lui avant eux pour le prévenir.
        </p>
        <p>
          Ils peuvent enfin se taire. Si le contact leur fait confiance, parce qu’ils lui ont laissé la copie ou l’original du
          dossier, il a envoyé quelqu’un payer à boire à l’un des gardes, et ils trouveront une porte ouverte un peu avant l’aube.
          Sinon, il faudra sortir de force, avec deux soldats dans le couloir.
        </p>
      </BookSection>

      <EnJeu
        tests={[
          {
            situation: 'Passer la porte sans marquer Oren',
            competence: 'Discours',
            dd: 11,
            reussite: 'Il se doute bien qu’on lui ment, mais tout le monde a dit la même chose. Il écrit les faux noms et appelle le suivant.',
            echec: 'Il laisse entrer le groupe mais note « à revoir » dans la marge du registre. Le Thalmor lira cette note, et l’Attention monte de 1.'
          },
          {
            situation: 'Gagner la confiance du contact',
            competence: 'Discours ou Savoir (politique, commerce)',
            dd: 13,
            reussite: 'Il explique tout ce qu’il a compris et donne l’heure de la réunion.',
            echec: 'Il donne l’heure, mais il veut d’abord un gage, une arme de valeur ou l’un des feuillets.'
          },
          {
            situation: 'Approcher la réunion pour entendre la date',
            competence: 'Furtivité',
            dd: 12,
            reussite: 'Le personnage est assez près pour entendre Syllandil parler des huit jours.',
            echec: 'De 1 à 4 points, il entend la date, mais Vaelor tourne la tête vers lui. Au-delà, il doit reculer avant de l’avoir entendue.'
          },
          {
            situation: 'Suivre la voix du traducteur pour connaître l’entrée',
            competence: 'Perception',
            dd: 12,
            reussite: 'Marelle répète les mots « puits d’admission » en les écrivant, et on les entend très bien.',
            echec: 'De 1 à 4 points, on les entend, mais il a fallu se découvrir. Au-delà, on ne retient que le mot « puits ».'
          },
          {
            situation: 'Lire la liste de paiements sur la table',
            competence: 'Crochetage par la pièce voisine, ou Illusion',
            dd: '13 (15 avec Illusion)',
            reussite: 'On y lit le nom de l’auberge, une somme et trois dates.',
            echec: 'De 1 à 4 points, on a le temps de lire la ligne, puis une bougie s’éteint, les têtes se lèvent et il faut filer. Au-delà, le loquet claque et il faut partir sans rien avoir lu.'
          }
        ]}
      />

      <Adversaires
        liste={[
          { nom: 'Garde de la ville', nombre: '2 à 4', sante: 8, garde: 11, attaque: 11, degats: '1d6', note: 'Fuit à la moitié de sa Santé. À Haltevoie, en blesser un coûte 2 points d’Attention.' },
          { nom: 'Soldat du Thalmor en civil', nombre: '2', sante: 12, garde: 12, attaque: 13, degats: '1d8', note: 'S’en prend d’abord à celui qui porte le dossier.' },
          { nom: 'Agent Vaelor', sante: 22, garde: 14, attaque: 14, degats: '1d8', note: 'Deux attaques. Il se retire dès qu’il est touché, car il préfère revenir un jour où il aura l’avantage.' }
        ]}
      />

      <BookSection title="Ce qu’on sait en rentrant">
        <p>
          Le groupe retrouve le contact tard dans la nuit et met ses découvertes en commun avec lui. Un joueur peut se charger du résumé. Le Thalmor cherche dans une vieille ruine de quoi terminer un chantier, et son expédition
          part dans huit jours. Si les personnages n’ont pas entendu la date, le contact finit par l’obtenir de son
          côté.
        </p>
        <p>
          Il leur manque l’emplacement de la borne sept, la vieille pierre à partir de laquelle on mesure le chemin de la ruine. Le
          contact ne le connaît pas. Mais des gens des environs lui ont écrit pour demander de l’aide, parce que la garde refuse
          de s’occuper de leurs ennuis, et il pense que l’un d’eux doit savoir. Ce sera le début du scénario 5.
        </p> <p> Celinne a mis leurs lettres de côté. « Il y en a trois, et je ne vous les lirai pas ce soir, vous dormez debout. »</p> <p> Salim, lui, voudrait tout expliquer sur-le-champ, s’embrouille entre les trois lettres, et finit par envoyer tout le monde se coucher.
        </p>
        <p>
          Avant de finir la séance, notez la valeur de l’Attention, les feuillets que le groupe possède encore, ce que
          le contact garde chez lui, la copie de Celinne ou l’original confié à Salim, et ce qu’est devenue Sera. Chaque personnage gagne +1 dans une
          compétence qu’il a utilisée quand quelque chose était en jeu.
        </p>
      </BookSection>
    </ScenarioPage>
  )
}
