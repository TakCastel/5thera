import Link from 'next/link'
import { ALire } from '@/components/ALire'
import { BookHeading } from '@/components/BookHeading'
import { BookPage } from '@/components/BookPage'
import { BookSection } from '@/components/BookSection'
import { Hero } from '@/components/Hero'
import { Pnj } from '@/components/Pnj'
import { RuleBox } from '@/components/RuleBox'
import { getAct } from '@/lib/scenarios'

export const metadata = { title: 'Acte II : La Conspiration de l’aube' }

export default function Page() {
  const act = getAct('act-ii')!
  return (
    <BookPage>
      <Hero art="act-ii" eyebrow="Acte II" title={act.title} subtitle={act.pitch} />
      <p className="gm-note">Réservé au maître du jeu. Quatre scénarios, 14 à 15 heures de jeu.</p>

      <BookSection title="L’acte en bref">
        <p>
          Les PJ sont libres, pauvres et recherchés. Ils transportent des feuillets que le Thalmor a tué pour reprendre,
          et un nom à trouver dans une grande ville. L’acte commence par une enquête à voix basse. Il finit en montagne,
          avec les plans d’un vaisseau dwemer dans un sac et des mercenaires sur le sentier.
        </p>
        <p>
          Les adversaires de cet acte sont compétents et polis. Ils paient ce qui s’achète et reprennent le reste sans élever la voix. Montrez leurs
          effets avant leurs visages : un rayon d’archives vidé, un artisan qui ne reçoit plus, un trop bon prix pour de
          la ferraille.
        </p>
      </BookSection>

      <ALire>
        <p>
          La route s’élargit et les bornes portent de nouveau des noms de villes. Depuis trois jours, personne ne vous
          court après, et vous dormez plus mal qu’avant. Un colporteur vous a vendu du pain ce matin. Il vous a demandé,
          l’air de rien, si vous veniez de la frontière.
        </p>
      </ALire>

      <BookSection title="Choisir la ville">
        <p>Les joueurs ont choisi à la fin de l’acte I. Le même acte se joue très différemment selon l’endroit.</p>
        <ul>
          <li>
            <strong>Haltevoie, en Hauteroche.</strong> Une cité de cour et d’archives, où le Thalmor se présente avec un
            mandat en règle. Le contact est <Pnj slug="archivist-celinne-fairmont">Celinne Fairmont</Pnj>, archiviste. La
            montagne sera humide et noyée de brouillard.
          </li>
          <li>
            <strong>Sentinelle, en Lenclume.</strong> Un grand port qui a chassé le Domaine aldmeri et où ses agents se
            cachent. Le contact est <Pnj slug="factor-salim-jarin">Salim Jarin</Pnj>, courtier en caravanes. La montagne
            sera sèche et ventée.
          </li>
        </ul>
      </BookSection>

      <BookSection title="Les quatre scénarios">
        <BookHeading>
          <Link href="/campagne/scenarios/act-ii/city-of-paper-and-quiet-knives">4. La Ville de papier et de couteaux</Link>
        </BookHeading>
        <p>
          Entrer en ville sous un faux nom, trouver le contact, faire lire le dossier, puis écouter une réunion secrète.
          Les PJ apprennent qu’un chantier grandit sur la côte d’Alinor et qu’une expédition part pour une ruine,
          l’Airain creux.
        </p>

        <BookHeading>
          <Link href="/campagne/scenarios/act-ii/quiet-work-and-sharp-teeth">5. Travail discret, dents longues</Link>
        </BookHeading>
        <p>
          Trois petits travaux pour gagner de l’argent, des alliés et l’emplacement de la ruine : un hameau pillé la
          nuit, une auberge aux bourses volages, une caravane dans un col fermé. Un seul suffit, un deuxième coûte du
          temps.
        </p>

        <BookHeading>
          <Link href="/campagne/scenarios/act-ii/the-hollow-brass">6. L’Airain creux</Link>
        </BookHeading>
        <p>
          Un donjon dwemer à énigmes, où l’oreille compte autant que l’épée. Au fond, la tablette d’un vaisseau
          éthernautique, un journal de bord et un fragment d’éthérium. Il faudra décider comment les prendre.
        </p>

        <BookHeading>
          <Link href="/campagne/scenarios/act-ii/courtesy-of-steel">7. La Politesse de l’acier</Link>
        </BookHeading>
        <p>
          Dehors, le capitaine <Pnj slug="mercenary-captain-cassian-vel">Cassian Vel</Pnj> attend et propose un marché.
          Se battre, négocier ou s’enfuir : les trois fonctionnent, et les trois se paient.
        </p>
      </BookSection>

      <RuleBox title="Deux jauges relient les scénarios" label="Règle">
        <p>
          <strong>L’Attention</strong> naît au scénario 4 et court jusqu’au 5 : elle mesure ce que le Thalmor sait des
          PJ. <strong>L’Avance</strong> naît au 5 et court jusqu’au 7 : ce sont les jours gagnés sur l’expédition. Notez
          les deux sur votre feuille, à la vue des joueurs si vous aimez la pression.
        </p>
        <p>
          Les tests de l’acte ont un DD de 10 à 15. Aucune compétence ne dépasse 6 avant l’acte III.
        </p>
      </RuleBox>

      <BookSection title="Qui tire les ficelles">
        <ul>
          <li>
            <strong><Pnj slug="inquisitor-syllandil">Syllandil</Pnj></strong> dirige les recherches en ville. Il veut des
            traducteurs vivants et coopératifs.
          </li>
          <li>
            <strong><Pnj slug="agent-vaelor">Vaelor</Pnj></strong> suit, note et récupère. S’il est touché, il s’en va et
            revient mieux préparé.
          </li>
          <li>
            <strong>Cassian Vel</strong> est payé à la tâche et n’aime pas les ordres qu’on lui cache.
          </li>
          <li>
            <strong><Pnj slug="archmage-vaelion-sul">Vaelion Sul</Pnj></strong> n’est encore qu’une signature. Sa formule,
            « Le ciel n’attend pas les empires », doit être lue au moins une fois avant la fin de l’acte.
          </li>
        </ul>
      </BookSection>

      <BookSection title="À la fin de l’acte">
        <p>Avant de passer à l’acte III, vérifiez que les joueurs ont compris trois choses.</p>
        <ul>
          <li>
            <strong>Il existe un vaisseau.</strong> Les Dwemers ont dessiné un vaisseau pour traverser le Vide, avec une route vers Masser. C’est le « vaisseau éthernautique » de la tablette.
          </li>
          <li>
            <strong>Le fragment est une clé.</strong> Trop petit pour mouvoir le vaisseau, il ouvre quelque chose au bout du
            chemin. Il manque une seconde source d’éthérium, qui servira de cœur.
          </li>
          <li>
            <strong>Le chantier d’Alinor sert à autre chose.</strong> Les pièces achetées en ville sont des articulations
            de géant. Aucune ne correspond à la coque de l’Airain creux.
          </li>
        </ul>
        <p>
          S’il leur manque un objet, le scénario 7 dit où il reparaît. Même les mains presque vides, ils peuvent gagner
          la Cité impériale, où l’on se dispute déjà le droit de les recevoir. En chemin, les auberges parlent de levées
          de troupes et d’étoiles qui brillent trop fort.
        </p>
      </BookSection>
    </BookPage>
  )
}
