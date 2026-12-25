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
          L’acte I dure une nuit et une matinée. Les personnages sont prisonniers de Fort Brisegrès, un vieux fort de montagne. Il garde un col que plus personne n’emprunte, à la frontière entre l’Empire et Lenclume, le pays voisin. Cette nuit-là, des soldats elfes attaquent le fort et tuent tous ceux qu’ils y trouvent.
        </p>
        <p>
          L’acte se joue en trois scénarios. Dans le premier, les personnages s’évadent du fort avant qu’il ne s’effondre. Dans le deuxième, ils descendent la montagne avec les elfes à leurs trousses. Dans le troisième, ils atteignent un village où ils peuvent se cacher, et ils comprennent enfin pourquoi on les recherche.
        </p>
        <p>
          Pendant leur fuite, plusieurs personnes leur demandent de l’aide. S’ils s’arrêtent, leurs poursuivants se rapprochent. S’ils passent leur chemin, ils gagnent du temps, mais les gens qu’ils ont abandonnés s’en souviendront. Avant chaque choix, dites clairement aux joueurs ce qu’ils risquent.
        </p>
      </BookSection>

      <BookSection title="Contexte">
        <p>
          Il y a une soixantaine d’années, l’Empire a fait la guerre aux Hauts-Elfes. Il a failli la perdre, et il a dû signer une paix humiliante pour survivre. Depuis, il a peur d’une nouvelle guerre. Le Thalmor, la faction qui gouverne les Hauts-Elfes, le sait et en profite.
        </p>
        <p>
          <Pnj slug="ammar-al-rihad">Ammar al-Rihad</Pnj> était le comptable d’un marchand. Un jour, il a découvert que le Thalmor se faisait livrer en secret des chariots entiers de vieilles machines. Ces machines ont été construites par les Dwemers, un peuple d’ingénieurs qui a disparu d’un seul coup il y a des milliers d’années. Elles valent une fortune.
        </p>
        <p>
          Ammar a volé trois documents qui prouvent ces achats, puis il les a remis à l’Empire. L’Empire a eu peur de déclencher une guerre. Il a donc étouffé l’affaire et enfermé Ammar à Fort Brisegrès, avec ses documents.
        </p>
        <p>
          Le Thalmor a fini par retrouver Ammar. Il veut le reprendre, lui et ses documents. Mais une attaque contre un fort impérial, en temps de paix, pourrait provoquer une guerre, et le Thalmor n’est pas prêt à la mener. Ses soldats ont donc l’ordre de ne laisser aucun témoin. Les personnages n’ont jamais entendu parler d’Ammar, mais ils ont vu l’attaque, et cela suffit à les condamner.
        </p>
        <p>
          Le Thalmor se sert de ces machines pour reconstruire le Numidium, un géant de métal capable de raser une ville. Les joueurs ne doivent pas l’apprendre avant l’acte III.
        </p>
      </BookSection>

      <BookSection title="Commencer l’acte">
        <p>
          Les personnages sont en prison depuis plusieurs semaines. Si vous le souhaitez, vous pouvez ouvrir la campagne par leur arrivée au fort. Dans ce cas, cette scène remplace les questions posées au début du scénario 1. Les personnages ne se connaissent pas encore. Lisez ou paraphrasez le texte suivant.
        </p>
        <ALire>
          <p>
            Le chariot roule sous la pluie depuis le matin. Il s’arrête enfin, et quelqu’un ouvre la bâche. Vous voyez un vieux fort adossé à la montagne et une cour vide. Un drapeau impérial trempé pend au-dessus de la porte. Des gardes vous passent des fers aux poignets.
          </p>
          <p>
            On vous conduit à l’intérieur. Un soldat est assis à une table, devant un gros registre. À côté de lui, de l’eau goutte du plafond dans un seau. Le soldat range vos affaires derrière sa chaise, puis il trempe sa plume dans l’encre. « Votre nom. Et pourquoi vous êtes là. »
          </p>
        </ALire>
        <p>
          Chaque joueur répond pour son personnage. Le personnage a le droit de mentir, car le soldat écrit ce qu’on lui dit sans rien vérifier. Demandez aussi à chaque joueur quel objet on a confisqué à son personnage. Il pourra le récupérer au scénario 1.
        </p>
        <p>
          Résumez ensuite les semaines de prison. Certaines nuits, les personnages entendent quelqu’un marcher dans la pièce au-dessus de leur cellule. Quand ils posent la question, les gardes répondent que cette pièce est vide. En réalité, c’est Ammar qu’ils entendent. L’Empire cache sa présence même aux soldats du fort. Passez ensuite au scénario 1.
        </p>
      </BookSection>

      <BookSection title="Déroulement">
        <TitreScenario id="act-i/prison-escape" />
        <p>
          Les elfes attaquent en pleine nuit. En face de la cellule des personnages, une grille s’arrache du mur et libère <Pnj slug="srifa">S’rifa</Pnj>. C’est une contrebandière khajiite, du peuple des hommes-chats. Elle propose d’ouvrir la cellule des personnages s’ils l’emmènent avec eux.
        </p>
        <p>
          Le fort est en feu, et les personnages n’ont pas le temps de tout sauver. Leurs affaires sont enfermées à l’étage. Un jeune soldat est coincé sous une poutre. Et un espion du Thalmor est en train de voler les documents d’Ammar.
        </p>
        <p>
          Pour sortir, les personnages doivent traverser la cour. La <Pnj slug="justiciar-larethil">justicière Larethil</Pnj>, qui commande l’attaque, s’y trouve avec Ammar, son prisonnier. Elle est bien trop forte pour des personnages débutants. Mais elle est pressée, et un groupe rusé peut lui arracher Ammar.
        </p>
        <TitreScenario id="act-i/the-pursuit" />
        <p>
          Il reste quatre heures avant l’aube. Les personnages descendent la montagne vers Lenclume, le pays des Rougegardes. Les Rougegardes détestent les Hauts-Elfes, et les soldats de Larethil devront faire demi-tour au lever du soleil. Jusque-là, les personnages choisissent leur chemin et effacent leurs traces. En route, ils trouvent Fenn, un soldat de dix-sept ans qui s’est démis la cheville.
        </p>
        <p>
          Des soldats impériaux peuvent aussi se lancer à leur poursuite. Le <Pnj slug="captain-rorik-varo">capitaine Rorik Varo</Pnj>, qui commandait le fort, a perdu ses hommes et a trouvé les cellules ouvertes. Si les personnages ne l’ont pas convaincu de leur innocence, il croit qu’ils ont aidé les elfes.
        </p>
        <TitreScenario id="act-i/the-refuge" />
        <p>
          Au matin, les personnages arrivent à Puits-Maigre. Les soixante habitants de ce village aident les fugitifs, mais ils surveillent la route. Les personnages peuvent y manger, se faire soigner et passer à la forge. Ils ont aussi le temps d’examiner les documents d’Ammar. L’un d’eux est la carte d’une ruine dwemer, l’Airain creux. Seul un érudit peut la déchiffrer.
        </p>
        <p>
          Au village, quelqu’un leur donne deux noms : l’archiviste <Pnj slug="archivist-celinne-fairmont">Celinne Fairmont</Pnj>, qui vit à Haltevoie, et le marchand <Pnj slug="factor-salim-jarin">Salim Jarin</Pnj>, qui vit à Sentinelle. Les personnages choisissent l’une de ces deux villes, et l’acte II y commence dix jours plus tard. Ils ne doivent pas trop traîner. Trois hommes de Larethil, déguisés en marchands, arriveront au village dans quelques heures.
        </p>
      </BookSection>

      <BookSection title="Informations à noter">
        <p>
          À la fin de chaque séance, répondez aux questions suivantes et notez vos réponses. Elles vous serviront pendant toute la campagne.
        </p>
        <BookHeading>Le groupe a-t-il le dossier ?</BookHeading>
        <p>
          Le dossier est l’étui de cuir où sont rangés les trois documents d’Ammar. Le premier est la liste des machines achetées par le Thalmor. Le deuxième est la carte de l’Airain creux. Le troisième est un ordre signé par Vaelion Sul, un archimage haut-elfe. Vaelion est l’adversaire principal de la campagne, mais les joueurs ne le savent pas encore.
        </p>
        <p>
          Si les personnages n’ont pas le dossier, la campagne continue grâce à S’rifa. Trois semaines avant l’attaque, elle traversait le fort en pleine nuit avec sa marchandise. Elle est tombée sur la carte et a cru que c’était celle d’un trésor. Elle l’a donc recopiée.
        </p>
        <p>
          Si S’rifa s’évade avec le groupe, elle finit par lui montrer cette copie. Si le groupe l’a abandonnée ou l’a mise en colère, elle vend la copie à <Pnj slug="riven-sloane">Riven Sloane</Pnj>, un faussaire de Puits-Maigre. Les personnages peuvent alors la récupérer chez lui.
        </p>
        <BookHeading>Ammar est-il libre ?</BookHeading>
        <p>
          Si les personnages ont délivré Ammar, il les accompagne jusqu’au village et leur raconte toute l’affaire. Un marchand l’emmène ensuite, caché sous ses tapis, et le dépose chez des cousins. Si Larethil a gardé Ammar, S’rifa ou Riven donnent les mêmes explications à sa place.
        </p>
        <p>
          Dans tous les cas, les personnages gardent la moitié d’un petit bâton en os. Ammar a fendu ce bâton en deux, et il a envoyé l’autre moitié à Celinne ou à Salim. Quand les personnages montreront la leur, leur contact saura qu’ils viennent de la part d’Ammar.
        </p>
        <BookHeading>Le Thalmor connaît-il le visage des personnages ?</BookHeading>
        <p>
          Le Thalmor fait afficher des avis de recherche. Pour que les portraits soient ressemblants, il faut que quelqu’un ait bien vu les personnages. C’est le cas si l’un de ces événements s’est produit :
        </p>
        <ul className="mb-4 list-disc space-y-2 pl-6">
          <li>les personnages ont pris les clés de <Pnj slug="warden-brolin">Brolin</Pnj>, le gardien des cachots, puis l’ont laissé sur place ;</li>
          <li>ils ont laissé Fenn, le jeune soldat blessé, aux mains des elfes ;</li>
          <li><Pnj slug="operative-elyndor">Elyndor</Pnj>, l’espion qui fouillait le fort, a eu le temps de retenir leurs visages ;</li>
          <li>ils ont été capturés pendant la nuit ;</li>
          <li>un des faux marchands les a vus au village et s’est échappé.</li>
        </ul>
        <p>
          Dans ce cas, les personnages commencent l’acte II avec 1 point d’Attention. L’Attention mesure ce que le Thalmor sait d’eux.
        </p>
        <BookHeading>Le groupe a-t-il contracté des dettes ?</BookHeading>
        <p>
          Riven et S’rifa rendent parfois service en échange d’une promesse. Riven demandera aux personnages de tenir leur promesse à la fin du scénario 5. S’rifa le demandera au scénario 8.
        </p>
        <BookHeading>Le groupe a-t-il la lettre de Varo ?</BookHeading>
        <p>
          Les personnages peuvent trouver une lettre dans le bureau du capitaine Varo. Elle est signée par le conseiller Daro, un homme influent de la capitale. Dans cette lettre, Daro ordonne à Varo de cacher Ammar et de n’en parler à personne.
        </p>
        <p>
          Au scénario 8, Daro est prêt à beaucoup de concessions pour faire disparaître cette lettre. Elle aide aussi à convaincre la légate Serena, une générale à qui Daro a caché l’affaire.
        </p>
      </BookSection>

      <BookSection title="Mener cet acte">
        <RuleBox title="Difficulté" label="Règle">
          <p>
            Les DD de cet acte vont de 9 à 13. Un seul jet atteint 15 : celui qui permet d’arracher Ammar aux soldats.
          </p>
          <p>
            Les personnages peuvent affronter deux ou trois gardes sans grand risque. En revanche, ils ne peuvent pas vaincre Larethil et sa troupe. Dites-le clairement aux joueurs avant qu’ils n’essaient. Un jet raté fait perdre du temps, attire un garde ou blesse un personnage, mais il ne bloque jamais l’histoire.
          </p>
        </RuleBox>
        <RuleBox title="La frontière de Lenclume" label="Canon">
          <p>
            À la fin de la Grande Guerre, l’Empire a cédé une partie de Lenclume aux Hauts-Elfes pour obtenir la paix. Les Rougegardes ont refusé cet accord. Ils ont quitté l’Empire et se sont battus seuls pendant cinq ans, jusqu’au départ des Hauts-Elfes. Les plus vieux s’en souviennent, et ils l’ont raconté à leurs petits-enfants. Voilà pourquoi tout le pays déteste le Thalmor.
          </p>
        </RuleBox>
      </BookSection>
    </BookPage>
  )
}
