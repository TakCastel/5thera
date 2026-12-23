import { BookHeading } from '@/components/BookHeading'
import { BookPage } from '@/components/BookPage'
import { BookSection } from '@/components/BookSection'
import { RuleBox } from '@/components/RuleBox'

export const metadata = { title: 'Histoire' }

interface Evenement {
  date: string
  titre: string
  texte: readonly string[]
}

const DEBUTS: readonly Evenement[] = [
  {
    date: 'Ère mérethique',
    titre: 'Les elfes puis les humains arrivent',
    texte: [
      'Les ancêtres des elfes, les Aldmers, débarquent à Tamriel les premiers. Au fil du temps, ils s’installent dans des régions différentes et ils cessent de se ressembler. C’est comme ça que sont nés les Hauts-Elfes, les Elfes des bois et tous les autres.',
      'Bien plus tard, des humains arrivent en bateau par le nord. Ils viennent d’Atmora, un continent où il fait de plus en plus froid. Leur chef s’appelle Ysgramor. Les Nordiques, le peuple humain du nord, descendent de ces gens-là.'
    ]
  },
  {
    date: 'Années 242 et 243 de la Première Ère',
    titre: 'Une esclave renverse ses maîtres',
    texte: [
      'Au centre du continent, en Cyrodiil, les humains sont les esclaves d’un peuple elfe, les Ayléides. Une esclave, Alessia, réussit à soulever les siens. Ils prennent la capitale des elfes, avec sa grande tour blanche, la Tour d’Or Blanc.',
      'Alessia fonde alors le premier empire des humains. Les Impériaux sont les descendants de ce peuple, et leurs enfants apprennent encore son histoire à l’école.'
    ]
  },
  {
    date: 'Vers l’an 700 de la Première Ère',
    titre: 'Les Dwemers disparaissent',
    texte: [
      'Les Dwemers sont un peuple d’elfes qui vit sous terre et qui construit des machines extraordinaires. Ils ont pour voisins d’autres elfes, les Chimers. Les deux peuples finissent par se faire la guerre, au pied d’un volcan de Morrowind, le Mont Écarlate.',
      'En pleine bataille, tous les Dwemers disparaissent d’un coup, partout dans le monde. Personne n’a jamais compris comment. Leurs machines, elles, marchent toujours au fond de leurs villes vides.',
      'Après la bataille, les Chimers changent aussi. Leur peau devient grise et leurs yeux deviennent rouges. Ce sont eux qu’on appelle aujourd’hui les Elfes noirs.'
    ]
  },
  {
    date: 'An 2703 de la Première Ère',
    titre: 'Reman fonde le deuxième empire',
    texte: [
      'Le premier empire s’est effondré depuis longtemps quand une armée débarque d’Akavir, un continent lointain, à l’est. Un chef de guerre, Reman Cyrodiil, l’arrête. Tout le monde veut le suivre, et il en profite pour fonder un nouvel empire.',
      'Sa famille règne pendant deux siècles, jusqu’à ce que le dernier empereur soit assassiné.'
    ]
  }
]

const EMPIRE: readonly Evenement[] = [
  {
    date: 'Vers l’an 582 de la Deuxième Ère',
    titre: 'Trois alliances veulent le trône',
    texte: [
      'Il n’y a plus d’empereur, et trois alliances se battent pour prendre la place. La première est menée par les Hauts-Elfes, et elle s’appelle déjà le Domaine aldmeri. La deuxième réunit les Bretons, les Orques et les Rougegardes. La troisième réunit les Nordiques, les Elfes noirs et les Argoniens, le peuple lézard.',
      'La guerre dure des années et personne ne la gagne vraiment. Le jeu en ligne Elder Scrolls Online se passe à cette époque.'
    ]
  },
  {
    date: 'An 896 de la Deuxième Ère',
    titre: 'Tiber Septim réunit tout Tamriel',
    texte: [
      'Un général nommé Talos devient empereur et prend le nom de Tiber Septim. Il conquiert les provinces l’une après l’autre, et bientôt il n’y a plus que les Hauts-Elfes pour lui résister.',
      'Pour en finir, il envoie contre eux le Numidium, un géant de métal construit autrefois par les Dwemers. Les Hauts-Elfes ne peuvent rien contre lui et ils se rendent. Ils ne l’ont jamais pardonné.',
      'Pour la première fois, tout le continent a le même empereur. Une nouvelle ère commence, la Troisième. Après la mort de Tiber Septim, les gens se mettent à le prier comme un dieu, sous son ancien nom, Talos.'
    ]
  },
  {
    date: 'An 417 de la Troisième Ère',
    titre: 'Des royaumes disparaissent en une nuit',
    texte: [
      'La baie d’Iliaque se trouve à l’ouest du continent. Autour, il y a des dizaines de petits royaumes. Un matin, les gens se réveillent et il n’en reste que quelques-uns, beaucoup plus grands.',
      'Le plus bizarre, c’est que les témoins ne racontent pas la même chose. Chacun est sûr de ce qu’il a vu, et les livres de l’époque se contredisent eux aussi. Faute de mieux, on appelle cet événement la Distorsion de l’Ouest.'
    ]
  },
  {
    date: 'An 427 de la Troisième Ère',
    titre: 'Un héros sauve Morrowind',
    texte: [
      'Un prisonnier inconnu débarque en Morrowind, le pays des Elfes noirs. Une vieille prophétie annonce le retour de Nérévar, un héros mort depuis des milliers d’années, et on finit par comprendre que c’est lui.',
      'On l’appelle le Nérévarine. Il bat une créature très dangereuse qui se cachait sous le volcan du pays. C’est l’histoire du jeu Morrowind.'
    ]
  },
  {
    date: 'An 433 de la Troisième Ère',
    titre: 'Des démons envahissent les villes',
    texte: [
      'Des assassins tuent l’empereur et ses héritiers. Peu après, des portes de feu s’ouvrent partout à Tamriel. Elles mènent à Oblivion, le monde des Daedra, et ces démons se jettent sur les villes.',
      'L’empereur avait un fils caché, Martin. Il réussit à fermer les portes, mais il en meurt. Il n’avait pas d’enfant, donc la famille de Tiber Septim s’arrête avec lui. La Troisième Ère se termine là. C’est l’histoire du jeu Oblivion.'
    ]
  }
]

const QUATRIEME: readonly Evenement[] = [
  {
    date: 'An 5 de la Quatrième Ère',
    titre: 'Le volcan de Morrowind explose',
    texte: [
      'Le Mont Écarlate explose et recouvre de cendre le pays des Elfes noirs. On appelle cette catastrophe l’Année rouge. Peu après, les Argoniens envahissent le sud du pays. Les Elfes noirs les avaient réduits en esclavage pendant des siècles, et ils n’ont pas oublié.',
      'Des milliers d’Elfes noirs s’enfuient avec ce qu’ils peuvent porter. Beaucoup se réfugient en Bordeciel, le pays des Nordiques, ou à Solstheim, une île du nord.'
    ]
  },
  {
    date: 'Années 22 à 29 de la Quatrième Ère',
    titre: 'Le Thalmor prend le pouvoir',
    texte: [
      'Chez les Hauts-Elfes, un parti raconte partout que c’est lui, et lui seul, qui a chassé les démons. Ce parti, c’est le Thalmor. Les gens le croient et il en profite pour prendre le pouvoir dans leurs îles, l’Archipel de l’Automne.',
      'Sept ans plus tard, il prend aussi Val-Boisé, le pays des Elfes des bois. Les deux provinces forment ensemble un royaume, et on lui redonne son vieux nom de Domaine aldmeri.'
    ]
  },
  {
    date: 'Années 98 à 100 de la Quatrième Ère',
    titre: 'Les deux lunes disparaissent',
    texte: [
      'Nirn, le monde où se trouve Tamriel, a deux lunes. Un soir, elles ne se lèvent pas. Elles restent absentes pendant deux ans, et les gens ont très peur.',
      'Quand elles reviennent, le Thalmor annonce que c’est grâce à lui. Pour les Khajiits, le peuple chat, les lunes sont sacrées. Beaucoup lui en sont encore reconnaissants. Mais personne ne sait ce qui s’est vraiment passé.'
    ]
  },
  {
    date: 'Années 171 à 175 de la Quatrième Ère',
    titre: 'La Grande Guerre',
    texte: [
      'Le Domaine aldmeri attaque l’Empire. Ses armées entrent en Lenclume, le pays des Rougegardes, puis en Cyrodiil, et elles prennent la capitale. L’empereur Titus Mede II réussit à la reprendre, mais il a perdu tellement de soldats qu’il ne peut plus continuer.',
      'Il signe donc la paix, et les Hauts-Elfes lui imposent leurs conditions. C’est le Traité de l’Or Blanc. Il devient interdit de prier Talos. Le Thalmor peut envoyer dans l’Empire ses justiciers, des soldats chargés d’arrêter ceux qui le font quand même. Enfin, l’Empire donne au Domaine le sud de Lenclume.'
    ]
  },
  {
    date: 'Années 175 à 180 de la Quatrième Ère',
    titre: 'Les Rougegardes continuent seuls',
    texte: [
      'Les Rougegardes refusent de donner une partie de leur pays, et l’Empire les abandonne. Ils se battent donc tout seuls, pendant cinq ans de plus. Les Hauts-Elfes finissent par s’en aller.',
      'Depuis ce temps-là, Lenclume est un pays indépendant.'
    ]
  },
  {
    date: 'An 201 de la Quatrième Ère',
    titre: 'Les dragons reviennent',
    texte: [
      'En Bordeciel, une partie des Nordiques n’accepte pas l’interdiction de Talos. Ces rebelles s’appellent les Sombrages, et ils font la guerre pour quitter l’Empire.',
      'C’est à ce moment-là que des dragons apparaissent dans le ciel, alors que tout le monde les croyait morts depuis des milliers d’années. Un héros, l’Enfant de dragon, se lève pour les combattre. C’est l’histoire du jeu Skyrim.'
    ]
  },
  {
    date: 'Aujourd’hui',
    titre: 'Le début de notre campagne',
    texte: [
      'Quelques décennies ont passé. L’Empire et le Domaine sont toujours en paix, et ils se surveillent toujours.',
      'Les astrologues disent que la Quatrième Ère se termine et que la Cinquième va bientôt commencer. Comme une ère se termine rarement dans le calme, ça n’a rien de rassurant. Quand on leur demande ce qui va arriver, ils ne sont pas d’accord entre eux.'
    ]
  }
]

function Chronologie({ liste }: { liste: readonly Evenement[] }) {
  return (
    <>
      {liste.map((e) => (
        <div key={e.titre}>
          <BookHeading>{e.titre}</BookHeading>
          <p>
            <strong>{e.date}</strong>
          </p>
          {e.texte.map((t) => (
            <p key={t}>{t}</p>
          ))}
        </div>
      ))}
    </>
  )
}

export default function Page() {
  return (
    <BookPage>
      <h1 className="page-title">Histoire</h1>

      <BookSection>
        <p>
          Cette page raconte le passé de Tamriel, le continent où se passe la campagne. Vous n’avez pas besoin de l’apprendre pour jouer. Lisez-la si vous êtes curieux, ou si vous voulez savoir ce qui est arrivé au peuple de votre personnage.
        </p>
        <p>
          À Tamriel, on ne compte pas les années depuis une seule date. On compte par ères. Quand un événement énorme bouleverse tout le continent, on dit qu’une nouvelle ère commence et on repart de zéro. Il y en a eu quatre, plus une très longue période avant la première, qu’on appelle l’Ère mérethique.
        </p>
        <p>
          Dans les livres, vous verrez parfois des dates écrites comme « 4E 201 ». Ça veut dire l’an 201 de la Quatrième Ère.
        </p>
        <p>
          Si vous êtes pressé, allez directement à la Quatrième Ère. C’est l’époque de votre personnage.
        </p>
      </BookSection>

      <BookSection title="Le temps des premiers peuples">
        <p>
          Au début, ce sont les elfes qui commandent. Ils sont arrivés les premiers et ils ont construit de grandes villes. Les humains débarquent après eux, et beaucoup deviennent leurs esclaves. Ensuite, les humains se révoltent et ils fondent leurs propres royaumes. Les elfes et les humains s’en veulent encore aujourd’hui.
        </p>
        <Chronologie liste={DEBUTS} />
      </BookSection>

      <BookSection title="Le temps des empereurs">
        <p>
          Quand la famille de Reman s’éteint, la Deuxième Ère commence. Pendant des siècles, tout le monde se bat pour devenir empereur et personne n’y arrive longtemps. Puis Tiber Septim réussit à conquérir tout le continent.
        </p>
        <p>
          Sa famille gouverne ensuite pendant plus de quatre cents ans. Ça ne se passe pas toujours bien, mais les gens en gardent un bon souvenir. Quand un vieil Impérial soupire que « c’était mieux du temps de l’Empire », il parle de cette époque, même s’il ne l’a jamais connue.
        </p>
        <Chronologie liste={EMPIRE} />
      </BookSection>

      <BookSection title="La Quatrième Ère">
        <p>
          C’est l’ère où vit votre personnage, et elle a plus de deux cents ans. Pendant tout ce temps, l’Empire s’est affaibli. Il a perdu sa famille d’empereurs, puis plusieurs provinces. Les Hauts-Elfes, eux, sont devenus de plus en plus puissants.
        </p>
        <p>
          Les deux ont fini par se faire la guerre. Elle s’est terminée il y a une soixantaine d’années.
        </p>
        <Chronologie liste={QUATRIEME} />
      </BookSection>

      <BookSection title="Ce que votre personnage a vécu">
        <p>
          Ça dépend beaucoup de son peuple. Les Hauts-Elfes et les Elfes noirs vivent plusieurs siècles. Si vous jouez l’un d’eux, il s’est peut-être battu pendant la Grande Guerre. Un Elfe noir très âgé peut même avoir fui le volcan.
        </p>
        <p>
          Les humains vivent aussi longtemps que nous. Un humain de quarante ans n’a donc pas connu la guerre. Mais ses grands-parents y étaient, et ils lui en ont parlé cent fois à table.
        </p>
        <p>
          Avant la première séance, essayez de répondre à ces trois questions. Vous n’avez rien à écrire, il suffit d’y penser un peu.
        </p>
        <ul className="mb-4 list-disc space-y-2 pl-6">
          <li>Qu’est-ce que la famille de votre personnage a perdu pendant la Grande Guerre, et à qui en veut-elle ?</li>
          <li>Que ferait votre personnage s’il voyait un inconnu porter une amulette de Talos, le dieu interdit ?</li>
          <li>Si la guerre recommençait demain, dans quel camp serait-il ?</li>
        </ul>
      </BookSection>

      <BookSection title="Ceux qui ont voyagé dans le ciel">
        <p>
          Plusieurs fois dans l’histoire, des gens ont essayé de quitter Nirn, leur monde, pour aller voir ce qu’il y avait au-dessus. Presque tout le monde l’a oublié. Les rares savants qui s’y intéressent passent pour des rêveurs.
        </p>
        <p>
          Quand vous créez votre personnage, vous choisissez un sujet qu’il connaît très bien. On appelle ça son domaine de Savoir. Si vous prenez « ciel et étoiles » ou « histoire elfique », il connaît les histoires qui suivent. Il pourra les raconter aux autres un soir, autour du feu.
        </p>
        <BookHeading>Les Oiseaux du soleil</BookHeading>
        <p>
          Les premiers étaient des Aldmers, les ancêtres des elfes, à l’Ère mérethique. Ils voulaient atteindre Aetherius, un monde de lumière qui se trouve derrière les étoiles. C’est de là que vient la magie.
        </p>
        <p>
          Ils ont construit des navires magiques capables de voler dans le ciel. Ils les appelaient les Oiseaux du soleil, et ils se donnaient aussi ce nom à eux-mêmes. Ils sont partis plusieurs fois. Mais chaque voyage demandait encore plus de magie que le précédent, et un jour ils n’en ont plus eu assez.
        </p>
        <BookHeading>Les Mananautes</BookHeading>
        <p>
          Des milliers d’années plus tard, les empereurs de la famille de Reman ont eu la même idée. Ils ont formé leurs propres explorateurs du ciel, les Mananautes. Quand cette famille s’est éteinte, les Mananautes ont continué sans elle, de plus en plus discrètement.
        </p>
        <p>
          Entre Nirn et les étoiles, il y a un grand espace noir, le Vide. Un esprit humain le supporte très mal. Pour s’y habituer, les Mananautes passaient d’abord du temps dans de petits mondes à mi-chemin, où les choses ne marchent pas comme chez nous. Une porte, par exemple, peut y être ouverte et fermée en même temps.
        </p>
        <p>
          Certains sont revenus tellement changés que leurs enfants ne les reconnaissaient plus. Ces voyages coûtaient aussi une fortune. À la fin de la Troisième Ère, il n’y avait plus d’argent, et on a tout arrêté.
        </p>
        <BookHeading>Les navires des Dwemers</BookHeading>
        <p>
          Les Dwemers, le peuple disparu qui construisait des machines, avaient eux aussi des navires volants. On en a retrouvé des morceaux. On ne sait pas s’ils montaient très haut, et il n’y a plus aucun Dwemer pour nous le dire.
        </p>
        <RuleBox label="Apocryphe" title="Deux histoires à ne pas trop croire">
          <p>
            Sur l’île de Stros M’Kai, au large de Lenclume, les marins parlent souvent d’un certain capitaine Cyrus. Il aurait accroché des outres pleines de gaz à son bateau pour le faire voler, et il serait monté comme ça jusqu’à Masser, la plus grande des deux lunes. Il aurait acheté ce gaz aux Sloads, un peuple de sorciers des mers du sud. L’histoire change un peu à chaque tournée.
          </p>
          <p>
            Il y a aussi des livres interdits qui parlent du « Landfall ». Ce serait un jour, dans le futur, où plus personne ne pourrait vivre sur Nirn. Les temples brûlent ces livres quand ils en trouvent, donc ils se vendent très cher.
          </p>
        </RuleBox>
      </BookSection>
    </BookPage>
  )
}
