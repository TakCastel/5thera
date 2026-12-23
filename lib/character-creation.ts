/**
 * Données et règles du créateur de personnage.
 * Aligné sur les pages /regles (création, compétences, combat, magie).
 */

export const RACE_CATEGORIES = [
  { id: 'tamriel', name: 'Peuples de Tamriel', description: 'Voici les dix peuples qu’on croise partout en Tamriel, le continent où se passe l’histoire. Si c’est votre première partie, choisissez parmi eux.' },
  { id: 'advanced', name: 'Peuples rares', description: 'Presque personne n’a déjà rencontré quelqu’un de ce peuple, et on vous posera des questions dans chaque village. Parlez-en à votre MJ avant de choisir.' },
  { id: 'akavir', name: 'Peuples d’Akavir', description: 'Akavir est un autre continent, très loin à l’est, et presque aucun navire n’en est revenu. Votre personnage va beaucoup intriguer. Parlez-en à votre MJ avant de choisir.' },
  { id: 'daedric', name: 'Daedra', description: 'Votre personnage vient d’Oblivion, un autre monde que les gens d’ici imaginent plein de démons. Il mettra du temps à gagner leur confiance. Parlez-en à votre MJ avant de choisir.' },
  { id: 'sentient', name: 'Créatures', description: 'Dans la rue, on prendra votre personnage pour un monstre, et chaque porte de ville deviendra une aventure. Parlez-en à votre MJ avant de choisir.' },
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
    description: 'Les Impériaux sont des humains de Cyrodiil, la province au centre du continent. Leur Empire a gouverné presque tous les autres peuples pendant des siècles, et beaucoup leur en gardent rancune.',
    lore: 'Un enfant de Cyrodiil apprend tôt à parler, à compter et à reconnaître le bon bureau. Dans l’est, on fait du commerce le long du grand fleuve. Dans l’ouest, on cultive la terre, et beaucoup de jeunes s’engagent dans la Légion, l’armée de l’Empire. Il y a une soixantaine d’années, les Hauts-Elfes ont envahi le pays et pris la capitale. L’Empire l’a reprise, mais il a dû signer une paix humiliante, et presque chaque famille garde au mur l’épée d’un mort de cette guerre.',
    trait: { name: 'Voix de l’Empereur', rule: 'Une fois par séance, vous pouvez relancer un jet de Discours raté.' },
  },
  {
    id: 'breton',
    name: 'Breton',
    fem: 'Bretonne',
    category: 'tamriel',
    description: 'Les Bretons sont des humains au sang mêlé d’elfe, très doués pour la magie. Ils habitent Hauteroche, une province de collines et de châteaux au nord-ouest.',
    lore: 'Hauteroche est découpée en petits royaumes qui se font la guerre depuis toujours. Pour en arrêter une, on marie les enfants des deux rois, et il arrive que l’héritage en déclenche une autre. Un chevalier breton peut posséder un nom très ancien, une tour sans toit et une montagne de dettes, pendant que sa cousine étudie les sorts dans la seule pièce chauffée. Dès que votre personnage dira son nom de famille, un autre Breton voudra savoir pour quel roi les siens se sont battus.',
    trait: { name: 'Peau de dragon', rule: 'Quand quelqu’un vous lance un sort et que vous essayez de l’éviter, vous avez +4 à votre jet de Défense ou d’Athlétisme.' },
  },
  {
    id: 'nord',
    name: 'Nordique',
    category: 'tamriel',
    description: 'Les Nordiques sont des humains grands et solides, habitués au froid. Ils viennent de Bordeciel, un pays de montagnes et de neige tout au nord.',
    lore: 'On chante encore en Bordeciel l’histoire d’Ysgramor, un ancêtre qui a traversé la mer avec cinq cents guerriers pour venger une ville massacrée. Les Nordiques aiment ces chansons, parce qu’elles parlent de promesses tenues. Beaucoup prient Talos, un empereur devenu dieu, alors que l’Empire l’a interdit pour faire la paix avec les Hauts-Elfes. Ils se réunissent donc la nuit, dans une cave ou au fond d’un bois. Demandez-vous si votre personnage y allait, et qui d’autre le savait.',
    trait: { name: 'Cri de guerre', rule: 'Une fois par séance, vous pouvez relancer un jet de Sang-froid raté, quand vous résistez à la peur. Vous pouvez aussi vous en servir pour un jet de Discours raté, si vous cherchiez à faire peur à quelqu’un.' },
  },
  {
    id: 'redguard',
    name: 'Rougegarde',
    category: 'tamriel',
    description: 'Les Rougegardes sont des humains à la peau brune. Ils viennent de Lenclume, un pays de déserts et de ports où l’escrime s’apprend dès l’enfance.',
    lore: 'Leurs ancêtres vivaient à Yokuda, un continent que l’océan a englouti. Ils sont arrivés en Lenclume par la mer, avec leurs dieux et leurs écoles d’épée, et ils ont conquis le pays. Il y a une soixantaine d’années, l’Empire a voulu acheter la paix en donnant le sud de Lenclume aux Hauts-Elfes. Les Rougegardes ont refusé, ils ont continué la guerre sans aide et ils l’ont gagnée. Depuis, leur pays est indépendant. Dans l’Empire, on demandera à votre personnage pourquoi les siens sont partis, et il aura de quoi répondre.',
    trait: { name: 'Poussée d’adrénaline', rule: 'Une fois par séance, vous pouvez relancer un jet raté de Combat au contact ou d’Athlétisme.' },
  },
  {
    id: 'dunmer',
    name: 'Elfe noir (Dunmer)',
    fem: 'Elfe noire (Dunmer)',
    category: 'tamriel',
    description: 'Les Elfes noirs, ou Dunmers dans leur langue, ont la peau couleur de cendre et les yeux rouges. Ils viennent de Morrowind, une province volcanique du nord-est.',
    lore: 'Il y a plus de deux siècles, le grand volcan de Morrowind a explosé et a enseveli des villes entières. Les Argoniens, des hommes-lézards qu’ils avaient longtemps réduits en esclavage, en ont profité pour envahir le sud. Beaucoup d’Elfes noirs vivent en exil depuis ce temps-là, et les autres obéissent aux Grandes Maisons, de vieilles familles qui se surveillent entre elles. Partout où ils s’installent, ils gardent les cendres de leurs ancêtres et leur parlent le soir. Avant une décision importante, votre personnage leur demandera sans doute leur avis.',
    trait: { name: 'Enfant de la cendre', rule: 'Vous avez +4 à tous vos jets pour éviter ou supporter le feu, la lave ou la fumée.' },
  },
  {
    id: 'khajiit',
    name: 'Khajiit',
    fem: 'Khajiite',
    category: 'tamriel',
    description: 'Les Khajiits sont le peuple des hommes-chats et des femmes-chats. Ils viennent d’Elsweyr, une province du sud faite de déserts et de jungles.',
    lore: 'Deux lunes se lèvent sur ce monde, Masser la grande et Secunda la petite, et leur forme le jour de la naissance décide du corps d’un Khajiit. Il en existe seize, du chat de maison doué de parole au fauve de combat plus gros qu’un cheval, et deux frères peuvent ne pas se ressembler du tout. Leurs caravanes vont jusque dans les neiges du nord, mais on les prend souvent pour des voleurs et on les fait camper hors des murs. Beaucoup disent leur prénom au lieu de dire « je ». Vous pouvez parler comme ça en jouant, si ça vous amuse.',
    trait: { name: 'Yeux de chat', rule: 'Vous avez +4 en Perception dans le noir ou dans la pénombre.' },
  },
  {
    id: 'altmer',
    name: 'Haut-Elfe (Altmer)',
    fem: 'Haute-Elfe (Altmer)',
    category: 'tamriel',
    description: 'Les Hauts-Elfes, ou Altmers dans leur langue, sont très grands et ont la peau dorée. Ils viennent de l’Archipel de l’Automne, des îles du sud-ouest où l’on apprend la magie en même temps que la lecture.',
    lore: 'Un parti gouverne leurs îles, le Thalmor. Il veut que les elfes commandent à tous les autres peuples, et il a mené contre l’Empire une guerre terrible il y a une soixantaine d’années. Les Hauts-Elfes qui le critiquent disparaissent, alors des familles entières ont pris la mer de nuit pour aller vivre chez les humains. Leurs nouveaux voisins les prennent souvent pour des espions. Demandez-vous comment votre personnage a quitté son île, et qui il a laissé là-bas.',
    trait: { name: 'Haute naissance', rule: 'Une fois par séance, vous pouvez relancer un jet de magie raté. Vous ne payez pas le sort une seconde fois.' },
  },
  {
    id: 'bosmer',
    name: 'Elfe des bois (Bosmer)',
    category: 'tamriel',
    description: 'Les Elfes des bois, ou Bosmers dans leur langue, sont petits, agiles et redoutables à l’arc. Ils viennent de Val-Boisé, une immense forêt du sud-ouest.',
    lore: 'À Val-Boisé, certains arbres portent un village entier, et les plus vieux se déplacent avec leurs habitants. Il y a très longtemps, les Elfes des bois ont fait une promesse à cette forêt, le Pacte vert : ils ne blessent aucune de ses plantes, et ils mangent les bêtes qu’ils tuent. Ils se nourrissent donc de viande et taillent leurs arcs dans la corne et dans l’os. Le Pacte ne vaut que chez eux, et pourtant votre personnage hésitera peut-être devant sa première tranche de pain.',
    trait: { name: 'Parole aux bêtes', rule: 'Vous avez +4 en Survie pour calmer un animal, suivre sa piste ou lui faire faire ce que vous voulez.' },
  },
  {
    id: 'orsimer',
    name: 'Orque (Orsimer)',
    category: 'tamriel',
    description: 'Les Orques, ou Orsimers dans leur langue, sont grands, forts et verts, avec de belles défenses. Ils sont de la famille des elfes, et leurs forgerons comptent parmi les meilleurs du continent.',
    lore: 'Leur grande ville s’appelle Orsinium. Leurs voisins l’ont détruite plusieurs fois, et les Orques l’ont toujours reconstruite. Ils prient Malacath, le dieu des exclus, et beaucoup vivent en montagne, dans des forteresses où l’on règle les querelles devant le chef. D’autres s’engagent dans la Légion, l’armée de l’Empire, qui aime les placer au premier rang. Dans une ville de l’Empire, on proposera à votre personnage une hache ou des caisses à porter avant même de lui demander son métier.',
    trait: { name: 'Rage berserk', rule: 'Une fois par combat, quand il vous reste la moitié de votre Santé ou moins, vous avez +4 à un jet de Combat au contact.' },
  },
  {
    id: 'argonian',
    name: 'Argonien',
    fem: 'Argonienne',
    category: 'tamriel',
    description: 'Les Argoniens sont le peuple des hommes-lézards et des femmes-lézards. Ils viennent du Marais noir, au sud-est, ils respirent sous l’eau et ils résistent très bien aux poisons.',
    lore: 'Au milieu de leur marais poussent les Hist, des arbres plus vieux que tous les royaumes. Les Argoniens boivent leur sève, et les arbres leur envoient des rêves et des ordres. Pendant des siècles, les Elfes noirs de Morrowind sont venus les capturer pour en faire des esclaves. Quand le volcan a ravagé Morrowind, il y a plus de deux cents ans, les Argoniens ont passé la frontière à leur tour. Loin du marais, la voix des arbres s’éteint, et votre personnage doit se débrouiller sans elle.',
    trait: { name: 'Sang du Marais', rule: 'Vous respirez sous l’eau. Vous avez aussi +4 à tous vos jets pour résister à un poison ou à une maladie.' },
  },

  // Peuples rares
  {
    id: 'maormer',
    name: 'Maormer',
    category: 'advanced',
    description: 'Les Maormers sont les elfes de la mer. Ils viennent de Pyandonea, un archipel perdu dans la brume loin au sud, et beaucoup vivent de piraterie.',
    lore: 'On dit que leur roi, Orgnum, ne meurt jamais. Il déteste les Hauts-Elfes et leur envoie des flottes depuis des temps très anciens, avec des mages qui lèvent les tempêtes et des serpents de mer dressés. Dans les ports du sud, on sonne la cloche dès qu’on aperçoit leurs voiles. Si votre personnage vit à terre, il a sans doute déserté ou fait naufrage, et ses yeux tout blancs le trahiront. Préparez l’histoire qu’il raconte aux curieux, puis la vraie.',
    trait: { name: 'Brume de Pyandonea', rule: 'Vous avez +4 en Furtivité dans la brume, sous la pluie ou en mer.' },
  },
  {
    id: 'sload',
    name: 'Sload',
    category: 'advanced',
    description: 'Les Sloads sont de grosses limaces très intelligentes. Ils viennent des îles de corail de Thras, à l’ouest, et l’on dit que leurs mages savent réveiller les morts.',
    lore: 'Un Sload réfléchit longtemps avant de répondre, et il trouve les humains bien pressés. Il y a très longtemps, une peste a tué une bonne partie du continent, et on a accusé son peuple de l’avoir répandue. Les autres royaumes ont réuni la plus grande flotte de l’histoire et ont englouti ses îles, qui sont remontées depuis. Personne n’a oublié. Votre personnage devra convaincre les gens un par un, en commençant souvent par le garde à la porte de la ville.',
    trait: { name: 'Affaires des morts', rule: 'Vous avez +4 en Conjuration quand vous rappelez un mort, quand vous l’interrogez ou quand vous lui donnez un ordre.' },
  },
  {
    id: 'imga',
    name: 'Imga',
    category: 'advanced',
    description: 'Les Imgas sont de grands singes qui parlent. Ils viennent de Val-Boisé, la forêt des Elfes des bois, et ils admirent les Hauts-Elfes par-dessus tout.',
    lore: 'Ils copient les vêtements des Hauts-Elfes et leur façon de parler, ils se donnent des titres de noblesse, et certains se rasent et se poudrent le visage chaque matin. Dans la foule, ils tiennent un mouchoir parfumé sous leur nez, parce que l’odeur des humains les incommode. Les Hauts-Elfes acceptent volontiers leurs révérences et ne les invitent jamais. Pendant la campagne, votre personnage rencontrera enfin ses modèles, et ils ne lui rendront pas sa révérence.',
    trait: { name: 'Manières d’emprunt', rule: 'Vous avez +4 en Discours quand vous vous faites passer pour quelqu’un de plus important que vous.' },
  },
  {
    id: 'falmer',
    name: 'Elfe des neiges (Falmer)',
    category: 'advanced',
    description: 'Les Elfes des neiges, ou Falmers dans leur langue, ont la peau et les cheveux blancs. Tout le monde les croit disparus depuis des milliers d’années.',
    lore: 'Ils vivaient en Bordeciel, le grand pays du nord, bien avant les humains. Les ancêtres des Nordiques les ont massacrés, et presque tous les survivants se sont réfugiés sous terre chez les Dwemers, un peuple d’inventeurs qui en a fait des esclaves aveugles. Quelques-uns ont pourtant survécu dans des sanctuaires, au milieu des glaces, et votre personnage vient de l’un d’eux. Dans les auberges du nord, on chante encore la bataille où les siens sont morts, et on lui demandera de reprendre le refrain.',
    trait: { name: 'Enfant du givre', rule: 'Vous avez +4 en Survie et en Perception dans la neige, sur la glace et quand il fait très froid.' },
  },
  {
    id: 'ayleid',
    name: 'Ayléide',
    category: 'advanced',
    description: 'Les Ayléides sont des elfes très anciens, qui régnaient sur Cyrodiil, la province au centre du continent, avant les humains. D’après tous les livres, leur peuple est éteint.',
    lore: 'Ils avaient bâti des villes de pierre blanche, éclairées par des cristaux tombés du ciel, et des esclaves humains y mouraient par milliers. Ces esclaves se sont révoltés derrière une femme, Alessia, et ont fondé le premier Empire. Il reste de ces villes des ruines pleines d’objets magiques et de pièges. Votre personnage sait lire leurs inscriptions, et bien des collectionneurs paieraient une fortune pour un tel interprète, d’accord ou enchaîné.',
    trait: { name: 'Langue des ruines', rule: 'Vous avez +4 à tous vos jets pour comprendre ou utiliser un objet magique, une porte ou un piège fabriqué par les Ayléides.' },
  },

  // Akavir
  {
    id: 'tsaesci',
    name: 'Tsaesci',
    category: 'akavir',
    description: 'Les Tsaescis sont le peuple serpent d’Akavir. Il y a très longtemps, ils ont envahi Tamriel, le continent où se passe l’histoire, et une partie de leurs soldats y est restée.',
    lore: 'Aucun savant de Tamriel ne sait à quoi ils ressemblent. Un livre leur donne un long corps de serpent, un autre jure que ce sont des humains comme les autres, et le plus ancien parle de vampires. Votre personnage connaît la réponse, puisqu’il est l’un d’eux. Décidez avec votre MJ de son vrai visage sous la capuche.',
    trait: { name: 'Souplesse du serpent', rule: 'Une fois par séance, vous pouvez relancer un jet raté de Défense ou d’Athlétisme quand vous essayez d’éviter une attaque.' },
  },
  {
    id: 'ka_po_tun',
    name: 'Ka Po’ Tun',
    category: 'akavir',
    description: 'Les Ka Po’ Tun sont le peuple tigre d’Akavir. On raconte que leur roi a tant voulu devenir un dragon qu’il y est arrivé.',
    lore: 'Ce roi s’appelle Tosh Raka. C’est le plus grand dragon du monde, avec des rayures orange et noires, et il a promis de traverser un jour l’océan pour prendre Tamriel, le continent où se passe l’histoire. Les savants d’ici n’en savent pas davantage, parce qu’ils ont tous lu le même livre. Sur les routes, on prendra votre personnage pour un Khajiit, un homme-chat du sud. On lui demandera le prix de ses tapis, et il devra décider s’il corrige les gens.',
    trait: { name: 'Discipline du tigre', rule: 'Une fois par séance, vous pouvez relancer un jet raté de Destruction, ou de Sang-froid quand vous résistez à la peur.' },
  },
  {
    id: 'tang_mo',
    name: 'Tang Mo',
    category: 'akavir',
    description: 'Les Tang Mo sont le peuple singe d’Akavir. Ils vivent sur un millier d’îles, et on les dit courageux, généreux et un peu fous.',
    lore: 'Tous leurs voisins ont essayé d’en faire des esclaves, et tous ont fini par abandonner. Aujourd’hui, ils sont les alliés du peuple tigre et ils attendent la prochaine guerre en faisant la fête. Pour venir jusqu’ici, votre personnage a traversé un océan que presque personne n’a franchi. Inventez deux ou trois histoires de ce voyage, parce que ses compagnons lui en demanderont une le soir, autour du feu.',
    trait: { name: 'Quatre mains', rule: 'Vous avez +4 en Athlétisme pour grimper, sauter ou garder l’équilibre.' },
  },
  {
    id: 'akaviri',
    name: 'Akaviri de Cyrodiil',
    fem: 'Akavirie de Cyrodiil',
    category: 'akavir',
    description: 'Votre personnage est un humain d’une vieille famille de Cyrodiil, la province au centre de l’Empire. Ses ancêtres étaient des guerriers venus d’Akavir.',
    lore: 'Il y a très longtemps, une armée d’Akavir a envahi le pays, et un chef nommé Reman l’a arrêtée. Ces guerriers ont mis un genou à terre en l’entendant parler, et il les a pris à son service. De là viennent les Lames, la garde secrète qui a protégé les empereurs pendant des siècles. Depuis la dernière guerre, le Thalmor, le parti qui gouverne les Hauts-Elfes, les a presque toutes fait tuer. Dans la famille de votre personnage, on a décroché le sabre du mur et l’on a fait jurer le silence aux enfants.',
    trait: { name: 'Garde du dragon', rule: 'Une fois par séance, quand un ennemi attaque un allié près de vous, vous pouvez prendre l’attaque à sa place. Vous avez alors +4 à votre jet de Défense.' },
  },

  // Daedra
  {
    id: 'dremora',
    name: 'Drémora',
    category: 'daedric',
    description: 'Les Drémoras sont des guerriers à cornes. Ils viennent d’Oblivion, l’autre monde des Daedra, que les gens appellent des démons. Le vôtre est coincé ici et ne trouve plus le chemin du retour.',
    lore: 'Quand on tue un Drémora, son corps repousse dans son monde, et il se réveille avec la honte d’avoir perdu. Chez les siens, chacun appartient à un clan et connaît exactement son rang. Ici, votre personnage n’a ni clan ni rang, et il découvre la faim, le sommeil et les gens qui changent d’avis. À vous de choisir ce qui le retient. C’est peut-être un pacte qu’il n’arrive pas à rompre, ou alors les siens l’ont chassé et il n’ose pas le dire.',
    trait: { name: 'Autorité du Kyn', rule: 'Vous avez +4 en Discours ou en Conjuration face à un Daedra.' },
  },

  // Créatures
  {
    id: 'falmer_corrupted',
    name: 'Falmer des profondeurs',
    category: 'sentient',
    description: 'Votre personnage est un Falmer aveugle. Ses ancêtres étaient des Elfes des neiges, et son peuple vit sous la terre depuis des milliers d’années.',
    lore: 'Quand les Nordiques ont chassé les Elfes des neiges, ceux-ci ont demandé refuge aux Dwemers, un peuple d’elfes qui construisait des machines sous les montagnes. Les Dwemers ont exigé leurs yeux en échange, puis ils en ont fait leurs esclaves. Un jour, tous les Dwemers ont disparu. Leurs esclaves sont restés en bas, et ils attaquent les intrus. Votre personnage, lui, a voulu savoir comment on vivait en haut. Il se guide à l’oreille, et les gens patients le comprennent.',
    trait: { name: 'Oreille des profondeurs', rule: 'Vous avez +4 en Perception quand vous écoutez ou quand vous touchez. Par contre, votre personnage est aveugle : il ne peut pas lire, ni remarquer ce qui se regarde.' },
  },
  {
    id: 'minotaur',
    name: 'Minotaure',
    category: 'sentient',
    description: 'Les Minotaures ont un corps immense et une tête de taureau. Beaucoup vivent dans les ruines du premier Empire, qu’ils gardent encore.',
    lore: 'On raconte qu’ils descendent d’Alessia, la première impératrice, et de Morihaus, un demi-dieu taureau qui l’aimait. L’Empire a oublié cette histoire et paie des chasseurs pour lui rapporter leurs cornes. Quand votre personnage entre dans un village, les gens s’enfuient. Il a donc pris l’habitude de s’asseoir au bord de la route et de parler le premier, tout doucement, jusqu’à ce qu’une porte s’ouvre.',
    trait: { name: 'Charge', rule: 'Une fois par combat, si vous prenez votre élan de loin avant de frapper, vous avez +4 à votre jet de Combat au contact.' },
  },
  {
    id: 'centaur',
    name: 'Centaure',
    fem: 'Centauresse',
    category: 'sentient',
    description: 'Les Centaures sont moitié humains, moitié chevaux. Ils sont si rares que beaucoup de gens des villes n’y croient pas.',
    lore: 'Ils vivent en harde au fond des forêts de l’ouest, où ils suivent de très vieilles croyances et chassent les bûcherons qui s’avancent trop. Votre personnage a quitté la sienne, et il vous reste à trouver pourquoi. Depuis, il découvre les villes, les escaliers et les plafonds bas. Dans les auberges, on hésitera entre lui donner une chambre et lui proposer l’écurie.',
    trait: { name: 'Grand galop', rule: 'Vous avez +4 en Athlétisme pour courir, poursuivre quelqu’un ou vous enfuir.' },
  },
  {
    id: 'goblin',
    name: 'Gobelin',
    fem: 'Gobeline',
    category: 'sentient',
    description: 'Les Gobelins sont petits, verts et très bricoleurs. Ils vivent en tribus dans des grottes, et tout le monde les sous-estime.',
    lore: 'Chaque tribu possède un totem, un objet sacré auquel elle tient plus qu’à ses réserves de nourriture. Quand une autre tribu le vole, c’est la guerre. Les humains, eux, chassent les Gobelins comme des rats, et les Gobelins ont appris à écouter aux portes pour savoir quand il faut partir. Le vôtre a passé du temps en ville. Il connaît tous les prix du marché et il cache son argent à plusieurs endroits. Sa tribu cherche peut-être encore ce qu’il a emporté en partant.',
    trait: { name: 'Fouineur', rule: 'Vous avez +4 en Crochetage pour poser un piège, le désamorcer ou le récupérer.' },
  },
  {
    id: 'ogre',
    name: 'Ogre',
    fem: 'Ogresse',
    category: 'sentient',
    description: 'Les Ogres sont énormes et très forts. Celui-ci est plutôt gentil, surtout quand il a bien mangé.',
    lore: 'Un Ogre adulte peut soulever un cheval avec son cavalier. Des marchands en engagent parfois un pour pousser leurs chariots, et ils le paient en nourriture, jusqu’au jour où ils font le compte. Comme les gens croient les Ogres idiots, ils parlent au vôtre lentement et très fort, puis ils reprennent leur conversation devant lui. Il entend donc beaucoup de secrets, et ses compagnons lui en demanderont.',
    trait: { name: 'Force de carrier', rule: 'Vous avez +4 en Athlétisme pour soulever, pousser, retenir ou casser quelque chose.' },
  },
  {
    id: 'riekling',
    name: 'Riekling',
    category: 'sentient',
    description: 'Les Rieklings sont de petits chasseurs à la peau bleue. Ils viennent de Solstheim, une île de neige au nord-est, où ils montent des sangliers.',
    lore: 'Ils ramassent les objets perdus des humains et leur inventent un usage. Une fourchette fait un bon peigne, et un livre brûle longtemps. Ils vivent toujours en groupe et deviennent très courageux dès qu’ils sont dix. Le vôtre a perdu sa tribu, et il va vite décider que les autres personnages sont la nouvelle. Il choisira parmi eux son chef et lui apportera des cadeaux trouvés en chemin.',
    trait: { name: 'Esprit de meute', rule: 'Une fois par scène, quand un allié vous aide, vous avez +4 au lieu de +2.' },
  },
  {
    id: 'harpy',
    name: 'Harpie',
    category: 'sentient',
    description: 'Les Harpies ont un visage de femme, des ailes et des serres. D’habitude, elles vivent entre sœurs dans les falaises.',
    lore: 'Dès qu’il manque une brebis, les bergers accusent les Harpies, et ils ont parfois raison. Très peu de gens ont vu un de leurs nids de près, parce qu’il faut escalader la falaise et que les sœurs défendent les œufs ensemble. Votre personnage vit maintenant avec les gens d’en bas. Il dort mal sous un toit et finit souvent la nuit sur le rebord de la fenêtre, à surveiller le ciel.',
    trait: { name: 'Ailes', rule: 'Vous avez +4 en Athlétisme pour planer, amortir une chute ou monter vous percher quelque part. Vos ailes ne peuvent porter que vous, sans rien de lourd.' },
  },
  {
    id: 'lamia',
    name: 'Lamie',
    category: 'sentient',
    description: 'Les Lamies ont un buste humain et un long corps de serpent. Elles vivent près de l’eau, dans de vieilles ruines.',
    lore: 'La plupart jettent des sorts à ceux qui s’approchent, et les pêcheurs font un détour. Quelques-unes préfèrent marchander avec les voyageurs, et elles se souviennent d’un visage pendant des années, surtout quand il leur doit quelque chose. Votre personnage a appris la langue des humains et doit encore comprendre leurs habitudes, à commencer par les chaises. Dans les villages, on barrera la porte à son arrivée, jusqu’à ce qu’un enfant vienne lui parler.',
    trait: { name: 'Étreinte', rule: 'Vous avez +4 en Combat au contact pour attraper quelqu’un et l’empêcher de bouger.' },
  },
  {
    id: 'dreugh',
    name: 'Dreugh',
    category: 'sentient',
    description: 'Les Dreughs vivent au fond de la mer. Ils ont une carapace et des tentacules, et les longues marches les épuisent.',
    lore: 'Un vieux livre raconte qu’ils ont régné sur le monde avant tous les autres peuples, et qu’ils ont été des maîtres cruels. Votre personnage change de sujet quand on lui en parle. Il respire à l’air libre, mais il cherche une rivière à chaque étape et il entre dans l’eau avant même de poser son sac. Les humains fabriquent des armures avec des carapaces de Dreugh. Il en croisera une, un jour, sur le dos d’un soldat, et c’était peut-être un ami.',
    trait: { name: 'Carapace', rule: 'Une fois par combat, vous pouvez avoir +4 à un jet de Défense. Il faut le dire avant de lancer le dé.' },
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
    { id: 'colovian', name: 'Colovien', fem: 'Colovienne', description: 'La Colovie, c’est l’ouest de Cyrodiil, avec ses fermes, ses vignes et des villes comme Kvatch, Skingrad ou Anvil. On y cultive la terre l’été et on y porte les armes l’hiver. Les Coloviens parlent peu, et ils se souviennent pendant vingt ans de ce qu’on leur a promis.' },
    { id: 'nibenese', name: 'Nibénien', fem: 'Nibénienne', description: 'Votre famille vit dans l’est de Cyrodiil, le long du Niben, un fleuve si large que les marchands y passent leur vie. On y aime la soie, les tatouages et les vieux cultes dont les prêtres de la capitale se méfient. À table, on parle de prix, puis de politique, et les deux finissent par se mélanger.' },
  ],
  breton: [
    { id: 'breton', name: 'De Hauteroche', description: 'Vous venez d’un des petits royaumes de Hauteroche, par exemple Daguefilante, Haltevoie ou Camlorn. On vous a appris à saluer un duc, à reconnaître un blason et à ne jamais demander d’où vient l’argent. Vous savez aussi combien coûte un titre de chevalier.' },
    { id: 'reachman', name: 'Crevassais', fem: 'Crevassaise', description: 'Vous venez d’un clan de la Crevasse, une région de montagnes entre Bordeciel et Hauteroche. On y prie de vieux esprits, et Hircine, un prince démon, le maître de la chasse. L’Empire et les Nordiques prennent tous les Crevassais pour des rebelles, et vous avez appris à faire un détour quand une patrouille approche.' },
  ],
  redguard: [
    { id: 'crown', name: 'Couronne', description: 'Les Couronnes sont un des deux grands partis de Lenclume. Ces familles descendent des nobles de Yokuda, le continent englouti d’où viennent tous les Rougegardes. Elles gardent les vieux dieux, elles refusent les habitudes de l’Empire, et elles règlent encore une affaire grave par un duel au lever du soleil.' },
    { id: 'forebear', name: 'Aïeul', fem: 'Aïeule', description: 'Les Aïeux sont un des deux grands partis de Lenclume. Ces familles descendent des premiers guerriers rougegardes qui ont débarqué dans le pays. Elles tiennent des ports comme Sentinelle et font du commerce avec tout le monde, même avec l’Empire. Les Couronnes, l’autre parti, les traitent de vendus, ce qui n’empêche pas les mariages.' },
  ],
  dunmer: [
    { id: 'house', name: 'Des Grandes Maisons', description: 'Votre famille est au service d’une Grande Maison, une de ces vieilles familles qui dirigent Morrowind. Choisissez entre Redoran, Telvanni, Indoril, Dres et Sadras. La Maison vous a donné un métier, et vous avez hérité de ses ennemis en même temps. Certaines ont longtemps vécu du travail d’esclaves argoniens, et les Argoniens que vous croiserez ne l’ont pas oublié.' },
    { id: 'ashlander', name: 'Cendrais', fem: 'Cendraise', description: 'Les Cendrais sont les nomades de Morrowind. Ils vivent sous la tente dans les plaines de cendre, autour du volcan, et suivent leurs troupeaux. Ils prient trois princes daedriques, Azura, Boethia et Mephala. Pendant des siècles, les prêtres des villes ont voulu le leur interdire, et les Cendrais ont continué à prier.' },
  ],
  khajiit: [
    { id: 'cathay', name: 'Cathay', description: 'Vous avez la taille d’un humain, en plus costaud. C’est une des formes les plus courantes, et on en voit dans toutes les caravanes. À votre naissance, la grande lune, Masser, était croissante et la petite, Secunda, était pleine.' },
    { id: 'cathay-raht', name: 'Cathay-raht', description: 'Les Cathay-raht dépassent les Cathays, la forme la plus courante, en taille et en force. Les Impériaux les appellent « hommes-jaguars » et gardent leurs distances. On vous propose souvent de vous battre pour de l’argent. À votre naissance, les deux lunes, Masser et Secunda, étaient croissantes.' },
    { id: 'suthay', name: 'Suthay', description: 'Vous avez un corps mince et rapide, et vous marchez sur la pointe des pattes. Les gens ne vous entendent pas arriver, alors vous toussez un peu avant d’entrer. À votre naissance, les deux lunes, Masser et Secunda, étaient nouvelles, c’est-à-dire qu’on ne les voyait pas.' },
    { id: 'suthay-raht', name: 'Suthay-raht', description: 'Les Suthay-raht ressemblent aux Suthays, qui sont minces et rapides, en un peu plus grand. D’un bond, vous pouvez atteindre le bord d’un toit. Il y en a beaucoup en Morrowind, le pays des Elfes noirs. À votre naissance, la grande lune, Masser, était nouvelle et la petite, Secunda, était décroissante.' },
    { id: 'ohmes', name: 'Ohmes', description: 'Vous ressemblez tellement à un Elfe des bois qu’on s’y trompe tous les jours. Beaucoup d’Ohmes se font tatouer le visage pour qu’on voie tout de suite d’où ils viennent. À votre naissance, la grande lune, Masser, était nouvelle et la petite, Secunda, était pleine.' },
    { id: 'ohmes-raht', name: 'Ohmes-raht', description: 'Vous ressemblez beaucoup à un humain, avec un pelage très court et une queue. Les étrangers vous parlent plus facilement qu’aux autres Khajiits, et les caravanes vous envoient négocier à la porte des villes. À votre naissance, la grande lune, Masser, était nouvelle et la petite, Secunda, était croissante.' },
    { id: 'tojay', name: 'Tojay', description: 'Votre famille vit dans les marais et les jungles du sud d’Elsweyr. Les savants n’y vont presque jamais, et ce qu’ils écrivent sur vous est souvent faux. Décidez avec votre MJ à quoi vous ressemblez. À votre naissance, la grande lune, Masser, était croissante et la petite, Secunda, était nouvelle.' },
    { id: 'tojay-raht', name: 'Tojay-raht', description: 'Vous venez des marais du sud d’Elsweyr, comme les Tojays, et vous les dépassez d’une tête. Les livres n’en disent pas davantage, alors inventez le reste avec votre MJ. À votre naissance, la grande lune, Masser, était croissante et la petite, Secunda, était décroissante.' },
    { id: 'dagi', name: 'Dagi', description: 'Vous avez un petit corps léger, et vous avez grandi dans les arbres de la forêt de Tenmar, au sud d’Elsweyr. Les Dagis apprennent la magie facilement, et les plus jeunes s’en servent pour faire tomber les fruits. À votre naissance, la grande lune, Masser, était décroissante et la petite, Secunda, était nouvelle.' },
    { id: 'dagi-raht', name: 'Dagi-raht', description: 'Les Dagi-raht sont à peine plus grands que les Dagis, leurs cousins. Comme eux, vous avez grandi dans les arbres de la forêt de Tenmar, au sud d’Elsweyr, et vous apprenez la magie facilement. À votre naissance, les deux lunes, Masser et Secunda, étaient décroissantes.' },
    { id: 'alfiq', name: 'Alfiq', description: 'Vous ressemblez à un chat de maison. Vous comprenez tout ce qu’on dit et vous pouvez lancer des sorts, mais les gens l’ignorent et vous grattent la tête sans demander. Voyez avec votre MJ comment vous parlez et comment vous vous battez. À votre naissance, la grande lune, Masser, était décroissante et la petite, Secunda, était pleine.' },
    { id: 'alfiq-raht', name: 'Alfiq-raht', description: 'Les Alfiq-raht ressemblent à des chats de maison, comme les Alfiqs, en un peu plus gros. Les autres Khajiits voient la différence au premier regard, et les humains jamais. Voyez avec votre MJ comment vous parlez et comment vous vous battez. À votre naissance, la grande lune, Masser, était décroissante et la petite, Secunda, était croissante.' },
    { id: 'pahmar', name: 'Pahmar', description: 'Vous êtes un tigre immense qui marche debout, avec de très larges épaules, et les marchands vous engagent pour marcher à côté de leur coffre. À votre naissance, la grande lune, Masser, était pleine et la petite, Secunda, était nouvelle.' },
    { id: 'pahmar-raht', name: 'Pahmar-raht', description: 'Les Pahmar-raht marchent debout et ont l’allure de tigres, comme les Pahmars, en encore plus gros. Quand on vous demande de garder une porte, vous vous asseyez devant, et les gens passent par une autre. À votre naissance, la grande lune, Masser, était pleine et la petite, Secunda, était décroissante.' },
    { id: 'senche', name: 'Senche', description: 'Vous marchez à quatre pattes et vous avez la taille d’un grand fauve. Vous pouvez porter quelqu’un sur votre dos, et vous choisissez qui. À votre naissance, les deux lunes, Masser et Secunda, étaient pleines.' },
    { id: 'senche-raht', name: 'Senche-raht', description: 'Vous marchez à quatre pattes. Votre taille et votre poids dépassent de loin ceux d’un cheval, et des guerriers vous montent parfois au combat. Voyez avec votre MJ comment vous passerez les portes. À votre naissance, la grande lune, Masser, était pleine et la petite, Secunda, était croissante.' },
  ],
  orsimer: [
    { id: 'stronghold', name: 'D’une forteresse', description: 'Votre clan vit à l’écart, dans un village entouré d’une palissade, sous la loi de Malacath, le dieu des Orques. Le chef commande tout le monde, et il écoute quand même la forgeronne et la sage. Un étranger qui veut entrer doit d’abord rendre un très grand service au clan.' },
    { id: 'orsinium', name: 'D’Orsinium', description: 'Vous venez d’Orsinium, la grande ville des Orques, détruite et rebâtie plusieurs fois. Vous avez l’habitude des rues pleines de monde, des marchands et des chantiers. La nuit, dans une ville trop calme, le bruit des forges vous manque.' },
  ],
  argonian: [
    { id: 'saxhleel', name: 'Saxhleel', description: 'C’est la forme la plus courante chez les Argoniens qui voyagent. Vous avez grandi près d’un Hist, un des grands arbres du Marais noir, et il vous parlait en rêve. Depuis votre départ, vos nuits sont silencieuses, et vous n’en avez pas encore l’habitude.' },
    { id: 'lukiul', name: 'Lukiul', description: '« Lukiul » veut dire « assimilé ». Vous avez grandi loin du Marais noir, dans une ville ou une ferme de l’Empire, et les Hist, les arbres qui parlent à votre peuple, ne vous ont jamais rien dit. Les autres Argoniens le devinent rien qu’à votre façon de marcher.' },
    { id: 'naga', name: 'Naga', description: 'Vous dépassez deux mètres et vous avez une énorme gueule pleine de crocs. Les Nagas passent pour des brigands, et certains le sont. Dans la rue, les gens s’écartent même quand vous allez chercher du pain.' },
    { id: 'agaceph', name: 'Agaceph', description: 'Vous avez le museau fin, des couleurs vives et une longue queue. Votre tribu vit au cœur du Marais noir, là où les étrangers ne vont presque jamais. La neige, les escaliers, les pièces de monnaie, vous découvrez tout en même temps que le voyage.' },
    { id: 'paatru', name: 'Paatru', description: 'Vous avez un corps large et trapu, et on vous compare souvent à un crapaud. Les Paatrus sont des gens calmes, attachés à leur étang et au silence. La première grande ville vous donnera mal à la tête.' },
    { id: 'sarpa', name: 'Sarpa', description: 'Vous avez des ailes, ce qui est très rare chez les Argoniens. Elles ralentissent une chute, mais elles ne vous permettent pas de voler. Partout où vous passez, des enfants vous demandent d’essayer.' },
    { id: 'xal_krona', name: 'Xal-Krona', description: 'Vous êtes un vrai géant. Même chez les Argoniens, la plupart des gens croient que votre tribu est une légende. Mettez-vous d’accord avec votre MJ sur votre taille exacte, parce qu’il faudra bien passer les portes.' },
    { id: 'hapsleet', name: 'Hapsleet', description: 'Votre tribu vit au fond du Marais noir, et les livres n’en donnent que le nom. Vous pouvez donc inventer ses coutumes avec votre MJ, en commençant par ce qu’on y mange et ce qu’on y craint.' },
  ],
  altmer: [],
  bosmer: [
    { id: 'bosmer', name: 'De Val-Boisé', description: 'Vous avez grandi dans la forêt, dans une maison creusée au cœur d’un arbre vivant. Vous respectez le Pacte vert, la vieille promesse de votre peuple : vous mangez de la viande et vous ne coupez jamais une branche. Le conteur du village vous a appris des histoires que vous connaissez encore par cœur.' },
    { id: 'vinedusk', name: 'Éclaireur Vinedusk', fem: 'Éclaireuse Vinedusk', description: 'Les éclaireurs Vinedusk surveillent les bords de la forêt de Val-Boisé et franchissent souvent la frontière. Le Pacte vert, la vieille promesse de votre peuple, interdit de toucher aux plantes de la forêt. Dehors, après trois jours de patrouille et une miche de pain pour quatre, chacun s’arrange avec cette règle.' },
  ],
  nord: [
    { id: 'nord', name: 'De Bordeciel', description: 'Vous venez d’une des grandes villes de Bordeciel, comme Blancherive, Vendeaume ou Faillaise, ou d’un village des environs. Là-bas, tout le monde connaît vos parents, et on vous raconte encore la bêtise que vous avez faite à dix ans.' },
    { id: 'skaal', name: 'Skaal', description: 'Les Skaals habitent un petit village, au nord de l’île de Solstheim. Ils prient un seul dieu, le Créateur, et ils prennent à la forêt juste ce qu’il leur faut pour l’hiver. Avant une décision importante, leur chamane sort écouter le vent.' },
  ],
  maormer: [
    { id: 'maormer', name: 'De Pyandonea', description: 'Vous avez la peau pâle ou bleutée et les yeux blancs. Vous avez grandi sur un navire, et vous dormez mal quand le sol ne bouge pas.' },
    { id: 'leviathan', name: 'Léviathan', description: 'Vous avez des écailles, et vous dépassez les Nordiques d’une bonne tête. Sur un navire, les capitaines vous placent à l’avant, bien en vue, et l’équipage d’en face se rend souvent avant l’abordage.' },
  ],
  sload: [
    { id: 'sload', name: 'De Thras', description: 'Vous venez des îles de Thras et vous avez atteint votre taille adulte, donc vous êtes énorme. Vous parlez si lentement que les gens finissent vos phrases à votre place, et ils se trompent souvent.' },
    { id: 'sea_sload', name: 'Sload des mers', description: 'Vous venez du fond de la mer, et marcher sur la terre ferme vous épuise. Il faut mouiller votre peau tous les jours, alors repérez les puits et les rivières avant de traverser un désert.' },
  ],
  imga: [
    { id: 'imga', name: 'De bonne société', description: 'Vous portez une perruque et de la poudre, et vous dites à tout le monde que vous êtes baron. Vous connaissez les bonnes manières des Hauts-Elfes mieux que la plupart d’entre eux, et vous redoutez le jour où un invité demandera à voir vos terres.' },
    { id: 'imga_wild', name: 'Des bois', description: 'Votre famille vit dans les arbres et n’a jamais compris à quoi servait une perruque. Vos cousins de la ville, qui imitent les Hauts-Elfes, vous font beaucoup rire. Ils viennent quand même passer les fêtes chez vous, et ils enlèvent leurs chaussures en arrivant.' },
  ],
  ayleid: [
    { id: 'ayleid', name: 'De sang pur', description: 'Dans votre famille, tout le monde descend des Ayléides, et on se cache depuis des siècles. À la maison, vous parlez encore leur vieille langue. Dehors, vous ne prononcez jamais un mot de cette langue.' },
    { id: 'ayleid_blood', name: 'De sang mêlé', description: 'Vos parents étaient des gens ordinaires. Un jour, dans une ruine, une très vieille porte s’est ouverte toute seule devant vous. Vous avez posé des questions, on a fini par y répondre, et vous avez appris que vous aviez un ancêtre ayléide.' },
  ],
  tsaesci: [
    { id: 'serpent', name: 'Serpent', description: 'Vous avez des écailles et des pupilles de serpent. Vous vivez bien plus longtemps que les humains, alors vous mentez sur votre âge. En public, vous gardez votre capuche, même en plein été.' },
    { id: 'assimilated', name: 'Sang dilué', description: 'Vous avez l’air humain. Vos ancêtres tsaescis ont servi un empereur, il y a très longtemps, puis ils se sont mariés avec des gens du pays. Il vous reste une souplesse étonnante et un vieux sabre dont votre grand-mère n’a jamais voulu parler.' },
  ],
  minotaur: [
    { id: 'civilized', name: 'Des villes', description: 'Vous avez travaillé chez les humains, comme garde ou comme porteur, et vous savez signer votre nom. Vous passez les portes de biais, à cause de vos cornes, sans même y penser.' },
    { id: 'wild', name: 'Des ruines', description: 'Votre famille garde la même ruine depuis des siècles, parce qu’un empereur le lui avait demandé. Son Empire est tombé depuis longtemps, et personne n’est venu vous dire que vous pouviez partir.' },
  ],
  falmer_corrupted: [
    { id: 'feral', name: 'Des galeries', description: 'Vous avez grandi sous la terre, dans une tribu qui élève des chaurus, de gros insectes à carapace. Là-bas, on parle avec les mains et en claquant la langue. Vous avez appris la langue d’en haut en écoutant les gens à travers leurs murs.' },
    { id: 'awakened', name: 'Éveillé', fem: 'Éveillée', description: 'Vous avez des souvenirs qui ne sont pas à vous. Une chapelle toute blanche vous revient souvent en rêve, avec une chanson que personne ne vous a apprise. Ce sont peut-être les souvenirs de vos ancêtres, du temps où ils voyaient encore, et vous voyagez pour retrouver cette chapelle.' },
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
  { id: 'melee-combat', name: 'Combat au contact', category: 'combat', description: 'Vous frappez à l’épée, à la hache ou avec vos poings.' },
  { id: 'ranged-combat', name: 'Archerie', category: 'combat', description: 'Vous tirez à l’arc ou à l’arbalète, et vous savez lancer un couteau.' },
  { id: 'defense', name: 'Défense', category: 'combat', description: 'Vous arrêtez les coups avec votre arme ou votre bouclier, même en armure lourde.' },
  { id: 'athletics', name: 'Athlétisme', category: 'combat', description: 'Vous courez, vous grimpez, vous nagez, et vous esquivez les coups.' },
  { id: 'survival', name: 'Survie', category: 'combat', description: 'Vous suivez une piste, vous chassez, vous trouvez votre chemin et vous savez faire un bandage.' },
  { id: 'stealth', name: 'Furtivité', category: 'ruse', description: 'Vous vous cachez, vous marchez sans bruit, et vous pouvez attaquer par surprise.' },
  { id: 'lockpicking', name: 'Crochetage', category: 'ruse', description: 'Vous ouvrez une serrure sans la clé, et vous savez poser un piège ou le désamorcer.' },
  { id: 'pickpocket', name: 'Vol à la tire', category: 'ruse', description: 'Vous prenez un objet dans une poche, ou vous en échangez deux, sans que personne ne le voie.' },
  { id: 'speech', name: 'Discours', category: 'ruse', description: 'Vous savez convaincre, négocier, mentir ou faire peur.' },
  { id: 'perception', name: 'Perception', category: 'ruse', description: 'Vous remarquez un piège, une embuscade ou quelqu’un qui ment. On s’en sert à toutes les séances.' },
  { id: 'destruction', name: 'Destruction', category: 'magie', description: 'Vous attaquez avec du feu, du givre ou de la foudre.' },
  { id: 'restoration', name: 'Guérison', category: 'magie', description: 'Vous refermez les plaies, vous soignez un poison et vous repoussez les morts-vivants.' },
  { id: 'illusion', name: 'Illusion', category: 'magie', description: 'Vous trompez les sens. Vous pouvez calmer quelqu’un, lui faire peur, étouffer un bruit ou devenir invisible.' },
  { id: 'conjuration', name: 'Conjuration', category: 'magie', description: 'Vous faites apparaître une arme, ou une créature qui se bat pour vous. Vous pouvez aussi parler aux morts.' },
  { id: 'alteration', name: 'Altération', category: 'magie', description: 'Vous durcissez votre peau, vous faites de la lumière, vous déplacez un objet à distance ou vous respirez sous l’eau.' },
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
  'Religion',
  'Ruines ayléides',
  'Mer et navires',
  'Plantes et poisons',
  'Lois et prisons',
  'Histoire elfique',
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
  { id: 'warrior', name: 'Guerrier', fem: 'Guerrière', description: 'Vous vous battez au premier rang, avec une arme et une armure. Vous avez appris le métier dans une troupe de soldats, sous les cris d’un sergent, pour une solde toujours en retard.', core: ['melee-combat', 'defense', 'athletics'], side: ['survival', 'ranged-combat', 'perception'] },
  { id: 'barbarian', name: 'Barbare', description: 'Vous vous battez très bien et vous savez vivre dehors en toute saison. Vous avez appris dans la nature, sans maître, face aux bêtes et aux brigands.', core: ['survival', 'melee-combat', 'athletics'], side: ['ranged-combat', 'defense', 'perception'] },
  { id: 'knight', name: 'Chevalier', fem: 'Chevalière', description: 'Vous portez l’armure, vous protégez les autres et vous savez parler aux nobles. Vous refusez de tricher, même pour gagner.', core: ['defense', 'melee-combat', 'speech'], side: ['athletics', 'restoration', 'perception'] },
  { id: 'crusader', name: 'Croisé', fem: 'Croisée', description: 'Vous vous battez pour les dieux, avec une foi sincère. Vous savez aussi soigner, et quand un ami tombe, vous posez votre arme pour vous occuper de lui.', core: ['restoration', 'melee-combat', 'defense'], side: ['destruction', 'athletics', 'speech'] },
  { id: 'archer', name: 'Archer', fem: 'Archère', description: 'Vous attaquez de loin, avec un arc ou une arbalète. Quand un ennemi s’approche trop, vous changez de position et vous recommencez.', core: ['ranged-combat', 'athletics', 'perception'], side: ['survival', 'stealth', 'melee-combat'] },
  { id: 'scout', name: 'Éclaireur', fem: 'Éclaireuse', description: 'Vous marchez sans bruit, loin devant le groupe, puis vous revenez lui annoncer le nombre d’ennemis et le meilleur passage.', core: ['survival', 'perception', 'stealth'], side: ['ranged-combat', 'athletics', 'melee-combat'] },
  { id: 'monk', name: 'Moine', fem: 'Moniale', description: 'Vous vous battez à mains nues et vous vous déplacez en silence. Vous avez appris les deux dans un monastère de montagne, entre les prières et les corvées d’eau.', core: ['melee-combat', 'stealth', 'athletics'], side: ['defense', 'restoration', 'perception'] },
  { id: 'assassin', name: 'Assassin', fem: 'Assassine', description: 'Vous savez approcher une cible en silence, la frapper par surprise et repartir avant le réveil de la maison.', core: ['stealth', 'ranged-combat', 'melee-combat'], side: ['lockpicking', 'athletics', 'perception'] },
  { id: 'thief', name: 'Voleur', fem: 'Voleuse', description: 'Vous savez ouvrir les serrures, vider les poches et marcher sans bruit. En entrant dans une pièce, vous repérez les objets de valeur et les sorties.', core: ['lockpicking', 'stealth', 'pickpocket'], side: ['perception', 'athletics', 'speech'] },
  { id: 'acrobat', name: 'Acrobate', description: 'Vous courez, vous grimpez et vous sautez mieux que tout le monde, et vos mains sont très rapides. Vous passez souvent par les toits, car les gardes lèvent rarement la tête.', core: ['athletics', 'stealth', 'pickpocket'], side: ['ranged-combat', 'perception', 'lockpicking'] },
  { id: 'rogue', name: 'Roublard', fem: 'Roublarde', description: 'Face à un problème, vous essayez d’abord de négocier, ensuite de tricher. Si on vous démasque, vous savez aussi vous battre.', core: ['speech', 'melee-combat', 'pickpocket'], side: ['defense', 'athletics', 'stealth'] },
  { id: 'agent', name: 'Espion', fem: 'Espionne', description: 'Vous savez mentir, vous cacher et jouer un rôle. On vous paie pour découvrir des secrets, et votre employeur niera vous connaître si on vous attrape.', core: ['speech', 'stealth', 'illusion'], side: ['lockpicking', 'melee-combat', 'pickpocket'] },
  { id: 'bard', name: 'Barde', description: 'Vous connaissez cent histoires et autant de chansons, et vous sentez l’humeur d’une salle dès l’entrée. Après trois chansons, on vous offre à boire et on vous fait des confidences.', core: ['speech', 'illusion', 'perception'], side: ['restoration', 'melee-combat', 'survival'] },
  { id: 'pilgrim', name: 'Pèlerin', fem: 'Pèlerine', description: 'Vous voyagez à pied depuis longtemps. Vous savez faire du feu sous la pluie, soigner un malade et demander l’hospitalité à n’importe quelle porte.', core: ['survival', 'speech', 'restoration'], side: ['perception', 'ranged-combat', 'athletics'] },
  { id: 'healer', name: 'Guérisseur', fem: 'Guérisseuse', description: 'Vous soignez les gens avec la magie, sans leur demander leur nom ni leurs crimes, et ça vous a déjà attiré des ennuis.', core: ['restoration', 'speech', 'alteration'], side: ['perception', 'survival', 'illusion'] },
  { id: 'mage', name: 'Mage', description: 'Vous connaissez plusieurs écoles de magie, pour attaquer, pour soigner et pour vous protéger. Vous avez étudié dans les livres, puis tenté les expériences qu’ils interdisent.', core: ['destruction', 'restoration', 'alteration'], side: ['conjuration', 'illusion', 'perception'] },
  { id: 'sorcerer', name: 'Sorcier', fem: 'Sorcière', description: 'Vous invoquez des créatures d’un autre monde et vous leur donnez des ordres. Elles les suivent au mot près, alors vous pesez chacune de vos phrases.', core: ['conjuration', 'illusion', 'destruction'], side: ['alteration', 'perception', 'defense'] },
  { id: 'battlemage', name: 'Mage de guerre', description: 'Vous lancez vos sorts en armure, au milieu de la bataille. Vous tenez la ligne comme un soldat, et vos flammes ouvrent le passage aux autres.', core: ['destruction', 'conjuration', 'defense'], side: ['melee-combat', 'alteration', 'athletics'] },
  { id: 'spellsword', name: 'Lame-sorcière', description: 'Vous vous battez avec une épée dans une main et un sort dans l’autre. Vous louez vos services, et vous quittez un employeur dès le premier ordre injuste.', core: ['melee-combat', 'destruction', 'alteration'], side: ['defense', 'restoration', 'athletics'] },
  { id: 'nightblade', name: 'Lame noire', description: 'Vous vous introduisez partout en secret. Si un garde vous croise, votre magie efface votre visage de sa mémoire.', core: ['illusion', 'stealth', 'melee-combat'], side: ['alteration', 'destruction', 'lockpicking'] },
  { id: 'witchhunter', name: 'Chasseur de sorcières', fem: 'Chasseuse de sorcières', description: 'Vous pourchassez les nécromanciens, les mages qui réveillent les morts. Vous avez étudié leur magie pour mieux la combattre, et vous préférez les attaquer de loin.', core: ['ranged-combat', 'conjuration', 'restoration'], side: ['perception', 'survival', 'alteration'] },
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
  warrior: { weapon: 'Épée de soldat au matricule effacé', weaponType: 'one-hand', item: 'Pierre à aiguiser', keepsake: 'Le gobelet d’un ami soldat' },
  barbarian: { weapon: 'Cognée de bûcheron', weaponType: 'two-hands', item: 'Peau d’ours', keepsake: 'Une dent de loup' },
  knight: { weapon: 'Épée de famille au pommeau gravé', weaponType: 'one-hand', item: 'Sceau et cire à cacheter', keepsake: 'Le gant d’un amour perdu' },
  crusader: { weapon: 'Masse bénite', weaponType: 'one-hand', item: 'Trousse de soins', keepsake: 'La liste de vos morts, pour les prières' },
  archer: { weapon: 'Arc court en if', weaponType: 'bow', item: 'Douze flèches et une corde de rechange', keepsake: 'La pointe de votre première flèche' },
  scout: { weapon: 'Arc de chasse', weaponType: 'bow', item: 'Carte des sentiers, dessinée à la main', keepsake: 'Le sifflet de votre ancien chef de patrouille' },
  monk: { weapon: 'Bâton ferré', weaponType: 'two-hands', item: 'Sandales de corde', keepsake: 'Un caillou du jardin du monastère' },
  assassin: { weapon: 'Dague noircie', weaponType: 'light', item: 'Fiole de poison vide', keepsake: 'Le seul contrat que vous avez refusé' },
  thief: { weapon: 'Couteau à lame courte', weaponType: 'light', item: 'Crochets de voleur', keepsake: 'La première clé que vous avez volée' },
  acrobat: { weapon: 'Couteau de jongleur', weaponType: 'light', item: 'Corde fine de quinze mètres', keepsake: 'Un ruban de votre costume de scène' },
  rogue: { weapon: 'Rapière achetée à crédit', weaponType: 'one-hand', item: 'Paire de dés truqués', keepsake: 'La reconnaissance de dette d’un ami' },
  agent: { weapon: 'Poignard de botte', weaponType: 'light', item: 'Trois sauf-conduits à trois noms différents', keepsake: 'La moitié d’une pièce cassée en deux' },
  bard: { weapon: 'Épée de théâtre aiguisée', weaponType: 'one-hand', item: 'Luth à la corde cassée', keepsake: 'Le brouillon d’une chanson interdite' },
  pilgrim: { weapon: 'Long bâton de pèlerin', weaponType: 'two-hands', item: 'Briquet à silex dans sa boîte', keepsake: 'Un sachet de terre natale' },
  healer: { weapon: 'Serpette', weaponType: 'light', item: 'Sacoche de plantes séchées', keepsake: 'Le dessin d’un enfant guéri' },
  mage: { weapon: 'Bâton de frêne', weaponType: 'two-hands', item: 'Carnet de sorts taché d’encre', keepsake: 'La lettre de renvoi de votre école' },
  sorcerer: { weapon: 'Dague de cérémonie ébréchée', weaponType: 'light', item: 'Craie, sel et bougies de rituel', keepsake: 'La bague du premier mort que vous avez rappelé' },
  battlemage: { weapon: 'Masse de guerre', weaponType: 'one-hand', item: 'Pierre d’âme vide, un cristal d’enchanteur', keepsake: 'L’insigne à moitié fondu de votre ancienne troupe' },
  spellsword: { weapon: 'Sabre à la lame gravée de runes', weaponType: 'one-hand', item: 'Votre dernier contrat de mercenaire', keepsake: 'Le foulard de votre ancien régiment' },
  nightblade: { weapon: 'Lame noircie', weaponType: 'light', item: 'Gants de velours noir', keepsake: 'Le portrait d’un ami qui vous a oublié' },
  witchhunter: { weapon: 'Arbalète et carreaux en argent', weaponType: 'bow', item: 'Livre de prières annoté', keepsake: 'L’amulette d’un ami mort' },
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
  imperial: '{Nom} a grandi en Cyrodiil, la province au centre de l’Empire, dans un bourg qui vivait de sa caserne. Avant l’aube, {il} portait le pain aux soldats et connaissait chacun par son prénom. Puis l’Empire a manqué d’argent pour les payer, et la caserne a fermé. Le boulanger est parti à son tour, le forgeron aussi, et un matin d’automne, {il} a pris la route avec le dernier chariot.',
  breton: '{Nom} a grandi à Haltevoie, un grand port de Hauteroche, le pays des Bretons, dans une maison que trois branches de la famille se disputaient devant les juges. Le soir où sa grand-mère a changé son testament pour la cinquième fois, {il} a laissé sa part aux autres, a emprunté vingt pièces d’or à une tante et a pris la route de Cyrodiil, la province au centre de l’Empire.',
  nord: '{Nom} vient de Blancherive, une ville de Bordeciel, le pays des Nordiques. Sa mère cachait sous une dalle une amulette de Talos, un dieu que l’Empire a interdit de prier. Un de ses frères voulait la jeter à la rivière, l’autre voulait l’accrocher à la porte, et ils en sont venus aux mains un soir de fête. {Il} les a séparés, a pris l’amulette et a passé les montagnes vers le sud, pour mettre la famille à l’abri.',
  redguard: '{Nom} vient d’un village de Lenclume, le pays des Rougegardes, où les anciens racontent encore comment ils ont chassé l’armée des Hauts-Elfes sans l’aide de l’Empire. Une année de sécheresse, le puits s’est rempli de sable, et il a fallu de l’argent pour en creuser un autre. {Il} a décidé de passer la frontière de l’Empire. Sa mère lui a donné de l’eau pour la route et n’a pas dit un mot.',
  dunmer: '{Nom} vient de Morrowind, le pays des Elfes noirs, où un volcan a enseveli la maison de ses ancêtres. Sa famille s’entassait chez des cousins, dans une ville grise de cendre. Quand la place a manqué, {il} a pris un bateau vers l’ouest, avec un peu de la cendre de ses ancêtres dans une petite boîte. Le soir, {il} leur raconte la journée et leur demande conseil.',
  khajiit: '{Nom} a passé son enfance dans une caravane de marchands khajiits, entre les tapis et les sacs d’épices. Aux portes des villes, les gardes vidaient les chariots dans la boue, puis la caravane campait dehors, et l’on racontait les deux lunes aux petits pour les endormir. Un hiver, tout le monde a repris la route d’Elsweyr, le pays des Khajiits. {Il} avait promis son aide à une amie de l’Empire et devait rattraper les chariots au printemps.',
  altmer: '{Nom} a grandi dans l’Archipel de l’Automne, les îles des Hauts-Elfes, où ses professeurs lui promettaient un bel avenir. Un matin, deux officiers du Thalmor, le parti qui gouverne là-bas, ont posé devant son bol une feuille avec le nom d’un ami. Il suffisait de signer. {Il} a demandé jusqu’au soir pour réfléchir, et les deux amis ont quitté l’île dans la nuit. Dans l’Empire, les conversations s’arrêtent dès qu’on entend son accent.',
  bosmer: '{Nom} a grandi à Val-Boisé, la forêt des Elfes des bois, dans un village accroché aux branches d’un arbre qui changeait de place avec les saisons. Des soldats hauts-elfes sont venus y chercher des jeunes pour leur armée, une liste à la main. {Il} a sauté par la fenêtre et a marché jusqu’à la frontière sans allumer de feu. Depuis, {il} vit de petits travaux dans l’Empire et demande aux voyageurs où son village s’est arrêté.',
  orsimer: '{Nom} a grandi dans un clan d’Orques, en montagne, et tenait un marteau avant de savoir parler. Un hiver, la neige a fermé le col et on a mangé les bêtes une par une. Au dégel, {il} a laissé sa part aux plus petits et a descendu la vallée pour chercher une forge dans l’Empire. On lui a surtout donné des caisses à porter, et {il} les a portées en regardant de loin les forgerons gâcher de l’acier.',
  argonian: '{Nom} vient du Marais noir, le pays des Argoniens, où de très vieux arbres, les Hist, parlent en rêve à ceux qui boivent leur sève. Une nuit, celui du village lui a montré un fleuve et une ville de pierre blanche, sans rien expliquer. Au matin, les anciens avaient déjà préparé un sac. De port en port, {il} a remonté le courant jusque dans l’Empire, en plongeant pour repêcher les objets perdus des riverains.',
  maormer: '{Nom} servait sur un navire de Pyandonea, l’archipel des elfes de la mer, quand une tempête a brisé la coque sur les côtes de l’Empire. Des pêcheurs lui ont donné une couverture et une place près du feu, puis le jour s’est levé et ils ont vu ses yeux tout blancs. Des pirates de Pyandonea avaient brûlé leur port. {Il} a raconté que sa famille venait d’une île minuscule, et la plus vieille des pêcheuses a fait semblant de le croire.',
  sload: '{Nom} a quitté les îles de Thras, le pays des Sloads, pour régler une affaire d’héritage dans l’Empire. Le voyage devait prendre un mois. Le notaire est mort, ses fils se sont disputé les papiers, et les années ont passé. {Il} a pris goût à ce pays où tout le monde court, et a loué une cave bien humide sous une tannerie. Les douaniers lisent toujours ses papiers deux fois, à cause d’une très vieille peste dont on accuse son peuple.',
  imga: '{Nom} a grandi à Val-Boisé, la forêt des Elfes des bois, dans un village de grands singes où l’on admirait les Hauts-Elfes plus que les dieux. Un seigneur haut-elfe de passage lui a promis une place à sa table, et tout le village a payé la perruque. Au bout de trois semaines de route, un valet a ouvert la porte, a regardé la perruque et a refermé. {Nom} a passé la frontière de l’Empire et a écrit aux siens que tout allait bien.',
  falmer: '{Nom} a passé son enfance dans un sanctuaire perdu au milieu des glaces de Bordeciel, le pays des Nordiques, avec quelques anciens qui pensaient être les derniers Elfes des neiges. Chaque soir, la doyenne allumait une bougie pour ceux qui rentreraient. À la mort de la doyenne, {il} a marché vers le sud pour en chercher d’autres. Dans l’Empire, {il} n’a trouvé qu’un collectionneur, qui proposait un bon prix pour son crâne.',
  ayleid: '{Nom} descend des Ayléides, des elfes qui gouvernaient la région il y a des milliers d’années et que tout le monde croit disparus. Sa famille voyageait de ruine en ruine sous de faux noms, et les enfants apprenaient à lire la nuit sur les murs, toujours à voix basse. Un soir de fatigue, dans une auberge bâtie sur de vieilles pierres, {il} a lu une inscription tout haut. Un voyageur a recopié chaque mot, et la famille a dû se séparer avant le matin.',
  tsaesci: '{Nom} vient d’Akavir, un continent très loin à l’est, et a fait la traversée dans la cale d’un navire. {Il} a appris la langue du pays en écoutant les marins à travers la cloison, surtout les jurons. En Tamriel, les livres ne sont pas d’accord sur son peuple, et certains parlent de serpents qui boivent le sang. {Il} a donc gardé sa capuche et changé de ville chaque fois qu’un savant devenait trop aimable.',
  ka_po_tun: '{Nom} vient d’Akavir, un continent très loin à l’est, et a traversé l’océan avec des explorateurs envoyés pour dessiner les côtes. La fièvre a pris les autres, et il ne reste d’eux qu’un journal que personne ne sait lire ici. {Il} le continue, une page par soir, en attendant un bateau pour le rapporter. À cause de sa tête de tigre, on lui parle comme à un Khajiit, un homme-chat du sud, et des inconnus lui réclament les dettes d’un cousin.',
  tang_mo: '{Nom} vient d’Akavir, un continent très loin à l’est, où son peuple vit sur des îles. Depuis l’enfance, {il} grimpait sur le plus haut arbre pour regarder passer les navires, et un jour, il en est passé un assez près pour sauter à bord. {Il} a vécu des mois en haut du mât, puis une tempête a coulé le navire en vue de Tamriel. Des pêcheurs lui ont donné une soupe et des vêtements secs, et {il} a eu envie de voir si le reste du pays était aussi accueillant.',
  akaviri: '{Nom} vient d’une vieille famille de Cyrodiil qui a longtemps servi les Lames, la garde secrète des empereurs. Depuis la dernière guerre, les Hauts-Elfes recherchent ces familles. Le sabre était caché sous le plancher, et on toussait à table dès qu’un enfant en parlait. Un matin, des soldats sont venus avec une liste de noms. {Il} a pris le sabre et a fait assez de bruit sur la route pour qu’ils laissent la maison tranquille.',
  dremora: '{Nom} vient d’Oblivion, le monde des Daedra, que les gens d’ici appellent des démons. Un vieux sorcier a prononcé la formule pour l’obliger à garder sa tour, et en est mort avant le dernier mot. Le passage s’est refermé. {Nom} a gardé la tour pendant un mois, par habitude, puis la faim est venue, et il a fallu apprendre à manger, à dormir et à s’excuser. À l’automne, {il} savait à peu près se tenir dans une auberge.',
  falmer_corrupted: '{Nom} a grandi sous les montagnes de Bordeciel, le pays des Nordiques, dans des galeries où tout le monde est aveugle. Un jour, un courant d’air a apporté une odeur inconnue. {Il} l’a suivi jusqu’à la surface, et c’était l’odeur de l’herbe. Une bergère a eu peur, puis lui a appris les mots un par un, pendant trois hivers. À la mort de cette femme, {il} a pris son bâton et a marché vers le sud, jusque dans l’Empire.',
  minotaur: '{Nom} a longtemps porté les caisses d’une troupe de mercenaires. Les premières nuits, les hommes dormaient de l’autre côté du feu. Puis ils ont vu l’ennemi reculer devant ses cornes, ils lui ont confié leur drapeau, et le cuisinier lui a mis de côté une marmite entière. Quand les contrats se sont faits rares, chacun est rentré dans sa famille, et {il} a repris la route dans un pays où les gens ferment leurs volets en entendant ses pas.',
  centaur: '{Nom} vivait avec sa harde dans une forêt de l’ouest. Un braconnier a blessé la plus jeune d’une flèche, et {il} a juré de rapporter son arc. La poursuite a duré des semaines et passé deux frontières, jusque dans une grande ville de l’Empire où le braconnier a disparu dans la foule. {Il} a fouillé chaque rue, sauf celles qui avaient des escaliers, et quand la neige est tombée, la piste du retour avait disparu aussi.',
  goblin: '{Nom} a quitté sa tribu avec un sac plein de pièges à vendre au marché d’une ville de l’Empire. Le premier jour, quelqu’un a appelé la garde, et le deuxième jour aussi. Le troisième, un vieux ferrailleur a mis le doigt dans un des pièges, a beaucoup crié, puis a demandé le prix. Les pièges se sont vendus très vite. Le ferrailleur parlait aux clients et gardait la moitié de l’argent.',
  ogre: '{Nom} a trouvé une place dans une caravane de marchands, qui lui donnait trois repas par jour pour pousser les chariots. Au bout d’une semaine, le patron refaisait ses comptes en soupirant. Mais plus aucun chariot ne restait coincé dans la boue, et les brigands restaient sur leur colline. {Il} a donc gardé sa place jusqu’au bout de la route, en Cyrodiil, au centre de l’Empire, où on lui a dit adieu avec un jambon.',
  riekling: '{Nom} vivait à Solstheim, une île de neige, avec sa tribu. Un après-midi, {il} a fait la sieste dans un tonneau que des marins ont chargé sur leur navire, et au réveil, la mer était partout. À l’arrivée, {il} avait une lance, une cuillère et trois mots de la langue du pays. {Il} a choisi un groupe de voyageurs qui avait l’air solide et l’a suivi vers le sud, jusque dans l’Empire, en décidant que c’était sa nouvelle tribu.',
  harpy: '{Nom} vivait avec ses sœurs sur une falaise, au-dessus d’une route abandonnée. L’Empire a voulu rouvrir la route, et des soldats sont montés avec des filets. {Il} les a attirés d’un côté pendant que ses sœurs s’envolaient de l’autre, et a fini la nuit dans une grange, avec une aile abîmée. Le fermier n’a rien dit, parce que les loups ne s’approchaient plus de ses bêtes. Au printemps, l’aile était guérie, et la falaise était vide.',
  lamia: '{Nom} vivait dans une citerne en ruine où des pèlerins laissaient parfois du pain. Une fillette du village venait s’asseoir au bord et racontait sa journée à l’eau, jusqu’au soir où l’eau a répondu. Les leçons de langue ont duré trois étés. Puis la voûte s’est effondrée, et les adultes sont venus voir avec des fourches. {Nom} a descendu la rivière vers les villes de l’Empire, en espérant y trouver d’autres amis.',
  dreugh: '{Nom} vivait au fond de la mer. Une nuit, {il} a suivi un chant étrange jusqu’à l’embouchure d’un fleuve de l’Empire, où des pêcheurs l’attendaient avec un filet. Ils voulaient vendre sa carapace pour en faire une armure. Leur patronne a préféré un autre marché. Pendant un an, {Nom} a remonté pour cette femme les ancres perdues au fond du port, et la dernière ancre lui a rendu sa liberté.',
}

/** Remplace l'origine quand la lignée raconte quelque chose de plus précis. */
const LINEAGE_STORY: Record<string, string> = {
  imperial_colovian: '{Nom} a grandi dans une ferme de Colovie, une région de vignes à l’ouest de l’Empire, où presque chaque famille a un enfant à l’armée. Sa mère comptait les siens tous les soirs. Un matin de vendanges, une colonne de soldats est passée sur la route en chantant, et {il} a posé son panier au bout du rang pour mieux entendre. Le lendemain, son lit était vide, et une lettre promettait des nouvelles avant l’hiver.',
  imperial_nibenese: '{Nom} a grandi au bord du Niben, le grand fleuve de l’est de l’Empire, au milieu des rouleaux de soie. Son père tenait une petite boutique et devait de l’argent à des usuriers très souriants. Une nuit, la boutique a brûlé avec toute la soie, et au matin, les usuriers sont venus présenter leurs regrets et réclamer leur argent. {Il} leur a laissé les clés de ce qui restait et a sauté sur la première barge qui partait.',
  breton_reachman: '{Nom} vient d’un clan de la Crevasse, une région de montagnes entre Bordeciel et Hauteroche, et porte sur le visage les tatouages de ce clan. L’Empire prend tous ces gens pour des rebelles. {Il} avait dix ans quand des soldats ont brûlé le campement, et une guérisseuse bretonne lui a donné un lit. Plus tard, {il} a repris la route pour retrouver les autres. À chaque poste de garde, on regarde ses tatouages, puis on appelle le sergent.',
  nord_skaal: '{Nom} vient de Solstheim, une île de neige où vit le petit peuple skaal. Un hiver, le vent s’est tu pendant trois jours. Le chamane a dit que quelqu’un devait aller voir ce qui l’avait arrêté, et tout le monde a regardé le feu. {Nom} a levé la main. Sur le continent, {il} a découvert que les forêts avaient des propriétaires, et qu’on pouvait se faire chasser pour avoir dormi au bord d’un chemin.',
  redguard_crown: '{Nom} vient de Lenclume, le pays des Rougegardes, et d’une vieille famille noble où l’on règle encore les disputes en duel. Son cousin et un voisin se sont battus pour un puits, et {il} a donné le signal. Le voisin est mort, et ses frères ont juré de prendre une vie en échange. Une nuit, sa grand-mère lui a ouvert la porte des écuries. Depuis, {il} vit dans l’Empire et ne dit à personne le nom de son père.',
  redguard_forebear: '{Nom} a grandi à Sentinelle, un grand port de Lenclume, le pays des Rougegardes, dans une famille qui faisait du commerce avec tout le monde, même avec l’Empire. À seize ans, {il} accompagnait déjà les marchandises jusqu’en Cyrodiil. Puis deux navires ont coulé la même année avec tout l’argent de la maison. {Il} a vendu ses bagues pour payer les veuves des marins et a repris la route de Cyrodiil, cette fois sans marchandises.',
  dunmer_house: '{Nom} vient de Morrowind, le pays des Elfes noirs, où quelques vieilles familles, les Grandes Maisons, se partagent le pouvoir. {Il} a servi l’une d’elles pendant des années, en gardant ses secrets. Quand une ancienne affaire de poison est ressortie, les chefs ont cherché quelqu’un à punir. Un cousin est venu frapper trois coups au volet, et {il} a eu une seule nuit pour passer la frontière.',
  dunmer_ashlander: '{Nom} vient de Morrowind, le pays des Elfes noirs, et d’un clan de nomades qui vit sous la tente près du volcan. Deux années de suite, la cendre a recouvert l’herbe et les bêtes sont mortes de faim. La sage du clan a envoyé quelques jeunes chercher des pâturages, chacun dans une direction. {Nom} a reçu l’ouest et a marché un an, jusque dans l’Empire. L’herbe y est haute, mais derrière chaque haie, quelqu’un réclame le prix du pré.',
  bosmer_vinedusk: '{Nom} vient de Val-Boisé, la forêt des Elfes des bois, et en a surveillé la lisière pendant des années avec d’autres éclaireurs. Des familles passaient par là, la nuit, pour fuir le Thalmor, le parti des Hauts-Elfes qui gouverne le pays. Les éclaireurs notaient leurs noms, pour donner des nouvelles aux parents. Un officier du Thalmor a fini par réclamer le registre. {Il} l’a brûlé page après page, puis a pris le même sentier que ces familles.',
  orsimer_stronghold: '{Nom} a grandi dans une forteresse d’Orques, en montagne, où tout le clan obéit à un seul chef. Un hiver, ce chef a voulu vendre la forge à des marchands pour payer une guerre contre les voisins. La veille de la vente, {Nom} a caché tous les marteaux. Les marchands sont repartis, la forge est restée, et le chef a montré la porte. {Il} a pris ses outils et a descendu la montagne pour chercher du travail dans l’Empire.',
  orsimer_orsinium: '{Nom} a appris à forger à Orsinium, la grande ville des Orques, chez un maître qui ne faisait jamais de compliments. Un soir, le vieux lui a tendu une lettre fermée pour un armurier célèbre de la Cité impériale, la capitale de l’Empire. À l’arrivée, l’armurier était mort depuis un an et sa boutique vendait des chapeaux. En ouvrant la lettre, {il} a découvert le premier compliment de son maître, puis a cherché une autre enclume.',
  argonian_lukiul: '{Nom} a grandi dans un port de l’Empire et n’a jamais vu le Marais noir, le pays des Argoniens. Sur les quais, les marins venus de là-bas lui parlaient lentement, comme à un enfant, et changeaient de sujet dès qu’on leur demandait ce que disent les Hist, les grands arbres qui parlent à leur peuple. À la mort de ses parents, {il} a vendu les meubles pour aller poser la question sur place. L’argent a manqué bien avant la frontière.',
  imga_imga_wild: '{Nom} vient de Val-Boisé, la forêt des Elfes des bois, où sa famille de grands singes vit dans les arbres. Un cousin de la ville, qui s’était donné le titre de baron, lui a envoyé une invitation à une fête. {Nom} a fait le voyage par politesse, avec un panier d’œufs. À la porte, les gardes ont cru voir un animal échappé et ont sorti les filets, et le cousin a fermé sa fenêtre. {Il} a couru toute la nuit, jusqu’à la frontière de l’Empire.',
  ayleid_ayleid_blood: '{Nom} a grandi dans un village ordinaire, et rêvait la nuit dans une langue que personne ne connaissait. Sa grand-mère lui a laissé en mourant une vieille bague, qui s’est mise à briller un soir près d’une ruine, et les mots de ses rêves étaient gravés sur les murs. C’était une ville des Ayléides, des elfes qui gouvernaient la région il y a des milliers d’années. {Il} a voulu voir les autres, et a quitté le village avec une lanterne.',
  tsaesci_assimilated: '{Nom} a grandi en Cyrodiil, la province au centre de l’Empire, dans une maison où l’on ne parlait jamais des ancêtres. Un vieux sabre dormait sous le lit, et il venait d’Akavir, un continent très lointain. Au marché, un inconnu a complimenté sa souplesse, puis a demandé très poliment le nom de sa grand-mère. Ses parents ont vendu la maison dans la semaine. {Il} a pris une route, eux une autre, et depuis, {il} change de nom de famille à chaque ville.',
  minotaur_wild: '{Nom} gardait une ruine dans la montagne, comme ses parents et ses grands-parents, parce qu’un empereur l’avait demandé à la famille il y a très longtemps. Un matin, des gens sont arrivés avec un papier de l’Empire. Le cachet était bon, alors {il} les a laissés remplir leurs caisses et a même porté les plus lourdes. Le soir, la ruine était vide. {Il} devait garder ces objets, et le papier ne disait pas où ils allaient, alors {il} a suivi les chariots.',
}

const ARREST_STORY: Record<TesClassId, string> = {
  warrior: 'Une compagnie de soldats cherchait des bras, et {il} a signé pour quelques années. {Il} s’y est fait de vrais camarades. Puis leur officier leur a ordonné de brûler un hameau où l’on cachait du grain. {Nom} a planté sa torche dans la boue devant toute la compagnie et a refusé d’avancer. Les autres ont baissé les yeux, et l’officier a fait arrêter {Nom}.',
  barbarian: 'Pendant quelques années, {il} a vécu de la chasse, en dormant dehors avec son arme à portée de main. À un poste de garde sur la frontière, un sergent a voulu confisquer cette arme pour l’offrir à son fils. {Nom} a refusé de la lâcher. Les soldats ont appelé du renfort, et ils ont roulé à six dans la cour, avec deux bancs cassés et la marmite renversée. Dans son rapport, le sergent a écrit qu’on avait attaqué le poste.',
  knight: 'Une vieille dame qui possédait trois moulins et beaucoup d’ennemis lui a confié la garde de sa maison et l’armure de son mari. Un soir, un jeune noble a traité la dame de voleuse devant ses invités, et {Nom} a jeté son gant sur la table. Le duel a eu lieu au lever du jour, dans les règles. Le jeune homme s’en est tiré avec une blessure à l’épaule, mais son oncle était juge, et la garde attendait déjà à la grille du jardin.',
  crusader: 'Un hiver de fièvre, {il} a frappé à la porte d’un temple d’Arkay, le dieu qui veille sur les morts, et y a trouvé un lit, du travail et bientôt la foi. Quand plusieurs malades du quartier ont disparu, {il} a suivi leur trace jusqu’à un autel de prince démon, dans la cave d’un magistrat. Le temps d’appeler la garde, le magistrat avait tout fait nettoyer. Les soldats n’ont trouvé qu’une porte enfoncée, et ils ont demandé par qui.',
  archer: 'Pour manger, {il} a chassé dans les bois et vendu le gibier aux auberges, sans savoir que la forêt appartenait à un comte. Les gardes-chasse cherchaient depuis deux hivers qui tuait ces cerfs d’une seule flèche. Le soir de leur battue, le collecteur d’impôts passait par le même sentier. {Il} jure encore qu’il y avait un cerf juste derrière. La flèche a traversé la cuisse du collecteur, et les gardes-chasse n’ont eu qu’à suivre les cris.',
  scout: 'Les marchands payaient bien les bons guides, et {il} a mené leurs convois pendant des années, loin des brigands et des péages. {Il} gardait dans son sac une cordelette où chaque nœud marquait l’heure d’une patrouille. Pendant une fouille, un officier a compté les nœuds et a reconnu ses tours de garde. Personne n’a voulu croire que tout ça protégeait des tonneaux de harengs, et le rapport a parlé d’espionnage.',
  monk: 'Un monastère de montagne lui a ouvert sa porte un soir de neige, et {il} y a passé plusieurs années à porter l’eau et à apprendre à renverser un géant. Un jour de marché, deux gardes ont renversé l’étal d’un vieil homme. {Nom} leur a pris leurs armes sans recevoir un coup et les a posées sur le comptoir. Les gardes avaient honte, alors leur rapport a parlé de dix brigands, et des soldats sont montés au monastère.',
  assassin: 'Un hiver, {il} n’avait plus un sou, et un inconnu lui a offert beaucoup d’argent pour tuer un usurier détesté. D’autres clients ont suivi. Le dernier voulait se débarrasser de son frère, mais cet homme a pris peur la veille et a tout avoué à la garde. {Nom} a traversé la maison endormie sans faire craquer une planche, a poussé la porte de la chambre, et a trouvé six soldats assis sur le lit.',
  thief: 'Pour manger, {il} a appris à ouvrir les portes des autres, puis a continué par plaisir. Sur une foire, un marchand a promis cent pièces d’or au premier crocheteur capable d’ouvrir son nouveau coffre. {Nom} a tourné autour pendant une heure, puis l’a ouvert avec une épingle devant tout le monde. Pendant qu’on applaudissait, le capitaine de la garde comparait les rayures du coffre avec celles de douze maisons cambriolées.',
  acrobat: 'Une troupe d’acrobates qui courait les foires lui a fait une place dans son chariot, et {il} a passé plusieurs étés à marcher sur une corde au-dessus des places. Les soirs sans public, {il} s’entraînait sur les toits. Un camarade a parié sa paie que personne ne traverserait ceux du poste de garde sans se faire voir. {Nom} a tenu le pari jusqu’à la dernière tuile, qui a cédé au-dessus de la table où dînait le capitaine.',
  rogue: 'Les cartes lui ont d’abord rapporté de quoi dîner, et les mensonges, de quoi voyager. De ville en ville, {il} a vendu des titres de noblesse et des reliques toutes neuves, jusqu’à ce beau cheval brun que deux officiers de la même garnison ont acheté le même matin. Chacun a payé comptant. Le soir, les deux officiers se sont retrouvés à l’écurie pour comparer leurs chevaux, et il n’y en avait qu’un.',
  agent: 'Un homme très poli lui a proposé un bon salaire pour porter des lettres d’une ville à l’autre, sans poser de questions. {Il} a appris à changer de nom, de manteau et d’accent, et a fini par comprendre que ces lettres faisaient tomber des gens. La dernière était adressée à une maison sans lumière, au bout d’un quai. Derrière la porte, un capitaine de l’Empire avait posé sur la table toutes les lettres précédentes.',
  bard: 'Un vieux musicien lui a appris cent chansons et lui a laissé son luth en mourant. {Nom} en a inventé d’autres, qu’on reprenait dans toutes les auberges de la région. La plus demandée racontait comment un seigneur de l’Empire s’était enrichi le jour où l’on avait signé la paix avec les Hauts-Elfes. Un soir, un homme bien habillé a écouté jusqu’au dernier couplet, a payé à boire à toute la salle, puis a envoyé chercher la garde.',
  pilgrim: 'Une maladie a failli l’emporter, et {il} a promis aux dieux de marcher jusqu’à leurs plus vieux sanctuaires. {Il} dormait dans les granges et priait pour ses hôtes. À un poste de garde, un soldat a gratté le cachet de son sauf-conduit, un permis de voyager, et la cire s’est détachée. Un clerc malhonnête lui avait vendu un faux, et la garnison cherchait justement un espion.',
  healer: 'Une vieille guérisseuse lui a appris son métier, puis lui a laissé sa maison près d’un carrefour. {Nom} y soignait tous les blessés, sans demander leur nom. Une nuit, des inconnus ont posé sur la table un homme ouvert de l’épaule au ventre, et ils l’ont remporté vivant avant l’aube. C’était un chef rebelle. Des mois plus tard, l’Empire a capturé cet homme, et un médecin de l’armée a reconnu les points de couture.',
  mage: 'Toutes ses économies ont servi à payer des études de magie, et ses professeurs ont fini par lui montrer la porte après un incendie de trop. {Il} a continué ses expériences dans une grange. Un matin, un sort a mal tourné au bord du puits, et toute l’eau s’est changée en brouillard. On n’y a rien vu pendant trois jours. {Nom} a eu le courage d’aller présenter des excuses au bailli, qui avait déjà fait venir les soldats.',
  sorcerer: 'Un livre acheté trois sous sur un marché lui a appris à rappeler les morts pour leur parler. Des familles sont venues, d’abord en cachette, pour retrouver un testament ou pour demander pardon. Le dernier client voulait savoir où son associé avait enterré leur argent. Le mort a répondu en hurlant, et sa veuve, qui dormait à l’étage, a reconnu la voix et a couru pieds nus jusqu’au poste de garde.',
  battlemage: 'Des soldats ont remarqué que le feu lui obéissait, et ils lui ont donné une armure, une solde et une place au milieu de la mêlée. Un été, des pillards ont encerclé un village, et {il} les a mis en fuite avec un seul mur de flammes. Les habitants pleuraient de joie et sortaient déjà les tonneaux. Puis le vent a tourné, et la grange du juge a brûlé avec toute sa récolte.',
  spellsword: 'Une lame et un peu de magie suffisent pour entrer chez les mercenaires, des soldats à louer, et {il} a changé trois fois de compagnie en gardant toujours la même épée. Un automne, la troisième campait face aux soldats de l’Empire. Une nuit, les chefs ont reçu une meilleure offre et ont fait lever le camp en silence, sans prévenir la sentinelle. Au matin, {il} gardait une colline vide, et l’Empire montait la pente.',
  nightblade: '{Il} avait un don pour brouiller les souvenirs, et des gens riches ont trouvé comment s’en servir. La nuit, {il} entrait dans une maison, prenait une lettre ou un contrat, et ceux qui se réveillaient ne se rappelaient plus rien au matin. La dernière fois, un domestique dormait contre la porte, et {Nom} lui a fait oublier toute la soirée. Un autre veillait dans la cuisine, et sa description a suffi à la garde.',
  witchhunter: 'Dans un village où {il} avait des amis, on a commencé à trouver des tombes ouvertes. Un nécromancien réveillait les morts. {Nom} a passé l’hiver à veiller dans le cimetière, et a suivi des traces de pas jusqu’à la cave du bailli, le représentant de l’empereur. {Il} a porté ses preuves au tribunal. Mais le bailli était aussi le juge, et les soldats ont fermé les portes de la salle.',
}

/** Quatre fins possibles, pour que deux personnages de la même table n'aient pas toujours la même. */
const CLOSING_STORIES = [
  'On lui a mis les fers sans procès. Une charrette a roulé plusieurs jours jusqu’à Fort Brisegrès, une prison de l’Empire perdue dans la montagne. Depuis, {il} attend au fond des cachots un juge qu’on lui annonce chaque semaine.',
  'La prison de la ville était pleine. On lui a mis les fers, et un convoi a pris la route de Fort Brisegrès, une prison de l’Empire perdue dans la montagne. {Il} a envoyé trois lettres pour demander un procès, et attend toujours la réponse.',
  'On lui a présenté des aveux déjà rédigés, et {il} a refusé de signer. Une charrette a roulé plusieurs jours jusqu’à Fort Brisegrès, une prison de l’Empire perdue dans la montagne. Chaque semaine, on lui rapporte la même feuille avec une plume.',
  'Un juge pressé a prononcé un an de prison à Fort Brisegrès, une forteresse de l’Empire perdue dans la montagne. L’année est finie depuis longtemps. Il manque un ordre écrit pour ouvrir la grille, et {il} le réclame tous les matins.',
] as const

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
  // La fin dépend des choix du joueur : les mêmes choix redonnent toujours le même récit.
  const sum = [...getStoryKey(pc)].reduce((n, char) => n + (char.codePointAt(0) ?? 0), 0)
  return [origin, ARREST_STORY[cls.id], CLOSING_STORIES[sum % CLOSING_STORIES.length]]
    .join('\n')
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
