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
      'Ils habitent Cyrodiil, la province du centre. Ce sont eux qui ont fondé l’Empire, et leurs ancêtres ont écrit la plupart des lois de Tamriel. Dans l’ouest du pays, on est souvent fermier ou soldat. Dans l’est, on est plutôt marchand ou savant.',
      'Autrefois, les Impériaux commandaient presque tout le continent. Aujourd’hui, ils ont peur des Hauts-Elfes, et ils n’en sont pas fiers. Beaucoup prient encore Talos le soir, quand les voisins dorment.'
    ],
    table:
      'Si vous jouez un Impérial, votre personnage sait comment marche l’administration. Il sait lire une loi et trouver la bonne personne dans un bureau, et ça vous servira plus souvent que vous ne le pensez. Il a sûrement un avis sur la guerre, et il n’aime pas qu’un étranger lui explique comment il fallait la gagner.'
  },
  {
    nom: 'Les Bretons',
    texte: [
      'Ils habitent Hauteroche, au nord-ouest. Ce sont des humains, mais ils ont quelques ancêtres elfes, et ils apprennent la magie plus facilement que les autres. Leur pays est découpé en petits royaumes, avec beaucoup de nobles. Avoir un titre y compte énormément, même quand on n’a plus d’argent pour réparer le toit du château.',
      'Dans les montagnes de l’est, une région qu’on appelle la Crevasse, vivent leurs cousins, les Crevassais. Ils ont leurs propres sorciers et ils n’obéissent à aucun roi. Certains ont pris les armes pour chasser les étrangers de chez eux. On appelle ceux-là les Parjures, et les autres Bretons en ont peur.'
    ],
    table:
      'Si vous jouez un Breton, demandez-vous si sa famille est noble, et si elle a des dettes. Les deux vont souvent ensemble. Il a grandi parmi des gens très polis, et il sent tout de suite quand on se moque de lui avec le sourire.'
  },
  {
    nom: 'Les Nordiques',
    texte: [
      'Ils habitent Bordeciel, la province du nord, où il fait très froid. Leurs ancêtres sont venus en bateau d’un continent encore plus au nord, Atmora. Chaque région a un seigneur, le jarl. Les Nordiques honorent leurs morts, et pour eux, une promesse est une promesse, même quand on la regrette.',
      'Talos était nordique, d’après eux. Quand l’Empire a interdit de le prier, beaucoup l’ont très mal pris. Une partie des Nordiques, les Sombrages, s’est révoltée contre l’Empire. Il y a quelques décennies, cette guerre civile a coupé le pays en deux, et parfois les familles avec.'
    ],
    table:
      'Si vous jouez un Nordique, demandez-vous de quel côté était sa famille pendant cette guerre civile, avec l’Empire ou avec les rebelles. Est-ce que votre personnage est d’accord avec ce choix ?'
  },
  {
    nom: 'Les Rougegardes',
    texte: [
      'Ils habitent Lenclume, un pays de ports et de déserts, à l’ouest. Leurs ancêtres étaient des guerriers venus d’un autre continent, Yokuda, et ils sont toujours connus pour leur talent à l’épée.',
      'Les Rougegardes sont divisés en deux camps depuis très longtemps. Les Couronnes tiennent aux vieilles traditions de Yokuda. Les Aïeux ont pris les habitudes du reste de Tamriel. Quand un mariage unit deux familles des deux camps, on en parle pendant dix ans.',
      'Sur un sujet, ils sont tous d’accord. À la fin de la Grande Guerre, l’Empire a donné une partie de leur pays aux Hauts-Elfes sans leur demander leur avis. Ils ont refusé, ils se sont battus seuls et ils ont gagné. Depuis, leur pays est indépendant.'
    ],
    table:
      'Si vous jouez un Rougegarde, il a appris tôt à se servir d’une arme et à en prendre soin. Il lui a peut-être donné un nom. Il peut très bien s’entendre avec un Impérial, mais il n’a pas oublié que l’Empire a abandonné son pays.'
  }
]

const ELFES: readonly Peuple[] = [
  {
    nom: 'Les Hauts-Elfes ou Altmers',
    texte: [
      'Ils habitent l’Archipel de l’Automne, des îles au sud-ouest. Ils sont grands, ils vivent plusieurs siècles et ils sont très doués pour la magie. Ils passent beaucoup de temps à étudier. Chez eux, on connaît le nom de ses ancêtres sur vingt générations, et on corrige la grammaire de ses invités en croyant leur rendre service.',
      'Attention, tous les Hauts-Elfes ne sont pas d’accord avec le Thalmor. Il gouverne leurs îles depuis environ deux cents ans, et il enferme ceux qui le critiquent. Certains se sont enfuis et d’autres résistent en secret. Beaucoup préfèrent se taire quand un soldat passe dans la rue.'
    ],
    table:
      'Si vous jouez un Haut-Elfe, on se méfiera souvent de lui. Dans l’Empire, on le prendra pour un espion du Thalmor. S’il rentre chez lui, on le prendra pour un traître. Demandez-vous pourquoi il est parti, et à qui il fait encore confiance.'
  },
  {
    nom: 'Les Elfes noirs ou Dunmers',
    texte: [
      'Ils viennent de Morrowind, au nord-est. Ils ont la peau grise et les yeux rouges. Le pays est dirigé par quelques familles très puissantes, les Grandes Maisons. En ce moment, la plus forte s’appelle Redoran.',
      'Au début de la Quatrième Ère, il y a un peu plus de deux siècles, le grand volcan du pays a explosé. On appelle cette catastrophe l’Année rouge. Beaucoup d’Elfes noirs ont dû partir, et leurs familles vivent encore à l’étranger, souvent dans les quartiers pauvres.',
      'Chez eux, les ancêtres comptent énormément. On garde leurs cendres et on leur demande conseil. Les Elfes noirs prient aussi trois Princes daedriques, Azura, Boethia et Mephala. Ce sont des êtres aussi puissants que des dieux, et ailleurs on les prend pour des démons. Ça n’aide pas les Elfes noirs à se faire aimer de leurs voisins.'
    ],
    table:
      'Si vous jouez un Elfe noir, choisissez s’il a grandi en Morrowind ou en exil. Ensuite, imaginez qu’il parle à ses ancêtres le soir. Qu’est-ce qu’ils pensent des gens avec qui il voyage ?'
  },
  {
    nom: 'Les Elfes des bois ou Bosmers',
    texte: [
      'Ils habitent Val-Boisé, une immense forêt au sud-ouest. Ils sont petits, rapides, et ils tirent très bien à l’arc. Leurs ancêtres ont fait un serment, le Pacte vert : on ne blesse aucune plante de la forêt. Du coup, ils mangent presque uniquement de la viande, et ils fabriquent leurs affaires en os et en cuir.',
      'Quand ils vivent ailleurs, chacun fait comme il veut. Certains mangent du pain sans se poser de questions, d’autres jamais.',
      'Leur pays est gouverné par le Thalmor. Beaucoup s’en accommodent. D’autres se cachent dans la forêt, là où les soldats ne vont pas.'
    ],
    table:
      'Si vous jouez un Elfe des bois, décidez s’il respecte encore le Pacte vert. Attendez-vous aussi à ce que les autres arrêtent de manger quand il raconte les repas de son enfance.'
  },
  {
    nom: 'Les Orques ou Orsimers',
    texte: [
      'Ils sont grands et forts, avec la peau verte et des crocs. Peu de gens le savent, mais ce sont des elfes. Pendant des siècles, on les a traités comme des monstres. Ils avaient une ville à eux, Orsinium. On la leur a détruite plusieurs fois, et ils l’ont reconstruite à chaque fois.',
      'Certains vivent dans des forteresses isolées, sous les ordres d’un chef. Ils prient Malacath, le dieu des gens que tout le monde rejette. Beaucoup d’autres se sont engagés dans la Légion, l’armée de l’Empire. Là-bas, on les respecte, et leurs forgerons sont parmi les meilleurs du monde.'
    ],
    table:
      'Si vous jouez un Orque, les gens vont d’abord voir ses muscles. Ils seront surpris s’il lit un contrat jusqu’au bout avant de le signer. Est-ce que ça le fait rire, ou est-ce qu’il en a assez ?'
  }
]

const BETES: readonly Peuple[] = [
  {
    nom: 'Les Khajiits',
    texte: [
      'Ils ressemblent à des chats et ils habitent Elsweyr, au sud. Le monde a deux lunes, et leur forme le jour de la naissance décide du corps qu’aura le bébé. La plupart sont grands comme des humains. Mais dans une même famille, un frère peut ressembler à un chat de gouttière et l’autre à un tigre.',
      'Beaucoup de Khajiits voyagent en caravane pour faire du commerce. On les accuse facilement de voler, et certaines villes les obligent encore à camper dehors.',
      'Il y a plus d’un siècle, les deux lunes ont disparu pendant deux ans. Le Thalmor a raconté que c’était lui qui les avait ramenées. Comme les lunes sont sacrées pour les Khajiits, beaucoup lui en sont encore reconnaissants. D’autres pensent qu’il a menti, mais c’est dangereux de le dire.'
    ],
    table:
      'Si vous jouez un Khajiit, vous pouvez le faire parler de lui en disant son nom au lieu de « je ». Beaucoup le font. Il connaît aussi le sucrelune, un sucre un peu magique qui accompagne leurs prières. L’Empire l’interdit, donc attendez-vous à ce que les gardes le fouillent.'
  },
  {
    nom: 'Les Argoniens',
    texte: [
      'Ils ressemblent à des lézards et ils habitent le Marais noir, au sud-est. Dans ce marais poussent de très vieux arbres, les Hist. Les Argoniens boivent leur sève, et ils disent que les arbres leur parlent.',
      'Pendant des siècles, des Elfes noirs sont venus les capturer pour en faire des esclaves. Au début de la Quatrième Ère, juste après l’explosion du volcan, les Argoniens ont attaqué Morrowind à leur tour. Ils en ont pris une partie.',
      'Tous n’ont pas grandi dans le marais. Certains sont nés dans un port à l’autre bout du continent, et ils n’ont jamais vu un Hist de leur vie.'
    ],
    table:
      'Si vous jouez un Argonien, il respire sous l’eau. Pensez à le rappeler à la table dès qu’il y a une rivière, parce que tout le monde va l’oublier. Demandez-vous aussi s’il a déjà entendu les Hist, et si ça lui manque.'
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
          Au marché d’une grande ville, un homme-chat vous vend un tapis, une femme-lézard marchande le prix du poisson, et derrière vous, un vieil elfe se plaint que c’était mieux il y a trois cents ans. Il y était. Dix grands peuples vivent à Tamriel, le continent où se passe la campagne, et votre personnage appartient à l’un d’eux. Voici comment chacun vit, et ce que les autres en pensent.
        </p>
        <p>
          Rien ne vous oblige à suivre le modèle. Vous pouvez très bien jouer un Haut-Elfe timide ou un Nordique frileux. Mais c’est bien de savoir à quoi les gens s’attendent quand ils le voient arriver.
        </p>
        <p>
          Chaque peuple donne aussi un petit avantage dans les règles. Pour voir lequel, allez sur la page <Link href="/regles/creation-personnage">Création de personnage</Link>.
        </p>
      </BookSection>

      <BookSection title="Ce qu’il faut savoir avant de choisir">
        <p>
          Presque tous ces peuples ont été marqués par la même guerre, alors commençons par là.
        </p>
        <p>
          Il y a une soixantaine d’années, l’Empire des humains s’est battu contre le Domaine aldmeri, le royaume des Hauts-Elfes. On appelle cette guerre la Grande Guerre. Le Domaine est gouverné par le Thalmor, un parti qui pense que les elfes devraient commander tout le monde.
        </p>
        <p>
          L’Empire a failli perdre, et il a signé un traité de paix très dur. Depuis, il est interdit de prier Talos, un ancien empereur devenu un dieu. Beaucoup de gens le font quand même, en cachette.
        </p>
      </BookSection>

      <BookSection title="Les quatre peuples humains">
        <Peuples liste={HUMAINS} />
      </BookSection>

      <BookSection title="Les quatre peuples elfes">
        <p>
          Chaque peuple elfe a deux noms. Le premier est celui que tout le monde utilise, le second est celui qu’ils se donnent dans leur langue.
        </p>
        <Peuples liste={ELFES} />
      </BookSection>

      <BookSection title="Les Khajiits et les Argoniens">
        <Peuples liste={BETES} />
      </BookSection>

      <BookSection title="Qui commande à Tamriel">
        <BookHeading>L’Empire</BookHeading>
        <p>
          L’Empire est dirigé par un empereur, qui vit dans la capitale, la Cité impériale. Mais il ne décide pas de tout. S’il veut lever un impôt, par exemple, il lui faut l’accord du Conseil des Anciens, une assemblée de gens puissants. Et quand il n’y a plus d’empereur, c’est ce Conseil qui gouverne.
        </p>
        <p>
          La plupart des gens ne verront jamais l’empereur. Pour eux, l’Empire, c’est surtout le soldat fatigué qui garde le pont. Il fait partie de la Légion, l’armée impériale. Elle surveille les routes et les forts, et elle manque d’hommes.
        </p>
        <p>
          L’empereur a aussi ses gardes du corps, le Penitus Oculatus. Ils lui servent en même temps d’espions, donc ils évitent de se faire remarquer.
        </p>
        <BookHeading>Les deux écoles de mages</BookHeading>
        <p>
          Autrefois, les mages de l’Empire étaient réunis dans une seule guilde. Elle s’est séparée en deux au début de la Quatrième Ère, et les deux moitiés se détestent.
        </p>
        <p>
          La première s’appelle le Synode. Elle recherche les objets magiques et elle les garde pour elle. La seconde s’appelle le Collège des Murmures. Ses mages appellent des démons et réveillent des morts, et ça fait peur aux voisins. Quand un jeune mage est doué, les deux essaient de le recruter.
        </p>
        <BookHeading>Le Domaine aldmeri</BookHeading>
        <p>
          C’est le royaume des Hauts-Elfes, celui que gouverne le Thalmor. En plus de ses îles, il contrôle Val-Boisé, le pays des Elfes des bois, et il a beaucoup d’influence chez les Khajiits.
        </p>
        <p>
          Depuis le traité de paix, le Thalmor a le droit d’envoyer des justiciers dans l’Empire. Ce sont des soldats qui arrêtent ceux qui prient Talos. Ils en profitent parfois pour emmener d’autres gens, et les gardes de l’Empire ont l’ordre de les laisser faire.
        </p>
        <p>
          Le Thalmor a aussi des espions habillés comme tout le monde, qui écoutent et qui paient les bavards. Votre personnage en a peut-être croisé un sans le savoir.
        </p>
        <BookHeading>Les gens du coin</BookHeading>
        <p>
          Dans la vie de tous les jours, ceux qui comptent sont beaucoup plus proches. Il y a le percepteur qui passe chaque automne prendre l’impôt, et la capitaine du port qui décide quel bateau peut décharger.
        </p>
        <p>
          Il y a aussi des gens prêts à rendre service. Certaines prêtresses cachent un fugitif dans leur réserve, et certains passeurs font traverser la rivière sans demander les papiers. Si votre personnage a des ennuis, c’est chez eux qu’il faut aller.
        </p>
      </BookSection>

      <BookSection title="Le peuple disparu des Dwemers">
        <p>
          Un onzième peuple a vécu à Tamriel, et vous en entendrez beaucoup parler. Ce sont les Dwemers. On les appelle aussi les Nains, mais c’étaient des elfes de taille normale. Ils habitaient d’immenses villes sous la terre et ils savaient construire des machines que plus personne ne comprend.
        </p>
        <p>
          Un jour, il y a des milliers d’années, ils ont tous disparu au même moment. On n’a jamais su pourquoi. Leurs villes sont vides, mais leurs machines marchent encore, et certaines attaquent ceux qui entrent.
        </p>
        <p>
          Des pilleurs y descendent quand même, parce que le métal dwemer se vend très cher. L’Empire surveille ce commerce de près, alors il se fait surtout en cachette, et beaucoup de contrebandiers en vivent.
        </p>
      </BookSection>

      <BookSection title="Les dieux et les croyances">
        <BookHeading>Les Divins</BookHeading>
        <p>
          Ce sont les dieux qu’on prie dans l’Empire. Il y en avait neuf, et chacun s’occupait de quelque chose. Mara, par exemple, est la déesse de l’amour, et Arkay veille sur les morts. Le neuvième était Talos. Comme il est interdit de le prier, les prêtres n’en citent plus que huit.
        </p>
        <p>
          Les temples sont ouverts à tous. On y soigne les malades et on y enterre les morts. Si votre personnage est en fuite, il peut frapper à la porte. Il y trouvera presque toujours un lit et de la soupe.
        </p>
        <BookHeading>Les Princes daedriques</BookHeading>
        <p>
          Ils vivent dans un autre monde, Oblivion, avec toutes sortes de démons qu’on appelle des Daedra. Ils sont aussi puissants que des dieux. Contrairement aux Divins, ils répondent souvent quand on les appelle, mais ils demandent toujours quelque chose en échange.
        </p>
        <p>
          Les Elfes noirs et les Orques en prient certains ouvertement. Chez les autres peuples, c’est très mal vu. Si on trouve la statuette d’un Prince chez quelqu’un, ses voisins ne lui parlent plus.
        </p>
        <BookHeading>Ce que croit votre personnage</BookHeading>
        <p>
          Il peut prier les Divins, parler à ses ancêtres comme un Elfe noir, ou regarder les lunes comme un Khajiit. Il peut aussi ne croire à rien. Dans ce cas, demandez-vous ce qu’il fait la veille d’un combat, quand il a peur. Il a sûrement une petite habitude à lui.
        </p>
      </BookSection>

      <BookSection title="Les préjugés pendant la partie">
        <RuleBox label="Conseil" title="Parlez-en avant de commencer">
          <p>
            Les peuples de Tamriel se méfient les uns des autres, et vos personnages vont en souffrir de temps en temps. Avant la première séance, demandez à chacun ce qu’il accepte d’entendre à la table et ce qu’il préfère éviter.
          </p>
          <p>
            Pour montrer qu’un personnage est mal vu, vous n’avez pas besoin d’insultes. Une aubergiste lui fait payer sa chambre deux fois plus cher, ou un garde le fouille et laisse passer tous les autres. Les joueurs comprendront tout de suite.
          </p>
        </RuleBox>
      </BookSection>
    </BookPage>
  )
}
