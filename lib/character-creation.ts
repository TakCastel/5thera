/**
 * Données et règles du créateur de personnage.
 * Aligné sur les pages /regles (création, compétences, combat, magie).
 */

export const RACE_CATEGORIES = [
  { id: 'tamriel', name: 'Peuples de Tamriel', description: 'Ces dix peuples habitent Tamriel, le continent où se déroule la campagne, et se rencontrent dans toutes ses provinces. Ils conviennent particulièrement à une première partie.' },
  { id: 'advanced', name: 'Peuples rares', description: 'Ces peuples ont presque disparu ou vivent à l’écart des autres, et leur présence attire partout l’attention. Demandez l’accord de votre MJ avant de choisir l’un d’eux.' },
  { id: 'akavir', name: 'Peuples d’Akavir', description: 'Akavir est un continent situé loin à l’est, d’où très peu de navires sont revenus. Les habitants de Tamriel en savent peu de chose et se montrent curieux ou méfiants. Demandez l’accord de votre MJ avant de choisir l’un de ces peuples.' },
  { id: 'daedric', name: 'Daedra', description: 'Les Daedra viennent d’Oblivion, un autre monde que les habitants de Tamriel redoutent. Un personnage de cette origine gagne difficilement leur confiance. Demandez l’accord de votre MJ avant de le choisir.' },
  { id: 'sentient', name: 'Créatures', description: 'La plupart des habitants de Tamriel considèrent ces créatures comme des monstres, et les villes leur sont souvent fermées. Demandez l’accord de votre MJ avant de choisir l’une d’elles.' },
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
    description: 'Les Impériaux sont des humains originaires de Cyrodiil, la province centrale de Tamriel. On les dit instruits, bons diplomates et bons commerçants, et leur Empire a gouverné presque tous les autres peuples pendant des siècles.',
    lore: 'À l’est de Cyrodiil, ils vivent surtout du commerce fluvial. À l’ouest, ils cultivent la terre et fournissent de nombreux soldats à la Légion, l’armée de l’Empire. Il y a une soixantaine d’années, les Hauts-Elfes ont envahi la province et pris la capitale. L’Empire l’a reconquise au prix d’une paix humiliante, et beaucoup de familles pleurent encore leurs morts.',
    trait: { name: 'Voix de l’Empereur', rule: 'Une fois par séance, vous pouvez relancer un jet de Discours raté.' },
  },
  {
    id: 'breton',
    name: 'Breton',
    fem: 'Bretonne',
    category: 'tamriel',
    description: 'Les Bretons sont des humains qui comptent des elfes parmi leurs ancêtres, ce qui explique leur don pour la magie. Ils habitent Hauteroche, une province de collines et de châteaux au nord-ouest du continent.',
    lore: 'Hauteroche est divisée en petits royaumes rivaux, qui alternent les guerres et les mariages entre familles régnantes. Les Bretons attachent une grande importance à la naissance, aux titres et aux alliances, même lorsque la fortune familiale a disparu. L’Empire recrute volontiers parmi eux ses mages et ses diplomates.',
    trait: { name: 'Peau de dragon', rule: 'Vous avez +4 à vos jets de Défense ou d’Athlétisme pour éviter un sort.' },
  },
  {
    id: 'nord',
    name: 'Nordique',
    category: 'tamriel',
    description: 'Les Nordiques sont des humains grands et robustes, habitués au froid. Ils vivent en Bordeciel, une province de montagnes enneigées au nord du continent, et passent pour des guerriers courageux et fidèles à leur parole.',
    lore: 'Ils se disent les descendants des compagnons d’Ysgramor, qui traversa la mer avec cinq cents guerriers pour venger une ville massacrée. Beaucoup vénèrent Talos, un empereur devenu dieu, dont l’Empire a interdit le culte pour obtenir la paix avec les Hauts-Elfes. Ses fidèles se réunissent désormais en secret, et leur loyauté envers l’Empire en a souffert.',
    trait: { name: 'Cri de guerre', rule: 'Une fois par séance, vous pouvez relancer un jet de Sang-froid raté contre la peur, ou un jet de Discours raté destiné à intimider quelqu’un.' },
  },
  {
    id: 'redguard',
    name: 'Rougegarde',
    category: 'tamriel',
    description: 'Les Rougegardes sont des humains à la peau brune, originaires de Lenclume, un pays de déserts et de ports à l’ouest du continent. Ils apprennent l’escrime dès l’enfance et comptent parmi les meilleurs combattants de Tamriel.',
    lore: 'Leurs ancêtres ont fui Yokuda, un continent englouti par l’océan, puis ont conquis Lenclume par les armes. Il y a une soixantaine d’années, l’Empire a voulu céder le sud du pays aux Hauts-Elfes en échange de la paix. Les Rougegardes ont refusé, poursuivi la guerre sans aide et repoussé l’envahisseur. Lenclume est depuis indépendante, et ses habitants suscitent dans l’Empire autant d’admiration que de rancune.',
    trait: { name: 'Poussée d’adrénaline', rule: 'Une fois par séance, vous pouvez relancer un jet raté de Combat au contact ou d’Athlétisme.' },
  },
  {
    id: 'dunmer',
    name: 'Elfe noir (Dunmer)',
    fem: 'Elfe noire (Dunmer)',
    category: 'tamriel',
    description: 'Les Elfes noirs, ou Dunmers dans leur langue, ont la peau couleur de cendre et les yeux rouges. Ils viennent de Morrowind, une province volcanique du nord-est, et passent pour fiers, réservés et rancuniers.',
    lore: 'Il y a plus de deux siècles, l’éruption du grand volcan de Morrowind a enseveli des villes entières. Les Argoniens, qu’ils avaient longtemps réduits en esclavage, ont alors envahi le sud de la province. Beaucoup d’Elfes noirs vivent depuis en exil, tandis que les autres obéissent aux Grandes Maisons, de puissantes familles rivales. Tous honorent leurs ancêtres, dont ils conservent les cendres et sollicitent les conseils.',
    trait: { name: 'Enfant de la cendre', rule: 'Vous avez +4 à tous vos jets pour éviter ou supporter le feu, la lave ou la fumée.' },
  },
  {
    id: 'khajiit',
    name: 'Khajiit',
    fem: 'Khajiite',
    category: 'tamriel',
    description: 'Les Khajiits sont un peuple à l’apparence de félins, originaire d’Elsweyr, une province de déserts et de jungles au sud du continent. Ils sont agiles, voyageurs et habiles au commerce.',
    lore: 'Leur forme dépend de la position des deux lunes, Masser et Secunda, au moment de leur naissance. Il en existe seize, du chat domestique doué de parole au fauve plus grand qu’un cheval. Leurs caravanes parcourent tout le continent, mais on les soupçonne souvent de vol et de nombreuses villes les obligent à camper hors des murs. Beaucoup de Khajiits parlent d’eux-mêmes à la troisième personne.',
    trait: { name: 'Yeux de chat', rule: 'Vous avez +4 en Perception dans le noir ou dans la pénombre.' },
  },
  {
    id: 'altmer',
    name: 'Haut-Elfe (Altmer)',
    fem: 'Haute-Elfe (Altmer)',
    category: 'tamriel',
    description: 'Les Hauts-Elfes, ou Altmers dans leur langue, sont très grands et ont la peau dorée. Ils viennent de l’Archipel de l’Automne, des îles du sud-ouest où l’étude de la magie commence dès l’enfance, et passent pour savants et hautains.',
    lore: 'Leurs îles sont gouvernées par le Thalmor, une faction qui veut placer tous les autres peuples sous l’autorité des elfes. Il y a une soixantaine d’années, le Thalmor a mené contre l’Empire une guerre meurtrière, et il fait disparaître les Hauts-Elfes qui le critiquent. Des familles entières se sont réfugiées dans l’Empire, où leurs voisins les prennent souvent pour des espions.',
    trait: { name: 'Haute naissance', rule: 'Une fois par séance, vous pouvez relancer un jet de magie raté. Vous ne payez pas le sort une seconde fois.' },
  },
  {
    id: 'bosmer',
    name: 'Elfe des bois (Bosmer)',
    category: 'tamriel',
    description: 'Les Elfes des bois, ou Bosmers dans leur langue, sont petits, agiles et réputés pour leur adresse à l’arc. Ils viennent de Val-Boisé, une immense forêt du sud-ouest dont certains arbres abritent des villages entiers et se déplacent.',
    lore: 'Ils sont liés à cette forêt par le Pacte vert, qui leur interdit d’en blesser les plantes et leur impose de manger les bêtes qu’ils tuent. Ils se nourrissent donc de viande et fabriquent leurs arcs en corne ou en os. Le Pacte ne s’applique pas hors de Val-Boisé, mais beaucoup continuent de le respecter. Dans l’Empire, on les emploie surtout comme chasseurs et comme éclaireurs.',
    trait: { name: 'Parole aux bêtes', rule: 'Vous avez +4 en Survie pour calmer un animal, suivre sa piste ou vous en faire obéir.' },
  },
  {
    id: 'orsimer',
    name: 'Orque (Orsimer)',
    category: 'tamriel',
    description: 'Les Orques, ou Orsimers dans leur langue, sont grands et puissants, avec la peau verte et des défenses saillantes. Apparentés aux elfes, ils sont réputés pour leur endurance et pour la qualité de leurs forges.',
    lore: 'Leur principale ville, Orsinium, a été détruite plusieurs fois par ses voisins et toujours reconstruite. Beaucoup vivent dans des forteresses de montagne, sous l’autorité d’un chef, et vénèrent Malacath, le dieu des exclus. D’autres s’engagent dans la Légion, l’armée de l’Empire, qui apprécie leur valeur au combat. Les habitants des villes les jugent souvent brutaux et les cantonnent aux travaux de force.',
    trait: { name: 'Rage berserk', rule: 'Une fois par combat, lorsqu’il vous reste la moitié de votre Santé ou moins, vous avez +4 à un jet de Combat au contact.' },
  },
  {
    id: 'argonian',
    name: 'Argonien',
    fem: 'Argonienne',
    category: 'tamriel',
    description: 'Les Argoniens sont un peuple à l’apparence de lézards, originaire du Marais noir, au sud-est du continent. Ils respirent sous l’eau, résistent aux poisons et passent pour secrets et patients.',
    lore: 'Leur vie s’organise autour des Hist, des arbres très anciens dont ils boivent la sève et qui leur parlent en rêve. Les Elfes noirs de Morrowind les ont réduits en esclavage pendant des siècles, jusqu’à ce qu’une éruption affaiblisse la province et que les Argoniens l’envahissent à leur tour. Ceux qui vivent dans l’Empire n’entendent plus la voix des arbres. Ils travaillent souvent dans les ports, où leur aptitude à plonger est recherchée.',
    trait: { name: 'Sang du Marais', rule: 'Vous respirez sous l’eau. Vous avez aussi +4 à tous vos jets pour résister à un poison ou à une maladie.' },
  },

  // Peuples rares
  {
    id: 'maormer',
    name: 'Maormer',
    category: 'advanced',
    description: 'Les Maormers sont des elfes marins aux yeux entièrement blancs. Ils viennent de Pyandonea, un archipel brumeux situé loin au sud, et beaucoup vivent de la piraterie.',
    lore: 'Leur roi Orgnum, que l’on dit immortel, est depuis toujours l’ennemi des Hauts-Elfes. Ses flottes comptent des mages capables de lever des tempêtes et des serpents de mer dressés pour la guerre, et les ports du sud les redoutent. Un Maormer établi dans l’Empire est le plus souvent un déserteur ou un naufragé, qui a intérêt à dissimuler son origine.',
    trait: { name: 'Brume de Pyandonea', rule: 'Vous avez +4 en Furtivité dans la brume, sous la pluie ou en mer.' },
  },
  {
    id: 'sload',
    name: 'Sload',
    category: 'advanced',
    description: 'Les Sloads sont de grandes créatures semblables à des limaces, originaires des îles de corail de Thras, à l’ouest du continent. Intelligents, lents et calculateurs, ils sont connus pour leur maîtrise de la nécromancie, la magie des morts.',
    lore: 'On les accuse d’avoir répandu autrefois une peste qui tua une grande partie des habitants du continent. Les autres royaumes réunirent alors une flotte immense et engloutirent leurs îles, qui ont depuis refait surface. Un Sload qui voyage dans l’Empire doit s’attendre à la méfiance des autorités et à la peur des habitants.',
    trait: { name: 'Affaires des morts', rule: 'Vous avez +4 en Conjuration pour rappeler un mort, l’interroger ou lui donner un ordre.' },
  },
  {
    id: 'imga',
    name: 'Imga',
    category: 'advanced',
    description: 'Les Imgas sont de grands singes doués de parole, originaires de Val-Boisé, la forêt des Elfes des bois. Ils vouent une admiration sans bornes aux Hauts-Elfes, qu’ils considèrent comme des modèles de raffinement.',
    lore: 'Ils imitent leurs vêtements et leur langage, s’attribuent des titres de noblesse, et certains se rasent et se poudrent le visage. Ils jugent l’odeur des humains déplaisante et se couvrent parfois le nez d’un mouchoir parfumé. Les Hauts-Elfes acceptent leurs hommages sans jamais les traiter en égaux. Les Imgas sont très rares dans l’Empire, où on les prend pour des curiosités.',
    trait: { name: 'Manières d’emprunt', rule: 'Vous avez +4 en Discours pour vous faire passer pour une personne d’un rang supérieur au vôtre.' },
  },
  {
    id: 'falmer',
    name: 'Elfe des neiges (Falmer)',
    category: 'advanced',
    description: 'Les Elfes des neiges, ou Falmers dans leur langue, ont la peau et les cheveux blancs. Presque tout le monde les croit disparus depuis des milliers d’années.',
    lore: 'Ils peuplaient Bordeciel avant l’arrivée des humains. Les ancêtres des Nordiques les massacrèrent, et la plupart des survivants cherchèrent refuge sous terre chez les Dwemers, un peuple d’inventeurs qui en fit des esclaves aveugles. Quelques-uns ont échappé à ce sort dans des sanctuaires isolés au milieu des glaces, et votre personnage en est issu. S’il révèle son origine, il s’expose à l’incrédulité des Nordiques et à la convoitise des érudits.',
    trait: { name: 'Enfant du givre', rule: 'Vous avez +4 en Survie et en Perception dans la neige, sur la glace et par grand froid.' },
  },
  {
    id: 'ayleid',
    name: 'Ayléide',
    category: 'advanced',
    description: 'Les Ayléides sont des elfes très anciens qui régnaient sur Cyrodiil avant les humains. Les historiens tiennent leur peuple pour éteint.',
    lore: 'Ils bâtirent des villes de pierre blanche éclairées par des cristaux magiques, où travaillaient et mouraient des milliers d’esclaves humains. Ces esclaves se soulevèrent sous la conduite d’Alessia, qui fonda le premier Empire. Les ruines ayléides renferment encore des objets magiques et des pièges. Un personnage capable d’en lire les inscriptions a une grande valeur pour les collectionneurs, dont certains n’hésiteraient pas à l’enlever.',
    trait: { name: 'Langue des ruines', rule: 'Vous avez +4 à tous vos jets pour comprendre ou utiliser un objet magique, une porte ou un piège fabriqué par les Ayléides.' },
  },

  // Akavir
  {
    id: 'tsaesci',
    name: 'Tsaesci',
    category: 'akavir',
    description: 'Les Tsaescis sont le peuple serpent d’Akavir. Ils ont autrefois envahi Tamriel, et une partie de leurs soldats s’y est établie après la défaite.',
    lore: 'Les érudits de l’Empire ne s’accordent pas sur leur apparence. Certains livres leur prêtent un corps de serpent, d’autres les décrivent comme des humains ordinaires ou comme des vampires. Déterminez avec votre MJ l’aspect réel de votre personnage et ce qu’il en laisse voir.',
    trait: { name: 'Souplesse du serpent', rule: 'Une fois par séance, vous pouvez relancer un jet raté de Défense ou d’Athlétisme destiné à éviter une attaque.' },
  },
  {
    id: 'ka_po_tun',
    name: 'Ka Po’ Tun',
    category: 'akavir',
    description: 'Les Ka Po’ Tun sont le peuple tigre d’Akavir, réputé pour sa discipline et sa ferveur guerrière. Leur roi, Tosh Raka, aurait réussi à se transformer en dragon.',
    lore: 'On décrit Tosh Raka comme le plus grand dragon du monde, avec des rayures orange et noires, et l’on raconte qu’il compte un jour conquérir Tamriel. Les érudits de l’Empire n’en savent guère davantage. Les habitants prennent généralement un Ka Po’ Tun pour un Khajiit, un membre du peuple félin du sud, et le traitent avec la même méfiance.',
    trait: { name: 'Discipline du tigre', rule: 'Une fois par séance, vous pouvez relancer un jet raté de Destruction, ou un jet raté de Sang-froid contre la peur.' },
  },
  {
    id: 'tang_mo',
    name: 'Tang Mo',
    category: 'akavir',
    description: 'Les Tang Mo sont le peuple singe d’Akavir. Ils vivent sur un millier d’îles et passent pour courageux, généreux et imprévisibles.',
    lore: 'Leurs voisins ont tenté à plusieurs reprises de les asservir, sans jamais y parvenir. Ils sont aujourd’hui les alliés des Ka Po’ Tun, le peuple tigre. Très peu d’habitants de l’Empire connaissent leur existence. Réfléchissez à la façon dont votre personnage a traversé l’océan, car on l’interrogera souvent à ce sujet.',
    trait: { name: 'Quatre mains', rule: 'Vous avez +4 en Athlétisme pour grimper, sauter ou garder l’équilibre.' },
  },
  {
    id: 'akaviri',
    name: 'Akaviri de Cyrodiil',
    fem: 'Akavirie de Cyrodiil',
    category: 'akavir',
    description: 'Ces humains appartiennent à de vieilles familles de Cyrodiil qui descendent de guerriers venus d’Akavir. Ils se distinguent des autres Impériaux par leurs traditions martiales et par leur discrétion.',
    lore: 'Leurs ancêtres faisaient partie d’une armée d’invasion arrêtée par Reman, un chef de Cyrodiil auquel ils prêtèrent ensuite serment. Ils sont à l’origine des Lames, la garde secrète qui protégea les empereurs pendant des siècles. Depuis la dernière guerre, le Thalmor, la faction qui gouverne les Hauts-Elfes, a fait assassiner presque toutes les Lames. Les familles qui leur étaient liées cachent désormais leur origine.',
    trait: { name: 'Garde du dragon', rule: 'Une fois par séance, lorsqu’un ennemi attaque un allié proche de vous, vous pouvez subir l’attaque à sa place. Vous avez alors +4 à votre jet de Défense.' },
  },

  // Daedra
  {
    id: 'dremora',
    name: 'Drémora',
    category: 'daedric',
    description: 'Les Drémoras sont des guerriers cornus originaires d’Oblivion, le monde des Daedra. Orgueilleux et disciplinés, ils servent les princes qui règnent sur ce monde.',
    lore: 'Un Drémora tué se reforme en Oblivion, où sa défaite lui vaut le mépris des siens. Chacun y appartient à un clan et y occupe un rang précis. Votre personnage est retenu en Tamriel, où il découvre la faim, le sommeil et les usages des mortels. Déterminez avec votre MJ s’il est lié par un pacte, s’il a été banni ou s’il a perdu le chemin du retour.',
    trait: { name: 'Autorité du Kyn', rule: 'Vous avez +4 en Discours ou en Conjuration face à un Daedra.' },
  },

  // Créatures
  {
    id: 'falmer_corrupted',
    name: 'Falmer des profondeurs',
    category: 'sentient',
    description: 'Les Falmers des profondeurs descendent des Elfes des neiges. Aveugles et adaptés à la vie souterraine, ils habitent depuis des milliers d’années les cavernes de Bordeciel, la province du nord.',
    lore: 'Leurs ancêtres, chassés par les Nordiques, demandèrent asile aux Dwemers, un peuple d’elfes bâtisseurs de machines. Ceux-ci leur prirent la vue et les réduisirent en esclavage, puis disparurent tous le même jour. Les Falmers sont restés sous terre et attaquent ceux qui s’y aventurent. Votre personnage a quitté les siens pour découvrir la surface, où il se guide à l’ouïe et au toucher.',
    trait: { name: 'Oreille des profondeurs', rule: 'Vous avez +4 en Perception lorsque vous vous servez de l’ouïe ou du toucher. En contrepartie, votre personnage est aveugle : il ne peut ni lire ni percevoir ce qui demande la vue.' },
  },
  {
    id: 'minotaur',
    name: 'Minotaure',
    category: 'sentient',
    description: 'Les Minotaures sont des géants à tête de taureau. Beaucoup vivent dans les ruines du premier Empire, dont ils se considèrent comme les gardiens.',
    lore: 'Selon la légende, ils descendent d’Alessia, la première impératrice, et de Morihaus, un demi-dieu à l’apparence de taureau. L’Empire a oublié cette parenté et verse une prime aux chasseurs qui les abattent. Votre personnage a appris à approcher les villages avec prudence et à parler avant qu’on ne l’attaque.',
    trait: { name: 'Charge', rule: 'Une fois par combat, si vous prenez de l’élan avant de frapper, vous avez +4 à votre jet de Combat au contact.' },
  },
  {
    id: 'centaur',
    name: 'Centaure',
    fem: 'Centauresse',
    category: 'sentient',
    description: 'Les Centaures ont le buste d’un humain et le corps d’un cheval. Ils vivent en hardes dans les forêts de l’ouest, et la plupart des citadins les croient légendaires.',
    lore: 'Attachés à de très anciennes croyances, ils protègent leurs forêts contre les bûcherons et les chasseurs. Il est exceptionnel que l’un d’eux quitte sa harde, et vous devrez décider de ce qui a poussé votre personnage à partir. Les villes de l’Empire ne sont pas adaptées à sa morphologie, et les escaliers comme les passages étroits peuvent le gêner.',
    trait: { name: 'Grand galop', rule: 'Vous avez +4 en Athlétisme pour courir, poursuivre quelqu’un ou vous enfuir.' },
  },
  {
    id: 'goblin',
    name: 'Gobelin',
    fem: 'Gobeline',
    category: 'sentient',
    description: 'Les Gobelins sont de petites créatures à la peau verte, organisées en tribus qui vivent dans des grottes. Rusés et habiles de leurs mains, ils fabriquent des pièges redoutables.',
    lore: 'Chaque tribu possède un totem sacré, dont le vol suffit à déclencher une guerre. Les humains chassent les Gobelins comme des nuisibles, et ceux-ci ont appris à la fois à se cacher et à écouter. Votre personnage a vécu assez longtemps en ville pour en connaître la langue et le commerce. Déterminez pourquoi il a quitté sa tribu et si elle le recherche.',
    trait: { name: 'Fouineur', rule: 'Vous avez +4 en Crochetage pour poser un piège, le désamorcer ou le récupérer.' },
  },
  {
    id: 'ogre',
    name: 'Ogre',
    fem: 'Ogresse',
    category: 'sentient',
    description: 'Les Ogres sont des géants d’une force exceptionnelle, que l’on trouve dans les montagnes et les régions isolées. On les croit stupides et violents, bien que certains vivent en paix avec leurs voisins.',
    lore: 'Un Ogre adulte peut soulever un cheval et son cavalier. Des marchands en engagent parfois un pour dégager leurs chariots et le paient en nourriture. Votre personnage est d’un naturel paisible. Comme on le croit incapable de comprendre, on parle librement devant lui, et il apprend ainsi beaucoup de choses.',
    trait: { name: 'Force de carrier', rule: 'Vous avez +4 en Athlétisme pour soulever, pousser, retenir ou casser quelque chose.' },
  },
  {
    id: 'riekling',
    name: 'Riekling',
    category: 'sentient',
    description: 'Les Rieklings sont des chasseurs à la peau bleue, de la taille d’un enfant. Ils vivent en tribus à Solstheim, une île enneigée du nord-est, et montent des sangliers.',
    lore: 'Ils recueillent les objets perdus par les humains et leur trouvent de nouveaux usages, souvent sans rapport avec leur fonction première. Craintifs lorsqu’ils sont isolés, ils se montrent très courageux en groupe. Votre personnage a perdu sa tribu et accorde sa loyauté à ses compagnons de voyage. Les habitants de l’Empire ne connaissent généralement pas son peuple.',
    trait: { name: 'Esprit de meute', rule: 'Une fois par scène, lorsqu’un allié vous aide, vous avez +4 au lieu de +2.' },
  },
  {
    id: 'harpy',
    name: 'Harpie',
    category: 'sentient',
    description: 'Les Harpies ont un visage de femme, des ailes et des serres. Elles nichent en groupe dans les falaises et défendent farouchement leurs petits.',
    lore: 'Les bergers les accusent de voler leur bétail, parfois à juste titre, et les soldats de l’Empire détruisent les nids proches des routes. Votre personnage a choisi de vivre parmi les habitants des plaines. Il supporte mal les lieux clos et préfère dormir en hauteur.',
    trait: { name: 'Ailes', rule: 'Vous avez +4 en Athlétisme pour planer, amortir une chute ou atteindre un perchoir. Vos ailes ne peuvent porter que vous, sans charge lourde.' },
  },
  {
    id: 'lamia',
    name: 'Lamie',
    category: 'sentient',
    description: 'Les Lamies sont humaines jusqu’à la taille et serpents au-dessous. Elles habitent les ruines et les grottes au bord de l’eau, où elles pratiquent la magie.',
    lore: 'La plupart attaquent ceux qui approchent de leur repaire, mais quelques-unes préfèrent négocier avec les voyageurs. Elles ont une excellente mémoire et n’oublient ni une dette ni une offense. Votre personnage parle la langue des humains et connaît encore mal leurs coutumes. Les villageois le craignent et lui refusent souvent l’hospitalité.',
    trait: { name: 'Étreinte', rule: 'Vous avez +4 en Combat au contact pour saisir un adversaire et l’immobiliser.' },
  },
  {
    id: 'dreugh',
    name: 'Dreugh',
    category: 'sentient',
    description: 'Les Dreughs sont des créatures des fonds marins, protégées par une carapace et dotées de tentacules. Ils respirent aussi à l’air libre, mais les longues marches les épuisent.',
    lore: 'D’après un ancien livre, ils régnaient sur le monde avant tous les autres peuples et se montraient cruels envers leurs sujets. Les armuriers de l’Empire recherchent leur carapace, dont ils tirent des armures de grande valeur. Votre personnage risque donc d’être chassé, et il lui arrivera de croiser un soldat vêtu de la dépouille d’un des siens.',
    trait: { name: 'Carapace', rule: 'Une fois par combat, vous pouvez ajouter +4 à un jet de Défense. Vous devez l’annoncer avant de lancer le dé.' },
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
    { id: 'colovian', name: 'Colovien', fem: 'Colovienne', description: 'Les Coloviens habitent l’ouest de Cyrodiil, une région de fermes et de vignobles dont les principales villes sont Kvatch, Skingrad et Anvil. Austères et attachés à la parole donnée, ils fournissent de nombreux soldats à l’Empire.' },
    { id: 'nibenese', name: 'Nibénien', fem: 'Nibénienne', description: 'Les Nibéniens vivent dans l’est de Cyrodiil, sur les rives du fleuve Niben. Cette région marchande est connue pour sa soie, ses tatouages et ses anciens cultes, que les prêtres de la capitale regardent avec suspicion.' },
  ],
  breton: [
    { id: 'breton', name: 'De Hauteroche', description: 'Le personnage vient d’un des royaumes de Hauteroche, comme Daguefilante, Haltevoie ou Camlorn. Il y a appris l’étiquette, les blasons et l’importance des alliances entre familles.' },
    { id: 'reachman', name: 'Crevassais', fem: 'Crevassaise', description: 'Les Crevassais vivent en clans dans la Crevasse, une région de montagnes entre Bordeciel et Hauteroche. Ils vénèrent d’anciens esprits ainsi qu’Hircine, le prince daedrique de la chasse. L’Empire et les Nordiques les considèrent tous comme des rebelles.' },
  ],
  redguard: [
    { id: 'crown', name: 'Couronne', description: 'Les Couronnes forment l’un des deux grands partis de Lenclume. Elles descendent de la noblesse de Yokuda, le continent englouti des Rougegardes, vénèrent les anciens dieux et rejettent l’influence de l’Empire. Leurs querelles les plus graves se règlent en duel.' },
    { id: 'forebear', name: 'Aïeul', fem: 'Aïeule', description: 'Les Aïeux forment l’un des deux grands partis de Lenclume. Ils descendent des premiers guerriers rougegardes débarqués dans le pays, tiennent des ports comme Sentinelle et commercent avec toutes les provinces. Les Couronnes, le parti rival, leur reprochent leurs liens avec l’Empire.' },
  ],
  dunmer: [
    { id: 'house', name: 'Des Grandes Maisons', description: 'Le personnage appartient à une famille au service d’une Grande Maison, l’une des vieilles dynasties qui gouvernent Morrowind. Choisissez entre Redoran, Telvanni, Indoril, Dres et Sadras. Certaines Maisons ont longtemps exploité des esclaves argoniens, qui n’ont pas oublié leurs anciens maîtres.' },
    { id: 'ashlander', name: 'Cendrais', fem: 'Cendraise', description: 'Les Cendrais sont les nomades de Morrowind. Ils vivent sous la tente dans les plaines de cendre qui entourent le volcan et suivent leurs troupeaux. Ils vénèrent les princes daedriques Azura, Boethia et Mephala, malgré l’interdiction que les prêtres des villes leur ont longtemps opposée.' },
  ],
  khajiit: [
    { id: 'cathay', name: 'Cathay', description: 'Les Cathays ont la taille d’un humain robuste et comptent parmi les formes les plus répandues. À leur naissance, la grande lune, Masser, est croissante et la petite, Secunda, est pleine.' },
    { id: 'cathay-raht', name: 'Cathay-raht', description: 'Plus grands et plus forts que les Cathays, les Cathay-raht sont souvent appelés « hommes-jaguars » par les Impériaux. Beaucoup deviennent gardes ou combattants. À leur naissance, les deux lunes, Masser et Secunda, sont croissantes.' },
    { id: 'suthay', name: 'Suthay', description: 'Les Suthays sont minces, rapides et particulièrement silencieux. À leur naissance, les deux lunes, Masser et Secunda, sont nouvelles, c’est-à-dire invisibles.' },
    { id: 'suthay-raht', name: 'Suthay-raht', description: 'Un peu plus grands que les Suthays, les Suthay-raht sont d’excellents sauteurs. Ils sont nombreux en Morrowind, la province des Elfes noirs. À leur naissance, la grande lune, Masser, est nouvelle et la petite, Secunda, est décroissante.' },
    { id: 'ohmes', name: 'Ohmes', description: 'Les Ohmes ressemblent beaucoup aux Elfes des bois. Ils se font souvent tatouer le visage pour éviter la confusion. À leur naissance, la grande lune, Masser, est nouvelle et la petite, Secunda, est pleine.' },
    { id: 'ohmes-raht', name: 'Ohmes-raht', description: 'Couverts d’un pelage ras et pourvus d’une queue, les Ohmes-raht ont par ailleurs une apparence presque humaine. Les étrangers leur font plus facilement confiance, et les caravanes leur confient souvent les négociations. À leur naissance, la grande lune, Masser, est nouvelle et la petite, Secunda, est croissante.' },
    { id: 'tojay', name: 'Tojay', description: 'Les Tojays vivent dans les marais et les jungles du sud d’Elsweyr. Les érudits les connaissent mal, et vous pouvez définir leur apparence avec votre MJ. À leur naissance, la grande lune, Masser, est croissante et la petite, Secunda, est nouvelle.' },
    { id: 'tojay-raht', name: 'Tojay-raht', description: 'Les Tojay-raht partagent les marais du sud d’Elsweyr avec les Tojays, qu’ils dépassent d’une tête. Définissez le reste de leur apparence avec votre MJ. À leur naissance, la grande lune, Masser, est croissante et la petite, Secunda, est décroissante.' },
    { id: 'dagi', name: 'Dagi', description: 'Petits et légers, les Dagis vivent dans les arbres de la forêt de Tenmar, au sud d’Elsweyr. Ils sont doués pour la magie. À leur naissance, la grande lune, Masser, est décroissante et la petite, Secunda, est nouvelle.' },
    { id: 'dagi-raht', name: 'Dagi-raht', description: 'Les Dagi-raht sont légèrement plus grands que les Dagis. Ils partagent avec eux les villages perchés de la forêt de Tenmar, au sud d’Elsweyr, et le même don pour la magie. À leur naissance, les deux lunes, Masser et Secunda, sont décroissantes.' },
    { id: 'alfiq', name: 'Alfiq', description: 'Les Alfiqs ont l’apparence de chats domestiques. Ils comprennent toutes les paroles et peuvent lancer des sorts, ce que la plupart des étrangers ignorent. Déterminez avec votre MJ comment votre personnage parle et combat. À leur naissance, la grande lune, Masser, est décroissante et la petite, Secunda, est pleine.' },
    { id: 'alfiq-raht', name: 'Alfiq-raht', description: 'Un peu plus grands que les Alfiqs, les Alfiq-raht ont eux aussi l’apparence de chats domestiques. Déterminez avec votre MJ comment votre personnage parle et combat. À leur naissance, la grande lune, Masser, est décroissante et la petite, Secunda, est croissante.' },
    { id: 'pahmar', name: 'Pahmar', description: 'Les Pahmars ressemblent à d’immenses tigres et se tiennent debout. Les marchands les engagent volontiers comme gardes. À leur naissance, la grande lune, Masser, est pleine et la petite, Secunda, est nouvelle.' },
    { id: 'pahmar-raht', name: 'Pahmar-raht', description: 'Plus massifs encore que les Pahmars, les Pahmar-raht ont eux aussi l’allure de tigres dressés sur leurs pattes arrière. Ce sont des gardes et des guerriers redoutés. À leur naissance, la grande lune, Masser, est pleine et la petite, Secunda, est décroissante.' },
    { id: 'senche', name: 'Senche', description: 'Les Senches sont de grands fauves à quatre pattes, assez puissants pour porter un cavalier lorsqu’ils y consentent. À leur naissance, les deux lunes, Masser et Secunda, sont pleines.' },
    { id: 'senche-raht', name: 'Senche-raht', description: 'Les Senche-raht marchent à quatre pattes et sont nettement plus grands et plus lourds qu’un cheval. Des guerriers khajiits les montent au combat. Déterminez avec votre MJ comment votre personnage se déplace dans les bâtiments. À leur naissance, la grande lune, Masser, est pleine et la petite, Secunda, est croissante.' },
  ],
  orsimer: [
    { id: 'stronghold', name: 'D’une forteresse', description: 'Le personnage vient d’un clan établi à l’écart des villes, dans un village fortifié soumis à la loi de Malacath, le dieu des Orques. Le chef y prend toutes les décisions, sur les conseils de la forgeronne et de la sage. Un étranger n’y est admis qu’après avoir rendu un service important.' },
    { id: 'orsinium', name: 'D’Orsinium', description: 'Le personnage vient d’Orsinium, la principale ville des Orques, plusieurs fois détruite et rebâtie. Il a grandi parmi les forges, les marchands et les chantiers, et connaît mieux la vie urbaine que la plupart des siens.' },
  ],
  argonian: [
    { id: 'saxhleel', name: 'Saxhleel', description: 'Les Saxhleels sont les Argoniens les plus répandus hors du Marais noir. Ils grandissent près d’un Hist, l’un des grands arbres qui leur parlent en rêve, et souffrent souvent de son silence lorsqu’ils voyagent.' },
    { id: 'lukiul', name: 'Lukiul', description: 'Ce mot argonien signifie « assimilé ». Il désigne les Argoniens élevés loin du Marais noir, dans les villes et les fermes de l’Empire, à qui les Hist n’ont jamais parlé. Les autres Argoniens les considèrent comme des étrangers.' },
    { id: 'naga', name: 'Naga', description: 'Les Nagas mesurent plus de deux mètres et possèdent une gueule garnie de crocs. Ils ont une réputation de brigands, que certains justifient.' },
    { id: 'agaceph', name: 'Agaceph', description: 'Les Agacephs ont le museau fin, la queue très longue et des écailles aux couleurs vives. Leurs tribus vivent au cœur du Marais noir et n’ont presque aucun contact avec les autres peuples.' },
    { id: 'paatru', name: 'Paatru', description: 'Larges et trapus, les Paatrus rappellent des crapauds. Ils mènent une vie calme au bord de leurs étangs et supportent mal l’agitation des villes.' },
    { id: 'sarpa', name: 'Sarpa', description: 'Les Sarpas sont des Argoniens ailés, extrêmement rares. Leurs ailes ralentissent une chute, mais ne leur permettent pas de voler.' },
    { id: 'xal_krona', name: 'Xal-Krona', description: 'Les Xal-Kronas sont des géants dont la plupart des Argoniens ne connaissent l’existence que par des légendes. Déterminez leur taille exacte avec votre MJ.' },
    { id: 'hapsleet', name: 'Hapsleet', description: 'Les Hapsleets vivent au plus profond du Marais noir, et les livres n’en mentionnent que le nom. Définissez leur apparence et leurs coutumes avec votre MJ.' },
  ],
  altmer: [],
  bosmer: [
    { id: 'bosmer', name: 'De Val-Boisé', description: 'Le personnage a grandi à Val-Boisé, dans une maison aménagée au cœur d’un arbre vivant. Il respecte le Pacte vert, l’ancienne promesse qui interdit à son peuple de blesser les plantes de la forêt, et connaît les récits transmis par les conteurs.' },
    { id: 'vinedusk', name: 'Éclaireur Vinedusk', fem: 'Éclaireuse Vinedusk', description: 'Les éclaireurs Vinedusk surveillent la lisière de Val-Boisé et franchissent souvent la frontière. Habitués aux longues patrouilles hors de la forêt, ils appliquent avec souplesse le Pacte vert, l’ancienne promesse qui interdit à leur peuple d’en blesser les plantes.' },
  ],
  nord: [
    { id: 'nord', name: 'De Bordeciel', description: 'Le personnage vient d’une ville de Bordeciel, comme Blancherive, Vendeaume ou Faillaise, ou de l’un de ses nombreux villages. Il y conserve des parents et des voisins qui se souviennent de lui.' },
    { id: 'skaal', name: 'Skaal', description: 'Les Skaals habitent un village au nord de l’île de Solstheim. Ils vénèrent un dieu unique, le Créateur, et ne prélèvent dans la nature que ce qui leur est nécessaire. Leur chamane les guide dans toutes les décisions importantes.' },
  ],
  maormer: [
    { id: 'maormer', name: 'De Pyandonea', description: 'La plupart des Maormers ont la peau pâle ou bleutée. Ils grandissent souvent à bord d’un navire et passent peu de temps à terre.' },
    { id: 'leviathan', name: 'Léviathan', description: 'Les Léviathans sont des colosses couverts d’écailles, plus grands que les Nordiques. Les capitaines maormers les placent en première ligne lors des abordages.' },
  ],
  sload: [
    { id: 'sload', name: 'De Thras', description: 'Les Sloads des îles de Thras deviennent énormes à l’âge adulte. Ils se déplacent et parlent avec une extrême lenteur.' },
    { id: 'sea_sload', name: 'Sload des mers', description: 'Ces Sloads vivent dans les fonds marins et supportent mal la terre ferme. Ils doivent humidifier leur peau chaque jour.' },
  ],
  imga: [
    { id: 'imga', name: 'De bonne société', description: 'Ces Imgas portent la perruque, se poudrent le visage et se présentent comme des nobles. Leur connaissance de l’étiquette des Hauts-Elfes est réelle, mais leurs titres et leurs terres ne le sont généralement pas.' },
    { id: 'imga_wild', name: 'Des bois', description: 'Ces Imgas ont conservé la vie arboricole de leurs ancêtres. Ils n’éprouvent aucune admiration pour les Hauts-Elfes et jugent ridicules les manières de leurs cousins des villes.' },
  ],
  ayleid: [
    { id: 'ayleid', name: 'De sang pur', description: 'Le personnage appartient à l’une des dernières familles entièrement ayléides, qui vivent cachées depuis des siècles. L’ancienne langue y est encore parlée, mais jamais devant des étrangers.' },
    { id: 'ayleid_blood', name: 'De sang mêlé', description: 'Le personnage a un ancêtre ayléide, dont sa famille ignorait ou taisait l’existence. Il l’a découvert lorsque les mécanismes d’une ruine ont réagi à sa présence.' },
  ],
  tsaesci: [
    { id: 'serpent', name: 'Serpent', description: 'Le personnage a des écailles et des pupilles de serpent. Son peuple vit beaucoup plus longtemps que les humains, et il dissimule son apparence aussi bien que son âge.' },
    { id: 'assimilated', name: 'Sang dilué', description: 'Le personnage descend de Tsaescis entrés au service de l’Empire et unis à des humains. Il a une apparence humaine et ne conserve de ses ancêtres qu’une souplesse remarquable et quelques objets de famille.' },
  ],
  minotaur: [
    { id: 'civilized', name: 'Des villes', description: 'Ces Minotaures travaillent chez les humains, le plus souvent comme gardes ou comme porteurs. Ils en connaissent la langue, l’écriture et les usages.' },
    { id: 'wild', name: 'Des ruines', description: 'Ces Minotaures gardent depuis des siècles une ruine que leur a confiée un empereur. Ils sont restés fidèles à cette charge bien après la chute de son Empire.' },
  ],
  falmer_corrupted: [
    { id: 'feral', name: 'Des galeries', description: 'Le personnage a grandi dans une tribu souterraine qui élève des chaurus, de gros insectes à carapace. Les siens communiquent par gestes et par claquements de langue. Il a appris la langue de la surface en écoutant ses habitants.' },
    { id: 'awakened', name: 'Éveillé', fem: 'Éveillée', description: 'Le personnage fait des rêves dans lesquels il voit encore, et où reviennent une chapelle blanche et un chant inconnu. Il pense qu’il s’agit de souvenirs de ses ancêtres et cherche à retrouver ce lieu.' },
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
  { id: 'melee-combat', name: 'Combat au contact', category: 'combat', description: 'Permet d’attaquer à l’épée, à la hache ou à mains nues.' },
  { id: 'ranged-combat', name: 'Archerie', category: 'combat', description: 'Permet de tirer à l’arc ou à l’arbalète et de lancer un couteau.' },
  { id: 'defense', name: 'Défense', category: 'combat', description: 'Permet de parer les coups avec une arme ou un bouclier, même en armure lourde.' },
  { id: 'athletics', name: 'Athlétisme', category: 'combat', description: 'Permet de courir, de grimper, de nager et d’esquiver les coups.' },
  { id: 'survival', name: 'Survie', category: 'combat', description: 'Permet de suivre une piste, de chasser, de s’orienter et de panser une plaie.' },
  { id: 'stealth', name: 'Furtivité', category: 'ruse', description: 'Permet de se cacher, de se déplacer sans bruit et d’attaquer par surprise.' },
  { id: 'lockpicking', name: 'Crochetage', category: 'ruse', description: 'Permet d’ouvrir une serrure sans clé et de poser ou de désamorcer un piège.' },
  { id: 'pickpocket', name: 'Vol à la tire', category: 'ruse', description: 'Permet de dérober un objet dans une poche, ou de le remplacer par un autre, sans être vu.' },
  { id: 'speech', name: 'Discours', category: 'ruse', description: 'Permet de convaincre, de négocier, de mentir ou d’intimider.' },
  { id: 'perception', name: 'Perception', category: 'ruse', description: 'Permet de remarquer un piège, une embuscade ou un mensonge. Cette compétence sert à chaque séance.' },
  { id: 'destruction', name: 'Destruction', category: 'magie', description: 'Permet d’attaquer avec le feu, le givre ou la foudre.' },
  { id: 'restoration', name: 'Guérison', category: 'magie', description: 'Permet de refermer les plaies, de soigner un poison et de repousser les morts-vivants.' },
  { id: 'illusion', name: 'Illusion', category: 'magie', description: 'Permet de tromper les sens : calmer ou effrayer une personne, étouffer un bruit ou devenir invisible.' },
  { id: 'conjuration', name: 'Conjuration', category: 'magie', description: 'Permet de faire apparaître une arme ou une créature alliée, et de parler aux morts.' },
  { id: 'alteration', name: 'Altération', category: 'magie', description: 'Permet de durcir sa peau, de créer de la lumière, de déplacer un objet à distance ou de respirer sous l’eau.' },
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
  { id: 'warrior', name: 'Guerrier', fem: 'Guerrière', description: 'Les guerriers combattent au premier rang, protégés par leur armure. La plupart ont reçu leur formation dans une armée ou une compagnie de soldats.', core: ['melee-combat', 'defense', 'athletics'], side: ['survival', 'ranged-combat', 'perception'] },
  { id: 'barbarian', name: 'Barbare', description: 'Les barbares allient la force au combat à une parfaite connaissance des terres sauvages. Ils ont appris à se battre sans maître, contre les bêtes et les brigands.', core: ['survival', 'melee-combat', 'athletics'], side: ['ranged-combat', 'defense', 'perception'] },
  { id: 'knight', name: 'Chevalier', fem: 'Chevalière', description: 'Les chevaliers portent l’armure et protègent ceux qu’ils ont juré de défendre. Ils suivent un code d’honneur et connaissent les usages de la noblesse.', core: ['defense', 'melee-combat', 'speech'], side: ['athletics', 'restoration', 'perception'] },
  { id: 'crusader', name: 'Croisé', fem: 'Croisée', description: 'Les croisés combattent au nom des dieux. Ils savent aussi bien soigner leurs alliés que frapper leurs ennemis.', core: ['restoration', 'melee-combat', 'defense'], side: ['destruction', 'athletics', 'speech'] },
  { id: 'archer', name: 'Archer', fem: 'Archère', description: 'Les archers attaquent à distance, à l’arc ou à l’arbalète. Ils comptent sur leur mobilité pour rester hors de portée de leurs adversaires.', core: ['ranged-combat', 'athletics', 'perception'], side: ['survival', 'stealth', 'melee-combat'] },
  { id: 'scout', name: 'Éclaireur', fem: 'Éclaireuse', description: 'Les éclaireurs précèdent le groupe en terrain inconnu. Ils repèrent les ennemis, les pièges et les passages les plus sûrs.', core: ['survival', 'perception', 'stealth'], side: ['ranged-combat', 'athletics', 'melee-combat'] },
  { id: 'monk', name: 'Moine', fem: 'Moniale', description: 'Les moines combattent à mains nues et se déplacent en silence. Ils doivent leur maîtrise à de longues années de discipline dans un monastère.', core: ['melee-combat', 'stealth', 'athletics'], side: ['defense', 'restoration', 'perception'] },
  { id: 'assassin', name: 'Assassin', fem: 'Assassine', description: 'Les assassins approchent leur cible sans être vus et frappent par surprise. Ils préfèrent éviter les combats prolongés.', core: ['stealth', 'ranged-combat', 'melee-combat'], side: ['lockpicking', 'athletics', 'perception'] },
  { id: 'thief', name: 'Voleur', fem: 'Voleuse', description: 'Les voleurs savent crocheter les serrures, vider les poches et se déplacer sans bruit. Ils repèrent rapidement les objets de valeur et les issues.', core: ['lockpicking', 'stealth', 'pickpocket'], side: ['perception', 'athletics', 'speech'] },
  { id: 'acrobat', name: 'Acrobate', description: 'Les acrobates courent, grimpent et sautent avec une aisance remarquable. Leur agilité et leur adresse leur donnent accès à des lieux que d’autres croient hors d’atteinte.', core: ['athletics', 'stealth', 'pickpocket'], side: ['ranged-combat', 'perception', 'lockpicking'] },
  { id: 'rogue', name: 'Roublard', fem: 'Roublarde', description: 'Les roublards préfèrent la négociation et la tricherie à l’affrontement. Ils savent toutefois se battre lorsqu’ils sont démasqués.', core: ['speech', 'melee-combat', 'pickpocket'], side: ['defense', 'athletics', 'stealth'] },
  { id: 'agent', name: 'Espion', fem: 'Espionne', description: 'Les espions recueillent des secrets pour le compte d’un employeur. Ils maîtrisent le mensonge, la dissimulation et les fausses identités.', core: ['speech', 'stealth', 'illusion'], side: ['lockpicking', 'melee-combat', 'pickpocket'] },
  { id: 'bard', name: 'Barde', description: 'Les bardes connaissent d’innombrables chansons et récits. Ils savent captiver un auditoire, observer ses réactions et obtenir ses confidences.', core: ['speech', 'illusion', 'perception'], side: ['restoration', 'melee-combat', 'survival'] },
  { id: 'pilgrim', name: 'Pèlerin', fem: 'Pèlerine', description: 'Les pèlerins parcourent les routes de sanctuaire en sanctuaire. Ils savent survivre dehors, soigner les malades et obtenir l’hospitalité.', core: ['survival', 'speech', 'restoration'], side: ['perception', 'ranged-combat', 'athletics'] },
  { id: 'healer', name: 'Guérisseur', fem: 'Guérisseuse', description: 'Les guérisseurs soignent les blessures et les maladies grâce à la magie. Ils savent aussi rassurer les victimes et apaiser les conflits.', core: ['restoration', 'speech', 'alteration'], side: ['perception', 'survival', 'illusion'] },
  { id: 'mage', name: 'Mage', description: 'Les mages étudient plusieurs écoles de magie, pour attaquer, soigner ou se protéger. Leur savoir vient des livres autant que de leurs propres expériences.', core: ['destruction', 'restoration', 'alteration'], side: ['conjuration', 'illusion', 'perception'] },
  { id: 'sorcerer', name: 'Sorcier', fem: 'Sorcière', description: 'Les sorciers invoquent des créatures venues d’un autre monde et leur imposent leur volonté. Ils complètent ce pouvoir par des sorts d’illusion et de destruction.', core: ['conjuration', 'illusion', 'destruction'], side: ['alteration', 'perception', 'defense'] },
  { id: 'battlemage', name: 'Mage de guerre', description: 'Les mages de guerre lancent leurs sorts en armure, au cœur de la mêlée. Beaucoup ont servi dans une armée.', core: ['destruction', 'conjuration', 'defense'], side: ['melee-combat', 'alteration', 'athletics'] },
  { id: 'spellsword', name: 'Lame-sorcière', description: 'Les lames-sorcières combattent avec une arme dans une main et un sort dans l’autre. Beaucoup vivent du métier de mercenaire.', core: ['melee-combat', 'destruction', 'alteration'], side: ['defense', 'restoration', 'athletics'] },
  { id: 'nightblade', name: 'Lame noire', description: 'Les lames noires associent la discrétion à la magie d’illusion. Elles s’introduisent dans les lieux gardés et troublent la mémoire des témoins.', core: ['illusion', 'stealth', 'melee-combat'], side: ['alteration', 'destruction', 'lockpicking'] },
  { id: 'witchhunter', name: 'Chasseur de sorcières', fem: 'Chasseuse de sorcières', description: 'Les chasseurs de sorcières traquent les nécromanciens, les mages qui réveillent les morts. Ils étudient leur magie pour mieux la combattre et préfèrent les affronter à distance.', core: ['ranged-combat', 'conjuration', 'restoration'], side: ['perception', 'survival', 'alteration'] },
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
  savoirProgress: number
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
  savoirProgress: 0,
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
  imperial: '{Nom} a grandi dans un bourg de Cyrodiil, la province centrale de l’Empire. Ses habitants vivaient de la présence d’une caserne, à laquelle {il} livrait chaque matin le pain. Lorsque l’Empire a cessé de payer les soldats, la caserne a fermé et le bourg s’est vidé. {Nom} a pris la route à son tour pour chercher du travail.',
  breton: '{Nom} a grandi à Haltevoie, un port de Hauteroche, dans une famille bretonne divisée par une querelle d’héritage. Après plusieurs années de procès, {il} a renoncé à sa part. {Il} a emprunté vingt pièces d’or à une tante et a gagné Cyrodiil, la province centrale de l’Empire.',
  nord: '{Nom} a grandi à Blancherive, en Bordeciel, dans une famille qui vénérait en secret Talos, un dieu dont l’Empire a interdit le culte. Ses deux frères se sont violemment disputés au sujet d’une amulette que leur mère conservait. Pour protéger sa famille, {il} a emporté l’amulette et a franchi les montagnes vers le sud.',
  redguard: '{Nom} a grandi dans un village de Lenclume, le pays des Rougegardes. Une année de sécheresse, l’unique puits s’est ensablé, et les habitants n’avaient pas de quoi en creuser un autre. {Il} a passé la frontière de l’Empire pour y gagner l’argent nécessaire.',
  dunmer: '{Nom} vient de Morrowind, où l’éruption du grand volcan a enseveli la maison de ses ancêtres. Sa famille a longtemps vécu chez des cousins, dans une ville surpeuplée. Lorsque la place a manqué, {il} a embarqué pour l’Empire avec une petite boîte contenant les cendres de ses ancêtres.',
  khajiit: '{Nom} a grandi dans une caravane de marchands khajiits qui parcourait l’Empire. Les gardes lui interdisaient l’entrée de la plupart des villes, et leurs fouilles ruinaient souvent les marchandises. Un hiver, la caravane a regagné Elsweyr, le pays des Khajiits. {Nom} avait promis son aide à une amie et a choisi de rester.',
  altmer: '{Nom} a fait ses études dans l’Archipel de l’Automne, le pays des Hauts-Elfes. Deux officiers du Thalmor, la faction qui gouverne ces îles, lui ont ordonné de dénoncer par écrit l’un de ses amis. {Il} a demandé un délai jusqu’au soir et a pris la fuite avec cet ami pendant la nuit. L’Empire leur a accordé refuge, mais son accent y a toujours éveillé la méfiance.',
  bosmer: '{Nom} a grandi dans un village de Val-Boisé, la forêt des Elfes des bois. Des soldats hauts-elfes y ont dressé une liste de jeunes gens à enrôler de force. {Il} a quitté le village avant leur retour et a marché jusqu’à la frontière de l’Empire, où {il} a vécu de petits travaux.',
  orsimer: '{Nom} a grandi dans un clan orque des montagnes et y a appris le travail de la forge. Au cours d’un hiver très rude, le clan a perdu presque toutes ses bêtes. Au printemps, {il} a gagné les villes de l’Empire pour y exercer son métier, mais on ne lui a proposé que des travaux de force.',
  argonian: '{Nom} a grandi dans le Marais noir, près de l’un des Hist, les arbres qui parlent en rêve aux Argoniens. Une nuit, cet arbre lui a montré un fleuve et une ville de pierre blanche. Les anciens du village y ont vu un ordre de départ. {Il} a rejoint l’Empire et a travaillé dans les ports, où {il} repêchait les objets tombés à l’eau.',
  maormer: '{Nom} servait sur un navire de Pyandonea, l’archipel des elfes marins, lorsqu’une tempête l’a brisé sur les côtes de l’Empire. Des pêcheurs lui ont porté secours, bien que des pirates de son peuple aient autrefois brûlé leur port. {Il} leur a caché son origine et a vécu quelque temps parmi eux.',
  sload: '{Nom} a quitté les îles de Thras pour régler une affaire d’héritage dans l’Empire. Le notaire est mort avant de rendre ses conclusions, et le litige a duré des années. {Nom} a loué une cave près d’une tannerie et a fini par s’établir en ville, malgré la surveillance constante des autorités.',
  imga: '{Nom} a grandi dans un village imga de Val-Boisé, où l’on admirait les Hauts-Elfes. Un seigneur haut-elfe de passage lui a promis une place dans sa maison, et tout le village a payé le voyage. À son arrivée, un valet lui a refusé l’entrée. {Nom} n’a pas osé rentrer et a passé la frontière de l’Empire.',
  falmer: '{Nom} a grandi dans un sanctuaire isolé de Bordeciel, parmi les derniers Elfes des neiges. À la mort de la doyenne, {il} a pris la route du sud pour chercher d’autres survivants de son peuple. {Il} n’en a trouvé aucun dans l’Empire, où {il} a dû cacher son origine aux collectionneurs.',
  ayleid: '{Nom} appartient à l’une des dernières familles ayléides, qui voyageait de ruine en ruine sous de faux noms. Un soir, dans une auberge bâtie sur d’anciennes fondations, {il} a lu une inscription à voix haute devant un étranger. Par prudence, la famille s’est séparée la nuit même.',
  tsaesci: '{Nom} vient d’Akavir, un continent situé loin à l’est, et a traversé l’océan dans la cale d’un navire. {Il} a appris la langue de Tamriel en écoutant les marins. Dans l’Empire, {il} a gardé le secret sur son peuple et a souvent changé de ville pour échapper à la curiosité des érudits.',
  ka_po_tun: '{Nom} a quitté Akavir, un continent situé loin à l’est, avec des explorateurs chargés de cartographier les côtes de Tamriel. Une fièvre a emporté tous les autres. {Il} a conservé leur journal et a gagné l’Empire, dans l’espoir d’y trouver un navire pour rentrer.',
  tang_mo: '{Nom} vient d’une île d’Akavir, un continent situé loin à l’est. {Il} a embarqué sans permission sur un navire étranger qui longeait la côte. Après des mois de traversée, une tempête a coulé ce navire en vue de Tamriel. Des pêcheurs lui ont porté secours, et {il} a décidé de découvrir le pays.',
  akaviri: '{Nom} vient d’une vieille famille de Cyrodiil, longtemps liée aux Lames, l’ancienne garde secrète des empereurs. Depuis la dernière guerre, le Thalmor, la faction qui gouverne les Hauts-Elfes, recherche ces familles. Lorsque ses soldats ont retrouvé la maison, {il} a emporté le sabre familial et a attiré les poursuivants sur la route pour laisser aux autres le temps de fuir.',
  dremora: '{Nom} vient d’Oblivion, le monde des Daedra. Un vieux sorcier a prononcé une invocation pour lui confier la garde de sa tour, et la mort l’a frappé avant la fin du rituel. Le passage s’est refermé. {Nom} a gardé la tour pendant un mois, puis la faim lui a fait prendre la route.',
  falmer_corrupted: '{Nom} a grandi parmi les Falmers aveugles qui vivent sous les montagnes de Bordeciel. Un courant d’air lui a permis de trouver le chemin de la surface. Une bergère lui a offert un abri et lui a appris sa langue pendant trois hivers. À la mort de cette femme, {il} a marché vers le sud jusque dans l’Empire.',
  minotaur: '{Nom} a longtemps porté les bagages d’une troupe de mercenaires. D’abord méfiants, ces hommes ont fini par lui confier leur étendard. Lorsque les contrats ont manqué, la troupe s’est dispersée. {Nom} a repris la route dans un pays où la plupart des villages lui fermaient leurs portes.',
  centaur: '{Nom} vivait avec sa harde dans une forêt de l’ouest. Un braconnier a blessé la plus jeune de ses membres. {Nom} a juré de retrouver le coupable. La poursuite a duré plusieurs semaines, jusqu’à une grande ville de l’Empire où le braconnier a disparu. L’hiver a ensuite fermé la route du retour.',
  goblin: '{Nom} a quitté sa tribu pour vendre des pièges dans une ville de l’Empire. Les habitants ont d’abord appelé la garde. Un vieux ferrailleur a reconnu la qualité de ces pièges et a proposé une association. {Nom} les a fabriqués pendant plusieurs années, et le ferrailleur les a vendus en gardant la moitié de l’argent.',
  ogre: '{Nom} a travaillé pour une caravane de marchands, qui lui offrait trois repas par jour en échange de sa force. {Nom} dégageait les chariots embourbés, et sa présence décourageait les brigands. Son engagement a pris fin en Cyrodiil, la province centrale de l’Empire, où la caravane terminait son voyage.',
  riekling: '{Nom} vivait avec sa tribu à Solstheim, une île enneigée du nord-est. Un jour, {il} s’abritait dans un tonneau que des marins ont chargé à bord de leur navire. À l’arrivée, {il} a suivi un groupe de voyageurs vers le sud, jusque dans l’Empire, et a appris leur langue en chemin.',
  harpy: '{Nom} vivait avec ses sœurs sur une falaise, au-dessus d’une route abandonnée que l’Empire a voulu rouvrir. Lorsque les soldats ont attaqué le nid, {il} a détourné leur attention pour permettre aux autres de fuir et a reçu une blessure à l’aile. Un fermier lui a offert un abri pendant l’hiver. Au printemps, {il} a trouvé la falaise déserte.',
  lamia: '{Nom} vivait dans une citerne en ruine près d’un village. Une fillette lui a rendu visite pendant trois étés et lui a appris la langue des humains. Après l’effondrement de la voûte, les villageois ont découvert sa présence et ont pris les armes. {Il} a descendu la rivière jusqu’aux villes de l’Empire.',
  dreugh: '{Nom} vivait au fond de la mer. Des pêcheurs de l’Empire lui ont tendu un piège à l’embouchure d’un fleuve, pour vendre sa carapace à un armurier. Leur patronne lui a laissé la vie en échange d’un an de travail. {Il} a remonté pour cette femme les ancres perdues au fond du port, puis a retrouvé sa liberté.',
}

/** Remplace l'origine quand la lignée raconte quelque chose de plus précis. */
const LINEAGE_STORY: Record<string, string> = {
  imperial_colovian: '{Nom} a grandi dans une ferme de Colovie, une région de vignobles à l’ouest de l’Empire. Plusieurs membres de sa famille servaient déjà dans l’armée, et ses parents comptaient sur son aide pour les récoltes. Une année, au temps des vendanges, {il} a suivi une colonne de soldats en laissant une lettre à sa mère.',
  imperial_nibenese: '{Nom} a grandi au bord du Niben, le grand fleuve de l’est de l’Empire, où son père vendait de la soie. La boutique a brûlé une nuit avec toutes ses marchandises, et les usuriers ont aussitôt réclamé le remboursement de leurs prêts. {Nom} leur a abandonné les ruines du commerce et a embarqué sur une barge.',
  breton_reachman: '{Nom} vient d’un clan de la Crevasse, une région de montagnes entre Bordeciel et Hauteroche, et en porte les tatouages sur le visage. Des soldats ont brûlé le campement pendant son enfance, et une guérisseuse bretonne lui a donné un foyer. Des années plus tard, {il} a pris la route pour chercher les survivants de son clan.',
  nord_skaal: '{Nom} vient d’un village skaal de Solstheim, une île enneigée du nord-est. Un hiver, le vent est tombé pendant trois jours, et le chamane y a vu un mauvais présage. {Nom} a accepté d’en chercher la cause sur le continent. {Il} y a découvert des lois et des usages dont {il} ignorait tout.',
  redguard_crown: '{Nom} vient d’une famille noble de Lenclume, où les querelles graves se règlent encore en duel. {Nom} a servi d’arbitre lorsque son cousin a tué un voisin au sujet d’un puits. Les frères du mort ont juré de se venger sur toute la famille. {Nom} a fui de nuit vers l’Empire, avec l’aide de sa grand-mère.',
  redguard_forebear: '{Nom} a grandi à Sentinelle, un port de Lenclume, dans une famille de marchands qui commerçait avec l’Empire. À seize ans, {il} accompagnait déjà les marchandises jusqu’en Cyrodiil. Le naufrage de deux navires a ruiné la maison. {Nom} a vendu ses biens pour indemniser les familles des marins et a repris la route de l’Empire.',
  dunmer_house: '{Nom} a servi pendant des années l’une des Grandes Maisons, les vieilles familles qui gouvernent Morrowind. Lorsqu’une ancienne affaire d’empoisonnement a refait surface, ses maîtres ont décidé de lui en faire porter la faute. Grâce à l’avertissement d’un cousin, {il} a passé la frontière pendant la nuit.',
  dunmer_ashlander: '{Nom} vient d’un clan de nomades qui vit dans les plaines de cendre de Morrowind. Deux années de suite, la cendre a recouvert les pâturages et décimé les troupeaux. La sage du clan a envoyé plusieurs jeunes gens chercher de nouvelles terres. {Nom} a marché vers l’ouest pendant un an, jusque dans l’Empire.',
  bosmer_vinedusk: '{Nom} a surveillé pendant des années la lisière de Val-Boisé, la forêt des Elfes des bois, avec d’autres éclaireurs. Tous aidaient en secret les familles qui fuyaient le Thalmor, la faction qui gouverne les Hauts-Elfes, et ils en tenaient la liste dans un registre. Lorsqu’un officier a exigé ce registre, {il} l’a brûlé, puis a fui à son tour vers l’Empire.',
  orsimer_stronghold: '{Nom} a grandi dans une forteresse orque des montagnes. Le chef du clan a voulu vendre la forge pour financer une guerre contre les voisins. {Nom} a caché tous les marteaux et a fait échouer la vente. Le chef a prononcé son bannissement, et {il} a gagné l’Empire avec ses outils.',
  orsimer_orsinium: '{Nom} a appris le métier de la forge à Orsinium, la principale ville des Orques. Son maître lui a remis une lettre de recommandation pour un armurier de la Cité impériale, la capitale de l’Empire. À son arrivée, cet armurier était mort depuis un an. {Nom} a dû chercher du travail ailleurs.',
  argonian_lukiul: '{Nom} a grandi dans un port de l’Empire et n’a jamais vu le Marais noir, le pays des Argoniens. Les marins venus de là-bas refusaient de lui parler des Hist, les arbres sacrés de leur peuple. À la mort de ses parents, {il} a vendu leurs biens et a entrepris le voyage, mais l’argent a manqué bien avant la frontière.',
  imga_imga_wild: '{Nom} a grandi parmi les Imgas qui vivent encore dans les arbres de Val-Boisé, la forêt des Elfes des bois. Un cousin établi en ville lui a envoyé une invitation à une fête. À la porte, les gardes ont cru voir un animal échappé et lui ont donné la chasse. {Il} a fui jusqu’à la frontière de l’Empire.',
  ayleid_ayleid_blood: '{Nom} a grandi dans un village ordinaire. À la mort de sa grand-mère, {il} a hérité d’une bague ancienne qui s’est mise à briller près d’une ruine ayléide. Cette découverte lui a révélé l’origine de sa famille. {Il} a quitté le village pour explorer d’autres ruines.',
  tsaesci_assimilated: '{Nom} a grandi en Cyrodiil, la province centrale de l’Empire, dans une famille qui gardait le silence sur ses ancêtres. Un vieux sabre venu du continent d’Akavir en était le seul souvenir. Lorsqu’un inconnu a posé des questions trop précises sur sa grand-mère, ses parents ont vendu la maison. La famille s’est séparée, et {il} a souvent changé de nom depuis ce jour.',
  minotaur_wild: '{Nom} gardait une ruine que les empereurs d’autrefois avaient confiée à sa famille. Des hommes munis d’un ordre impérial se sont présentés et ont emporté tout ce qu’elle contenait. L’ordre semblait authentique, mais ne précisait pas la destination des objets. {Nom} a suivi les chariots pour la découvrir et a perdu leur trace.',
}

const ARREST_STORY: Record<TesClassId, string> = {
  warrior: '{Nom} a rejoint une compagnie de soldats et y a servi plusieurs années. Un officier a ordonné d’incendier un hameau dont les habitants cachaient du grain. {Nom} a refusé d’obéir devant toute la compagnie, et l’officier a ordonné son arrestation.',
  barbarian: '{Nom} a vécu de la chasse pendant plusieurs années, loin des villes. À un poste de garde, un sergent a voulu lui confisquer son arme pour la donner à son fils. {Nom} a refusé, et plusieurs soldats ont été blessés dans la bagarre. Le rapport du sergent a décrit l’incident comme une attaque du poste.',
  knight: 'Une riche veuve lui a confié la garde de sa maison et l’armure de son mari. Un jeune noble a insulté cette femme devant ses invités. {Nom} l’a provoqué en duel. Le combat s’est déroulé dans les règles, et le jeune homme n’a reçu qu’une blessure à l’épaule. Son oncle était cependant juge et a fait intervenir la garde.',
  crusader: '{Nom} a trouvé refuge, pendant une épidémie, dans un temple d’Arkay, le dieu qui veille sur les morts, et a choisi d’y servir. Plusieurs malades du quartier ont ensuite disparu. {Il} a suivi leur trace jusqu’à un autel daedrique installé dans la cave d’un magistrat. Celui-ci a fait disparaître les preuves et a porté plainte pour effraction.',
  archer: '{Nom} a vécu de la chasse et a vendu son gibier aux auberges, sans savoir que la forêt appartenait à un comte. Les gardes-chasse ont organisé une battue pour surprendre le braconnier. Ce soir-là, une de ses flèches a blessé à la jambe un collecteur d’impôts qui traversait le bois. Les gardes ont procédé à son arrestation sur place.',
  scout: '{Nom} a guidé pendant des années les convois des marchands, en évitant les brigands et les péages. {Il} notait les horaires des patrouilles au moyen de nœuds sur une cordelette. Au cours d’une fouille, un officier en a compris le sens. Le rapport a retenu l’accusation d’espionnage.',
  monk: '{Nom} a passé plusieurs années dans un monastère de montagne, où {il} a appris à combattre à mains nues. Un jour de marché, {il} a désarmé deux gardes qui maltraitaient un vieil homme. Pour cacher leur humiliation, les gardes ont déclaré avoir subi l’attaque d’une bande de brigands. Des soldats ont alors investi le monastère.',
  assassin: '{Nom} manquait d’argent et a accepté de tuer un usurier, puis d’autres contrats ont suivi. Le dernier visait le frère d’un riche client. La veille du meurtre, ce client a pris peur et a tout avoué à la garde. Des soldats attendaient dans la chambre de la victime.',
  thief: '{Nom} a d’abord volé pour se nourrir, puis a fait du cambriolage son métier. Au cours d’une foire, un marchand a promis cent pièces d’or à quiconque ouvrirait son nouveau coffre. {Nom} a remporté le prix devant une foule nombreuse. Le capitaine de la garde a reconnu sur la serrure les mêmes marques que dans douze maisons cambriolées.',
  acrobat: '{Nom} a parcouru les foires pendant plusieurs étés avec une troupe d’acrobates. Un de ses camarades a parié que personne ne pouvait traverser les toits du poste de garde sans attirer l’attention. {Nom} a relevé le défi, mais une tuile a cédé avant la fin du parcours. Le capitaine n’a pas cru à un simple pari et a conclu à une tentative d’intrusion.',
  rogue: '{Nom} a vécu du jeu, puis de la vente de faux titres et de fausses reliques, en changeant régulièrement de ville. {Il} a fini par vendre le même cheval à deux officiers. Tous deux servaient dans la même garnison et ont découvert l’escroquerie le soir même.',
  agent: '{Nom} a accepté de porter des lettres d’une ville à l’autre pour un employeur qui refusait de donner son nom. {Il} a appris à changer d’identité et a compris que ces lettres servaient à compromettre des gens influents. À la dernière adresse, un capitaine de l’Empire l’attendait avec toute la correspondance précédente.',
  bard: 'Un vieux musicien lui a enseigné son répertoire et lui a légué son luth. {Nom} a composé d’autres chansons, dont l’une accusait un seigneur de l’Empire d’avoir profité de la paix signée avec les Hauts-Elfes. Cette chanson a connu un grand succès dans les auberges de la région. Le seigneur en a pris connaissance et a envoyé la garde.',
  pilgrim: '{Nom} a fait, après une grave maladie, le vœu de visiter les plus anciens sanctuaires de Tamriel. À un poste de garde, un soldat a constaté que le cachet de son sauf-conduit était faux. Un clerc malhonnête lui avait vendu ce document. La garnison recherchait alors un espion, et personne n’a cru à ses explications.',
  healer: '{Nom} a appris son métier auprès d’une vieille guérisseuse, puis a repris sa maison près d’un carrefour. Une nuit, des inconnus lui ont amené un homme gravement blessé, et {il} l’a soigné sans poser de questions. C’était un chef rebelle. L’Empire a capturé cet homme quelques mois plus tard et a retrouvé la trace de la maison.',
  mage: '{Nom} a étudié la magie jusqu’à son renvoi, à la suite d’un incendie. {Il} a poursuivi ses recherches dans une grange. L’une de ses expériences a changé l’eau du puits du village en un brouillard qui a duré trois jours. {Nom} a présenté ses excuses au bailli, qui avait déjà appelé les soldats.',
  sorcerer: '{Nom} a appris dans un vieux livre à rappeler les morts pour leur parler. Des familles lui ont demandé en secret de retrouver un testament ou de transmettre un dernier message. Un client a voulu interroger son ancien associé au sujet d’une somme d’argent disparue. La veuve du mort a reconnu sa voix et a prévenu la garde.',
  battlemage: '{Nom} a servi dans une troupe de soldats qui avait remarqué son don pour la magie du feu. Un été, des pillards ont attaqué un village, et {il} les a repoussés avec un mur de flammes. Le vent a ensuite porté l’incendie jusqu’à la grange d’un juge, dont toute la récolte a brûlé. Le juge a exigé son arrestation.',
  spellsword: '{Nom} a vécu du métier de mercenaire et a servi successivement dans trois compagnies. La dernière combattait des troupes de l’Empire. Une nuit, ses chefs ont accepté l’argent de l’ennemi et ont levé le camp sans prévenir la sentinelle. {Nom} montait la garde lorsque les soldats impériaux ont occupé la colline.',
  nightblade: '{Nom} possédait un don pour effacer les souvenirs, et des gens riches ont payé ses services. {Il} s’introduisait la nuit dans les maisons pour y dérober des lettres et des contrats, puis troublait la mémoire des témoins. La dernière fois, l’un des domestiques a échappé à sa magie. Sa description a permis à la garde de procéder à l’arrestation.',
  witchhunter: '{Nom} a enquêté sur des tombes ouvertes dans le cimetière d’un village. {Il} a compris qu’un nécromancien réveillait les morts et a suivi sa trace jusqu’à la cave du bailli, le représentant de l’empereur. {Il} a porté ses preuves au tribunal, sans savoir que le bailli y siégeait comme juge. Celui-ci a ordonné son arrestation en pleine audience.',
}

/** Quatre fins possibles, pour que deux personnages de la même table n'aient pas toujours la même. */
const CLOSING_STORIES = [
  '{Nom} n’a pas eu de procès. Des soldats ont assuré son transfert à Fort Brisegrès, une forteresse de l’Empire isolée dans les montagnes, où {il} attend depuis plusieurs semaines la venue d’un juge.',
  'La prison de la ville était pleine, et un convoi a assuré son transfert à Fort Brisegrès, une forteresse de l’Empire isolée dans les montagnes. {Nom} a envoyé trois lettres pour demander un procès et n’a reçu aucune réponse.',
  '{Nom} a refusé de signer des aveux rédigés à l’avance. Un magistrat a alors ordonné son transfert à Fort Brisegrès, une forteresse de l’Empire isolée dans les montagnes. Chaque semaine, un garde lui présente de nouveau le même document.',
  'Au terme d’un procès expéditif, un juge a prononcé une peine d’un an de détention à Fort Brisegrès, une forteresse de l’Empire isolée dans les montagnes. {Nom} n’en a purgé que quelques semaines.',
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
    savoirProgress: asCount(d.savoirProgress, SKILL_CAP - 4),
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
