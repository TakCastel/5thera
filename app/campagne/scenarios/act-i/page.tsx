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

      <BookSection title="Présentation">
        <p>
          L’acte I se déroule en une nuit et une matinée. Les personnages sont prisonniers de Fort Brisegrès, un vieux fort qui garde un col abandonné entre Cyrodiil, le cœur de l’Empire, et Lenclume, le pays voisin. Des soldats hauts-elfes prennent la prison d’assaut et tuent tous ceux qu’ils y trouvent.
        </p>
        <p>
          Les personnages doivent s’échapper du fort avant son effondrement, descendre la montagne avec l’ennemi à leur poursuite, puis atteindre un village où se cacher et comprendre pourquoi on les recherche. Chacune de ces étapes fait l’objet d’un scénario.
        </p>
        <p>
          Au cours de leur fuite, plusieurs personnes leur demandent de l’aide. S’arrêter permet aux poursuivants de se rapprocher. Passer son chemin fait gagner du temps, mais ceux qui ont été abandonnés s’en souviennent. Indiquez aux joueurs ce qu’ils risquent avant de les laisser choisir.
        </p>
      </BookSection>

      <BookSection title="Contexte">
        <p>
          Il y a une soixantaine d’années, l’Empire a failli être vaincu par les Hauts-Elfes et a signé une paix humiliante pour survivre. Il vit depuis dans la crainte d’une nouvelle guerre, et le Thalmor, la faction qui gouverne les Hauts-Elfes, le sait.
        </p>
        <p>
          <Pnj slug="ammar-al-rihad">Ammar al-Rihad</Pnj>, le comptable d’un marchand, a découvert que le Thalmor se faisait livrer en secret des chariots entiers de machines dwemers. Les Dwemers étaient un peuple d’ingénieurs, disparu en un instant il y a des milliers d’années, et leurs machines valent une fortune. Ammar a volé trois documents qui prouvent ces achats et les a remis à l’Empire, qui l’a enfermé avec eux à Fort Brisegrès pour étouffer l’affaire.
        </p>
        <p>
          Le Thalmor a fini par le retrouver. Attaquer un fort impérial en temps de paix pourrait déclencher une guerre à laquelle il n’est pas prêt. Ses soldats ont donc l’ordre de reprendre Ammar et ses documents, puis d’éliminer tous les témoins, y compris les personnages, qui n’ont jamais entendu parler de ce prisonnier.
        </p>
        <p>
          Ces machines servent à reconstruire le Numidium, un géant de métal capable de raser une ville. Ne révélez pas cette information aux joueurs avant l’acte III.
        </p>
      </BookSection>

      <BookSection title="Commencer l’acte">
        <p>
          Les personnages sont détenus depuis quelques semaines et ne se connaissent pas encore. Vous pouvez ouvrir la campagne par leur arrivée au fort. Cette scène remplace alors les questions posées au début du scénario 1. Lisez ou paraphrasez le texte suivant.
        </p>
        <ALire>
          <p>
            Après une journée de route sous la pluie, le chariot s’immobilise et la bâche s’ouvre. Un vieux fort est adossé à la montagne. Un drapeau impérial détrempé pend au-dessus d’une cour vide. Des gardes vous passent des fers aux poignets.
          </p>
          <p>
            À l’intérieur, un soldat est assis derrière une table, devant un épais registre. De l’eau goutte du plafond dans un seau posé à côté de lui. Il range vos affaires derrière sa chaise et trempe sa plume dans l’encre. « Votre nom, et la raison de votre présence ici. »
          </p>
        </ALire>
        <p>
          Chaque joueur répond pour son personnage. Celui-ci peut mentir, car le soldat inscrit ce qu’on lui déclare. Demandez aussi à chacun quel objet lui a été confisqué. Il pourra le récupérer au scénario 1.
        </p>
        <p>
          Résumez ensuite les semaines de détention. Certaines nuits, les prisonniers entendent marcher dans la pièce située au-dessus d’eux, que les gardes affirment vide. Il s’agit d’Ammar, dont l’Empire dissimule la présence à ses propres soldats. Ces pas ne doivent pas être confondus avec ceux que S’rifa entend dans un passage secret la nuit de l’attaque, et qui sont ceux d’un espion. Passez ensuite au scénario 1.
        </p>
      </BookSection>

      <BookSection title="Déroulement">
        <TitreScenario id="act-i/prison-escape" />
        <p>
          Pendant l’assaut, une grille arrachée libère <Pnj slug="srifa">S’rifa</Pnj>, une contrebandière khajiite, du peuple des hommes-chats. Elle propose aux personnages d’ouvrir leur cellule s’ils l’emmènent. Le fort est en feu, et tout ne peut pas être sauvé : leurs affaires sont enfermées à l’étage, un jeune soldat est coincé sous une poutre, et les documents d’Ammar sont sur le point de tomber entre les mains d’un espion du Thalmor.
        </p>
        <p>
          Pour sortir, le groupe doit traverser la cour, où la <Pnj slug="justiciar-larethil">justicière Larethil</Pnj>, qui commande l’assaut, retient Ammar. Elle est trop puissante pour des personnages débutants, mais elle est pressée, et la ruse peut permettre de lui arracher son prisonnier.
        </p>
        <TitreScenario id="act-i/the-pursuit" />
        <p>
          Il reste quatre heures de nuit pour descendre la montagne et atteindre Lenclume, le pays des Rougegardes, qui détestent les Hauts-Elfes. Les soldats de Larethil devront faire demi-tour au lever du soleil. Les personnages choisissent leur itinéraire, effacent leurs traces et découvrent Fenn, un soldat de dix-sept ans à la cheville démise.
        </p>
        <p>
          Des soldats impériaux peuvent également les poursuivre. Le <Pnj slug="captain-rorik-varo">capitaine Rorik Varo</Pnj>, qui commandait le fort, a perdu ses hommes et trouvé les cellules ouvertes. S’il n’a pas été convaincu de l’innocence des personnages, il les croit complices des elfes.
        </p>
        <TitreScenario id="act-i/the-refuge" />
        <p>
          Au matin, le groupe arrive à Puits-Maigre, un village de soixante habitants qui aident les fugitifs tout en surveillant la route. Il y trouve de la nourriture, une guérisseuse, une forge et le temps d’examiner les documents d’Ammar. L’un d’eux est la carte d’une ruine dwemer, l’Airain creux, que seul un érudit peut déchiffrer.
        </p>
        <p>
          Deux noms lui sont indiqués : l’archiviste <Pnj slug="archivist-celinne-fairmont">Celinne Fairmont</Pnj>, à Haltevoie, et le marchand <Pnj slug="factor-salim-jarin">Salim Jarin</Pnj>, à Sentinelle. Les personnages choisissent l’une de ces villes, où l’acte II commence dix jours plus tard. Ils ont intérêt à partir rapidement, car trois hommes de Larethil déguisés en marchands atteindront le village dans quelques heures.
        </p>
      </BookSection>

      <BookSection title="Informations à noter">
        <p>
          À la fin de chaque séance, relevez les réponses aux questions suivantes. Elles serviront pendant toute la campagne.
        </p>
        <BookHeading>Le groupe a-t-il le dossier ?</BookHeading>
        <p>
          Le dossier est l’étui de cuir qui contient les documents d’Ammar : la liste des machines achetées par le Thalmor, la carte de l’Airain creux et un ordre signé Vaelion Sul. Cet archimage haut-elfe est l’adversaire principal de la campagne, ce que les joueurs ignorent encore.
        </p>
        <p>
          Si les personnages n’ont pas le dossier, S’rifa permet de poursuivre la campagne. Trois semaines avant l’attaque, alors qu’elle traversait le fort de nuit avec sa marchandise, elle a découvert la carte, l’a prise pour celle d’un trésor et l’a recopiée. Si elle s’évade avec le groupe, elle finit par lui montrer cette copie. S’il l’a abandonnée ou fâchée, elle la vend à <Pnj slug="riven-sloane">Riven Sloane</Pnj>, un faussaire de Puits-Maigre, chez qui les personnages peuvent la récupérer.
        </p>
        <BookHeading>Ammar est-il libre ?</BookHeading>
        <p>
          S’il a été délivré, Ammar accompagne le groupe jusqu’au village et lui révèle toute l’affaire. Un marchand le cache ensuite sous ses tapis et le conduit chez des cousins, dans une halte de caravanes. Si Larethil l’a emmené, S’rifa ou Riven fournissent les mêmes explications.
        </p>
        <p>
          Dans tous les cas, le groupe conserve la moitié d’un petit bâton en os qu’Ammar avait fendu en deux. Celinne ou Salim possède l’autre moitié, qui lui permettra de reconnaître les envoyés d’Ammar.
        </p>
        <BookHeading>Le Thalmor connaît-il le visage des personnages ?</BookHeading>
        <p>
          Le Thalmor fait afficher des avis de recherche, mais il lui faut un témoin pour que les portraits soient ressemblants. Il en a trouvé un si l’un des événements suivants s’est produit :
        </p>
        <ul className="mb-4 list-disc space-y-2 pl-6">
          <li><Pnj slug="warden-brolin">Brolin</Pnj>, le gardien des cachots, a été dépouillé de ses clés et abandonné sur place ;</li>
          <li>Fenn, le jeune soldat blessé, a été laissé aux poursuivants ;</li>
          <li><Pnj slug="operative-elyndor">Elyndor</Pnj>, l’espion qui fouillait le fort, a eu le temps de mémoriser les visages des personnages ;</li>
          <li>le groupe a été capturé pendant la nuit ;</li>
          <li>un des faux marchands a vu le groupe au village et s’est échappé.</li>
        </ul>
        <p>
          Dans ce cas, le groupe commence l’acte II avec 1 point d’Attention, une valeur qui mesure ce que le Thalmor sait de lui.
        </p>
        <BookHeading>Le groupe a-t-il contracté des dettes ?</BookHeading>
        <p>
          Riven et S’rifa rendent parfois service en échange d’une promesse. Riven en réclame l’exécution à la fin du scénario 5, et S’rifa au scénario 8.
        </p>
        <BookHeading>Le groupe a-t-il la lettre de Varo ?</BookHeading>
        <p>
          Cette lettre, trouvée dans le bureau du capitaine, porte la signature du conseiller Daro, un homme influent de la capitale. Il y ordonne de cacher Ammar et de garder le silence. Au scénario 8, Daro est prêt à beaucoup de concessions pour la faire disparaître. Elle aide aussi à convaincre la légate Serena, une générale à qui il avait dissimulé l’affaire.
        </p>
      </BookSection>

      <BookSection title="Mener cet acte">
        <RuleBox title="Difficulté" label="Règle">
          <p>
            Les DD de cet acte vont de 9 à 13. Seule la tentative d’arracher Ammar aux soldats atteint 15.
          </p>
          <p>
            Les personnages peuvent affronter deux ou trois gardes sans grand risque, mais ne peuvent pas vaincre Larethil et sa troupe. Prévenez-en clairement les joueurs avant qu’ils ne s’y essaient. Un jet raté fait perdre du temps, attire un garde ou blesse un personnage, sans jamais interrompre l’histoire.
          </p>
        </RuleBox>
        <RuleBox title="La frontière de Lenclume" label="Canon">
          <p>
            À la fin de la Grande Guerre, l’Empire a cédé aux Hauts-Elfes une partie de Lenclume pour obtenir la paix. Les Rougegardes ont refusé cet accord, quitté l’Empire et combattu seuls pendant cinq ans, jusqu’au départ des Hauts-Elfes. Les plus âgés s’en souviennent et ont transmis ce récit à leurs petits-enfants, ce qui explique l’hostilité du pays envers le Thalmor.
          </p>
        </RuleBox>
      </BookSection>
    </BookPage>
  )
}
