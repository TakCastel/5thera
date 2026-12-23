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
          Tout commence par une nuit de pluie. Les personnages sont en prison quand des soldats hauts-elfes attaquent le fort et tuent tous ceux qu’ils croisent. Nos prisonniers profitent du chaos pour s’évader. Ils courent toute la nuit dans la montagne, et au matin, ils suivent une odeur de pain chaud jusqu’à un village où se cacher.
        </p>
        <p>
          L’acte I raconte cette nuit et la matinée qui suit. Il se joue en trois scénarios : l’évasion, la fuite dans la montagne, puis le village.
        </p>
        <p>
          Pendant tout l’acte, les personnages sont pressés et ils croisent des gens qui ont besoin d’eux. S’ils s’arrêtent pour les aider, leurs poursuivants se rapprochent, mais ils se font des amis qui leur serviront plus tard. À chaque fois, laissez les joueurs décider.
        </p>
      </BookSection>

      <BookSection title="Pourquoi les Hauts-Elfes attaquent la prison">
        <p>
          Les joueurs ne le savent pas au début, mais vous, vous devez le savoir. Tout commence avec un comptable.
        </p>
        <p>
          Il s’appelle <Pnj slug="ammar-al-rihad">Ammar al-Rihad</Pnj> et il tenait les comptes d’un marchand. Un jour, il remarque que les Hauts-Elfes achètent des chariots entiers de vieilles machines. Ces machines ont été fabriquées il y a des milliers d’années par les Dwemers, un peuple qui a disparu depuis. Ammar trouve ça louche. Il vole trois feuilles qui prouvent ces achats et il les apporte à l’Empire.
        </p>
        <p>
          L’Empire est en paix avec les Hauts-Elfes, et il a très peur que la guerre recommence. Il préfère donc étouffer l’affaire. Il enferme Ammar et ses trois feuilles dans une vieille forteresse perdue en montagne, Fort Brisegrès. C’est la prison où se trouvent aussi les personnages.
        </p>
        <p>
          Les Hauts-Elfes finissent par apprendre où est Ammar. Le Thalmor, le parti qui les gouverne, envoie des soldats pour le reprendre, lui et ses feuilles. Ces soldats n’ont pas le droit d’être là. Si quelqu’un raconte ce qu’il a vu, c’est la guerre. Ils ont donc l’ordre de tuer tous les témoins, et les personnages en font partie.
        </p>
        <p>
          Dernière chose, à garder pour vous jusqu’à l’acte III. Avec toutes ces vieilles machines, les Hauts-Elfes reconstruisent un géant de métal, le Numidium, capable d’écraser une ville en marchant dessus.
        </p>
      </BookSection>

      <BookSection title="Comment commencer la partie">
        <p>
          Les personnages sont déjà en cellule et ils ne se connaissent pas encore. Demandez à chaque joueur pourquoi le sien a été arrêté. Ensuite, lisez ce texte pour les mettre dans l’ambiance.
        </p>
        <ALire>
          <p>
            Vous êtes arrivé ici dans un chariot bâché, un jour de pluie. Un soldat a écrit votre nom dans un grand registre et il a emporté vos affaires. Ensuite, on vous a fait descendre un escalier.
          </p>
          <p>
            Depuis, vous connaissez l’heure de la soupe et la toux de votre voisin. Certaines nuits, vous entendez quelqu’un marcher dans la pièce au-dessus. Quand vous demandez aux gardes qui c’est, ils répondent que la pièce est vide.
          </p>
        </ALire>
        <p>
          La personne qui marche au-dessus, c’est Ammar. L’Empire le cache même aux gardes.
        </p>
      </BookSection>

      <BookSection title="Les trois scénarios">
        <TitreScenario id="act-i/prison-escape" />
        <p>
          L’attaque fait trembler les murs, et la grille de la cellule d’en face tombe. La prisonnière qui en sort, une contrebandière, propose aux personnages de leur ouvrir s’ils l’emmènent. Les voilà dehors, mais le fort est en feu et il va bientôt s’écrouler. En chemin, ils peuvent récupérer leurs affaires, voler les trois feuilles d’Ammar ou sauver un jeune soldat coincé sous une poutre. Ils n’auront pas le temps de tout faire.
        </p>
        <p>
          Pour sortir, ils doivent traverser la cour. Ils y tombent sur <Pnj slug="justiciar-larethil">Larethil</Pnj>, la femme qui commande les soldats hauts-elfes. Elle vient de capturer Ammar et elle s’apprête à l’emmener. Aux joueurs de voir s’ils essaient de le sauver.
        </p>
        <TitreScenario id="act-i/the-pursuit" />
        <p>
          Les personnages sont dehors, sous la pluie, avec les soldats de Larethil derrière eux. En bas de la montagne, il y a la frontière d’un autre pays, Lenclume. Ses habitants, les Rougegardes, détestent les Hauts-Elfes, et les soldats n’oseront pas s’y montrer une fois le jour levé. Il faut donc arriver là-bas avant d’être rattrapé.
        </p>
        <p>
          Des soldats de l’Empire peuvent aussi se mettre à les poursuivre. Le <Pnj slug="captain-rorik-varo">capitaine Rorik Varo</Pnj> commandait le fort. Si les personnages ne l’ont pas convaincu de leur innocence, il croit qu’ils ont aidé les Hauts-Elfes à entrer.
        </p>
        <TitreScenario id="act-i/the-refuge" />
        <p>
          Au lever du jour, le groupe arrive à Puits-Maigre, un petit village de l’autre côté de la frontière. On peut enfin s’y asseoir, manger et soigner les blessés. C’est aussi là que les personnages comprennent ce qu’il y a sur les feuilles d’Ammar. L’une d’elles est une carte qui mène à une ruine dwemer, l’Airain creux.
        </p>
        <p>
          La carte est trop compliquée pour eux. Au village, on leur conseille deux personnes capables de la lire : <Pnj slug="archivist-celinne-fairmont">Celinne Fairmont</Pnj>, une archiviste qui habite Haltevoie, et <Pnj slug="factor-salim-jarin">Salim Jarin</Pnj>, un marchand qui habite Sentinelle. Les joueurs choisissent dans quelle ville ils vont. L’acte II commence quand ils y arrivent, dix jours plus tard.
        </p>
        <p>
          Ils ne peuvent pas traîner au village. Larethil a envoyé trois hommes déguisés en marchands pour les retrouver, et ils arrivent dans quelques heures.
        </p>
      </BookSection>

      <BookSection title="Ce qu’il faut noter pour la suite">
        <p>
          Ce que les joueurs font pendant cet acte aura des conséquences plus tard. À la fin de chaque séance, prenez cinq minutes pour noter où ils en sont sur ces quatre sujets.
        </p>
        <BookHeading>Est-ce qu’ils ont les feuilles d’Ammar ?</BookHeading>
        <p>
          Les trois feuilles sont rangées dans un étui en cuir, qu’on appelle « le dossier » dans toute la campagne. On y trouve la liste des machines achetées par les Hauts-Elfes, la carte de l’Airain creux, et un ordre signé par un certain Vaelion Sul. Les joueurs ne le connaissent pas encore, mais ce mage haut-elfe est le grand méchant de la campagne.
        </p>
        <p>
          Si les joueurs ont perdu le dossier, pas de panique, <Pnj slug="srifa">S’rifa</Pnj> a une copie de la carte. S’rifa, c’est la femme-chat de la cellule d’en face. Trois semaines avant l’attaque, elle n’était pas encore prisonnière. Elle se promenait la nuit dans le fort, là où elle n’avait rien à faire, et elle est tombée sur les papiers d’Ammar. Elle a vu une carte, elle a pensé à un trésor, et elle l’a recopiée en vitesse.
        </p>
        <p>
          Si les personnages se sont évadés avec elle, elle finira par leur montrer sa copie. S’ils sont partis sans elle, ou s’ils l’ont fâchée en route, elle s’en sortira toute seule et elle ira vendre la carte à <Pnj slug="riven-sloane">Riven Sloane</Pnj>, un faussaire de Puits-Maigre. Ils pourront la récupérer chez lui.
        </p>
        <BookHeading>Est-ce qu’Ammar est libre ?</BookHeading>
        <p>
          Si les personnages ont sauvé Ammar, il les suit jusqu’au village et leur explique toute l’histoire. Ensuite, il part se cacher chez des amis qui voyagent en caravane.
        </p>
        <p>
          Si Larethil l’a emmené, S’rifa ou Riven Sloane peuvent donner les mêmes explications, et l’histoire avance quand même.
        </p>
        <p>
          Dans tous les cas, Ammar laisse au groupe la moitié d’un petit bâton en os. Dites aux joueurs de la garder. En ville, Celinne ou Salim a l’autre moitié. Si les deux morceaux s’emboîtent, c’est que le groupe vient de la part d’Ammar.
        </p>
        <BookHeading>Est-ce que l’ennemi connaît leurs visages ?</BookHeading>
        <p>
          Les Hauts-Elfes vont faire afficher des avis de recherche. Pour dessiner de bons portraits, ils ont besoin d’un témoin, et trois personnes peuvent leur en servir :
        </p>
        <ul className="mb-4 list-disc space-y-2 pl-6">
          <li><Pnj slug="warden-brolin">Brolin</Pnj>, le gardien des cachots, si les personnages lui ont volé ses clés et l’ont laissé sur place.</li>
          <li>Fenn, un jeune soldat blessé qu’ils croisent dans la montagne, s’ils l’abandonnent à leurs poursuivants.</li>
          <li><Pnj slug="operative-elyndor">Elyndor</Pnj>, un espion haut-elfe qui fouillait le fort, s’il a eu le temps de bien les regarder.</li>
        </ul>
        <p>
          Les portraits seront bons aussi si le groupe s’est fait capturer pendant la nuit. Et au village, un des faux marchands peut le voir et s’échapper. Dans tous ces cas, le groupe commencera l’acte II avec 1 point d’Attention. L’Attention est un compteur qui montre à quel point les Hauts-Elfes sont sur leurs traces.
        </p>
        <BookHeading>À qui doivent-ils un service ?</BookHeading>
        <p>
          Riven Sloane et S’rifa n’aident pas toujours gratuitement. S’ils ont aidé le groupe en échange d’une promesse, ils viendront un jour la lui rappeler. Riven le fera à la fin du scénario 5, et S’rifa au scénario 8.
        </p>
        <p>
          Notez aussi si le groupe a pris une lettre dans le bureau du capitaine Varo. Un homme important de la capitale, le conseiller Daro, y donne l’ordre de cacher Ammar et de se taire. Les personnages rencontreront Daro au scénario 8. S’ils lui rendent cette lettre, il aura du mal à leur refuser son aide.
        </p>
      </BookSection>

      <BookSection title="Avant la première séance">
        <RuleBox title="Avec des personnages débutants" label="Conseil">
          <p>
            Dans cet acte, les jets sont plutôt faciles : le chiffre à atteindre, le DD, va de 9 à 13. Un seul monte à 15, quand les joueurs essaient d’arracher Ammar aux soldats.
          </p>
          <p>
            Le groupe peut se battre contre deux ou trois gardes sans trop de risques. Par contre, il ne peut pas gagner contre Larethil et ses soldats. Dites-le franchement aux joueurs avant qu’ils essaient.
          </p>
          <p>
            Quand un jet est raté, ne bloquez pas l’histoire. Le personnage peut y arriver quand même, mais il perd du temps ou il attire un garde.
          </p>
        </RuleBox>
        <RuleBox title="Pourquoi la frontière les protège" label="Canon">
          <p>
            Il y a une soixantaine d’années, l’Empire et les Hauts-Elfes se sont fait la guerre. On l’appelle la Grande Guerre. Pour les personnages, c’est l’époque de leurs grands-parents.
          </p>
          <p>
            Pour obtenir la paix, l’Empire a donné aux Hauts-Elfes une partie de Lenclume, le pays des Rougegardes. Les Rougegardes se sont sentis trahis. Ils ont continué à se battre tout seuls, et ils ont fini par chasser les Hauts-Elfes. Depuis, ils ne laissent entrer ni les soldats de l’Empire ni ceux des Hauts-Elfes.
          </p>
        </RuleBox>
      </BookSection>
    </BookPage>
  )
}
