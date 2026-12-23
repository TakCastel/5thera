import { BookHeading } from '@/components/BookHeading'
import { BookPage } from '@/components/BookPage'
import { BookSection } from '@/components/BookSection'
import { RuleBox } from '@/components/RuleBox'

export const metadata = { title: 'Histoire' }

interface Evenement {
  date: string
  titre: string
  texte: string
}

const DEBUTS: readonly Evenement[] = [
  {
    date: 'Ère mérethique',
    titre: 'Les voiles venues du nord',
    texte:
      'Les Aldmers, les ancêtres de tous les elfes, débarquent à Tamriel. Avec le temps, leurs familles s’éloignent et deviennent des peuples différents. Bien plus tard, des bateaux arrivent par le nord. Le chef Ysgramor amène ses hommes d’Atmora, un continent pris par les glaces. Les Nordiques descendent d’eux.'
  },
  {
    date: '1E 242 à 243',
    titre: 'La révolte d’Alessia',
    texte:
      'En Cyrodiil, les Ayléides sont les maîtres et les humains sont leurs esclaves. Une esclave, Alessia, soulève les siens. Ils prennent la capitale des elfes, autour de la Tour d’Or Blanc, et fondent le premier empire des hommes.'
  },
  {
    date: 'Vers 1E 700',
    titre: 'La bataille du Mont Écarlate',
    texte:
      'Au pied d’un volcan de Morrowind, deux peuples elfes se font la guerre. Les Dwemers vivent sous terre et construisent des machines. Les Chimers sont leurs voisins. En pleine bataille, tous les Dwemers disparaissent d’un coup, et personne n’a jamais compris comment. Les Chimers, eux, deviennent les Elfes noirs. Les savants se disputent encore sur la date, à trente ans près.'
  },
  {
    date: '1E 2703',
    titre: 'Reman Cyrodiil',
    texte:
      'Une armée débarque d’Akavir, un continent lointain à l’est. Reman l’arrête et fonde le deuxième empire. Sa famille règne deux siècles. En 1E 2920, un assassin tue le dernier de la lignée.'
  }
]

const EMPIRE: readonly Evenement[] = [
  {
    date: 'Vers 2E 582',
    titre: 'La guerre des trois bannières',
    texte:
      'Le trône impérial est vide et trois alliances se battent pour le prendre. Les Hauts-Elfes mènent la première, qui s’appelle déjà le Domaine aldmeri. L’Alliance de Daguefilante réunit les Bretons, les Orques et les Rougegardes. La troisième rassemble les Nordiques, les Elfes noirs et les Argoniens. Elles se battent pendant des années et aucune ne gagne vraiment.'
  },
  {
    date: '2E 896',
    titre: 'Tiber Septim unifie Tamriel',
    texte:
      'Le général Talos a pris la couronne et le nom de Tiber Septim. Seuls les Hauts-Elfes lui résistent encore. Il envoie contre eux le Numidium, un colosse de métal construit par les Dwemers, et ils se rendent. Tamriel n’a plus qu’un maître et la Troisième Ère commence. Après sa mort, le peuple le prie comme un dieu.'
  },
  {
    date: '3E 417',
    titre: 'La Distorsion de l’Ouest',
    texte:
      'Autour de la baie d’Iliaque, on se couche un soir entouré de dizaines de petits royaumes. Au réveil, il n’en reste qu’une poignée. Les témoins racontent tous une histoire différente, et les archives leur donnent raison à tous.'
  },
  {
    date: '3E 427',
    titre: 'Le Nérévarine',
    texte:
      'En Morrowind, un étranger descend d’un bateau de prisonniers. On finit par reconnaître en lui Nérévar, un héros mort depuis des milliers d’années et revenu au monde. Une menace grandissait sous le Mont Écarlate, et il y met fin.'
  },
  {
    date: '3E 433',
    titre: 'La crise d’Oblivion',
    texte:
      'L’empereur et ses héritiers sont assassinés. Des portes de feu s’ouvrent partout sur Oblivion, le monde des Daedra, et des démons envahissent les villes. Martin, un fils caché de l’empereur, réussit à refermer les portes et y laisse la vie. La lignée de Tiber Septim s’éteint avec lui, et la Troisième Ère aussi.'
  }
]

const QUATRIEME: readonly Evenement[] = [
  {
    date: '4E 5',
    titre: 'L’Année rouge',
    texte:
      'Le Mont Écarlate explose et Morrowind disparaît sous la cendre. Peu après, les Argoniens envahissent le sud du pays. Des milliers d’Elfes noirs prennent la route avec ce qu’ils peuvent porter. Ils se réfugient en Bordeciel et à Solstheim, une île du nord.'
  },
  {
    date: '4E 22',
    titre: 'Le Thalmor prend l’Archipel',
    texte:
      'Chez les Hauts-Elfes, un parti jure qu’il a mis fin à la crise d’Oblivion à lui tout seul. C’est le Thalmor. Les gens le croient, alors il écarte ses rivaux, prend le pouvoir et rebaptise les îles Alinor. En 4E 29, il prend aussi Val-Boisé, le pays des Elfes des bois. Le Domaine aldmeri est de retour.'
  },
  {
    date: '4E 98 à 100',
    titre: 'Les nuits sans lunes',
    texte:
      'Un soir, les deux lunes ne se lèvent pas. Le ciel reste vide pendant deux ans. Quand elles reviennent, le Thalmor annonce qu’il les a ramenées. Les Khajiits vénèrent les lunes, et beaucoup remercient encore le Thalmor. Personne ne sait ce qui s’est vraiment passé.'
  },
  {
    date: '4E 171 à 175',
    titre: 'La Grande Guerre',
    texte:
      'Le Domaine envahit Lenclume et Cyrodiil, et la Cité impériale tombe. L’empereur Titus Mede II la reprend à la bataille de l’Anneau Rouge, mais son armée est épuisée. Il signe alors la paix, le Traité de l’Or Blanc. Prier Talos devient un crime, les justiciers du Thalmor entrent dans l’Empire, et le sud de Lenclume est donné au Domaine.'
  },
  {
    date: '4E 180',
    titre: 'Lenclume seule',
    texte:
      'Les Rougegardes ont refusé le traité et l’Empire les a lâchés. Ils se battent cinq ans de plus, tout seuls. Le Domaine finit par remballer ses tentes et rentrer chez lui.'
  },
  {
    date: '4E 201',
    titre: 'Le retour des dragons',
    texte:
      'Bordeciel est en pleine guerre civile. Les Sombrages, des rebelles nordiques, veulent quitter l’Empire. Un matin, un dragon passe au-dessus des montagnes. On les croyait tous morts. Un héros se lève pour les combattre, et on l’appelle l’Enfant de dragon.'
  },
  {
    date: 'Aujourd’hui',
    titre: 'La fin d’une ère',
    texte:
      'Quelques décennies ont passé. Les astrologues annoncent que la Cinquième Ère arrive. Demandez-leur ce qui va la faire commencer, et ils se disputeront jusqu’à la nuit.'
  }
]

function Chronologie({ liste }: { liste: readonly Evenement[] }) {
  return (
    <div className="table-wrap">
      <table className="stat-table">
        <thead>
          <tr>
            <th>Date</th>
            <th>Événement</th>
          </tr>
        </thead>
        <tbody>
          {liste.map((e) => (
            <tr key={e.titre}>
              <td className="whitespace-nowrap">{e.date}</td>
              <td>
                <strong>{e.titre}.</strong> {e.texte}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default function Page() {
  return (
    <BookPage>
      <h1 className="page-title">Histoire</h1>

      <BookSection>
        <p>
          À Tamriel, on compte les années par ères. « 4E 201 » veut dire l’an 201 de la Quatrième Ère. Quand un
          événement secoue tout le continent, on change d’ère et on recommence à compter. La mort d’un empereur sans
          héritier a déjà suffi.
        </p>
        <p>
          Pas besoin d’apprendre les dates. Lisez comme on écoute un grand-père, et retenez ce qui est arrivé à votre
          peuple.
        </p>
      </BookSection>

      <BookSection title="Les commencements">
        <p>
          Les elfes étaient là les premiers. Ils ont bâti des tours blanches et régné sur le continent. Les humains sont
          arrivés par le nord, et beaucoup ont fini esclaves. À l’école du temple, les petits Impériaux apprennent
          encore la chanson d’Alessia, l’esclave qui renversa ses maîtres. Les petits elfes en apprennent une autre.
        </p>
        <Chronologie liste={DEBUTS} />
      </BookSection>

      <BookSection title="Le temps des empereurs">
        <p>
          Pendant presque toute la Deuxième Ère, les prétendants au trône se succèdent et aucun ne tient. Puis arrive
          Tiber Septim. Sa famille va gouverner tout le continent pendant quatre siècles.
        </p>
        <p>
          Quand un vieux soupire « ah, du temps de l’Empire », il parle de cette époque. Il ne l’a pas connue, et son
          père non plus.
        </p>
        <Chronologie liste={EMPIRE} />
      </BookSection>

      <BookSection title="La Quatrième Ère">
        <p>
          Votre famille a traversé cette époque, et elle y a laissé des plumes. L’Empire a perdu ses empereurs, puis ses
          provinces l’une après l’autre. Pendant ce temps, les Hauts-Elfes du Thalmor agrandissaient leur Domaine.
        </p>
        <p>
          La guerre entre les deux a duré quatre ans. Ils sont en paix depuis une soixantaine d’années, et presque
          personne ne l’a digéré.
        </p>
        <Chronologie liste={QUATRIEME} />
      </BookSection>

      <BookSection title="Les souvenirs de votre personnage">
        <p>
          Quel âge avez-vous ? Les Hauts-Elfes et les Elfes noirs vivent plusieurs siècles. Votre personnage a peut-être
          tenu une lance pendant la Grande Guerre, ou couru sous la cendre de l’Année rouge.
        </p>
        <p>
          Un humain de quarante ans n’a rien vu de tout ça. Mais à table, il a entendu son grand-père raconter cent fois
          les mêmes batailles, et devenir tout rouge au nom de certains généraux.
        </p>
        <p>
          Qu’est-ce que votre famille a perdu pendant la guerre, et à qui en veut-elle ? Que faites-vous si le voyageur
          assis en face de vous porte une amulette de Talos ? Et si ça recommençait demain, quelle armée viendrait
          frapper à votre porte ?
        </p>
        <p>
          Vous n’avez rien à écrire. Pensez-y en faisant la vaisselle, avant la première séance.
        </p>
      </BookSection>

      <BookSection title="Ceux qui ont voulu quitter Nirn">
        <p>
          On ne vous a pas appris ce chapitre à l’école. Les gens qui s’y intéressent passent pour des rêveurs, et on
          leur demande gentiment s’ils ont un vrai métier. Si votre personnage a choisi le Savoir « ciel et étoiles » ou
          « histoire elfique », il connaît ces histoires. Qu’il les raconte aux autres un soir, au coin du feu.
        </p>
        <BookHeading>Les Oiseaux du soleil</BookHeading>
        <p>
          Ça commence à l’Ère mérethique, avant les royaumes des hommes. Des explorateurs aldmers veulent rejoindre
          Aetherius, le pays de lumière d’où vient la magie. Ils se donnent un nom, les Oiseaux du soleil, et ils
          appellent leurs navires pareil.
        </p>
        <p>
          Ils sont partis plusieurs fois. Chaque voyage coûtait plus de magie que le précédent, et les réserves
          fondaient. Un jour, il n’y a plus eu de départ.
        </p>
        <BookHeading>Les Mananautes impériaux</BookHeading>
        <p>
          Des milliers d’années plus tard, les empereurs Reman reprennent l’idée et fondent l’ordre des Mananautes. Leur
          dynastie s’éteint, mais l’ordre continue sans elle, de plus en plus discret, jusqu’à la fin de la Troisième
          Ère.
        </p>
        <p>
          Entre notre monde et les étoiles s’étend le Vide, tout noir, et l’esprit d’un mortel le supporte très mal. Les
          Mananautes s’y habituaient par étapes. Ils séjournaient dans de petits mondes intermédiaires, où une porte
          peut être ouverte et fermée en même temps.
        </p>
        <p>
          Certains sont rentrés très changés. Ils s’asseyaient à table et leurs enfants ne les reconnaissaient plus.
          Puis l’argent a manqué, et l’ordre a fermé ses portes.
        </p>
        <BookHeading>Les Dwemers</BookHeading>
        <p>
          Les Dwemers avaient eux aussi des navires volants, et on en a retrouvé des morceaux. Jusqu’où montaient-ils ?
          Il faudrait le demander à un Dwemer.
        </p>
        <RuleBox label="Apocryphe" title="Contes de taverne">
          <p>
            Dans le port de Stros M’Kai, une île de Lenclume, on vous parlera du capitaine Cyrus. Il aurait conduit son
            bateau jusqu’à Masser, la grande lune, en le soulevant avec des outres pleines de gaz. Il avait acheté ce
            gaz aux Sloads, un peuple de sorciers des mers du sud. À la deuxième tournée, on ajoute une tempête.
          </p>
          <p>
            Des livres interdits parlent du « Landfall », le jour où plus personne ne pourra vivre sur Nirn. Les temples
            les brûlent quand ils en trouvent. Chez les libraires, le prix a triplé.
          </p>
        </RuleBox>
      </BookSection>
    </BookPage>
  )
}
