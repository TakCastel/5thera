import type { Metadata } from 'next'
import Link from 'next/link'
import { ALire } from '@/components/ALire'
import { BookHeading } from '@/components/BookHeading'
import { BookPage } from '@/components/BookPage'
import { BookSection } from '@/components/BookSection'
import { Hero } from '@/components/Hero'
import { Pnj } from '@/components/Pnj'
import { RuleBox } from '@/components/RuleBox'
import { getAct, getScenario, scenarioHref } from '@/lib/scenarios'

export const metadata: Metadata = { title: 'Acte I. L’Évasion du crépuscule' }

function TitreScenario({ id }: { id: string }) {
  const s = getScenario(id)!
  return (
    <BookHeading>
      <Link href={scenarioHref(id)}>
        {s.num}. {s.title}
      </Link>
    </BookHeading>
  )
}

export default function Page() {
  const act = getAct('act-i')!
  return (
    <BookPage>
      <Hero art="act-i" eyebrow={`Acte ${act.roman}`} title={act.title} subtitle={act.pitch} />
      <p className="gm-note">Réservé au maître du jeu. Trois scénarios, environ dix heures de jeu.</p>

      <BookSection title="L’essentiel">
        <p>
          Des Hauts-Elfes attaquent la prison où dorment les personnages, et ils tuent tous les témoins. Le groupe s’évade, court toute la nuit dans les collines et se cache au matin dans un village.
        </p>
        <p>
          Tout l’acte tient en une nuit et une matinée. Les joueurs retombent sans cesse sur le même choix. S’ils s’arrêtent pour aider quelqu’un, ils y gagnent pour longtemps. S’ils se dépêchent, ils sont à l’abri plus tôt.
        </p>
      </BookSection>

      <BookSection title="Un secret derrière les murs du fort">
        <p>
          Fort Brisegrès est une vieille forteresse de l’Empire, perchée sur un col entre Cyrodiil et Lenclume. Les personnages sont au sous-sol et ne se connaissent pas encore. Chaque joueur vous dira pourquoi le sien est là.
        </p>
        <p>
          À l’étage, on cache un homme qui ne figure sur aucun registre. <Pnj slug="ammar-al-rihad">Ammar al-Rihad</Pnj> tenait les comptes d’un marchand, et il a vu le Thalmor, le parti qui dirige les Hauts-Elfes, acheter des chariots entiers de pièces de machines dwemers. Les Dwemers étaient un peuple d’ingénieurs, disparu depuis des milliers d’années. Ammar a volé trois feuilles et les a portées à l’Empire.
        </p>
        <p>
          L’Empire est en paix avec les Hauts-Elfes et il a eu peur d’une guerre. Il a enfermé l’homme et rangé le dossier. Avec ces pièces, le Thalmor construit le Numidium, un colosse de métal. Gardez-le pour vous, les joueurs ne l’apprendront qu’à l’acte III.
        </p>
        <ALire>
          <p>
            Vous êtes arrivé ici dans un chariot bâché, un jour de pluie. Un soldat a écrit votre nom dans un grand registre et il a emporté vos affaires. Ensuite, on vous a fait descendre un escalier.
          </p>
          <p>
            Depuis, vous connaissez l’heure de la soupe et la toux de votre voisin. Certaines nuits, quelqu’un marche au-dessus de votre tête. Les gardes disent que la pièce est vide.
          </p>
        </ALire>
      </BookSection>

      <BookSection title="Une nuit de fuite et un matin de répit">
        <p>
          Le Thalmor retrouve son dossier et envoie la <Pnj slug="justiciar-larethil">justicière Larethil</Pnj> le reprendre, avec Ammar. Les explosions descellent les grilles des cachots. Le groupe traverse le fort en feu et sort sous la pluie, avec les soldats de Larethil derrière lui.
        </p>
        <p>
          La frontière de Lenclume est en bas. Les Rougegardes ont chassé les Hauts-Elfes de leur pays, et une patrouille du Thalmor surprise là-bas en plein jour se ferait massacrer. Il faut tenir jusqu’au matin. Si le <Pnj slug="captain-rorik-varo">capitaine Rorik Varo</Pnj>, qui commandait le fort, prend les évadés pour des complices, ses hommes les poursuivent aussi.
        </p>
        <p>
          À l’aube, le groupe pousse la porte du Seau percé, l’auberge de Puits-Maigre. Il a deux ou trois heures pour se soigner et comprendre ce qu’il transporte. Trois ennemis déguisés en marchands sont déjà en route, sans doute avec l’<Pnj slug="operative-elyndor">espion Elyndor</Pnj>.
        </p>
        <p>
          Une des feuilles mène à une ruine nommée l’Airain creux, et il faut un spécialiste pour la lire. On donne deux noms aux personnages : <Pnj slug="archivist-celinne-fairmont">Celinne Fairmont</Pnj>, archiviste à Haltevoie, et <Pnj slug="factor-salim-jarin">Salim Jarin</Pnj>, courtier à Sentinelle. Ils choisissent leur ville, et dix jours de route les y conduisent. Larethil, punie pour les avoir laissés filer, ne reviendra qu’à l’acte III.
        </p>
      </BookSection>

      <BookSection title="Les trois scénarios">
        <TitreScenario id="act-i/prison-escape" />
        <p>
          Le fort s’écroulera dans six crans d’horloge, et chaque arrêt en coûte un. Les joueurs veulent leurs affaires, le dossier et un jeune soldat coincé sous une poutre, puis ils tombent sur Larethil et Ammar dans la cour.
        </p>
        <TitreScenario id="act-i/the-pursuit" />
        <p>
          Le groupe descend vers la frontière, et la Distance mesure son avance sur les soldats qui veulent le prendre vivant. Gardez du temps pour l’aube, quand les personnages peuvent enfin se parler.
        </p>
        <TitreScenario id="act-i/the-refuge" />
        <p>
          Au village, chaque visite prend du temps, et l’avance gagnée dans la nuit décide de ce qu’on peut y faire. Les personnages apprennent ce que dit le dossier, puis ils filent avant l’arrivée des faux marchands.
        </p>
      </BookSection>

      <BookSection title="Ce que la nuit n’oubliera pas">
        <p>Prenez une feuille et notez ces quatre points à la fin de chaque séance.</p>
        <BookHeading>Trois feuilles sous un cachet de cire</BookHeading>
        <p>
          Le dossier contient une liste d’achats, la position de l’Airain creux et un ordre signé de l’archimage Vaelion Sul, le grand ennemi de la campagne. Notez qui l’a.
        </p>
        <p>
          Si le groupe l’a perdu, il reste une copie de la carte. <Pnj slug="srifa">S’rifa</Pnj>, la contrebandière de la cellule d’en face, l’avait faite trois semaines plus tôt. Elle l’avoue au scénario 2 ou 3. Fâchée, elle l’a vendue au faussaire <Pnj slug="riven-sloane">Riven Sloane</Pnj>, qui la donne au groupe à Puits-Maigre.
        </p>
        <BookHeading>Le sort d’Ammar al-Rihad</BookHeading>
        <p>
          Libre, Ammar explique le dossier au village et part se cacher chez des caravaniers. Sinon, S’rifa ou Riven donnent les deux noms à sa place. Dans tous les cas, le groupe reçoit la moitié d’un bâtonnet d’os, et son contact en ville a l’autre. Ammar ne meurt que si le groupe le délivre puis l’abandonne dans la cour.
        </p>
        <BookHeading>Des portraits plus ou moins ressemblants</BookHeading>
        <p>
          Trois personnes peuvent décrire les évadés à l’ennemi. Il y a <Pnj slug="warden-brolin">Brolin</Pnj>, le gardien des cachots, s’il a été volé et abandonné. Il y a Fenn, un jeune déserteur blessé, si on le laisse aux soldats. Et il y a Elyndor, s’il a vu leurs visages. Si l’un d’eux parle, le groupe commence l’acte II avec 1 point d’Attention.
        </p>
        <BookHeading>Des faveurs à rendre un jour</BookHeading>
        <p>
          Riven viendra réclamer la sienne à la fin du scénario 5, et S’rifa au scénario 8. Gardez aussi la lettre trouvée chez Varo. Elle prouve que le conseiller Daro a fait enfermer Ammar, et le groupe rencontre Daro au scénario 8.
        </p>
      </BookSection>

      <BookSection title="Avant la première séance">
        <RuleBox title="Avec des personnages débutants" label="Conseil">
          <p>
            Les DD vont de 9 à 13. Un seul jet monte à 15, pour arracher Ammar à ses gardiens. Un combat contre deux ou trois gardes se passe bien. Contre Larethil et son escorte, le groupe perdra, et vous pouvez le dire franchement aux joueurs.
          </p>
          <p>
            Quand un jet rate, l’histoire avance quand même. Prenez un peu de temps ou d’avance au groupe, ou faites arriver un garde attiré par le bruit.
          </p>
        </RuleBox>
        <RuleBox title="Pourquoi la frontière compte" label="Canon">
          <p>
            La Grande Guerre a opposé l’Empire au royaume des Hauts-Elfes, une trentaine d’années avant Skyrim. Pour avoir la paix, l’Empire a cédé une partie de Lenclume et abandonné la province. Les Rougegardes ont continué seuls et ils ont gagné. Depuis, aucune des deux armées n’a le droit d’y entrer.
          </p>
        </RuleBox>
      </BookSection>
    </BookPage>
  )
}
