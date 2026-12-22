/**
 * Données et règles du créateur de personnage.
 * Aligné sur les pages /regles (création, compétences, combat, magie).
 */

export const RACE_CATEGORIES = [
  { id: 'tamriel', name: 'Peuples de Tamriel', description: 'Le choix le plus simple pour une première campagne.' },
  { id: 'advanced', name: 'Peuples rares', description: 'Personne ne s’attend à vous croiser. Parlez-en d’abord au MJ.' },
  { id: 'akavir', name: 'Peuples d’Akavir', description: 'Venus du continent de l’est. Parlez-en d’abord au MJ.' },
  { id: 'daedric', name: 'Daedra', description: 'Votre personnage vient d’Oblivion. Parlez-en d’abord au MJ.' },
  { id: 'sentient', name: 'Créatures', description: 'La plupart des gens vous prendront pour un monstre. Parlez-en d’abord au MJ.' },
] as const

export type RaceCategoryId = (typeof RACE_CATEGORIES)[number]['id']

/** Un trait par peuple : une relance par séance ou un +4 dans une situation précise. */
export interface Trait {
  name: string
  rule: string
}

export interface Race {
  id: string
  name: string
  /** Forme féminine, si elle diffère. */
  fem?: string
  description: string
  lore: string
  trait: Trait
  category: RaceCategoryId
}

export const RACES = [
  // Peuples de Tamriel
  {
    id: 'imperial',
    name: 'Impérial',
    fem: 'Impériale',
    category: 'tamriel',
    description: 'Gens de Cyrodiil, à l’aise à la caserne comme à la table des négociations.',
    lore: 'Les Impériaux viennent de Cyrodiil, au centre du continent. Leurs ancêtres nédiques étaient les esclaves des Ayléides, jusqu’à la révolte menée par sainte Alessia en 1E 242. Trois Empires sont sortis de cette province depuis. À l’est, les Nibéniens commercent et étudient la magie. À l’ouest, les Coloviens cultivent la terre et remplissent les rangs de la Légion. La Grande Guerre a coûté cher à tout le monde, et beaucoup d’Impériaux parlent encore de l’Empire au présent par habitude.',
    trait: { name: 'Voix de l’Empereur', rule: 'Une fois par séance, relancez un test de Discours raté.' },
  },
  {
    id: 'breton',
    name: 'Breton',
    fem: 'Bretonne',
    category: 'tamriel',
    description: 'Gens de Hauteroche, de sang humain et elfique, difficiles à ensorceler.',
    lore: 'Les Bretons descendent des Nédiques et des Elfes Direnni, qui ont longtemps gouverné Hauteroche. Il leur en reste un don pour la magie et une résistance aux sorts des autres. Leur province est découpée en royaumes rivaux, dont Daguefilante, Haltevoie et Camlorn, où un mariage peut régler une guerre ou en provoquer une. À la Deuxième Ère, l’Alliance de Daguefilante a réuni Bretons, Rougegardes et Orques, qui s’étaient pourtant beaucoup battus. On y devient chevalier, marchand ou mage, parfois les trois dans la même famille.',
    trait: { name: 'Peau de dragon', rule: '+4 en Défense ou en Athlétisme quand l’attaque que vous évitez est un sort.' },
  },
  {
    id: 'nord',
    name: 'Nordique',
    category: 'tamriel',
    description: 'Gens de Bordeciel, endurcis au froid et prompts à relever un défi.',
    lore: 'Les Nordiques viennent d’Atmora, un continent du nord aujourd’hui pris dans la glace. Après le massacre de leur cité de Saarthal, Ysgramor est revenu avec ses Cinq Cents Compagnons et a chassé les Elfes des neiges de Bordeciel. On respecte chez eux la parole donnée, les chansons et les gens qui tiennent debout après la troisième tournée. Beaucoup prient encore Talos malgré l’interdiction du Traité de l’Or Blanc. La magie leur inspire une méfiance polie, sauf quand elle referme une plaie.',
    trait: { name: 'Cri de guerre', rule: 'Une fois par séance, relancez un test raté de Sang-froid, ou de Discours si vous cherchiez à faire peur.' },
  },
  {
    id: 'redguard',
    name: 'Rougegarde',
    category: 'tamriel',
    description: 'Gens de Lenclume, réputés pour leur maîtrise de l’épée et leur indépendance.',
    lore: 'Les Rougegardes descendent des Yokudans, dont le continent a sombré dans l’océan. La vague de guerriers du Ra Gada a débarqué en Lenclume en 1E 808 et s’y est taillé un pays. Leurs maîtres d’armes, les Ansei, savaient former une lame par la seule force de l’esprit. Quand l’Empire a cédé le sud de Lenclume au Domaine aldmeri à la fin de la Grande Guerre, la province a refusé, puis repoussé l’envahisseur sans aide. Depuis, un uniforme impérial y reçoit un accueil frais.',
    trait: { name: 'Poussée d’adrénaline', rule: 'Une fois par séance, relancez un test raté de Combat au contact ou d’Athlétisme.' },
  },
  {
    id: 'dunmer',
    name: 'Elfe noir (Dunmer)',
    fem: 'Elfe noire (Dunmer)',
    category: 'tamriel',
    description: 'Gens de Morrowind à la peau grise et aux yeux rouges, familiers du feu.',
    lore: 'Les Dunmers s’appelaient autrefois Chimers. Azura a changé leur peau et leurs yeux après la bataille du Mont Écarlate, en 1E 700, quand le Tribunal a trahi Nérévar. En 4E 5, l’Année rouge a ravagé Vvardenfell, puis les Argoniens ont envahi le sud de Morrowind. Une partie du peuple est partie pour Solstheim ou Bordeciel. Les Grandes Maisons siègent toujours, et le Nouveau Temple a rendu leur place à Azura, Boethia et Mephala. On garde chez soi les cendres des ancêtres, et on leur demande conseil.',
    trait: { name: 'Enfant de la cendre', rule: '+4 à tout test fait pour éviter ou supporter le feu, la lave ou la fumée.' },
  },
  {
    id: 'khajiit',
    name: 'Khajiit',
    fem: 'Khajiite',
    category: 'tamriel',
    description: 'Peuple félin d’Elsweyr, dont la forme dépend des lunes à la naissance.',
    lore: 'Les Khajiits naissent sous une forme fixée par les deux lunes, Masser et Secunda. Il en existe seize, du chat domestique doué de parole au fauve grand comme un cheval, et des frères peuvent n’avoir aucun trait commun. Elsweyr vit du commerce et du sucrelune, que les Mères de clan font récolter au sud. Ailleurs, les caravanes khajiites campent souvent hors des murs, parce que les gardes voient des voleurs partout. Beaucoup parlent d’eux-mêmes à la troisième personne, surtout quand cela les arrange.',
    trait: { name: 'Yeux de chat', rule: '+4 en Perception dans l’obscurité ou la pénombre.' },
  },
  {
    id: 'altmer',
    name: 'Haut-Elfe (Altmer)',
    fem: 'Haute-Elfe (Altmer)',
    category: 'tamriel',
    description: 'Gens de l’Archipel de l’Automne, mages par éducation autant que par naissance.',
    lore: 'Les Altmers se disent les héritiers directs des Aldmers, les premiers Elfes. Dans l’Archipel de l’Automne, un enfant apprend sa généalogie en même temps que ses premiers sorts. Depuis le début de la Quatrième Ère, le Thalmor y gouverne et dirige le Domaine aldmeri. C’est lui qui a mené la Grande Guerre et obtenu l’interdiction du culte de Talos. Des familles entières ont fui ce régime. Dans l’Empire, leurs voisins font rarement la différence entre un exilé et un espion.',
    trait: { name: 'Haute naissance', rule: 'Une fois par séance, relancez un test raté dans une école de magie, sans payer le coût une seconde fois.' },
  },
  {
    id: 'bosmer',
    name: 'Elfe des bois (Bosmer)',
    category: 'tamriel',
    description: 'Gens de Val-Boisé, archers et pisteurs, liés à la forêt par un serment.',
    lore: 'Les Bosmers vivent à Val-Boisé, où certains arbres abritent des villages et où d’autres se déplacent. Le Pacte vert, conclu avec le dieu Y’ffre, leur interdit d’abîmer les plantes de la forêt et leur impose de manger ce qu’ils tuent. Hors de chez eux, chacun règle la question du pain à sa façon. Leur province appartient au Domaine aldmeri, ce que tous n’ont pas choisi. Les Bosmers sont petits, bons archers et bavards, et tiennent mieux l’alcool de viande que leurs invités.',
    trait: { name: 'Parole aux bêtes', rule: '+4 en Survie pour calmer, pister ou diriger un animal.' },
  },
  {
    id: 'orsimer',
    name: 'Orque (Orsimer)',
    category: 'tamriel',
    description: 'Peuple de Malacath, forgerons et combattants à la peau verte.',
    lore: 'Les Orques sont des Elfes, même si peu de gens le leur rappellent. Selon leur légende, Boethia a dévoré le dieu Trinimac et l’a rendu sous la forme de Malacath, protecteur des bannis, et ses fidèles ont changé avec lui. Beaucoup vivent dans des forteresses où un chef règne jusqu’à ce qu’un plus fort le remplace. Leur cité d’Orsinium a été détruite et rebâtie plusieurs fois. La Légion apprécie leurs armures et les place volontiers au premier rang, ce qui se discute.',
    trait: { name: 'Rage berserk', rule: 'Une fois par combat, +4 à un test de Combat au contact si votre Santé est tombée à la moitié ou moins.' },
  },
  {
    id: 'argonian',
    name: 'Argonien',
    fem: 'Argonienne',
    category: 'tamriel',
    description: 'Peuple reptilien du Marais noir, chez lui sous l’eau et dans la vase.',
    lore: 'Les Argoniens se nomment Saxhleel, le Peuple de la racine. Les arbres Hist du Marais noir influencent leur forme et leur parlent par la sève. Il existe donc des Argoniens très différents, des Nagas massifs aux Paatrus, semblables à des crapauds. Les Dunmers les ont longtemps réduits en esclavage, et l’invasion de Morrowind après l’Année rouge a soldé une partie du compte. Les Sombrécailles, enfants nés sous le signe de l’Ombre, étaient autrefois confiés à la Confrérie noire.',
    trait: { name: 'Sang du Marais', rule: 'Vous respirez sous l’eau. +4 à tout test pour résister à un poison ou à une maladie.' },
  },

  // Peuples rares
  {
    id: 'maormer',
    name: 'Maormer',
    category: 'advanced',
    description: 'Elfes des mers venus de Pyandonea, pirates et sorciers des brumes.',
    lore: 'Les Maormers vivent à Pyandonea, un archipel couvert de brume loin au sud. Ils ont la peau pâle, parfois presque transparente, et des yeux laiteux. Leur roi Orgnum passe pour immortel et envoie depuis des siècles des flottes contre l’Archipel de l’Automne. Leurs mages parlent aux tempêtes et dressent des serpents de mer. Dans les ports de Tamriel, on ne connaît d’eux que leurs voiles, ce qui donne une très mauvaise première impression. Un Maormer à terre a déserté, fait naufrage ou menti sur son origine.',
    trait: { name: 'Brume de Pyandonea', rule: '+4 en Furtivité dans la brume, sous la pluie ou en mer.' },
  },
  {
    id: 'sload',
    name: 'Sload',
    category: 'advanced',
    description: 'Peuple limace des îles de Thras, savant, patient et nécromancien.',
    lore: 'Les Sloads habitent Thras, un groupe d’îles de corail à l’ouest de Tamriel. Ils se déplacent lentement sur la terre ferme et réfléchissent longtemps avant de parler. On leur attribue la peste thrassienne, qui a tué une grande partie du continent vers 1E 2200. La Flotte de tous les pavillons, menée par le baron Bendu Olo, a coulé leurs îles en représailles. Elles sont revenues à la surface, et eux avec. Leur réputation de nécromanciens est méritée, celle de menteurs dépend du contrat.',
    trait: { name: 'Affaires des morts', rule: '+4 en Conjuration pour rappeler, interroger ou commander un mort.' },
  },
  {
    id: 'imga',
    name: 'Imga',
    category: 'advanced',
    description: 'Grands singes de Val-Boisé, admirateurs appliqués des Hauts-Elfes.',
    lore: 'Les Imgas sont de grands singes doués de parole qui vivent à Val-Boisé. Ils admirent les Hauts-Elfes au point d’imiter leurs manières, leurs titres et leurs costumes. Certains se rasent et se poudrent le visage pour leur ressembler. Ils trouvent que les humains sentent mauvais et portent parfois un mouchoir parfumé pour le leur faire savoir. Les Altmers acceptent l’hommage sans le rendre. Un Imga qui voyage seul a souvent été déçu par quelqu’un qu’il admirait.',
    trait: { name: 'Manières d’emprunt', rule: '+4 en Discours pour vous faire passer pour quelqu’un d’un rang supérieur au vôtre.' },
  },
  {
    id: 'falmer',
    name: 'Elfe des neiges (Falmer)',
    category: 'advanced',
    description: 'Survivant d’un peuple que tout le monde croit éteint.',
    lore: 'Les Elfes des neiges habitaient Bordeciel avant les Atmorans. La guerre contre Ysgramor les a presque exterminés. Ceux qui ont demandé refuge aux Dwemers ont été rendus aveugles, puis asservis, et leurs descendants hantent encore les ruines. Quelques-uns ont échappé à ce sort dans des sanctuaires d’Auri-El coupés du monde. Le seul connu des érudits, le chevalier-paladin Gelebor, en garde un. Votre personnage vient d’un lieu de ce genre. Un historien le suivrait jusqu’en prison pour lui poser des questions.',
    trait: { name: 'Enfant du givre', rule: '+4 en Survie et en Perception dans la neige, la glace et le grand froid.' },
  },
  {
    id: 'ayleid',
    name: 'Ayléide',
    category: 'advanced',
    description: 'Héritier des anciens maîtres de Cyrodiil, disparus depuis des siècles.',
    lore: 'Les Ayléides, ou Elfes sauvages, ont gouverné Cyrodiil avant les humains. Leurs cités de pierre blanche étaient éclairées par des pierres de Welkynd, et leurs esclaves bâtissaient des jardins dont on préfère oublier les détails. La révolte d’Alessia les a renversés en 1E 243. Quelques royaumes ont survécu un temps comme vassaux, puis le peuple s’est fondu dans les autres. Officiellement, il n’en reste aucun. Un survivant ou un descendant saurait lire les murs de Vilverin et intéresserait beaucoup de collectionneurs.',
    trait: { name: 'Langue des ruines', rule: '+4 à tout test pour comprendre ou manier une relique, une porte ou un piège ayléide.' },
  },

  // Akavir
  {
    id: 'tsaesci',
    name: 'Tsaesci',
    category: 'akavir',
    description: 'Peuple serpent d’Akavir, que personne ne décrit deux fois de la même façon.',
    lore: 'Certains récits donnent aux Tsaescis un corps de serpent, d’autres en font des humains comme les autres, et les plus anciens parlent de vampires immortels. Ils ont envahi Tamriel par le nord en 1E 2703, jusqu’à leur rencontre avec Reman Cyrodiil au Col pâle. Les survivants sont entrés à son service et ont formé la Garde du dragon, dont les Lames sont issues. Des potentats akaviris ont ensuite gouverné l’Empire. De cette époque restent des sabres, des familles discrètes et beaucoup de légendes.',
    trait: { name: 'Souplesse du serpent', rule: 'Une fois par séance, relancez un test raté de Défense ou d’Athlétisme fait pour éviter une attaque.' },
  },
  {
    id: 'ka_po_tun',
    name: 'Ka Po’ Tun',
    category: 'akavir',
    description: 'Peuple tigre d’Akavir, dont le roi serait devenu dragon.',
    lore: 'Les Ka Po’ Tuns forment l’empire du peuple tigre, en Akavir. Leur souverain, Tosh Raka, serait devenu le plus grand dragon du monde, à rayures noires et orange. Il a repoussé les Tsaescis et promet d’envahir leur pays, puis Tamriel. Les érudits impériaux connaissent tout cela par un seul livre, Akavir mystérieux, et se disputent sur chaque ligne. Ils ressemblent à des Khajiits sans leur être apparentés. Prononcez la comparaison devant l’un d’eux et vous apprendrez des mots nouveaux.',
    trait: { name: 'Discipline du tigre', rule: 'Une fois par séance, relancez un test raté de Sang-froid ou de Destruction.' },
  },
  {
    id: 'tang_mo',
    name: 'Tang Mo',
    category: 'akavir',
    description: 'Peuple singe des mille îles d’Akavir, aimable et courageux.',
    lore: 'Les Tang Mos vivent sur les nombreuses îles qui bordent Akavir. Le livre Akavir mystérieux les décrit comme bienveillants, simples, courageux, et souvent un peu fous. Plusieurs peuples ont essayé de les réduire en esclavage, sans jamais y parvenir longtemps. Ils se sont alliés aux Ka Po’ Tuns contre les Tsaescis. Aucun commerce régulier ne relie leurs îles à Tamriel. Celui qui débarque ici a donc fait un très long voyage, et tient sûrement à raconter pourquoi.',
    trait: { name: 'Quatre mains', rule: '+4 en Athlétisme pour grimper, sauter ou garder l’équilibre.' },
  },
  {
    id: 'akaviri',
    name: 'Akaviri de Cyrodiil',
    fem: 'Akavirie de Cyrodiil',
    category: 'akavir',
    description: 'Lignée humaine liée à la Garde du dragon et aux Lames.',
    lore: 'Après la défaite de 1E 2703, des envahisseurs d’Akavir se sont établis en Cyrodiil et ont servi Reman. Leur Garde du dragon a donné naissance aux Lames, longtemps gardes du corps des empereurs. Leurs descendants ressemblent à n’importe quel Impérial. Ils gardent un nom de famille, un sabre et quelques rites, comme à Hakoshae, dans le nord de la province. Le Thalmor a traqué les Lames avant et après la Grande Guerre. Mieux vaut aujourd’hui ne pas laisser le sabre au-dessus de la cheminée.',
    trait: { name: 'Garde du dragon', rule: 'Une fois par séance, prenez pour vous l’attaque qui vise un allié proche, avec +4 à votre test de Défense.' },
  },

  // Daedra
  {
    id: 'dremora',
    name: 'Drémora',
    category: 'daedric',
    description: 'Daedra de clan, à la peau sombre et cornu, coincé dans le monde des mortels.',
    lore: 'Les Drémoras s’appellent entre eux les Kyn. Ils servent surtout Mehrunes Dagon et vivent en clans, selon huit rangs qui vont du Varlet au Valkynaz. Un Drémora tué sur Nirn se reforme en Oblivion, avec la honte en plus. Celui que vous jouez n’a pas pu rentrer : un pacte le retient, ou son clan l’a banni. Il découvre la faim, le sommeil et les excuses. Les mortels se méfient de lui, et il les trouve mal organisés.',
    trait: { name: 'Autorité du Kyn', rule: '+4 en Discours ou en Conjuration face à un Daedra.' },
  },

  // Créatures
  {
    id: 'falmer_corrupted',
    name: 'Falmer des profondeurs',
    category: 'sentient',
    description: 'Descendant aveugle des Elfes des neiges, sorti des ruines dwemers.',
    lore: 'Quand les Elfes des neiges ont demandé asile aux Dwemers, le prix a été un champignon qui rend aveugle, puis l’esclavage. Leurs maîtres ont disparu en 1E 700. Les Falmers sont restés sous terre et y ont bâti une société à eux, avec des chamanes, des élevages de chaurus et des armes de chitine. Ils attaquent ce qui entre, et la surface leur rend la politesse. Le vôtre est monté quand même. Il sait se faire comprendre, à condition qu’on lui laisse le temps.',
    trait: { name: 'Oreille des profondeurs', rule: '+4 en Perception à l’oreille et au toucher. Vous êtes aveugle : ce qui se lit ou se regarde vous échappe.' },
  },
  {
    id: 'minotaur',
    name: 'Minotaure',
    category: 'sentient',
    description: 'Colosse à tête de taureau, gardien des ruines de l’Empire alessien.',
    lore: 'La théorie la plus répandue fait descendre les Minotaures de sainte Alessia et de Morihaus, l’Ada ailé à forme de taureau qui l’aimait. Des érudits la contestent, en général à bonne distance des intéressés. Fidèles au premier Empire, ils ont continué à garder ses ruines après sa chute. La plupart vivent aujourd’hui à l’écart, dans les bois et les montagnes de Cyrodiil. Les voyageurs les prennent pour des bêtes, et les primes offertes pour leurs cornes n’arrangent pas la conversation.',
    trait: { name: 'Charge', rule: 'Une fois par combat, +4 en Combat au contact si vous vous élancez de loin avant de frapper.' },
  },
  {
    id: 'centaur',
    name: 'Centaure',
    fem: 'Centauresse',
    category: 'sentient',
    description: 'Mi-humain, mi-cheval, habitant discret des forêts de l’ouest.',
    lore: 'Les Centaures sont si rares que beaucoup de citadins les rangent parmi les contes. On signale leurs tribus à Val-Boisé et dans quelques forêts de l’ouest, où elles évitent les routes. Les récits leur prêtent une grande sagesse et une patience limitée envers les bûcherons. Votre personnage a quitté sa harde pour une raison précise. En ville, les escaliers sont une épreuve, les auberges ne savent pas s’il faut lui proposer une chambre ou une stalle, et les enfants l’adorent.',
    trait: { name: 'Grand galop', rule: '+4 en Athlétisme pour courir, poursuivre ou fuir.' },
  },
  {
    id: 'goblin',
    name: 'Gobelin',
    fem: 'Gobeline',
    category: 'sentient',
    description: 'Petit habitant des grottes, bricoleur, chapardeur et sous-estimé.',
    lore: 'On trouve des Gobelins dans les grottes et les ruines de presque toutes les provinces. Leurs tribus se reconnaissent à leur totem, et voler celui du voisin suffit à lancer une guerre. Elles élèvent des durzogs ou des rats, posent des pièges et suivent leurs chamanes. Le reste de Tamriel les traite en vermine, ce qui leur a appris à écouter derrière les portes. Un Gobelin qui vit parmi les humains connaît le prix de tout et ne garde jamais son argent au même endroit.',
    trait: { name: 'Fouineur', rule: '+4 en Crochetage pour poser, désamorcer ou réutiliser un piège.' },
  },
  {
    id: 'ogre',
    name: 'Ogre',
    fem: 'Ogresse',
    category: 'sentient',
    description: 'Montagne de muscles, lente à s’énerver quand elle a mangé.',
    lore: 'Les Ogres vivent dans les montagnes et les collines, souvent en petites familles. Ils passent, comme les Orques, pour un peuple de Malacath, et l’on raconte que le prince a pour eux une affection bourrue. Ils peuvent soulever un cheval et ne voient pas toujours pourquoi il faudrait le reposer. Quelques-uns louent leurs bras à des caravanes ou à des carriers, qui paient en nourriture. Celui que vous jouez a appris assez de langue commune pour discuter son salaire, et compte mieux qu’on ne croit.',
    trait: { name: 'Force de carrier', rule: '+4 en Athlétisme pour soulever, pousser, retenir ou briser.' },
  },
  {
    id: 'riekling',
    name: 'Riekling',
    category: 'sentient',
    description: 'Petit habitant bleu de Solstheim, chasseur en bande et monteur de sangliers.',
    lore: 'Les Rieklings vivent à Solstheim, dans la neige et les bâtiments que les humains ont laissés. Ils montent des sangliers hirsutes, chassent en groupe et collectionnent les objets perdus, dont ils tirent des usages surprenants. Une de leurs tribus s’est installée dans l’hydromellerie de Thirsk et a prouvé qu’elle savait la tenir, à sa façon. Leur langue mêle des cris et quelques mots de nordique. Leur courage augmente avec leur nombre, et un Riekling sans tribu cherche vite à en former une nouvelle.',
    trait: { name: 'Esprit de meute', rule: 'Une fois par scène, l’aide d’un allié vous donne +4 au lieu de +2.' },
  },
  {
    id: 'harpy',
    name: 'Harpie',
    category: 'sentient',
    description: 'Créature ailée des falaises, qui vit d’ordinaire entre sœurs.',
    lore: 'Les harpies nichent en groupe dans les falaises d’Hauteroche et de Lenclume. Elles ont des ailes, des serres et une voix qui porte d’un versant à l’autre. Les bergers les accusent de toutes les brebis perdues, y compris celles qu’ils ont vendues. On sait peu de choses de leur société, car les savants qui s’approchent du nid notent surtout leur propre chute. La vôtre a quitté ses sœurs. Elle dort mal sous un toit et compte les fenêtres en entrant dans une pièce.',
    trait: { name: 'Ailes', rule: '+4 en Athlétisme pour planer, amortir une chute ou gagner un perchoir. Elles ne portent que vous, sans charge.' },
  },
  {
    id: 'lamia',
    name: 'Lamie',
    category: 'sentient',
    description: 'Créature à buste humain et corps de serpent, qui aime l’eau et les ruines.',
    lore: 'Les lamies ont un buste humain et un long corps de serpent. Elles vivent près de l’eau, dans les ruines inondées, les citernes et les estuaires. La plupart défendent leur territoire à coups de sorts et de cris. Quelques-unes parlent, marchandent et se souviennent des visages. Aucun livre sérieux ne raconte leur histoire, et elles s’en amusent. La vôtre a vécu assez près des humains pour apprendre leurs mots. Elle s’étonne encore qu’ils s’assoient sur des chaises.',
    trait: { name: 'Étreinte', rule: '+4 en Combat au contact pour saisir, retenir ou immobiliser quelqu’un.' },
  },
  {
    id: 'dreugh',
    name: 'Dreugh',
    category: 'sentient',
    description: 'Habitant des fonds marins, à carapace et tentacules.',
    lore: 'Les Dreughs vivent en mer, surtout autour de Morrowind, et passent une partie de leur vie sur la terre ferme. Les pêcheurs les chassent pour leur cire et leur carapace, dont on fait des armures. Les 36 Leçons de Vivec racontent qu’ils ont autrefois gouverné le monde, dans un âge d’avant celui-ci. Eux n’en parlent guère. Le vôtre comprend les langues de la surface et supporte l’air, mais il cherche un bassin ou une rivière dès que l’étape se prolonge.',
    trait: { name: 'Carapace', rule: 'Une fois par combat, +4 en Défense, à annoncer avant de lancer le dé.' },
  },
] as const satisfies readonly Race[]

export type RaceId = (typeof RACES)[number]['id']

export interface SubRace {
  id: string
  name: string
  fem?: string
  description: string
}

/** Lignées par peuple. Les Khajiits ont seize formes, fixées par les lunes. */
export const SUB_RACES: Partial<Record<RaceId, readonly SubRace[]>> = {
  imperial: [
    { id: 'colovian', name: 'Colovien', fem: 'Colovienne', description: 'La Colovie est l’ouest de Cyrodiil : Chorrol, Kvatch, Skingrad, Anvil. On y est fermier, soldat, ou les deux selon la saison. Les Coloviens parlent peu et respectent qui tient parole.' },
    { id: 'nibenese', name: 'Nibénien', fem: 'Nibénienne', description: 'La Nibénie suit le fleuve Niben, à l’est : Bravil, Leyawiin, Cheydinhal. On y aime la soie, les tatouages, les cultes anciens et les bonnes affaires. Les mages de guerre y forment une vraie noblesse.' },
  ],
  breton: [
    { id: 'breton', name: 'De Hauteroche', description: 'Vous venez d’un des royaumes : Daguefilante, Haltevoie, Camlorn. Vous savez à quelle hauteur s’incliner devant un duc et combien coûte un titre de chevalier.' },
    { id: 'reachman', name: 'Crevassais', fem: 'Crevassaise', description: 'Les clans de la Crevasse, à la frontière de Bordeciel et de Hauteroche, ont mêlé leur sang et leurs rites à ceux de tous les voisins. Ils honorent des esprits et des Daedra, Hircine en tête. L’Empire et les Nordiques les traitent en rebelles.' },
  ],
  redguard: [
    { id: 'crown', name: 'Couronne', description: 'Les Couronnes tiennent à l’héritage de Yokuda : ses dieux, ses noms, ses usages. Elles descendent des nobles et n’ont jamais aimé l’Empire. Le duel d’honneur y règle encore des affaires sérieuses.' },
    { id: 'forebear', name: 'Aïeul', fem: 'Aïeule', description: 'Les Aïeux descendent des guerriers du Ra Gada. Ils ont adopté des coutumes impériales et dominent des ports comme Sentinelle. Les Lhotuniques, qui cherchent une voie entre les deux camps, sont mal vus de l’un et de l’autre.' },
  ],
  dunmer: [
    { id: 'house', name: 'Des Grandes Maisons', description: 'Redoran, Telvanni, Indoril, Dres ou Sadras : votre Maison vous a donné un nom, un métier et des ennemis. Hlaalu a perdu son siège au conseil. L’esclavage y est aboli, les rancunes non.' },
    { id: 'ashlander', name: 'Cendrais', fem: 'Cendraise', description: 'Les Cendrais sont des nomades. Ils n’ont jamais accepté le Tribunal comme divin et honorent Azura, Boethia et Mephala. Leurs sages gardaient la prophétie du Nérévarine quand le Temple la condamnait.' },
  ],
  khajiit: [
    { id: 'cathay', name: 'Cathay', description: 'Masser croissante, Secunda pleine. Bipède de taille humaine, robuste. L’une des formes que l’on croise le plus souvent dans les caravanes.' },
    { id: 'cathay-raht', name: 'Cathay-raht', description: 'Masser et Secunda croissantes. Plus grand et plus fort que le Cathay, surnommé « homme-jaguar » par les Impériaux. Souvent guerrier.' },
    { id: 'suthay', name: 'Suthay', description: 'Masser et Secunda nouvelles. Bipède qui marche sur la pointe des pattes, mince et rapide.' },
    { id: 'suthay-raht', name: 'Suthay-raht', description: 'Masser nouvelle, Secunda décroissante. Un peu plus grand que le Suthay, très bon sauteur. Commun à Morrowind.' },
    { id: 'ohmes', name: 'Ohmes', description: 'Masser nouvelle, Secunda pleine. Ressemble à un Elfe des bois. Beaucoup se tatouent le visage pour qu’on ne s’y trompe plus.' },
    { id: 'ohmes-raht', name: 'Ohmes-raht', description: 'Masser nouvelle, Secunda croissante. Proche d’un humain, avec une queue et un pelage très court. Fait souvent un bon ambassadeur.' },
    { id: 'tojay', name: 'Tojay', description: 'Masser croissante, Secunda nouvelle. Forme mal décrite par les livres, sans doute proche du Cathay. Vit dans les marais et jungles du sud.' },
    { id: 'tojay-raht', name: 'Tojay-raht', description: 'Masser croissante, Secunda décroissante. Plus grand que le Tojay. Même habitat, et mêmes lacunes dans les livres.' },
    { id: 'dagi', name: 'Dagi', description: 'Masser décroissante, Secunda nouvelle. Petit et léger, habite les hautes branches de la forêt de Tenmar. Doué pour la magie.' },
    { id: 'dagi-raht', name: 'Dagi-raht', description: 'Masser et Secunda décroissantes. À peine plus grand que le Dagi, avec le même don et les mêmes arbres.' },
    { id: 'alfiq', name: 'Alfiq', description: 'Masser décroissante, Secunda pleine. Vous avez l’apparence d’un chat domestique. Vous comprenez tout, vous lancez des sorts, et vous détestez les caresses non sollicitées.' },
    { id: 'alfiq-raht', name: 'Alfiq-raht', description: 'Masser décroissante, Secunda croissante. Un peu plus grand que l’Alfiq, et susceptible sur ce point.' },
    { id: 'pahmar', name: 'Pahmar', description: 'Masser pleine, Secunda nouvelle. Allure de tigre, carrure de garde du corps. C’est souvent son métier.' },
    { id: 'pahmar-raht', name: 'Pahmar-raht', description: 'Masser pleine, Secunda décroissante. Plus massif encore que le Pahmar. Tient une porte à lui seul.' },
    { id: 'senche', name: 'Senche', description: 'Masser et Secunda pleines. Quadrupède de la taille d’un grand fauve. Accepte parfois un cavalier, par amitié ou contre paiement.' },
    { id: 'senche-raht', name: 'Senche-raht', description: 'Masser pleine, Secunda croissante. Quadrupède grand comme un cheval, plus lent que le Senche et beaucoup plus lourd. Voyez avec le MJ comment passer les portes.' },
  ],
  orsimer: [
    { id: 'stronghold', name: 'D’une forteresse', description: 'Votre clan suit le code de Malacath. Le chef a toutes les épouses et tous les soucis, la forgeronne et la sage-femme ont le vrai pouvoir. On y entre par le sang ou par un service rendu.' },
    { id: 'orsinium', name: 'D’Orsinium', description: 'Vous venez de la cité des Orques, reconstruite autant de fois que détruite. On y parle commerce, droit et ambassades, avec une forge en activité dans la pièce d’à côté.' },
  ],
  argonian: [
    { id: 'saxhleel', name: 'Saxhleel', description: 'La forme la plus courante hors du Marais noir. Vous avez grandi près d’un Hist, et son silence vous pèse quand vous vous éloignez.' },
    { id: 'lukiul', name: 'Lukiul', description: '« Assimilé ». Vous avez grandi loin des Hist, dans une ville ou sur un domaine. Les Argoniens du Marais vous trouvent des gestes d’étranger.' },
    { id: 'naga', name: 'Naga', description: 'Plus de deux mètres, une large gueule et des crocs. Les tribus nagas ont une réputation de brigands qui leur ouvre le passage.' },
    { id: 'agaceph', name: 'Agaceph', description: 'Museau étroit, couleurs vives, queue en fouet. Ces tribus vivent à l’intérieur du Marais et reçoivent peu de visites.' },
    { id: 'paatru', name: 'Paatru', description: 'Large, trapu, semblable à un crapaud. Les Paatrus passent pour paisibles tant qu’on ne vide pas leur étang.' },
    { id: 'sarpa', name: 'Sarpa', description: 'Les récits leur donnent des ailes. Les vôtres permettent de ralentir une chute, sans vraiment voler.' },
    { id: 'xal_krona', name: 'Xal-Krona', description: 'Des colosses dont on parle plus qu’on ne les voit. Mesurez votre personnage avec le MJ avant de choisir son auberge.' },
    { id: 'hapsleet', name: 'Hapsleet', description: 'Une tribu des zones humides, peu connue des étrangers. Vous en savez plus sur elle que tous les livres réunis.' },
  ],
  altmer: [],
  bosmer: [
    { id: 'bosmer', name: 'De Val-Boisé', description: 'Vous respectez le Pacte vert. Vous mangez de la viande, vous dormez dans du bois vivant, et vous pouvez réciter les histoires des conteurs de votre village.' },
    { id: 'vinedusk', name: 'Éclaireur Vinedusk', fem: 'Éclaireuse Vinedusk', description: 'Les éclaireurs Vinedusk surveillent les lisières, du côté de la Marche de la Camarde. En patrouille hors de la forêt, le Pacte vert se négocie avec sa conscience.' },
  ],
  nord: [
    { id: 'nord', name: 'De Bordeciel', description: 'Vous venez d’une des châtelleries : Blancherive, Vendeaume, Faillaise ou une autre. On y juge les gens à leurs actes, et on en parle longtemps après.' },
    { id: 'skaal', name: 'Skaal', description: 'Petit peuple du nord de Solstheim. Les Skaals croient en un seul Créateur et ne prennent à la nature que le nécessaire. Un chamane conseille le village et lit le vent.' },
  ],
  maormer: [
    { id: 'maormer', name: 'De Pyandonea', description: 'Peau pâle ou bleutée, yeux laiteux. Vous avez grandi sur un pont de navire et vous dormez mal sans roulis.' },
    { id: 'leviathan', name: 'Léviathan', description: 'Une tête et demie de plus qu’un Nordique, et des écailles. Les capitaines maormers placent les vôtres à la proue pour raccourcir les abordages.' },
  ],
  sload: [
    { id: 'sload', name: 'De Thras', description: 'Forme adulte, lourde, à l’aise à terre comme dans l’eau. Vous parlez lentement, et vos interlocuteurs finissent toujours par combler les silences.' },
    { id: 'sea_sload', name: 'Sload des mers', description: 'Mieux adapté aux grands fonds. Il vous faut mouiller votre peau chaque jour, ce qui complique la traversée d’un désert.' },
  ],
  imga: [
    { id: 'imga', name: 'De bonne société', description: 'Perruque, poudre, titre de baron qu’aucun registre ne confirme. Vous connaissez l’étiquette d’Alinor mieux que la plupart des Altmers.' },
    { id: 'imga_wild', name: 'Des bois', description: 'Votre famille n’a jamais compris l’intérêt d’une perruque. Vous vivez dans les arbres et vous trouvez vos cousins ridicules, avec affection.' },
  ],
  ayleid: [
    { id: 'ayleid', name: 'De sang pur', description: 'Votre lignée s’est cachée pendant des siècles. Vous parlez une langue morte avec l’accent de quelqu’un qui l’a apprise au berceau.' },
    { id: 'ayleid_blood', name: 'De sang mêlé', description: 'Vos parents étaient des gens ordinaires. Un bijou, un rêve ou une porte qui s’est ouverte toute seule vous a appris le reste.' },
  ],
  tsaesci: [
    { id: 'serpent', name: 'Serpent', description: 'Écailles, pupilles fendues, et une longévité dont vous évitez de parler. Vous portez une capuche en toute saison.' },
    { id: 'assimilated', name: 'Sang dilué', description: 'Vos ancêtres ont servi Reman. Il vous reste une souplesse étrange, un sabre et le silence gêné de votre grand-mère.' },
  ],
  minotaur: [
    { id: 'civilized', name: 'Des villes', description: 'Vous avez travaillé parmi les humains, comme garde, porteur ou mercenaire. Vous savez signer votre nom et passer une porte de biais.' },
    { id: 'wild', name: 'Des ruines', description: 'Votre famille garde un lieu de l’Empire alessien. Personne n’est venu vous relever depuis plusieurs siècles.' },
  ],
  falmer_corrupted: [
    { id: 'feral', name: 'Des galeries', description: 'Vous avez grandi dans une ruche, entre les chaurus et les chamanes. Vous parlez par gestes, claquements de langue et quelques mots appris.' },
    { id: 'awakened', name: 'Éveillé', fem: 'Éveillée', description: 'Quelque chose vous a rendu des souvenirs qui ne sont pas les vôtres : une chapelle, un nom, une chanson. Vous cherchez d’où ils viennent.' },
  ],
}

export function getSubRacesForRace(raceId: RaceId): readonly SubRace[] {
  return SUB_RACES[raceId] ?? []
}

export function getSubRaceById(raceId: RaceId, subRaceId: string): SubRace | undefined {
  return SUB_RACES[raceId]?.find((s) => s.id === subRaceId)
}

export function getRaceById(id: RaceId): Race | undefined {
  return RACES.find((r) => r.id === id)
}

export function getRacesByCategory(categoryId: RaceCategoryId): readonly (Race & { id: RaceId })[] {
  return RACES.filter((r) => r.category === categoryId)
}

/* ------------------------------------------------------------------ */
/* Pronom                                                              */
/* ------------------------------------------------------------------ */

export const PRONOUNS = [
  { id: 'il', name: 'Il' },
  { id: 'elle', name: 'Elle' },
  { id: 'neutre', name: 'Neutre (iel)' },
] as const

export type Pronoun = (typeof PRONOUNS)[number]['id']

function gendered(entry: { name: string; fem?: string }, pronoun: Pronoun): string {
  return pronoun === 'elle' ? (entry.fem ?? entry.name) : entry.name
}

export function getDisplayRaceName(raceId: RaceId, subRaceId?: string, pronoun: Pronoun = 'il'): string {
  const race = getRaceById(raceId)
  if (!race) return '…'
  const subRace = subRaceId ? getSubRaceById(raceId, subRaceId) : undefined
  return subRace ? `${gendered(race, pronoun)}, ${gendered(subRace, pronoun)}` : gendered(race, pronoun)
}

/* ------------------------------------------------------------------ */
/* Compétences                                                         */
/* ------------------------------------------------------------------ */

export const SKILL_CATEGORIES = [
  { id: 'combat', name: 'Combat et terrain' },
  { id: 'ruse', name: 'Ruse et parole' },
  { id: 'magie', name: 'Magie' },
] as const

/** À la création : 3 majeures (+4), 3 mineures (+2), les autres à 0. */
export const SKILLS = [
  { id: 'melee-combat', name: 'Combat au contact', category: 'combat', description: 'Frapper à l’épée, à la hache, à la dague ou à mains nues.' },
  { id: 'ranged-combat', name: 'Archerie', category: 'combat', description: 'Tirer à l’arc ou à l’arbalète, lancer un couteau.' },
  { id: 'defense', name: 'Défense', category: 'combat', description: 'Parer, bloquer au bouclier, se battre en armure lourde.' },
  { id: 'athletics', name: 'Athlétisme', category: 'combat', description: 'Courir, grimper, nager, esquiver, tenir le coup.' },
  { id: 'survival', name: 'Survie', category: 'combat', description: 'Pister, chasser, s’orienter, camper, donner les premiers soins.' },
  { id: 'stealth', name: 'Furtivité', category: 'ruse', description: 'Se cacher, suivre quelqu’un, frapper par surprise.' },
  { id: 'lockpicking', name: 'Crochetage', category: 'ruse', description: 'Ouvrir une serrure, désamorcer ou poser un piège.' },
  { id: 'pickpocket', name: 'Vol à la tire', category: 'ruse', description: 'Vider une poche, échanger deux objets, cacher une lame.' },
  { id: 'speech', name: 'Discours', category: 'ruse', description: 'Convaincre, négocier, intimider, mentir.' },
  { id: 'perception', name: 'Perception', category: 'ruse', description: 'Remarquer un piège, une embuscade ou un mensonge.' },
  { id: 'destruction', name: 'Destruction', category: 'magie', description: 'Blesser par le feu, le givre ou la foudre.' },
  { id: 'restoration', name: 'Guérison', category: 'magie', description: 'Soigner, purger un poison, repousser les morts-vivants.' },
  { id: 'illusion', name: 'Illusion', category: 'magie', description: 'Charmer, effrayer, étouffer un bruit, devenir invisible.' },
  { id: 'conjuration', name: 'Conjuration', category: 'magie', description: 'Appeler une créature ou une arme, parler aux morts.' },
  { id: 'alteration', name: 'Altération', category: 'magie', description: 'Durcir sa peau, déplacer un objet à distance, respirer sous l’eau, faire de la lumière.' },
] as const

export type SkillId = (typeof SKILLS)[number]['id']

export const MAGIC_SKILLS: readonly SkillId[] = ['destruction', 'restoration', 'illusion', 'conjuration', 'alteration']

export const SKILL_CAP = 10

/** Domaines de Savoir proposés. Le champ reste libre. */
export const SAVOIRS = [
  'Dwemers',
  'Politique impériale',
  'Daedra',
  'Ciel et étoiles',
  'Commerce',
  'Guerre',
  'Ruines ayléides',
  'Mer et navires',
  'Plantes et poisons',
  'Lois et prisons',
] as const

/* ------------------------------------------------------------------ */
/* Classes                                                             */
/* ------------------------------------------------------------------ */

/**
 * Classes de Morrowind et d'Oblivion, chacune décrite par trois compétences de cœur
 * et trois compétences d'appoint. La première compétence de cœur est obligatoire :
 * on ne propose jamais Archer à quelqu'un qui n'a pas pris Archerie.
 */
export interface TesClassData {
  id: string
  name: string
  fem?: string
  description: string
  core: readonly [string, string, string]
  side: readonly [string, string, string]
}

export const TES_CLASSES = [
  { id: 'warrior', name: 'Guerrier', fem: 'Guerrière', description: 'Vous avez appris le métier des armes avec un instructeur, un uniforme et une solde en retard.', core: ['melee-combat', 'defense', 'athletics'], side: ['survival', 'ranged-combat', 'perception'] },
  { id: 'barbarian', name: 'Barbare', description: 'Vous avez appris à vous battre dehors, contre ce qui avait faim.', core: ['survival', 'melee-combat', 'athletics'], side: ['ranged-combat', 'defense', 'perception'] },
  { id: 'knight', name: 'Chevalier', fem: 'Chevalière', description: 'Vous portez l’armure, vous connaissez les usages, et vous tenez aux deux.', core: ['defense', 'melee-combat', 'speech'], side: ['athletics', 'restoration', 'perception'] },
  { id: 'crusader', name: 'Croisé', fem: 'Croisée', description: 'Vous combattez au nom d’une cause et vous recousez ceux qui tombent avec vous.', core: ['restoration', 'melee-combat', 'defense'], side: ['destruction', 'athletics', 'speech'] },
  { id: 'archer', name: 'Archer', fem: 'Archère', description: 'Vous réglez les problèmes à cinquante pas, et vous courez quand ils se rapprochent.', core: ['ranged-combat', 'athletics', 'perception'], side: ['survival', 'stealth', 'melee-combat'] },
  { id: 'scout', name: 'Éclaireur', fem: 'Éclaireuse', description: 'Vous partez devant, vous comptez l’ennemi et vous revenez le dire.', core: ['survival', 'perception', 'stealth'], side: ['ranged-combat', 'athletics', 'melee-combat'] },
  { id: 'monk', name: 'Moine', fem: 'Moniale', description: 'Vous avez appris à vous déplacer sans bruit et à finir un combat avant qu’il commence.', core: ['melee-combat', 'stealth', 'athletics'], side: ['defense', 'restoration', 'perception'] },
  { id: 'assassin', name: 'Assassin', fem: 'Assassine', description: 'Vous frappez une fois, de près ou de loin, contre quelqu’un qui ne vous a pas vu.', core: ['stealth', 'ranged-combat', 'melee-combat'], side: ['lockpicking', 'athletics', 'perception'] },
  { id: 'thief', name: 'Voleur', fem: 'Voleuse', description: 'Vous entrez, vous prenez, vous sortez. Le reste est du travail bâclé.', core: ['lockpicking', 'stealth', 'pickpocket'], side: ['perception', 'athletics', 'speech'] },
  { id: 'acrobat', name: 'Acrobate', description: 'Les toits sont vos rues, et les gardes lèvent rarement la tête.', core: ['athletics', 'stealth', 'pickpocket'], side: ['ranged-combat', 'perception', 'lockpicking'] },
  { id: 'rogue', name: 'Roublard', fem: 'Roublarde', description: 'Vous savez parler, tricher et cogner, le plus souvent dans cet ordre.', core: ['speech', 'melee-combat', 'pickpocket'], side: ['defense', 'athletics', 'stealth'] },
  { id: 'agent', name: 'Agent', fem: 'Agente', description: 'Vous travaillez sous un faux nom pour des gens qui nieront vous connaître.', core: ['speech', 'stealth', 'illusion'], side: ['lockpicking', 'melee-combat', 'pickpocket'] },
  { id: 'bard', name: 'Barde', description: 'Vous retenez les histoires et vous savez laquelle raconter à qui.', core: ['speech', 'illusion', 'perception'], side: ['restoration', 'melee-combat', 'survival'] },
  { id: 'pilgrim', name: 'Pèlerin', fem: 'Pèlerine', description: 'Vous marchez depuis longtemps, vous parlez à tout le monde et vous savez faire un feu sous la pluie.', core: ['survival', 'speech', 'restoration'], side: ['perception', 'ranged-combat', 'athletics'] },
  { id: 'healer', name: 'Guérisseur', fem: 'Guérisseuse', description: 'Vous soignez d’abord et vous posez les questions ensuite, ce qui vous a déjà coûté cher.', core: ['restoration', 'speech', 'alteration'], side: ['perception', 'survival', 'illusion'] },
  { id: 'mage', name: 'Mage', description: 'Vous avez étudié la magie dans les livres, puis constaté que les livres sont prudents.', core: ['destruction', 'restoration', 'alteration'], side: ['conjuration', 'illusion', 'perception'] },
  { id: 'sorcerer', name: 'Sorcier', fem: 'Sorcière', description: 'Vous appelez des choses qui répondent, et vous avez appris à formuler vos demandes.', core: ['conjuration', 'illusion', 'destruction'], side: ['alteration', 'perception', 'defense'] },
  { id: 'battlemage', name: 'Mage de guerre', description: 'Vous portez une cuirasse et vous lancez le feu par-dessus la première ligne.', core: ['destruction', 'conjuration', 'defense'], side: ['melee-combat', 'alteration', 'athletics'] },
  { id: 'spellsword', name: 'Lame-sorcière', description: 'Vous avez une épée dans une main et un sort dans l’autre, et vous servez rarement deux fois le même employeur.', core: ['melee-combat', 'destruction', 'alteration'], side: ['defense', 'restoration', 'athletics'] },
  { id: 'nightblade', name: 'Lame noire', description: 'Vous effacez votre ombre avant d’entrer et le souvenir du témoin en sortant.', core: ['illusion', 'stealth', 'melee-combat'], side: ['alteration', 'destruction', 'lockpicking'] },
  { id: 'witchhunter', name: 'Chasseur de sorcières', fem: 'Chasseuse de sorcières', description: 'Vous traquez les nécromanciens avec leurs propres méthodes et un bon arc.', core: ['ranged-combat', 'conjuration', 'restoration'], side: ['perception', 'survival', 'alteration'] },
] as const satisfies readonly TesClassData[]

export type TesClass = (typeof TES_CLASSES)[number]
export type TesClassId = TesClass['id']

/**
 * Classe la plus proche des choix du joueur. Toutes les classes ont le même poids
 * (3 cœurs à 2 points, 3 appoints à 1), donc un simple produit suffit.
 * À égalité, on garde celle qui partage le plus de majeures.
 */
export function deduceClass(majors: readonly SkillId[], minors: readonly SkillId[]): TesClass {
  const weight = (id: string) => (majors.includes(id as SkillId) ? 2 : minors.includes(id as SkillId) ? 1 : 0)
  let best: { cls: TesClass; score: number; shared: number } | null = null
  for (const required of [true, false]) {
    for (const cls of TES_CLASSES) {
      if (required && weight(cls.core[0]) === 0) continue
      const score = cls.core.reduce((n, id) => n + 2 * weight(id), 0) + cls.side.reduce((n, id) => n + weight(id), 0)
      const shared = cls.core.filter((id) => weight(id) === 2).length
      if (!best || score > best.score || (score === best.score && shared > best.shared)) best = { cls, score, shared }
    }
    if (best) break
  }
  return best!.cls
}

export function getClassName(cls: TesClass, pronoun: Pronoun): string {
  const fem = 'fem' in cls ? cls.fem : undefined
  if (pronoun === 'neutre' && fem) return `${cls.name} / ${fem}`
  return gendered(cls, pronoun)
}

/* ------------------------------------------------------------------ */
/* Équipement                                                          */
/* ------------------------------------------------------------------ */

export const WEAPON_TYPES = [
  { id: 'light', name: 'Légère', damage: '1d6' },
  { id: 'one-hand', name: 'À une main', damage: '1d8' },
  { id: 'bow', name: 'Arc ou arbalète', damage: '1d8' },
  { id: 'two-hands', name: 'À deux mains', damage: '1d10' },
] as const

export type WeaponTypeId = (typeof WEAPON_TYPES)[number]['id']

/** Ce qu'on vous a pris à l'entrée de la prison. */
export interface Confiscated {
  weapon: string
  weaponType: WeaponTypeId
  item: string
  keepsake: string
}

export const EMPTY_CONFISCATED: Confiscated = { weapon: '', weaponType: 'one-hand', item: '', keepsake: '' }

export const CONFISCATED_BY_CLASS: Record<TesClassId, Confiscated> = {
  warrior: { weapon: 'Épée de la Légion, matricule limé', weaponType: 'one-hand', item: 'Pierre à aiguiser', keepsake: 'Le gobelet d’un camarade de chambrée' },
  barbarian: { weapon: 'Hache de bûcheron à long manche', weaponType: 'two-hands', item: 'Peau d’ours roulée', keepsake: 'Une dent de la bête qui a failli vous avoir' },
  knight: { weapon: 'Épée de famille, au pommeau gravé', weaponType: 'one-hand', item: 'Cire et sceau personnel', keepsake: 'Un gant qui n’est pas à vous' },
  crusader: { weapon: 'Masse bénie au temple d’Arkay', weaponType: 'one-hand', item: 'Bandages et fil solide', keepsake: 'La liste des noms pour qui vous priez' },
  archer: { weapon: 'Arc court en if', weaponType: 'bow', item: 'Douze flèches et une corde de rechange', keepsake: 'La pointe de votre premier tir réussi' },
  scout: { weapon: 'Arc de chasse', weaponType: 'bow', item: 'Carte annotée des sentiers', keepsake: 'Un sifflet à deux notes' },
  monk: { weapon: 'Bâton de marche ferré', weaponType: 'two-hands', item: 'Sandales de corde', keepsake: 'Un caillou lisse rapporté du monastère' },
  assassin: { weapon: 'Dague noircie à la suie', weaponType: 'light', item: 'Fiole vide qui sent l’amande', keepsake: 'Un contrat jamais honoré' },
  thief: { weapon: 'Couteau à lame courte', weaponType: 'light', item: 'Trousse de crochets', keepsake: 'La première clé que vous avez volée' },
  acrobat: { weapon: 'Dague à lancer', weaponType: 'light', item: 'Corde fine de quinze mètres', keepsake: 'Un ruban de votre ancienne troupe' },
  rogue: { weapon: 'Rapière achetée à crédit', weaponType: 'one-hand', item: 'Paire de dés pipés', keepsake: 'La lettre d’un créancier très poli' },
  agent: { weapon: 'Stylet caché dans une botte', weaponType: 'light', item: 'Trois sauf-conduits à trois noms', keepsake: 'La moitié d’une pièce sciée en deux' },
  bard: { weapon: 'Épée courte de théâtre, réaffûtée', weaponType: 'one-hand', item: 'Luth à cinq cordes sur six', keepsake: 'Le brouillon d’une chanson interdite' },
  pilgrim: { weapon: 'Bourdon de pèlerin', weaponType: 'two-hands', item: 'Briquet et amadou au sec', keepsake: 'De la terre de chez vous dans un sachet' },
  healer: { weapon: 'Couteau à herbes', weaponType: 'light', item: 'Sacoche de simples', keepsake: 'Le dessin d’un enfant que vous avez soigné' },
  mage: { weapon: 'Bâton de frêne', weaponType: 'two-hands', item: 'Carnet de sorts taché d’encre', keepsake: 'Votre lettre de renvoi' },
  sorcerer: { weapon: 'Dague rituelle ébréchée', weaponType: 'light', item: 'Craie, sel et trois bougies', keepsake: 'Une dent qui murmure les soirs de pluie' },
  battlemage: { weapon: 'Masse de guerre', weaponType: 'one-hand', item: 'Gemme spirituelle vide', keepsake: 'Votre insigne de compagnie, à demi fondu' },
  spellsword: { weapon: 'Sabre au fil runique', weaponType: 'one-hand', item: 'Contrat de mercenaire en deux exemplaires', keepsake: 'Le foulard de votre ancien régiment' },
  nightblade: { weapon: 'Lame courte sans reflet', weaponType: 'light', item: 'Gants de velours noir', keepsake: 'Le portrait de quelqu’un qui vous a oublié' },
  witchhunter: { weapon: 'Arbalète à carreaux d’argent', weaponType: 'bow', item: 'Livre de prières annoté', keepsake: 'L’amulette d’une victime arrivée trop tard à vous' },
}

/** Ce que porte le personnage en cours de partie. */
export const EQUIPMENT_SLOTS = [
  { id: 'weapon', name: 'Arme', hint: 'Épée courte, 1d8' },
  { id: 'shield', name: 'Bouclier', hint: '+1 en Défense' },
  { id: 'chest', name: 'Armure', hint: 'Légère, -1 dégât' },
  { id: 'head', name: 'Tête', hint: '' },
  { id: 'hands', name: 'Mains', hint: '' },
  { id: 'feet', name: 'Pieds', hint: '' },
  { id: 'amulet', name: 'Amulette', hint: '' },
  { id: 'ring', name: 'Bague', hint: '' },
] as const

export type EquipmentSlotId = (typeof EQUIPMENT_SLOTS)[number]['id']

export interface InventoryItem {
  name: string
  quantity: number
}

/* ------------------------------------------------------------------ */
/* Personnage                                                          */
/* ------------------------------------------------------------------ */

export interface PlayerCharacter {
  name: string
  pronoun: Pronoun
  raceId: RaceId
  subRaceId?: string
  /** Compétences majeures (+4). */
  primarySkills: SkillId[]
  /** Compétences mineures (+2). */
  secondarySkills: SkillId[]
  /** Points gagnés en cours de campagne. */
  progress: Partial<Record<SkillId, number>>
  savoir: string
  background: string
  /** Dernier récit proposé par l'outil, et la clé des choix dont il est tiré. */
  storyText: string
  storyKey: string
  goal: string
  fear: string
  bond: string
  customClassName: string
  confiscated: Confiscated
  equipment: Partial<Record<EquipmentSlotId, string>>
  inventory: InventoryItem[]
  spells: string[]
  gold: number
  notes: string
  /** null = au maximum. */
  health: number | null
  magic: number | null
  wounds: number
}

export const NEW_CHARACTER: PlayerCharacter = {
  name: '',
  pronoun: 'il',
  raceId: 'imperial',
  subRaceId: undefined,
  primarySkills: [],
  secondarySkills: [],
  progress: {},
  savoir: '',
  background: '',
  storyText: '',
  storyKey: '',
  goal: '',
  fear: '',
  bond: '',
  customClassName: '',
  confiscated: EMPTY_CONFISCATED,
  equipment: {},
  inventory: [],
  spells: [],
  gold: 0,
  notes: '',
  health: null,
  magic: null,
  wounds: 0,
}

export type SkillLevel = 'major' | 'minor' | 'none'

export function getSkillLevel(pc: PlayerCharacter, skillId: SkillId): SkillLevel {
  if (pc.primarySkills.includes(skillId)) return 'major'
  if (pc.secondarySkills.includes(skillId)) return 'minor'
  return 'none'
}

export function getSkillValue(pc: PlayerCharacter, skillId: SkillId): number {
  const level = getSkillLevel(pc, skillId)
  const base = level === 'major' ? 4 : level === 'minor' ? 2 : 0
  return Math.min(SKILL_CAP, base + (pc.progress[skillId] ?? 0))
}

/** Santé : 10 + le meilleur de Défense ou Athlétisme. */
export function getMaxHealth(pc: PlayerCharacter): number {
  return 10 + Math.max(getSkillValue(pc, 'defense'), getSkillValue(pc, 'athletics'))
}

/** Magie : 4 + la somme des écoles, 0 si aucune école. */
export function getMaxMagic(pc: PlayerCharacter): number {
  const sum = MAGIC_SKILLS.reduce((n, id) => n + getSkillValue(pc, id), 0)
  return sum > 0 ? 4 + sum : 0
}

/** Sang-froid : la meilleure école de magie, ou Perception. */
export function getComposure(pc: PlayerCharacter): number {
  return Math.max(getSkillValue(pc, 'perception'), ...MAGIC_SKILLS.map((id) => getSkillValue(pc, id)))
}

export function getCharacterClassName(pc: PlayerCharacter): string {
  const custom = pc.customClassName.trim()
  if (custom) return custom
  if (pc.primarySkills.length !== 3 || pc.secondarySkills.length !== 3) return ''
  return getClassName(deduceClass(pc.primarySkills, pc.secondarySkills), pc.pronoun)
}

/* ------------------------------------------------------------------ */
/* Récit proposé                                                       */
/* ------------------------------------------------------------------ */

/**
 * {Nom} = nom du personnage, {Il} / {il} = pronom.
 * Aucune phrase ne contient d'accord : le même texte sert pour il, elle et iel.
 */
const ORIGIN_STORY: Record<RaceId, string> = {
  imperial: '{Nom} a grandi en Cyrodiil, assez près d’une garnison pour en connaître les horaires et les combines.',
  breton: '{Nom} a grandi à Haltevoie, où chaque famille a un cousin à la cour et un procès en cours.',
  nord: '{Nom} a quitté Blancherive après une querelle de famille, avec une dette d’honneur et peu d’argent.',
  redguard: '{Nom} vient de Lenclume, où un uniforme impérial fait encore cracher les anciens.',
  dunmer: '{Nom} vient de Morrowind, avec un nom que tout le monde écorche hors de la province.',
  khajiit: '{Nom} a pris la route avec une caravane d’Elsweyr. Aux portes des villes, on fouillait son sac avant de demander son nom.',
  altmer: '{Nom} a quitté l’Archipel de l’Automne après un refus que le Thalmor n’a pas oublié. En terre impériale, son accent suffit à vider un banc.',
  bosmer: '{Nom} a quitté Val-Boisé sans renoncer au Pacte vert, ce qui complique chaque repas.',
  orsimer: '{Nom} a appris à forger avant d’apprendre à lire, dans un clan qui jugeait les deux utiles.',
  argonian: '{Nom} a remonté le Niben depuis le Marais noir parce que l’Hist de son village le demandait, sans dire pourquoi.',
  maormer: '{Nom} a survécu au naufrage d’un navire de Pyandonea. Les douaniers ont trouvé l’histoire trop belle.',
  sload: '{Nom} a quitté Thras pour affaires. Les affaires d’un Sload n’ont jamais rassuré un douanier.',
  imga: '{Nom} a quitté Val-Boisé avec une perruque poudrée, des manières d’Alinor et l’adresse d’un seigneur qui n’attendait aucune visite.',
  falmer: '{Nom} a quitté un sanctuaire glacé de Bordeciel qui ne figure sur aucune carte. Un collectionneur a déjà proposé un prix pour son crâne.',
  ayleid: '{Nom} a vécu sous des noms d’emprunt, de ruine en ruine, jusqu’au jour où un collectionneur a reconnu son accent.',
  tsaesci: '{Nom} a débarqué d’Akavir dans une cale fermée. L’équipage a juré n’avoir rien vu.',
  ka_po_tun: '{Nom} a traversé l’océan avec une expédition d’Akavir. Il en reste un journal de bord que personne ne sait lire.',
  tang_mo: '{Nom} a quitté les îles des Tang Mos par curiosité, à bord du premier navire assez grand.',
  akaviri: '{Nom} descend d’une lignée akavirie qui servait les Lames. Le Thalmor tient encore la liste de ces familles.',
  dremora: '{Nom} a répondu à l’appel d’un invocateur maladroit. L’homme est mort, le cercle a tenu, et la route d’Oblivion s’est refermée.',
  falmer_corrupted: '{Nom} a suivi un courant d’air jusqu’à la surface, loin des galeries de Bordeciel. En haut, personne n’a cherché à comprendre ses gestes.',
  minotaur: '{Nom} a longtemps porté les caisses d’une compagnie de mercenaires de Cyrodiil, puis son enseigne.',
  centaur: '{Nom} a quitté sa harde de Val-Boisé au galop, sur la piste d’un cerf ou d’un braconnier selon les versions.',
  goblin: '{Nom} a quitté sa tribu avec un sac de pièges et l’idée de les vendre. Au marché, on a surtout appelé la garde.',
  ogre: '{Nom} a loué ses bras à une caravane de Hauteroche, contre trois repas par jour et la promesse d’un quatrième.',
  riekling: '{Nom} a quitté Solstheim dans un tonneau de poisson, avec une lance et beaucoup d’optimisme.',
  harpy: '{Nom} nichait sur une falaise, au-dessus d’une route que l’Empire a décidé de rouvrir.',
  lamia: '{Nom} vivait dans une citerne en ruine, où des pèlerins laissaient parfois du pain et des questions.',
  dreugh: '{Nom} a suivi un chant jusque dans l’estuaire et a fini dans un filet de pêche.',
}

/** Remplace l'origine quand la lignée raconte quelque chose de plus précis. */
const LINEAGE_STORY: Record<string, string> = {
  imperial_colovian: '{Nom} a grandi dans une ferme de Colovie, où l’on envoie un enfant sur deux à la Légion.',
  imperial_nibenese: '{Nom} a grandi sur les quais du Niben, parmi les marchands de soie et les prêteurs.',
  breton_reachman: '{Nom} vient d’un clan de la Crevasse. Les postes de garde connaissent ces tatouages et les prennent pour des aveux.',
  nord_skaal: '{Nom} a quitté Solstheim pour suivre un présage. Le continent a des lois que les Skaals n’ont jamais lues.',
  redguard_crown: '{Nom} vient d’une famille des Couronnes, où l’on apprend les dieux de Yokuda avant le nom des rois.',
  redguard_forebear: '{Nom} a grandi à Sentinelle, chez des marchands du parti des Aïeux qui traitaient avec tout le monde, l’Empire compris.',
  dunmer_house: '{Nom} a servi une Grande Maison de Morrowind jusqu’au jour où le conseil a voté dans l’autre sens.',
  dunmer_ashlander: '{Nom} a quitté un campement cendrais pour chercher des pâtures que la cendre n’aurait pas couvertes.',
  bosmer_vinedusk: '{Nom} a patrouillé des années à la lisière de Val-Boisé et connaît les sentiers de contrebande par cœur.',
  orsimer_stronghold: '{Nom} a quitté sa forteresse parce qu’on n’y trouvait qu’une place de chef et qu’elle était prise.',
  orsimer_orsinium: '{Nom} a travaillé aux forges d’Orsinium et portait une lettre de la cité qui devait ouvrir des portes.',
  argonian_lukiul: '{Nom} a grandi en ville, loin de tout Hist. Les Argoniens du port lui parlaient lentement, par politesse.',
  imga_imga_wild: '{Nom} vient des forêts profondes de Val-Boisé et n’a jamais porté de perruque. En ville, on y voit la preuve d’une évasion de ménagerie.',
  ayleid_ayleid_blood: '{Nom} a hérité d’une bague ayléide et de rêves dans une langue que personne ne parlait au village.',
  tsaesci_assimilated: '{Nom} a grandi en Cyrodiil, dans une famille qui range le sabre sous le lit et change de sujet quand on parle d’Akavir.',
  minotaur_wild: '{Nom} gardait une ruine alessienne dans la montagne, jusqu’à l’arrivée de fouilleurs munis d’un permis impérial.',
}

const ARREST_STORY: Record<TesClassId, string> = {
  warrior: '{Il} a refusé un ordre devant toute la compagnie. Les témoins étaient d’accord, aucun n’a signé.',
  barbarian: 'Un sergent a voulu confisquer son arme au passage de la frontière. La discussion a occupé six hommes.',
  knight: '{Il} a relevé un défi en duel et gagné. Le perdant avait un oncle magistrat.',
  crusader: '{Il} a forcé la porte d’un notable pour y détruire un autel daedrique. À l’arrivée de la garde, l’autel avait disparu et la porte était toujours cassée.',
  archer: 'On a retrouvé une de ses flèches dans la cuisse d’un percepteur. {Il} jure avoir visé le cerf.',
  scout: '{Il} dessinait une carte des sentiers. Les patrouilles y figuraient aussi, avec leurs heures.',
  monk: '{Il} a désarmé deux gardes à mains nues pour protéger un vieil homme. Le rapport parle d’une bande de dix.',
  assassin: 'Le contrat était simple, et la cible prévenue. Les gardes attendaient derrière le rideau.',
  thief: '{Il} a ouvert en une minute un coffre réputé inviolable. Le propriétaire avait invité la garde à la démonstration.',
  acrobat: 'Pour gagner un pari, {il} a traversé les toits d’un poste-frontière. La dernière tuile a cédé au-dessus du corps de garde.',
  rogue: '{Il} a vendu le même cheval à deux officiers. Ils ont fini par dîner ensemble.',
  agent: '{Il} portait une lettre pour quelqu’un qui n’existe pas. Le capitaine qui l’a ouverte attendait cette erreur depuis un mois.',
  bard: '{Il} a chanté dans une taverne de garnison une ballade sur le Traité de l’Or Blanc. Le troisième couplet nommait un noble présent dans la salle.',
  pilgrim: '{Il} suivait une route de pèlerinage que la guerre a coupée en deux. Son sauf-conduit portait le mauvais sceau.',
  healer: '{Il} a recousu un blessé sans demander son nom. L’homme commandait une bande de rebelles, et le fil a servi de preuve.',
  mage: 'Une de ses expériences a changé le puits du village en brouillard pendant trois jours. {Il} a laissé un mot d’excuses, signé.',
  sorcerer: '{Il} a rappelé un mort pour lui poser une question. La veuve était dans la pièce.',
  battlemage: '{Il} a arrêté des pillards d’un seul sort. La grange du juge de paix se trouvait juste derrière.',
  spellsword: 'Sa compagnie de mercenaires a changé de camp pendant la nuit. {Il} montait la garde et personne n’a pensé à prévenir.',
  nightblade: '{Il} avait effacé son ombre, ses pas et la mémoire d’un témoin. La maison en comptait deux.',
  witchhunter: '{Il} a suivi un nécromancien jusqu’à sa porte, qui était aussi celle du bailli.',
}

const CLOSING_STORY =
  'Depuis, {il} attend dans une forteresse impériale à moitié ruinée, sur la frontière entre Cyrodiil et Lenclume. On a noté son nom dans le registre, sans date de sortie.'

type StoryInput = Pick<PlayerCharacter, 'name' | 'pronoun' | 'raceId' | 'subRaceId' | 'primarySkills' | 'secondarySkills'>

/** Empreinte des choix : si elle change, le récit proposé n'est plus à jour. */
export function getStoryKey(pc: StoryInput): string {
  return [
    pc.name.trim(),
    pc.pronoun,
    pc.raceId,
    pc.subRaceId ?? '',
    deduceClass(pc.primarySkills, pc.secondarySkills).id,
  ].join('|')
}

export function generateStory(pc: StoryInput): string {
  const pronoun = pc.pronoun === 'neutre' ? 'iel' : pc.pronoun
  const cls = deduceClass(pc.primarySkills, pc.secondarySkills)
  const origin = LINEAGE_STORY[`${pc.raceId}_${pc.subRaceId ?? ''}`] ?? ORIGIN_STORY[pc.raceId]
  return [origin, ARREST_STORY[cls.id], CLOSING_STORY]
    .join(' ')
    .replaceAll('{Nom}', pc.name.trim() || 'Votre personnage')
    .replaceAll('{Il}', pronoun[0].toUpperCase() + pronoun.slice(1))
    .replaceAll('{il}', pronoun)
}

/** Vrai si le récit vient de l'outil mais décrit d'autres choix que les choix actuels. */
export function isStoryStale(pc: PlayerCharacter): boolean {
  if (!pc.background.trim() || !pc.storyKey) return false
  if (pc.primarySkills.length !== 3 || pc.secondarySkills.length !== 3) return false
  return pc.storyKey !== getStoryKey(pc)
}

/* ------------------------------------------------------------------ */
/* Sauvegarde                                                          */
/* ------------------------------------------------------------------ */

const asText = (v: unknown, max = 4000): string => (typeof v === 'string' ? v.slice(0, max) : '')
const asCount = (v: unknown, max: number): number =>
  typeof v === 'number' && Number.isFinite(v) ? Math.min(max, Math.max(0, Math.round(v))) : 0
const asRecord = (v: unknown): Record<string, unknown> =>
  v !== null && typeof v === 'object' && !Array.isArray(v) ? (v as Record<string, unknown>) : {}
const asSkills = (v: unknown, excluded: readonly SkillId[] = []): SkillId[] => {
  if (!Array.isArray(v)) return []
  const known = SKILLS.map((s) => s.id).filter((id) => v.includes(id) && !excluded.includes(id))
  return known.slice(0, 3)
}

/** Relit une sauvegarde, même ancienne ou abîmée : tout champ douteux reprend sa valeur vide. */
export function normalizeCharacter(raw: unknown): PlayerCharacter {
  const d = asRecord(raw)
  const race = RACES.find((r) => r.id === d.raceId)
  const raceId: RaceId = race?.id ?? NEW_CHARACTER.raceId
  const subRaceId = race && typeof d.subRaceId === 'string' ? getSubRaceById(raceId, d.subRaceId)?.id : undefined
  const primarySkills = asSkills(d.primarySkills)
  const confiscated = asRecord(d.confiscated)
  const equipment = asRecord(d.equipment)
  const progress = asRecord(d.progress)
  const background = asText(d.background)
  // Les récits écrits par l'ancienne version finissaient tous ainsi et contenaient des erreurs.
  const oldStory = !('storyKey' in d) && background.includes('il croupit dans une forteresse en ruine')

  return {
    ...NEW_CHARACTER,
    name: asText(d.name, 80),
    pronoun: PRONOUNS.find((p) => p.id === d.pronoun)?.id ?? 'il',
    raceId,
    subRaceId,
    primarySkills,
    secondarySkills: asSkills(d.secondarySkills, primarySkills),
    progress: Object.fromEntries(
      SKILLS.map((s) => [s.id, asCount(progress[s.id], SKILL_CAP)]).filter(([, n]) => n !== 0)
    ),
    savoir: asText(d.savoir, 80),
    background,
    storyText: oldStory ? background : asText(d.storyText),
    storyKey: oldStory ? 'ancienne-version' : asText(d.storyKey, 400),
    goal: asText(d.goal, 300),
    fear: asText(d.fear, 300),
    bond: asText(d.bond, 300),
    customClassName: asText(d.customClassName, 60),
    confiscated: {
      weapon: asText(confiscated.weapon, 120),
      weaponType: WEAPON_TYPES.find((w) => w.id === confiscated.weaponType)?.id ?? 'one-hand',
      item: asText(confiscated.item, 120),
      keepsake: asText(confiscated.keepsake, 120),
    },
    equipment: Object.fromEntries(EQUIPMENT_SLOTS.map((s) => [s.id, asText(equipment[s.id], 120)]).filter(([, t]) => t)),
    inventory: (Array.isArray(d.inventory) ? d.inventory : [])
      .map(asRecord)
      .filter((i) => typeof i.name === 'string')
      .map((i) => ({ name: asText(i.name, 120), quantity: i.quantity === undefined ? 1 : asCount(i.quantity, 9999) })),
    spells: (Array.isArray(d.spells) ? d.spells : []).filter((s) => typeof s === 'string').map((s) => asText(s, 120)),
    gold: asCount(d.gold, 9999999),
    notes: asText(d.notes),
    health: typeof d.health === 'number' ? asCount(d.health, 99) : null,
    magic: typeof d.magic === 'number' ? asCount(d.magic, 99) : null,
    wounds: asCount(d.wounds, 3),
  }
}
