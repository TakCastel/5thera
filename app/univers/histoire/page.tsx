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
      'Les Aldmers, les ancêtres de tous les Elfes, s’installent à Tamriel, et leurs descendants se séparent peu à peu pour former les différents peuples elfiques. Bien plus tard, le chef Ysgramor débarque au nord avec des hommes venus d’Atmora, un continent glacé. Ce sont les ancêtres des Nordiques.'
  },
  {
    date: '1E 242 à 243',
    titre: 'La révolte d’Alessia',
    texte:
      'Les humains réduits en esclavage par les Ayléides, les Elfes qui régnaient alors sur Cyrodiil, se soulèvent et leur prennent leur capitale, autour de la Tour d’Or Blanc. C’est là que commence le premier empire des hommes.'
  },
  {
    date: 'Vers 1E 700',
    titre: 'La bataille du Mont Écarlate',
    texte:
      'Deux peuples elfiques de Morrowind se font la guerre au pied d’un grand volcan. Les Dwemers sont des ingénieurs qui vivent sous terre, les Chimers sont leurs voisins. La guerre s’achève quand tous les Dwemers disparaissent au même instant. Personne n’a jamais pu l’expliquer, et les sources ne s’accordent même pas sur la date, à une trentaine d’années près. Les Chimers, de leur côté, deviennent les Elfes noirs.'
  },
  {
    date: '1E 2703',
    titre: 'Reman Cyrodiil',
    texte:
      'Une armée venue d’Akavir, un continent lointain à l’est, envahit Tamriel. Reman l’arrête, puis fonde le deuxième empire. Ses descendants règnent jusqu’en 1E 2920, quand le dernier d’entre eux est assassiné.'
  }
]

const EMPIRE: readonly Evenement[] = [
  {
    date: 'Vers 2E 582',
    titre: 'La guerre des trois bannières',
    texte:
      'Le trône impérial est vide et trois alliances de peuples se battent pour l’obtenir. Les Hauts-Elfes dirigent la première, qui s’appelle déjà le Domaine aldmeri. Une autre, l’Alliance de Daguefilante, réunit les Bretons, les Orques et les Rougegardes. Aucune ne gagne vraiment.'
  },
  {
    date: '2E 896',
    titre: 'Tiber Septim unifie Tamriel',
    texte:
      'Le général Talos est devenu l’empereur Tiber Septim. Il soumet les Hauts-Elfes grâce au Numidium, un colosse construit par les Dwemers, et la Troisième Ère peut commencer. Après sa mort, on le prie comme un dieu, sous le nom de Talos. C’est ce culte qui sera interdit plus tard.'
  },
  {
    date: '3E 417',
    titre: 'La Distorsion de l’Ouest',
    texte:
      'Dans l’ouest, autour de la baie d’Iliaque, le monde change en une nuit et personne ne comprend comment. Des dizaines de petits royaumes n’en forment soudain plus que quelques-uns. Les gens qui l’ont vécu en donnent des récits qui se contredisent, et les archives confirment pourtant chacun d’eux.'
  },
  {
    date: '3E 427',
    titre: 'Le Nérévarine',
    texte:
      'En Morrowind, un étranger est reconnu comme la réincarnation de Nérévar, un héros de l’ancien temps, et on l’appelle le Nérévarine. Il met fin à la menace qui grandissait sous le Mont Écarlate, le grand volcan de la province.'
  },
  {
    date: '3E 433',
    titre: 'La crise d’Oblivion',
    texte:
      'L’empereur et ses héritiers sont assassinés, et des portes s’ouvrent dans toutes les provinces vers Oblivion, le monde des Daedra, qui envahissent les villes. Martin Septim, le dernier fils de l’empereur, parvient à les refermer mais il y laisse la vie. La dynastie s’éteint avec lui, et la Troisième Ère prend fin.'
  }
]

const QUATRIEME: readonly Evenement[] = [
  {
    date: '4E 5',
    titre: 'L’Année rouge',
    texte:
      'Le volcan de Morrowind, le Mont Écarlate, explose et ravage la province. Peu après, les Argoniens envahissent le sud de la province. Des milliers d’Elfes noirs partent se réfugier en Bordeciel et à Solstheim, une île du nord.'
  },
  {
    date: '4E 22',
    titre: 'Le Thalmor prend l’Archipel',
    texte:
      'Le Thalmor est un parti de Hauts-Elfes persuadés que leur peuple doit dominer les autres. Il se vante d’avoir mis fin à la crise d’Oblivion, écarte ses rivaux et rebaptise Alinor les îles de l’Archipel de l’Automne. En 4E 29, il prend aussi Val-Boisé, le pays des Elfes des bois. Ces terres réunies forment un nouveau Domaine aldmeri.'
  },
  {
    date: '4E 98 à 100',
    titre: 'Les nuits sans lunes',
    texte:
      'Les deux lunes, Masser et Secunda, disparaissent du ciel pendant deux ans. Le jour où elles reviennent, le Thalmor affirme que c’est grâce à lui, et beaucoup de Khajiits, pour qui les lunes sont sacrées, le croient. On ne sait toujours pas ce qui s’était passé.'
  },
  {
    date: '4E 171 à 175',
    titre: 'La Grande Guerre',
    texte:
      'Le Domaine envahit Lenclume et Cyrodiil, et la Cité impériale tombe. L’empereur Titus Mede II la reprend à la bataille de l’Anneau Rouge, puis il signe le Traité de l’Or Blanc. Le culte de Talos est interdit, les justiciers du Thalmor sont admis sur les terres impériales et le sud de Lenclume est abandonné au Domaine.'
  },
  {
    date: '4E 180',
    titre: 'Lenclume seule',
    texte:
      'Les Rougegardes avaient refusé le traité et continué la guerre de leur côté. Au bout de quelques années, le Domaine finit par retirer ses troupes.'
  },
  {
    date: '4E 201',
    titre: 'Le retour des dragons',
    texte:
      'Alors que Bordeciel se déchire entre les partisans de l’Empire et les Sombrages, des rebelles nordiques qui veulent l’indépendance, les dragons, que l’on croyait disparus, reviennent. Un héros capable de les vaincre apparaît alors, et on l’appelle l’Enfant de dragon.'
  },
  {
    date: 'Aujourd’hui',
    titre: 'La fin d’une ère',
    texte:
      'Quelques décennies ont passé. Des astrologues annoncent l’arrivée de la Cinquième Ère, sans parvenir à se mettre d’accord sur ce qui la fera commencer.'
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
          À Tamriel, on compte les années par ère. Quand vous lisez « 4E 201 », il faut comprendre l’an 201 de la Quatrième
          Ère. On change d’ère quand un événement a tellement bouleversé le monde qu’il paraîtrait absurde de continuer à
          compter depuis le précédent, par exemple la mort d’une dynastie. Il n’y a pas besoin d’apprendre ces dates par cœur.
          Lisez-les une fois, retenez ce qui touche votre peuple et revenez-y quand la question se pose.
        </p>
      </BookSection>

      <BookSection title="Les commencements">
        <p>
          Les premiers maîtres du continent étaient des Elfes. Les humains sont arrivés plus tard, par le nord, et beaucoup ont
          commencé leur histoire en esclavage. Cela explique une rancune très ancienne, que l’on enseigne encore aux enfants
          impériaux sous la forme d’une belle légende, celle de l’esclave Alessia qui renversa ses maîtres.
        </p>
        <Chronologie liste={DEBUTS} />
      </BookSection>

      <BookSection title="Le temps des empereurs">
        <p>
          Pendant la plus grande partie de la Deuxième Ère, personne n’a réussi à tenir le trône. Tiber Septim y est parvenu, et
          sa famille a gouverné tout le continent pendant quatre siècles. Quand les vieux parlent de l’Empire en soupirant,
          c’est à cette période qu’ils pensent, même s’ils ne l’ont pas connue.
        </p>
        <Chronologie liste={EMPIRE} />
      </BookSection>

      <BookSection title="La Quatrième Ère">
        <p>
          Voici l’époque que vos parents et vos grands-parents ont connue, et ils en ont beaucoup souffert. L’Empire a perdu ses empereurs, puis ses provinces l’une après l’autre, tandis que les Hauts-Elfes du Thalmor construisaient leur propre empire, le Domaine aldmeri. La guerre entre les deux a duré quatre ans, et presque personne n’est satisfait de la paix qui l’a suivie.
        </p>
        <Chronologie liste={QUATRIEME} />
      </BookSection>

      <BookSection title="Et votre personnage, dans tout cela ?">
        <p>
          Cela dépend d’abord de son âge et de son peuple. Les Hauts-Elfes et les Elfes noirs vivent plusieurs siècles, si bien
          que votre personnage a pu se battre pendant la Grande Guerre ou fuir la cendre de l’Année rouge. Un humain de
          quarante ans n’a rien vu de tout cela. Il a seulement un grand-père qui en parle à table, toujours avec les mêmes
          histoires, et qui se fâche si l’on prononce certains noms.
        </p>
        <p>
          Demandez-vous donc ce que votre famille a perdu pendant la guerre et à qui elle en veut. Imaginez aussi la réaction
          de votre personnage si quelqu’un porte une amulette de Talos devant lui, parce que la question se posera sûrement un
          jour. Et si une nouvelle guerre éclatait demain, réfléchissez au camp où l’on viendrait le chercher. Vous n’avez pas
          besoin de l’écrire, il suffit d’y avoir pensé avant la première séance.
        </p>
      </BookSection>

      <BookSection title="Ceux qui ont voulu quitter Nirn">
        <p>
          On enseigne peu ce chapitre, et ceux qui s’y intéressent passent souvent pour des rêveurs. Un personnage qui a choisi
          le Savoir « ciel et étoiles » ou « histoire elfique » le connaît cependant, et il peut le raconter aux autres.
        </p>
        <BookHeading>Les Oiseaux du soleil</BookHeading>
        <p>
          Dès l’Ère mérethique, un ordre d’explorateurs aldmers a cherché à rejoindre Aetherius, le plan de lumière d’où vient
          la magie. On les appelait les Oiseaux du soleil, et leurs navires portaient le même nom. Leurs voyages demandaient
          une quantité de magie effrayante. À chaque départ, il fallait en rassembler davantage, et l’on a fini par renoncer.
        </p>
        <BookHeading>Les Mananautes impériaux</BookHeading>
        <p>
          Bien des siècles plus tard, l’empire des Reman a repris l’idée et fondé son propre ordre, celui des Mananautes. Il a
          survécu à la dynastie qui l’avait créé et s’est maintenu, de plus en plus discrètement, jusqu’à la fin de la Troisième
          Ère.
        </p>
        <p>
          Ces hommes et ces femmes devaient traverser le Vide, l’espace noir qui s’étend entre notre monde et les étoiles, et ils ont découvert que l’esprit d’un mortel le supporte très mal. Ils ont donc appris à s’y habituer par étapes, en séjournant dans de petits mondes intermédiaires où deux choses contraires peuvent être vraies en même temps, par exemple une porte à la fois ouverte et fermée. Certains en revenaient très changés, et leurs familles ne les reconnaissaient plus. C’est le coût de ces expéditions qui a fini par les arrêter.
        </p>
        <BookHeading>Les Dwemers</BookHeading>
        <p>
          Les Dwemers étaient ce peuple d’ingénieurs qui a disparu d’un coup. On sait qu’ils possédaient des navires volants, car il en reste des traces. En revanche, on ignore jusqu’où ces machines pouvaient monter, puisqu’il n’y a plus personne pour le dire.
        </p>
        <RuleBox label="Apocryphe" title="Contes de taverne">
          <p>
            Dans le port de Stros M’Kai, une île de Lenclume, on vous racontera que le capitaine Cyrus a conduit son navire jusqu’à Masser, la grande lune, soulevé par des outres remplies d’un gaz fabriqué par les Sloads, un peuple de sorciers des mers du sud. L’histoire est longue et elle change un peu chaque soir, selon le nombre de verres offerts au conteur.
          </p>
          <p>
            Il circule aussi des textes interdits qui parlent du « Landfall », un jour où Nirn deviendrait inhabitable. Les
            temples les brûlent quand ils en trouvent, ce qui a surtout fait monter leur prix chez les libraires.
          </p>
        </RuleBox>
      </BookSection>
    </BookPage>
  )
}
