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
      'Les Impériaux habitent Cyrodiil, la province centrale. Leurs ancêtres, esclaves des elfes, se sont révoltés contre leurs maîtres et ont fondé l’Empire, qui a longtemps gouverné tout le continent. Ils ont construit ses routes et rédigé la plupart de ses lois. Leur culture repose sur la conviction que des peuples hostiles peuvent vivre ensemble sous l’autorité de juges équitables et d’une armée solide.',
      'La Grande Guerre a ébranlé cette confiance. À l’ouest, dans les fermes et les villes fortifiées, les familles envoient encore leurs enfants dans la Légion, l’armée impériale, mais redoutent leur départ. À l’est, les marchands établis le long du grand fleuve envisagent déjà la chute de l’Empire et cherchent de nouveaux partenaires. Partout, des fidèles prient Talos derrière des volets clos.'
    ],
    table:
      'Un personnage impérial connaît les lois, les usages des palais et la manière de s’adresser aux puissants. Son joueur peut décider s’il croit encore à l’Empire, car la question lui sera souvent posée.'
  },
  {
    nom: 'Les Bretons',
    texte: [
      'Les Bretons vivent en Hauteroche, au nord-ouest. Ils descendent de seigneurs elfes et de leurs sujets humains, et tiennent de cette ascendance un don pour la magie ainsi qu’un vif attachement aux titres. Leur pays compte d’innombrables châteaux et ordres de chevalerie. Les alliances s’y concluent par des mariages arrangés, et un noble ruiné renonce plus facilement à son confort qu’à son blason.',
      'Les contes bretons parlent de chevaliers, d’esprits des bois et de sorcières. Ces dernières existent bel et bien. Elles vivent à l’est, dans les gorges de la Crevasse, parmi les Crevassais, des cousins des Bretons qui n’obéissent à aucun roi. Certains d’entre eux, les Parjures, ont pris les armes pour chasser les étrangers de leurs montagnes et sont redoutés dans toutes les fermes de la frontière.'
    ],
    table:
      'Un personnage breton a grandi au milieu des intrigues et sait reconnaître un menteur. Son joueur peut décider si sa famille possède un titre, et ce qu’elle a dû faire pour le conserver.'
  },
  {
    nom: 'Les Nordiques',
    texte: [
      'Les Nordiques habitent Bordeciel, la province la plus froide de Tamriel. Leurs ancêtres ont fui par la mer un continent envahi par la glace, et cette traversée est encore chantée dans les grandes salles. Ceux qui meurent bravement au combat espèrent rejoindre Sovngarde, le palais où les héros festoient en attendant la fin du monde.',
      'Ils enterrent leurs morts dans de vastes tombeaux de pierre et évitent d’y retourner, car certains de ces morts se relèvent. Ils accordent une grande valeur à la parole donnée et se méfient des mages. Talos, qu’ils considèrent comme l’un des leurs, est leur dieu le plus aimé. Son interdiction a provoqué une révolte et, il y a quelques décennies, une guerre civile qui a divisé jusqu’aux familles.'
    ],
    table:
      'La famille d’un personnage nordique a soutenu l’Empire ou les rebelles, appelés Sombrages. Certains de ses parents ont pu combattre dans le camp opposé, et les rancunes durent encore.'
  },
  {
    nom: 'Les Rougegardes',
    texte: [
      'Les Rougegardes viennent de Yokuda, un continent englouti par l’océan. Ils ont conquis Lenclume, une terre de ports et de déserts à l’ouest de Tamriel. Leurs plus grands maîtres d’armes savaient, dit-on, faire apparaître une lame par la seule force de leur volonté. Cet art est presque perdu, mais les écoles enseignent toujours que l’épée prolonge l’âme.',
      'Leur respect des morts leur interdit de porter la main sur eux, même lorsqu’un nécromancien les anime. Une tribu du désert se charge de cette tâche. Jugée à la fois indispensable et impure, elle doit camper à l’écart des villes.',
      'Le pays est divisé depuis des siècles entre les Couronnes, attachées aux coutumes de Yokuda, et les Aïeux, plus ouverts aux étrangers. Les deux camps se sont pourtant alliés lorsque l’Empire a cédé leur terre aux Hauts-Elfes à la fin de la Grande Guerre. Leur victoire a rendu Lenclume indépendante.'
    ],
    table:
      'L’arme d’un personnage rougegarde est souvent un héritage, parfois assez précieux pour porter un nom. Il peut se lier d’amitié avec un Impérial, mais l’abandon de Lenclume reste un sujet sensible entre eux.'
  }
]

const ELFES: readonly Peuple[] = [
  {
    nom: 'Les Hauts-Elfes ou Altmers',
    texte: [
      'Les Hauts-Elfes se disent descendants de dieux enfermés dans des corps mortels. Grands et la peau dorée, ils vivent plusieurs siècles dans l’Archipel de l’Automne, au sud-ouest. Ils consacrent une grande partie de cette longue existence à perfectionner un art, qu’il s’agisse d’un sort, d’un poème ou d’un jardin. Chacun connaît ses ancêtres sur vingt générations et doit se montrer digne d’eux.',
      'Le Thalmor, la faction qui gouverne l’archipel depuis deux siècles, exploite cette fierté. Il enseigne que les humains ont volé le monde aux elfes et que ceux-ci doivent le reprendre. Beaucoup y adhèrent, et les autres gardent le silence. Quelques résistants risquent leur vie en procurant de faux papiers aux fugitifs.'
    ],
    table:
      'Un personnage haut-elfe est souvent pris pour un espion dans l’Empire et pour un traître par le Thalmor. Son joueur choisit la raison qui l’a poussé à quitter ses îles et décide s’il la révèle aux autres.'
  },
  {
    nom: 'Les Elfes noirs ou Dunmers',
    texte: [
      'Les Elfes noirs doivent leur peau grise et leurs yeux rouges à la malédiction d’une déesse. Leur pays, Morrowind, au nord-est, a été ravagé par un volcan il y a un peu plus de deux siècles. Ceux qui y vivent encore obéissent aux Grandes Maisons, des familles puissantes qui s’affrontent selon des règles précises. La première d’entre elles, Redoran, a sauvé le nord du pays lors de l’invasion des Argoniens.',
      'Les autres ont pris le chemin de l’exil et se sont établis dans les quartiers pauvres des villes du nord. Leur longévité permet aux plus âgés de se souvenir du pays d’avant la catastrophe.',
      'Les morts restent présents dans la vie des familles. Leurs cendres sont conservées sur un autel, et leur fantôme répond parfois à ceux qui le consultent. Les Elfes noirs vénèrent également trois Princes daedriques, Azura, Boethia et Mephala, que les autres peuples tiennent pour des démons.'
    ],
    table:
      'Un personnage elfe noir a grandi en Morrowind ou en exil. Son joueur peut lui choisir un ancêtre qu’il consulte régulièrement et imaginer ce que celui-ci pense de ses compagnons.'
  },
  {
    nom: 'Les Elfes des bois ou Bosmers',
    texte: [
      'Selon leurs récits, les Elfes des bois étaient à l’origine des êtres sans forme. Le dieu de la forêt leur en a donné une, et ils ont juré en échange de ne jamais blesser une plante de Val-Boisé, leur pays, au sud-ouest. Ce serment est le Pacte vert. Ils vivent dans des arbres façonnés en maisons, se nourrissent de viande et de lait fermenté, et travaillent l’os et le cuir. Ils passent pour les meilleurs archers de Tamriel, avec des arcs de corne ou achetés à l’étranger.',
      'De petite taille, vifs, ils sont réputés pour leurs talents de conteurs. Ils évitent cependant de parler de leur dernier recours. Lorsque leur peuple est menacé de destruction, un groupe d’Elfes des bois peut renoncer à sa forme et se changer en une horde de bêtes affamées. Cette transformation est définitive.',
      'Le Thalmor gouverne aujourd’hui Val-Boisé. Une partie de la population s’en accommode, et une autre vit cachée au plus profond de la forêt.'
    ],
    table:
      'Le Pacte vert ne concerne que les plantes de Val-Boisé. Hors de sa forêt, un personnage elfe des bois peut donc manger du pain. Son joueur décide s’il use de cette liberté ou s’il s’y refuse.'
  },
  {
    nom: 'Les Orques ou Orsimers',
    texte: [
      'Les Orques étaient autrefois des elfes au service d’un dieu guerrier. Vaincu et humilié par un Prince daedrique, celui-ci est devenu Malacath, le dieu des rejetés, et ses fidèles ont été transformés avec lui. Leur peau est devenue verte et des crocs leur ont poussé. Les autres peuples les traitent depuis comme des monstres.',
      'Leur ville, Orsinium, a été rasée au moins quatre fois par ses voisins. Elle se dresse aujourd’hui dans les montagnes situées entre Bordeciel et Lenclume, et sa reconstruction se poursuit. D’autres Orques vivent dans des forteresses isolées, sous l’autorité d’un chef que chacun peut défier. Leurs forgerons sont presque les seuls à maîtriser l’orichalque, un métal vert.',
      'Beaucoup s’engagent dans la Légion, l’armée de l’Empire. Ils y sont respectés, bien que souvent placés au premier rang, et leurs forgerons y sont très recherchés.'
    ],
    table:
      'Un personnage orque est jugé sur son apparence avant d’avoir parlé. Un talent inattendu, comme la poésie ou la cuisine, lui donne l’occasion de surprendre ses interlocuteurs.'
  }
]

const BETES: readonly Peuple[] = [
  {
    nom: 'Les Khajiits',
    texte: [
      'Les Khajiits vivent en Elsweyr, au sud. Tous leurs nouveau-nés se ressemblent, mais la position des deux lunes à leur naissance détermine le corps qu’ils auront à l’âge adulte. Il existe seize formes. La plupart sont des hommes-chats et des femmes-chats de taille humaine. L’une d’elles a l’apparence d’un petit chat domestique, capable de parler et de lancer des sorts. Une autre est un fauve assez grand pour servir de monture à la guerre, s’il y consent. Une même famille peut réunir plusieurs de ces formes.',
      'Leurs caravanes voyagent jusque dans les neiges du nord, où elles vendent des épices. Souvent soupçonnés de vol, les marchands khajiits doivent camper hors des murs de nombreuses villes. Ils transportent avec eux le sucrelune, un sucre sacré à leurs yeux et interdit dans l’Empire.',
      'Il y a plus d’un siècle, les lunes ont disparu pendant deux ans, et le Thalmor prétend les avoir ramenées. Beaucoup de Khajiits lui en restent reconnaissants. Ceux qui en doutent n’en parlent qu’en famille.'
    ],
    table:
      'Comme beaucoup des siens, un personnage khajiit peut parler de lui-même à la troisième personne. Son joueur choisit la forme que les lunes lui ont donnée et décide si ses parents en espéraient une autre.'
  },
  {
    nom: 'Les Argoniens',
    texte: [
      'Les Argoniens naissent d’un œuf, dans le Marais noir, au sud-est, au milieu des racines d’un Hist. Cet arbre est doué de pensée. Il nourrit l’enfant de sa sève, que l’adulte boit à son tour pour entendre ses conseils. À la mort d’un Argonien, son corps est rendu au marais et son âme retourne à l’arbre, qui la confie un jour à un autre œuf.',
      'Semblables à des lézards, ils respirent sous l’eau et résistent à presque tous les poisons. Leur langue ne possède de verbes ni pour le passé ni pour l’avenir, et ils vivent surtout dans le présent. Ils gardent néanmoins le souvenir des siècles où les Elfes noirs les réduisaient en esclavage. Lorsqu’un volcan a dévasté Morrowind, il y a un peu plus de deux siècles, ils en ont envahi le sud.',
      'Certains naissent loin du marais, dans les ports du continent, et n’ont jamais approché un Hist. Il leur arrive de rêver d’un arbre sans en comprendre la raison.'
    ],
    table:
      'Un personnage argonien peut explorer les lieux immergés que ses compagnons ne peuvent atteindre. Son joueur décide s’il a déjà entendu la voix d’un Hist, et si elle lui manque.'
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
          Dix grands peuples vivent à Tamriel, et chaque personnage appartient à l’un d’eux. Les descriptions qui suivent présentent leur histoire, leurs croyances et leur réputation. Chacune se termine par des indications destinées au joueur qui choisit ce peuple.
        </p>
        <p>
          Ces portraits décrivent des usages répandus, auxquels un personnage n’est pas tenu de se conformer. Ses origines influencent surtout la manière dont les autres l’accueillent. Les avantages de chaque peuple en termes de règles figurent dans la page <Link href="/regles/creation-personnage">Création de personnage</Link>.
        </p>
      </BookSection>

      <BookSection title="Les séquelles de la Grande Guerre">
        <p>
          Il y a une soixantaine d’années, le Domaine aldmeri, le royaume des Hauts-Elfes, a presque vaincu l’Empire des humains. Pour obtenir la paix, l’Empire a interdit le culte de Talos, un ancien empereur devenu dieu, et cédé une partie de son territoire. Presque tous les peuples ont gardé une rancune de ce traité.
        </p>
        <p>
          Le Domaine est dirigé par le Thalmor, une faction qui veut établir la domination des elfes sur tout le continent. Le récit complet de la guerre se trouve dans la page <Link href="/univers/histoire">Histoire</Link>.
        </p>
      </BookSection>

      <BookSection title="Les peuples humains">
        <Peuples liste={HUMAINS} />
      </BookSection>

      <BookSection title="Les peuples elfes">
        <p>
          Chaque peuple elfe porte deux noms : celui de la langue commune, employé par tous, et celui qu’il se donne dans sa propre langue.
        </p>
        <Peuples liste={ELFES} />
      </BookSection>

      <BookSection title="Les Khajiits et les Argoniens">
        <Peuples liste={BETES} />
      </BookSection>

      <BookSection title="Les Dwemers, un peuple disparu">
        <p>
          Les Dwemers sont souvent appelés Nains, bien qu’ils aient été des elfes de taille ordinaire. Ils creusaient sous les montagnes des villes entières, chauffées par la vapeur et gardées par des automates. Ils refusaient de prier les dieux et étudiaient leurs pouvoirs dans l’espoir de les reproduire.
        </p>
        <p>
          Ils ont tous disparu au même instant, il y a des milliers d’années. Leurs automates continuent d’entretenir les couloirs et d’attaquer les intrus.
        </p>
        <p>
          Le métal dwemer ne rouille pas, et le secret de sa fabrication est perdu. L’Empire revendique la propriété de ces ruines et de tout ce qu’elles contiennent. La contrebande de ce métal fait néanmoins vivre des villages entiers.
        </p>
      </BookSection>

      <BookSection title="Les pouvoirs et les institutions">
        <BookHeading>L’Empire</BookHeading>
        <p>
          L’empereur réside à la Cité impériale, en Cyrodiil. Il gouverne avec le Conseil des Anciens, une assemblée de nobles et de riches notables dont l’accord est nécessaire pour lever un impôt, et qui exerce le pouvoir lorsque le trône est vacant. Le Penitus Oculatus assure sa protection et lui sert de service d’espionnage.
        </p>
        <p>
          La Légion garde les routes et les forts avec des effectifs très réduits. Un pont ou un col peut rester sans surveillance dès qu’un soldat tombe malade, et les bandits en profitent aussitôt.
        </p>

        <BookHeading>Le Synode et le Collège des Murmures</BookHeading>
        <p>
          Une seule guilde réunissait autrefois les mages de l’Empire. Elle s’est dissoute au début de la Quatrième Ère, il y a deux siècles. Deux institutions rivales en sont issues et se disputent ses livres, la faveur de l’empereur et les enfants doués pour la magie.
        </p>
        <p>
          Le Synode recherche les objets magiques les plus puissants, les met sous clé et garde ses découvertes secrètes. Le Collège des Murmures étudie les pratiques que l’ancienne guilde interdisait, comme l’invocation des Daedra, les démons d’Oblivion.
        </p>

        <BookHeading>Le Domaine aldmeri</BookHeading>
        <p>
          Le Thalmor gouverne l’Archipel de l’Automne et Val-Boisé. Il exerce aussi son influence sur les rois khajiits, qui lui sont redevables et endettés auprès de lui.
        </p>
        <p>
          Dans l’Empire, il est représenté par les justiciers, des soldats en robe noire et or chargés d’arrêter les fidèles de Talos. Ce motif leur sert parfois de prétexte pour s’emparer d’autres personnes. Le Thalmor emploie également des espions sans uniforme, qui fréquentent les auberges et paient bien leurs informateurs.
        </p>

        <BookHeading>Le pouvoir local</BookHeading>
        <p>
          La plupart des habitants n’ont affaire qu’aux autorités les plus proches, comme le percepteur, qui passe chaque automne, ou le capitaine du port, qui fixe l’ordre de déchargement des navires.
        </p>
        <p>
          Ceux qui fuient ces autorités peuvent compter sur des réseaux discrets. Des prêtres cachent des fugitifs dans leur temple, et des passeurs leur font franchir les rivières de nuit. Cette aide appelle généralement un service en retour.
        </p>
      </BookSection>

      <BookSection title="Les dieux et les croyances">
        <BookHeading>Les Divins</BookHeading>
        <p>
          L’Empire honorait autrefois neuf dieux, parmi lesquels Mara, déesse de l’amour, Arkay, gardien des morts, et Talos. Depuis le traité, les prêtres n’en reconnaissent plus que huit. De nombreux temples conservent une niche vide que les fidèles saluent en passant.
        </p>
        <p>
          Les temples soignent les malades, enterrent les morts et accueillent les voyageurs sans distinction. Un personnage en fuite y trouve presque toujours un repas et un lit.
        </p>

        <BookHeading>Les Princes daedriques</BookHeading>
        <p>
          Les Princes daedriques règnent chacun sur une partie d’Oblivion et sur un domaine qui leur est propre, comme les secrets ou la folie. Ils répondent plus facilement que les Divins, mais leurs présents ont toujours un prix.
        </p>
        <p>
          Les Elfes noirs et les Orques vénèrent ouvertement certains d’entre eux. Ailleurs, la possession d’une simple statuette suffit pour être rejeté par ses voisins et dénoncé au temple.
        </p>

        <BookHeading>La foi d’un personnage</BookHeading>
        <p>
          Un personnage peut prier les Divins, consulter ses ancêtres comme les Elfes noirs ou observer les lunes comme les Khajiits. Il peut aussi ne croire en rien. Ce choix appartient au joueur.
        </p>

        <RuleBox label="Conseil" title="Les préjugés pendant la partie">
          <p>
            Les peuples de Tamriel se méfient les uns des autres, et les personnages en subiront parfois les conséquences. Avant la première séance, demandez à chaque joueur ce qu’il accepte de voir aborder et ce qu’il préfère éviter.
          </p>
          <p>
            L’hostilité envers un personnage peut être montrée sans insultes. Un aubergiste lui fait payer sa chambre le double, ou un garde le fouille alors qu’il laisse passer ses compagnons.
          </p>
        </RuleBox>
      </BookSection>
    </BookPage>
  )
}
