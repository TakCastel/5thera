import Link from 'next/link'
import { BookHeading } from '@/components/BookHeading'
import { BookPage } from '@/components/BookPage'
import { BookSection } from '@/components/BookSection'
import { RuleBox } from '@/components/RuleBox'

export const metadata = { title: 'Peuples et cultures' }

interface Peuple {
  nom: string
  texte: readonly string[]
  /** Conseil au joueur qui choisit ce peuple. */
  table: string
}

const HUMAINS: readonly Peuple[] = [
  {
    nom: 'Les Impériaux',
    texte: [
      'Leurs ancêtres étaient des esclaves. Ils se sont révoltés, ils ont pris le palais de leurs maîtres elfes, et de cette victoire est né l’Empire, qui a longtemps gouverné tout le continent. Les Impériaux habitent Cyrodiil, la province du centre. Ils ont bâti les routes et écrit la plupart des lois de Tamriel. Ils croient qu’on peut faire vivre ensemble des peuples qui se haïssent, à condition d’avoir de bons juges et une armée solide.',
      'Depuis leur dernière guerre contre les Hauts-Elfes, ils y croient moins. À l’ouest du pays, dans les fermes et les villes fortifiées, on envoie encore ses enfants à la Légion, l’armée impériale, mais on ne fait plus de fête pour leur départ. À l’est, au bord du grand fleuve, des marchands en étoffes brillantes calculent déjà avec qui il faudra commercer si l’Empire tombe. Et le soir, un peu partout, on ferme les volets pour prier Talos.'
    ],
    table:
      'Si vous jouez un Impérial, il sait lire une loi, trouver la bonne porte dans un palais et parler à quelqu’un d’important sans rougir. On lui demandera sûrement un jour s’il croit encore à l’Empire. Préparez sa réponse.'
  },
  {
    nom: 'Les Bretons',
    texte: [
      'Il y a très longtemps, des seigneurs elfes ont gouverné Hauteroche, au nord-ouest, et ils ont eu des enfants avec leurs sujets humains. Les Bretons descendent de ces familles. Ils ont gardé des elfes un don pour la magie, et de leurs seigneurs le goût des titres. Leur pays compte des dizaines de châteaux, d’ordres de chevalerie et de mariages arrangés, et un noble ruiné préfère dormir sous un toit percé que vendre son blason.',
      'On y élève les enfants avec des histoires de chevaliers, d’esprits des bois et de sorcières. Les sorcières existent. Elles vivent à l’est, dans les gorges de la Crevasse, chez les Crevassais, des cousins des Bretons qui n’obéissent à aucun roi. Une partie d’entre eux, les Parjures, a pris les armes pour chasser les étrangers de ses montagnes, et on parle d’eux à voix basse dans les fermes de la frontière.'
    ],
    table:
      'Si vous jouez un Breton, décidez si sa famille a un titre, et ce qu’elle a dû faire pour le garder. Il a grandi dans un monde d’intrigues et d’excellentes manières, et il repère vite un menteur.'
  },
  {
    nom: 'Les Nordiques',
    texte: [
      'Les Nordiques habitent Bordeciel, tout au nord, et ils pensent que le froid leur appartient. Leurs ancêtres sont venus en bateau d’un continent pris par la glace, et on chante encore cette traversée dans les grandes salles, avec le nom de chaque navire. Un Nordique qui meurt en se battant bien espère rejoindre Sovngarde, un palais où les héros festoient en attendant la fin du monde.',
      'Ils enterrent leurs morts dans d’immenses tombeaux de pierre, et ils n’y retournent pas sans une bonne raison, parce que certains de ces morts se relèvent. Ils tiennent leurs promesses et se méfient des mages. Ils aiment Talos plus que tous les autres dieux, car ils le considèrent comme l’un des leurs. Quand l’Empire l’a interdit, une partie du pays s’est révoltée, et il y a quelques décennies, la guerre civile a mis des frères face à face.'
    ],
    table:
      'Si vous jouez un Nordique, sa famille a choisi un camp pendant cette guerre, l’Empire ou les rebelles, les Sombrages. Il a peut-être un oncle dans l’autre camp, et on ne prononce plus son nom à table.'
  },
  {
    nom: 'Les Rougegardes',
    texte: [
      'Leur premier pays, Yokuda, a coulé dans l’océan. Les Rougegardes ont pris la mer avec leurs épées et leurs dieux, et ils ont conquis Lenclume, une terre de ports et de déserts à l’ouest de Tamriel. On dit que leurs plus grands maîtres savaient faire apparaître dans leur main une lame née de leur seule volonté. Presque plus personne n’en a vu, mais dans les écoles d’armes, on enseigne toujours que l’épée prolonge l’âme, et des élèves passent des nuits entières à essayer d’en faire apparaître une.',
      'Ils honorent leurs morts au point de refuser de lever la main sur eux, même quand un nécromancien les fait marcher. Une tribu du désert accepte de s’en charger à leur place. On a besoin d’elle, mais on la juge impure, et elle doit camper loin des villes.',
      'Deux camps divisent le pays depuis des siècles, les Couronnes, fidèles aux coutumes de Yokuda, et les Aïeux, plus ouverts aux étrangers. Ils se sont pourtant battus ensemble quand l’Empire a cédé leur terre aux Hauts-Elfes, à la fin de la Grande Guerre. Ils ont gagné, et leurs enfants ont grandi dans un pays libre qui ne doit rien à personne.'
    ],
    table:
      'Si vous jouez un Rougegarde, il prend grand soin de son arme et lui a peut-être donné un nom. Cette arme vient souvent d’un parent, et on se bat pour la récupérer si elle est volée. Il peut devenir l’ami d’un Impérial, mais il lui reprochera un jour l’abandon de Lenclume.'
  }
]

const ELFES: readonly Peuple[] = [
  {
    nom: 'Les Hauts-Elfes ou Altmers',
    texte: [
      'Les Hauts-Elfes racontent que leurs ancêtres étaient des dieux, et qu’on les a piégés dans un corps mortel. Ils sont grands, avec la peau dorée. Ils vivent plusieurs siècles sur les îles de l’Archipel de l’Automne, au sud-ouest, et ils en passent une bonne partie à perfectionner un sort, un vers ou un jardin. Un jeune Haut-Elfe sait réciter ses ancêtres sur vingt générations, et on attend de lui qu’il ne les fasse pas rougir.',
      'Le Thalmor, le parti qui gouverne ces îles depuis deux siècles, a fait une arme de cette nostalgie. Il répète que les humains ont volé le monde et que les elfes doivent le reprendre. Beaucoup le croient, et d’autres se taisent quand un soldat passe dans la rue. Quelques résistants fabriquent de faux papiers pour les fugitifs, au risque de leur vie.'
    ],
    table:
      'Si vous jouez un Haut-Elfe, l’Empire le prendra souvent pour un espion, et le Thalmor pour un traître. Il a eu une bonne raison de quitter ses îles. Racontez-la aux autres joueurs, ou gardez-la secrète.'
  },
  {
    nom: 'Les Elfes noirs ou Dunmers',
    texte: [
      'Une déesse les a maudits, d’après leurs légendes, et leur peau est devenue grise et leurs yeux rouges. Un volcan a ensuite ravagé leur pays, Morrowind, au nord-est, il y a un peu plus de deux siècles. Ils ont survécu aux deux, et ils n’attendent la pitié de personne. Les habitants restés sur place obéissent aux Grandes Maisons, des familles puissantes qui se combattent selon des règles précises. La première d’entre elles, Redoran, a sauvé le nord du pays pendant l’invasion des Argoniens.',
      'Les autres sont partis. On trouve des Elfes noirs dans les quartiers pauvres de beaucoup de villes du nord. Comme ils vivent plusieurs siècles, il reste dans certaines familles une grand-mère qui a connu le pays d’avant la cendre et qui décrit aux petits la rue où elle habitait.',
      'Leurs morts ne les quittent pas. On garde leurs cendres sur un autel, on leur demande conseil, et il arrive que leur fantôme vienne répondre. Les Elfes noirs prient aussi trois Princes daedriques, Azura, Boethia et Mephala, que les autres peuples prennent pour des démons.'
    ],
    table:
      'Si vous jouez un Elfe noir, décidez s’il a grandi en Morrowind ou en exil. Choisissez ensuite un ancêtre à qui il parle le soir, et l’avis de cet ancêtre sur ses nouveaux compagnons.'
  },
  {
    nom: 'Les Elfes des bois ou Bosmers',
    texte: [
      'Aux premiers jours, disent-ils, rien n’avait encore de forme, et le dieu de la forêt leur en a donné une. En échange, ils ont juré de ne jamais blesser une plante de Val-Boisé, leur pays, au sud-ouest. C’est le Pacte vert. Ils vivent donc dans des arbres qui ont accepté de devenir des maisons, ils mangent de la viande et boivent du lait fermenté, et ils remplacent le bois par de l’os et du cuir. Il n’y a pas de meilleurs archers à Tamriel, et leurs arcs sont en corne ou viennent de l’étranger.',
      'Ils sont petits, vifs et excellents conteurs. Mais il y a une histoire que même eux abrègent. Quand leur peuple est au bord de la destruction, des Elfes des bois peuvent renoncer à leur forme et se changer tous ensemble en une horde de bêtes affamées. Cette transformation est définitive.',
      'Le Thalmor gouverne aujourd’hui leur pays. Beaucoup s’en accommodent, et d’autres vivent cachés, là où les soldats se perdent.'
    ],
    table:
      'Si vous jouez un Elfe des bois, il a le droit de manger du pain hors de sa forêt. Certains s’y refusent toute leur vie, d’autres en raffolent en cachette. Choisissez, car la question viendra dès le premier repas.'
  },
  {
    nom: 'Les Orques ou Orsimers',
    texte: [
      'Les Orques étaient des elfes, au service d’un dieu guerrier que tous les elfes admiraient. Un Prince daedrique l’a vaincu et humilié, et il s’est changé en Malacath, le dieu des rejetés. Ses fidèles ont changé avec lui. Leur peau a verdi, des crocs leur ont poussé, et depuis ce temps, on les traite comme des monstres.',
      'Leur grande ville, Orsinium, a été rasée au moins quatre fois par leurs voisins. Elle se dresse aujourd’hui dans les montagnes entre Bordeciel et Lenclume, et les maçons y travaillent toujours. D’autres Orques vivent dans des forteresses isolées, derrière une palissade, sous l’autorité d’un chef qu’on peut défier. Leurs forgerons travaillent un métal vert, l’orichalque, que les armuriers des autres peuples ratent presque toujours.',
      'Beaucoup s’engagent dans la Légion, l’armée de l’Empire. On les y respecte, même si on les place souvent au premier rang, et les officiers s’arrachent leurs forgerons.'
    ],
    table:
      'Si vous jouez un Orque, les gens regarderont ses crocs avant de l’écouter. Donnez-lui donc un talent inattendu, comme la poésie ou la cuisine, et laissez les autres le découvrir.'
  }
]

const BETES: readonly Peuple[] = [
  {
    nom: 'Les Khajiits',
    texte: [
      'Une nuit, un enfant naît en Elsweyr, au sud, et toute la famille sort regarder le ciel. La forme des deux lunes à cet instant décide de son corps d’adulte, car tous les bébés khajiits se ressemblent. La plupart des Khajiits deviennent des hommes-chats et des femmes-chats, à peu près de notre taille. Mais il existe seize formes. L’une ressemble en tout point à un petit chat domestique, qui parle et lance des sorts. Une autre est un fauve si grand qu’on le monte à la guerre, avec sa permission. Deux sœurs peuvent donc dormir l’une sur l’épaule de l’autre.',
      'Leurs caravanes vont jusque dans les neiges du nord. On leur achète des épices, on les soupçonne de vol, et bien des villes les obligent à dormir hors des murs. Ils emportent avec eux le sucrelune, un sucre sacré pour eux et interdit dans l’Empire.',
      'Le Thalmor prétend avoir ramené les lunes, disparues pendant deux ans il y a plus d’un siècle. Beaucoup de Khajiits lui en sont encore reconnaissants, et les sceptiques n’en parlent qu’en famille.'
    ],
    table:
      'Si vous jouez un Khajiit, vous pouvez dire son nom au lieu de « je », comme le font beaucoup des siens. Ses parents ont guetté les lunes la nuit de sa naissance, et ils espéraient peut-être une autre forme que la sienne.'
  },
  {
    nom: 'Les Argoniens',
    texte: [
      'Un Argonien sort de l’œuf au milieu des racines d’un arbre, dans le Marais noir, au sud-est. Cet arbre est un Hist. Il est vivant, il pense, et il offre à l’enfant un peu de sa sève. Plus tard, il en boira encore pour l’entendre. À la fin, on rendra son corps au marais, et son âme retournera à l’arbre, qui la donnera un jour à un autre œuf.',
      'Les Argoniens ressemblent à des lézards, ils respirent sous l’eau et les poisons ne leur font presque rien. Leur langue n’a de verbes ni pour le passé ni pour l’avenir, et ils vivent surtout dans l’instant. Ils n’ont pourtant pas oublié les Elfes noirs. Pendant des siècles, ceux-ci sont venus les enlever pour en faire des esclaves. Quand un volcan a dévasté le pays de ces maîtres, il y a un peu plus de deux siècles, ils ont passé la frontière et en ont pris le sud.',
      'Certains naissent loin de là, dans un port à l’autre bout du continent, et n’ont jamais vu un Hist. Ils rêvent parfois d’un arbre sans savoir pourquoi.'
    ],
    table:
      'Si vous jouez un Argonien, rappelez à la table qu’il respire sous l’eau dès qu’une rivière apparaît, parce que tout le monde va l’oublier. S’il a déjà entendu la voix d’un Hist, elle lui manque depuis qu’il a quitté le marais.'
  }
]

function Peuples({ liste }: { liste: readonly Peuple[] }) {
  return (
    <>
      {liste.map((p) => (
        <div key={p.nom}>
          <BookHeading>{p.nom}</BookHeading>
          {p.texte.map((t) => (
            <p key={t}>{t}</p>
          ))}
          <p>{p.table}</p>
        </div>
      ))}
    </>
  )
}

export default function Page() {
  return (
    <BookPage>
      <h1 className="page-title">Peuples et cultures</h1>

      <BookSection>
        <p>
          Un matin de marché, dans un port de l’Empire, un homme-chat déroule ses tapis, une femme-lézard remonte du fond du bassin avec un panier de coquillages, et un très vieil elfe leur reproche à tous les deux de s’être installés à la place de l’ancienne fontaine. Il s’y est baigné enfant, il y a deux cents ans.
        </p>
        <p>
          Dix grands peuples vivent à Tamriel, et votre personnage appartient à l’un d’eux. Chacun a sa façon de prier, de se venger et d’enterrer ses morts. Voici leur réputation, leurs croyances et un conseil pour jouer l’un des leurs.
        </p>
        <p>
          Personne ne vous oblige à suivre le modèle. Vous pouvez jouer un Haut-Elfe timide ou un Nordique frileux, et ce sera encore plus drôle si vous connaissez la réputation des siens.
        </p>
        <p>
          Chaque peuple a aussi son avantage dans les règles, décrit sur la page <Link href="/regles/creation-personnage">Création de personnage</Link>.
        </p>
      </BookSection>

      <BookSection title="La guerre dont tout le monde se souvient">
        <p>
          Il y a une soixantaine d’années, le royaume des Hauts-Elfes, le Domaine aldmeri, a presque vaincu l’Empire des humains pendant la Grande Guerre. Pour obtenir la paix, l’Empire a interdit de prier Talos, son ancien empereur devenu dieu, et presque chaque peuple garde une rancune de ce traité.
        </p>
        <p>
          Le récit complet se trouve dans la page <Link href="/univers/histoire">Histoire</Link>. Retenez surtout le nom du Thalmor, le parti au pouvoir chez les Hauts-Elfes, pour qui les elfes devraient commander partout.
        </p>
      </BookSection>

      <BookSection title="Les quatre peuples humains">
        <Peuples liste={HUMAINS} />
      </BookSection>

      <BookSection title="Les quatre peuples elfes">
        <p>
          Chaque peuple elfe a deux noms. Le premier est celui que tout le monde utilise, le second est celui qu’il se donne dans sa langue.
        </p>
        <Peuples liste={ELFES} />
      </BookSection>

      <BookSection title="Les Khajiits et les Argoniens">
        <Peuples liste={BETES} />
      </BookSection>

      <BookSection title="Le peuple disparu des Dwemers">
        <p>
          Un onzième peuple a vécu à Tamriel. On les surnomme les Nains, mais les Dwemers étaient des elfes, aussi grands que les autres. Ils creusaient sous les montagnes des villes entières, chauffées par la vapeur et gardées par des automates. Ils ne priaient pas les dieux. Ils étudiaient leurs pouvoirs pour les imiter.
        </p>
        <p>
          Ils ont tous disparu au même instant, il y a des milliers d’années, en laissant leurs outils sur l’établi. Les automates continuent de réparer les couloirs, de graisser leurs engrenages et d’attaquer ceux qui entrent.
        </p>
        <p>
          Le métal dwemer ne rouille pas, et on ne sait plus le fabriquer. L’Empire se déclare propriétaire de toutes ces ruines et de leur contenu. Le métal se vend donc en contrebande, et des villages entiers en vivent.
        </p>
      </BookSection>

      <BookSection title="Qui commande à Tamriel">
        <BookHeading>L’Empire</BookHeading>
        <p>
          L’empereur vit à la Cité impériale, en Cyrodiil. Il gouverne avec le Conseil des Anciens, une assemblée de nobles et de gens très riches dont il a besoin pour lever un impôt, et qui prend sa place quand le trône est vide. Une garde personnelle, le Penitus Oculatus, protège l’empereur et espionne pour lui.
        </p>
        <p>
          Dans les campagnes, l’Empire a le visage d’un gardien de pont fatigué. La Légion surveille les routes et les forts avec beaucoup moins d’hommes qu’autrefois. Quand un gardien tombe malade, son pont reste sans surveillance, et les bandits l’apprennent dans la journée.
        </p>
        <BookHeading>Les deux écoles de mages</BookHeading>
        <p>
          Autrefois, une seule guilde réunissait les mages de l’Empire. Elle s’est déchirée au début de la Quatrième Ère, il y a deux siècles, et ses héritiers se disputent encore les livres et la faveur de l’empereur.
        </p>
        <p>
          Le Synode envoie des expéditions chercher les objets magiques les plus puissants, puis il les enferme et garde ses découvertes secrètes. Le Collège des Murmures étudie les pratiques interdites par l’ancienne guilde, comme l’invocation des Daedra, les démons d’Oblivion. Quand un enfant met le feu à un rideau sans le toucher, un envoyé de chaque école frappe chez ses parents dans la semaine.
        </p>
        <BookHeading>Le Domaine aldmeri</BookHeading>
        <p>
          Le Thalmor règne sur les îles des Hauts-Elfes et sur Val-Boisé, le pays des Elfes des bois. Il tient aussi les rois khajiits par la reconnaissance et par les dettes.
        </p>
        <p>
          Le traité de paix lui permet d’envoyer dans l’Empire ses justiciers, des soldats en robe noire et or, chargés d’arrêter les fidèles de Talos. Il leur arrive d’emmener d’autres gens, sous le même prétexte. D’autres envoyés ne portent aucun uniforme. Ils écoutent dans les auberges et paient bien les bavards, et votre personnage a peut-être déjà trinqué avec l’un d’eux.
        </p>
        <BookHeading>Où trouver de l’aide</BookHeading>
        <p>
          Pour la plupart des gens, le pouvoir s’arrête au percepteur, qui passe chaque automne, et à la capitaine du port, qui décide quel bateau sera déchargé le premier.
        </p>
        <p>
          D’autres noms circulent à voix basse. Une prêtresse garde un lit derrière les sacs de farine pour les fugitifs. Un passeur fait traverser la rivière sans lanterne et sans poser de questions. Si votre personnage a des ennuis, c’est vers eux qu’il courra, et ils lui demanderont sans doute un service à leur tour.
        </p>
      </BookSection>

      <BookSection title="Les dieux et les croyances">
        <BookHeading>Les Divins</BookHeading>
        <p>
          Dans l’Empire, on priait neuf dieux. Mara veille sur l’amour, Arkay sur les morts, et le neuvième était Talos. Depuis le traité, les prêtres n’en citent plus que huit, et dans beaucoup de temples, il reste une niche vide que les fidèles saluent en passant.
        </p>
        <p>
          Les temples accueillent tout le monde. On y soigne les malades et on y enterre les morts, et si votre personnage est en fuite, il peut frapper à la porte. Il y trouvera presque toujours un lit et de la soupe.
        </p>
        <BookHeading>Les Princes daedriques</BookHeading>
        <p>
          Dans le monde d’Oblivion règnent des êtres aussi puissants que des dieux, chacun maître de son royaume. L’un collectionne les secrets, un autre offre de faire la fête jusqu’à en perdre la raison. Ils répondent plus volontiers que les Divins, mais chacun de leurs cadeaux se paie.
        </p>
        <p>
          Les Elfes noirs et les Orques en prient certains ouvertement. Ailleurs, si l’on trouve la statuette d’un Prince chez quelqu’un, ses voisins cessent de lui parler et préviennent le temple.
        </p>
        <BookHeading>Les croyances de votre personnage</BookHeading>
        <p>
          Il peut prier les Divins, consulter ses ancêtres comme un Elfe noir ou lire les lunes comme un Khajiit. Il peut aussi ne croire à rien. Dans ce cas, imaginez comment il se rassure la veille d’un combat.
        </p>
      </BookSection>

      <BookSection title="Les préjugés pendant la partie">
        <RuleBox label="Conseil" title="Parlez-en avant de commencer">
          <p>
            Les peuples de Tamriel se méfient les uns des autres, et vos personnages en souffriront de temps en temps. Avant la première séance, demandez à chacun ce qu’il accepte d’entendre à la table et ce qu’il préfère éviter.
          </p>
          <p>
            Pour montrer qu’un personnage est mal vu, vous n’avez pas besoin d’insultes. Une aubergiste lui compte sa chambre deux fois plus cher, ou un garde le fouille et laisse passer tous les autres. Les joueurs comprendront tout de suite.
          </p>
        </RuleBox>
      </BookSection>
    </BookPage>
  )
}
