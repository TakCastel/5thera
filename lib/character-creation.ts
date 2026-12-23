/**
 * Données et règles du créateur de personnage.
 * Aligné sur les pages /regles (création, compétences, combat, magie).
 */

export const RACE_CATEGORIES = [
  { id: 'tamriel', name: 'Peuples de Tamriel', description: 'Les dix peuples que l’on croise partout. Pour une première campagne, commencez par ici.' },
  { id: 'advanced', name: 'Peuples rares', description: 'Presque personne n’en a jamais vu un. Parlez-en au MJ avant de choisir.' },
  { id: 'akavir', name: 'Peuples d’Akavir', description: 'Akavir est un continent très loin à l’est, et peu de gens en reviennent. Parlez-en au MJ avant de choisir.' },
  { id: 'daedric', name: 'Daedra', description: 'Votre personnage vient d’Oblivion, le monde des démons. On ne lui fera pas confiance facilement. Parlez-en au MJ avant de choisir.' },
  { id: 'sentient', name: 'Créatures', description: 'Dans la rue, on le prendra pour un monstre. Parlez-en au MJ avant de choisir.' },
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
    description: 'Des gens de Cyrodiil, au centre du continent. Ils ont longtemps gouverné tous les autres et ils ont du mal à s’en remettre.',
    lore: 'Chez eux, on apprend à parler en public avant d’apprendre à se battre. À l’est on fait du commerce, à l’ouest on cultive la terre et on envoie ses enfants à la Légion. Presque toutes les familles ont perdu quelqu’un à la Grande Guerre, alors évitez de leur dire que l’Empire n’est plus ce qu’il était.',
    trait: { name: 'Voix de l’Empereur', rule: 'Une fois par séance, relancez un test de Discours raté.' },
  },
  {
    id: 'breton',
    name: 'Breton',
    fem: 'Bretonne',
    category: 'tamriel',
    description: 'Des humains de Hauteroche, avec un peu de sang elfe et un vrai don pour la magie.',
    lore: 'Leur province est découpée en petits royaumes qui se détestent. On y marie ses enfants pour arrêter une guerre, et il arrive que le mariage en lance une autre. Dans une même famille, vous trouverez un chevalier et une mage qui se disputent la maison du grand-père depuis dix ans.',
    trait: { name: 'Peau de dragon', rule: '+4 en Défense ou en Athlétisme quand l’attaque que vous évitez est un sort.' },
  },
  {
    id: 'nord',
    name: 'Nordique',
    category: 'tamriel',
    description: 'Ils viennent de Bordeciel, un pays de neige où une promesse vaut mieux qu’un contrat.',
    lore: 'Leur ancêtre Ysgramor a traversé la mer avec cinq cents guerriers pour venger une ville massacrée, et on chante encore l’histoire dans toutes les tavernes. Beaucoup prient toujours Talos, le dieu que la paix avec les Hauts-Elfes a interdit. Ils se méfient des mages, sauf le jour où il faut soigner quelqu’un.',
    trait: { name: 'Cri de guerre', rule: 'Une fois par séance, relancez un test raté de Sang-froid, ou de Discours si vous cherchiez à faire peur.' },
  },
  {
    id: 'redguard',
    name: 'Rougegarde',
    category: 'tamriel',
    description: 'Des guerriers de Lenclume, un pays de déserts et de ports. Là-bas, on tient une épée avant de savoir lire.',
    lore: 'Leur premier continent a coulé dans l’océan, et ils se sont taillé une place sur celui-ci à coups de sabre. À la fin de la Grande Guerre, l’Empire a donné le sud de leur pays aux Hauts-Elfes pour avoir la paix. Ils ont chassé les elfes tout seuls, et depuis, un uniforme impérial est très mal reçu chez eux.',
    trait: { name: 'Poussée d’adrénaline', rule: 'Une fois par séance, relancez un test raté de Combat au contact ou d’Athlétisme.' },
  },
  {
    id: 'dunmer',
    name: 'Elfe noir (Dunmer)',
    fem: 'Elfe noire (Dunmer)',
    category: 'tamriel',
    description: 'Des Elfes à la peau grise et aux yeux rouges, venus de Morrowind. Ils ont grandi près d’un volcan et le feu ne les impressionne pas.',
    lore: 'Ce volcan a ravagé leur île, puis les Argoniens ont envahi le sud du pays. Beaucoup vivent en exil depuis, et les autres obéissent aux Grandes Maisons, de vieilles familles qui se surveillent entre elles. Chez eux, on garde les cendres des ancêtres et on leur demande conseil avant de prendre une grande décision.',
    trait: { name: 'Enfant de la cendre', rule: '+4 à tout test fait pour éviter ou supporter le feu, la lave ou la fumée.' },
  },
  {
    id: 'khajiit',
    name: 'Khajiit',
    fem: 'Khajiite',
    category: 'tamriel',
    description: 'Des hommes-chats et des femmes-chats venus d’Elsweyr. Les deux lunes décident de leur forme à la naissance.',
    lore: 'Il existe seize formes, du chat de maison qui parle au fauve grand comme un cheval, et deux frères peuvent ne pas se ressembler du tout. Leurs caravanes voyagent partout, mais on les fait camper hors des villes et les gardes fouillent leurs sacs avant de dire bonjour. Beaucoup disent leur nom au lieu de dire « je ».',
    trait: { name: 'Yeux de chat', rule: '+4 en Perception dans l’obscurité ou la pénombre.' },
  },
  {
    id: 'altmer',
    name: 'Haut-Elfe (Altmer)',
    fem: 'Haute-Elfe (Altmer)',
    category: 'tamriel',
    description: 'De grands Elfes à la peau dorée, venus de l’Archipel de l’Automne. Les enfants y apprennent la magie en même temps que la lecture.',
    lore: 'Là-bas, un enfant récite les noms de ses ancêtres à table, et on attend beaucoup de lui. Un parti, le Thalmor, a pris le pouvoir et mené la Grande Guerre contre l’Empire. Des familles entières se sont enfuies, et leurs nouveaux voisins les prennent quand même pour des espions.',
    trait: { name: 'Haute naissance', rule: 'Une fois par séance, relancez un test raté dans une école de magie, sans payer le coût une seconde fois.' },
  },
  {
    id: 'bosmer',
    name: 'Elfe des bois (Bosmer)',
    category: 'tamriel',
    description: 'De petits Elfes bavards, qui ont grandi dans la forêt de Val-Boisé. Ils tirent à l’arc comme personne.',
    lore: 'Là-bas, certains arbres portent des villages entiers, et d’autres se déplacent. Les Bosmers ont juré de ne jamais abîmer les plantes de leur forêt et de manger ce qu’ils tuent, c’est le Pacte vert. Une fois loin de chez eux, ils finissent tous un jour devant une tranche de pain à se demander s’ils ont le droit.',
    trait: { name: 'Parole aux bêtes', rule: '+4 en Survie pour calmer, pister ou diriger un animal.' },
  },
  {
    id: 'orsimer',
    name: 'Orque (Orsimer)',
    category: 'tamriel',
    description: 'Des Elfes à la peau verte, même si tout le monde oublie que ce sont des Elfes. Ils forgent les meilleures armures du continent.',
    lore: 'Ils prient Malacath, le dieu des bannis. Leurs voisins ont rasé plusieurs fois Orsinium, leur grande cité, et ils l’ont toujours rebâtie. La Légion les engage volontiers et les place toujours au premier rang. Les vétérans orques ont bien remarqué qui marchait derrière.',
    trait: { name: 'Rage berserk', rule: 'Une fois par combat, +4 à un test de Combat au contact si votre Santé est tombée à la moitié ou moins.' },
  },
  {
    id: 'argonian',
    name: 'Argonien',
    fem: 'Argonienne',
    category: 'tamriel',
    description: 'Des hommes-lézards et des femmes-lézards du Marais noir. Ils respirent sous l’eau et presque aucun poison ne les rend malades.',
    lore: 'Ils écoutent les Hist, les grands arbres de leur marais, qui leur parlent par la sève. Pendant des siècles, les Dunmers sont venus les enlever pour en faire des esclaves. Quand un volcan a mis Morrowind à genoux, les Argoniens ont passé la frontière à leur tour, et ils ne venaient pas en amis.',
    trait: { name: 'Sang du Marais', rule: 'Vous respirez sous l’eau. +4 à tout test pour résister à un poison ou à une maladie.' },
  },

  // Peuples rares
  {
    id: 'maormer',
    name: 'Maormer',
    category: 'advanced',
    description: 'Des Elfes des mers venus de Pyandonea. Quand on aperçoit leurs voiles, on sonne la cloche du port.',
    lore: 'Leur archipel se cache dans la brume, loin au sud, et leur roi Orgnum passe pour immortel. Il envoie ses navires attaquer les Hauts-Elfes, avec des mages qui lèvent les tempêtes. Un Maormer à terre a sans doute déserté ou fait naufrage, et il lui faut une bonne histoire pour expliquer ses yeux tout blancs.',
    trait: { name: 'Brume de Pyandonea', rule: '+4 en Furtivité dans la brume, sous la pluie ou en mer.' },
  },
  {
    id: 'sload',
    name: 'Sload',
    category: 'advanced',
    description: 'De grosses limaces intelligentes venues des îles de Thras. Elles ont la réputation de réveiller les morts.',
    lore: 'Un Sload se traîne sur la terre ferme et prend un temps fou pour répondre à une question. On accuse son peuple d’avoir répandu une peste terrible, et une flotte entière est partie couler ses îles. Elles sont remontées depuis. Si un Sload vous tend un contrat, lisez-le jusqu’au bout.',
    trait: { name: 'Affaires des morts', rule: '+4 en Conjuration pour rappeler, interroger ou commander un mort.' },
  },
  {
    id: 'imga',
    name: 'Imga',
    category: 'advanced',
    description: 'De grands singes de Val-Boisé qui rêvent de ressembler aux Hauts-Elfes.',
    lore: 'Ils copient leurs costumes et leurs titres de noblesse, et certains se rasent et se poudrent le visage chaque matin. En ville, ils se promènent avec un mouchoir parfumé sous le nez, à cause de l’odeur des humains. Les Hauts-Elfes trouvent ça très flatteur et ne les invitent jamais.',
    trait: { name: 'Manières d’emprunt', rule: '+4 en Discours pour vous faire passer pour quelqu’un d’un rang supérieur au vôtre.' },
  },
  {
    id: 'falmer',
    name: 'Elfe des neiges (Falmer)',
    category: 'advanced',
    description: 'Tout le monde croit son peuple éteint depuis des milliers d’années.',
    lore: 'Les ancêtres des Nordiques ont massacré les Elfes des neiges, et presque tous les survivants ont fini esclaves sous la terre. Quelques-uns se sont cachés dans des sanctuaires perdus au milieu des glaces. Votre personnage vient de là, et il découvre un pays où l’on ne parle de son peuple que dans les livres.',
    trait: { name: 'Enfant du givre', rule: '+4 en Survie et en Perception dans la neige, la glace et le grand froid.' },
  },
  {
    id: 'ayleid',
    name: 'Ayléide',
    category: 'advanced',
    description: 'Ses ancêtres gouvernaient Cyrodiil avant les humains. Officiellement, il n’en reste aucun.',
    lore: 'Les Ayléides vivaient dans de superbes cités de pierre blanche, bâties par des esclaves humains. Un jour, les esclaves ont pris les armes et les maîtres ont tout perdu. Votre personnage sait lire ce qui est écrit sur les murs de leurs ruines, et il ferait mieux de ne pas s’en vanter devant un collectionneur.',
    trait: { name: 'Langue des ruines', rule: '+4 à tout test pour comprendre ou manier une relique, une porte ou un piège ayléide.' },
  },

  // Akavir
  {
    id: 'tsaesci',
    name: 'Tsaesci',
    category: 'akavir',
    description: 'Le peuple serpent d’Akavir. Il a envahi Tamriel autrefois, et une partie de ses soldats y est restée.',
    lore: 'Personne ne sait vraiment à quoi ils ressemblent. Un livre leur donne un corps de serpent, un autre jure que ce sont des humains ordinaires, et le plus ancien parle de vampires. Votre personnage connaît la réponse et laisse les gens discuter.',
    trait: { name: 'Souplesse du serpent', rule: 'Une fois par séance, relancez un test raté de Défense ou d’Athlétisme fait pour éviter une attaque.' },
  },
  {
    id: 'ka_po_tun',
    name: 'Ka Po’ Tun',
    category: 'akavir',
    description: 'Le peuple tigre d’Akavir. On raconte que son roi s’est changé en dragon.',
    lore: 'Ce roi s’appelle Tosh Raka, il a des rayures noires et orange, et il a promis d’envahir Tamriel un jour. Les savants d’ici n’en savent pas plus, ils ont tous lu le même livre. À chaque étape, on prendra votre personnage pour un Khajiit, et vous déciderez combien de temps il reste poli.',
    trait: { name: 'Discipline du tigre', rule: 'Une fois par séance, relancez un test raté de Sang-froid ou de Destruction.' },
  },
  {
    id: 'tang_mo',
    name: 'Tang Mo',
    category: 'akavir',
    description: 'Le peuple singe des îles d’Akavir. On les dit très courageux et un peu fous.',
    lore: 'Ils vivent sur des centaines d’îles, et tous ceux qui ont voulu en faire des esclaves ont fini par abandonner. Aucun navire marchand ne va jusque chez eux. Votre personnage a fait un voyage incroyable pour arriver ici, et ses compagnons en entendront parler tous les soirs au coin du feu.',
    trait: { name: 'Quatre mains', rule: '+4 en Athlétisme pour grimper, sauter ou garder l’équilibre.' },
  },
  {
    id: 'akaviri',
    name: 'Akaviri de Cyrodiil',
    fem: 'Akavirie de Cyrodiil',
    category: 'akavir',
    description: 'Une vieille famille de Cyrodiil, qui descend de guerriers venus d’Akavir.',
    lore: 'Ses ancêtres ont perdu la guerre contre l’empereur Reman, et il les a pris à son service. De cette garde sont nées les Lames, les protecteurs des empereurs, que le Thalmor a traqués partout. Dans la famille de votre personnage, on a décroché le sabre du mur et demandé aux enfants de ne plus en parler.',
    trait: { name: 'Garde du dragon', rule: 'Une fois par séance, prenez pour vous l’attaque qui vise un allié proche, avec +4 à votre test de Défense.' },
  },

  // Daedra
  {
    id: 'dremora',
    name: 'Drémora',
    category: 'daedric',
    description: 'Un guerrier cornu venu d’Oblivion, qui n’arrive plus à rentrer chez lui.',
    lore: 'Dans son clan, la mort n’est qu’une mauvaise journée : le corps repousse, et on a honte d’avoir perdu. Un pacte le retient ici, ou bien les siens l’ont banni, à vous de choisir. Il découvre la faim et le sommeil, il trouve les mortels épuisants, et il commence quand même à en aimer quelques-uns.',
    trait: { name: 'Autorité du Kyn', rule: '+4 en Discours ou en Conjuration face à un Daedra.' },
  },

  // Créatures
  {
    id: 'falmer_corrupted',
    name: 'Falmer des profondeurs',
    category: 'sentient',
    description: 'Un descendant aveugle des Elfes des neiges, remonté des ruines où son peuple vit dans le noir.',
    lore: 'Ses ancêtres s’étaient réfugiés chez les Dwemers, les bâtisseurs de machines, qui les ont rendus aveugles et mis au travail. Les maîtres ont disparu, et leurs anciens esclaves attaquent tous ceux qui entrent dans leurs galeries. Votre personnage a préféré monter. Il se guide à l’oreille et se fait comprendre, quand on lui en laisse le temps.',
    trait: { name: 'Oreille des profondeurs', rule: '+4 en Perception à l’oreille et au toucher. Vous êtes aveugle : ce qui se lit ou se regarde vous échappe.' },
  },
  {
    id: 'minotaur',
    name: 'Minotaure',
    category: 'sentient',
    description: 'Un colosse à tête de taureau, dont le peuple garde encore les ruines du premier Empire.',
    lore: 'On raconte que les Minotaures descendent de sainte Alessia, la première impératrice, et d’un demi-dieu taureau qui l’aimait. L’Empire l’a oublié et paie maintenant des primes pour leurs cornes. Votre personnage a l’habitude de voir les gens s’enfuir, alors il reste assis et il parle le premier, tout doucement.',
    trait: { name: 'Charge', rule: 'Une fois par combat, +4 en Combat au contact si vous vous élancez de loin avant de frapper.' },
  },
  {
    id: 'centaur',
    name: 'Centaure',
    fem: 'Centauresse',
    category: 'sentient',
    description: 'Moitié humain, moitié cheval. En ville, beaucoup de gens croyaient que ça n’existait que dans les contes.',
    lore: 'Son peuple vit au fond des forêts de l’ouest et n’a aucune patience avec les bûcherons. Votre personnage a quitté sa harde pour une bonne raison, à vous de la trouver. Depuis, il a découvert les escaliers, qui lui font peur, et les aubergistes, qui hésitent entre la chambre et l’écurie.',
    trait: { name: 'Grand galop', rule: '+4 en Athlétisme pour courir, poursuivre ou fuir.' },
  },
  {
    id: 'goblin',
    name: 'Gobelin',
    fem: 'Gobeline',
    category: 'sentient',
    description: 'Un petit bricoleur des grottes que tout le monde prend pour un imbécile.',
    lore: 'Chaque tribu a son totem, et quand les voisins le volent, c’est la guerre. Les humains traitent les Gobelins comme des rats, alors ils écoutent aux portes pour savoir quand il faut filer. Le vôtre connaît le prix de tout ce qui se vend au marché et cache son argent à plusieurs endroits.',
    trait: { name: 'Fouineur', rule: '+4 en Crochetage pour poser, désamorcer ou réutiliser un piège.' },
  },
  {
    id: 'ogre',
    name: 'Ogre',
    fem: 'Ogresse',
    category: 'sentient',
    description: 'Une montagne de muscles, plutôt gentille quand elle a bien mangé.',
    lore: 'Un Ogre adulte peut soulever un cheval. Les marchands l’engagent pour pousser leurs chariots, le paient en nourriture et comprennent leur erreur au bout d’une semaine. Les gens parlent au vôtre lentement et très fort. Il les laisse faire, et il entend beaucoup de choses qu’on ne dirait pas devant un autre.',
    trait: { name: 'Force de carrier', rule: '+4 en Athlétisme pour soulever, pousser, retenir ou briser.' },
  },
  {
    id: 'riekling',
    name: 'Riekling',
    category: 'sentient',
    description: 'Un petit chasseur à la peau bleue, venu de Solstheim. Sur cette île de neige, son peuple monte des sangliers.',
    lore: 'Les Rieklings ramassent tout ce que les humains perdent et lui inventent un usage. Une fourchette, par exemple, fait un très beau peigne. Ils sont bien plus courageux à dix que tout seuls. Le vôtre a perdu sa tribu, et d’ici deux jours il aura décidé que le groupe est la nouvelle.',
    trait: { name: 'Esprit de meute', rule: 'Une fois par scène, l’aide d’un allié vous donne +4 au lieu de +2.' },
  },
  {
    id: 'harpy',
    name: 'Harpie',
    category: 'sentient',
    description: 'Une créature ailée qui vit d’habitude dans les falaises, avec ses sœurs.',
    lore: 'Quand il manque une brebis, les bergers accusent les harpies, même s’ils ont vendu la bête la veille. Les savants qui ont voulu voir un nid de près sont presque tous tombés. Votre personnage vit maintenant avec les gens du sol, mais il dort mal sous un toit et finit souvent la nuit sur le rebord de la fenêtre.',
    trait: { name: 'Ailes', rule: '+4 en Athlétisme pour planer, amortir une chute ou gagner un perchoir. Elles ne portent que vous, sans charge.' },
  },
  {
    id: 'lamia',
    name: 'Lamie',
    category: 'sentient',
    description: 'Un buste humain sur un long corps de serpent. Les lamies vivent près de l’eau, dans les vieilles ruines.',
    lore: 'La plupart chassent les visiteurs à coups de sorts, et les pêcheurs apprennent vite à passer ailleurs. Quelques-unes aiment bien marchander, et elles reconnaissent un visage des années plus tard. Votre personnage a appris les mots des humains. Il lui reste à comprendre leurs habitudes, à commencer par les chaises.',
    trait: { name: 'Étreinte', rule: '+4 en Combat au contact pour saisir, retenir ou immobiliser quelqu’un.' },
  },
  {
    id: 'dreugh',
    name: 'Dreugh',
    category: 'sentient',
    description: 'Un habitant du fond des mers, avec une carapace et des tentacules. Il déteste les longues marches.',
    lore: 'Un vieux livre raconte que les Dreughs ont régné sur le monde, bien avant les autres peuples. Quand on leur en parle, ils changent de sujet. Votre personnage respire à l’air libre, mais il cherche une rivière dès que l’étape est longue. Et parfois, sur la route, il croise un soldat qui porte une cuirasse taillée dans un dreugh.',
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
    { id: 'colovian', name: 'Colovien', fem: 'Colovienne', description: 'La Colovie, c’est l’ouest de Cyrodiil, autour de Kvatch, Skingrad et Anvil. On y est fermier l’été et soldat l’hiver. Les gens parlent peu et se souviennent de ce que vous avez promis.' },
    { id: 'nibenese', name: 'Nibénien', fem: 'Nibénienne', description: 'Votre famille vit à l’est, le long du fleuve Niben. On y aime la soie, les tatouages et les vieux cultes. À table, on parle affaires, même aux enterrements.' },
  ],
  breton: [
    { id: 'breton', name: 'De Hauteroche', description: 'Vous venez d’un des petits royaumes de la province, Daguefilante, Haltevoie ou Camlorn par exemple. On vous a appris à saluer un duc. Vous savez aussi combien coûte un titre de chevalier.' },
    { id: 'reachman', name: 'Crevassais', fem: 'Crevassaise', description: 'Les clans de la Crevasse vivent dans les montagnes, entre Bordeciel et Hauteroche. Ils prient de vieux esprits et Hircine, le prince de la chasse. Pour l’Empire et les Nordiques, ce sont tous des rebelles.' },
  ],
  redguard: [
    { id: 'crown', name: 'Couronne', description: 'Les Couronnes descendent des nobles de Yokuda, le continent englouti. Dans ces familles, on garde les vieux dieux et on déteste l’Empire. Les affaires graves se règlent encore en duel.' },
    { id: 'forebear', name: 'Aïeul', fem: 'Aïeule', description: 'Les Aïeux descendent des premiers guerriers débarqués en Lenclume. Ils tiennent des ports comme Sentinelle et font volontiers du commerce avec l’Empire. Les Couronnes les traitent de vendus.' },
  ],
  dunmer: [
    { id: 'house', name: 'Des Grandes Maisons', description: 'Votre famille sert Redoran, Telvanni, Indoril, Dres ou Sadras. La Maison vous a donné un nom et un métier, et ses ennemis sont venus avec. Elle a peut-être eu des esclaves autrefois, et les Argoniens ne l’ont pas oublié.' },
    { id: 'ashlander', name: 'Cendrais', fem: 'Cendraise', description: 'Les Cendrais sont des nomades. Ils prient Azura, Boethia et Mephala depuis toujours, même quand les prêtres des villes voulaient les faire taire. Vous savez monter une tente dans une tempête de cendres.' },
  ],
  khajiit: [
    { id: 'cathay', name: 'Cathay', description: 'Vous avez la taille d’un humain, en plus costaud. C’est l’une des formes que l’on croise le plus souvent dans les caravanes. À votre naissance, Masser était croissante et Secunda pleine.' },
    { id: 'cathay-raht', name: 'Cathay-raht', description: 'Vous êtes un Cathay en plus grand et en plus fort. Les Impériaux vous appellent « homme-jaguar », et on vous propose souvent de vous battre pour de l’argent. À votre naissance, Masser et Secunda étaient croissantes.' },
    { id: 'suthay', name: 'Suthay', description: 'Vous avez un corps mince et rapide, et vous marchez sur la pointe des pattes. On ne vous entend pas arriver. À votre naissance, Masser et Secunda étaient nouvelles.' },
    { id: 'suthay-raht', name: 'Suthay-raht', description: 'Vous êtes un Suthay un peu plus grand, et vous sautez sur un toit comme d’autres montent un escalier. On voit beaucoup de vos semblables en Morrowind. À votre naissance, Masser était nouvelle et Secunda décroissante.' },
    { id: 'ohmes', name: 'Ohmes', description: 'On vous prend tout le temps pour un Elfe des bois. Beaucoup d’Ohmes se font tatouer le visage pour qu’on arrête de leur poser la question. À votre naissance, Masser était nouvelle et Secunda pleine.' },
    { id: 'ohmes-raht', name: 'Ohmes-raht', description: 'Vous ressemblez beaucoup à un humain, avec un pelage ras et une queue. Les étrangers vous parlent facilement, et les Khajiits en profitent pour vous envoyer négocier. À votre naissance, Masser était nouvelle et Secunda croissante.' },
    { id: 'tojay', name: 'Tojay', description: 'Votre famille vit dans les marais et les jungles du sud, où les savants vont rarement. Les livres vous décrivent très mal. À votre naissance, Masser était croissante et Secunda nouvelle.' },
    { id: 'tojay-raht', name: 'Tojay-raht', description: 'Vous êtes un Tojay en plus grand, et vous venez des mêmes marais. Les savants n’en savent pas plus, et ça vous amuse. À votre naissance, Masser était croissante et Secunda décroissante.' },
    { id: 'dagi', name: 'Dagi', description: 'Vous avez un petit corps léger, et vous avez grandi tout en haut des arbres de la forêt de Tenmar. La magie vous vient facilement. À votre naissance, Masser était décroissante et Secunda nouvelle.' },
    { id: 'dagi-raht', name: 'Dagi-raht', description: 'Vous dépassez à peine un Dagi. Vous avez grandi dans les mêmes arbres, avec le même don pour la magie. À votre naissance, Masser et Secunda étaient décroissantes.' },
    { id: 'alfiq', name: 'Alfiq', description: 'Vous ressemblez à un chat de maison. Vous comprenez tout ce qu’on dit, vous lancez des sorts, et des inconnus vous grattent la tête sans demander. À votre naissance, Masser était décroissante et Secunda pleine.' },
    { id: 'alfiq-raht', name: 'Alfiq-raht', description: 'Vous êtes un Alfiq un peu plus grand que les autres. Personne ne voit la différence, et ça vous agace. À votre naissance, Masser était décroissante et Secunda croissante.' },
    { id: 'pahmar', name: 'Pahmar', description: 'Vous avez l’allure d’un tigre et les épaules qui vont avec. On vous engage souvent comme garde du corps. À votre naissance, Masser était pleine et Secunda nouvelle.' },
    { id: 'pahmar-raht', name: 'Pahmar-raht', description: 'Vous êtes un Pahmar encore plus massif, et vous pouvez tenir une porte sans aide. Il suffit souvent de vous asseoir devant. À votre naissance, Masser était pleine et Secunda décroissante.' },
    { id: 'senche', name: 'Senche', description: 'Vous marchez à quatre pattes et vous avez la taille d’un grand fauve. Vous portez parfois un ami sur votre dos, ou un inconnu s’il paie. À votre naissance, Masser et Secunda étaient pleines.' },
    { id: 'senche-raht', name: 'Senche-raht', description: 'Vous marchez à quatre pattes et vous avez la taille d’un cheval, en beaucoup plus lourd. Voyez avec le MJ comment vous passerez les portes. À votre naissance, Masser était pleine et Secunda croissante.' },
  ],
  orsimer: [
    { id: 'stronghold', name: 'D’une forteresse', description: 'Votre clan vit derrière une palissade et suit le code de Malacath. Le chef commande, et il n’a pas intérêt à fâcher la forgeronne. On y entre par la naissance, ou après avoir rendu un très grand service.' },
    { id: 'orsinium', name: 'D’Orsinium', description: 'Vous venez de la grande cité des Orques, détruite et rebâtie plusieurs fois. On y parle de commerce et de lois autant que de métal. Il y a toujours une forge qui cogne dans la rue d’à côté.' },
  ],
  argonian: [
    { id: 'saxhleel', name: 'Saxhleel', description: 'C’est la forme que l’on croise le plus souvent hors du Marais noir. Vous avez grandi près d’un Hist, un arbre qui vous parlait. Depuis votre départ, vous trouvez le monde trop silencieux.' },
    { id: 'lukiul', name: 'Lukiul', description: 'Le mot veut dire « assimilé ». Vous avez grandi loin des Hist, en ville ou dans une ferme. Les Argoniens du Marais le voient tout de suite, rien qu’à votre façon de marcher.' },
    { id: 'naga', name: 'Naga', description: 'Vous dépassez deux mètres et vous avez une énorme gueule pleine de crocs. Les Nagas ont une réputation de brigands. Dans la rue, on vous laisse beaucoup de place.' },
    { id: 'agaceph', name: 'Agaceph', description: 'Vous avez le museau fin, des couleurs vives et une queue comme un fouet. Votre tribu vit au cœur du Marais et ne reçoit presque jamais de visite.' },
    { id: 'paatru', name: 'Paatru', description: 'Vous avez un corps large et trapu, et on vous compare souvent à un crapaud. Vous êtes quelqu’un de paisible, tant qu’on laisse votre étang tranquille.' },
    { id: 'sarpa', name: 'Sarpa', description: 'Vous avez des ailes, comme dans les vieux récits. Elles ralentissent une chute, mais elles ne vous font pas voler. Tout le monde vous demandera d’essayer.' },
    { id: 'xal_krona', name: 'Xal-Krona', description: 'Vous êtes un colosse, et la plupart des gens croyaient que votre tribu était une légende. Décidez de votre taille exacte avec le MJ avant la première auberge.' },
    { id: 'hapsleet', name: 'Hapsleet', description: 'Personne ne connaît votre tribu, perdue au fond des marais. Les livres n’en disent rien d’utile. Inventez ses coutumes avec le MJ.' },
  ],
  altmer: [],
  bosmer: [
    { id: 'bosmer', name: 'De Val-Boisé', description: 'Vous respectez le Pacte vert : vous mangez de la viande et vous ne coupez jamais une branche. Vous avez grandi dans une maison vivante. Le soir, vous racontez encore les histoires du conteur de votre village.' },
    { id: 'vinedusk', name: 'Éclaireur Vinedusk', fem: 'Éclaireuse Vinedusk', description: 'Les éclaireurs Vinedusk surveillent les bords de la forêt. Leurs patrouilles les emmènent souvent dehors, là où il n’y a que du pain à manger. Chacun s’arrange avec le Pacte vert comme il peut.' },
  ],
  nord: [
    { id: 'nord', name: 'De Bordeciel', description: 'Vous venez de Blancherive, de Vendeaume, de Faillaise ou d’une autre châtellerie. On y juge les gens sur ce qu’ils font. Une bêtise de jeunesse vous suit pendant vingt ans.' },
    { id: 'skaal', name: 'Skaal', description: 'Les Skaals vivent dans un petit village, au nord de l’île de Solstheim. Ils prient un seul Créateur et ne coupent jamais un arbre de trop. Leur chamane écoute le vent avant de décider.' },
  ],
  maormer: [
    { id: 'maormer', name: 'De Pyandonea', description: 'Vous avez la peau pâle ou bleutée et les yeux blancs. Vous avez grandi sur le pont d’un navire, et vous dormez mal quand le sol ne bouge pas.' },
    { id: 'leviathan', name: 'Léviathan', description: 'Vous avez des écailles et vous dépassez les Nordiques d’une bonne tête. Les capitaines vous placent à l’avant du navire. En général, ceux d’en face se rendent.' },
  ],
  sload: [
    { id: 'sload', name: 'De Thras', description: 'Vous avez atteint votre taille adulte, et elle est considérable. Vous parlez si lentement que les gens finissent vos phrases à votre place. Ils se trompent souvent.' },
    { id: 'sea_sload', name: 'Sload des mers', description: 'Vous venez des grands fonds et la terre ferme vous épuise. Il faut mouiller votre peau tous les jours. Pensez-y avant de traverser un désert.' },
  ],
  imga: [
    { id: 'imga', name: 'De bonne société', description: 'Vous portez la perruque, la poudre et un titre de baron que personne n’a pu vérifier. Vous connaissez les bonnes manières d’Alinor mieux que la plupart des Hauts-Elfes.' },
    { id: 'imga_wild', name: 'Des bois', description: 'Votre famille n’a jamais compris à quoi servait une perruque. Vous vivez dans les arbres. Vos cousins de la ville vous font beaucoup rire, et vous les aimez bien quand même.' },
  ],
  ayleid: [
    { id: 'ayleid', name: 'De sang pur', description: 'Votre famille se cache depuis des siècles. À la maison, on parle la vieille langue des Ayléides. Dehors, un seul mot de trop peut vous coûter cher.' },
    { id: 'ayleid_blood', name: 'De sang mêlé', description: 'Vos parents étaient des gens ordinaires. Puis un jour, une très vieille porte s’est ouverte toute seule devant vous, et vous avez commencé à poser des questions.' },
  ],
  tsaesci: [
    { id: 'serpent', name: 'Serpent', description: 'Vous avez des écailles et des pupilles fendues. Vous mentez aussi sur votre âge, et de beaucoup. En public, vous gardez votre capuche, même en plein été.' },
    { id: 'assimilated', name: 'Sang dilué', description: 'Vos ancêtres ont servi l’empereur Reman. Il vous reste une souplesse étonnante et un sabre. Votre grand-mère, elle, n’a jamais voulu répondre à vos questions.' },
  ],
  minotaur: [
    { id: 'civilized', name: 'Des villes', description: 'Vous avez travaillé chez les humains comme garde ou comme porteur. Vous savez signer votre nom. Vous passez les portes de biais sans même y penser.' },
    { id: 'wild', name: 'Des ruines', description: 'Votre famille garde la même ruine depuis des siècles, sur ordre d’un Empire disparu. Personne n’est jamais venu vous dire que vous pouviez arrêter.' },
  ],
  falmer_corrupted: [
    { id: 'feral', name: 'Des galeries', description: 'Vous avez grandi sous la terre, entre les chamanes et les chaurus, de gros insectes d’élevage. Vous parlez avec les mains et en claquant la langue. Le reste, vous l’avez appris en écoutant.' },
    { id: 'awakened', name: 'Éveillé', fem: 'Éveillée', description: 'Vous avez des souvenirs qui ne sont pas à vous. Une chapelle toute blanche revient souvent, avec une chanson. Vous êtes en chemin pour savoir d’où ils viennent.' },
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
  { id: 'melee-combat', name: 'Combat au contact', category: 'combat', description: 'Se battre à l’épée, à la hache ou à mains nues.' },
  { id: 'ranged-combat', name: 'Archerie', category: 'combat', description: 'Tirer à l’arc ou à l’arbalète, lancer un couteau.' },
  { id: 'defense', name: 'Défense', category: 'combat', description: 'Parer un coup, lever son bouclier, se battre en armure lourde.' },
  { id: 'athletics', name: 'Athlétisme', category: 'combat', description: 'Courir, grimper, nager, esquiver, tenir bon.' },
  { id: 'survival', name: 'Survie', category: 'combat', description: 'Suivre une piste, chasser, trouver son chemin, camper, panser une plaie.' },
  { id: 'stealth', name: 'Furtivité', category: 'ruse', description: 'Se cacher, suivre quelqu’un, frapper par surprise.' },
  { id: 'lockpicking', name: 'Crochetage', category: 'ruse', description: 'Ouvrir une serrure, désamorcer ou poser un piège.' },
  { id: 'pickpocket', name: 'Vol à la tire', category: 'ruse', description: 'Vider une poche, échanger deux objets, cacher une lame dans sa manche.' },
  { id: 'speech', name: 'Discours', category: 'ruse', description: 'Convaincre, négocier, intimider, mentir.' },
  { id: 'perception', name: 'Perception', category: 'ruse', description: 'Remarquer un piège, une embuscade ou un mensonge.' },
  { id: 'destruction', name: 'Destruction', category: 'magie', description: 'Lancer du feu, du givre ou de la foudre.' },
  { id: 'restoration', name: 'Guérison', category: 'magie', description: 'Refermer une plaie, chasser un poison, repousser les morts-vivants.' },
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
  { id: 'warrior', name: 'Guerrier', fem: 'Guerrière', description: 'On vous a appris à vous battre dans une troupe, avec un uniforme et un sergent qui criait. La solde arrivait toujours en retard.', core: ['melee-combat', 'defense', 'athletics'], side: ['survival', 'ranged-combat', 'perception'] },
  { id: 'barbarian', name: 'Barbare', description: 'Personne ne vous a donné de leçon. Vous avez appris dehors, contre des bêtes et des gens qui avaient faim.', core: ['survival', 'melee-combat', 'athletics'], side: ['ranged-combat', 'defense', 'perception'] },
  { id: 'knight', name: 'Chevalier', fem: 'Chevalière', description: 'Vous portez l’armure et vous connaissez les bonnes manières. Vous refusez de gagner en trichant, et ça vous a déjà coûté cher.', core: ['defense', 'melee-combat', 'speech'], side: ['athletics', 'restoration', 'perception'] },
  { id: 'crusader', name: 'Croisé', fem: 'Croisée', description: 'Vous vous battez pour une cause et vous y croyez vraiment. Quand un ami tombe, vous posez l’épée et vous le soignez.', core: ['restoration', 'melee-combat', 'defense'], side: ['destruction', 'athletics', 'speech'] },
  { id: 'archer', name: 'Archer', fem: 'Archère', description: 'Vous préférez régler les problèmes de loin. Quand le problème se rapproche, vous courez trouver une meilleure place.', core: ['ranged-combat', 'athletics', 'perception'], side: ['survival', 'stealth', 'melee-combat'] },
  { id: 'scout', name: 'Éclaireur', fem: 'Éclaireuse', description: 'Vous partez devant, sans bruit. Une heure après, vous revenez dire aux autres combien il y a d’ennemis et par où passer.', core: ['survival', 'perception', 'stealth'], side: ['ranged-combat', 'athletics', 'melee-combat'] },
  { id: 'monk', name: 'Moine', fem: 'Moniale', description: 'On vous a appris à respirer et à marcher sans bruit. On vous a aussi appris à vous défendre à mains nues.', core: ['melee-combat', 'stealth', 'athletics'], side: ['defense', 'restoration', 'perception'] },
  { id: 'assassin', name: 'Assassin', fem: 'Assassine', description: 'Vous vous approchez de quelqu’un sans qu’il le sache. Vous ne frappez qu’une fois.', core: ['stealth', 'ranged-combat', 'melee-combat'], side: ['lockpicking', 'athletics', 'perception'] },
  { id: 'thief', name: 'Voleur', fem: 'Voleuse', description: 'Vous entrez chez les gens la nuit et vous trouvez tout de suite ce qui vaut cher. Quand ils se réveillent, vous dormez déjà.', core: ['lockpicking', 'stealth', 'pickpocket'], side: ['perception', 'athletics', 'speech'] },
  { id: 'acrobat', name: 'Acrobate', description: 'Vous passez par les toits, les gardes lèvent rarement les yeux. Vos mains sont aussi rapides que vos jambes.', core: ['athletics', 'stealth', 'pickpocket'], side: ['ranged-combat', 'perception', 'lockpicking'] },
  { id: 'rogue', name: 'Roublard', fem: 'Roublarde', description: 'Vous essayez d’abord de parler. Ensuite vous trichez. Quand on s’en aperçoit, vous cognez.', core: ['speech', 'melee-combat', 'pickpocket'], side: ['defense', 'athletics', 'stealth'] },
  { id: 'agent', name: 'Espion', fem: 'Espionne', description: 'Vous travaillez sous un faux nom. Si l’affaire tourne mal, les gens qui vous paient diront qu’ils ne vous connaissent pas.', core: ['speech', 'stealth', 'illusion'], side: ['lockpicking', 'melee-combat', 'pickpocket'] },
  { id: 'bard', name: 'Barde', description: 'Vous connaissez cent histoires et vous sentez laquelle la salle a envie d’entendre. Après la troisième chanson, les gens vous racontent leur vie.', core: ['speech', 'illusion', 'perception'], side: ['restoration', 'melee-combat', 'survival'] },
  { id: 'pilgrim', name: 'Pèlerin', fem: 'Pèlerine', description: 'Vous marchez depuis longtemps. En route, vous avez appris à faire du feu sous la pluie et à parler à n’importe qui.', core: ['survival', 'speech', 'restoration'], side: ['perception', 'ranged-combat', 'athletics'] },
  { id: 'healer', name: 'Guérisseur', fem: 'Guérisseuse', description: 'Vous soignez les gens sans leur demander leur nom. Ça vous a déjà attiré des ennuis, et vous recommencerez.', core: ['restoration', 'speech', 'alteration'], side: ['perception', 'survival', 'illusion'] },
  { id: 'mage', name: 'Mage', description: 'Vous avez appris la magie dans les livres. Puis vous avez essayé tout ce qu’ils déconseillaient.', core: ['destruction', 'restoration', 'alteration'], side: ['conjuration', 'illusion', 'perception'] },
  { id: 'sorcerer', name: 'Sorcier', fem: 'Sorcière', description: 'Vous appelez des créatures venues d’ailleurs et vous leur demandez des services. Avec le temps, vous avez appris à bien choisir vos mots.', core: ['conjuration', 'illusion', 'destruction'], side: ['alteration', 'perception', 'defense'] },
  { id: 'battlemage', name: 'Mage de guerre', description: 'Vous portez une cuirasse et vous lancez vos sorts au milieu des soldats. Ils sont contents de vous avoir et ils restent un peu à l’écart.', core: ['destruction', 'conjuration', 'defense'], side: ['melee-combat', 'alteration', 'athletics'] },
  { id: 'spellsword', name: 'Lame-sorcière', description: 'Vous avez une épée dans une main et un sort dans l’autre. Vous louez les deux, rarement longtemps au même patron.', core: ['melee-combat', 'destruction', 'alteration'], side: ['defense', 'restoration', 'athletics'] },
  { id: 'nightblade', name: 'Lame noire', description: 'Personne ne vous voit entrer ni sortir. Et si quelqu’un vous croise quand même, il ne se rappelle plus très bien votre visage.', core: ['illusion', 'stealth', 'melee-combat'], side: ['alteration', 'destruction', 'lockpicking'] },
  { id: 'witchhunter', name: 'Chasseur de sorcières', fem: 'Chasseuse de sorcières', description: 'Vous traquez les nécromanciens, les mages qui réveillent les morts. Vous avez lu leurs livres pour les comprendre, et vous gardez un bon arc à portée de main.', core: ['ranged-combat', 'conjuration', 'restoration'], side: ['perception', 'survival', 'alteration'] },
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
  warrior: { weapon: 'Épée de la Légion, au numéro limé', weaponType: 'one-hand', item: 'Pierre à aiguiser', keepsake: 'Le gobelet d’un camarade de chambrée' },
  barbarian: { weapon: 'Hache de bûcheron à long manche', weaponType: 'two-hands', item: 'Peau d’ours roulée', keepsake: 'Une dent du loup qui a failli vous tuer' },
  knight: { weapon: 'Épée de famille au pommeau gravé', weaponType: 'one-hand', item: 'Bâton de cire et sceau personnel', keepsake: 'Le gant de quelqu’un que vous n’avez jamais revu' },
  crusader: { weapon: 'Masse bénie au temple d’Arkay', weaponType: 'one-hand', item: 'Bandages et fil à recoudre', keepsake: 'La liste des morts pour qui vous priez' },
  archer: { weapon: 'Arc court en if', weaponType: 'bow', item: 'Douze flèches et une corde de rechange', keepsake: 'La pointe de votre première flèche' },
  scout: { weapon: 'Arc de chasse', weaponType: 'bow', item: 'Carte des sentiers dessinée à la main', keepsake: 'Le sifflet de votre ancien chef de patrouille' },
  monk: { weapon: 'Bâton de marche ferré', weaponType: 'two-hands', item: 'Sandales de corde', keepsake: 'Un caillou ramassé dans le jardin du monastère' },
  assassin: { weapon: 'Dague noircie à la suie', weaponType: 'light', item: 'Fiole de poison vide', keepsake: 'Le seul contrat que vous avez refusé' },
  thief: { weapon: 'Couteau à lame courte', weaponType: 'light', item: 'Trousse de crochets', keepsake: 'La première clé que vous avez volée' },
  acrobat: { weapon: 'Couteau de jongleur', weaponType: 'light', item: 'Corde fine de quinze mètres', keepsake: 'Un ruban du costume de votre ancienne troupe' },
  rogue: { weapon: 'Rapière pas encore payée', weaponType: 'one-hand', item: 'Paire de dés pipés', keepsake: 'La lettre d’un ami à qui vous devez de l’argent' },
  agent: { weapon: 'Stylet caché dans une botte', weaponType: 'light', item: 'Trois sauf-conduits à des noms différents', keepsake: 'Une moitié de pièce, quelqu’un d’autre garde la seconde' },
  bard: { weapon: 'Épée de théâtre réaffûtée', weaponType: 'one-hand', item: 'Luth auquel il manque une corde', keepsake: 'Le brouillon d’une chanson interdite' },
  pilgrim: { weapon: 'Bourdon de pèlerin', weaponType: 'two-hands', item: 'Briquet et amadou dans une boîte en fer', keepsake: 'Un sachet de terre de chez vous' },
  healer: { weapon: 'Couteau à herbes', weaponType: 'light', item: 'Sacoche de plantes séchées', keepsake: 'Le dessin d’un enfant que vous avez soigné' },
  mage: { weapon: 'Bâton de frêne', weaponType: 'two-hands', item: 'Carnet de sorts taché d’encre', keepsake: 'La lettre de renvoi de votre école' },
  sorcerer: { weapon: 'Dague rituelle ébréchée', weaponType: 'light', item: 'Craie, sel et trois bougies', keepsake: 'La bague du premier mort que vous avez rappelé' },
  battlemage: { weapon: 'Masse de guerre', weaponType: 'one-hand', item: 'Gemme spirituelle vide', keepsake: 'L’insigne de votre compagnie, à moitié fondu' },
  spellsword: { weapon: 'Sabre au fil gravé de runes', weaponType: 'one-hand', item: 'Votre dernier contrat de mercenaire', keepsake: 'Le foulard de votre ancien régiment' },
  nightblade: { weapon: 'Lame courte au métal mat', weaponType: 'light', item: 'Gants de velours noir', keepsake: 'Le portrait de quelqu’un qui ne se souvient plus de vous' },
  witchhunter: { weapon: 'Arbalète à carreaux d’argent', weaponType: 'bow', item: 'Livre de prières plein de notes', keepsake: 'L’amulette de quelqu’un que vous n’avez pas pu sauver' },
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
  imperial: '{Nom} a grandi en Cyrodiil, dans un bourg qui vivait de sa garnison. Enfant, {il} portait le pain à la caserne et connaissait tous les soldats par leur prénom. Un jour, la garnison a déménagé et le bourg s’est vidé.',
  breton: '{Nom} a grandi à Haltevoie, dans une famille en procès avec tous ses voisins. On y parlait d’héritage à chaque repas. Un matin, {il} a emprunté un peu d’argent à sa tante et a pris la route de Cyrodiil.',
  nord: '{Nom} vient de Blancherive. Un soir, la famille s’est disputée à propos de Talos, et des mots terribles ont été dits. Le lendemain, {il} a fait son sac et a passé les montagnes vers le sud, le temps que tout le monde se calme.',
  redguard: '{Nom} vient de Lenclume, d’un village où les anciens racontent encore comment ils ont chassé les Hauts-Elfes tout seuls. Il n’y avait plus de travail. Malgré les cris de sa mère, {il} a passé la frontière pour gagner sa vie chez les Impériaux.',
  dunmer: '{Nom} vient de Morrowind, où un volcan a pris la maison de sa famille. Après des années chez des cousins, {il} a embarqué vers l’ouest avec une petite urne de cendres dans son sac. Dans l’Empire, personne n’arrive à prononcer son nom.',
  khajiit: '{Nom} a passé son enfance dans une caravane d’Elsweyr, à regarder Tamriel depuis l’arrière d’un chariot. Aux portes des villes, les gardes fouillaient toujours les mêmes sacs. Un hiver, la caravane est repartie, et {il} a choisi de rester en Cyrodiil.',
  altmer: '{Nom} a grandi dans l’Archipel de l’Automne, où ses professeurs lui promettaient un bel avenir. Un jour, le Thalmor lui a demandé de dénoncer un ami, et {il} a refusé. Il a fallu partir la nuit même. Dans l’Empire, les gens se taisent encore en entendant son accent.',
  bosmer: '{Nom} a grandi à Val-Boisé, dans un village perché où tout le monde se connaissait. Quand le Thalmor est venu recruter de force, {il} a passé la frontière avec son arc. Trouver un repas sans légumes dans une auberge de Cyrodiil lui prend encore la moitié de la soirée.',
  orsimer: '{Nom} a appris à forger avant d’apprendre à lire. Un hiver, son clan n’a plus eu de quoi nourrir tout le monde, et {il} a pris la route de la plaine pour chercher du travail. En bas, on lui a surtout demandé de porter des caisses.',
  argonian: 'Dans le Marais noir, l’arbre qui veille sur son village a dit à {Nom} de partir. L’arbre n’a pas donné de raison. Alors {il} a remonté le fleuve de port en port, en plongeant pour qui voulait bien payer, et attend toujours de comprendre.',
  maormer: '{Nom} servait sur un navire de Pyandonea, qui s’est brisé dans une tempête. Des pêcheurs lui ont donné une couverture et une place près du feu avant de bien regarder ses yeux. Depuis, {il} raconte que sa famille vient d’une île dont personne n’a entendu parler.',
  sload: '{Nom} a quitté Thras pour régler une affaire en Cyrodiil. Il y en avait pour un mois, et ça a pris des années. Entre-temps, {il} a pris goût à ce pays où tout le monde court, même si les douaniers lisent toujours ses papiers deux fois.',
  imga: '{Nom} a quitté Val-Boisé avec une perruque poudrée et la lettre très aimable d’un seigneur elfe. Sur place, le seigneur ne se souvenait plus de la lettre. Tout le village avait fêté son départ, et {il} n’a jamais osé rentrer.',
  falmer: '{Nom} a passé son enfance dans un sanctuaire glacé de Bordeciel, avec quelques anciens qui se croyaient les derniers de leur peuple. Quand le plus vieux est mort, {il} a pris la route pour en chercher d’autres. Personne ne s’est montré, sauf un collectionneur qui lui a proposé un bon prix pour son crâne.',
  ayleid: '{Nom} a grandi sous de faux noms, en allant de ruine en ruine avec ses parents. On ne lui avait donné qu’une règle, ne jamais lire une inscription à voix haute devant des étrangers. Un soir de fatigue, {il} l’a oubliée, et il a fallu disparaître une fois de plus.',
  tsaesci: '{Nom} a débarqué d’Akavir au fond d’une cale fermée, après une traversée dont l’équipage refuse de parler. Il a fallu apprendre la langue en écoutant derrière une porte. Depuis, {il} garde sa capuche et ne reste jamais longtemps dans la même ville.',
  ka_po_tun: '{Nom} a traversé l’océan avec des explorateurs d’Akavir. De l’expédition, il ne reste qu’un journal de bord que personne ne sait lire à Tamriel. En attendant un navire pour rentrer, {il} a appris la langue du pays. {Il} a aussi appris à garder son calme quand on lui propose du sucrelune.',
  tang_mo: '{Nom} a quitté ses îles par curiosité, à bord du premier navire assez grand pour aller loin. Le navire a coulé en vue de la côte. Des pêcheurs lui ont donné une soupe et des vêtements secs, et {il} a eu envie de visiter le reste du pays.',
  akaviri: '{Nom} vient d’une vieille famille qui a longtemps servi les Lames, la garde secrète des empereurs. Le sabre dormait sous le plancher et on changeait de sujet quand un enfant posait des questions. Un jour, le Thalmor a ressorti une liste de noms, et {il} a pris la route pour éloigner le danger de la maison.',
  dremora: '{Nom} a répondu à l’appel d’un invocateur maladroit, qui est mort pendant le rituel. La porte d’Oblivion s’est refermée. Il a fallu apprendre à manger, à dormir et à dire pardon, et au bout de quelques mois, {il} savait à peu près se tenir dans une auberge.',
  falmer_corrupted: '{Nom} a suivi un courant d’air jusqu’à la surface, loin des galeries de Bordeciel. En haut, une vieille bergère a compris ses gestes et lui a appris quelques mots. Quand elle est morte, {il} a pris un bâton pour tâter le chemin et a marché vers le sud.',
  minotaur: '{Nom} portait les caisses d’une compagnie de mercenaires. Les hommes gardaient leurs distances, puis ils ont vu l’ennemi faire pareil et lui ont confié leur drapeau. Quand la compagnie s’est séparée, {il} a dû chercher du travail dans un pays où tout le monde s’enfuit devant ses cornes.',
  centaur: '{Nom} a quitté sa forêt au galop, derrière un braconnier qui avait blessé quelqu’un de sa harde. La poursuite a duré des semaines et a passé deux frontières. Le braconnier s’est perdu dans une ville, et ce jour-là, {il} a découvert les escaliers.',
  goblin: '{Nom} a quitté sa tribu avec un sac de pièges, pour les vendre au marché. La première fois, on a appelé la garde. Mais {il} a de la patience, et un vieux ferrailleur a fini par lui louer un coin d’atelier, contre la moitié des ventes.',
  ogre: '{Nom} a loué ses bras à une caravane de Hauteroche, contre trois repas par jour. Au bout d’une semaine, le patron regrettait déjà d’avoir promis les repas. Mais les chariots ne restaient plus jamais dans la boue, et {il} a fait tout le voyage jusqu’en Cyrodiil.',
  riekling: '{Nom} a quitté Solstheim par erreur, en faisant la sieste dans un tonneau de poisson que l’on chargeait sur un navire. Avec une lance et trois mots de nordique, {il} a traversé le pays à pied, derrière des voyageurs qui ne s’en rendaient pas toujours compte.',
  harpy: '{Nom} nichait avec ses sœurs sur une falaise, au-dessus d’une vieille route. L’Empire a voulu rouvrir la route, et des soldats sont venus avec des filets. Avec une aile blessée, {il} a trouvé abri dans une grange. Le fermier a vite remarqué que les loups ne venaient plus.',
  lamia: '{Nom} vivait dans une citerne en ruine, où des pèlerins laissaient parfois du pain. Une fillette du village venait plus souvent que les autres et lui a appris à parler. Quand la citerne s’est effondrée, {il} a suivi la rivière en espérant trouver d’autres gens aussi gentils.',
  dreugh: '{Nom} a suivi un chant étrange jusqu’à l’embouchure d’un fleuve et a fini dans un filet de pêche. Les pêcheurs voulaient vendre sa carapace. Leur patronne a eu une meilleure idée, et pendant deux saisons {il} a remonté pour elle les ancres perdues au fond du port.',
}

/** Remplace l'origine quand la lignée raconte quelque chose de plus précis. */
const LINEAGE_STORY: Record<string, string> = {
  imperial_colovian: '{Nom} a grandi dans une ferme de Colovie, au milieu des vignes. Là-bas, un enfant sur deux finit à la Légion, et sa mère espérait garder les siens. Un matin de vendanges, {il} a quitté la maison en promettant d’écrire.',
  imperial_nibenese: '{Nom} a grandi sur les quais du Niben, entre les marchands de soie et les prêteurs. Son père tenait une petite boutique et devait beaucoup d’argent. Une nuit, la boutique a brûlé, et {il} a dû se débrouiller sans la famille.',
  breton_reachman: '{Nom} vient d’un clan de la Crevasse et porte ses tatouages sur le visage. Des soldats ont brûlé le campement quand {il} avait dix ans, et une guérisseuse de Hauteroche lui a donné un lit. Des années plus tard, il a fallu reprendre la route, et à chaque poste de garde on regarde ces tatouages comme des aveux.',
  nord_skaal: '{Nom} vient du village skaal, sur l’île de Solstheim. Le chamane avait vu un présage dans le vent, et il fallait quelqu’un pour le suivre. Sur le continent, {il} a découvert que la forêt appartenait à des gens, et qu’on pouvait se faire chasser du bord d’une route.',
  redguard_crown: '{Nom} vient d’une famille des Couronnes, où un enfant apprend les vieux dieux avant le nom des rois. Un duel a mal tourné et les parents du mort ont réclamé du sang. Pour arrêter l’affaire, {il} a passé la frontière et ne porte plus le nom de son père.',
  redguard_forebear: '{Nom} a grandi à Sentinelle, chez des marchands qui faisaient affaire avec tout le monde, même avec l’Empire. À seize ans, {il} accompagnait déjà les chargements jusqu’en Cyrodiil. Puis deux navires ont coulé la même saison, et la maison a fermé.',
  dunmer_house: '{Nom} a servi pendant des années une Grande Maison de Morrowind et pensait y finir ses jours. Puis une vieille affaire est ressortie et le conseil a cherché un coupable. Un cousin est venu donner l’alerte, et {il} a eu une nuit pour passer la frontière.',
  dunmer_ashlander: '{Nom} vient d’un campement cendrais presque enseveli sous la cendre. Les bêtes mouraient, et la sage du clan a envoyé quelques jeunes chercher de l’herbe ailleurs. Pendant un an, {il} a marché vers l’ouest, et chaque pré était déjà à quelqu’un.',
  bosmer_vinedusk: '{Nom} a patrouillé pendant des années au bord de Val-Boisé et en connaît tous les sentiers. Un jour, le Thalmor a voulu la liste des voyageurs qui passaient par là. C’étaient surtout des familles en fuite. Alors {il} a brûlé la liste et a pris le même chemin qu’elles.',
  orsimer_stronghold: '{Nom} a grandi dans une forteresse où il n’y avait qu’une place de chef, et le chef comptait la garder. Après une dispute dont le clan parle encore, {il} a pris ses outils et a descendu la montagne.',
  orsimer_orsinium: '{Nom} a appris le métier aux forges d’Orsinium. Son maître lui a remis une lettre pour un grand armurier de la Cité impériale, mort depuis un an. Le voyage avait mangé tout son argent, et {il} a dû chercher du travail sur place.',
  argonian_lukiul: '{Nom} a grandi dans une ville impériale et n’a jamais vu le Marais noir. Au port, les autres Argoniens lui parlaient lentement, comme à un enfant. À la mort de ses parents, {il} a voulu voir enfin ces arbres dont tout le monde parlait, et l’argent a manqué avant la frontière.',
  imga_imga_wild: '{Nom} vient du fond de Val-Boisé et n’a jamais porté de perruque. Un cousin de la ville lui a envoyé une invitation pour les fêtes, et {il} a fait le voyage par politesse. À la porte, les gardes ont cru à un animal échappé, et il a fallu courir très longtemps.',
  ayleid_ayleid_blood: '{Nom} a grandi dans un village ordinaire, avec des rêves dans une langue que personne ne parlait. À la mort de sa grand-mère, {il} a reçu une vieille bague qui brillait près de certaines pierres. Elle brillait aussi dans les ruines, et {il} a commencé à en visiter une, puis une autre.',
  tsaesci_assimilated: '{Nom} a grandi en Cyrodiil, dans une famille qui rangeait un sabre sous le lit et refusait de parler d’Akavir. Un jour, au marché, un inconnu a posé des questions sur leur nom. La maison a été vendue dans la semaine, et {il} n’a plus jamais dit comment sa famille s’appelait.',
  minotaur_wild: '{Nom} gardait une ruine dans la montagne, comme ses parents et ses grands-parents. Un jour, des fouilleurs sont arrivés avec un papier de l’Empire et ont tout emporté dans des caisses. On lui avait demandé de garder ces choses, alors {il} a suivi les chariots.',
}

const ARREST_STORY: Record<TesClassId, string> = {
  warrior: 'Une compagnie de soldats lui a donné un toit et des camarades. Puis un officier a ordonné de brûler un hameau qui cachait des vivres, et {il} a refusé devant tout le monde. Les autres étaient d’accord, mais aucun n’a osé ouvrir la bouche.',
  barbarian: 'La chasse et les travaux de force lui suffisaient pour vivre. Un jour, à un poste-frontière, un sergent a voulu lui prendre son arme, et {il} a refusé de la lâcher. Ils s’y sont mis à six.',
  knight: 'Une vieille dame lui a offert une armure et un cheval en échange de sa protection. Quand un jeune noble a insulté la dame en public, {il} a accepté le duel et a gagné. Le perdant avait un oncle magistrat.',
  crusader: 'Des prêtres d’Arkay lui ont donné un lit, puis une cause. Un soir, {il} a forcé la porte d’un notable qui priait un prince démon dans sa cave. Quand la garde est arrivée, l’autel avait disparu, et il ne restait qu’une porte cassée et un notable furieux.',
  archer: 'Avec son arc, {il} a vendu du gibier aux auberges, sans toujours demander à qui était la forêt. Un soir, une de ses flèches s’est plantée dans la cuisse d’un percepteur. {Il} jure encore avoir visé le cerf.',
  scout: 'Des marchands lui payaient un bon prix pour les guider par des chemins sûrs. Pour s’y retrouver, {il} a dessiné une carte avec les heures de passage des patrouilles. L’officier qui l’a trouvée dans son sac a tout de suite pensé à un espion.',
  monk: 'Un petit monastère de montagne lui a ouvert sa porte pendant des années. Au marché, deux gardes s’en sont pris à un vieil homme, et {il} les a désarmés à mains nues. Dans leur rapport, ils ont écrit qu’ils avaient affronté dix brigands.',
  assassin: 'L’argent manquait, et {il} a commencé à tuer sur commande, toujours des gens que personne ne pleurerait. Le dernier avait l’air simple. Mais l’homme qui payait a eu des remords et a tout avoué, et les gardes attendaient derrière le rideau.',
  thief: 'La faim lui a appris à ouvrir les portes, et l’habitude est restée. Un marchand lui a proposé de l’argent pour essayer un coffre que personne ne pouvait forcer. Le coffre s’est ouvert très vite, devant le capitaine de la garde, invité pour l’occasion.',
  acrobat: 'Pendant plusieurs étés, {il} a couru les foires avec une troupe de saltimbanques. Un soir de fête, un camarade a parié que personne ne traverserait les toits du poste-frontière sans se faire voir. Tout allait bien jusqu’à la dernière tuile, juste au-dessus des gardes.',
  rogue: 'De ville en ville, {il} a vécu de parties de cartes et de petits mensonges. Son plus beau coup a été de vendre le même cheval à deux officiers. Ils se connaissaient depuis l’enfance et dînaient ensemble ce soir-là.',
  agent: 'On lui a proposé un travail bien payé : porter des lettres sans poser de questions. Pendant des mois, {il} en a porté beaucoup. La dernière était pour quelqu’un qui n’existait pas, et un capitaine attendait à l’adresse.',
  bard: 'Un vieux musicien lui a légué son luth et une centaine de chansons, et {il} en a ajouté quelques-unes. La plus demandée se moquait de la paix avec les Hauts-Elfes. Un soir, {il} l’a chantée en entier devant le noble du troisième couplet.',
  pilgrim: 'Après un hiver difficile, {il} a juré de suivre à pied une vieille route de pèlerinage. Une frontière la coupait en deux, et chaque poste de garde avait ses propres règles. Au dernier, son sauf-conduit portait le mauvais sceau, et on a parlé d’espionnage.',
  healer: 'Une guérisseuse lui a appris le métier, et {il} soignait les gens près d’un carrefour, sans demander leur nom. Une nuit, des inconnus ont amené un blessé et l’ont remporté avant l’aube. C’était un chef rebelle, et quelqu’un a reconnu sa façon de recoudre.',
  mage: 'Ses économies ont payé des études de magie, jusqu’au jour où ses maîtres lui ont montré la porte. Un peu plus tard, une expérience a changé l’eau d’un puits en brouillard, et tout un village n’y a rien vu pendant trois jours. {Il} a laissé un mot d’excuses, avec sa signature.',
  sorcerer: 'Un livre acheté trois sous lui a appris à rappeler les morts, et {il} rendait service aux familles qui cherchaient un testament. La dernière fois, il fallait demander à un homme où était caché son argent. Personne n’avait prévenu sa veuve, et elle est entrée dans la pièce.',
  battlemage: 'Une compagnie de soldats lui a appris à lancer le feu et à porter la cuirasse. Quand des pillards ont attaqué un village, {il} les a arrêtés d’un seul sort. La grange du juge était juste derrière, avec toute sa récolte.',
  spellsword: 'Avec une épée et un peu de magie, {il} a vite trouvé une place chez des mercenaires. Une nuit, pendant son tour de garde, les chefs ont changé de camp et plié les tentes. Personne n’a pensé à le lui dire, et au matin, les soldats de l’Empire étaient là.',
  nightblade: 'On payait cher ses visites de nuit, et le lendemain, personne ne se souvenait de rien. La dernière fois, sa magie a brouillé la mémoire du domestique qui dormait près de la porte. Mais il y en avait un deuxième dans la cuisine.',
  witchhunter: 'Quelqu’un déterrait les morts d’un village où {il} avait des amis. La piste a duré tout un hiver et menait à la belle maison du bailli. {Il} a porté ses preuves au tribunal, et le juge, ce jour-là, était le bailli.',
}

const CLOSING_STORY =
  'On lui a mis les fers le soir même, sans parler de procès. Depuis, {il} attend dans un vieux fort de l’Empire, à la frontière entre Cyrodiil et Lenclume. Son nom est dans le registre, et personne n’a écrit de date de sortie.'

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
