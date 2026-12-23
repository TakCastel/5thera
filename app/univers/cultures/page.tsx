import Link from 'next/link'
import { BookHeading } from '@/components/BookHeading'
import { BookPage } from '@/components/BookPage'
import { BookSection } from '@/components/BookSection'
import { RuleBox } from '@/components/RuleBox'

export const metadata = { title: 'Peuples et cultures' }

interface Peuple {
  nom: string
  texte: readonly string[]
  table: string
}

const HUMAINS: readonly Peuple[] = [
  {
    nom: 'Les Impériaux',
    texte: [
      'À l’ouest de Cyrodiil, en Colovie, on devient fermier ou soldat. À l’est, le long du Niben, on ouvre un commerce ou on fait des études. Leurs ancêtres ont gouverné presque tout Tamriel et écrit la plupart de ses lois.',
      'Depuis la Grande Guerre, les Hauts-Elfes leur en imposent d’autres, et ça passe mal. Le traité de paix interdit de prier Talos, un empereur devenu dieu. Dans beaucoup de maisons, on attend que les voisins dorment et on sort l’amulette.'
    ],
    table:
      'Votre personnage sait lire un décret et trouver le bon greffier. Ne riez pas, ça sauvera le groupe un jour. Il a aussi un avis sur la guerre, et il s’énerve quand un étranger lui explique comment il fallait la gagner.'
  },
  {
    nom: 'Les Bretons',
    texte: [
      'Un très vieux sang elfe coule chez les gens de Hauteroche, et la magie leur vient facilement. Leur pays est plein de petites cours où tout le monde se connaît. Un titre ouvre les portes, même quand le toit du château fuit.',
      'À l’est, dans les montagnes de la Crevasse, vivent leurs cousins, les Crevassais. On les regarde de haut et on en a peur. Ils écoutent leurs propres sorciers. Certains ont pris les armes pour chasser les étrangers, et on les appelle les Parjures.'
    ],
    table:
      'Votre famille possède un blason, ou une dette, et probablement les deux. Vous avez grandi parmi des gens très polis. Quand on se moque de vous avec le sourire, vous le sentez tout de suite.'
  },
  {
    nom: 'Les Nordiques',
    texte: [
      'Leurs ancêtres sont venus en bateau d’Atmora, un continent du nord, et ils ont choisi le seul pays presque aussi froid, Bordeciel. Ils honorent leurs morts et obéissent à leur seigneur, le jarl. Une parole donnée se tient, même quand on la regrette.',
      'Ils disent que Talos était l’un des leurs. Quand l’Empire a interdit de le prier, les uns ont baissé la tête et les autres ont pris les armes. Des frères se sont battus l’un contre l’autre. Aux repas de famille, il reste des chaises vides.'
    ],
    table:
      'Pendant cette guerre civile, votre personnage a choisi un camp, ou son père a choisi pour lui. Lequel ? Est-ce qu’il referait le même choix aujourd’hui ?'
  },
  {
    nom: 'Les Rougegardes',
    texte: [
      'Leurs ancêtres étaient des guerriers de Yokuda. Ils ont traversé la mer et conquis Lenclume. Depuis des siècles, deux partis s’y disputent. Les Couronnes gardent les vieux usages, les Aïeux ont pris ceux du reste de Tamriel. Un mariage entre les deux occupe les conversations pendant dix ans.',
      'Un sujet les réconcilie. À la fin de la Grande Guerre, l’Empire a signé un traité qui donnait un morceau de leur pays aux Hauts-Elfes. Ils ont dit non, ils se sont battus seuls et ils ont gagné. Parlez-en dans une taverne et on vous offrira à boire.'
    ],
    table:
      'On vous a appris à entretenir une arme et à lui donner un nom. Vous pouvez adorer les Impériaux du groupe, mais vous n’avez pas oublié que leur empereur a lâché votre pays.'
  }
]

const ELFES: readonly Peuple[] = [
  {
    nom: 'Les Hauts-Elfes (Altmers)',
    texte: [
      'Ils vivent très longtemps et passent une bonne partie de ce temps à étudier. Dans l’Archipel de l’Automne, on connaît ses ancêtres sur vingt générations. On reprend aussi les invités sur leur grammaire, pour leur rendre service.',
      'Depuis le début de la Quatrième Ère, un parti autoritaire gouverne en leur nom, le Thalmor. Il tient des listes de suspects, et il les enferme le temps de leur apprendre à bien penser. Certains elfes ont fui, d’autres résistent. Beaucoup baissent simplement la voix quand un soldat passe dans la rue.'
    ],
    table:
      'Dans l’Empire, on prendra votre personnage pour un espion. S’il rentre chez lui, on le prendra pour un traître. À qui peut-il encore dire ce qu’il pense ?'
  },
  {
    nom: 'Les Elfes noirs (Dunmers)',
    texte: [
      'En Morrowind, on naît dans une Grande Maison. C’est une famille, et c’est aussi un parti. Redoran est aujourd’hui la plus puissante. Sadras a pris le siège de Hlaalu au conseil, et Hlaalu ne l’a pas avalé.',
      'Pendant des siècles, trois dieux vivants, le Tribunal, ont régné sur le pays. Puis ils ont perdu leurs pouvoirs et disparu. Le Nouveau Temple prie maintenant trois Princes daedriques, Azura, Boethia et Mephala. Les Cendrais, les nomades du pays, les prient depuis toujours et trouvent ça très drôle.',
      'Au début de cette ère, l’Année rouge a tout changé. Le volcan a explosé, et une partie du peuple vit depuis en exil. Chez ces exilés, toutes les cendres des ancêtres tiennent sur une étagère.'
    ],
    table:
      'Votre personnage a une Maison ou un clan. Il a surtout des ancêtres, et il leur parle. Que disent-ils des gens avec qui il voyage ?'
  },
  {
    nom: 'Les Elfes des bois (Bosmers)',
    texte: [
      'Leurs ancêtres ont prêté un serment, le Pacte vert. On ne blesse aucune plante de Val-Boisé. Alors ils mangent de la viande, et ils fabriquent leurs maisons et leurs outils en os et en cuir.',
      'Hors de la forêt, le serment devient plus souple. Chacun s’arrange avec sa conscience devant une miche de pain. Le Thalmor, le parti des Hauts-Elfes, gouverne leur province. Certains font avec. D’autres connaissent des sentiers où les patrouilles ne vont pas.'
    ],
    table:
      'Votre personnage a du mal avec l’odeur du bois qui brûle. Il a aussi remarqué que les autres arrêtent de manger quand il raconte les repas de son enfance. Il en dit moins, maintenant.'
  },
  {
    nom: 'Les Orques (Orsimers)',
    texte: [
      'Peu de gens le savent, mais les Orques sont des elfes. Pendant des siècles, on les a traités comme des monstres. On a rasé leur cité, Orsinium, plusieurs fois, et ils l’ont rebâtie à chaque fois.',
      'Certains vivent dans des forteresses isolées, sous les ordres d’un chef. Ils y suivent le code de Malacath, le dieu des bannis. Beaucoup d’autres se sont engagés dans la Légion. On y respecte leur courage, et on se bat pour porter une armure sortie de leurs forges.'
    ],
    table:
      'On embauche votre personnage pour ses épaules, et on le regarde bizarrement quand il lit le contrat jusqu’au bout. Est-ce que ça l’amuse encore ?'
  }
]

const BETES: readonly Peuple[] = [
  {
    nom: 'Les Khajiits',
    texte: [
      'Ce sont des félins, et les deux lunes décident de leur corps le jour de leur naissance. Dans la même famille, un frère ressemble à un chat de gouttière et l’autre peut porter un cavalier. Leurs caravanes vont partout. Dans certaines villes, on les fait encore camper devant les portes.',
      'Il y a plus d’un siècle, les lunes ont disparu pendant deux ans. Le Thalmor, le parti des Hauts-Elfes, a juré qu’il les avait ramenées. Beaucoup de Khajiits lui disent encore merci. Les autres ont des doutes, et on leur demande de les garder pour eux.'
    ],
    table:
      'Votre personnage peut dire son nom au lieu de « je », comme on le fait souvent chez lui. Il connaît depuis l’enfance le goût du sucrelune, un sucre magique qui accompagne les prières. Les gardes impériaux le confisquent. À chaque fouille, il faut tout leur réexpliquer.'
  },
  {
    nom: 'Les Argoniens',
    texte: [
      'Au cœur du Marais noir poussent les Hist, des arbres très anciens. Les Argoniens boivent leur sève et les arbres leur parlent, à leur manière. Pendant longtemps, des Maisons d’Elfes noirs sont venues les capturer pour en faire des esclaves.',
      'Au début de cette ère, ils ont repris leur terre et une partie de celle de leurs anciens maîtres. Tous n’ont pas grandi au marais. Certains sont nés dans un port, loin des arbres, et ils ne se sentent chez eux nulle part.'
    ],
    table:
      'Votre personnage respire sous l’eau. Tout le monde l’oubliera, alors rappelez-le le jour où il y aura une rivière. Et demandez-vous ce que les Hist représentent pour lui, surtout s’il ne les a jamais entendus.'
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
          Dix peuples se croisent sur les routes de Tamriel. Voici comment ils vivent, et ce qu’on dit d’eux dans leur
          dos. Votre Nordique a le droit d’être frileux et votre Haut-Elfe d’être timide. Sachez juste à quoi les gens
          s’attendent quand il pousse la porte.
        </p>
        <p>
          Pour les règles, allez à la page <Link href="/regles/creation-personnage">Création de personnage</Link>.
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
          Sur le papier, l’empereur décide de tout. En vrai, il a besoin du Conseil des Anciens pour lever un impôt. Et
          quand un empereur meurt ou perd la tête, le Conseil gouverne à sa place.
        </p>
        <p>
          La plupart des gens ne verront jamais l’un ni l’autre. Pour eux, l’Empire a la tête d’un légionnaire fatigué
          qui garde un pont. La Légion tient les forts et surveille les routes, et il lui faudrait deux fois plus de
          monde.
        </p>
        <p>
          On parle moins du Penitus Oculatus. Ce sont les gardes du corps de l’empereur, et aussi ses espions. Si vous
          en avez rencontré un, il ne vous l’a sans doute pas dit.
        </p>
        <p>
          Les mages avaient autrefois une seule guilde. Elle a éclaté au début de la Quatrième Ère, et ses deux moitiés
          se détestent. Le Synode collectionne les objets magiques et ne prête rien. Le Collège des Murmures appelle des
          démons et réveille des morts, ce qui fait jaser. Un jeune mage doué recevra deux invitations la même semaine.
        </p>
        <BookHeading>Le Domaine aldmeri</BookHeading>
        <p>
          L’État des Hauts-Elfes obéit au Thalmor, un parti convaincu que les elfes doivent gouverner tout le monde. Ses
          justiciers parcourent les villages impériaux à la recherche des fidèles de Talos. Ils en profitent pour
          emmener d’autres gens qui les intéressent, et la garde locale a l’ordre de regarder ailleurs.
        </p>
        <p>
          Ses espions, eux, voyagent habillés comme tout le monde. Ils lisent de vieilles archives et paient des
          bavards, puis ils écrivent à Alinor, la capitale. Que veut vraiment le Thalmor ? Même chez lui, on évite de
          poser la question.
        </p>
        <BookHeading>Ceux que l’on croise plus souvent</BookHeading>
        <p>
          Au village, le pouvoir a un visage qu’on connaît. Le percepteur passe à l’automne, et la capitaine du port
          décide si votre bateau décharge aujourd’hui ou dans trois jours.
        </p>
        <p>
          On sait aussi que la prêtresse de Mara cache parfois quelqu’un dans sa réserve, et qu’un certain passeur ne
          demande jamais les papiers. Le jour où vous aurez des ennuis, allez voir ces gens-là d’abord.
        </p>
      </BookSection>

      <BookSection title="Le peuple disparu des Dwemers">
        <p>
          On les appelle les Nains. C’étaient pourtant des elfes, aussi grands que vous. Ils vivaient sous terre, dans
          des villes immenses, et ils faisaient avec le métal et le son des choses que plus personne ne comprend. Ils ne
          priaient aucun dieu, ce qui choquait beaucoup les voisins.
        </p>
        <p>
          Un jour de la Première Ère, ils ont tous disparu au même instant. Leurs machines n’ont rien remarqué. Elles
          tournent encore, elles éclairent les couloirs vides et elles attaquent les visiteurs. Aucun forgeron n’a
          jamais réussi à en refaire une.
        </p>
        <p>
          Des pilleurs y descendent quand même. Le métal dwemer se vend au poids, et un plan lisible vaut une maison.
          L’Empire surveille ce commerce, alors on le fait la nuit, et beaucoup de contrebandiers en vivent.
        </p>
      </BookSection>

      <BookSection title="Croire">
        <p>
          Dans l’Empire, on prie les Divins. Ils étaient neuf. Depuis le traité de paix et l’interdiction de Talos, le
          prêtre en récite huit, et certains soirs il s’arrête un peu trop longtemps à la fin.
        </p>
        <p>
          Les temples sont ouverts à tout le monde. On y soigne les malades et on y enterre les morts. Si vous êtes en
          fuite, frappez chez les prêtres de Mara, d’Arkay ou de Stendarr. Il y a presque toujours un lit et une soupe.
        </p>
        <p>
          Les Princes daedriques vivent dans un autre monde, Oblivion, au milieu des Daedra. Ils sont aussi puissants
          que des dieux et beaucoup plus bavards. Quand on les appelle, ils répondent. Ensuite, ils demandent quelque
          chose.
        </p>
        <p>
          Les Elfes noirs et les Orques en honorent certains au grand jour. Ailleurs, on se cache. Une statuette trouvée
          sous un plancher, et toute la rue change de trottoir.
        </p>
        <p>
          D’autres se passent de temple. Un Elfe noir demande conseil à ses ancêtres devant leur tombeau, et un Khajiit
          regarde les lunes. Votre personnage jure peut-être qu’il ne croit à rien. Observez-le la veille d’un combat,
          il a sûrement un petit geste à lui.
        </p>
        <RuleBox label="Conseil" title="Jouer les préjugés">
          <p>
            Les peuples de Tamriel se méfient les uns des autres, et la campagne s’en sert. Parlez-en avant de
            commencer. Chacun dit ce qu’il accepte d’entendre autour de la table et ce qu’il préfère éviter.
          </p>
          <p>
            Pas besoin d’insultes. Une aubergiste double le prix, ou un garde fouille une seule personne du groupe, et
            tout le monde a compris.
          </p>
        </RuleBox>
      </BookSection>
    </BookPage>
  )
}
