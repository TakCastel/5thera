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
    titre: 'Les Elfes, puis les hommes',
    texte:
      'Les Aldmers s’installent à Tamriel et leurs descendants deviennent les peuples elfiques. Plus tard, les hommes d’Atmora débarquent au nord avec Ysgramor.'
  },
  {
    date: '1E 242 à 243',
    titre: 'La révolte d’Alessia',
    texte: 'Les esclaves humains renversent les Ayléides et prennent la Tour d’Or Blanc. Le premier empire des hommes commence là.'
  },
  {
    date: 'Vers 1E 700',
    titre: 'La bataille du Mont Écarlate',
    texte:
      'La guerre entre Dwemers et Chimers se termine par la disparition de tous les Dwemers, d’un coup et sans explication. Selon les sources, la date varie d’une trentaine d’années. Les Chimers deviennent les Elfes noirs.'
  },
  {
    date: '1E 2703',
    titre: 'Reman Cyrodiil',
    texte: 'Reman arrête une invasion venue d’Akavir et fonde le deuxième empire. Sa dynastie s’éteint en 1E 2920, assassinée.'
  }
]

const EMPIRE: readonly Evenement[] = [
  {
    date: 'Vers 2E 582',
    titre: 'La guerre des trois bannières',
    texte:
      'Le trône est vide. Trois alliances se le disputent, dont le premier Domaine aldmeri et l’Alliance de Daguefilante.'
  },
  {
    date: '2E 896',
    titre: 'Tiber Septim unifie Tamriel',
    texte:
      'Le général Talos devient l’empereur Tiber Septim. Il soumet les Hauts-Elfes grâce à un colosse dwemer, le Numidium, et ouvre la Troisième Ère. Après sa mort, on le prie sous le nom de Talos.'
  },
  {
    date: '3E 417',
    titre: 'La Distorsion de l’Ouest',
    texte:
      'Dans la baie d’Iliaque, des dizaines de petits royaumes se retrouvent d’un coup réunis en quelques grands. Les témoins donnent des récits incompatibles, et les archives leur donnent raison à tous.'
  },
  {
    date: '3E 427',
    titre: 'Le Nérévarine',
    texte: 'En Morrowind, un étranger reconnu comme le héros Nérévar réincarné met fin à la menace du Mont Écarlate.'
  },
  {
    date: '3E 433',
    titre: 'La crise d’Oblivion',
    texte:
      'L’empereur et ses héritiers sont assassinés et des portes d’Oblivion s’ouvrent partout. Martin Septim les referme en y laissant la vie. La dynastie s’arrête, la Troisième Ère aussi.'
  }
]

const QUATRIEME: readonly Evenement[] = [
  {
    date: '4E 5',
    titre: 'L’Année rouge',
    texte:
      'Le Mont Écarlate explose et ravage Morrowind. Les Argoniens envahissent le sud de la province peu après. Les réfugiés elfes noirs partent vers Solstheim et Bordeciel.'
  },
  {
    date: '4E 22',
    titre: 'Le Thalmor prend l’Archipel',
    texte:
      'Il s’attribue la fin de la crise d’Oblivion, écarte ses rivaux et rebaptise les îles Alinor. En 4E 29, il prend aussi Val-Boisé : le Domaine aldmeri est de retour.'
  },
  {
    date: '4E 98 à 100',
    titre: 'Les nuits sans lunes',
    texte:
      'Masser et Secunda disparaissent du ciel pendant deux ans. Quand elles reviennent, le Thalmor affirme les avoir rendues. Beaucoup de Khajiits le croient. Personne n’a jamais su ce qui s’était passé.'
  },
  {
    date: '4E 171 à 175',
    titre: 'La Grande Guerre',
    texte:
      'Le Domaine envahit Lenclume et Cyrodiil et prend la Cité impériale. Titus Mede II la reprend à la bataille de l’Anneau Rouge, puis signe le Traité de l’Or Blanc : culte de Talos interdit, justiciers du Thalmor admis sur ses terres, sud de Lenclume abandonné.'
  },
  {
    date: '4E 180',
    titre: 'Lenclume seule',
    texte: 'Les Rougegardes ont refusé le traité et continué la guerre. Le Domaine finit par retirer ses troupes.'
  },
  {
    date: '4E 201',
    titre: 'Le retour des dragons',
    texte: 'Bordeciel se déchire entre l’Empire et les Sombrages, puis les dragons reviennent. L’Enfant de dragon entre dans la légende.'
  },
  {
    date: 'Aujourd’hui',
    titre: 'La fin d’une ère',
    texte:
      'Quelques décennies ont passé. Des astrologues annoncent la Cinquième Ère. Ils ne sont pas d’accord sur ce qui la fera commencer.'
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
          On date les événements par ère : « 4E 201 » se lit « an 201 de la Quatrième Ère ». Une ère se termine quand quelque
          chose a trop changé pour continuer à compter de la même façon.
        </p>
      </BookSection>

      <BookSection title="Les commencements">
        <Chronologie liste={DEBUTS} />
      </BookSection>

      <BookSection title="Le temps des empereurs">
        <Chronologie liste={EMPIRE} />
      </BookSection>

      <BookSection title="La Quatrième Ère">
        <Chronologie liste={QUATRIEME} />
      </BookSection>

      <BookSection title="Ce que cela change pour vous">
        <p>
          Les Hauts-Elfes et les Elfes noirs vivent des siècles : votre personnage a pu connaître la Grande Guerre, ou
          l’Année rouge. Un humain de quarante ans n’a connu ni l’une ni l’autre, mais son grand-père en parle à table. Trois
          questions à se poser :
        </p>
        <ul>
          <li>Qu’est-ce que votre famille a perdu pendant la Grande Guerre, et contre qui lui en veut-elle ?</li>
          <li>Que faites-vous quand quelqu’un porte une amulette de Talos devant vous ?</li>
          <li>Si une nouvelle guerre éclatait demain, dans quel camp vous chercherait-on ?</li>
        </ul>
      </BookSection>

      <BookSection title="Ceux qui ont voulu quitter Nirn">
        <p>
          C’est un chapitre peu enseigné, et souvent moqué. Un personnage avec le Savoir « ciel et étoiles » ou « histoire
          elfique » le connaît.
        </p>
        <BookHeading>Les Oiseaux du soleil</BookHeading>
        <p>
          À l’Ère mérethique, un ordre d’explorateurs aldmers cherche à rejoindre Aetherius. Le même nom désigne l’ordre et ses
          nefs. Chaque voyage consomme une quantité de magie effrayante, et l’on finit par renoncer.
        </p>
        <BookHeading>Les Mananautes impériaux</BookHeading>
        <p>
          L’empire des Reman lance ses propres expéditions. L’ordre lui survit et s’accroche, de plus en plus discret, jusqu’à la fin de la Troisième Ère. Les
          Mananautes découvrent qu’un esprit mortel supporte mal le Vide. Ils s’y habituent par paliers, dans de petits mondes
          intermédiaires où deux choses contraires peuvent être vraies en même temps. Certains n’en reviennent pas tout à fait.
          Là encore, le coût a raison du projet.
        </p>
        <BookHeading>Les Dwemers</BookHeading>
        <p>
          Ils ont eu des dirigeables, cela au moins est établi. Jusqu’où ils montaient, on l’ignore. Les gens capables de
          répondre ont disparu vers 1E 700.
        </p>
        <RuleBox label="Apocryphe" title="Contes de taverne">
          <p>
            À Stros M’Kai, on jure que le capitaine Cyrus a conduit son navire jusqu’à Masser, porté par des outres de gaz
            sload. Le conteur demande en général à boire avant la fin.
          </p>
          <p>
            Des textes interdits parlent aussi du « Landfall », un jour où Nirn deviendrait inhabitable. Les temples brûlent
            ces pages. Les libraires les vendent plus cher.
          </p>
        </RuleBox>
      </BookSection>
    </BookPage>
  )
}
