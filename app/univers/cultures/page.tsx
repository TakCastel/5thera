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
      'Gens de Cyrodiil, soldats en Colovie, marchands et lettrés sur le Niben. Ils ont écrit la plupart des lois de Tamriel et découvrent ce que cela fait de subir celles des autres. Beaucoup prient encore Talos, volets fermés.',
    table: 'Vous savez à quel guichet s’adresser. Vous supportez mal qu’on vous parle de la Grande Guerre.'
  },
  {
    nom: 'Les Bretons',
    texte:
      'Un vieux sang elfique coule chez ces habitants de Hauteroche, et la magie leur vient facilement. Leur pays compte plus de titres que de routes. Les Crevassais, dans les montagnes, sont leurs cousins mal vus : ils suivent leurs propres sorciers, et les Parjures sont ceux d’entre eux qui ont pris les armes.',
    table: 'Votre famille a un blason, une dette ou les deux. Vous reconnaissez une insulte polie.'
  },
  {
    nom: 'Les Nordiques',
    texte:
      'Peuple de Bordeciel, venu d’Atmora. Ils tiennent à leurs morts, à leurs jarls et à la parole donnée. L’interdiction de Talos, qu’ils tiennent pour l’un des leurs, a coupé des familles en deux.',
    table: 'Vous avez choisi un camp pendant la guerre civile, ou votre père l’a fait pour vous.'
  },
  {
    nom: 'Les Rougegardes',
    texte:
      'Leurs ancêtres ont quitté Yokuda par la mer. Les Couronnes gardent les anciens usages, les Aïeux se sont mieux accommodés du reste de Tamriel, et chacun trouve que l’autre a tort depuis des siècles. Tous sont d’accord sur un point : Lenclume a tenu tête au Domaine sans l’aide de l’Empire.',
    table: 'Une arme se respecte et se nomme. Vous n’avez pas oublié qui a signé le traité.'
  }
]

const ELFES: readonly Peuple[] = [
  {
    nom: 'Les Hauts-Elfes (Altmers)',
    texte:
      'Ils vivent longtemps, écrivent tout et corrigent votre grammaire. Le Thalmor gouverne en leur nom, avec des listes et des rééducations. Il existe des exilés, des opposants, et des gens ordinaires qui baissent la voix.',
    table: 'Hors de l’Archipel, on vous croit espion. Chez vous, on vous croirait traître.'
  },
  {
    nom: 'Les Elfes noirs (Dunmers)',
    texte:
      'Les Grandes Maisons siègent toujours en Morrowind : Redoran y a pris la première place, et Sadras a remplacé Hlaalu au conseil. Le Tribunal est tombé, le Nouveau Temple honore Azura, Boethia et Mephala. Les Cendrais, nomades, vous diront qu’ils l’avaient toujours fait. Une partie du peuple vit en exil depuis l’Année rouge.',
    table: 'Vous avez une maison ou un clan, et des ancêtres à qui rendre des comptes.'
  },
  {
    nom: 'Les Elfes des bois (Bosmers)',
    texte:
      'Le Pacte vert leur interdit de blesser les plantes de Val-Boisé ; ils mangent de la viande et construisent avec ce qui a déjà vécu. Hors de la forêt, chacun s’arrange avec sa conscience. Leur pays vit sous la tutelle du Thalmor.',
    table: 'Vous trouvez étrange qu’on brûle du bois. Vous évitez de raconter les repas de famille.'
  },
  {
    nom: 'Les Orques (Orsimers)',
    texte:
      'D’origine elfique, traités en monstres pendant des siècles. Leur cité, Orsinium, a été rasée et rebâtie plusieurs fois. Certains vivent en forteresse sous l’autorité d’un chef et le code de Malacath, d’autres servent dans la Légion, où leur armurerie est très demandée.',
    table: 'On vous engage pour votre carrure. On est surpris que vous sachiez lire le contrat.'
  }
]

const BETES: readonly Peuple[] = [
  {
    nom: 'Les Khajiits',
    texte:
      'La phase des deux lunes à la naissance décide de leur forme, du chat domestique au félin qu’on monte. Leurs caravanes vont partout, même là où les portes de la ville leur restent fermées. Beaucoup ont cru le Thalmor quand il a prétendu avoir rendu les lunes. D’autres posent des questions.',
    table: 'Vous parlez volontiers de vous à la troisième personne. Le sucrelune a une place dans vos prières et dans vos ennuis.'
  },
  {
    nom: 'Les Argoniens',
    texte:
      'Liés aux Hist, les arbres anciens du Marais noir, dont ils boivent la sève. Longtemps réduits en esclavage par des Maisons elfes noires, ils ont repris leur terre et une partie de celle de leurs maîtres. Ceux qui ont grandi loin des Hist se sentent parfois étrangers partout.',
    table: 'Vous respirez sous l’eau. Vos amis oublient toujours de s’en étonner au bon moment.'
  }
]

function Peuples({ liste }: { liste: readonly Peuple[] }) {
  return (
    <>
      {liste.map((p) => (
        <div key={p.nom}>
          <BookHeading>{p.nom}</BookHeading>
          <p>{p.texte}</p>
          <p>
            <strong>À la table :</strong> {p.table}
          </p>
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
          Aucun peuple n’est un caractère. Ces portraits disent ce que les autres attendent de votre personnage ; à vous de
          décider s’il leur donne raison. Pour les règles, voyez la{' '}
          <Link href="/regles/creation-personnage">création de personnage</Link>.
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
        <ul>
          <li>
            <strong>Le Conseil des Anciens</strong> vote les impôts et gouverne quand le trône vacille.
          </li>
          <li>
            <strong>La Légion impériale</strong> tient les forts et les routes, avec moins d’hommes qu’il n’en faudrait.
          </li>
          <li>
            <strong>Le Penitus Oculatus</strong> protège l’empereur et écoute aux portes.
          </li>
          <li>
            <strong>Le Synode et le Collège des Murmures</strong> sont les deux héritiers rivaux de la Guilde des mages, dissoute
            au début de la Quatrième Ère. Ils se disputent les faveurs du Conseil. Le Synode collectionne les artefacts ; le
            Collège pratique plus ouvertement la conjuration et la nécromancie.
          </li>
        </ul>
        <BookHeading>Le Domaine aldmeri</BookHeading>
        <p>
          Le Thalmor le dirige. Ses justiciers et ses justicières font appliquer l’interdiction de Talos jusque dans les
          villages impériaux, et arrêtent au passage qui les intéresse. Ses agents préfèrent l’archive et la lettre cachetée à
          l’épée. Ce qu’il veut à long terme, ses propres sujets évitent d’en parler.
        </p>
        <BookHeading>Ceux qu’on croise plus souvent</BookHeading>
        <p>
          Un percepteur, un capitaine de port, une prêtresse de Mara, un passeur. La plupart des gens n’ont jamais vu un
          conseiller impérial et vivent très bien ainsi.
        </p>
      </BookSection>

      <BookSection title="Ceux qui ne sont plus là : les Dwemers">
        <p>
          On les appelle aussi les Nains, à tort : ils étaient des Elfes, de taille ordinaire. Ils bâtissaient sous terre,
          travaillaient le métal et le son, et se passaient des dieux. Tout leur peuple a disparu en un instant pendant la
          Première Ère. Leurs villes restent, éclairées et gardées par des machines que personne n’a su refaire.
        </p>
        <p>
          Leur métal se vend au poids, leurs plans beaucoup plus cher. Dans l’Empire, le commerce des artefacts dwemers est
          surveillé, ce qui fait vivre un grand nombre de contrebandiers.
        </p>
      </BookSection>

      <BookSection title="Croire">
        <ul>
          <li>
            <strong>Les Divins.</strong> L’Empire en priait neuf. Il n’en reconnaît plus que huit depuis que Talos a été rayé de
            la liste. Prêtres et temples de Mara, d’Arkay ou de Stendarr restent de bons refuges.
          </li>
          <li>
            <strong>Les Princes daedriques.</strong> Ils répondent quand on les appelle, et c’est bien le problème. Les Elfes
            noirs et les Orques honorent certains d’entre eux au grand jour ; ailleurs, on s’en cache.
          </li>
          <li>
            <strong>Les ancêtres, les lunes, les arbres.</strong> Selon la province, le sacré loge dans un tombeau, dans le ciel
            ou dans une sève.
          </li>
        </ul>
        <RuleBox label="Conseil" title="Jouer les préjugés">
          <p>
            Tamriel est plein de méfiance entre les peuples, et la campagne s’en sert. Mettez-vous d’accord avant de commencer
            sur ce que vous voulez entendre à la table. Un regard, une porte fermée ou un prix doublé suffisent à raconter la
            chose.
          </p>
        </RuleBox>
      </BookSection>
    </BookPage>
  )
}
