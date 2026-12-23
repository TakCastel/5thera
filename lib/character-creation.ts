/**
 * Données et règles du créateur de personnage.
 * Aligné sur les pages /regles (création, compétences, combat, magie).
 */

export const RACE_CATEGORIES = [
  { id: 'tamriel', name: 'Peuples de Tamriel', description: 'Ce sont les dix peuples qu’on croise partout en Tamriel, le continent où se passe l’histoire. Si c’est votre première partie, choisissez dans ceux-là.' },
  { id: 'advanced', name: 'Peuples rares', description: 'Presque personne n’a jamais vu quelqu’un de ce peuple. Partout où vous irez, on vous posera des questions. Parlez-en à votre MJ avant de choisir.' },
  { id: 'akavir', name: 'Peuples d’Akavir', description: 'Akavir est un autre continent, très loin à l’est. Presque personne n’y est allé, donc on va beaucoup s’intéresser à vous. Parlez-en à votre MJ avant de choisir.' },
  { id: 'daedric', name: 'Daedra', description: 'Votre personnage vient d’Oblivion, un autre monde que les gens d’ici imaginent plein de démons. Il aura du mal à gagner leur confiance. Parlez-en à votre MJ avant de choisir.' },
  { id: 'sentient', name: 'Créatures', description: 'Dans la rue, on prendra votre personnage pour un monstre. C’est amusant à jouer, mais ça complique tout. Parlez-en à votre MJ avant de choisir.' },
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
    description: 'Les Impériaux sont des humains. Ils vivent en Cyrodiil, la province au centre du continent, et leur Empire a longtemps gouverné tous les autres peuples.',
    lore: 'Chez les Impériaux, on apprend très jeune à bien parler. Ceux de l’est font surtout du commerce. Ceux de l’ouest cultivent la terre, et beaucoup de leurs enfants s’engagent dans la Légion, l’armée de l’Empire. Il y a une soixantaine d’années, l’Empire a failli perdre une guerre contre les Hauts-Elfes, qu’on appelle la Grande Guerre. Presque toutes les familles y ont perdu quelqu’un, donc c’est un sujet sensible à table.',
    trait: { name: 'Voix de l’Empereur', rule: 'Une fois par séance, vous pouvez relancer un jet de Discours raté.' },
  },
  {
    id: 'breton',
    name: 'Breton',
    fem: 'Bretonne',
    category: 'tamriel',
    description: 'Les Bretons sont des humains avec un peu de sang elfe. Ils viennent de Hauteroche, une province du nord-ouest, et ils apprennent la magie facilement.',
    lore: 'Hauteroche est découpée en plein de petits royaumes qui se disputent sans arrêt. Pour arrêter une guerre, on marie les enfants des deux rois, et il arrive que le mariage en lance une autre. Les familles bretonnes sont un peu pareilles. Dans la vôtre, il y a peut-être un chevalier et une mage qui se disputent la maison du grand-père depuis dix ans.',
    trait: { name: 'Peau de dragon', rule: 'Quand quelqu’un vous lance un sort et que vous essayez de l’éviter, vous avez +4 à votre jet de Défense ou d’Athlétisme.' },
  },
  {
    id: 'nord',
    name: 'Nordique',
    category: 'tamriel',
    description: 'Les Nordiques sont des humains grands et solides. Ils viennent de Bordeciel, un pays de montagnes et de neige tout au nord.',
    lore: 'En Bordeciel, quand on a promis quelque chose, on le fait. On y chante encore l’histoire d’Ysgramor, un ancêtre qui a traversé la mer avec cinq cents guerriers pour venger une ville massacrée. Beaucoup de Nordiques prient Talos, un empereur devenu dieu. C’est interdit depuis que l’Empire a fait la paix avec les Hauts-Elfes, alors ils le font en cachette. Ils se méfient aussi des mages, sauf quand ils ont besoin d’être soignés.',
    trait: { name: 'Cri de guerre', rule: 'Une fois par séance, vous pouvez relancer un jet de Sang-froid raté. Vous pouvez aussi vous en servir pour un jet de Discours raté, si vous cherchiez à faire peur à quelqu’un.' },
  },
  {
    id: 'redguard',
    name: 'Rougegarde',
    category: 'tamriel',
    description: 'Les Rougegardes sont des humains à la peau brune. Ils viennent de Lenclume, un pays de déserts et de ports où l’on apprend très tôt à se servir d’une épée.',
    lore: 'Leurs ancêtres vivaient sur un autre continent, qui a coulé dans l’océan. Ils ont pris la mer et ils ont conquis Lenclume. Il y a une soixantaine d’années, l’Empire a voulu faire la paix avec les Hauts-Elfes et leur a donné le sud de Lenclume, sans demander leur avis aux habitants. Les Rougegardes ont continué la guerre tout seuls et ils ont chassé les Hauts-Elfes. Depuis, ils n’aiment pas du tout voir passer un soldat de l’Empire.',
    trait: { name: 'Poussée d’adrénaline', rule: 'Une fois par séance, vous pouvez relancer un jet raté de Combat au contact ou d’Athlétisme.' },
  },
  {
    id: 'dunmer',
    name: 'Elfe noir (Dunmer)',
    fem: 'Elfe noire (Dunmer)',
    category: 'tamriel',
    description: 'Les Elfes noirs ont la peau grise et les yeux rouges. On les appelle aussi les Dunmers. Ils viennent de Morrowind, une province de l’est où se trouve un énorme volcan.',
    lore: 'Il y a plus de deux siècles, ce volcan a explosé et il a ravagé leur pays. Les Argoniens, leurs voisins hommes-lézards, en ont profité pour envahir le sud. Beaucoup d’Elfes noirs vivent en exil depuis. Les autres obéissent aux Grandes Maisons, de vieilles familles très puissantes qui se surveillent entre elles. Chez eux, on garde les cendres des ancêtres à la maison, et on leur demande conseil avant de prendre une grande décision.',
    trait: { name: 'Enfant de la cendre', rule: 'Vous avez +4 à tous vos jets pour éviter ou supporter le feu, la lave ou la fumée.' },
  },
  {
    id: 'khajiit',
    name: 'Khajiit',
    fem: 'Khajiite',
    category: 'tamriel',
    description: 'Les Khajiits sont des hommes-chats et des femmes-chats. Ils viennent d’Elsweyr, une province chaude du sud.',
    lore: 'Le monde a deux lunes, et c’est leur position le jour de la naissance qui décide du corps d’un Khajiit. Il existe seize formes, du petit chat qui parle au fauve grand comme un cheval. Deux frères peuvent donc ne pas se ressembler du tout. Les Khajiits voyagent partout avec leurs caravanes de marchands, mais les gens les prennent souvent pour des voleurs et les font camper en dehors des villes. Beaucoup disent leur prénom au lieu de dire « je ». Vous pouvez parler comme ça en jouant, si ça vous amuse.',
    trait: { name: 'Yeux de chat', rule: 'Vous avez +4 en Perception dans le noir ou dans la pénombre.' },
  },
  {
    id: 'altmer',
    name: 'Haut-Elfe (Altmer)',
    fem: 'Haute-Elfe (Altmer)',
    category: 'tamriel',
    description: 'Les Hauts-Elfes sont grands et ils ont la peau dorée. On les appelle aussi les Altmers. Ils viennent de l’Archipel de l’Automne, des îles du sud-ouest où les enfants apprennent la magie en même temps que la lecture.',
    lore: 'Les Hauts-Elfes sont gouvernés par un parti, le Thalmor. Il pense que les elfes valent mieux que tout le monde, et il a mené une terrible guerre contre l’Empire il y a une soixantaine d’années. Tous les Hauts-Elfes ne sont pas d’accord avec lui. Des familles entières se sont enfuies pour aller vivre chez les humains. Le problème, c’est que leurs nouveaux voisins les prennent souvent pour des espions. Votre personnage a sûrement l’habitude.',
    trait: { name: 'Haute naissance', rule: 'Une fois par séance, vous pouvez relancer un jet de magie raté. Vous ne payez pas le sort une seconde fois.' },
  },
  {
    id: 'bosmer',
    name: 'Elfe des bois (Bosmer)',
    category: 'tamriel',
    description: 'Les Elfes des bois sont petits, agiles et très bons à l’arc. On les appelle aussi les Bosmers. Ils viennent de Val-Boisé, une immense forêt du sud.',
    lore: 'À Val-Boisé, certains arbres sont si gros qu’ils portent un village entier, et d’autres arrivent même à se déplacer. Il y a très longtemps, les Elfes des bois ont fait une promesse à leur forêt, qu’on appelle le Pacte vert. Ils ne doivent jamais abîmer ses plantes, et ils doivent manger les animaux qu’ils tuent. Chez eux, ils mangent donc surtout de la viande. Quand ils voyagent, ils finissent tous un jour devant une tranche de pain à se demander s’ils ont le droit.',
    trait: { name: 'Parole aux bêtes', rule: 'Vous avez +4 en Survie pour calmer un animal, suivre sa piste ou lui faire faire ce que vous voulez.' },
  },
  {
    id: 'orsimer',
    name: 'Orque (Orsimer)',
    category: 'tamriel',
    description: 'Les Orques sont grands, forts et verts. On les appelle aussi les Orsimers. Ils sont de la famille des elfes, même si tout le monde l’oublie, et ils fabriquent les meilleures armures du continent.',
    lore: 'Pendant longtemps, leurs voisins ont traité les Orques comme des monstres. Ils ont détruit plusieurs fois Orsinium, leur grande ville, et à chaque fois les Orques l’ont reconstruite. Leur dieu s’appelle Malacath, et c’est le dieu des gens dont personne ne veut. Aujourd’hui, l’armée de l’Empire engage volontiers des Orques, parce qu’ils se battent très bien. Elle les met aussi toujours au premier rang, et ils l’ont remarqué.',
    trait: { name: 'Rage berserk', rule: 'Une fois par combat, quand il vous reste la moitié de votre Santé ou moins, vous avez +4 à un jet de Combat au contact.' },
  },
  {
    id: 'argonian',
    name: 'Argonien',
    fem: 'Argonienne',
    category: 'tamriel',
    description: 'Les Argoniens sont des hommes-lézards et des femmes-lézards. Ils viennent du Marais noir, au sud-est. Ils respirent sous l’eau et ils résistent très bien aux poisons.',
    lore: 'Dans leur marais poussent de très vieux arbres, les Hist. Les Argoniens boivent leur sève, et c’est comme ça que les arbres leur parlent. Pendant des siècles, leurs voisins, les Elfes noirs, sont venus les enlever pour en faire des esclaves. Puis un volcan a ravagé le pays des Elfes noirs, et les Argoniens ont passé la frontière à leur tour pour se venger. Les deux peuples ne s’aiment toujours pas beaucoup.',
    trait: { name: 'Sang du Marais', rule: 'Vous respirez sous l’eau. Vous avez aussi +4 à tous vos jets pour résister à un poison ou à une maladie.' },
  },

  // Peuples rares
  {
    id: 'maormer',
    name: 'Maormer',
    category: 'advanced',
    description: 'Les Maormers sont des elfes qui vivent en mer. Ils viennent de Pyandonea, un archipel perdu loin au sud, et beaucoup d’entre eux sont des pirates.',
    lore: 'Leur roi s’appelle Orgnum, et on dit qu’il est immortel. Il déteste les Hauts-Elfes et il envoie régulièrement ses navires les attaquer, avec des mages capables de lever une tempête. Dans les ports, quand on aperçoit leurs voiles, on sonne la cloche. Si votre personnage vit à terre, c’est sans doute qu’il a déserté ou fait naufrage. Comme il a les yeux tout blancs, on va lui poser des questions. Préparez-lui une bonne histoire.',
    trait: { name: 'Brume de Pyandonea', rule: 'Vous avez +4 en Furtivité dans la brume, sous la pluie ou en mer.' },
  },
  {
    id: 'sload',
    name: 'Sload',
    category: 'advanced',
    description: 'Les Sloads sont de grosses limaces intelligentes. Ils viennent des îles de Thras, à l’ouest, et on dit qu’ils savent réveiller les morts.',
    lore: 'Un Sload se déplace lentement sur la terre ferme, et il prend aussi beaucoup de temps pour répondre à une question. Les gens ont peur de lui. Il y a très longtemps, on a accusé son peuple d’avoir répandu une peste terrible. Les autres peuples ont envoyé une flotte entière couler ses îles, qui sont remontées depuis. Votre personnage risque donc d’être mal accueilli, et on relira tous ses contrats deux fois avant de les signer.',
    trait: { name: 'Affaires des morts', rule: 'Vous avez +4 en Conjuration quand vous rappelez un mort, quand vous l’interrogez ou quand vous lui donnez un ordre.' },
  },
  {
    id: 'imga',
    name: 'Imga',
    category: 'advanced',
    description: 'Les Imgas sont de grands singes qui parlent. Ils viennent de Val-Boisé, la forêt des Elfes des bois, et ils rêvent de ressembler aux Hauts-Elfes.',
    lore: 'Pour eux, les Hauts-Elfes sont ce qu’il y a de plus chic au monde. Ils copient leurs vêtements et ils se donnent des titres de noblesse. Certains se rasent et se poudrent le visage tous les matins. En ville, ils gardent un mouchoir parfumé sous le nez, parce qu’ils trouvent que les humains sentent mauvais. Les Hauts-Elfes trouvent ça flatteur, mais ils ne les invitent jamais chez eux.',
    trait: { name: 'Manières d’emprunt', rule: 'Vous avez +4 en Discours quand vous vous faites passer pour quelqu’un de plus important que vous.' },
  },
  {
    id: 'falmer',
    name: 'Elfe des neiges (Falmer)',
    category: 'advanced',
    description: 'Les Elfes des neiges ont la peau et les cheveux blancs. On les appelle aussi les Falmers. Tout le monde croit qu’ils ont disparu depuis des milliers d’années.',
    lore: 'Ils vivaient en Bordeciel, dans le nord, bien avant les humains. Les ancêtres des Nordiques les ont massacrés. Presque tous les survivants se sont réfugiés sous terre, où ils sont devenus esclaves. Mais quelques-uns se sont cachés dans des sanctuaires, au milieu des glaces, et votre personnage vient de l’un d’eux. Il découvre un pays où les gens ne connaissent son peuple que par les livres. S’il dit qui il est, on aura du mal à le croire.',
    trait: { name: 'Enfant du givre', rule: 'Vous avez +4 en Survie et en Perception dans la neige, sur la glace et quand il fait très froid.' },
  },
  {
    id: 'ayleid',
    name: 'Ayléide',
    category: 'advanced',
    description: 'Les Ayléides sont des elfes très anciens. Ils gouvernaient Cyrodiil, la province au centre du continent, avant les humains. Officiellement, il n’en reste aucun.',
    lore: 'Ils vivaient dans de grandes villes de pierre blanche, et c’étaient des esclaves humains qui les construisaient. Un jour, ces esclaves se sont révoltés et ils ont chassé leurs maîtres. Il ne reste aujourd’hui que des ruines, pleines d’objets magiques et de pièges. Votre personnage sait lire ce qui est écrit sur les murs. C’est très utile, mais mieux vaut ne pas s’en vanter. Des collectionneurs paieraient cher pour mettre la main sur lui.',
    trait: { name: 'Langue des ruines', rule: 'Vous avez +4 à tous vos jets pour comprendre ou utiliser un objet magique, une porte ou un piège fabriqué par les Ayléides.' },
  },

  // Akavir
  {
    id: 'tsaesci',
    name: 'Tsaesci',
    category: 'akavir',
    description: 'Les Tsaescis sont le peuple serpent d’Akavir. Il y a très longtemps, ils ont envahi Tamriel, le continent où se passe l’histoire. Une partie de leurs soldats y est restée.',
    lore: 'Ici, personne ne sait vraiment à quoi ils ressemblent. Un livre raconte qu’ils ont un corps de serpent. Un autre jure que ce sont des humains ordinaires, et le plus ancien parle de vampires. Votre personnage connaît la réponse, puisqu’il est l’un d’eux. Décidez avec votre MJ de ce qu’on voit quand il enlève sa capuche.',
    trait: { name: 'Souplesse du serpent', rule: 'Une fois par séance, vous pouvez relancer un jet raté de Défense ou d’Athlétisme quand vous essayez d’éviter une attaque.' },
  },
  {
    id: 'ka_po_tun',
    name: 'Ka Po’ Tun',
    category: 'akavir',
    description: 'Les Ka Po’ Tun sont le peuple tigre d’Akavir. On raconte que leur roi s’est changé en dragon.',
    lore: 'Ce roi s’appelle Tosh Raka. Il a des rayures noires et orange, et il a promis d’envahir un jour Tamriel, le continent où se passe l’histoire. Les savants d’ici n’en savent pas plus, parce qu’ils ont tous lu le même livre. Partout où il passera, on prendra votre personnage pour un Khajiit, un homme-chat du sud. À vous de voir s’il corrige les gens ou s’il laisse dire.',
    trait: { name: 'Discipline du tigre', rule: 'Une fois par séance, vous pouvez relancer un jet raté de Sang-froid ou de Destruction.' },
  },
  {
    id: 'tang_mo',
    name: 'Tang Mo',
    category: 'akavir',
    description: 'Les Tang Mo sont le peuple singe d’Akavir. Ils vivent sur des îles, et on les dit très courageux et un peu fous.',
    lore: 'Plusieurs peuples ont essayé d’en faire des esclaves, et ils ont tous fini par abandonner. Aucun navire marchand ne va jusque chez eux. Votre personnage a donc fait un voyage incroyable pour arriver ici, et presque personne n’a jamais vu quelqu’un comme lui. Pensez à quelques histoires de son voyage. Ses compagnons vont lui en demander le soir, autour du feu.',
    trait: { name: 'Quatre mains', rule: 'Vous avez +4 en Athlétisme pour grimper, sauter ou garder l’équilibre.' },
  },
  {
    id: 'akaviri',
    name: 'Akaviri de Cyrodiil',
    fem: 'Akavirie de Cyrodiil',
    category: 'akavir',
    description: 'Votre personnage est un humain d’une vieille famille de Cyrodiil, la province au centre de l’Empire. Ses ancêtres étaient des guerriers venus d’Akavir.',
    lore: 'Il y a très longtemps, une armée d’Akavir a envahi le pays, et un empereur nommé Reman l’a battue. Il a trouvé ces guerriers si forts qu’il les a pris à son service. C’est de là que viennent les Lames, la garde secrète qui a protégé les empereurs pendant des siècles. Depuis la dernière guerre, le Thalmor, le parti qui gouverne les Hauts-Elfes, a fait tuer presque toutes les Lames. Dans la famille de votre personnage, on a donc décroché le sabre du mur et demandé aux enfants de ne plus en parler.',
    trait: { name: 'Garde du dragon', rule: 'Une fois par séance, quand un ennemi attaque un allié près de vous, vous pouvez prendre l’attaque à sa place. Vous avez alors +4 à votre jet de Défense.' },
  },

  // Daedra
  {
    id: 'dremora',
    name: 'Drémora',
    category: 'daedric',
    description: 'Les Drémoras sont des guerriers à cornes. Ils viennent d’Oblivion, un autre monde peuplé de Daedra, des êtres que les gens appellent des démons. Le vôtre est coincé ici et il n’arrive plus à rentrer chez lui.',
    lore: 'Chez les Drémoras, on ne meurt pas vraiment. Quand l’un d’eux est tué, son corps repousse, et il a surtout honte d’avoir perdu. À vous de choisir pourquoi le vôtre est resté ici. Il est peut-être tenu par un pacte, ou alors les siens l’ont chassé. En tout cas, il découvre la faim et le sommeil, et il trouve les gens d’ici épuisants. Il commence quand même à en aimer quelques-uns.',
    trait: { name: 'Autorité du Kyn', rule: 'Vous avez +4 en Discours ou en Conjuration face à un Daedra.' },
  },

  // Créatures
  {
    id: 'falmer_corrupted',
    name: 'Falmer des profondeurs',
    category: 'sentient',
    description: 'Votre personnage est un Falmer aveugle. Ses ancêtres étaient des Elfes des neiges, et son peuple vit sous la terre depuis des milliers d’années.',
    lore: 'Quand les Nordiques ont chassé les Elfes des neiges, ceux-ci ont demandé de l’aide aux Dwemers, un peuple d’elfes qui construisait des machines sous les montagnes. Les Dwemers les ont rendus aveugles et ils en ont fait leurs esclaves. Un jour, les Dwemers ont disparu. Leurs anciens esclaves sont restés en bas, et ils attaquent tous ceux qui entrent dans leurs galeries. Votre personnage, lui, a voulu voir comment on vivait en haut. Il se guide à l’oreille et il arrive à se faire comprendre, si on lui en laisse le temps.',
    trait: { name: 'Oreille des profondeurs', rule: 'Vous avez +4 en Perception quand vous écoutez ou quand vous touchez. Par contre, votre personnage est aveugle : il ne peut pas lire, ni remarquer ce qui se regarde.' },
  },
  {
    id: 'minotaur',
    name: 'Minotaure',
    category: 'sentient',
    description: 'Les Minotaures ont un corps immense et une tête de taureau. Beaucoup vivent dans les ruines du premier Empire, et ils les gardent encore.',
    lore: 'On raconte qu’ils descendent d’Alessia, la première impératrice, et d’un demi-dieu taureau qui l’aimait. L’Empire a oublié cette histoire. Il paie maintenant des chasseurs pour lui rapporter leurs cornes. Quand votre personnage arrive quelque part, les gens s’enfuient. Il a trouvé une solution : il reste assis et il parle le premier, tout doucement.',
    trait: { name: 'Charge', rule: 'Une fois par combat, si vous prenez votre élan de loin avant de frapper, vous avez +4 à votre jet de Combat au contact.' },
  },
  {
    id: 'centaur',
    name: 'Centaure',
    fem: 'Centauresse',
    category: 'sentient',
    description: 'Les Centaures sont moitié humains, moitié chevaux. Ils sont si rares que beaucoup de gens des villes n’y croient pas.',
    lore: 'Ils vivent en harde au fond des forêts de l’ouest, et ils chassent les bûcherons qui s’approchent trop. Votre personnage a quitté la sienne pour une bonne raison, à vous de la trouver. Depuis, il découvre les villes et leurs problèmes. Il a peur des escaliers, et dans les auberges, on ne sait jamais s’il faut lui donner une chambre ou une place à l’écurie.',
    trait: { name: 'Grand galop', rule: 'Vous avez +4 en Athlétisme pour courir, poursuivre quelqu’un ou vous enfuir.' },
  },
  {
    id: 'goblin',
    name: 'Gobelin',
    fem: 'Gobeline',
    category: 'sentient',
    description: 'Les Gobelins sont petits, verts et très bricoleurs. Ils vivent en tribus dans des grottes, et tout le monde les prend pour des imbéciles.',
    lore: 'Chaque tribu a un totem, un objet sacré auquel elle tient plus que tout. Quand une autre tribu le vole, c’est la guerre. Les humains, eux, chassent les Gobelins comme des rats. Les Gobelins ont donc appris à écouter aux portes pour savoir quand il faut partir. Le vôtre a passé du temps en ville. Il connaît le prix de tout ce qui se vend au marché, et il cache son argent à plusieurs endroits.',
    trait: { name: 'Fouineur', rule: 'Vous avez +4 en Crochetage pour poser un piège, le désamorcer ou le récupérer.' },
  },
  {
    id: 'ogre',
    name: 'Ogre',
    fem: 'Ogresse',
    category: 'sentient',
    description: 'Les Ogres sont énormes et très forts. Celui-ci est plutôt gentil, surtout quand il a bien mangé.',
    lore: 'Un Ogre adulte peut soulever un cheval. Des marchands l’engagent parfois pour pousser leurs chariots, et ils le paient en nourriture. Au bout d’une semaine, ils se rendent compte que ça leur coûte très cher. Comme les gens croient les Ogres bêtes, ils parlent au vôtre lentement et très fort. Il les laisse faire. Du coup, on ne se méfie pas de lui, et il entend beaucoup de secrets.',
    trait: { name: 'Force de carrier', rule: 'Vous avez +4 en Athlétisme pour soulever, pousser, retenir ou casser quelque chose.' },
  },
  {
    id: 'riekling',
    name: 'Riekling',
    category: 'sentient',
    description: 'Les Rieklings sont de petits chasseurs à la peau bleue. Ils viennent de Solstheim, une île de neige au nord-est, où ils montent des sangliers.',
    lore: 'Ils ramassent tout ce que les humains perdent, et comme ils ne savent pas à quoi ça sert, ils inventent. Une fourchette, par exemple, fait un très bon peigne. Ils vivent toujours en groupe, et ils sont beaucoup plus courageux à dix que tout seuls. Le vôtre a perdu sa tribu. Il va vite décider que les autres personnages sont la nouvelle.',
    trait: { name: 'Esprit de meute', rule: 'Une fois par scène, quand un allié vous aide, vous avez +4 au lieu de +2.' },
  },
  {
    id: 'harpy',
    name: 'Harpie',
    category: 'sentient',
    description: 'Les Harpies sont des créatures avec des ailes et des serres. D’habitude, elles vivent entre sœurs dans les falaises.',
    lore: 'Les bergers ne les aiment pas. Dès qu’il manque une brebis, ils accusent les Harpies, même quand elles n’y sont pour rien. Très peu de gens ont vu un de leurs nids de près, parce qu’il faut escalader la falaise. Votre personnage vit maintenant avec les gens d’en bas. Il dort mal sous un toit, alors il finit souvent la nuit sur le rebord de la fenêtre.',
    trait: { name: 'Ailes', rule: 'Vous avez +4 en Athlétisme pour planer, amortir une chute ou monter vous percher quelque part. Vos ailes ne peuvent porter que vous, sans rien de lourd.' },
  },
  {
    id: 'lamia',
    name: 'Lamie',
    category: 'sentient',
    description: 'Les Lamies ont un buste humain et un long corps de serpent. Elles vivent près de l’eau, dans de vieilles ruines.',
    lore: 'La plupart jettent des sorts à tous ceux qui s’approchent, et les pêcheurs ont appris à passer ailleurs. Quelques-unes préfèrent faire du commerce. Elles ont une très bonne mémoire, et elles reconnaissent un visage des années plus tard. Votre personnage a appris la langue des humains. Il lui reste à comprendre leurs habitudes. Les chaises, par exemple, ne sont vraiment pas faites pour lui.',
    trait: { name: 'Étreinte', rule: 'Vous avez +4 en Combat au contact pour attraper quelqu’un et l’empêcher de bouger.' },
  },
  {
    id: 'dreugh',
    name: 'Dreugh',
    category: 'sentient',
    description: 'Les Dreughs vivent au fond de la mer. Ils ont une carapace et des tentacules, et ils détestent les longues marches.',
    lore: 'Un vieux livre raconte qu’ils ont gouverné le monde, bien avant tous les autres peuples. Quand on leur en parle, ils changent de sujet. Votre personnage peut respirer à l’air libre, mais il a souvent envie de se baigner, et il cherche une rivière à chaque étape. Il y a aussi un sujet délicat : les humains fabriquent des armures avec des carapaces de Dreugh. Il en croise parfois une sur le dos d’un soldat.',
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
    { id: 'colovian', name: 'Colovien', fem: 'Colovienne', description: 'La Colovie, c’est l’ouest de Cyrodiil. On y trouve des fermes, des vignes et des villes comme Kvatch, Skingrad ou Anvil. Les gens y sont fermiers l’été et soldats l’hiver. Ils parlent peu, et ils n’oublient pas ce que vous leur avez promis.' },
    { id: 'nibenese', name: 'Nibénien', fem: 'Nibénienne', description: 'Votre famille vit dans l’est de Cyrodiil, le long d’un grand fleuve, le Niben. C’est la région des marchands. On y aime la soie, les tatouages et les vieilles religions un peu bizarres. À table, on parle toujours d’argent.' },
  ],
  breton: [
    { id: 'breton', name: 'De Hauteroche', description: 'Vous venez d’un des petits royaumes de Hauteroche, par exemple Daguefilante, Haltevoie ou Camlorn. On vous a appris à saluer un duc correctement. Vous savez aussi que les titres de chevalier s’achètent, et combien ils coûtent.' },
    { id: 'reachman', name: 'Crevassais', fem: 'Crevassaise', description: 'Vous venez d’un clan de la Crevasse, une région de montagnes entre Bordeciel et Hauteroche. Ces clans ont leurs propres croyances. Ils prient de vieux esprits et Hircine, un prince démon, le maître de la chasse. L’Empire et les Nordiques les prennent tous pour des rebelles.' },
  ],
  redguard: [
    { id: 'crown', name: 'Couronne', description: 'Les Couronnes sont un des deux grands partis de Lenclume. Ces familles descendent des nobles de Yokuda, le continent englouti d’où viennent tous les Rougegardes. Elles gardent les vieux dieux et elles détestent l’Empire. Pour elles, une affaire grave se règle encore en duel.' },
    { id: 'forebear', name: 'Aïeul', fem: 'Aïeule', description: 'Les Aïeux sont un des deux grands partis de Lenclume. Ces familles descendent des premiers guerriers rougegardes qui ont débarqué dans le pays. Elles tiennent des ports comme Sentinelle et elles font du commerce avec l’Empire. L’autre parti, les Couronnes, les traite de vendus à cause de ça.' },
  ],
  dunmer: [
    { id: 'house', name: 'Des Grandes Maisons', description: 'Votre famille est au service d’une Grande Maison, une de ces vieilles familles qui dirigent Morrowind. Choisissez entre Redoran, Telvanni, Indoril, Dres et Sadras. La Maison vous a donné un nom et un métier. Vous avez aussi hérité de ses ennemis. Autrefois, certaines Maisons avaient des esclaves argoniens, et les Argoniens s’en souviennent.' },
    { id: 'ashlander', name: 'Cendrais', fem: 'Cendraise', description: 'Les Cendrais sont les nomades de Morrowind. Ils vivent sous la tente, dans les plaines de cendre autour du volcan. Ils prient trois princes daedriques, Azura, Boethia et Mephala. Les prêtres des villes ont longtemps voulu le leur interdire, et ils n’ont jamais obéi.' },
  ],
  khajiit: [
    { id: 'cathay', name: 'Cathay', description: 'Vous avez la taille d’un humain, en plus costaud. C’est une des formes les plus courantes, et on en voit dans toutes les caravanes. Le jour de votre naissance, la grande lune, Masser, était croissante et la petite, Secunda, était pleine.' },
    { id: 'cathay-raht', name: 'Cathay-raht', description: 'Les Cathay-raht ressemblent aux Cathays, la forme la plus courante, en plus grand et en plus fort. Les Impériaux les appellent « hommes-jaguars ». On vous propose souvent de vous battre pour de l’argent. Le jour de votre naissance, les deux lunes, Masser et Secunda, étaient croissantes.' },
    { id: 'suthay', name: 'Suthay', description: 'Vous avez un corps mince et rapide, et vous marchez sur la pointe des pattes. Les gens ne vous entendent pas arriver, et ça les fait sursauter. Le jour de votre naissance, les deux lunes, Masser et Secunda, étaient nouvelles, c’est-à-dire qu’on ne les voyait pas.' },
    { id: 'suthay-raht', name: 'Suthay-raht', description: 'Les Suthay-raht ressemblent aux Suthays, qui sont minces et rapides, en un peu plus grand. Vous sautez très haut, et vous pouvez monter sur un toit d’un bond. Il y en a beaucoup en Morrowind, le pays des Elfes noirs. Le jour de votre naissance, la grande lune, Masser, était nouvelle et la petite, Secunda, était décroissante.' },
    { id: 'ohmes', name: 'Ohmes', description: 'Vous ressemblez tellement à un Elfe des bois qu’on se trompe tout le temps. Beaucoup d’Ohmes se font tatouer le visage pour qu’on arrête de leur poser la question. Le jour de votre naissance, la grande lune, Masser, était nouvelle et la petite, Secunda, était pleine.' },
    { id: 'ohmes-raht', name: 'Ohmes-raht', description: 'Vous ressemblez beaucoup à un humain, avec un pelage très court et une queue. Les étrangers vous parlent plus facilement qu’aux autres Khajiits, alors on vous envoie souvent négocier. Le jour de votre naissance, la grande lune, Masser, était nouvelle et la petite, Secunda, était croissante.' },
    { id: 'tojay', name: 'Tojay', description: 'Votre famille vit dans les marais et les jungles du sud d’Elsweyr. Les savants n’y vont presque jamais, et ce qu’ils écrivent sur vous est souvent faux. Décidez avec votre MJ à quoi vous ressemblez. Le jour de votre naissance, la grande lune, Masser, était croissante et la petite, Secunda, était nouvelle.' },
    { id: 'tojay-raht', name: 'Tojay-raht', description: 'Vous venez des marais du sud d’Elsweyr, comme les Tojays. Les Tojay-raht sont plus grands qu’eux. C’est à peu près tout ce que les savants savent de vous. Décidez du reste avec votre MJ. Le jour de votre naissance, la grande lune, Masser, était croissante et la petite, Secunda, était décroissante.' },
    { id: 'dagi', name: 'Dagi', description: 'Vous avez un petit corps léger, et vous avez grandi dans les arbres de la forêt de Tenmar, au sud d’Elsweyr. Les Dagis apprennent la magie facilement. Le jour de votre naissance, la grande lune, Masser, était décroissante et la petite, Secunda, était nouvelle.' },
    { id: 'dagi-raht', name: 'Dagi-raht', description: 'Les Dagi-raht sont à peine plus grands que les Dagis, leurs cousins. Comme eux, vous avez grandi dans les arbres de la forêt de Tenmar, au sud d’Elsweyr, et vous apprenez la magie facilement. Le jour de votre naissance, les deux lunes, Masser et Secunda, étaient décroissantes.' },
    { id: 'alfiq', name: 'Alfiq', description: 'Vous ressemblez à un chat de maison. Vous comprenez tout ce qu’on dit et vous pouvez lancer des sorts, mais les gens ne s’en doutent pas. Ils vous grattent la tête sans demander. Voyez avec votre MJ comment vous parlez et comment vous vous battez. Le jour de votre naissance, la grande lune, Masser, était décroissante et la petite, Secunda, était pleine.' },
    { id: 'alfiq-raht', name: 'Alfiq-raht', description: 'Les Alfiq-raht ressemblent à des chats de maison, comme les Alfiqs, en un peu plus gros. Personne ne voit la différence, et ça vous agace. Voyez avec votre MJ comment vous parlez et comment vous vous battez. Le jour de votre naissance, la grande lune, Masser, était décroissante et la petite, Secunda, était croissante.' },
    { id: 'pahmar', name: 'Pahmar', description: 'Vous ressemblez à un tigre, avec de très larges épaules. On vous engage souvent comme garde du corps. Le jour de votre naissance, la grande lune, Masser, était pleine et la petite, Secunda, était nouvelle.' },
    { id: 'pahmar-raht', name: 'Pahmar-raht', description: 'Les Pahmar-raht ressemblent à des tigres, comme les Pahmars, en encore plus gros. Si on vous demande de garder une porte, il suffit de vous asseoir devant. Le jour de votre naissance, la grande lune, Masser, était pleine et la petite, Secunda, était décroissante.' },
    { id: 'senche', name: 'Senche', description: 'Vous marchez à quatre pattes et vous avez la taille d’un grand fauve. Vous pouvez porter quelqu’un sur votre dos. Vous le faites pour vos amis, et pour les autres s’ils paient. Le jour de votre naissance, les deux lunes, Masser et Secunda, étaient pleines.' },
    { id: 'senche-raht', name: 'Senche-raht', description: 'Vous marchez à quatre pattes. Vous avez la taille d’un cheval, en beaucoup plus lourd, et des guerriers vous montent parfois au combat. Voyez avec votre MJ comment vous passerez les portes. Le jour de votre naissance, la grande lune, Masser, était pleine et la petite, Secunda, était croissante.' },
  ],
  orsimer: [
    { id: 'stronghold', name: 'D’une forteresse', description: 'Votre clan vit à l’écart, dans un village entouré d’une palissade. Il suit les règles de Malacath, le dieu des Orques. Le chef commande tout le monde, mais il évite de fâcher la forgeronne. Pour entrer dans un clan comme celui-là, il faut y être né ou lui avoir rendu un très grand service.' },
    { id: 'orsinium', name: 'D’Orsinium', description: 'Vous venez d’Orsinium, la grande ville des Orques, qui a été détruite et reconstruite plusieurs fois. Vous avez l’habitude des rues pleines de monde, des marchands et des avocats. Il y a toujours une forge qui fait du bruit à côté.' },
  ],
  argonian: [
    { id: 'saxhleel', name: 'Saxhleel', description: 'C’est la forme la plus courante chez les Argoniens qui voyagent. Vous avez grandi près d’un Hist, un des grands arbres du Marais noir, et il vous parlait. Depuis votre départ, vous ne l’entendez plus, et ça vous manque.' },
    { id: 'lukiul', name: 'Lukiul', description: '« Lukiul » veut dire « assimilé ». Vous avez grandi loin du Marais noir, dans une ville ou une ferme de l’Empire, et les arbres Hist ne vous ont jamais parlé. Les autres Argoniens le devinent tout de suite, rien qu’à votre façon de marcher.' },
    { id: 'naga', name: 'Naga', description: 'Vous dépassez deux mètres et vous avez une énorme gueule pleine de crocs. Les Nagas passent pour des brigands. Dans la rue, les gens s’écartent, même quand vous allez juste acheter du pain.' },
    { id: 'agaceph', name: 'Agaceph', description: 'Vous avez le museau fin, des couleurs vives et une longue queue. Votre tribu vit au cœur du Marais noir, là où les étrangers ne vont presque jamais. Presque tout ce que vous voyez dehors est nouveau pour vous.' },
    { id: 'paatru', name: 'Paatru', description: 'Vous avez un corps large et trapu, et on vous compare souvent à un crapaud. Les Paatrus sont des gens calmes. Ils demandent surtout qu’on les laisse tranquilles dans leur étang.' },
    { id: 'sarpa', name: 'Sarpa', description: 'Vous avez des ailes, ce qui est très rare chez les Argoniens. Elles ralentissent une chute, mais elles ne vous permettent pas de voler. Attendez-vous à ce que tout le monde vous demande d’essayer.' },
    { id: 'xal_krona', name: 'Xal-Krona', description: 'Vous êtes un vrai géant. Même chez les Argoniens, la plupart des gens croient que votre tribu est une légende. Mettez-vous d’accord avec votre MJ sur votre taille exacte, parce qu’il faudra bien passer les portes.' },
    { id: 'hapsleet', name: 'Hapsleet', description: 'Votre tribu vit au fond du Marais noir et personne ne la connaît. Même les livres n’en disent presque rien. Vous pouvez donc inventer ses coutumes avec votre MJ.' },
  ],
  altmer: [],
  bosmer: [
    { id: 'bosmer', name: 'De Val-Boisé', description: 'Vous avez grandi dans la forêt, dans une maison qui est un arbre vivant. Vous respectez le Pacte vert, la vieille promesse de votre peuple : vous mangez de la viande et vous ne coupez jamais une branche. Vous connaissez aussi par cœur les histoires du conteur de votre village.' },
    { id: 'vinedusk', name: 'Éclaireur Vinedusk', fem: 'Éclaireuse Vinedusk', description: 'Les éclaireurs Vinedusk surveillent les bords de la forêt de Val-Boisé. Leurs patrouilles les emmènent souvent dehors, et là, il n’y a parfois que du pain à manger. Normalement, le Pacte vert, la vieille promesse de votre peuple, leur interdit de toucher aux plantes de la forêt. Chacun s’arrange comme il peut avec cette règle.' },
  ],
  nord: [
    { id: 'nord', name: 'De Bordeciel', description: 'Vous venez d’une des grandes villes de Bordeciel, comme Blancherive, Vendeaume ou Faillaise, ou d’un village des environs. Là-bas, tout le monde se connaît. Si vous avez fait une bêtise dans votre jeunesse, on vous en parle encore vingt ans après.' },
    { id: 'skaal', name: 'Skaal', description: 'Les Skaals sont les habitants d’un petit village, au nord de l’île de Solstheim. Ils prient un seul dieu, le Créateur, et ils font très attention à la nature. Ils ne coupent jamais un arbre de trop. Leur chamane écoute le vent avant de prendre une décision.' },
  ],
  maormer: [
    { id: 'maormer', name: 'De Pyandonea', description: 'Vous avez la peau pâle ou bleutée et les yeux blancs. Vous avez grandi sur un navire. Quand le sol ne bouge pas, vous dormez mal.' },
    { id: 'leviathan', name: 'Léviathan', description: 'Vous avez des écailles, et vous dépassez les Nordiques d’une bonne tête. Sur un navire, les capitaines vous placent à l’avant, bien en vue. En général, l’équipage d’en face se rend tout de suite.' },
  ],
  sload: [
    { id: 'sload', name: 'De Thras', description: 'Vous venez des îles de Thras et vous avez atteint votre taille adulte, donc vous êtes énorme. Vous parlez si lentement que les gens finissent vos phrases à votre place. Ils se trompent souvent.' },
    { id: 'sea_sload', name: 'Sload des mers', description: 'Vous venez du fond de la mer, et marcher sur la terre ferme vous épuise. Il faut mouiller votre peau tous les jours. Pensez-y avant de traverser un désert.' },
  ],
  imga: [
    { id: 'imga', name: 'De bonne société', description: 'Vous portez une perruque et de la poudre, et vous dites à tout le monde que vous êtes baron. Personne n’a jamais pu vérifier. Vous connaissez les bonnes manières des Hauts-Elfes mieux que la plupart d’entre eux.' },
    { id: 'imga_wild', name: 'Des bois', description: 'Votre famille vit dans les arbres et n’a jamais compris à quoi servait une perruque. Vos cousins de la ville, qui imitent les Hauts-Elfes, vous font beaucoup rire. Vous les aimez bien quand même.' },
  ],
  ayleid: [
    { id: 'ayleid', name: 'De sang pur', description: 'Dans votre famille, tout le monde descend des Ayléides, et on se cache depuis des siècles. À la maison, vous parlez encore leur vieille langue. Dehors, il ne faut surtout pas qu’on vous entende.' },
    { id: 'ayleid_blood', name: 'De sang mêlé', description: 'Vos parents étaient des gens ordinaires. Un jour, une très vieille porte s’est ouverte toute seule devant vous, dans une ruine. Vous avez posé des questions, et vous avez compris que vous aviez un ancêtre ayléide.' },
  ],
  tsaesci: [
    { id: 'serpent', name: 'Serpent', description: 'Vous avez des écailles et des pupilles de serpent. Vous vivez bien plus longtemps que les humains, alors vous mentez sur votre âge. En public, vous gardez votre capuche, même en plein été.' },
    { id: 'assimilated', name: 'Sang dilué', description: 'Vous avez l’air humain. Vos ancêtres tsaescis ont servi un empereur, il y a très longtemps, puis ils se sont mariés avec des gens du pays. Il vous reste une souplesse étonnante et un vieux sabre. Votre grand-mère n’a jamais voulu vous dire d’où il venait.' },
  ],
  minotaur: [
    { id: 'civilized', name: 'Des villes', description: 'Vous avez travaillé chez les humains, comme garde ou comme porteur. Vous savez signer votre nom. Vous passez les portes de biais, à cause de vos cornes, et vous n’y pensez même plus.' },
    { id: 'wild', name: 'Des ruines', description: 'Votre famille garde la même ruine depuis des siècles. Un empereur le lui avait demandé, et son Empire n’existe plus depuis longtemps. Personne n’est jamais venu vous dire que vous pouviez arrêter.' },
  ],
  falmer_corrupted: [
    { id: 'feral', name: 'Des galeries', description: 'Vous avez grandi sous la terre, dans une tribu qui élève des chaurus, de gros insectes. Là-bas, on parle avec les mains et en claquant la langue. La langue d’en haut, vous l’avez apprise en écoutant les gens.' },
    { id: 'awakened', name: 'Éveillé', fem: 'Éveillée', description: 'Vous avez des souvenirs qui ne sont pas à vous. Vous revoyez souvent une chapelle toute blanche, et vous entendez une chanson. Ce sont peut-être les souvenirs de vos ancêtres, du temps où ils voyaient encore. Vous voyagez pour le savoir.' },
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
  { id: 'ranged-combat', name: 'Archerie', category: 'combat', description: 'Vous tirez à l’arc ou à l’arbalète, ou vous lancez un couteau.' },
  { id: 'defense', name: 'Défense', category: 'combat', description: 'Vous arrêtez les coups avec votre arme ou votre bouclier, même en armure lourde.' },
  { id: 'athletics', name: 'Athlétisme', category: 'combat', description: 'Vous courez, vous grimpez, vous nagez, et vous esquivez les coups.' },
  { id: 'survival', name: 'Survie', category: 'combat', description: 'Vous suivez une piste, vous chassez, vous trouvez votre chemin et vous savez faire un bandage.' },
  { id: 'stealth', name: 'Furtivité', category: 'ruse', description: 'Vous vous cachez, vous marchez sans bruit, et vous pouvez attaquer par surprise.' },
  { id: 'lockpicking', name: 'Crochetage', category: 'ruse', description: 'Vous ouvrez une serrure sans la clé. Vous savez aussi désamorcer ou poser un piège.' },
  { id: 'pickpocket', name: 'Vol à la tire', category: 'ruse', description: 'Vous prenez un objet dans une poche ou vous en échangez deux sans que personne ne le voie.' },
  { id: 'speech', name: 'Discours', category: 'ruse', description: 'Vous savez convaincre, négocier, mentir ou faire peur.' },
  { id: 'perception', name: 'Perception', category: 'ruse', description: 'Vous remarquez un piège, une embuscade ou quelqu’un qui ment. Ça sert à toutes les séances.' },
  { id: 'destruction', name: 'Destruction', category: 'magie', description: 'Vous attaquez avec du feu, du givre ou de la foudre.' },
  { id: 'restoration', name: 'Guérison', category: 'magie', description: 'Vous refermez les plaies, vous soignez un poison et vous repoussez les morts-vivants.' },
  { id: 'illusion', name: 'Illusion', category: 'magie', description: 'Vous trompez les gens. Vous pouvez les calmer, leur faire peur, étouffer un bruit ou devenir invisible.' },
  { id: 'conjuration', name: 'Conjuration', category: 'magie', description: 'Vous faites apparaître une arme ou une créature qui se bat pour vous. Vous pouvez aussi parler aux morts.' },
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
  { id: 'warrior', name: 'Guerrier', fem: 'Guerrière', description: 'Vous savez vous battre avec une arme et une armure, et vous protégez les autres. Vous avez appris ça dans une troupe de soldats, avec un sergent qui criait et une paie qui arrivait toujours en retard.', core: ['melee-combat', 'defense', 'athletics'], side: ['survival', 'ranged-combat', 'perception'] },
  { id: 'barbarian', name: 'Barbare', description: 'Vous vous battez très bien et vous savez vivre dehors. Personne ne vous a donné de leçon. Vous avez appris tout ça dans la nature, contre des bêtes et contre des brigands.', core: ['survival', 'melee-combat', 'athletics'], side: ['ranged-combat', 'defense', 'perception'] },
  { id: 'knight', name: 'Chevalier', fem: 'Chevalière', description: 'Vous portez l’armure, vous protégez les autres et vous savez parler aux gens importants. Vous refusez de tricher, même pour gagner, et ça vous a déjà coûté cher.', core: ['defense', 'melee-combat', 'speech'], side: ['athletics', 'restoration', 'perception'] },
  { id: 'crusader', name: 'Croisé', fem: 'Croisée', description: 'Vous vous battez pour les dieux, et vous y croyez vraiment. Vous savez aussi soigner. Quand un ami tombe, vous posez votre arme et vous vous occupez de lui.', core: ['restoration', 'melee-combat', 'defense'], side: ['destruction', 'athletics', 'speech'] },
  { id: 'archer', name: 'Archer', fem: 'Archère', description: 'Vous attaquez de loin, avec un arc ou une arbalète. Quand un ennemi s’approche trop, vous courez vous mettre à un meilleur endroit et vous recommencez.', core: ['ranged-combat', 'athletics', 'perception'], side: ['survival', 'stealth', 'melee-combat'] },
  { id: 'scout', name: 'Éclaireur', fem: 'Éclaireuse', description: 'Vous partez devant le groupe, sans bruit, pour voir ce qui l’attend. Puis vous revenez dire aux autres combien il y a d’ennemis et par où passer.', core: ['survival', 'perception', 'stealth'], side: ['ranged-combat', 'athletics', 'melee-combat'] },
  { id: 'monk', name: 'Moine', fem: 'Moniale', description: 'Vous savez vous battre à mains nues et vous déplacer sans bruit. On vous a appris tout ça dans un monastère, en même temps que la patience.', core: ['melee-combat', 'stealth', 'athletics'], side: ['defense', 'restoration', 'perception'] },
  { id: 'assassin', name: 'Assassin', fem: 'Assassine', description: 'Vous savez vous approcher de quelqu’un sans vous faire voir et le frapper par surprise. Quand tout se passe bien, un seul coup suffit.', core: ['stealth', 'ranged-combat', 'melee-combat'], side: ['lockpicking', 'athletics', 'perception'] },
  { id: 'thief', name: 'Voleur', fem: 'Voleuse', description: 'Vous savez ouvrir les serrures, vider les poches et marcher sans bruit. Quand vous entrez quelque part, vous voyez tout de suite ce qui vaut cher.', core: ['lockpicking', 'stealth', 'pickpocket'], side: ['perception', 'athletics', 'speech'] },
  { id: 'acrobat', name: 'Acrobate', description: 'Vous courez, vous grimpez et vous sautez mieux que tout le monde. Vous passez souvent par les toits, parce que les gardes lèvent rarement la tête. Vous avez aussi les mains très rapides.', core: ['athletics', 'stealth', 'pickpocket'], side: ['ranged-combat', 'perception', 'lockpicking'] },
  { id: 'rogue', name: 'Roublard', fem: 'Roublarde', description: 'Quand vous avez un problème, vous essayez d’abord de parler. Si ça ne marche pas, vous trichez. Et si quelqu’un s’en aperçoit, vous savez aussi vous battre.', core: ['speech', 'melee-combat', 'pickpocket'], side: ['defense', 'athletics', 'stealth'] },
  { id: 'agent', name: 'Espion', fem: 'Espionne', description: 'Vous savez mentir, vous cacher et vous faire passer pour quelqu’un d’autre. Des gens vous paient pour découvrir des secrets. Si on vous attrape, ils diront qu’ils ne vous connaissent pas.', core: ['speech', 'stealth', 'illusion'], side: ['lockpicking', 'melee-combat', 'pickpocket'] },
  { id: 'bard', name: 'Barde', description: 'Vous connaissez cent histoires et autant de chansons, et vous sentez tout de suite l’humeur d’une salle. Les gens vous aiment bien. Au bout de la troisième chanson, ils vous racontent leur vie.', core: ['speech', 'illusion', 'perception'], side: ['restoration', 'melee-combat', 'survival'] },
  { id: 'pilgrim', name: 'Pèlerin', fem: 'Pèlerine', description: 'Vous voyagez à pied depuis longtemps. Vous savez faire du feu sous la pluie, soigner un malade et parler à n’importe qui.', core: ['survival', 'speech', 'restoration'], side: ['perception', 'ranged-combat', 'athletics'] },
  { id: 'healer', name: 'Guérisseur', fem: 'Guérisseuse', description: 'Vous soignez les gens, avec la magie et sans leur demander leur nom. Ça vous a déjà attiré des ennuis, et vous le referez.', core: ['restoration', 'speech', 'alteration'], side: ['perception', 'survival', 'illusion'] },
  { id: 'mage', name: 'Mage', description: 'Vous connaissez plusieurs sortes de magie, pour attaquer, pour soigner et pour vous protéger. Vous avez appris dans les livres. Ensuite, vous avez essayé tout ce qu’ils déconseillaient.', core: ['destruction', 'restoration', 'alteration'], side: ['conjuration', 'illusion', 'perception'] },
  { id: 'sorcerer', name: 'Sorcier', fem: 'Sorcière', description: 'Vous faites venir des créatures d’un autre monde et vous leur demandez de vous aider. Il faut bien choisir ses mots avec elles, et vous l’avez appris à vos dépens.', core: ['conjuration', 'illusion', 'destruction'], side: ['alteration', 'perception', 'defense'] },
  { id: 'battlemage', name: 'Mage de guerre', description: 'Vous portez une armure et vous lancez vos sorts en plein milieu de la bataille. Les autres soldats sont contents de vous avoir avec eux, mais ils évitent de rester trop près.', core: ['destruction', 'conjuration', 'defense'], side: ['melee-combat', 'alteration', 'athletics'] },
  { id: 'spellsword', name: 'Lame-sorcière', description: 'Vous vous battez avec une épée dans une main et un sort dans l’autre. Des gens vous paient pour ça. En général, vous ne restez pas longtemps chez le même patron.', core: ['melee-combat', 'destruction', 'alteration'], side: ['defense', 'restoration', 'athletics'] },
  { id: 'nightblade', name: 'Lame noire', description: 'Vous entrez et vous sortez sans vous faire voir. Si quelqu’un vous croise quand même, votre magie lui embrouille la tête, et il ne se rappelle plus votre visage.', core: ['illusion', 'stealth', 'melee-combat'], side: ['alteration', 'destruction', 'lockpicking'] },
  { id: 'witchhunter', name: 'Chasseur de sorcières', fem: 'Chasseuse de sorcières', description: 'Vous poursuivez les nécromanciens, c’est-à-dire les mages qui réveillent les morts. Vous avez étudié leur magie pour mieux les combattre, et vous préférez les attaquer de loin.', core: ['ranged-combat', 'conjuration', 'restoration'], side: ['perception', 'survival', 'alteration'] },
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
  warrior: { weapon: 'Épée de soldat, avec le numéro effacé', weaponType: 'one-hand', item: 'Pierre à aiguiser', keepsake: 'Le gobelet d’un ami soldat' },
  barbarian: { weapon: 'Hache de bûcheron à long manche', weaponType: 'two-hands', item: 'Peau d’ours pour dormir au chaud', keepsake: 'Une dent du loup qui a failli vous tuer' },
  knight: { weapon: 'Épée de famille au pommeau gravé', weaponType: 'one-hand', item: 'Sceau et cire pour fermer vos lettres', keepsake: 'Le gant de quelqu’un que vous n’avez jamais revu' },
  crusader: { weapon: 'Masse bénie par des prêtres', weaponType: 'one-hand', item: 'Bandages, aiguille et fil pour recoudre une plaie', keepsake: 'La liste des morts pour qui vous priez' },
  archer: { weapon: 'Arc court en bois d’if', weaponType: 'bow', item: 'Douze flèches et une corde de rechange', keepsake: 'La pointe de votre première flèche' },
  scout: { weapon: 'Arc de chasse', weaponType: 'bow', item: 'Carte des sentiers dessinée à la main', keepsake: 'Le sifflet de votre ancien chef de patrouille' },
  monk: { weapon: 'Bâton de marche au bout ferré', weaponType: 'two-hands', item: 'Sandales de corde', keepsake: 'Un caillou ramassé dans le jardin du monastère' },
  assassin: { weapon: 'Dague noircie pour ne pas briller', weaponType: 'light', item: 'Fiole de poison vide', keepsake: 'Le seul contrat que vous avez refusé' },
  thief: { weapon: 'Couteau à lame courte', weaponType: 'light', item: 'Outils pour crocheter les serrures', keepsake: 'La première clé que vous avez volée' },
  acrobat: { weapon: 'Couteau de jongleur', weaponType: 'light', item: 'Corde fine de quinze mètres', keepsake: 'Un ruban du costume de votre ancienne troupe' },
  rogue: { weapon: 'Rapière que vous n’avez pas fini de payer', weaponType: 'one-hand', item: 'Paire de dés truqués', keepsake: 'La lettre d’un ami à qui vous devez de l’argent' },
  agent: { weapon: 'Petit poignard caché dans une botte', weaponType: 'light', item: 'Trois sauf-conduits à trois noms différents', keepsake: 'La moitié d’une pièce, et quelqu’un a l’autre moitié' },
  bard: { weapon: 'Épée de théâtre que vous avez fait aiguiser', weaponType: 'one-hand', item: 'Luth auquel il manque une corde', keepsake: 'Le brouillon d’une chanson interdite' },
  pilgrim: { weapon: 'Long bâton de pèlerin', weaponType: 'two-hands', item: 'De quoi allumer un feu, dans une boîte en fer', keepsake: 'Un sachet de terre de chez vous' },
  healer: { weapon: 'Couteau pour couper les herbes', weaponType: 'light', item: 'Sacoche de plantes séchées', keepsake: 'Le dessin d’un enfant que vous avez soigné' },
  mage: { weapon: 'Bâton en bois de frêne', weaponType: 'two-hands', item: 'Carnet de sorts taché d’encre', keepsake: 'La lettre de renvoi de votre école' },
  sorcerer: { weapon: 'Dague de cérémonie ébréchée', weaponType: 'light', item: 'Craie, sel et bougies pour vos rituels', keepsake: 'La bague du premier mort que vous avez rappelé' },
  battlemage: { weapon: 'Masse de guerre', weaponType: 'one-hand', item: 'Pierre d’âme vide, un cristal pour enchanter les objets', keepsake: 'L’insigne à moitié fondu de votre ancienne troupe' },
  spellsword: { weapon: 'Sabre à la lame gravée de signes magiques', weaponType: 'one-hand', item: 'Votre dernier contrat de mercenaire', keepsake: 'Le foulard de votre ancien régiment' },
  nightblade: { weapon: 'Lame courte qui ne brille pas', weaponType: 'light', item: 'Gants de velours noir', keepsake: 'Le portrait de quelqu’un qui ne se souvient plus de vous' },
  witchhunter: { weapon: 'Arbalète avec des carreaux en argent', weaponType: 'bow', item: 'Livre de prières plein de notes', keepsake: 'L’amulette de quelqu’un que vous n’avez pas pu sauver' },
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
  imperial: '{Nom} a grandi en Cyrodiil, la province au centre de l’Empire, dans un bourg où il y avait une caserne. Presque tout le monde travaillait pour les soldats. Enfant, {il} leur portait le pain et connaissait chacun par son prénom. Un jour, l’armée a déplacé la caserne. Il n’y avait plus de travail et les gens sont partis les uns après les autres. {Il} a fini par partir aussi.',
  breton: '{Nom} a grandi à Haltevoie, une grande ville de Hauteroche, le pays des Bretons. Sa famille était en procès avec tous ses voisins et ne parlait que d’héritage. Un matin, {il} en a eu assez. {Il} a emprunté un peu d’argent à une tante et a pris la route de Cyrodiil, la province au centre de l’Empire.',
  nord: '{Nom} vient de Blancherive, une ville de Bordeciel, le pays des Nordiques. Un soir, sa famille s’est disputée à propos de Talos, un dieu que l’Empire a interdit de prier. Les uns voulaient obéir et les autres non, et ils se sont dit des choses terribles. Le lendemain, {il} a fait son sac et a passé les montagnes vers le sud, le temps que tout le monde se calme.',
  redguard: '{Nom} vient d’un village de Lenclume, le pays des Rougegardes. Les anciens y racontent encore comment ils ont chassé l’armée des Hauts-Elfes, sans l’aide de l’Empire. Mais il n’y avait plus de travail dans la région, et {il} a décidé de passer la frontière pour gagner sa vie dans l’Empire. Depuis ce jour-là, sa mère ne lui parle plus.',
  dunmer: '{Nom} vient de Morrowind, le pays des Elfes noirs. Le grand volcan du pays a détruit la maison de sa famille. Après des années chez des cousins, {il} a pris un bateau vers l’ouest, avec les cendres de ses ancêtres dans une petite urne. Dans l’Empire, personne n’arrive à prononcer son nom.',
  khajiit: '{Nom} a passé son enfance dans une caravane de marchands khajiits, à voyager à l’arrière d’un chariot. Aux portes des villes, les gardes fouillaient toujours leurs sacs et laissaient passer les autres. Un hiver, la caravane est repartie vers Elsweyr, le pays des Khajiits. {Il} avait envie de voir autre chose et a choisi de rester dans l’Empire.',
  altmer: '{Nom} a grandi dans l’Archipel de l’Automne, le pays des Hauts-Elfes. Ses professeurs lui promettaient un bel avenir. Un jour, le Thalmor, le parti qui gouverne là-bas, lui a demandé de dénoncer un ami. {Nom} a refusé, et il a fallu s’enfuir la nuit même. Depuis, {il} vit dans l’Empire, où les gens se taisent quand ils entendent son accent.',
  bosmer: '{Nom} a grandi à Val-Boisé, la forêt des Elfes des bois, dans un village construit en haut des arbres. Un jour, des soldats hauts-elfes sont venus chercher des jeunes pour leur armée, de force. {Il} a pris son arc et a couru jusqu’à la frontière. Aujourd’hui, {il} vit dans l’Empire, et le plus difficile est de trouver un repas sans légumes.',
  orsimer: '{Nom} a grandi dans un clan d’Orques, en montagne, et a appris à forger avant d’apprendre à lire. Un hiver, il n’y a plus eu assez à manger pour tout le monde. {Il} a donc pris la route pour chercher du travail dans l’Empire. {Il} espérait trouver une place dans une forge, mais on lui a surtout demandé de porter des caisses.',
  argonian: '{Nom} vient du Marais noir, le pays des Argoniens. Là-bas, de très vieux arbres veillent sur les villages et parlent aux habitants. Un jour, l’arbre de son village lui a demandé de partir, sans dire pourquoi. {Il} a obéi. De port en port, {il} a remonté le fleuve jusque dans l’Empire, en plongeant pour les gens qui avaient perdu quelque chose au fond de l’eau. {Il} ne sait toujours pas pourquoi l’arbre voulait ce voyage.',
  maormer: '{Nom} servait sur un navire de Pyandonea, le pays des elfes des mers. Le navire s’est brisé pendant une tempête, près des côtes de l’Empire. Des pêcheurs lui ont donné une couverture et une place près du feu, puis ils ont remarqué ses yeux tout blancs. Comme son peuple a une réputation de pirates, {il} raconte depuis à tout le monde que sa famille vient d’une petite île que personne ne connaît.',
  sload: '{Nom} a quitté les îles de Thras, le pays des Sloads, pour régler une affaire dans l’Empire. Ça devait prendre un mois, et ça a duré des années. Entre-temps, {il} a pris goût à ce pays où tout le monde court dans tous les sens. Les douaniers, eux, lisent toujours ses papiers deux fois.',
  imga: '{Nom} a grandi à Val-Boisé, la forêt des Elfes des bois, dans un village où tout le monde admirait les Hauts-Elfes. Un jour, un seigneur haut-elfe lui a écrit une lettre très aimable pour l’inviter. Tout le village a fêté son départ. Mais à son arrivée, le seigneur ne se souvenait plus de rien et a fait fermer la porte. {Nom} n’a jamais osé rentrer, et vit depuis dans l’Empire.',
  falmer: '{Nom} a passé son enfance dans un sanctuaire perdu au milieu des glaces de Bordeciel. Quelques anciens vivaient là. Ils pensaient être les derniers Elfes des neiges. Quand le plus vieux est mort, {Nom} a pris la route vers le sud, pour voir s’il en restait d’autres ailleurs. Jusqu’ici, {il} n’en a trouvé aucun. Par contre, un collectionneur lui a proposé un bon prix pour son crâne.',
  ayleid: '{Nom} descend des Ayléides, des elfes qui gouvernaient la région il y a très longtemps et que tout le monde croit disparus. Toute son enfance, {il} a voyagé de ruine en ruine avec ses parents, sous de faux noms. Il y avait une seule règle, ne jamais lire à voix haute les inscriptions devant des étrangers. Un soir de fatigue, {il} a oublié la règle. Quelqu’un a entendu, et il a encore fallu s’enfuir.',
  tsaesci: '{Nom} vient d’Akavir, un continent très loin à l’est, et a fait la traversée dans la cale d’un navire, sans le droit d’en sortir. {Il} a appris la langue du pays en écoutant les marins derrière la porte. En Tamriel, personne ne sait vraiment à quoi ressemble le peuple serpent. {Il} préfère que ça continue, garde sa capuche et change souvent de ville.',
  ka_po_tun: '{Nom} vient d’Akavir, un continent très loin à l’est, et a traversé l’océan avec un groupe d’explorateurs. Les autres sont morts, et il ne reste d’eux qu’un journal que personne ne sait lire ici. En attendant un navire pour rentrer, {il} a appris la langue du pays. À cause de sa tête de tigre, les gens croient toujours avoir affaire à un Khajiit, un homme-chat du sud.',
  tang_mo: '{Nom} vient d’Akavir, un continent très loin à l’est, où son peuple vit sur des îles. {Il} avait envie de voir le monde, alors {il} a pris le premier navire assez grand pour aller loin. Le navire a coulé juste avant d’arriver en Tamriel. Des pêcheurs lui ont donné une soupe et des vêtements secs. {Il} a trouvé ces gens gentils et a eu envie de visiter le reste du pays.',
  akaviri: '{Nom} vient d’une vieille famille qui a longtemps servi les Lames, la garde secrète des empereurs. Depuis la dernière guerre, les Hauts-Elfes recherchent toutes ces familles. Chez ses parents, le sabre était caché sous le plancher et on changeait de sujet quand un enfant posait des questions. Un jour, les Hauts-Elfes ont retrouvé une liste de noms. {Il} a pris la route, pour qu’on ne vienne pas chercher les autres à la maison.',
  dremora: '{Nom} vient d’Oblivion, le monde des Daedra, que les gens d’ici appellent des démons. Un sorcier maladroit l’a fait venir en Tamriel pour lui demander un service, et il est mort pendant le rituel. Le passage s’est refermé, sans aucun moyen de rentrer. {Nom} a dû apprendre à manger, à dormir et à s’excuser. Au bout de quelques mois, {il} arrivait à peu près à se tenir dans une auberge.',
  falmer_corrupted: '{Nom} a grandi sous les montagnes de Bordeciel, dans des galeries où tout le monde est aveugle. Un jour, {il} a senti un courant d’air et l’a suivi jusqu’à la surface. En haut, une vieille bergère a eu peur, puis elle a compris ses gestes et lui a appris quelques mots. À la mort de la bergère, {Nom} a pris un bâton pour tâter le chemin et a marché vers le sud, jusque dans l’Empire.',
  minotaur: '{Nom} a longtemps porté les caisses d’un groupe de mercenaires. Au début, les hommes avaient peur et restaient à distance. Puis ils ont vu que l’ennemi avait encore plus peur qu’eux, et ils lui ont confié leur drapeau. Le groupe a fini par se séparer. {Nom} a dû chercher du travail dans un pays où tout le monde s’enfuit en voyant ses cornes.',
  centaur: '{Nom} vivait dans une forêt de l’ouest, avec sa harde. Un jour, un braconnier a blessé un membre de la harde. {Nom} l’a poursuivi pendant des semaines et a passé deux frontières derrière lui, jusque dans l’Empire. Le braconnier a disparu dans les rues d’une grande ville. {Nom} l’a cherché longtemps, et ne savait plus comment rentrer.',
  goblin: '{Nom} a quitté sa tribu avec un sac plein de pièges, en espérant les vendre au marché de la ville. La première fois, les gens ont appelé la garde. {Il} a réessayé le lendemain, puis le jour d’après. Un vieux ferrailleur a fini par lui louer un coin de son atelier, contre la moitié de l’argent des ventes.',
  ogre: '{Nom} a trouvé du travail dans une caravane de marchands. {Il} devait pousser les chariots, et on lui donnait trois repas par jour. Au bout d’une semaine, le patron regrettait déjà d’avoir promis les repas. Mais les chariots ne restaient plus jamais coincés dans la boue, alors {il} a gardé la place jusqu’à la fin du voyage, en Cyrodiil, au centre de l’Empire.',
  riekling: '{Nom} vivait à Solstheim, une île de neige, avec sa tribu. Un jour, {il} a fait la sieste dans un tonneau vide. Des marins ont chargé le tonneau sur leur navire, et {il} a ouvert les yeux en pleine mer. À l’arrivée, avec une lance et trois mots de la langue du pays, {il} a suivi des voyageurs vers le sud, jusque dans l’Empire. La plupart ne s’en sont jamais rendu compte.',
  harpy: '{Nom} vivait avec ses sœurs sur une falaise, au-dessus d’une vieille route abandonnée. L’Empire a voulu rouvrir la route, et des soldats sont venus les chasser avec des filets. {Il} a pris un mauvais coup à une aile et a trouvé refuge dans une grange. Le fermier n’a rien dit, parce que les loups ne s’approchaient plus de ses bêtes.',
  lamia: '{Nom} vivait dans une vieille citerne en ruine, où des pèlerins laissaient parfois du pain. Une fillette du village venait souvent. Elle n’avait pas peur, et elle lui a appris à parler la langue des humains. Un jour, la citerne s’est effondrée. {Nom} a suivi la rivière, en espérant trouver d’autres gens aussi gentils.',
  dreugh: '{Nom} vivait au fond de la mer. Un jour, {il} a entendu un drôle de chant et l’a suivi jusqu’à l’entrée d’un fleuve, où des pêcheurs l’attendaient avec un filet. Ils voulaient vendre sa carapace pour en faire une armure. Leur patronne a eu une meilleure idée. Pendant plusieurs mois, {Nom} a remonté pour elle les ancres perdues au fond du port, et elle a fini par lui rendre sa liberté.',
}

/** Remplace l'origine quand la lignée raconte quelque chose de plus précis. */
const LINEAGE_STORY: Record<string, string> = {
  imperial_colovian: '{Nom} a grandi dans une ferme de Colovie, une région de vignes à l’ouest de l’Empire. Là-bas, un enfant sur deux finit dans l’armée. Sa mère espérait garder les siens près d’elle. Un matin, en pleines vendanges, {Nom} a quand même quitté la maison pour voir du pays, en promettant d’écrire.',
  imperial_nibenese: '{Nom} a grandi au bord du Niben, un grand fleuve de l’est de l’Empire, au milieu des marchands de soie. Son père tenait une petite boutique et devait beaucoup d’argent à des gens dangereux. Une nuit, la boutique a brûlé et la famille a tout perdu. {Nom} a dû partir gagner sa vie ailleurs.',
  breton_reachman: '{Nom} vient d’un clan de la Crevasse, une région de montagnes à l’ouest, et porte sur le visage les tatouages de ce clan. L’Empire prend tous ces gens pour des rebelles. À dix ans, {il} a vu des soldats brûler le campement, et c’est une guérisseuse bretonne qui lui a donné un lit et de quoi manger. Des années plus tard, {il} a repris la route. À chaque poste de garde, on regarde ses tatouages et on lui pose des questions.',
  nord_skaal: '{Nom} vient de Solstheim, une île de neige, où vit le petit peuple skaal. Un jour, le chamane du village a vu un présage dans le vent, et quelqu’un devait partir pour comprendre ce qu’il voulait dire. {Nom} a accepté. Sur le continent, {il} a découvert que les forêts appartenaient à des gens, et qu’on pouvait se faire chasser parce qu’on dormait au bord d’une route.',
  redguard_crown: '{Nom} vient de Lenclume, le pays des Rougegardes, et d’une très vieille famille noble. Chez ces gens-là, on règle encore les disputes en duel. Un de ces duels a mal tourné et il y a eu un mort. Les parents du mort voulaient se venger. Pour que ça s’arrête, {il} a passé la frontière de l’Empire, et ne dit plus à personne le nom de son père.',
  redguard_forebear: '{Nom} a grandi à Sentinelle, un grand port de Lenclume, le pays des Rougegardes. Sa famille faisait du commerce avec tout le monde, même avec l’Empire. À seize ans, {il} accompagnait déjà les marchandises jusqu’en Cyrodiil. Puis deux navires ont coulé la même année, et la famille a tout perdu. {Il} a dû trouver un autre travail.',
  dunmer_house: '{Nom} vient de Morrowind, le pays des Elfes noirs, où de vieilles familles très puissantes se partagent le pouvoir. On les appelle les Grandes Maisons. {Il} a servi l’une d’elles pendant des années. Un jour, une vieille affaire est ressortie et les chefs ont cherché quelqu’un à punir. Un cousin est venu donner l’alerte, et {Nom} a eu une seule nuit pour passer la frontière.',
  dunmer_ashlander: '{Nom} vient de Morrowind, le pays des Elfes noirs, et d’un clan de nomades qui vit près du volcan. La cendre recouvrait l’herbe et les bêtes mouraient de faim. La sage du clan a donc envoyé quelques jeunes chercher de l’herbe ailleurs. {Nom} a marché vers l’ouest pendant un an, jusque dans l’Empire. Mais ici, chaque pré est déjà à quelqu’un.',
  bosmer_vinedusk: '{Nom} vient de Val-Boisé, la forêt des Elfes des bois. Pendant des années, {il} a surveillé la frontière avec d’autres éclaireurs. Beaucoup de familles passaient par là pour fuir le Thalmor, le parti des Hauts-Elfes qui gouverne le pays. Un jour, le Thalmor a demandé la liste des voyageurs. {Il} a brûlé la liste, puis a pris le même chemin que ces familles.',
  orsimer_stronghold: '{Nom} a grandi dans une forteresse d’Orques, en montagne. Dans un clan comme celui-là, il n’y a qu’un seul chef, et il ne supporte pas qu’on lui tienne tête. {Nom} a eu avec lui une énorme dispute, dont tout le clan parle encore. Le lendemain, {il} a pris ses outils et a descendu la montagne pour travailler dans l’Empire.',
  orsimer_orsinium: '{Nom} a appris le métier de forgeron à Orsinium, la grande ville des Orques. Un jour, son maître lui a donné une lettre pour un armurier célèbre de la Cité impériale, la capitale de l’Empire. À son arrivée, l’armurier était mort depuis un an. {Nom} avait dépensé tout son argent pour le voyage et a dû chercher du travail sur place.',
  argonian_lukiul: '{Nom} a grandi dans une ville de l’Empire et n’a jamais vu le Marais noir, le pays des Argoniens. Au port, les autres Argoniens lui parlaient lentement, comme à un enfant. À la mort de ses parents, {il} a voulu aller voir ce pays et ses arbres qui parlent. Mais l’argent a manqué bien avant la frontière.',
  imga_imga_wild: '{Nom} vient de Val-Boisé, la forêt des Elfes des bois, où sa famille vit dans les arbres. Un jour, un cousin de la ville lui a envoyé une invitation pour une grande fête. {Nom} a fait le voyage par politesse. À la porte, les gardes ont cru voir un animal échappé et ont sorti les filets. {Il} a couru pendant des heures et a fini par passer la frontière de l’Empire.',
  ayleid_ayleid_blood: '{Nom} a grandi dans un village ordinaire. La nuit, {il} rêvait dans une langue que personne ne connaissait. À la mort de sa grand-mère, {il} a reçu une vieille bague, qui se mettait à briller près de certaines ruines. C’étaient celles des Ayléides, des elfes qui gouvernaient la région il y a très longtemps. {Il} a voulu comprendre et a commencé à les visiter une par une.',
  tsaesci_assimilated: '{Nom} a grandi en Cyrodiil, la province au centre de l’Empire. Ses ancêtres venaient d’Akavir, un continent lointain, mais ses parents refusaient d’en parler. Il y avait juste un vieux sabre sous le lit. Un jour, au marché, un inconnu a posé des questions sur leur nom. Ses parents ont vendu la maison dans la semaine. Depuis, {il} ne dit plus son nom de famille à personne.',
  minotaur_wild: '{Nom} gardait une ruine dans la montagne, comme ses parents et ses grands-parents avant ça. Un empereur l’avait demandé à la famille il y a très longtemps. Un jour, des gens sont arrivés avec un papier de l’Empire. Ils ont mis dans des caisses tout ce qu’il y avait dans la ruine et ils sont repartis. {Il} devait garder ces objets, alors {il} a suivi les chariots.',
}

const ARREST_STORY: Record<TesClassId, string> = {
  warrior: 'Il fallait bien manger, alors {il} a signé dans une troupe de soldats, et y a trouvé de bons camarades. Un jour, leur officier leur a ordonné de brûler un hameau, parce que les habitants cachaient de la nourriture. {Nom} a dit non devant tout le monde. Les autres étaient d’accord, mais aucun n’a osé le dire, et l’officier a appelé la garde.',
  barbarian: 'Ensuite, {il} a vécu de la chasse et de petits travaux de force. Un jour, à un poste de garde sur la frontière, un sergent a voulu lui prendre son arme. {Nom} a refusé de la lâcher. Il a fallu six soldats pour y arriver, et aucun n’était de bonne humeur à la fin.',
  knight: 'Un peu plus tard, une vieille dame très riche lui a offert une armure et un toit. En échange, {il} devait la protéger. Un jour, un jeune noble a insulté la dame devant tout le monde. {Nom} l’a défendue en duel et a gagné. Malheureusement, l’oncle du perdant était juge.',
  crusader: 'Après ça, des prêtres d’Arkay, le dieu qui veille sur les morts, lui ont donné un lit et du travail, et {il} a commencé à croire en leur cause. Un soir, {il} a forcé la porte d’un homme important qui priait un démon dans sa cave. Mais quand la garde est arrivée, l’homme avait eu le temps de tout cacher. Il ne restait que la porte cassée.',
  archer: 'Pour manger, {il} a ensuite chassé avec son arc et vendu du gibier aux auberges, sans toujours demander à qui était la forêt. Un soir, une de ses flèches a touché un collecteur d’impôts à la cuisse. {Il} jure encore qu’il y avait un cerf juste à côté.',
  scout: 'Ensuite, {il} a gagné sa vie en guidant des marchands par des chemins sûrs. Pour éviter les ennuis, {il} gardait dans son sac une carte avec les heures de passage des patrouilles. Un officier l’a trouvée pendant une fouille. Il a cru que cette carte était pour l’ennemi, et il a crié à l’espionnage.',
  monk: 'Un petit monastère de montagne lui a ensuite ouvert sa porte, et {il} y a passé plusieurs années. Un jour, au marché, deux gardes s’en sont pris à un vieil homme. {Nom} leur a arraché leurs armes à mains nues. Les gardes avaient honte, alors ils ont écrit dans leur rapport que dix brigands les avaient attaqués.',
  assassin: 'L’argent a vite manqué. {Il} a commencé à tuer des gens pour de l’argent, en choisissant ceux que personne n’allait regretter. Le dernier travail avait l’air facile. Mais la personne qui payait a eu des remords et a tout raconté à la garde. Quand {Nom} a ouvert la porte de la chambre, les soldats attendaient derrière le rideau.',
  thief: 'Quand l’argent a manqué, {il} a appris à ouvrir les portes des autres pour manger. Un jour, un marchand a offert une récompense à qui pourrait ouvrir son nouveau coffre. {Nom} n’a pas pu résister et l’a ouvert en quelques instants, devant tout le monde. Dans le public, il y avait le capitaine de la garde, qui cherchait justement quelqu’un d’aussi doué.',
  acrobat: 'Pendant plusieurs étés, {il} a ensuite voyagé avec une troupe d’acrobates qui donnait des spectacles dans les foires. Un soir de fête, un camarade a parié que personne ne pourrait traverser les toits d’un poste de garde sans se faire voir. {Nom} a tenu le pari. Tout s’est bien passé jusqu’à la dernière tuile, qui a cassé juste au-dessus des gardes.',
  rogue: 'Pour vivre, {il} a ensuite triché aux cartes et raconté des mensonges de ville en ville. Son meilleur coup a été de vendre le même cheval à deux officiers. Le problème, c’est que les deux officiers étaient amis. Ils dînaient ensemble ce soir-là, et ils ont parlé de leur nouveau cheval.',
  agent: 'Un jour, on lui a proposé un travail bien payé. Il fallait porter des lettres sans poser de questions. {Il} l’a fait pendant des mois, en se doutant bien que ces lettres contenaient des secrets. La dernière était un piège. Le nom écrit dessus n’existait pas, et un capitaine de l’Empire attendait à l’adresse.',
  bard: 'Un vieux musicien lui a ensuite appris une centaine de chansons et lui a laissé son luth. {Nom} en a inventé quelques autres. La plus demandée se moquait de la paix que l’Empire a signée avec les Hauts-Elfes, et d’un noble qui y avait gagné beaucoup d’argent. Un soir, {il} l’a chantée en entier sans savoir que ce noble était dans la salle.',
  pilgrim: 'Après un hiver difficile, {il} a promis aux dieux de faire un long pèlerinage à pied. La route passait par une frontière, et il fallait un sauf-conduit, un papier qui donne le droit de voyager. {Il} en avait un, mais au dernier poste de garde, un soldat a trouvé que le cachet n’était pas le bon. Pour lui, c’était un faux papier, donc un espion.',
  healer: 'Plus tard, une vieille femme lui a appris à soigner les gens. {Nom} a ouvert une petite maison près d’un carrefour et y soignait tout le monde, sans demander les noms. Une nuit, des inconnus lui ont amené un blessé et sont repartis avec lui avant le matin. C’était un chef rebelle. Plus tard, quelqu’un a vu la cicatrice et a reconnu sa façon de recoudre.',
  mage: 'Toutes ses économies ont ensuite servi à payer des études de magie, jusqu’au jour où ses professeurs lui ont demandé de partir. Peu après, {il} a raté une expérience au bord d’un puits. Toute l’eau s’est changée en brouillard, et un village entier n’y a rien vu pendant trois jours. {Il} a laissé un mot d’excuses, et a eu la mauvaise idée de le signer.',
  sorcerer: 'Plus tard, un vieux livre acheté trois sous lui a appris à rappeler les morts pour leur parler. {Il} rendait service aux familles qui cherchaient un testament. La dernière fois, il fallait demander à un mort où était caché son argent. Mais personne n’avait prévenu sa veuve. Elle est entrée dans la pièce au milieu de la conversation, et elle a couru chercher la garde.',
  battlemage: 'Des soldats ont ensuite remarqué son don pour la magie. Ils lui ont appris à lancer du feu et à se battre en armure. Un jour, des pillards ont attaqué un village, et {il} les a arrêtés avec un seul sort. Le village lui aurait bien fait une fête. Mais la grange du juge était juste derrière, et elle a brûlé avec toute sa récolte.',
  spellsword: 'Avec une épée et un peu de magie, {il} a vite trouvé du travail chez des mercenaires, des soldats qui se battent pour celui qui les paie. Une nuit, pendant son tour de garde, les chefs ont décidé de passer dans l’autre camp. Ils ont plié les tentes et ils sont partis sans le lui dire. Au matin, {il} était encore là, et les soldats de l’Empire arrivaient.',
  nightblade: '{Il} avait un don pour la magie et a trouvé comment en vivre. Des gens lui demandaient d’aller voler des papiers la nuit, et ils payaient bien. {Il} entrait dans la maison, prenait les papiers et effaçait la mémoire de ceux qui se réveillaient. La dernière fois, un domestique dormait près de la porte, et {Nom} lui a fait tout oublier. Mais il y en avait un deuxième dans la cuisine.',
  witchhunter: 'Un peu plus tard, dans un village où {il} avait des amis, quelqu’un a commencé à déterrer les morts pour faire de la magie avec. {Il} a cherché le coupable pendant tout un hiver. C’était le bailli, l’homme qui commande la région au nom de l’empereur. {Nom} a apporté ses preuves au tribunal. Mais dans ce village, le juge, c’était aussi le bailli.',
}

const CLOSING_STORY =
  'On lui a mis les fers et on ne lui a jamais fait de procès. Depuis, {il} attend dans la prison d’un vieux fort de l’Empire, perdu dans la montagne, à la frontière de Lenclume. Son nom est écrit dans le registre. À côté, il y a une case pour la date de sortie, et elle est vide.'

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
