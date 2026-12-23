import Link from 'next/link'
import { BookHeading } from '@/components/BookHeading'
import { BookPage } from '@/components/BookPage'
import { BookSection } from '@/components/BookSection'
import { Hero } from '@/components/Hero'
import { Pnj } from '@/components/Pnj'
import { RuleBox } from '@/components/RuleBox'
import { ACTS, SCENARIOS, scenarioHref, type ActId } from '@/lib/scenarios'

export const metadata = { title: 'La campagne' }

/** Lien vers un scénario : son numéro et son titre actuel. */
function Scenario({ num }: { num: number }) {
  const s = SCENARIOS.find((x) => x.num === num)!
  return (
    <Link href={scenarioHref(s.id)}>
      Scénario {s.num}. {s.title}
    </Link>
  )
}

function TitreActe({ id }: { id: ActId }) {
  const act = ACTS.find((a) => a.id === id)!
  return (
    <BookHeading>
      <Link href={scenarioHref(act.id)}>
        Acte {act.roman}. {act.title}
      </Link>
    </BookHeading>
  )
}

const FIL: readonly { num: number; gain: string }[] = [
  {
    num: 1,
    gain: 'Le groupe s’est évadé et sait que des soldats hauts-elfes ont attaqué un fort de l’Empire. Il possède le dossier d’Ammar ou, à défaut, peut obtenir la copie de la carte que détient S’rifa.'
  },
  {
    num: 2,
    gain: 'Le groupe a franchi la frontière de Lenclume et approche de Puits-Maigre. Il sait que le Thalmor le recherche en raison de ce qu’il a vu.'
  },
  {
    num: 3,
    gain: 'Le groupe possède une carte illisible et connaît, dans la ville de son choix, un érudit capable de la déchiffrer. Il sait que les Hauts-Elfes construisent quelque chose près d’Alinor.'
  },
  {
    num: 4,
    gain: 'La carte est déchiffrée. Le groupe sait que la machine d’Alinor est énorme et que le Thalmor va fouiller l’Airain creux.'
  },
  {
    num: 5,
    gain: 'Le groupe a trouvé la borne numéro sept, d’où part le chemin de la ruine, et sait que l’Airain creux renferme les plans d’un navire capable de voyager dans le Vide. Les habitants qu’il a aidés lui ont donné un peu d’argent, un objet ou la promesse d’un service.'
  },
  {
    num: 6,
    gain: 'Le groupe a le journal des ingénieurs dwemers et, dans le meilleur des cas, la tablette et le fragment. Il sait que le Thalmor veut se rendre sur la lune.'
  },
  {
    num: 7,
    gain: 'Le groupe a échappé aux mercenaires de Cassian Vel. Il connaît la devise de Vaelion Sul, « Le ciel n’attend pas les empires », et part pour la capitale.'
  },
  {
    num: 8,
    gain: 'Le groupe dispose du bastion pour construire son navire. Il sait que la pierre nécessaire pour le faire voler se trouve à Anvil.'
  },
  {
    num: 9,
    gain: 'Le groupe a le cœur, intact ou fêlé. S’il avait perdu le fragment, il l’a retrouvé. Il a entendu la voix de Vaelion.'
  },
  {
    num: 10,
    gain: 'Le groupe a vu le Numidium. Il sait que le géant s’arrête lorsque Masser est visible, qu’une machine peut l’arrêter depuis la lune, et quel soir il doit partir.'
  },
  {
    num: 11,
    gain: 'Le navire est prêt. Le saboteur est démasqué, ou le navire part avec les dégâts qu’il a causés.'
  },
  {
    num: 12,
    gain: 'Le groupe est sur Masser. Si le navire a conservé au moins 2 points de Coque, il pourra servir au retour.'
  },
  {
    num: 13,
    gain: 'Le puits du Pylône est ouvert. Le groupe sait que la machine exige que quelqu’un reste assis dans son siège.'
  },
  {
    num: 14,
    gain: 'Vaelion est vaincu et le Pylône fonctionne. Le Numidium est immobilisé jusqu’au lever du jour.'
  },
  {
    num: 15,
    gain: 'Le groupe a décidé du sort de la machine en connaissance de cause. Chaque joueur a raconté ce que son personnage est devenu un an plus tard.'
  }
]

export default function Page() {
  return (
    <BookPage>
      <Hero
        art="act-iii"
        eyebrow="Réservé au maître du jeu"
        title="La campagne"
        subtitle="Des prisonniers évadés découvrent les plans d’un navire volant et partent pour la lune arrêter un géant de métal."
      />
      <p className="gm-note">
        Ce chapitre révèle l’ensemble de l’intrigue, y compris son dénouement. Il est destiné au seul maître du jeu.
      </p>

      <BookSection title="Présentation">
        <p>
          Cette campagne se déroule dans l’univers de The Elder Scrolls. Les personnages y sont d’abord les prisonniers d’un fort impérial perdu dans les montagnes. La nuit où des soldats hauts-elfes attaquent leur prison, ils s’évadent et mettent la main sur la carte d’une ruine ancienne. Cette carte les conduit aux plans d’un navire volant, puis sur Masser, la plus grande des deux lunes, où ils décident du sort du monde.
        </p>
        <p>
          La campagne comprend quinze scénarios répartis en quatre actes. Ils se jouent dans l’ordre, à raison d’un par séance environ, pour une durée totale de 55 à 60 heures. L’histoire commence aux premiers jours de l’automne, et le navire décolle environ trois mois plus tard, au début de l’hiver.
        </p>
        <p>
          Ce chapitre expose le contexte de la campagne, son adversaire principal, son déroulement et les personnages qui y jouent un rôle durable. Il n’est pas nécessaire de le retenir en détail, car chaque scénario rappelle les informations dont il a besoin. Si vous jouez prochainement, commencez par la section <a href="#premiere-seance">Préparer la première séance</a>.
        </p>
      </BookSection>

      <BookSection title="Contexte">
        <p>
          Aucune connaissance des jeux vidéo The Elder Scrolls n’est nécessaire. Cette section réunit ce qu’il faut savoir du monde pour mener la campagne.
        </p>
        <BookHeading>Nirn et ses lunes</BookHeading>
        <p>
          Le monde s’appelle Nirn. Deux lunes l’accompagnent : Secunda, petite et blanche, et Masser, immense et rouge. Une croyance répandue en fait les deux moitiés d’un dieu mort. Pour les Khajiits, un peuple d’hommes-chats, elles sont sacrées, car leur position dans le ciel à la naissance d’un enfant détermine la forme qu’il prendra en grandissant. Dans cette campagne, « la lune » désigne toujours Masser, sauf indication contraire.
        </p>
        <BookHeading>L’Empire</BookHeading>
        <p>
          L’Empire est le plus grand pays du continent de Tamriel. Des humains le dirigent depuis la Cité impériale, sa capitale, située dans la province de Cyrodiil. Il a été fondé il y a plus de six siècles par le conquérant Tiber Septim, qui est honoré depuis sa mort comme un dieu, sous le nom de Talos.
        </p>
        <BookHeading>Les Hauts-Elfes et le Thalmor</BookHeading>
        <p>
          Les Hauts-Elfes vivent sur des îles au sud-ouest du continent. Ils se considèrent comme les descendants des dieux et ne tolèrent pas l’idée qu’un homme ait pu en devenir un. Le Thalmor, la faction qui les gouverne depuis leur capitale, Alinor, veut établir la domination des elfes sur tout Tamriel.
        </p>
        <p>
          Il y a une soixantaine d’années, le Thalmor a déclenché la Grande Guerre contre l’Empire, qui l’a presque perdue. Pour obtenir la paix, l’Empire a cédé des territoires et interdit à son propre peuple le culte de Talos. Il redoute tant une nouvelle guerre qu’il préfère aujourd’hui dissimuler les crimes du Thalmor plutôt que de les dénoncer.
        </p>
        <BookHeading>Les Dwemers</BookHeading>
        <p>
          Les Dwemers étaient un peuple d’ingénieurs qui se défiait des dieux au point de vouloir en fabriquer un. Ils ont tous disparu au même instant, il y a des milliers d’années. Leurs cités subsistent sous les montagnes, et leurs machines continuent d’y monter la garde.
        </p>
      </BookSection>

      <BookSection title="L’adversaire principal">
        <p>
          L’archimage haut-elfe <Pnj slug="archmage-vaelion-sul">Vaelion Sul</Pnj> est à l’origine de tous les événements de la campagne. Ses préparatifs sont déjà avancés lorsque l’histoire commence, et les personnages n’en comprennent le but que progressivement.
        </p>
        <BookHeading>Ses motivations</BookHeading>
        <p>
          Vaelion enseignait la magie à Alinor avant la Grande Guerre. Lorsque l’armée lui a demandé ses meilleurs élèves, il en a lui-même désigné soixante. Quatre seulement sont revenus. Ils ont vieilli auprès de lui et sont devenus ses gardes.
        </p>
        <p>
          Il tient l’Empire pour responsable de la mort des cinquante-six autres, puisque la guerre n’aurait pas eu lieu sans lui. Pour ramener ses élèves, il veut remplacer l’histoire du monde par une autre, dans laquelle l’Empire n’a jamais existé. Des millions de personnes nées grâce à l’Empire disparaîtraient aussitôt. Vaelion le sait et évite d’en parler.
        </p>
        <BookHeading>Les lunes et le Pylône d’Aetherius</BookHeading>
        <p>
          Le monde pourrait suivre plusieurs histoires à la fois. Les deux lunes le contraignent à n’en conserver qu’une, comme une corde retient un bateau à son quai. Sur Masser se trouve une machine plus ancienne que tous les royaumes, le Pylône d’Aetherius, qui commande les lunes. Celui qui la contrôle peut détacher cette corde et la nouer ailleurs, c’est-à-dire choisir une autre histoire pour le monde entier. Le nœud est cependant trop serré pour Vaelion, qui doit d’abord le relâcher.
        </p>
        <BookHeading>Le Numidium</BookHeading>
        <p>
          Le Numidium est le dieu de métal que les Dwemers avaient construit avant de disparaître. Tiber Septim l’a obtenu à la fin de ses conquêtes et l’a envoyé contre Alinor, qui s’est rendue en moins d’une heure. Le géant peut raser une ville, mais son effet le plus redoutable est de mêler les histoires du monde sur son passage. Une même nuit s’y déroule de deux façons, et ceux qui l’ont vécue en gardent des souvenirs contradictoires, tous exacts. Lors de son dernier réveil, il y a plus de deux cents ans, plusieurs royaumes ennemis ont tous remporté la même guerre.
        </p>
        <p>
          Plus le Numidium marche, plus la corde se relâche. Il a été détruit lors de ce dernier réveil, et ses morceaux ont été dispersés entre toutes ces histoires. Vaelion les a retrouvés un à un et les assemble en secret sur un chantier proche d’Alinor. Le Thalmor achète partout des pièces dwemers pour remplacer celles qui manquent.
        </p>
        <p>
          Le géant a une faiblesse. Lorsque Masser brille dans le ciel, elle tend la corde et l’immobilise. Il ne repart que si un nuage la dissimule ou si elle se couche.
        </p>
        <BookHeading>Ce qui lui manque</BookHeading>
        <p>
          Vaelion possède un Oiseau du soleil, un navire volant comme les elfes en construisaient autrefois. Il lui manque la route de Masser et la clé du Pylône, un petit cristal bleu d’éthérium, une matière magique très rare. Les Dwemers préparaient le même voyage lorsqu’ils ont disparu, et la route comme la clé se trouvent dans l’une de leurs ruines, l’Airain creux.
        </p>
        <p>
          Il cherche aussi une pierre d’éthérium beaucoup plus grosse, capable de porter un navire à elle seule. Sans elle, il doit soulever l’Oiseau du soleil par sa propre magie et arrive épuisé sur la lune. Les personnages s’emparent de la clé, puis de la pierre. Vaelion décide alors de les laisser partir pour Masser et de suivre leur navire afin de leur reprendre la clé.
        </p>
      </BookSection>

      <BookSection title="Synopsis">
        <p>
          Le résumé suivant décrit le déroulement le plus probable de la campagne. Chaque scénario prévoit les principaux écarts.
        </p>

        <TitreActe id="act-i" />
        <p>
          <Pnj slug="ammar-al-rihad">Ammar al-Rihad</Pnj>, le comptable d’un marchand, a découvert que les Hauts-Elfes achetaient en secret de grandes quantités de machines anciennes. Il a volé trois documents qui le prouvent et les a remis à l’Empire. Celui-ci a étouffé l’affaire et l’a enfermé, avec ses documents, à Fort Brisegrès, la prison de montagne où les personnages purgent leur peine.
        </p>
        <p>
          <strong><Scenario num={1} />.</strong> La <Pnj slug="justiciar-larethil">justicière Larethil</Pnj> attaque le fort avec une douzaine de soldats du Thalmor pour reprendre Ammar et ses documents, avec l’ordre d’éliminer les témoins. <Pnj slug="srifa">S’rifa</Pnj>, une contrebandière khajiite, propose aux personnages d’ouvrir leur cellule s’ils l’emmènent. Leurs affaires sont enfermées à l’étage, un jeune soldat est coincé sous une poutre et Larethil s’apprête à emmener Ammar. Le fort s’effondre avant que le groupe ait eu le temps de tout sauver.
        </p>
        <p>
          <strong><Scenario num={2} />.</strong> Les soldats de Larethil poursuivent les évadés jusqu’à la frontière de Lenclume, le pays des Rougegardes. Ce peuple a continué seul la guerre que l’Empire avait abandonnée et a chassé les Hauts-Elfes de ses terres. Le Thalmor n’ose pas s’y montrer en plein jour, et les personnages doivent donc tenir jusqu’au matin.
        </p>
        <p>
          <strong><Scenario num={3} />.</strong> Le groupe atteint à l’aube Puits-Maigre, un village au bord du désert, où il peut se soigner et examiner la carte d’Ammar. Celle-ci mène à l’Airain creux, mais ses annotations sont illisibles sans l’aide d’un érudit. Deux personnes peuvent la déchiffrer, dans deux grandes villes différentes. Les personnages choisissent leur destination et repartent avant l’arrivée des hommes de Larethil, déguisés en marchands.
        </p>

        <TitreActe id="act-ii" />
        <p>
          <strong><Scenario num={4} />.</strong> Dix jours plus tard, le groupe entre en ville sous de faux noms. Le Thalmor surveille tous les spécialistes des Dwemers, et le contact des personnages se cache. Il s’agit de l’archiviste <Pnj slug="archivist-celinne-fairmont">Celinne Fairmont</Pnj> à Haltevoie, ou du marchand <Pnj slug="factor-salim-jarin">Salim Jarin</Pnj> à Sentinelle. Une fois mis en confiance, le contact déchiffre la carte et signale une réunion secrète prévue le lendemain soir. En l’espionnant, les personnages apprennent que le Thalmor s’apprête à fouiller l’Airain creux.
        </p>
        <p>
          <strong><Scenario num={5} />.</strong> Le chemin de la ruine part de la borne numéro sept, dont plus personne en ville ne connaît l’emplacement. Les habitants de la montagne peuvent y conduire le groupe, mais ils ont besoin d’aide. Des pillards attaquent un hameau la nuit, un voleur s’introduit dans les chambres fermées d’une auberge, et des bergers bloquent une route parce que trois des leurs ont disparu. Résoudre une seule de ces affaires suffit pour retrouver la borne.
        </p>
        <p>
          <strong><Scenario num={6} />.</strong> Le groupe explore l’Airain creux, dont les pièges et les gardiens de métal fonctionnent encore. Au fond de la ruine se trouve la coque inachevée d’un navire que les Dwemers destinaient à Masser. Leur atelier renferme une tablette de métal où sont gravés les plans et la route, le journal des ingénieurs et le petit cristal bleu qui sert de clé au Pylône.
        </p>
        <p>
          <strong><Scenario num={7} />.</strong> Les mercenaires du <Pnj slug="mercenary-captain-cassian-vel">capitaine Cassian Vel</Pnj> attendent le groupe à la sortie. Le Thalmor les a engagés pour rapporter la tablette et le cristal, et pour tuer les témoins. Cassian refuse d’exécuter ce dernier ordre, qu’il n’a pas osé révéler à ses compagnons. Les personnages peuvent le combattre, le tromper ou le convaincre. Le lendemain soir, ils comprennent que le Thalmor vise la lune et qu’ils peuvent s’y rendre eux aussi, à condition de réunir des mages, des ouvriers et beaucoup d’argent. Ils partent pour la Cité impériale.
        </p>

        <TitreActe id="act-iii" />
        <p>
          <strong><Scenario num={8} />.</strong> Après trois semaines de route, le groupe découvre que tout le palais connaît déjà l’existence des plans. Cinq personnages influents lui offrent un chantier, chacun en échange d’une promesse, et ces promesses sont incompatibles. Les alliances conclues lui procurent une forteresse discrète, bâtie au-dessus d’une immense cave. Les scénarios suivants l’appellent <strong>le bastion</strong>.
        </p>
        <p>
          <strong><Scenario num={9} />.</strong> La douane d’Anvil, un port de l’Empire, a saisi au Thalmor une grosse pierre d’éthérium sans en connaître la nature. Le groupe attend trois jours qu’on la lui remette. Le quatrième matin, Vaelion envoie la flotte des Hauts-Elfes reprendre la pierre et détourner l’attention de l’Empire pendant qu’il achève le Numidium. Au cours de la bataille, des voleurs emportent la pierre vers la mer au moment où quarante habitants sont pris au piège dans un bâtiment en feu. Les personnages doivent choisir où intervenir.
        </p>
        <p>
          <strong><Scenario num={10} />.</strong> Le Numidium est achevé et marche vers la Cité impériale. Il passe près d’une auberge où le groupe joue aux cartes avec Livia, une messagère. Au matin, la moitié des personnages l’a vue mourir dans le fleuve, tandis que l’autre a joué avec elle jusqu’à l’aube. Le monde ne conservera qu’une de ces deux nuits, et le groupe détermine laquelle. Au bastion, le savant <Pnj slug="mananaut-savant-irius-quill">Irius Quill</Pnj> l’aide à comprendre pourquoi la lune immobilise le géant et comment le Pylône pourrait l’arrêter définitivement.
        </p>
        <p>
          Il reste trois semaines pour agir. À la nouvelle lune, Masser sera invisible pendant trois jours et le géant marchera sans s’arrêter, jusqu’à ce que le monde n’ait plus de véritable histoire à laquelle revenir. Or un navire ne peut monter vers Masser qu’un seul soir par mois, lorsque Secunda passe devant elle. Ce soir tombe deux jours avant la nouvelle lune.
        </p>
        <p>
          <strong><Scenario num={11} />.</strong> Une quarantaine d’ouvriers travaillent au bastion sur le navire, baptisé l’Espoir de Cyrodiil. Il lui manque trois pièces, que le groupe va chercher dans un ancien dépôt de l’armée, une bibliothèque hantée et un marais. En son absence, un saboteur payé par le Thalmor endommage le navire, et une armée ennemie fouille la région à la recherche du chantier.
        </p>
        <p>
          <strong><Scenario num={12} />.</strong> L’Espoir décolle en pleine tempête et traverse pendant une nuit le Vide, l’espace obscur et glacé qui sépare Nirn des lunes et que personne n’a franchi depuis des siècles. Des Daedra, les démons de cet univers, sont attirés par le chant de la pierre et montent à l’abordage. Au matin, le navire se pose sur Masser, ou s’y écrase s’il a trop souffert.
        </p>

        <TitreActe id="act-iv" />
        <p>
          <strong><Scenario num={13} />.</strong> Le groupe découvre sous la cendre un observatoire où des familles ont vécu il y a des siècles. Le fantôme d’une vieille Khajiite, Jazhira, y demeure seul, sans bien savoir qu’elle est morte. Les personnages apprennent d’elle le coût du Pylône. Le petit cristal l’alimente pendant une nuit, après quoi quelqu’un doit rester assis dans le siège de pierre placé à son pied. Jazhira s’y est installée pour deux mois, afin que les autres aient de l’air, et y a passé toute sa vie.
        </p>
        <p>
          <strong><Scenario num={14} />.</strong> Les personnages atteignent le Pylône, et Vaelion arrive derrière eux avec les derniers de ses élèves. Il leur raconte l’histoire des soixante, leur demande la clé et les prie de le laisser agir. S’ils refusent, il les attaque, et ils doivent réveiller la machine au cours de la bataille. Le Numidium se fige alors, un pied levé au-dessus d’un village.
        </p>
        <p>
          <strong><Scenario num={15} />.</strong> Le cristal sera vide au lever du jour et le géant reprendra sa marche. Le groupe dispose de la nuit pour choisir entre deux solutions, dont il doit connaître le prix avant de se décider.
        </p>
        <p>
          La première consiste à détruire le Pylône. Le géant se brise avec lui, sur le village évacué qui se trouve sous son pied, et tous les personnages peuvent rentrer. En contrepartie, les lunes se dérèglent, et avec elles la forme des enfants khajiits. La mer submerge des ports entiers, la magie s’affaiblit pendant des années, et des malades que des sorts maintenaient en vie meurent.
        </p>
        <p>
          La seconde consiste à régler la machine pour qu’elle démonte le géant pièce par pièce. Nirn est épargné, mais un personnage ou un allié doit prendre la place de Jazhira et y passer sa vie, à moins que quelqu’un ne vienne un jour le relayer. Le géant obéit à ce gardien. Si Vaelion a survécu, il se propose pour ce rôle et en profiterait pour achever son œuvre.
        </p>
        <p>
          La campagne se termine par un épilogue situé un an plus tard. Chaque joueur raconte ce que son personnage est devenu, et ceux que le groupe a aidés ou trahis reviennent à sa rencontre.
        </p>
        <RuleBox title="Jouer une campagne plus courte" label="Conseil">
          <p>
            La campagne peut s’achever à la fin du scénario 7. Le groupe a trouvé les plans du navire avant le Thalmor et les confie à son contact, qui les cache. Privé de la route et de la clé, Vaelion ne peut pas quitter Nirn. Dans ce cas, ne mentionnez pas le géant, sauf si vous comptez reprendre la campagne plus tard.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Factions et personnages">
        <p>
          Les personnages non joueurs (PNJ) suivants apparaissent dans plusieurs scénarios. Les autres sont présentés à leur entrée en scène. Tous figurent dans la <Link href="/campagne/personnages">galerie des PNJ</Link>, et les objets importants sont décrits sur <Link href="/campagne/objets">leur propre page</Link>.
        </p>

        <BookHeading>Le Thalmor</BookHeading>
        <p>
          <strong>Larethil</strong> dirige la poursuite aux scénarios 1 et 2. Ses supérieurs la punissent d’avoir laissé échapper des témoins et l’envoient chercher du verre enchanté dans un marais, où le groupe la retrouve au scénario 11. Si elle en repart libre, elle accompagne Vaelion sur la lune.
        </p>
        <p>
          <strong><Pnj slug="agent-vaelor">Vaelor</Pnj></strong>, un jeune espion d’une grande politesse, prend sa suite à l’acte II. Il paie des informateurs et attend que le groupe commette une erreur. S’il est tué, un autre espion reprend son nom et ses fonctions.
        </p>
        <p>
          <strong><Pnj slug="inquisitor-syllandil">Syllandil</Pnj></strong>, un inquisiteur à la voix douce, fournit à Vaelion ses pièces et ses savants. Il préside la réunion secrète du scénario 4. Le plus souvent, c’est également lui qui vient chercher la grosse pierre à Anvil, au scénario 9.
        </p>
        <p>
          <strong>Vaelion</strong> n’apparaît en personne qu’au scénario 14, mais sa présence se précise peu à peu. Son nom figure au bas d’un des documents d’Ammar. Sa devise, « Le ciel n’attend pas les empires », est citée au scénario 7, puis prononcée par une voix en pleine bataille au scénario 9.
        </p>

        <BookHeading>Les cinq puissants de la Cité impériale</BookHeading>
        <p>
          Ces cinq personnages proposent leur aide au scénario 8. Notez ce que le groupe promet à chacun, car ils le lui rappelleront jusqu’à la fin de la campagne.
        </p>
        <ul className="mb-4 list-disc space-y-2 pl-6">
          <li>La <Pnj slug="legate-serena-aquilios">légate Serena Aquilios</Pnj> commande une partie de la Légion, l’armée de l’Empire. Elle est convaincue que la guerre va reprendre et refuse de la perdre une seconde fois.</li>
          <li>Le <Pnj slug="councilor-vicentius-daro">conseiller Vicentius Daro</Pnj> siège au Conseil des Anciens, qui gouverne avec l’empereur. Il a fait enfermer Ammar pour préserver la paix et veut que cette décision reste secrète.</li>
          <li>La <Pnj slug="magister-calara-vorian">magistère Calara Vorian</Pnj> appartient au Synode, une grande école de mages, et étudie l’éthérium depuis quarante ans. Elle part sur la lune avec le groupe.</li>
          <li><Pnj slug="whisper-agent-silene-noct">Silene Noct</Pnj> espionne pour le Collège des Murmures, l’école rivale du Synode. Elle embarque également. Calara et elle se détestent.</li>
          <li><Pnj slug="redoran-envoy-vedran-relas">Vedran Relas</Pnj>, un Elfe noir, est l’envoyé d’une grande famille de Morrowind, le pays où vivaient les Dwemers. Il embarque s’il est resté l’allié du groupe.</li>
        </ul>

        <BookHeading>Alliés et créanciers</BookHeading>
        <p>
          Si le groupe a contracté une dette envers eux, <Pnj slug="riven-sloane">Riven Sloane</Pnj>, un faussaire de Puits-Maigre, la réclame à la fin du scénario 5, et S’rifa au scénario 8. Cassian Vel, s’il a quitté les personnages en bons termes, vient au scénario 9 leur demander un abri pour ses compagnons.
        </p>
        <p>
          La <Pnj slug="sergeant-dalia-cassia">sergente Dalia Cassia</Pnj> défend ses soldats blessés dans le fort en feu lorsque les personnages la rencontrent, au scénario 1. Elle combat ensuite à Anvil, puis garde le bastion pendant que le groupe est sur la lune.
        </p>
      </BookSection>

      <BookSection title="Noms à ne pas confondre">
        <p>
          <strong>Le fragment et le cœur.</strong> Ces deux pierres bleues sont en éthérium. Le fragment tient dans la main. Il est découvert au scénario 6 et sert de clé au Pylône. Le cœur, de la taille d’une tête, provient d’Anvil, au scénario 9, et fait voler le navire des personnages.
        </p>
        <p>
          <strong>L’Espoir de Cyrodiil et l’Oiseau du soleil.</strong> Le premier est le navire des personnages, construit à partir d’une coque dwemer que l’Empire conservait depuis deux siècles dans un hangar sans en connaître l’usage. Le second est celui de Vaelion, que les personnages ne voient qu’à l’acte IV.
        </p>
        <p>
          <strong>Vaelion et Vaelor.</strong> Vaelion est le vieil archimage qui dirige les opérations. Vaelor est le jeune espion qui suit le groupe pour son compte. Pendant la partie, accompagnez toujours leur nom de leur fonction, « l’archimage » ou « l’espion ».
        </p>
      </BookSection>

      <BookSection title="Déroulement de la campagne">
        <p>
          Le tableau suivant indique la situation attendue du groupe à la fin de chaque scénario. Les personnages peuvent s’écarter du parcours prévu. Comparez alors leur situation à celle du tableau, et reportez-vous à l’encadré ci-dessous s’il leur manque un élément indispensable.
        </p>
        <div className="table-wrap">
          <table className="stat-table">
            <thead>
              <tr>
                <th>Scénario</th>
                <th>Durée</th>
                <th>Situation du groupe à la fin</th>
              </tr>
            </thead>
            <tbody>
              {FIL.map((f) => {
                const s = SCENARIOS.find((x) => x.num === f.num)!
                return (
                  <tr key={f.num}>
                    <td>
                      <Link href={scenarioHref(s.id)}>
                        {s.num}. {s.title}
                      </Link>
                    </td>
                    <td>{s.duree}</td>
                    <td>{f.gain}</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
        <RuleBox label="Conseil" title="Remplacer un élément perdu">
          <p>
            <strong>Le dossier d’Ammar.</strong> Cet étui de cuir contient les trois documents, dont la carte de la ruine. S’rifa a recopié la carte avant son arrestation, une nuit où elle passait sa marchandise par le fort, et la montre au groupe au scénario 2 ou 3. Si les personnages sont partis sans elle ou l’ont fâchée, elle a vendu sa copie à Riven Sloane, chez qui ils peuvent la récupérer. Cette copie suffit pour trouver la ruine, mais n’a aucune valeur de preuve devant les puissants de la capitale.
          </p>
          <p>
            <strong>Ammar.</strong> Si les soldats l’ont emmené, S’rifa ou Riven racontent son histoire et donnent les noms de Celinne et de Salim.
          </p>
          <p>
            <strong>La tablette de l’Airain creux.</strong> Cassian peut s’en emparer au scénario 7, et le groupe dispose d’une nuit pour la reprendre. À défaut, le journal des ingénieurs suffit pour construire le navire, mais le calcul de la route est plus difficile au scénario 10.
          </p>
          <p>
            <strong>Le fragment.</strong> Le Pylône ne peut pas être réveillé sans lui. Si Cassian l’a définitivement emporté au scénario 7, le Thalmor l’envoie à Anvil, où le groupe le retrouve au scénario 9.
          </p>
          <p>
            <strong>Un PNJ important.</strong> S’il meurt, un collègue ou un rival détient les mêmes informations et les fait payer plus cher.
          </p>
          <p>
            <strong>Un personnage joueur.</strong> Son joueur crée un nouveau personnage ou reprend un PNJ que le groupe connaît déjà. Accordez-lui autant de points de compétence qu’aux autres.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Préparer la première séance">
        <span id="premiere-seance" />
        <p>
          Lisez en entier le premier scénario, <Link href={scenarioHref('act-i/prison-escape')}>La Nuit où Brisegrès brûla</Link>, et parcourez le deuxième, qu’un groupe rapide peut atteindre dès la première séance. Relisez également <Link href="/regles">les règles</Link> et l’exemple de combat de la page <Link href="/regles/combat">Combat et blessures</Link>.
        </p>
        <BookHeading>Créer les personnages</BookHeading>
        <p>
          Prévoyez une demi-heure pour créer les personnages en commun. Demandez à chaque joueur pourquoi le sien a été arrêté et qui d’autre était impliqué dans l’affaire, puis faites intervenir deux de ces personnes dans les trois premiers scénarios. Le juge qui a condamné un personnage peut par exemple séjourner à l’auberge de Puits-Maigre.
        </p>
        <BookHeading>Présenter la campagne aux joueurs</BookHeading>
        <p>
          Annoncez aux joueurs que l’histoire commence par une évasion et qu’elle conduira leurs personnages jusqu’à la lune, comme l’indique la page d’accueil. Ne révélez ni le nom du géant ni l’usage que Vaelion compte faire du Pylône.
        </p>
        <BookHeading>Aborder les sujets sensibles</BookHeading>
        <p>
          Avant la première séance, demandez à chaque joueur s’il existe des sujets qu’il ne souhaite pas voir abordés. Il peut vous répondre en privé et n’a pas à se justifier. Un sujet peut faire l’objet d’une « ligne », auquel cas il est absent de la partie, ou d’un « voile », auquel cas il existe mais n’est jamais décrit : on passe directement à la scène suivante.
        </p>
        <p>
          Pour permettre aux joueurs de répondre, indiquez-leur les thèmes de la campagne :
        </p>
        <ul className="mb-4 list-disc space-y-2 pl-6">
          <li>l’emprisonnement, les interrogatoires et la torture ;</li>
          <li>la persécution religieuse des fidèles de Talos, le mépris entre les peuples et l’esclavage, qui a existé en Morrowind ;</li>
          <li>la mort possible d’habitants dans un incendie et des enfants en danger, au scénario 9 ;</li>
          <li>des souvenirs contradictoires et la crainte de devenir fou, à partir du scénario 10 ;</li>
          <li>le sacrifice possible d’un personnage, au dernier scénario.</li>
        </ul>
        <p>
          Placez d’office la torture sous un voile. Convenez aussi d’un mot ou d’un geste qui interrompt immédiatement une scène, et que chacun peut utiliser, y compris vous.
        </p>
        <BookHeading>Fabriquer le dossier</BookHeading>
        <p>
          Le dossier d’Ammar circule entre les personnages pendant plusieurs séances et se prête bien à la fabrication d’un accessoire. Il suffit de trois feuilles, d’une enveloppe et d’un cachet de cire représentant trois plumes autour d’un œil. Cet emblème est celui des complices de Vaelion au sein du Thalmor. Il réapparaît sur des caisses, des lettres et un avis de recherche. N’en expliquez pas le sens avant qu’un joueur ne le reconnaisse.
        </p>
      </BookSection>

      <BookSection title="Mener la campagne">
        <BookHeading>Annoncer le coût des choix</BookHeading>
        <p>
          La plupart des scénarios reposent sur le même dilemme. Un groupe qui se hâte conserve son avance sur l’ennemi. Un groupe qui s’arrête pour aider quelqu’un perd du temps, mais gagne un allié pour la suite. Annoncez le coût de chaque possibilité avant que les joueurs ne se décident.
        </p>
        <BookHeading>Gérer les échecs</BookHeading>
        <p>
          Un jet raté n’interrompt jamais l’histoire. Le personnage est blessé, fait du bruit ou arrive trop tard, et l’action se poursuit. Chaque scénario précise les conséquences.
        </p>
        <BookHeading>Assurer la continuité</BookHeading>
        <p>
          Au début de chaque séance, demandez à un joueur de rappeler où va le groupe et pour quelle raison. Lorsqu’un PNJ réapparaît, rappelez dans quelles circonstances les personnages l’ont rencontré.
        </p>
        <p>
          À la fin de la séance, parcourez avec les joueurs le tableau des conséquences qui conclut le scénario, cochez les événements qui se sont produits et conservez cette liste. Les scénarios suivants y font référence.
        </p>
        <BookHeading>Utiliser les horloges</BookHeading>
        <p>
          Plusieurs scénarios mesurent le temps à l’aide d’une horloge, un cercle divisé en parts appelées crans. Chaque fois que le groupe perd du temps, cochez un cran. Lorsqu’ils le sont tous, l’événement annoncé se produit : selon le scénario, l’armée arrive, le fort s’effondre ou le jour se lève. Gardez l’horloge à la vue des joueurs.
        </p>
        <RuleBox title="Légendes et événements étranges" label="Conseil">
          <p>
            Certains scénarios contiennent des légendes que rapportent les PNJ, sur l’origine des étoiles ou des deux lunes par exemple. Racontez-les avec vos propres mots.
          </p>
          <p>
            D’autres encadrés décrivent des événements étranges. À mesure que Vaelion assemble le Numidium, une autre histoire du monde devient visible un instant. Intégrez ces visions à vos descriptions sans les commenter. Leur origine est expliquée au scénario 10.
          </p>
        </RuleBox>
        <RuleBox label="Invention de campagne" title="Éléments issus des jeux et éléments inventés">
          <p>
            Le Numidium, sa destruction il y a plus de deux cents ans, les navires volants des elfes et les Mananautes, les explorateurs que l’Empire envoyait dans le ciel, proviennent des jeux The Elder Scrolls. L’événement au cours duquel plusieurs royaumes ont remporté la même guerre y porte le nom de Distorsion de l’Ouest.
          </p>
          <p>
            Vaelion, le retour du géant, le chantier d’Alinor, le Pylône et l’Espoir de Cyrodiil ont été inventés pour cette campagne. L’idée d’habiter les lunes vient de textes écrits en marge des jeux.
          </p>
        </RuleBox>
      </BookSection>
    </BookPage>
  )
}
