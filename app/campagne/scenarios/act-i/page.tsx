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
          L’acte I tient en une nuit et une matinée. Les personnages sont prisonniers de Fort Brisegrès, un vieux fort de montagne qui garde un col abandonné, à la frontière entre l’Empire et Lenclume. Cette nuit-là, des soldats elfes prennent la prison d’assaut et massacrent tous ceux qu’ils y trouvent.
        </p>
        <p>
          Le premier scénario raconte l’évasion, dans un fort en flammes qui menace de s’effondrer. Le deuxième est une poursuite nocturne à travers la montagne. Dans le troisième, les fugitifs atteignent un village où ils peuvent enfin se cacher, panser leurs plaies et comprendre pourquoi on veut leur mort.
        </p>
        <p>
          Au cours de leur fuite, les personnages croisent plusieurs personnes qui ont besoin d’aide. S’arrêter laisse aux poursuivants le temps de se rapprocher. Passer son chemin fait gagner du terrain, mais ceux qu’on a abandonnés s’en souviennent, et leurs proches aussi. Avant chaque choix, dites clairement aux joueurs ce que leurs personnages risquent.
        </p>
      </BookSection>

      <BookSection title="Contexte">
        <p>
          Il y a une soixantaine d’années, l’Empire est passé tout près de la défaite face aux Hauts-Elfes, et n’a survécu qu’en signant une paix humiliante. Depuis, il vit dans la peur d’une nouvelle guerre. Le Thalmor, la faction qui gouverne les Hauts-Elfes, le sait parfaitement et en profite.
        </p>
        <p>
          <Pnj slug="ammar-al-rihad">Ammar al-Rihad</Pnj> tenait les comptes d’un marchand lorsqu’il a découvert que le Thalmor se faisait livrer en secret des chariots entiers de machines dwemers. Les Dwemers étaient un peuple d’ingénieurs, disparu en un instant il y a des milliers d’années, et la moindre de leurs machines vaut une fortune.
        </p>
        <p>
          Ammar a volé trois documents qui prouvaient ces achats et les a portés à l’Empire. Il espérait un scandale. L’Empire, terrifié à l’idée d’une guerre, a préféré étouffer l’affaire et l’a enfermé à Fort Brisegrès avec ses preuves.
        </p>
        <p>
          Le Thalmor a fini par retrouver sa trace. Il veut récupérer Ammar et ses documents, mais attaquer un fort impérial en temps de paix pourrait déclencher une guerre à laquelle il n’est pas prêt. Ses soldats ont donc l’ordre de ne laisser aucun témoin. Les personnages n’ont jamais entendu parler d’Ammar. Ils ont pourtant vu l’attaque, et cela suffit à les condamner.
        </p>
        <p>
          Les machines servent à reconstruire le Numidium, un géant de métal capable de raser une ville. Gardez cette information pour vous jusqu’à l’acte III.
        </p>
      </BookSection>

      <BookSection title="Commencer l’acte">
        <p>
          Les personnages sont détenus depuis plusieurs semaines et ne se connaissaient pas avant la prison. Si vous le souhaitez, ouvrez la campagne par leur arrivée au fort. Cette scène remplace alors les questions posées au début du scénario 1. Lisez ou paraphrasez le texte suivant.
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
          Chaque joueur répond pour son personnage, qui a tout loisir de mentir : le soldat note ce qu’on lui déclare sans rien vérifier. Demandez aussi à chacun quel objet on lui a confisqué, car il pourra le récupérer au scénario 1.
        </p>
        <p>
          Résumez ensuite les semaines de détention. Certaines nuits, les prisonniers entendent des pas dans la pièce au-dessus d’eux, alors que les gardes jurent qu’elle est vide. Ces pas sont ceux d’Ammar, dont on cache la présence même aux soldats du fort. Passez ensuite au scénario 1.
        </p>
      </BookSection>

      <BookSection title="Déroulement">
        <TitreScenario id="act-i/prison-escape" />
        <p>
          Pendant l’assaut, une grille arrachée du mur libère <Pnj slug="srifa">S’rifa</Pnj>, une contrebandière khajiite, du peuple des hommes-chats. Elle propose aux personnages d’ouvrir leur cellule s’ils l’emmènent avec eux.
        </p>
        <p>
          Le fort brûle, et le temps manque pour tout sauver. Les affaires des personnages sont enfermées à l’étage, un jeune soldat est coincé sous une poutre, et un espion du Thalmor est sur le point de s’emparer des documents d’Ammar.
        </p>
        <p>
          Pour sortir, le groupe doit traverser la cour, où la <Pnj slug="justiciar-larethil">justicière Larethil</Pnj> retient Ammar prisonnier. C’est elle qui commande l’assaut, et des personnages débutants n’ont aucune chance de la vaincre. Elle est pressée, en revanche, et un groupe rusé peut lui arracher son prisonnier.
        </p>
        <TitreScenario id="act-i/the-pursuit" />
        <p>
          Il reste quatre heures de nuit pour descendre la montagne et gagner Lenclume. Ce pays est celui des Rougegardes, qui haïssent les Hauts-Elfes, et les soldats de Larethil devront faire demi-tour au lever du soleil. D’ici là, les personnages choisissent leur itinéraire, brouillent leurs traces et découvrent Fenn, un soldat de dix-sept ans qui s’est démis la cheville.
        </p>
        <p>
          Des soldats impériaux peuvent aussi se lancer à leurs trousses. Le <Pnj slug="captain-rorik-varo">capitaine Rorik Varo</Pnj>, qui commandait le fort, a perdu ses hommes et trouvé les cellules ouvertes. À moins d’avoir été convaincu du contraire, il croit que les personnages ont aidé les elfes.
        </p>
        <TitreScenario id="act-i/the-refuge" />
        <p>
          Au matin, le groupe atteint Puits-Maigre, un village de soixante habitants qui aident volontiers les fugitifs, mais gardent un œil sur la route. Les personnages y trouvent de quoi manger, une guérisseuse, une forge et le temps d’examiner les documents d’Ammar. Parmi eux figure la carte d’une ruine dwemer, l’Airain creux, que seul un érudit saurait déchiffrer.
        </p>
        <p>
          On leur indique deux personnes capables de la lire : l’archiviste <Pnj slug="archivist-celinne-fairmont">Celinne Fairmont</Pnj>, à Haltevoie, et le marchand <Pnj slug="factor-salim-jarin">Salim Jarin</Pnj>, à Sentinelle. Le groupe choisit l’une des deux villes, où l’acte II commence dix jours plus tard. Il a tout intérêt à ne pas traîner, car trois hommes de Larethil déguisés en marchands arriveront au village dans quelques heures.
        </p>
      </BookSection>

      <BookSection title="Informations à noter">
        <p>
          À la fin de chaque séance, répondez aux questions suivantes et notez vos réponses. Elles vous serviront pendant toute la campagne.
        </p>
        <BookHeading>Le groupe a-t-il le dossier ?</BookHeading>
        <p>
          Le dossier est l’étui de cuir où sont rangés les trois documents d’Ammar : la liste des machines achetées par le Thalmor, la carte de l’Airain creux et un ordre signé Vaelion Sul. Cet archimage haut-elfe est l’adversaire principal de la campagne, ce que les joueurs ignorent encore.
        </p>
        <p>
          Si les personnages n’ont pas le dossier, S’rifa permet à la campagne de continuer. Trois semaines avant l’attaque, elle traversait le fort en pleine nuit avec sa marchandise lorsqu’elle est tombée sur la carte. Persuadée d’avoir découvert un trésor, elle l’a recopiée.
        </p>
        <p>
          Si S’rifa s’évade avec le groupe, elle finit par lui montrer cette copie. Si les personnages l’ont abandonnée ou se sont fâchés avec elle, elle la vend à <Pnj slug="riven-sloane">Riven Sloane</Pnj>, un faussaire de Puits-Maigre, chez qui ils peuvent la récupérer.
        </p>
        <BookHeading>Ammar est-il libre ?</BookHeading>
        <p>
          Si les personnages l’ont délivré, Ammar les accompagne jusqu’au village et leur raconte toute l’affaire. Un marchand l’emmène ensuite, caché sous ses tapis, et le dépose chez des cousins. Si Ammar est resté aux mains de Larethil, S’rifa ou Riven fournit les mêmes explications.
        </p>
        <p>
          Dans tous les cas, le groupe conserve la moitié d’un petit bâton en os. Ammar l’a fendu en deux et a envoyé l’autre moitié à Celinne ou à Salim, qui saura ainsi que les personnages viennent de sa part.
        </p>
        <BookHeading>Le Thalmor connaît-il le visage des personnages ?</BookHeading>
        <p>
          Le Thalmor fait afficher des avis de recherche, mais les portraits ne sont ressemblants que si quelqu’un a vu les personnages de près. C’est le cas si l’un de ces événements s’est produit :
        </p>
        <ul className="mb-4 list-disc space-y-2 pl-6">
          <li>les personnages ont pris les clés de <Pnj slug="warden-brolin">Brolin</Pnj>, le gardien des cachots, puis l’ont laissé sur place ;</li>
          <li>ils ont laissé Fenn, le jeune soldat blessé, aux mains des elfes ;</li>
          <li><Pnj slug="operative-elyndor">Elyndor</Pnj>, l’espion qui fouillait le fort, a eu le temps de retenir leurs visages ;</li>
          <li>ils ont été capturés pendant la nuit ;</li>
          <li>un des faux marchands les a vus au village et s’est échappé.</li>
        </ul>
        <p>
          Le groupe commence alors l’acte II avec 1 point d’Attention, une valeur qui mesure ce que le Thalmor sait de lui.
        </p>
        <BookHeading>Le groupe a-t-il contracté des dettes ?</BookHeading>
        <p>
          Riven et S’rifa rendent parfois service en échange d’une promesse. Riven viendra réclamer son dû à la fin du scénario 5, et S’rifa au scénario 8.
        </p>
        <BookHeading>Le groupe a-t-il la lettre de Varo ?</BookHeading>
        <p>
          Cette lettre se trouve dans le bureau du capitaine Varo. Le conseiller Daro, un homme influent de la capitale, y ordonne de cacher Ammar et de n’en parler à personne.
        </p>
        <p>
          Au scénario 8, Daro sera prêt à bien des concessions pour la faire disparaître. Elle aide aussi à convaincre la légate Serena, une générale à qui le conseiller a dissimulé l’affaire.
        </p>
      </BookSection>

      <BookSection title="Mener cet acte">
        <RuleBox title="Difficulté" label="Règle">
          <p>
            Les DD de cet acte vont de 9 à 13. Un seul jet atteint 15 : celui qui permet d’arracher Ammar aux soldats.
          </p>
          <p>
            Les personnages peuvent affronter deux ou trois gardes sans grand risque, mais Larethil et sa troupe sont hors de leur portée. Dites-le clairement aux joueurs avant qu’ils ne tentent leur chance. Un jet raté fait perdre du temps, attire un garde ou blesse un personnage, sans jamais bloquer l’histoire.
          </p>
        </RuleBox>
        <RuleBox title="La frontière de Lenclume" label="Canon">
          <p>
            À la fin de la Grande Guerre, l’Empire a acheté la paix en cédant aux Hauts-Elfes une partie de Lenclume. Les Rougegardes ont refusé cet accord, quitté l’Empire et combattu seuls pendant cinq ans, jusqu’au départ des Hauts-Elfes. Les plus âgés s’en souviennent et l’ont raconté à leurs petits-enfants. Dans ce pays, la haine du Thalmor se transmet en famille.
          </p>
        </RuleBox>
      </BookSection>
    </BookPage>
  )
}
