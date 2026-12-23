import Link from 'next/link'
import { BookHeading } from '@/components/BookHeading'
import { BookPage } from '@/components/BookPage'
import { BookSection } from '@/components/BookSection'
import { RuleBox } from '@/components/RuleBox'

export const metadata = { title: 'Peuples et cultures' }

interface Peuple {
  nom: string
  texte: string
  table: string
}

const HUMAINS: readonly Peuple[] = [
  {
    nom: 'Les Impériaux',
    texte:
      'Ils habitent Cyrodiil, au centre du continent. En Colovie, à l’ouest, on devient fermier ou soldat, tandis que sur les rives du Niben, à l’est, on fait du commerce et des études. Comme leurs ancêtres ont gouverné presque tout Tamriel, ce sont eux qui ont écrit la plupart des lois que l’on y applique encore. Depuis la Grande Guerre, ils doivent en accepter qui viennent d’ailleurs, et ils le vivent mal. Beaucoup continuent de prier Talos en cachette. Ce dieu était autrefois un empereur, et le traité de paix signé avec les Hauts-Elfes a interdit son culte.',
    table:
      'Votre personnage sait remplir un formulaire et trouver le bon guichet, ce qui rendra service au groupe plus souvent que vous ne le pensez. Il a sûrement aussi un avis sur la guerre, et il s’énerve quand un étranger lui explique comment on aurait pu la gagner.'
  },
  {
    nom: 'Les Bretons',
    texte:
      'Les habitants de Hauteroche ont du sang elfique dans les veines, un sang très ancien, et la magie leur vient plus facilement qu’aux autres humains. Leur pays est divisé en une quantité de petites cours où tout le monde se connaît et où un titre compte beaucoup. Dans la Crevasse, les montagnes de l’est, vivent leurs cousins, les Crevassais, que l’on regarde de haut et dont on a peur. Ceux-là suivent leurs propres sorciers. Certains ont pris les armes pour chasser les étrangers de leurs terres, et on les appelle les Parjures.',
    table:
      'Il y a sans doute un blason dans votre famille, ou une dette, et souvent les deux, parce qu’un titre coûte cher à tenir. Votre personnage a grandi au milieu de gens très polis, et il devine quand on se moque de lui avec le sourire.'
  },
  {
    nom: 'Les Nordiques',
    texte:
      'Leurs ancêtres sont venus d’Atmora, un continent du nord, et ils se sont installés en Bordeciel. Ils honorent leurs morts, ils obéissent au jarl, le seigneur de leur région, et ils tiennent parole même quand cela leur coûte cher. Talos était l’un des leurs, à ce qu’ils disent. Lorsque l’Empire a accepté d’interdire son culte, certains ont obéi pour préserver la paix et d’autres ont pris les armes. On a vu des frères se battre l’un contre l’autre, et les repas de famille s’en ressentent encore.',
    table:
      'Pendant cette guerre civile, votre personnage a choisi un camp, ou bien son père a choisi pour lui. Décidez lequel, et voyez s’il pense toujours que c’était le bon.'
  },
  {
    nom: 'Les Rougegardes',
    texte:
      'Ils descendent d’un peuple de guerriers qui a quitté Yokuda par la mer et conquis Lenclume. Deux grands partis se disputent le pays depuis des siècles. Les Couronnes conservent les anciens usages, alors que les Aïeux ont adopté plus volontiers ceux du reste de Tamriel. Ils se marient rarement entre eux et ne s’entendent presque sur rien. Un sujet les réunit pourtant, et il suffit de l’aborder pour que toute une salle vous donne raison. À la fin de la Grande Guerre, l’Empire a signé un traité qui abandonnait une partie de leur pays aux Hauts-Elfes. Ils l’ont refusé, ils ont continué à se battre seuls, et ils ont gagné.',
    table:
      'On vous a appris à respecter une arme, à l’entretenir et à lui donner un nom. Quant aux Impériaux du groupe, votre personnage peut bien les aimer, il n’oublie pas pour autant que leur empereur a abandonné Lenclume.'
  }
]

const ELFES: readonly Peuple[] = [
  {
    nom: 'Les Hauts-Elfes (Altmers)',
    texte:
      'Ils vivent très longtemps et consacrent une bonne partie de ce temps à étudier. Dans l’Archipel de l’Automne, on note tout, on connaît ses ancêtres sur vingt générations, et l’on reprend volontiers un invité sur sa grammaire. Un parti autoritaire, le Thalmor, gouverne en leur nom depuis le début de la Quatrième Ère. Il tient des listes de suspects, et il les envoie dans des lieux de rééducation. Il existe donc aussi des exilés et des opposants, ainsi que beaucoup de gens ordinaires qui baissent la voix quand un uniforme passe dans la rue.',
    table:
      'Partout dans l’Empire, on prendra votre personnage pour un espion. S’il rentrait chez lui après avoir vécu parmi les humains, on le prendrait sans doute pour un traître. Demandez-vous à qui il peut encore dire ce qu’il pense.'
  },
  {
    nom: 'Les Elfes noirs (Dunmers)',
    texte:
      'En Morrowind, tout passe par les Grandes Maisons, qui sont à la fois des familles et des partis. Redoran est aujourd’hui la plus puissante, et Sadras a pris au conseil la place de Hlaalu. Pendant des siècles, on y a prié le Tribunal, trois dieux vivants qui régnaient sur le pays, mais ils ont perdu leur pouvoir et disparu. Le Nouveau Temple honore à présent trois Princes daedriques, Azura, Boethia et Mephala. Cela fait sourire les Cendrais, les nomades du pays, puisqu’ils n’ont jamais prié personne d’autre. Depuis l’Année rouge, quand le grand volcan du pays a explosé, une partie du peuple vit en exil, dans des quartiers où l’on garde les cendres de la famille sur une étagère.',
    table:
      'Votre personnage appartient à une Maison ou à un clan. Il a surtout des ancêtres, à qui il parle, et il se demande parfois ce qu’ils penseraient des gens avec qui il voyage.'
  },
  {
    nom: 'Les Elfes des bois (Bosmers)',
    texte:
      'Un serment très ancien, le Pacte vert, leur interdit de blesser les plantes de Val-Boisé. Ils se nourrissent donc de viande, et ils fabriquent leurs maisons et leurs outils avec de l’os, du cuir et tout ce qui a déjà vécu. Hors de la forêt, le serment ne s’applique plus vraiment, et chacun s’arrange avec sa conscience devant une miche de pain. Leur province est gouvernée par le Thalmor, le parti des Hauts-Elfes. Certains s’en accommodent, et d’autres connaissent des sentiers où les patrouilles ne vont pas.',
    table:
      'Votre personnage a du mal à s’habituer à l’odeur du bois qui brûle. Il a aussi remarqué que les autres le regardent bizarrement lorsqu’il raconte les repas de son enfance, alors il a appris à en dire moins.'
  },
  {
    nom: 'Les Orques (Orsimers)',
    texte:
      'On l’oublie souvent, mais les Orques sont d’origine elfique. Les autres peuples les ont traités en monstres pendant des siècles, et leur cité, Orsinium, a été rasée puis rebâtie plusieurs fois. Une partie d’entre eux vit dans des forteresses isolées, où un chef commande et où l’on suit le code de Malacath, le dieu des bannis. Beaucoup d’autres se sont engagés dans la Légion. On y apprécie leur courage et plus encore leurs forgerons, dont les armures sont très demandées.',
    table:
      'On engage votre personnage pour sa carrure, et l’on est surpris de le voir lire le contrat jusqu’au bout. Il a pu prendre l’habitude d’en jouer, ou bien en avoir assez depuis longtemps.'
  }
]

const BETES: readonly Peuple[] = [
  {
    nom: 'Les Khajiits',
    texte:
      'Ce sont des félins, et la phase des deux lunes au moment de leur naissance décide de leur apparence. Dans une même famille, on peut trouver un enfant semblable à un chat domestique et un autre assez grand pour porter un cavalier. Leurs caravanes parcourent tout le continent, bien que certaines villes les obligent encore à camper devant les portes. Il y a plus d’un siècle, les deux lunes ont disparu du ciel pendant deux ans, et le Thalmor, le parti des Hauts-Elfes, a prétendu les avoir fait revenir. Beaucoup de Khajiits l’ont cru et lui en sont reconnaissants. D’autres doutent de cette histoire, et leurs voisins le leur reprochent.',
    table:
      'Votre personnage peut parler de lui en disant son nom au lieu de « je », comme on le fait souvent chez lui. Le sucrelune, un sucre aux effets magiques tiré d’une canne de son pays, fait partie de ses prières depuis l’enfance. Les gardes impériaux y voient une marchandise interdite, et il faut le leur expliquer à chaque fouille.'
  },
  {
    nom: 'Les Argoniens',
    texte:
      'Leur vie est liée aux Hist, les arbres anciens du Marais noir, dont ils boivent la sève et qui leur parlent à leur manière. Des Maisons d’Elfes noirs les ont longtemps capturés pour en faire des esclaves. Au début de cette ère, ils ont repris leur terre et occupé une partie de celle de leurs anciens maîtres. Tous n’ont pas grandi au marais. Ceux qui sont nés dans un port ou sur un domaine, loin des arbres, disent qu’ils ne se sentent chez eux nulle part.',
    table:
      'Votre personnage respire sous l’eau, et vous serez souvent le seul à vous en souvenir au moment où cela pourrait servir. Réfléchissez à ce que les Hist représentent pour lui, surtout s’il ne les a jamais entendus.'
  }
]

function Peuples({ liste }: { liste: readonly Peuple[] }) {
  return (
    <>
      {liste.map((p) => (
        <div key={p.nom}>
          <BookHeading>{p.nom}</BookHeading>
          <p>{p.texte}</p>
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
          Voici les dix peuples que l’on rencontre partout à Tamriel, avec leur façon de vivre et la réputation qu’on leur
          fait. Une réputation n’oblige à rien, et votre personnage peut très bien être un Nordique frileux ou un Haut-Elfe
          timide. Il est tout de même utile de savoir ce que les autres attendent de lui quand il entre quelque part. Les
          règles, elles, se trouvent dans la page <Link href="/regles/creation-personnage">Création de personnage</Link>.
        </p>
      </BookSection>

      <BookSection title="Les peuples humains">
        <Peuples liste={HUMAINS} />
      </BookSection>

      <BookSection title="Les peuples elfiques">
        <Peuples liste={ELFES} />
      </BookSection>

      <BookSection title="Khajiits et Argoniens">
        <Peuples liste={BETES} />
      </BookSection>

      <BookSection title="Ceux qui ont le pouvoir">
        <BookHeading>L’Empire</BookHeading>
        <p>
          En principe, l’empereur décide. En pratique, il partage le travail avec le Conseil des Anciens, qui vote les impôts
          et gouverne à sa place chaque fois que le trône vacille. Pour la plupart des sujets, l’Empire a surtout le visage
          d’un soldat de la Légion. C’est elle qui tient les forts et surveille les routes, avec beaucoup moins d’hommes qu’il
          n’en faudrait. Il existe un autre corps dont on parle moins volontiers, le Penitus Oculatus. Ses agents protègent
          l’empereur et se renseignent sur ceux qui pourraient lui vouloir du mal.
        </p>
        <p>
          Les mages, autrefois réunis dans une seule guilde, se sont divisés au début de la Quatrième Ère. Il en est sorti deux
          institutions rivales, le Synode et le Collège des Murmures, qui se disputent depuis les faveurs du Conseil. Le Synode
          s’intéresse aux artefacts et les accumule. Le Collège pratique plus ouvertement la conjuration et la nécromancie, ce
          qui lui vaut une réputation inquiétante. Un jeune mage doué sera approché par les deux et devra choisir.
        </p>
        <BookHeading>Le Domaine aldmeri</BookHeading>
        <p>
          C’est l’État des Hauts-Elfes, et il est dirigé par le Thalmor, un parti convaincu que les Elfes doivent gouverner les autres peuples. Ses agents, les justiciers et les justicières, parcourent les villages impériaux pour faire respecter l’interdiction de prier Talos, et ils en profitent pour arrêter d’autres gens qui les intéressent. Les autorités locales ont ordre de les laisser faire. D’autres agents travaillent plus discrètement. Ils fouillent les archives, paient des informateurs et envoient leurs rapports sous pli cacheté. Personne ne sait bien ce que le Thalmor veut à long terme, et ses propres sujets évitent d’en parler.
        </p>
        <BookHeading>Ceux que l’on croise plus souvent</BookHeading>
        <p>
          La plupart des habitants de Tamriel n’ont jamais vu un conseiller impérial et n’en souffrent pas. Le pouvoir, pour
          eux, c’est le percepteur qui passe à l’automne ou le capitaine du port qui décide si le bateau peut décharger. Ils
          savent aussi que la prêtresse de Mara cache parfois des gens dans sa réserve, et qu’un certain passeur ne demande
          jamais les papiers. Pensez à eux quand votre groupe aura besoin d’aide.
        </p>
      </BookSection>

      <BookSection title="Ceux qui ne sont plus là : les Dwemers">
        <p>
          On les appelle souvent les Nains, et l’on se trompe, puisqu’il s’agissait d’Elfes de taille ordinaire. Ils vivaient
          sous terre dans des villes immenses. Ils travaillaient le métal et le son avec un grand savoir,
          et ils se passaient fort bien des dieux, ce qui choquait leurs voisins. Puis, un jour de la Première Ère, tout le
          peuple a disparu en un instant. Leurs machines, elles, ont continué de tourner. Elles éclairent encore
          les couloirs et les défendent contre tous ceux qui voudraient entrer, et personne n’a su en refaire de semblables.
        </p>
        <p>
          Cela n’a jamais découragé les pilleurs. Le métal dwemer se vend au poids, et un plan lisible rapporte bien davantage.
          L’Empire surveille ce commerce de près, de sorte qu’il se fait surtout la nuit et qu’il fait vivre un grand
          nombre de contrebandiers.
        </p>
      </BookSection>

      <BookSection title="Croire">
        <p>
          La religion officielle de l’Empire est celle des Divins. Il y en avait neuf, et il n’en reste officiellement que huit, depuis que le traité de paix avec le Domaine interdit de prier Talos. Leurs temples sont ouverts à tous. On y soigne les malades et on y enterre les morts, et un personnage en fuite trouvera presque toujours un lit et une soupe chez les prêtres de Mara, d’Arkay ou de Stendarr.
        </p>
        <p>
          Les Princes daedriques sont des êtres aussi puissants que des dieux, mais plus dangereux. Ils vivent en Oblivion, un autre monde peuplé de Daedra, ils répondent quand on les appelle, et ils demandent presque toujours quelque chose en échange. Les Elfes noirs et les Orques en honorent certains au grand jour. Ailleurs, on s’en cache, et une statuette retrouvée sous un plancher suffit à ruiner la réputation d’une famille.
        </p>
        <p>
          Enfin, tout le monde ne prie pas dans un temple. Un Elfe noir demande conseil à ses ancêtres devant leur tombeau, un
          Khajiit lève les yeux vers les lunes, et un Argonien écoute son arbre. Votre personnage a probablement gardé une
          habitude de ce genre, même s’il prétend ne croire à rien.
        </p>
        <RuleBox label="Conseil" title="Jouer les préjugés">
          <p>
            Les peuples de Tamriel se méfient beaucoup les uns des autres, et la campagne s’en sert. Parlez-en avant de
            commencer, pour savoir ce que chacun accepte d’entendre à la table et ce qu’il préfère éviter. Vous n’avez pas
            besoin d’insultes pour faire sentir la chose. Une aubergiste qui double le prix ou un garde qui ne fouille qu’une
            seule personne du groupe suffisent largement.
          </p>
        </RuleBox>
      </BookSection>
    </BookPage>
  )
}
