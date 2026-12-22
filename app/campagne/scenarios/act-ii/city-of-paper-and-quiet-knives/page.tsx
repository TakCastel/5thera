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
      <BookSection title="Pourquoi venir en ville">
        <p>
          Jusqu’ici, les personnages ont surtout couru. Ils savent que des gens sont morts pour les papiers qu’ils
          transportent, mais ils ne savent pas encore les lire. Il leur faut quelqu’un du métier, et le seul nom qu’on
          leur ait donné se trouve dans une grande ville, Haltevoie ou Sentinelle selon ce que les joueurs ont choisi à
          la fin de l’acte I.
        </p>
        <p>
          Le Thalmor y est arrivé avant eux. Il y réserve des archives, il y achète des ferrailles dwemers à des prix
          absurdes, et il note soigneusement le nom de ceux qui posent des questions. Les personnages vont donc mener
          leur enquête à côté de gens qui mènent la même, avec plus d’argent et plus de temps. Ils doivent comprendre ce
          que le Thalmor prépare avant que leur propre signalement ne lui parvienne.
        </p>
        <p>
          Le nom du contact vient d’<Pnj slug="ammar-al-rihad">Ammar al-Rihad</Pnj>, qui a longtemps travaillé avec lui
          par courrier. Si Ammar est mort ou prisonnier,
          c’est <Pnj slug="srifa">S’rifa</Pnj> ou <Pnj slug="riven-sloane">Riven Sloane</Pnj> qui a reconnu le cachet,
          les trois plumes autour d’un œil, et qui a su vers qui envoyer le groupe. La taille d’os d’Ammar servira ici :
          l’autre moitié est chez le contact, et la lui montrer donne +2 au premier test de Discours face à lui.
        </p>
        <p>
          Vérifiez aussi ce qu’il reste du dossier. Au complet, il compte trois feuillets : les achats de pièces dwemers
          pour un chantier de la côte d’Alinor, la position d’une ruine nommée l’Airain creux, et l’ordre signé de
          l’archimage Vaelion Sul. Un groupe qui l’a perdu possède au moins le deuxième, celui que S’rifa a volé.
        </p>
        <RuleBox title="L’Attention" label="Règle">
          <p>
            Cette jauge mesure ce que le Thalmor sait du groupe. Elle part de 0, ou de 1 si un éclaireur a rapporté le
            signalement des personnages au scénario 3. Ajoutez 1 s’ils se présentent en ville avec de l’équipement de la
            Légion bien visible. Ensuite, chaque test raté en ville l’augmente de 1, même quand le personnage réussit
            avec un prix. Elle continuera de compter au scénario suivant.
          </p>
          <p>
            À 3, le Thalmor possède une description du groupe. Le contact change alors de lieu de rendez-vous, et la
            chambre qu’on avait promise aux personnages n’est plus libre. À 6, il décide de les arrêter : jouez la scène
            intitulée « Un entretien », plus bas, puis redescendez la jauge à 3.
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
            Hauteroche appartient à l’Empire, et le Traité de l’Or Blanc y autorise les justiciers à enquêter sur le
            culte de Talos. Ils se promènent donc en plein jour avec un mandat, et la garde les aide parce qu’elle y est
            obligée. Celui qui crie « Thalmor ! » dans la rue finira lui-même au poste.
          </p>
          <p>
            Le contact est <Pnj slug="archivist-celinne-fairmont">Celinne Fairmont</Pnj>, archiviste de la ville. En
            comparant la liste d’achats à ses registres, elle s’apercevra que toutes les ventes ont été annulées le même
            jour, et par la même main. Si vous voulez faire sentir la présence du Thalmor avant de le montrer, placez
            sur le chemin du groupe le scribe <Pnj slug="scribe-pellan-wyr">Pellan Wyr</Pnj>, qui se plaint à qui veut
            l’entendre qu’on a « réservé » neuf rayons de ses archives en une seule nuit.
          </p>
          <p>
            Dans cette ville, on obéit à ce qui porte un titre ou un tampon. Un faux papier crédible donne +2 en
            Discours. En revanche, tout laisse une trace, et un faux découvert coûte 2 points d’Attention au lieu d’un.
          </p>
        </RuleBox>
        <RuleBox title="Sentinelle, où le Thalmor se cache aussi" label="Au choix">
          <p>
            Après la Grande Guerre, Lenclume a continué à se battre sans l’Empire, et elle a chassé le Domaine toute
            seule. Aucun justicier n’a le droit de mettre les pieds ici. Les agents se font donc passer pour des savants
            ou pour des acheteurs d’antiquités, et ils paient bien, ce qui leur évite beaucoup de questions.
          </p>
          <p>
            Le contact est <Pnj slug="factor-salim-jarin">Salim Jarin</Pnj>, courtier en caravanes. Sur la liste
            d’achats, il reconnaîtra des numéros de caisses qui sont passées par son propre quai, déclarées comme des
            chaudrons. Pour annoncer le Thalmor, faites parler les marchands du port : des « inspecteurs étrangers »
            achètent la ferraille dwemer au poids de l’argent, puis reviennent voir ceux qui ont refusé de vendre.
          </p>
          <p>
            Ici, on avance avec de l’argent et des services rendus. Un pot-de-vin donne +2 en Discours, mais à chaque
            seuil d’Attention atteint, la personne payée revendra ce qu’elle sait. Dénoncer un agent en public rassemble
            très vite une foule furieuse. L’homme devra fuir, et ses collègues sortiront les couteaux la nuit suivante,
            ce qui coûte 2 points d’Attention.
          </p>
        </RuleBox>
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
          Commencez la séance là-dessus. Les joueurs ont le temps que met la file à avancer pour s’inventer des noms et une raison de venir.
        </p>
        <p>
          <Pnj slug="gate-clerk-oren-hale">Oren Hale</Pnj>, le commis, tient cette table depuis onze ans et il s’ennuie.
          Il veut une ligne propre, avec un nom, un métier et une raison de venir, et il accepte à peu près n’importe
          quoi du moment que tout le monde raconte la même chose.
        </p>
        <p>
          « Nom, métier, motif de la visite. » Il trempe sa plume. « Vous êtes ensemble, tous ? » On lui répond que oui.
          « Alors un seul qui parle, s’il vous plaît, sinon on y est encore ce soir. Vous venez vendre quoi ? Ah, vous
          ne vendez pas. Vous rendez visite à quelqu’un, donc. À qui ? »
        </p>
        <p>
          Si le groupe ment avec un peu de soin, le test est décrit dans « En jeu ». Oren écrit aussi ce qu’on lui dicte, contre de l’argent, et cela lui arrive toutes les semaines. Il recopiera cependant la vraie page le soir
          même, avec une description des voyageurs, pour la vendre au premier qui en offrira un bon prix. Les
          personnages peuvent très bien être ce premier-là, s’ils l’apprennent à temps.
        </p>
      </BookSection>

      <BookSection title="Trouver ses marques">
        <p>
          Les personnages voudront sans doute de l’argent, un lit et quelqu’un pour regarder leurs blessures.
          Les gens qu’ils croisent maintenant reviendront dans le scénario suivant.
        </p>
        <p>
          Derrière le marché, <Pnj slug="fence-lysa-venn">Lysa Venn</Pnj> rachète tout ce qu’on lui apporte, tout de
          suite et à moitié prix. C’est une petite femme bavarde qui appelle les gens « mon cœur » et qui retient très
          bien les visages. Un rideau, au fond de sa boutique, cache une deuxième sortie dont elle fait payer l’usage.
          Quand l’Attention arrivera à 3, c’est elle qui aura vendu la description du groupe. Un marchand honnête
          paierait le juste prix, mais il demanderait une signature sur un reçu, et ce reçu coûte 1 point d’Attention.
        </p>
        <p>
          Au dispensaire de Mara, <Pnj slug="healer-maren-dusk">Maren Dusk</Pnj> soigne une Blessure par nuit, sans
          test. On peut y dormir sans donner de nom, à condition de porter des seaux et de changer des draps comme tout
          le monde. Le deuxième soir, elle prend un personnage à part. « Il y a un monsieur qui vient me voir en ce
          moment. Très poli. Il me demande qui j’ai soigné, d’où ils venaient, s’ils avaient des brûlures. » Elle essore
          son linge. « Je lui ai donné des noms de gens qui sont morts l’hiver dernier. Mais il reviendra, et je mens
          très mal, vous savez. »
        </p>
        <p>
          Reste la Lanterne sourde, l’auberge de Bren Kastor, où la plupart des voyageurs finissent par poser leur sac.
          La porte de derrière y est fermée à clé chaque soir, et l’on voit pourtant des traces de pas mouillées en
          partir le matin. Signalez-le en passant, cela servira au scénario suivant.
        </p>

        <BookHeading>Un message pour quelqu’un qui n’existe pas</BookHeading>
        <p>
          Si les personnages vont frapper directement chez le contact, on leur répondra qu’il est en voyage.
          C’est <Pnj slug="tavern-runner-pip">Pip</Pnj>, le garçon de courses de l’auberge, qui leur expliquera comment
          on s’y prend. Il a treize ans, un manteau d’adulte, et il a entendu toute leur conversation.
        </p>
        <p>
          « Faut pas demander comme ça ! Vous avez dit le nom devant tout le monde, là, au comptoir, moi je vous ai
          entendus depuis l’escalier. Il faut payer quelqu’un qui porte un mot. Moi je peux, hein. C’est deux septims.
          Trois si c’est pressé. C’est pressé ? »
        </p>
        <p>
          Le mot part chez <Pnj slug="bookseller-nahla-bint-sahir">Nahla bint-Sahir</Pnj>, une libraire qui décide de
          qui peut voir qui. Sa boutique est étroite et très chaude, et l’on y entre sans bruit parce qu’elle a bourré
          la clochette de feutre. Elle reçoit le groupe avec du thé, puis elle annonce son prix.
        </p>
        <p>
          « J’ai prêté un livre, un relevé de mines, à la petite <Pnj slug="apprentice-sera-linne">Sera Linne</Pnj>.
          Elle apprend le métier chez maître Marelle, le traducteur. J’aimerais bien le ravoir, dit Nahla. Seulement,
          des clients sont venus me le demander la semaine dernière, et je n’ai pas envie qu’on le trouve chez elle avec
          mon nom dedans. Vous me le rapportez, et ce soir, vous voyez votre ami. »
        </p>
        <p>
          Sera se tient au coin de sa rue, son sac serré contre la poitrine, et elle n’ose ni rentrer chez elle ni s’en
          aller. Elle a une vingtaine d’années et elle parle si vite qu’il faut souvent la faire répéter. Un homme bien
          habillé la suit depuis ce matin. Il regarde en ce moment l’étalage d’un marchand de poisson, à trente pas de
          là.
        </p>
        <p>
          « C’est vous qui venez pour le livre ? Pardon, je… Oui, je l’ai, il est là. Vous le voyez, lui, derrière ? Ne
          vous retournez pas. Il était déjà là quand je suis sortie acheter du pain. Ils sont venus à la maison, ils ont
          été très gentils avec mon maître, et depuis il ne mange plus. »
        </p>
        <p>
          Le groupe peut l’escorter jusqu’au dispensaire, avec un test de groupe en Furtivité DD 12. Une fois à l’abri,
          elle rend le relevé et explique où son maître a été convoqué demain soir, ce qui donnera +2 au premier test de
          la réunion. Les personnages peuvent aussi prendre le livre et la laisser là. Cela ne comporte aucun risque et
          Nahla tiendra parole. Le lendemain, on ne trouvera plus Sera nulle part, et Marelle fera tout ce qu’on exigera
          de lui.
        </p>
      </BookSection>

      <BookSection title="Quelqu’un qui sait lire">
        <p>
          Le contact les attend dans une pièce prêtée par Nahla, ou ailleurs si l’Attention a déjà atteint 3. Il regarde
          le cachet avant de regarder les visages. Il l’a déjà vu, à Haltevoie sur l’ordre de réserver les rayons, à
          Sentinelle sur le bail d’un entrepôt, et il espérait ne pas le revoir.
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
          bout de bras, parce qu’il y voit mal de près. « Ah. Ah non. Ces caisses-là, je les connais, c’est moi qui ai signé. » Il relit la ligne, puis il se lève pour vérifier que la porte est bien fermée. « On m’avait dit des chaudrons. Des chaudrons ! J’ai trois filles, moi. »
        </p>
        <p>
          C’est ici que les joueurs comprennent enfin ce qu’ils transportent. La liste d’achats énumère des rotules, des conduits et des joints
          larges comme des roues de chariot. Le contact n’y voit qu’une explication : quelqu’un construit une machine
          énorme. Le deuxième feuillet place l’Airain creux en montagne, à trois jours de marche, mais les distances y
          sont comptées à partir d’une vieille borne dont on ne donne que le numéro, le sept. Personne en ville ne sait
          où elle se dresse. Quant à la signature, c’est celle d’un archimage dont les agents du Thalmor eux-mêmes
          évitent de parler. S’il manque un feuillet au groupe, le contact complétera l’explication après la réunion.
        </p>
        <p>
          Il demande ensuite quelque chose en échange. Celinne voudrait recopier le dossier. Il survivrait ainsi à un
          vol, mais la copie peut être découverte si l’on fouille chez elle. Salim propose de cacher l’original dans un
          chargement de sel. Une fouille des personnages ne donnera plus rien, et lui aura un gage entre les mains, il
          ne s’en cache pas. On peut refuser l’un comme l’autre. Le contact n’insistera pas, il aidera quand même pour
          la suite, mais il n’enverra personne au secours du groupe si les choses tournent mal.
        </p>
      </BookSection>

      <BookSection title="La réunion">
        <p>
          Elle a lieu le lendemain, une heure après le coucher du soleil. À Haltevoie, on se retrouve chez Marelle, au
          troisième étage d’une maison de la rue des Relieurs. Le groupe peut s’en approcher par l’escalier de service,
          dont la sixième marche craque, par le balcon d’en face, ou par le grenier, où le conduit de la cheminée laisse
          passer les voix. À Sentinelle, c’est dans le bureau du quai, au fond de l’entrepôt des Trois Jarres. On peut
          se mêler aux porteurs de nuit, se glisser dans la trappe du monte-charge, ou grimper jusqu’à la tour à vent,
          qui fait descendre l’air du toit et remonter les conversations. Deux soldats en manteau civil gardent la rue.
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
          L’homme qui préside s’appelle <Pnj slug="inquisitor-syllandil">Syllandil</Pnj>. Il fournit au chantier
          d’Alinor ses pièces et ses savants. Près de la porte se tient <Pnj slug="agent-vaelor">Vaelor</Pnj>, dont le
          métier est de retrouver ce que le Thalmor a perdu. Le vieil homme est le traducteur Théodric Marelle.
          L’Impérial, que les personnages reverront au scénario 7, est un capitaine de
          mercenaires, <Pnj slug="mercenary-captain-cassian-vel">Cassian Vel</Pnj>. Où que le groupe se soit installé,
          il entend le début de la conversation.
        </p>
        <p>
          « Vous n’avez pas bu, maître Marelle, remarque Syllandil. L’eau n’est pas bonne ? »
        </p>
        <p>
          « Si, si. Elle est très bonne. Est-ce que… » Le vieil homme tourne une page, puis revient à la précédente.
          « Ma petite Sera n’est pas rentrée, hier soir. Je me demandais si vos gens l’avaient vue. »
        </p>
        <p>
          « Nous allons nous renseigner. Prenez votre temps pour ce passage, je vous en prie, il est difficile.
          J’ai écrit à l’archimage que cela demanderait encore quelques jours. »
        </p>
        <p>
          « Moi, j’aimerais bien qu’on se presse un peu, dit l’Impérial. J’ai des hommes à nourrir. On va chercher quoi,
          au juste, là-haut ? »
        </p>
        <p>
          « Des pièces, capitaine. Le chantier d’Alinor attend ses pièces. L’expédition les trouvera. »
        </p>
        <p>
          « Et si elle ne les trouve pas ? »
        </p>
        <p>
          « On vous paiera tout de même », répond Vaelor depuis la porte.
        </p>
        <p>
          Cela, les personnages l’apprennent sans aucun test. Pour en savoir davantage, ils doivent s’approcher ou
          s’attarder, et chacun d’eux ne peut tenter qu’un seul des trois tests décrits dans « En jeu ». Le premier
          donne la date : Syllandil envoie l’expédition vers l’Airain creux dans huit jours. Le deuxième donne le
          chemin, car Marelle traduit à ce moment-là un passage expliquant que la grande porte de la ruine est condamnée
          et qu’il faut entrer par le « puits d’admission ». Le troisième porte sur une liste de paiements, posée à côté de la lampe, qui prouve que quelqu’un, à la Lanterne sourde, vend la description des voyageurs. Il y a deux façons de la lire, au choix du joueur. La première est de crocheter la porte de la pièce voisine et de se pencher par l’entrebâillement (Crochetage DD 13). La seconde, plus difficile, est de détourner les regards avec un sort d’Illusion, le temps de s’avancer jusqu’à la table (Illusion DD 15). Après chaque essai, le groupe peut encore décider de s’en aller.
        </p>

        <BookHeading>Rentrer sans se faire voir</BookHeading>
        <p>
          Quand ils s’en vont, regardez l’Attention. Si elle est à 2 ou moins, personne n’a rien remarqué, et ils
          peuvent même suivre l’un des participants. Marelle rentre seul, à petits pas. Il aura très peur en les voyant,
          puis il les suppliera de mettre Sera à l’abri et leur promettra une traduction en échange.
        </p>
        <p>
          Entre 3 et 5, une chaise racle le plancher et l’on entend Vaelor dire « Là ». La fuite est courte et se joue
          sur un test de groupe, en Athlétisme ou en Furtivité, DD 12. En cas d’échec, choisissez avec les joueurs ce
          que le groupe laisse derrière lui. Ce peut être un sac, ou bien le visage de l’un d’eux, que Vaelor aura vu en
          pleine lumière, et dans ce cas l’Attention monte de 1. Vaelor s’arrête au premier carrefour. « Laissez, dit-il aux soldats. Je préfère savoir où ils dorment. Vous, vous restez ici cette nuit, et vous notez qui sort. »
        </p>
        <p>
          À 6, des soldats les attendent déjà au pied de la maison, et vous passez à la scène suivante.
        </p>
      </BookSection>

      <BookSection title="Un entretien">
        <p>
          Cette scène ne se joue que si le groupe est pris, ici ou à un autre moment du scénario. Quelle que soit la réponse des joueurs, ils en ressortiront vivants. À Haltevoie, on les conduit dans une salle d’audience avec un greffier et une
          convocation à leur nom. À Sentinelle, ils se retrouvent dans la cale d’un bateau qui lève l’ancre à la marée.
          Dans les deux cas, on leur a tenu fermement les poignets et on leur a proposé une chaise.
        </p>
        <p>
          « Je suis désolé de vous recevoir ici, dit Syllandil. Vous devez être fatigués. Je tiens à vous dire que je
          n’accuse personne. Nous avons une erreur dans nos comptes, il manque quelques feuillets, et je pense que vous
          pouvez m’aider à la corriger. » Il attend un peu. « Qui d’autre les a lus ? »
        </p>
        <p>
          Il n’a pas d’autre question, et il la reposera aussi souvent qu’il le faudra. Un personnage peut lui mentir,
          avec un test de Discours DD 15. S’il réussit, Syllandil les relâche et s’en va suivre une fausse piste. S’il
          échoue, Syllandil les relâche également, en les remerciant, et Vaelor leur emboîte le pas. Ils peuvent lui
          céder un feuillet. Il respectera alors sa parole et les laissera partir, mais il saura en déduire ce que
          contenaient les deux autres.
        </p>
        <p>
          Ils peuvent aussi donner un nom. La personne recevra une visite dans la nuit. S’il s’agit du contact, il ne
          s’en sortira que si le groupe arrive à le prévenir à temps. Enfin, ils peuvent se taire. Si le contact leur
          fait confiance, il a envoyé quelqu’un payer à boire à l’un des gardes, et ils trouveront une porte ouverte un
          peu avant l’aube. Sinon, il faudra sortir de force, avec deux soldats dans le couloir.
        </p>
      </BookSection>

      <EnJeu
        tests={[
          {
            situation: 'Passer la porte sans marquer Oren',
            competence: 'Discours',
            dd: 11,
            reussite: 'Il se doute bien qu’on lui ment, mais la ligne est propre. Il l’écrit et appelle le suivant.',
            echec: 'Il laisse entrer le groupe et note « à revoir » dans la marge du registre.'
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
            echec: 'De 1 à 4 points, on a le temps de lire la ligne, puis une bougie s’éteint et les têtes se lèvent. Au-delà, le loquet claque et il faut partir sans rien avoir lu.'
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
          Il leur manque l’emplacement de la borne sept. Le contact ne l’a pas, mais il connaît des gens qui doivent l’avoir et qui ont des ennuis dont la garde ne veut pas s’occuper. </p> <p> Celinne a déjà mis leurs lettres de côté. « Il y en a trois, et je ne vous les lirai pas ce soir, vous dormez debout. »</p> <p> Salim, lui, voudrait tout expliquer sur-le-champ, commence par la mauvaise affaire, et finit par envoyer tout le monde se coucher.
        </p>
        <p>
          Avant de finir la séance, notez la valeur de l’Attention, les feuillets que le groupe possède encore, ce que
          le contact garde chez lui, copie ou gage, et ce qu’est devenue Sera. Chaque personnage gagne +1 dans une
          compétence qu’il a utilisée quand quelque chose était en jeu.
        </p>
      </BookSection>
    </ScenarioPage>
  )
}
