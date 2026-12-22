/**
 * Données et règles du créateur de personnage.
 * Aligné sur les pages /regles (création, compétences, combat, magie).
 */

export const RACE_CATEGORIES = [
  { id: 'tamriel', name: 'Peuples de Tamriel', description: 'Les dix peuples que l’on croise partout. C’est le choix le plus simple pour une première campagne.' },
  { id: 'advanced', name: 'Peuples rares', description: 'Des gens que presque personne n’a jamais vus. Parlez-en d’abord au MJ.' },
  { id: 'akavir', name: 'Peuples d’Akavir', description: 'Ils viennent d’un continent situé loin à l’est. Parlez-en d’abord au MJ.' },
  { id: 'daedric', name: 'Daedra', description: 'Votre personnage vient d’Oblivion et tout le monde s’en méfiera. Parlez-en d’abord au MJ.' },
  { id: 'sentient', name: 'Créatures', description: 'La plupart des gens le prendront pour un monstre. Parlez-en d’abord au MJ.' },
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
    description: 'Ils viennent de Cyrodiil, au centre du continent, et ils ont longtemps gouverné tous les autres.',
    lore: 'Les Impériaux viennent de Cyrodiil, la province du centre. Leurs ancêtres, les Nédiques, ont d’abord été les esclaves des Ayléides, jusqu’à ce que sainte Alessia mène leur révolte en 1E 242. Trois Empires sont nés sur cette terre depuis, et l’on y apprend très tôt à parler devant une assemblée. Les Nibéniens, à l’est, font du commerce et étudient la magie, tandis que les Coloviens, à l’ouest, cultivent leurs champs et fournissent la plupart des soldats de la Légion. La Grande Guerre a coûté un fils ou une maison à presque toutes les familles. Beaucoup d’Impériaux ont du mal à admettre que leur pays n’est plus aussi puissant qu’avant, et l’on évite le sujet devant eux.',
    trait: { name: 'Voix de l’Empereur', rule: 'Une fois par séance, relancez un test de Discours raté.' },
  },
  {
    id: 'breton',
    name: 'Breton',
    fem: 'Bretonne',
    category: 'tamriel',
    description: 'Ils vivent en Hauteroche et ont du sang elfique, ce qui leur donne un don pour la magie.',
    lore: 'Les Bretons descendent à la fois des Nédiques et des Direnni, une famille d’Elfes qui a longtemps gouverné Hauteroche. Il leur en est resté des dispositions pour la magie, et une peau sur laquelle les sorts des autres ont moins de prise. Leur province est divisée en royaumes rivaux, parmi lesquels Daguefilante, Haltevoie et Camlorn. On s’y marie souvent pour mettre fin à une guerre, et il arrive que le mariage en déclenche une autre. À la Deuxième Ère, les Bretons ont pourtant réussi à s’unir aux Rougegardes et aux Orques, qu’ils avaient beaucoup combattus, au sein de l’Alliance de Daguefilante. Dans une même famille, on peut trouver un chevalier et une mage qui se disputent l’héritage du grand-père marchand.',
    trait: { name: 'Peau de dragon', rule: '+4 en Défense ou en Athlétisme quand l’attaque que vous évitez est un sort.' },
  },
  {
    id: 'nord',
    name: 'Nordique',
    category: 'tamriel',
    description: 'Ils habitent Bordeciel, où il fait froid et où une promesse vaut plus qu’un contrat.',
    lore: 'Les ancêtres des Nordiques vivaient en Atmora, un continent du nord qui est aujourd’hui pris dans les glaces. Ils avaient fondé la cité de Saarthal en Bordeciel, et quand ses habitants ont été massacrés, Ysgramor est revenu avec ses Cinq Cents Compagnons pour chasser les Elfes des neiges. On chante encore cette histoire dans les tavernes, où l’on juge aussi les gens à leur façon de tenir la boisson. Les Nordiques attachent beaucoup d’importance à la parole donnée. Beaucoup prient toujours Talos, malgré l’interdiction du Traité de l’Or Blanc, et ils risquent gros pour cela. Ils se méfient en général de la magie, même s’ils sont bien contents de trouver un guérisseur quand l’un des leurs est blessé.',
    trait: { name: 'Cri de guerre', rule: 'Une fois par séance, relancez un test raté de Sang-froid, ou de Discours si vous cherchiez à faire peur.' },
  },
  {
    id: 'redguard',
    name: 'Rougegarde',
    category: 'tamriel',
    description: 'Ils sont chez eux en Lenclume, où l’on apprend l’épée très jeune et où l’on tient à son indépendance.',
    lore: 'Les Rougegardes descendent des Yokudans, un peuple dont le continent a sombré dans l’océan. Leurs guerriers, que l’on appelait le Ra Gada, ont débarqué en Lenclume en 1E 808 et s’y sont fait une place par les armes. On raconte que leurs plus grands maîtres, les Ansei, pouvaient former une lame par la seule force de l’esprit, et les enfants s’y essaient encore en cachette. À la fin de la Grande Guerre, l’Empire a cédé le sud de la province au Domaine aldmeri pour obtenir la paix. Les Rougegardes ont refusé cet accord. Ils ont continué à se battre sans aide et ils ont fini par repousser l’envahisseur. Depuis, un voyageur en uniforme impérial n’y est pas très bien reçu.',
    trait: { name: 'Poussée d’adrénaline', rule: 'Une fois par séance, relancez un test raté de Combat au contact ou d’Athlétisme.' },
  },
  {
    id: 'dunmer',
    name: 'Elfe noir (Dunmer)',
    fem: 'Elfe noire (Dunmer)',
    category: 'tamriel',
    description: 'Ils viennent de Morrowind, ils ont la peau grise et les yeux rouges, et le feu leur fait peu de mal.',
    lore: 'Les Dunmers portaient autrefois le nom de Chimers. En 1E 700, après la bataille du Mont Écarlate, le Tribunal a trahi Nérévar, et Azura a changé la couleur de leur peau et de leurs yeux. Une autre catastrophe les a frappés bien plus tard. En 4E 5, l’Année rouge a ravagé l’île de Vvardenfell, puis les Argoniens ont envahi le sud de Morrowind, si bien qu’une partie du peuple s’est réfugiée à Solstheim ou en Bordeciel. Ceux qui sont restés vivent toujours sous l’autorité des Grandes Maisons. Le Nouveau Temple a rendu leur place à Azura, Boethia et Mephala. Dans chaque foyer, on conserve les cendres des ancêtres et on leur demande conseil avant une décision importante.',
    trait: { name: 'Enfant de la cendre', rule: '+4 à tout test fait pour éviter ou supporter le feu, la lave ou la fumée.' },
  },
  {
    id: 'khajiit',
    name: 'Khajiit',
    fem: 'Khajiite',
    category: 'tamriel',
    description: 'Ce sont des félins venus d’Elsweyr, et les lunes décident de leur forme à la naissance.',
    lore: 'Un Khajiit reçoit sa forme des deux lunes, Masser et Secunda, selon leur position au moment où il naît. Il en existe seize, depuis le chat domestique doué de parole jusqu’au fauve grand comme un cheval, et deux frères peuvent n’avoir aucun trait en commun. Leur pays, Elsweyr, vit du commerce et du sucrelune, que les Mères de clan font récolter dans le sud. Les caravanes khajiites voyagent partout à Tamriel. On les oblige souvent à camper à l’extérieur des villes, parce que les gardes les soupçonnent de vol avant même qu’elles aient déballé leurs marchandises. Beaucoup de Khajiits parlent d’eux-mêmes à la troisième personne. C’est une habitude de chez eux, et certains en rajoutent un peu devant les étrangers.',
    trait: { name: 'Yeux de chat', rule: '+4 en Perception dans l’obscurité ou la pénombre.' },
  },
  {
    id: 'altmer',
    name: 'Haut-Elfe (Altmer)',
    fem: 'Haute-Elfe (Altmer)',
    category: 'tamriel',
    description: 'Ils viennent de l’Archipel de l’Automne, où la magie fait partie de l’éducation des enfants.',
    lore: 'Les Altmers se considèrent comme les héritiers directs des Aldmers, les premiers Elfes. Dans l’Archipel de l’Automne, un enfant apprend sa généalogie en même temps que ses premiers sorts, et ses parents attendent beaucoup de lui. Le Thalmor y a pris le pouvoir au début de la Quatrième Ère, et il dirige depuis le Domaine aldmeri. C’est lui qui a mené la Grande Guerre et qui a obtenu l’interdiction du culte de Talos. Tous les Altmers ne l’ont pas voulu. Des familles entières ont quitté l’Archipel pour fuir ce régime, parfois en laissant tout derrière elles. Dans l’Empire, elles ont découvert que leurs voisins faisaient rarement la différence entre un exilé et un espion, et elles ont appris à se faire discrètes.',
    trait: { name: 'Haute naissance', rule: 'Une fois par séance, relancez un test raté dans une école de magie, sans payer le coût une seconde fois.' },
  },
  {
    id: 'bosmer',
    name: 'Elfe des bois (Bosmer)',
    category: 'tamriel',
    description: 'Ils ont grandi dans la forêt de Val-Boisé et ce sont d’excellents archers et pisteurs.',
    lore: 'Les Bosmers vivent à Val-Boisé, une forêt si vaste que certains de ses arbres abritent des villages et que d’autres se déplacent. Un serment les lie au dieu Y’ffre. Selon ce Pacte vert, ils ne doivent pas abîmer les plantes de la forêt et ils sont tenus de manger ce qu’ils tuent. Une fois hors de chez eux, ils se demandent tous un jour s’ils ont le droit d’accepter une tranche de pain, et chacun a sa réponse. Leur province fait partie du Domaine aldmeri, même si beaucoup s’en seraient passés. On reconnaît les Bosmers à leur petite taille et à leur goût pour la conversation. Méfiez-vous seulement de leur alcool de viande, dont les invités gardent rarement un bon souvenir.',
    trait: { name: 'Parole aux bêtes', rule: '+4 en Survie pour calmer, pister ou diriger un animal.' },
  },
  {
    id: 'orsimer',
    name: 'Orque (Orsimer)',
    category: 'tamriel',
    description: 'Ce peuple à la peau verte honore Malacath et forge les meilleures armures du continent.',
    lore: 'Les Orques sont des Elfes, et il est rare que quelqu’un prenne la peine de le leur rappeler. D’après leur légende, le prince Boethia a dévoré le dieu Trinimac et l’a rendu sous la forme de Malacath, qui protège les bannis. Ses fidèles ont changé en même temps que lui. Beaucoup d’Orques vivent encore dans des forteresses isolées, dont le chef règne jusqu’à ce qu’un plus fort prenne sa place. D’autres sont nés à Orsinium, leur grande cité, que ses voisins ont détruite plusieurs fois et que l’on a toujours fini par rebâtir. La Légion les engage volontiers, d’abord pour leurs armures et ensuite pour les envoyer en première ligne. Les vétérans orques ne sont pas dupes et ils en parlent entre eux.',
    trait: { name: 'Rage berserk', rule: 'Une fois par combat, +4 à un test de Combat au contact si votre Santé est tombée à la moitié ou moins.' },
  },
  {
    id: 'argonian',
    name: 'Argonien',
    fem: 'Argonienne',
    category: 'tamriel',
    description: 'Ce sont des reptiles du Marais noir, qui respirent sous l’eau et résistent à presque tous les poisons.',
    lore: 'Les Argoniens s’appellent entre eux les Saxhleel, le Peuple de la racine. Ils sont liés aux Hist, les grands arbres du Marais noir, qui influencent leur forme et leur parlent par la sève. C’est pour cette raison qu’ils se ressemblent si peu, depuis les Nagas massifs jusqu’aux Paatrus, que l’on compare à des crapauds. Pendant des siècles, les Dunmers sont venus les capturer pour en faire des esclaves. Après l’Année rouge, les Argoniens ont envahi à leur tour le sud de Morrowind, et beaucoup ont estimé que c’était justice. On parle aussi à voix basse des Sombrécailles. Ces enfants nés sous le signe de l’Ombre étaient autrefois confiés à la Confrérie noire, qui en faisait des assassins.',
    trait: { name: 'Sang du Marais', rule: 'Vous respirez sous l’eau. +4 à tout test pour résister à un poison ou à une maladie.' },
  },

  // Peuples rares
  {
    id: 'maormer',
    name: 'Maormer',
    category: 'advanced',
    description: 'Ces Elfes des mers viennent de Pyandonea et l’on ne voit d’ordinaire que les voiles de leurs navires.',
    lore: 'Les Maormers vivent à Pyandonea, un archipel couvert de brume, loin au sud de Tamriel. Ils ont la peau très pâle, presque transparente chez certains, et des yeux laiteux qui mettent les gens mal à l’aise. Leur roi Orgnum passe pour immortel. Depuis des siècles, il envoie ses flottes contre l’Archipel de l’Automne, avec des mages qui commandent aux tempêtes et des serpents de mer dressés pour la guerre. Dans les ports du continent, on sonne donc la cloche dès que l’on aperçoit leurs voiles. Un Maormer qui vit à terre a sans doute déserté ou survécu à un naufrage. Il préfère en général mentir sur son origine, et il lui faut une bonne explication pour ses yeux.',
    trait: { name: 'Brume de Pyandonea', rule: '+4 en Furtivité dans la brume, sous la pluie ou en mer.' },
  },
  {
    id: 'sload',
    name: 'Sload',
    category: 'advanced',
    description: 'Ce peuple limace vient des îles de Thras, et il a une longue réputation de nécromancie.',
    lore: 'Les Sloads habitent Thras, un groupe d’îles de corail à l’ouest de Tamriel. Ils ressemblent à d’énormes limaces, se déplacent avec peine sur la terre ferme et réfléchissent longtemps avant de répondre à une question. On les accuse d’avoir répandu la peste thrassienne, qui a tué une grande partie du continent vers 1E 2200. Pour les punir, le baron Bendu Olo a rassemblé la Flotte de tous les pavillons et coulé leurs îles. Elles sont remontées à la surface depuis, et les Sloads avec elles. Leur réputation de nécromanciens est méritée. On les dit aussi menteurs, mais ceux qui ont fait affaire avec eux conseillent surtout de lire le contrat en entier avant de signer quoi que ce soit.',
    trait: { name: 'Affaires des morts', rule: '+4 en Conjuration pour rappeler, interroger ou commander un mort.' },
  },
  {
    id: 'imga',
    name: 'Imga',
    category: 'advanced',
    description: 'Ces grands singes de Val-Boisé admirent les Hauts-Elfes et font tout pour leur ressembler.',
    lore: 'Les Imgas sont de grands singes doués de parole qui vivent à Val-Boisé. Ils ont une telle admiration pour les Hauts-Elfes qu’ils copient leurs manières, leurs costumes et même leurs titres de noblesse. Certains se rasent le visage et se poudrent chaque matin pour leur ressembler davantage. En revanche, ils trouvent que les humains sentent mauvais, et ils se promènent en ville avec un mouchoir parfumé sous le nez. Les Altmers acceptent ces hommages sans jamais les rendre, ce que la plupart des Imgas préfèrent ne pas remarquer. Quand l’un d’eux quitte la forêt pour voyager, c’est souvent parce que quelqu’un qu’il admirait beaucoup l’a déçu, et il lui faut du temps avant d’accepter d’en parler.',
    trait: { name: 'Manières d’emprunt', rule: '+4 en Discours pour vous faire passer pour quelqu’un d’un rang supérieur au vôtre.' },
  },
  {
    id: 'falmer',
    name: 'Elfe des neiges (Falmer)',
    category: 'advanced',
    description: 'Son peuple a disparu depuis si longtemps que personne ne s’attend à en croiser un survivant.',
    lore: 'Les Elfes des neiges habitaient Bordeciel avant l’arrivée des Atmorans. La guerre contre Ysgramor les a presque tous tués. Les survivants ont demandé refuge aux Dwemers, qui les ont rendus aveugles et les ont asservis, et leurs descendants hantent encore les ruines. Quelques-uns ont pourtant échappé à ce sort, dans des sanctuaires d’Auri-El coupés du reste du monde. Les érudits n’en connaissent qu’un seul, le chevalier-paladin Gelebor, qui garde toujours le sien. Votre personnage vient d’un endroit semblable et il a grandi en croyant qu’il ne restait personne d’autre. Il découvre un pays où son peuple n’existe plus que dans les livres. Les historiens donneraient cher pour lui parler, et il a du mal à savoir s’il doit s’en réjouir.',
    trait: { name: 'Enfant du givre', rule: '+4 en Survie et en Perception dans la neige, la glace et le grand froid.' },
  },
  {
    id: 'ayleid',
    name: 'Ayléide',
    category: 'advanced',
    description: 'Ses ancêtres régnaient sur Cyrodiil avant les humains, et l’on croit leur lignée éteinte.',
    lore: 'Les Ayléides, que l’on appelle aussi les Elfes sauvages, ont gouverné Cyrodiil bien avant les humains. Ils vivaient dans des cités de pierre blanche éclairées par des pierres de Welkynd. Ces villes étaient magnifiques, mais elles étaient bâties par des esclaves, et leurs maîtres se montraient d’une grande cruauté. La révolte d’Alessia les a renversés en 1E 243. Quelques royaumes ont survécu un temps comme vassaux, puis leurs habitants se sont fondus dans les autres peuples. Officiellement, il n’en reste aucun. Si votre personnage est un survivant ou un descendant, il sait lire ce qui est écrit sur les murs de Vilverin. Il a tout intérêt à ne pas s’en vanter, car certains collectionneurs ne reculent devant rien.',
    trait: { name: 'Langue des ruines', rule: '+4 à tout test pour comprendre ou manier une relique, une porte ou un piège ayléide.' },
  },

  // Akavir
  {
    id: 'tsaesci',
    name: 'Tsaesci',
    category: 'akavir',
    description: 'Ce peuple serpent d’Akavir a envahi Tamriel autrefois, et une partie de ses soldats y est restée.',
    lore: 'Personne ne s’accorde sur l’apparence des Tsaescis. Certains récits leur donnent un corps de serpent, d’autres les décrivent comme des humains ordinaires, et les plus anciens parlent de vampires immortels. On sait qu’ils ont envahi Tamriel par le nord en 1E 2703 et que Reman Cyrodiil les a arrêtés au Col pâle. Les survivants se sont mis à son service. Ils ont formé la Garde du dragon, d’où sont issues les Lames, puis des potentats akaviris ont fini par gouverner l’Empire à leur tour. Il subsiste de cette époque des sabres anciens et quelques familles qui n’aiment pas les questions. Votre personnage laissera sûrement les gens croire ce qu’ils veulent, puisque la vérité les effraierait davantage.',
    trait: { name: 'Souplesse du serpent', rule: 'Une fois par séance, relancez un test raté de Défense ou d’Athlétisme fait pour éviter une attaque.' },
  },
  {
    id: 'ka_po_tun',
    name: 'Ka Po’ Tun',
    category: 'akavir',
    description: 'Ce peuple tigre vit en Akavir, sous le règne d’un roi que l’on dit changé en dragon.',
    lore: 'Les Ka Po’ Tuns forment l’empire du peuple tigre, en Akavir. Leur souverain s’appelle Tosh Raka, et l’on raconte qu’il est devenu le plus grand dragon du monde, avec des rayures noires et orange. Il a repoussé les Tsaescis et il a promis d’envahir leur pays, puis Tamriel. Les érudits impériaux ne connaissent tout cela que par un seul livre, Akavir mystérieux, et ils se disputent sur chacune de ses pages. Les Ka Po’ Tuns ressemblent à des Khajiits sans leur être apparentés. On fera la confusion avec votre personnage à chaque étape de son voyage. À vous de voir combien de temps il gardera son calme avant d’expliquer la différence, et de quelle façon il s’y prendra.',
    trait: { name: 'Discipline du tigre', rule: 'Une fois par séance, relancez un test raté de Sang-froid ou de Destruction.' },
  },
  {
    id: 'tang_mo',
    name: 'Tang Mo',
    category: 'akavir',
    description: 'Ce peuple singe vit sur les îles d’Akavir et passe pour aimable, courageux et un peu fou.',
    lore: 'Les Tang Mos habitent les innombrables îles qui bordent Akavir. Le livre Akavir mystérieux les décrit comme des gens bienveillants et simples, très courageux, et souvent un peu fous. Plusieurs peuples ont essayé de les réduire en esclavage, et aucun n’y est parvenu longtemps. Ils se sont alliés aux Ka Po’ Tuns contre les Tsaescis, qui étaient leurs ennemis communs. Comme aucun navire marchand ne relie leurs îles à Tamriel, celui qui débarque ici a fait un voyage extraordinaire, sans doute par des chemins qui ne figurent sur aucune carte. Il en a gardé beaucoup d’histoires. Vos compagnons les entendront le soir au coin du feu, et ils devront décider eux-mêmes de ce qu’ils veulent bien croire.',
    trait: { name: 'Quatre mains', rule: '+4 en Athlétisme pour grimper, sauter ou garder l’équilibre.' },
  },
  {
    id: 'akaviri',
    name: 'Akaviri de Cyrodiil',
    fem: 'Akavirie de Cyrodiil',
    category: 'akavir',
    description: 'Sa famille descend de guerriers d’Akavir qui ont servi les empereurs parmi les Lames.',
    lore: 'Après leur défaite de 1E 2703, certains envahisseurs d’Akavir se sont établis en Cyrodiil et ont servi l’empereur Reman. Leur Garde du dragon a donné naissance aux Lames, qui ont longtemps protégé les empereurs. Leurs descendants ressemblent aujourd’hui à n’importe quel Impérial. Ils conservent un nom de famille un peu étrange, un sabre et quelques rites, comme on en voit encore à Hakoshae, dans le nord de la province. Cet héritage est devenu dangereux. Le Thalmor a traqué les Lames avant et après la Grande Guerre, et il s’intéresse à tous ceux qui pourraient leur être liés. Dans la famille de votre personnage, on a donc décroché le sabre du mur, et l’on a demandé aux enfants de ne plus en parler.',
    trait: { name: 'Garde du dragon', rule: 'Une fois par séance, prenez pour vous l’attaque qui vise un allié proche, avec +4 à votre test de Défense.' },
  },

  // Daedra
  {
    id: 'dremora',
    name: 'Drémora',
    category: 'daedric',
    description: 'Ce Daedra cornu appartient à un clan guerrier et n’arrive plus à quitter le monde des mortels.',
    lore: 'Les Drémoras s’appellent entre eux les Kyn. Ils servent surtout Mehrunes Dagon et vivent dans des clans organisés en huit rangs, du simple Varlet jusqu’au Valkynaz. Lorsqu’un Drémora est tué sur Nirn, son corps se reforme en Oblivion, et il doit alors supporter la honte d’avoir perdu. Celui que vous allez jouer n’a pas pu rentrer chez lui. Un pacte le retient peut-être ici, ou bien son clan l’a banni. Il découvre depuis des choses dont il ignorait tout, comme la faim, le sommeil et la nécessité de s’excuser. Les mortels se méfient de lui et ils ont de bonnes raisons. De son côté, il les trouve désordonnés, et il commence malgré lui à s’attacher à quelques-uns.',
    trait: { name: 'Autorité du Kyn', rule: '+4 en Discours ou en Conjuration face à un Daedra.' },
  },

  // Créatures
  {
    id: 'falmer_corrupted',
    name: 'Falmer des profondeurs',
    category: 'sentient',
    description: 'Il descend des Elfes des neiges, il est aveugle, et il est remonté des ruines dwemers.',
    lore: 'Quand les Elfes des neiges ont demandé asile aux Dwemers, ceux-ci leur ont imposé de manger un champignon qui rend aveugle, puis ils en ont fait leurs esclaves. Les maîtres ont disparu en 1E 700. Les Falmers sont restés sous terre et ils y ont bâti leur propre société, avec ses chamanes, ses élevages de chaurus et ses armes de chitine. Comme ils attaquent tous ceux qui entrent dans leurs galeries, les gens de la surface les tuent sans chercher à leur parler. Votre personnage est monté malgré tout. Il s’oriente à l’oreille et avec les mains, et il connaît quelques mots de la langue commune. Il parvient à se faire comprendre quand on lui en laisse le temps, ce qui arrive rarement.',
    trait: { name: 'Oreille des profondeurs', rule: '+4 en Perception à l’oreille et au toucher. Vous êtes aveugle : ce qui se lit ou se regarde vous échappe.' },
  },
  {
    id: 'minotaur',
    name: 'Minotaure',
    category: 'sentient',
    description: 'Ce colosse à tête de taureau appartient à un peuple qui veille sur les ruines du premier Empire.',
    lore: 'D’après la théorie la plus répandue, les Minotaures descendent de sainte Alessia et de Morihaus, l’Ada ailé à forme de taureau qui l’aimait. Certains érudits la contestent, et ils ont généralement la prudence de le faire par écrit. Les Minotaures sont restés fidèles à ce premier Empire et ils ont continué à garder ses ruines longtemps après sa chute. La plupart vivent aujourd’hui à l’écart, dans les bois et les montagnes de Cyrodiil. Les voyageurs les prennent pour des bêtes sauvages, et l’on offre encore des primes pour leurs cornes. Votre personnage a donc l’habitude de voir les gens s’enfuir quand il approche. Il a appris à rester assis et à parler le premier, d’une voix aussi douce que possible.',
    trait: { name: 'Charge', rule: 'Une fois par combat, +4 en Combat au contact si vous vous élancez de loin avant de frapper.' },
  },
  {
    id: 'centaur',
    name: 'Centaure',
    fem: 'Centauresse',
    category: 'sentient',
    description: 'Il est mi-humain, mi-cheval, et beaucoup de citadins pensaient que son peuple n’existait que dans les contes.',
    lore: 'Les Centaures sont si rares que beaucoup de citadins les croient inventés. On signale pourtant leurs tribus à Val-Boisé et dans quelques forêts de l’ouest, où elles restent à distance des routes. Les récits leur prêtent une grande sagesse, et une patience beaucoup plus limitée envers les bûcherons. Votre personnage a quitté sa harde pour une raison précise, que vous devrez décider avant la première séance. Depuis, il découvre les villes, qui n’ont vraiment pas été construites pour lui. Les escaliers lui font peur, et les aubergistes se demandent s’il faut lui proposer une chambre ou une place à l’écurie. Les enfants, en revanche, l’adorent. Ils le suivent dans la rue, et il fait semblant de ne pas en être content.',
    trait: { name: 'Grand galop', rule: '+4 en Athlétisme pour courir, poursuivre ou fuir.' },
  },
  {
    id: 'goblin',
    name: 'Gobelin',
    fem: 'Gobeline',
    category: 'sentient',
    description: 'Ce petit habitant des grottes est un excellent bricoleur, et tout le monde le sous-estime.',
    lore: 'On trouve des Gobelins dans les grottes et les ruines de presque toutes les provinces. Chaque tribu possède un totem auquel elle tient plus que tout, et il suffit que des voisins le volent pour qu’une guerre commence. Les Gobelins élèvent des durzogs ou des rats, posent des pièges autour de leurs campements et suivent les conseils de leurs chamanes. Les autres habitants de Tamriel les traitent comme de la vermine. Ils ont donc pris l’habitude d’écouter aux portes, afin de savoir quand il faut s’enfuir. Un Gobelin qui a vécu quelque temps parmi les humains connaît le prix de tout ce qui se vend au marché. Il a aussi plusieurs cachettes pour son argent, parce qu’on lui en a déjà pris.',
    trait: { name: 'Fouineur', rule: '+4 en Crochetage pour poser, désamorcer ou réutiliser un piège.' },
  },
  {
    id: 'ogre',
    name: 'Ogre',
    fem: 'Ogresse',
    category: 'sentient',
    description: 'C’est une montagne de muscles, plutôt paisible quand elle a bien mangé.',
    lore: 'Les Ogres vivent dans les montagnes et les collines, le plus souvent en petites familles. On les considère, comme les Orques, comme un peuple de Malacath, et l’on raconte que le prince a pour eux une affection bourrue. Un Ogre adulte est capable de soulever un cheval, et il devient beaucoup plus aimable après le repas. Quelques-uns louent leurs bras à des carriers ou à des caravanes, qui les paient en nourriture et s’étonnent de ce que cela leur coûte. Celui que vous jouez a appris assez de langue commune pour discuter son salaire. Les gens lui parlent lentement et très fort. Il les laisse faire, car il a remarqué qu’ils surveillaient moins leurs paroles devant lui.',
    trait: { name: 'Force de carrier', rule: '+4 en Athlétisme pour soulever, pousser, retenir ou briser.' },
  },
  {
    id: 'riekling',
    name: 'Riekling',
    category: 'sentient',
    description: 'Ce petit chasseur à la peau bleue vient de Solstheim, où son peuple monte des sangliers.',
    lore: 'Les Rieklings vivent sur l’île de Solstheim, au milieu de la neige, et s’installent volontiers dans les bâtiments que les humains ont abandonnés. Ils chassent en groupe, montent des sangliers hirsutes et ramassent tous les objets perdus qu’ils trouvent. Ils ne savent pas toujours à quoi ces objets servaient et leur inventent un autre usage. L’une de leurs tribus a même occupé l’hydromellerie de Thirsk, où elle a prouvé qu’elle savait la tenir à sa façon. Leur langue mélange des cris et quelques mots de nordique. Un Riekling est très courageux quand il est entouré des siens et beaucoup moins quand il ne l’est plus. Le vôtre a perdu sa tribu, et il considérera vite le groupe comme la nouvelle.',
    trait: { name: 'Esprit de meute', rule: 'Une fois par scène, l’aide d’un allié vous donne +4 au lieu de +2.' },
  },
  {
    id: 'harpy',
    name: 'Harpie',
    category: 'sentient',
    description: 'Cette créature ailée vit d’ordinaire dans les falaises, au milieu de ses sœurs.',
    lore: 'Les harpies nichent en groupe dans les falaises d’Hauteroche et de Lenclume. Elles ont des ailes, des serres et une voix si forte qu’on l’entend d’un versant à l’autre. Les bergers les accusent chaque fois qu’il leur manque une brebis, même quand ils l’ont vendue la veille au marché. On sait très peu de choses de leur société, car les savants qui ont voulu approcher un nid sont presque tous tombés. Votre personnage a quitté ses sœurs et vit maintenant parmi les gens du sol. Il dort mal sous un toit. Quand il entre dans une pièce, il cherche d’abord les fenêtres, et il lui arrive de passer la nuit sur le rebord plutôt que dans le lit.',
    trait: { name: 'Ailes', rule: '+4 en Athlétisme pour planer, amortir une chute ou gagner un perchoir. Elles ne portent que vous, sans charge.' },
  },
  {
    id: 'lamia',
    name: 'Lamie',
    category: 'sentient',
    description: 'Elle a un buste humain et un corps de serpent, et elle vit près de l’eau, dans les ruines.',
    lore: 'Les lamies ont un buste humain prolongé par un long corps de serpent. Elles vivent près de l’eau, dans les ruines inondées, les citernes et les estuaires. La plupart défendent leur territoire avec des sorts et des cris, et les pêcheurs apprennent vite à passer ailleurs. Quelques-unes acceptent cependant de parler. Elles aiment marchander, et elles reconnaissent un visage des années plus tard. Aucun livre sérieux ne raconte leur histoire, ce qui les amuse, car elles en ont entendu de très mauvaises versions. Votre personnage a vécu assez longtemps à côté des humains pour apprendre leurs mots. Il lui reste à comprendre leurs habitudes, à commencer par les chaises, dont il ne voit toujours pas l’intérêt.',
    trait: { name: 'Étreinte', rule: '+4 en Combat au contact pour saisir, retenir ou immobiliser quelqu’un.' },
  },
  {
    id: 'dreugh',
    name: 'Dreugh',
    category: 'sentient',
    description: 'Cet habitant des fonds marins porte une carapace et des tentacules, et il supporte mal les longues marches.',
    lore: 'Les Dreughs vivent en mer, surtout autour de Morrowind, et passent une partie de leur existence sur la terre ferme. Les pêcheurs les chassent pour leur cire et pour leur carapace, dont on fait des armures. On lit dans les 36 Leçons de Vivec qu’ils ont autrefois gouverné le monde, dans un âge qui a précédé celui-ci. Quand on les interroge là-dessus, ils changent de conversation. Votre personnage comprend les langues de la surface et peut respirer à l’air libre. Seulement, il cherche une rivière ou un bassin dès que l’étape se prolonge, et le reste du groupe finit par choisir les campements en fonction de lui. Il croise parfois quelqu’un qui porte une cuirasse de dreugh, et il a du mal à le regarder.',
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
    { id: 'colovian', name: 'Colovien', fem: 'Colovienne', description: 'La Colovie occupe l’ouest de Cyrodiil, autour de Chorrol, Kvatch, Skingrad et Anvil. On y est fermier ou soldat, et souvent les deux selon la saison. Les gens parlent peu, et ils respectent ceux qui tiennent parole.' },
    { id: 'nibenese', name: 'Nibénien', fem: 'Nibénienne', description: 'La Nibénie suit le fleuve Niben, à l’est, de Cheydinhal jusqu’à Bravil et Leyawiin. On y aime la soie, les tatouages et les cultes anciens, et l’on ne refuse jamais de parler affaires. Les mages de guerre y forment une véritable noblesse.' },
  ],
  breton: [
    { id: 'breton', name: 'De Hauteroche', description: 'Vous venez de l’un des royaumes de la province, Daguefilante, Haltevoie ou Camlorn par exemple. On vous a appris à vous incliner devant un duc, et vous savez que certains titres de chevalier s’achètent.' },
    { id: 'reachman', name: 'Crevassais', fem: 'Crevassaise', description: 'Les clans de la Crevasse vivent à la frontière de Bordeciel et de Hauteroche, et leur sang comme leurs rites se sont mêlés à ceux de tous leurs voisins. Ils honorent des esprits et des Daedra, Hircine en tête. L’Empire et les Nordiques les considèrent comme des rebelles.' },
  ],
  redguard: [
    { id: 'crown', name: 'Couronne', description: 'Les Couronnes descendent des nobles de Yokuda et tiennent à en conserver les dieux, les noms et les usages. Elles n’ont jamais aimé l’Empire. Dans ces familles, on règle encore les affaires graves par un duel d’honneur.' },
    { id: 'forebear', name: 'Aïeul', fem: 'Aïeule', description: 'Les Aïeux descendent des guerriers du Ra Gada. Ils ont adopté certaines coutumes impériales et dominent des ports comme Sentinelle. Il existe aussi des Lhotuniques, qui cherchent une voie entre les deux partis et que chacun d’eux accuse de trahison.' },
  ],
  dunmer: [
    { id: 'house', name: 'Des Grandes Maisons', description: 'Votre famille dépend de Redoran, de Telvanni, d’Indoril, de Dres ou de Sadras. Votre Maison vous a donné un nom et un métier, et vous avez hérité de ses ennemis. Hlaalu a perdu son siège au conseil. L’esclavage est aboli, mais tout le monde n’a pas pardonné.' },
    { id: 'ashlander', name: 'Cendrais', fem: 'Cendraise', description: 'Les Cendrais sont des nomades. Ils n’ont jamais reconnu les dieux du Tribunal et honorent Azura, Boethia et Mephala depuis toujours. Leurs sages ont conservé la prophétie du Nérévarine à l’époque où le Temple la condamnait.' },
  ],
  khajiit: [
    { id: 'cathay', name: 'Cathay', description: 'Il naît quand Masser est croissante et Secunda pleine. C’est un bipède robuste, de taille humaine, et l’une des formes que l’on croise le plus souvent dans les caravanes.' },
    { id: 'cathay-raht', name: 'Cathay-raht', description: 'Il naît quand Masser et Secunda sont croissantes. Plus grand et plus fort que le Cathay, il devient souvent guerrier, et les Impériaux le surnomment « homme-jaguar ».' },
    { id: 'suthay', name: 'Suthay', description: 'Il naît quand Masser et Secunda sont nouvelles. C’est un bipède mince et rapide, qui marche sur la pointe des pattes.' },
    { id: 'suthay-raht', name: 'Suthay-raht', description: 'Il naît quand Masser est nouvelle et Secunda décroissante. Un peu plus grand que le Suthay, il saute remarquablement bien. On en voit beaucoup à Morrowind.' },
    { id: 'ohmes', name: 'Ohmes', description: 'Il naît quand Masser est nouvelle et Secunda pleine. Il ressemble tellement à un Elfe des bois que beaucoup d’Ohmes se tatouent le visage pour éviter la confusion.' },
    { id: 'ohmes-raht', name: 'Ohmes-raht', description: 'Il naît quand Masser est nouvelle et Secunda croissante. Proche d’un humain, il a cependant une queue et un pelage très court. On en fait souvent des ambassadeurs, car il met les étrangers à l’aise.' },
    { id: 'tojay', name: 'Tojay', description: 'Il naît quand Masser est croissante et Secunda nouvelle. Les livres décrivent mal cette forme, sans doute proche du Cathay, parce qu’elle vit dans les marais et les jungles du sud.' },
    { id: 'tojay-raht', name: 'Tojay-raht', description: 'Il naît quand Masser est croissante et Secunda décroissante. Plus grand que le Tojay, il vit dans les mêmes marais, et les érudits n’en savent guère davantage.' },
    { id: 'dagi', name: 'Dagi', description: 'Il naît quand Masser est décroissante et Secunda nouvelle. Petit et léger, il habite les hautes branches de la forêt de Tenmar. Il a un don pour la magie.' },
    { id: 'dagi-raht', name: 'Dagi-raht', description: 'Il naît quand Masser et Secunda sont décroissantes. Il est à peine plus grand que le Dagi. Il vit dans les mêmes arbres et possède le même don pour la magie.' },
    { id: 'alfiq', name: 'Alfiq', description: 'Il naît quand Masser est décroissante et Secunda pleine. Vous avez l’apparence d’un chat domestique, mais vous comprenez tout ce que l’on dit et vous savez lancer des sorts. Les gens essaient souvent de vous caresser sans demander.' },
    { id: 'alfiq-raht', name: 'Alfiq-raht', description: 'Il naît quand Masser est décroissante et Secunda croissante. Il est un peu plus grand que l’Alfiq, et il tient à ce que l’on fasse la différence.' },
    { id: 'pahmar', name: 'Pahmar', description: 'Il naît quand Masser est pleine et Secunda nouvelle. Il a l’allure d’un tigre et une carrure impressionnante, si bien qu’on l’engage souvent comme garde du corps.' },
    { id: 'pahmar-raht', name: 'Pahmar-raht', description: 'Il naît quand Masser est pleine et Secunda décroissante. Encore plus massif que le Pahmar, il peut défendre une porte à lui seul.' },
    { id: 'senche', name: 'Senche', description: 'Il naît quand Masser et Secunda sont pleines. C’est un quadrupède de la taille d’un grand fauve. Il accepte parfois de porter un cavalier, par amitié ou contre un paiement.' },
    { id: 'senche-raht', name: 'Senche-raht', description: 'Il naît quand Masser est pleine et Secunda croissante. C’est un quadrupède grand comme un cheval, plus lent que le Senche et beaucoup plus lourd. Voyez avec le MJ comment vous passerez les portes.' },
  ],
  orsimer: [
    { id: 'stronghold', name: 'D’une forteresse', description: 'Votre clan suit le code de Malacath. Le chef commande et il est le seul à prendre des épouses, mais la forgeronne et la sage-femme décident de beaucoup de choses. On entre dans une forteresse par la naissance, ou après avoir rendu un grand service.' },
    { id: 'orsinium', name: 'D’Orsinium', description: 'Vous venez de la grande cité des Orques, que l’on a reconstruite après chaque destruction. On y parle de commerce, de droit et d’ambassades autant que de métal, même si l’on entend toujours une forge dans la rue voisine.' },
  ],
  argonian: [
    { id: 'saxhleel', name: 'Saxhleel', description: 'C’est la forme la plus courante en dehors du Marais noir. Vous avez grandi près d’un Hist, et vous supportez mal de ne plus l’entendre quand vous vous éloignez.' },
    { id: 'lukiul', name: 'Lukiul', description: 'Ce mot veut dire « assimilé ». Vous avez grandi loin des Hist, dans une ville ou sur un domaine. Les Argoniens du Marais remarquent tout de suite que vous avez des gestes d’étranger.' },
    { id: 'naga', name: 'Naga', description: 'Les Nagas dépassent deux mètres et ont une large gueule garnie de crocs. Leurs tribus passent pour des bandes de brigands, si bien que les gens s’écartent sur leur passage.' },
    { id: 'agaceph', name: 'Agaceph', description: 'Les Agacephs ont le museau étroit, des couleurs vives et une queue en forme de fouet. Leurs tribus vivent au cœur du Marais et reçoivent peu de visiteurs.' },
    { id: 'paatru', name: 'Paatru', description: 'Un Paatru est large, trapu, et fait penser à un crapaud. On les dit paisibles, à condition de laisser leur étang tranquille.' },
    { id: 'sarpa', name: 'Sarpa', description: 'Les récits attribuent des ailes aux Sarpas. Les vôtres vous permettent de ralentir une chute, mais vous ne pouvez pas vraiment voler.' },
    { id: 'xal_krona', name: 'Xal-Krona', description: 'Ce sont des colosses, et l’on en parle beaucoup plus souvent qu’on n’en voit. Mettez-vous d’accord avec le MJ sur la taille exacte de votre personnage avant la première auberge.' },
    { id: 'hapsleet', name: 'Hapsleet', description: 'Cette tribu des zones humides est presque inconnue des étrangers, et les livres n’en disent rien d’utile. C’est à vous d’imaginer ses coutumes avec le MJ.' },
  ],
  altmer: [],
  bosmer: [
    { id: 'bosmer', name: 'De Val-Boisé', description: 'Vous respectez le Pacte vert. Vous mangez de la viande, vous dormez dans du bois vivant, et vous connaissez par cœur les histoires que racontaient les conteurs de votre village.' },
    { id: 'vinedusk', name: 'Éclaireur Vinedusk', fem: 'Éclaireuse Vinedusk', description: 'Les éclaireurs Vinedusk surveillent les lisières de la forêt, du côté de la Marche de la Camarde. Leurs patrouilles les emmènent souvent à l’extérieur, et chacun doit alors décider jusqu’où il respecte le Pacte vert.' },
  ],
  nord: [
    { id: 'nord', name: 'De Bordeciel', description: 'Vous venez de l’une des châtelleries, Blancherive, Vendeaume, Faillaise ou une autre. On y juge les gens sur ce qu’ils font, et l’on s’en souvient pendant des années.' },
    { id: 'skaal', name: 'Skaal', description: 'Les Skaals sont un petit peuple du nord de Solstheim. Ils croient en un seul Créateur et ne prennent à la nature que ce dont ils ont besoin. Un chamane conseille le village et cherche les présages dans le vent.' },
  ],
  maormer: [
    { id: 'maormer', name: 'De Pyandonea', description: 'Vous avez la peau pâle ou bleutée et des yeux laiteux. Vous avez grandi sur le pont d’un navire, et vous dormez mal quand le sol ne bouge pas.' },
    { id: 'leviathan', name: 'Léviathan', description: 'Vous mesurez une tête et demie de plus qu’un Nordique et vous avez des écailles. Les capitaines maormers placent les Léviathans à la proue, parce que beaucoup d’équipages préfèrent se rendre en les voyant.' },
  ],
  sload: [
    { id: 'sload', name: 'De Thras', description: 'Vous avez atteint la forme adulte, lourde et à l’aise sur terre comme dans l’eau. Vous parlez lentement, et vos interlocuteurs finissent souvent vos phrases à votre place.' },
    { id: 'sea_sload', name: 'Sload des mers', description: 'Vous êtes fait pour les grands fonds plus que pour la terre ferme. Il faut mouiller votre peau chaque jour, ce qui rendra pénible la traversée d’un désert.' },
  ],
  imga: [
    { id: 'imga', name: 'De bonne société', description: 'Vous portez la perruque et la poudre, ainsi qu’un titre de baron qu’aucun registre ne confirme. Vous connaissez l’étiquette d’Alinor mieux que la plupart des Altmers.' },
    { id: 'imga_wild', name: 'Des bois', description: 'Votre famille n’a jamais compris à quoi servait une perruque. Vous vivez dans les arbres, et vos cousins de la ville vous font beaucoup rire, même si vous les aimez bien.' },
  ],
  ayleid: [
    { id: 'ayleid', name: 'De sang pur', description: 'Votre lignée se cache depuis des siècles. L’ancienne langue des Ayléides est votre langue maternelle, et vous devez faire attention à ne pas la parler devant n’importe qui.' },
    { id: 'ayleid_blood', name: 'De sang mêlé', description: 'Vos parents étaient des gens ordinaires. Vous avez découvert la vérité par hasard, grâce à un bijou, à un rêve ou à une vieille porte qui s’est ouverte devant vous.' },
  ],
  tsaesci: [
    { id: 'serpent', name: 'Serpent', description: 'Vous avez des écailles et des pupilles fendues, et vous vivez beaucoup plus longtemps que vous ne le dites. En public, vous gardez votre capuche, même en été.' },
    { id: 'assimilated', name: 'Sang dilué', description: 'Vos ancêtres ont servi Reman. Il vous en reste une souplesse étonnante, un sabre, et une grand-mère qui n’a jamais voulu répondre à vos questions.' },
  ],
  minotaur: [
    { id: 'civilized', name: 'Des villes', description: 'Vous avez travaillé parmi les humains comme garde, porteur ou mercenaire. Vous savez signer votre nom, et vous avez pris l’habitude de passer les portes de biais.' },
    { id: 'wild', name: 'Des ruines', description: 'Votre famille garde un lieu de l’Empire alessien depuis plusieurs siècles. Personne n’est jamais venu vous dire que vous pouviez arrêter.' },
  ],
  falmer_corrupted: [
    { id: 'feral', name: 'Des galeries', description: 'Vous avez grandi dans une ruche souterraine, entre les chaurus et les chamanes. Vous vous exprimez par des gestes et des claquements de langue, et avec les quelques mots que vous avez appris.' },
    { id: 'awakened', name: 'Éveillé', fem: 'Éveillée', description: 'Vous avez des souvenirs qui ne peuvent pas être les vôtres. Vous revoyez une chapelle, vous entendez une chanson, et vous cherchez à savoir d’où ils viennent.' },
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
  { id: 'warrior', name: 'Guerrier', fem: 'Guerrière', description: 'Vous avez appris le métier des armes dans une troupe, avec un instructeur, un uniforme et une solde qui arrivait en retard.', core: ['melee-combat', 'defense', 'athletics'], side: ['survival', 'ranged-combat', 'perception'] },
  { id: 'barbarian', name: 'Barbare', description: 'Personne ne vous a donné de leçon. Vous avez appris à vous battre dehors, contre des bêtes et des gens qui avaient faim.', core: ['survival', 'melee-combat', 'athletics'], side: ['ranged-combat', 'defense', 'perception'] },
  { id: 'knight', name: 'Chevalier', fem: 'Chevalière', description: 'Vous portez l’armure et vous connaissez les usages. Pour vous, la façon dont on gagne un combat compte autant que la victoire.', core: ['defense', 'melee-combat', 'speech'], side: ['athletics', 'restoration', 'perception'] },
  { id: 'crusader', name: 'Croisé', fem: 'Croisée', description: 'Vous vous battez pour une cause à laquelle vous croyez, et vous soignez ceux qui tombent à vos côtés.', core: ['restoration', 'melee-combat', 'defense'], side: ['destruction', 'athletics', 'speech'] },
  { id: 'archer', name: 'Archer', fem: 'Archère', description: 'Vous préférez régler les problèmes de loin. Quand l’ennemi se rapproche, vous savez courir et trouver une meilleure place.', core: ['ranged-combat', 'athletics', 'perception'], side: ['survival', 'stealth', 'melee-combat'] },
  { id: 'scout', name: 'Éclaireur', fem: 'Éclaireuse', description: 'Vous partez devant les autres pour repérer le chemin et compter l’ennemi, puis vous revenez leur dire ce qui les attend.', core: ['survival', 'perception', 'stealth'], side: ['ranged-combat', 'athletics', 'melee-combat'] },
  { id: 'monk', name: 'Moine', fem: 'Moniale', description: 'On vous a enseigné le calme et la maîtrise du corps. Vous vous déplacez sans bruit, et vous n’avez pas besoin d’une lame pour vous défendre.', core: ['melee-combat', 'stealth', 'athletics'], side: ['defense', 'restoration', 'perception'] },
  { id: 'assassin', name: 'Assassin', fem: 'Assassine', description: 'Votre travail consiste à approcher quelqu’un sans qu’il le sache et à ne frapper qu’une fois, de près ou de loin.', core: ['stealth', 'ranged-combat', 'melee-combat'], side: ['lockpicking', 'athletics', 'perception'] },
  { id: 'thief', name: 'Voleur', fem: 'Voleuse', description: 'Vous savez entrer chez les gens, trouver ce qui a de la valeur et repartir avant qu’ils se réveillent.', core: ['lockpicking', 'stealth', 'pickpocket'], side: ['perception', 'athletics', 'speech'] },
  { id: 'acrobat', name: 'Acrobate', description: 'Vous passez par les toits, où les gardes pensent rarement à regarder. Vos mains sont aussi agiles que vos jambes.', core: ['athletics', 'stealth', 'pickpocket'], side: ['ranged-combat', 'perception', 'lockpicking'] },
  { id: 'rogue', name: 'Roublard', fem: 'Roublarde', description: 'Vous essayez d’abord de parler. Si cela ne marche pas, vous trichez, et vous savez cogner quand on s’en aperçoit.', core: ['speech', 'melee-combat', 'pickpocket'], side: ['defense', 'athletics', 'stealth'] },
  { id: 'agent', name: 'Agent', fem: 'Agente', description: 'Vous travaillez sous un faux nom, pour des gens qui prétendront ne pas vous connaître si l’affaire tourne mal.', core: ['speech', 'stealth', 'illusion'], side: ['lockpicking', 'melee-combat', 'pickpocket'] },
  { id: 'bard', name: 'Barde', description: 'Vous connaissez beaucoup d’histoires et vous sentez laquelle votre public a envie d’entendre. Les gens vous parlent facilement.', core: ['speech', 'illusion', 'perception'], side: ['restoration', 'melee-combat', 'survival'] },
  { id: 'pilgrim', name: 'Pèlerin', fem: 'Pèlerine', description: 'Vous marchez depuis longtemps. En route, vous avez appris à parler à tout le monde, à soigner un pied blessé et à faire un feu sous la pluie.', core: ['survival', 'speech', 'restoration'], side: ['perception', 'ranged-combat', 'athletics'] },
  { id: 'healer', name: 'Guérisseur', fem: 'Guérisseuse', description: 'Vous soignez les gens sans leur demander qui ils sont. Cette habitude vous a déjà attiré des ennuis et vous ne comptez pas en changer.', core: ['restoration', 'speech', 'alteration'], side: ['perception', 'survival', 'illusion'] },
  { id: 'mage', name: 'Mage', description: 'Vous avez étudié la magie dans les livres, puis vous avez voulu essayer ce qu’ils déconseillaient.', core: ['destruction', 'restoration', 'alteration'], side: ['conjuration', 'illusion', 'perception'] },
  { id: 'sorcerer', name: 'Sorcier', fem: 'Sorcière', description: 'Vous appelez des créatures venues d’ailleurs. Avec l’expérience, vous avez appris à bien choisir vos mots quand vous leur demandez quelque chose.', core: ['conjuration', 'illusion', 'destruction'], side: ['alteration', 'perception', 'defense'] },
  { id: 'battlemage', name: 'Mage de guerre', description: 'Vous portez une cuirasse et vous lancez vos sorts depuis la ligne de front, au milieu des soldats.', core: ['destruction', 'conjuration', 'defense'], side: ['melee-combat', 'alteration', 'athletics'] },
  { id: 'spellsword', name: 'Lame-sorcière', description: 'Vous vous battez avec une épée dans une main et un sort dans l’autre. Vous louez vos services, et vous restez rarement longtemps chez le même employeur.', core: ['melee-combat', 'destruction', 'alteration'], side: ['defense', 'restoration', 'athletics'] },
  { id: 'nightblade', name: 'Lame noire', description: 'Vous mêlez la magie et la discrétion. Vous pouvez effacer votre ombre en entrant et brouiller la mémoire d’un témoin avant de partir.', core: ['illusion', 'stealth', 'melee-combat'], side: ['alteration', 'destruction', 'lockpicking'] },
  { id: 'witchhunter', name: 'Chasseur de sorcières', fem: 'Chasseuse de sorcières', description: 'Vous traquez les nécromanciens. Pour les vaincre, vous avez étudié leurs méthodes, et vous gardez toujours un bon arc à portée de main.', core: ['ranged-combat', 'conjuration', 'restoration'], side: ['perception', 'survival', 'alteration'] },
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
  warrior: { weapon: 'Épée de la Légion, au matricule limé', weaponType: 'one-hand', item: 'Pierre à aiguiser', keepsake: 'Le gobelet d’un camarade de chambrée' },
  barbarian: { weapon: 'Hache de bûcheron à long manche', weaponType: 'two-hands', item: 'Peau d’ours roulée', keepsake: 'Une dent du loup qui a failli vous tuer' },
  knight: { weapon: 'Épée de famille au pommeau gravé', weaponType: 'one-hand', item: 'Bâton de cire et sceau personnel', keepsake: 'Un gant offert par quelqu’un que vous n’avez pas revu' },
  crusader: { weapon: 'Masse bénie au temple d’Arkay', weaponType: 'one-hand', item: 'Bandages et fil à recoudre', keepsake: 'La liste des morts pour qui vous priez' },
  archer: { weapon: 'Arc court en if', weaponType: 'bow', item: 'Douze flèches et une corde de rechange', keepsake: 'La pointe de votre première flèche' },
  scout: { weapon: 'Arc de chasse', weaponType: 'bow', item: 'Carte des sentiers, annotée de votre main', keepsake: 'Le sifflet de votre ancien chef de patrouille' },
  monk: { weapon: 'Bâton de marche ferré', weaponType: 'two-hands', item: 'Sandales de corde', keepsake: 'Un caillou ramassé dans le jardin du monastère' },
  assassin: { weapon: 'Dague noircie à la suie', weaponType: 'light', item: 'Fiole de poison vide', keepsake: 'Un contrat que vous n’avez pas voulu remplir' },
  thief: { weapon: 'Couteau à lame courte', weaponType: 'light', item: 'Trousse de crochets', keepsake: 'La première clé que vous avez volée' },
  acrobat: { weapon: 'Dague à lancer', weaponType: 'light', item: 'Corde fine de quinze mètres', keepsake: 'Un ruban du costume de votre ancienne troupe' },
  rogue: { weapon: 'Rapière qui n’est pas encore payée', weaponType: 'one-hand', item: 'Paire de dés pipés', keepsake: 'La lettre d’un ami à qui vous devez de l’argent' },
  agent: { weapon: 'Stylet caché dans une botte', weaponType: 'light', item: 'Trois sauf-conduits à des noms différents', keepsake: 'La moitié d’une pièce, dont un autre garde le reste' },
  bard: { weapon: 'Épée courte de théâtre, réaffûtée', weaponType: 'one-hand', item: 'Luth auquel il manque une corde', keepsake: 'Le brouillon d’une chanson interdite' },
  pilgrim: { weapon: 'Bourdon de pèlerin', weaponType: 'two-hands', item: 'Briquet et amadou dans une boîte étanche', keepsake: 'Un sachet de terre de chez vous' },
  healer: { weapon: 'Couteau à herbes', weaponType: 'light', item: 'Sacoche de plantes séchées', keepsake: 'Le dessin d’un enfant que vous avez soigné' },
  mage: { weapon: 'Bâton de frêne', weaponType: 'two-hands', item: 'Carnet de sorts taché d’encre', keepsake: 'La lettre de renvoi de votre école' },
  sorcerer: { weapon: 'Dague rituelle ébréchée', weaponType: 'light', item: 'Craie, sel et trois bougies', keepsake: 'La bague de la première personne que vous avez rappelée' },
  battlemage: { weapon: 'Masse de guerre', weaponType: 'one-hand', item: 'Gemme spirituelle vide', keepsake: 'L’insigne de votre compagnie, à moitié fondu' },
  spellsword: { weapon: 'Sabre au fil gravé de runes', weaponType: 'one-hand', item: 'Votre dernier contrat de mercenaire', keepsake: 'Le foulard de votre ancien régiment' },
  nightblade: { weapon: 'Lame courte au métal mat', weaponType: 'light', item: 'Gants de velours noir', keepsake: 'Le portrait de quelqu’un qui ne se souvient plus de vous' },
  witchhunter: { weapon: 'Arbalète à carreaux d’argent', weaponType: 'bow', item: 'Livre de prières annoté', keepsake: 'L’amulette d’une victime que vous n’avez pas pu sauver' },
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
  imperial: '{Nom} a grandi en Cyrodiil, dans un bourg qui vivait de sa garnison. Enfant, {il} portait le pain à la caserne et connaissait tous les soldats par leur prénom, si bien que l’Empire lui paraissait une grande famille un peu désordonnée. Les choses se sont compliquées avec l’âge.',
  breton: '{Nom} a grandi à Haltevoie, dans une famille qui avait un cousin à la cour et un procès en cours contre ses voisins. On y parlait d’héritage à tous les repas. Un matin, {il} en a eu assez et a pris la route de Cyrodiil avec un peu d’argent emprunté à sa tante.',
  nord: '{Nom} vient de Blancherive, d’une famille qui s’est déchirée à propos de Talos et du traité. Des mots très durs ont été prononcés entre frères et sœurs. Le lendemain, {il} a fait son sac et a franchi les montagnes vers le sud, en se promettant de revenir quand tout le monde se serait calmé.',
  redguard: '{Nom} vient de Lenclume, d’un village où les anciens racontent encore comment ils ont chassé le Domaine sans l’aide de personne. Comme le travail manquait, {il} a fini par passer la frontière, malgré les reproches de sa mère, pour aller gagner sa vie chez les Impériaux.',
  dunmer: '{Nom} vient de Morrowind, où sa famille n’a jamais retrouvé la maison perdue pendant l’Année rouge. Après des années à vivre chez des cousins, {il} a pris un bateau vers l’ouest avec une petite urne de cendres dans son sac. Personne, dans l’Empire, n’a jamais su prononcer correctement son nom.',
  khajiit: '{Nom} a passé son enfance dans une caravane d’Elsweyr et a vu la moitié de Tamriel depuis l’arrière d’un chariot. Aux portes des villes, les gardes fouillaient toujours les mêmes sacs. Un hiver, la caravane a dû repartir plus tôt que prévu et {il} a choisi de rester en Cyrodiil.',
  altmer: '{Nom} a grandi dans l’Archipel de l’Automne, où ses professeurs lui promettaient un bel avenir. Le Thalmor lui a un jour demandé de dénoncer un ami, et {il} a refusé. Il a fallu partir la nuit même, sans prévenir personne, et recommencer une vie en terre impériale, au milieu de gens qui se taisent dès qu’ils entendent son accent.',
  bosmer: '{Nom} a grandi à Val-Boisé, dans un village perché où tout le monde se connaissait. Quand le Thalmor a commencé à recruter de force dans la région, {il} a traversé la frontière avec son arc et la ferme intention de respecter le Pacte vert. Trouver un repas sans légumes dans une auberge de Cyrodiil lui prend encore une bonne partie de la soirée.',
  orsimer: '{Nom} a appris à forger avant d’apprendre à lire. Un hiver, son clan n’a plus eu de quoi nourrir tout le monde, et {il} a pris la route de la plaine pour chercher du travail. Depuis, les gens lui proposent toujours de porter des caisses avant de lui demander ce qu’{il} sait faire.',
  argonian: '{Nom} a quitté le Marais noir parce que l’Hist de son village le demandait. L’arbre n’a pas donné de raison. Alors {il} a remonté le Niben de port en port, en acceptant tous les petits travaux que l’on confie à quelqu’un qui respire sous l’eau, et en attendant de comprendre.',
  maormer: '{Nom} servait sur un navire de Pyandonea qui s’est brisé dans une tempête, au large de la Côte d’Or. Des pêcheurs lui ont donné une couverture et une place près de leur feu avant de bien regarder ses yeux. Depuis ce jour, {il} raconte à tout le monde que sa famille vient d’une île dont on n’a jamais entendu parler.',
  sload: '{Nom} a quitté Thras pour conclure une affaire en Cyrodiil, qui devait lui prendre un mois. La négociation a duré des années, et {il} a fini par s’habituer à ce pays où tout le monde se dépêche. Les douaniers, eux, demandent encore à voir ses papiers deux fois.',
  imga: '{Nom} a quitté Val-Boisé avec une perruque poudrée et l’adresse d’un seigneur altmer qui lui avait écrit une lettre très aimable. Sur place, le seigneur ne se souvenait plus de la lettre. Tout le village avait fêté son départ et {il} n’a pas eu le courage de rentrer, alors il a fallu trouver une place dans l’Empire.',
  falmer: '{Nom} a passé son enfance dans un sanctuaire glacé de Bordeciel, avec quelques anciens qui se croyaient les derniers de leur peuple. Quand le plus vieux est mort, {il} a voulu savoir s’il en existait d’autres ailleurs. Le voyage n’a rien donné, si ce n’est la visite d’un collectionneur qui lui a proposé un bon prix pour son crâne.',
  ayleid: '{Nom} a vécu sous des noms d’emprunt, en allant de ruine en ruine, comme ses parents l’avaient toujours fait. On lui avait appris à ne jamais lire une inscription à voix haute devant des étrangers. Un soir de fatigue, {il} a oublié la consigne devant un collectionneur, et il a fallu disparaître une fois de plus.',
  tsaesci: '{Nom} a débarqué d’Akavir dans une cale fermée, après une traversée dont l’équipage ne veut toujours pas parler. Il a fallu apprendre la langue en écoutant les gens derrière une porte. Peu à peu, {il} a trouvé sa place dans l’Empire, à condition de garder une capuche et de ne jamais rester trop longtemps dans la même ville.',
  ka_po_tun: '{Nom} a traversé l’océan avec une expédition d’Akavir, dont il ne reste aujourd’hui qu’un journal de bord que personne à Tamriel ne sait lire. En attendant de trouver un navire pour rentrer, {il} a appris la langue du pays. Il lui a fallu apprendre aussi à garder son calme quand les aubergistes lui parlent de sucrelune.',
  tang_mo: '{Nom} a quitté les îles des Tang Mos par curiosité, à bord du premier navire assez grand pour aller loin. Le navire a coulé en vue de la côte. Des pêcheurs lui ont donné une soupe et des vêtements secs, et {il} a trouvé ces gens si gentils que l’envie lui est venue de visiter le reste du pays.',
  akaviri: '{Nom} descend d’une famille akavirie qui a longtemps servi les Lames. Chez ses parents, le sabre dormait sous le plancher et l’on changeait de sujet quand un enfant posait des questions. En apprenant que le Thalmor tenait encore la liste de ces familles, {il} a préféré partir sur les routes plutôt que d’attirer des ennuis aux siens.',
  dremora: '{Nom} a répondu à l’appel d’un invocateur maladroit, qui est mort pendant le rituel. Le cercle a tenu et la route d’Oblivion s’est refermée, alors il a fallu apprendre à vivre ici, à manger, à dormir et à dire pardon quand on bouscule quelqu’un. Après quelques mois, {il} savait à peu près se tenir dans une auberge.',
  falmer_corrupted: '{Nom} a suivi un courant d’air jusqu’à la surface, loin des galeries de Bordeciel. En haut, une vieille bergère a fini par comprendre ses gestes et lui a appris quelques mots. À la mort de cette femme, {il} a repris la route vers le sud, en tâtant le chemin avec un bâton.',
  minotaur: '{Nom} a longtemps porté les caisses d’une compagnie de mercenaires de Cyrodiil. Les hommes ont d’abord gardé leurs distances, puis ils ont remarqué que l’ennemi en faisait autant et lui ont confié leur enseigne. Quand la compagnie s’est séparée, {il} a dû chercher du travail dans un pays où les gens s’enfuient en voyant ses cornes.',
  centaur: '{Nom} a quitté sa harde de Val-Boisé au galop, pour rattraper un braconnier qui avait blessé l’un des siens. La poursuite a duré des semaines et a franchi deux frontières. Au bout du compte, le braconnier s’est perdu dans une ville, et {il} a découvert ce jour-là ce qu’était un escalier.',
  goblin: '{Nom} a quitté sa tribu avec un sac de pièges et l’idée de les vendre au marché. La première fois, on a surtout appelé la garde. Mais {il} a de la patience, et un vieux ferrailleur a fini par lui louer un coin de son atelier, à condition de garder la moitié de l’argent et de tirer le rideau quand un client entrait.',
  ogre: '{Nom} a loué ses bras à une caravane de Hauteroche, contre trois repas par jour. Le patron pensait faire une bonne affaire et a changé d’avis à la fin de la première semaine. Mais ses chariots ne restaient plus jamais dans les ornières, alors {il} a pu faire tout le voyage jusqu’en Cyrodiil.',
  riekling: '{Nom} a quitté Solstheim par erreur, en s’endormant dans un tonneau de poisson que l’on chargeait sur un navire. Sa tribu a dû partir sans l’attendre. Avec sa lance et quelques mots de nordique, {il} a traversé tout le pays à pied, en suivant des groupes de voyageurs qui ne s’en rendaient pas toujours compte.',
  harpy: '{Nom} nichait avec ses sœurs sur une falaise, au-dessus d’une vieille route que l’Empire a décidé de rouvrir. Les soldats sont venus avec des filets et la famille s’est dispersée. Comme une aile blessée lui interdisait de voler loin, {il} a trouvé abri dans une grange, puis du travail chez le fermier, qui n’avait plus peur des loups.',
  lamia: '{Nom} vivait dans une citerne en ruine, où des pèlerins laissaient parfois du pain et posaient des questions. Une fillette du village voisin venait plus souvent que les autres et lui a appris à parler. Quand la citerne s’est effondrée, {il} a suivi la rivière jusqu’aux terres habitées, avec l’espoir d’y trouver d’autres gens aussi aimables.',
  dreugh: '{Nom} a suivi un chant étrange jusque dans l’estuaire et a fini dans un filet de pêche. Les pêcheurs voulaient vendre sa carapace. Leur patronne a trouvé plus intéressant de lui faire remonter les ancres perdues, et {il} a travaillé pour elle pendant deux saisons, en dormant dans le bassin du port.',
}

/** Remplace l'origine quand la lignée raconte quelque chose de plus précis. */
const LINEAGE_STORY: Record<string, string> = {
  imperial_colovian: '{Nom} a grandi dans une ferme de Colovie, au milieu des vignes, dans une région où l’on envoie un enfant sur deux à la Légion. Sa mère espérait garder les siens. Pourtant, {il} a quitté la maison avant ses vingt ans, un matin de vendanges, en promettant d’écrire.',
  imperial_nibenese: '{Nom} a grandi sur les quais du Niben, entre les marchands de soie et les prêteurs. Très tôt, {il} a su reconnaître un client qui n’a pas de quoi payer. Son père tenait une petite boutique, qui a brûlé une nuit où il devait beaucoup d’argent, et la famille a dû se disperser.',
  breton_reachman: '{Nom} vient d’un clan de la Crevasse et porte ses tatouages sur le visage. Des soldats ont brûlé le campement quand {il} avait une dizaine d’années, et une guérisseuse de Hauteroche a accepté de l’élever avec ses propres enfants. À l’âge adulte, il a bien fallu quitter le village et affronter les postes de garde, où l’on prend ces tatouages pour des aveux.',
  nord_skaal: '{Nom} a quitté le village skaal, sur l’île de Solstheim, parce que le chamane avait vu un présage dans le vent et qu’il fallait quelqu’un pour le suivre. Sur le continent, {il} a découvert que la forêt et le gibier appartenaient à des gens, et qu’il fallait un papier pour dormir au bord d’une route.',
  redguard_crown: '{Nom} vient d’une famille des Couronnes, où l’on apprend les dieux de Yokuda avant le nom des rois. Un duel a mal tourné et la famille adverse a réclamé du sang. Pour éviter une vengeance qui aurait duré vingt ans, {il} a accepté de passer la frontière et de ne plus porter le nom de son père.',
  redguard_forebear: '{Nom} a grandi à Sentinelle, chez des marchands du parti des Aïeux qui faisaient affaire avec tout le monde, l’Empire compris. À seize ans, {il} accompagnait déjà les chargements jusqu’en Cyrodiil. Une mauvaise saison a ruiné la maison, et il a fallu trouver un autre moyen de gagner sa vie.',
  dunmer_house: '{Nom} a servi pendant des années une Grande Maison de Morrowind, et pensait y finir ses jours. Seulement, le conseil a changé d’avis sur une vieille affaire et il fallait un responsable. Un cousin l’a su avant tout le monde, et {il} a eu une nuit pour passer la frontière.',
  dunmer_ashlander: '{Nom} vient d’un campement cendrais que la cendre avait fini par recouvrir presque entièrement. Comme les bêtes mouraient, la sage du clan a demandé à quelques jeunes d’aller chercher des pâtures ailleurs. Pendant toute une année, {il} a marché vers l’ouest sans en trouver qui ne soient pas déjà à quelqu’un.',
  bosmer_vinedusk: '{Nom} a patrouillé pendant des années à la lisière de Val-Boisé et en connaît tous les sentiers de contrebande. Un jour, le Thalmor a exigé la liste de ceux qui les empruntaient. Beaucoup étaient des familles en fuite, alors {il} a brûlé la liste et les a suivies de l’autre côté de la frontière.',
  orsimer_stronghold: '{Nom} a grandi dans une forteresse où il n’y avait qu’une place de chef, déjà prise par quelqu’un qui comptait la garder. Après une dispute dont tout le clan se souvient encore, {il} a emporté ses outils et a descendu la montagne pour voir comment vivaient les autres.',
  orsimer_orsinium: '{Nom} a travaillé aux forges d’Orsinium, où son maître lui a remis un jour une lettre qui devait lui ouvrir les portes d’un grand atelier de la Cité impériale. L’armurier à qui elle était destinée était mort depuis un an. Faute de pouvoir payer le voyage de retour, {il} a cherché du travail sur place.',
  argonian_lukiul: '{Nom} a grandi dans une ville impériale, loin de tout Hist, et n’a jamais mis les pieds au Marais noir. Au port, les autres Argoniens lui parlaient lentement, comme à un enfant. Après la mort de ses parents, {il} a pris la route du sud pour aller voir cet arbre dont on lui parlait tant, et l’argent a manqué avant la frontière.',
  imga_imga_wild: '{Nom} vient des forêts profondes de Val-Boisé et n’a jamais porté de perruque. Un jour, un cousin installé en ville a envoyé une invitation pour les fêtes, et {il} a fait le voyage par politesse. À la porte, la garde a cru à une évasion de ménagerie, et il a fallu courir longtemps, du mauvais côté de la frontière.',
  ayleid_ayleid_blood: '{Nom} a grandi dans un village ordinaire, avec des rêves dans une langue que personne ne parlait. À la mort de sa grand-mère, {il} a reçu une bague ancienne qui brillait près de certaines pierres. L’envie de comprendre a été la plus forte, et une ruine en a entraîné une autre.',
  tsaesci_assimilated: '{Nom} a grandi en Cyrodiil, dans une famille qui range le sabre sous le lit et change de sujet quand on parle d’Akavir. Un jour, un inconnu a posé des questions sur leur nom au marché. La maison a été vendue dans la semaine, chacun est parti de son côté, et {il} n’a plus jamais donné son vrai nom.',
  minotaur_wild: '{Nom} gardait une ruine alessienne dans la montagne, comme sa famille l’avait fait pendant des siècles. Des fouilleurs sont venus un jour avec un permis impérial et ont tout emporté dans des caisses. Alors {il} a suivi les chariots, puisque c’était leur contenu qu’on lui avait demandé de garder.',
}

const ARREST_STORY: Record<TesClassId, string> = {
  warrior: 'Un engagement dans une compagnie de soldats lui a donné un toit et des camarades. Puis un officier a ordonné de brûler un hameau dont les habitants avaient caché des vivres, et {il} a refusé devant tout le monde. Les autres lui donnaient raison, mais aucun n’a voulu le répéter au juge.',
  barbarian: 'Pendant plusieurs années, la chasse et les travaux de force lui ont suffi pour vivre. Un jour, à un poste-frontière, un sergent a voulu garder son arme en prétendant qu’il fallait une autorisation. Le ton est monté, {il} a refusé de la lâcher, et ils ont dû s’y mettre à six pour la lui prendre.',
  knight: 'Une vieille dame sans héritier lui a offert une armure et un cheval, en échange de sa protection. {Il} a pris ce serment très au sérieux. Quand un jeune noble a insulté la dame en public, {il} a accepté le duel et a gagné, sans savoir que le perdant avait un oncle magistrat.',
  crusader: 'Des prêtres d’Arkay lui ont donné un lit, puis une raison de se battre. {Il} a fini par apprendre qu’un notable de la région gardait un autel daedrique dans sa cave, et a forcé la porte pour le détruire. Quand la garde est arrivée, l’autel avait disparu, et il ne restait qu’une porte cassée et un notable très en colère.',
  archer: 'Comme son arc était son seul bien, {il} a vendu du gibier aux auberges, sans toujours demander à qui appartenait la forêt. Un soir, une de ses flèches s’est retrouvée dans la cuisse d’un percepteur. {Il} jure encore avoir visé le cerf, et c’est sans doute vrai.',
  scout: 'Des marchands ont commencé à lui payer un bon prix pour les guider par des chemins sûrs. Afin de mieux travailler, {il} a dessiné une carte des sentiers et y a noté les heures de passage des patrouilles. L’officier qui a trouvé cette carte dans son sac a tout de suite pensé à de l’espionnage.',
  monk: 'Un petit monastère de montagne lui a ouvert sa porte, et {il} y a passé des années tranquilles. Lors d’une visite au marché, deux gardes s’en sont pris à un vieil homme qui ne pouvait pas payer sa place, et {il} les a désarmés à mains nues. Vexés, ils ont écrit dans leur rapport qu’une bande de dix brigands les avait attaqués.',
  assassin: 'Faute de mieux, {il} a commencé à accepter des contrats, en choisissant ses cibles parmi des gens que personne ne pleurerait. Le dernier paraissait simple. Mais le commanditaire avait eu des remords et prévenu la victime, si bien que des gardes attendaient derrière le rideau.',
  thief: 'La faim lui a appris à ouvrir les portes, et l’habitude est restée. {Il} avait si bonne réputation dans le métier qu’un marchand lui a proposé de l’argent pour essayer un coffre que l’on disait inviolable. Le coffre s’est ouvert en une minute, devant le capitaine de la garde, que le marchand avait invité à la démonstration.',
  acrobat: 'Une troupe de saltimbanques cherchait quelqu’un qui n’ait pas le vertige, et {il} a parcouru les foires avec elle pendant plusieurs étés. Un soir, après quelques verres, un camarade a parié que personne ne pourrait traverser les toits du poste-frontière sans se faire voir. Tout s’est bien passé jusqu’à la dernière tuile, qui a cédé au-dessus du corps de garde.',
  rogue: 'De ville en ville, {il} a vécu de petites affaires, de parties de cartes et de quelques mensonges sans gravité. La meilleure a été la vente d’un cheval, le même, à deux officiers différents. {Il} comptait partir avant qu’ils ne se rencontrent, mais ils se connaissaient depuis l’école et dînaient ensemble ce soir-là.',
  agent: 'Quelqu’un a remarqué que les gens lui faisaient facilement confiance et lui a proposé un travail bien payé. Il suffisait de porter des lettres sans poser de questions, et {il} en a porté beaucoup. La dernière était adressée à une personne qui n’existait pas, et le capitaine qui l’a ouverte attendait cela depuis un mois.',
  bard: 'Un vieux musicien lui a légué son luth et une centaine de chansons, et {il} en a ajouté quelques-unes. Celle qui avait le plus de succès parlait du Traité de l’Or Blanc. Un soir, dans une taverne de garnison, {il} l’a chantée en entier alors que le noble dont se moquait le troisième couplet était assis au fond de la salle.',
  pilgrim: 'Après un hiver difficile, {il} a fait le vœu de suivre à pied une ancienne route de pèlerinage. La guerre l’avait coupée en deux, et personne ne savait très bien qui surveillait quoi. Au dernier poste, on lui a expliqué que son sauf-conduit portait le mauvais sceau et que cela suffisait pour l’accuser d’espionnage.',
  healer: 'Une guérisseuse lui a appris son métier, et {il} a ouvert près d’un carrefour une petite salle de soins où l’on entrait sans donner son nom. Une nuit, des inconnus ont amené un blessé et sont repartis avec lui avant l’aube. L’homme commandait une bande de rebelles, et l’on a reconnu les points de suture.',
  mage: 'Ses économies ont servi à payer des études de magie, qu’{il} n’a pas terminées à cause d’un désaccord sur les précautions à prendre. Un peu plus tard, une de ses expériences a transformé l’eau d’un puits en brouillard, et tout un village n’y a rien vu pendant trois jours. {Il} a laissé un mot d’excuses, qui portait malheureusement sa signature.',
  sorcerer: 'Un livre acheté pour presque rien lui a appris à rappeler les morts, et {il} s’en servait pour rendre service, quand une famille cherchait un testament ou voulait dire adieu. La dernière fois, il s’agissait de demander à un homme où il avait caché son argent. Sa veuve n’était pas au courant et elle est entrée dans la pièce au mauvais moment.',
  battlemage: 'Une compagnie qui manquait de mages lui a appris à lancer le feu et à porter la cuirasse. Quand des pillards ont attaqué un village, {il} les a arrêtés d’un seul sort, et les habitants voulaient déjà organiser une fête en son honneur. Malheureusement, la grange du juge de paix se trouvait juste derrière, avec toute sa récolte.',
  spellsword: 'Avec un peu de magie et un bon coup d’épée, {il} n’a pas eu de mal à trouver une place dans une compagnie de mercenaires. Une nuit, pendant son tour de garde, les chefs ont décidé de changer de camp et de lever le bivouac. Personne n’a pensé à le lui dire, et au matin les soldats de l’Empire étaient là.',
  nightblade: 'Peu à peu, {il} a découvert que l’on payait cher les gens capables d’entrer quelque part sans que personne s’en souvienne. Lors de sa dernière visite, sa magie a effacé son ombre et brouillé la mémoire du domestique qui dormait près de la porte. Il y en avait un deuxième dans la cuisine.',
  witchhunter: 'Un nécromancien avait déterré plusieurs morts dans un village où {il} avait des amis, et leurs familles lui ont demandé de l’aide. La piste a duré tout un hiver et menait à une belle maison, au bord d’une place, qui était celle du bailli. {Il} a voulu présenter ses preuves au tribunal, où le bailli siégeait ce jour-là.',
}

const CLOSING_STORY =
  'On lui a mis les fers le soir même, sans parler de procès, et depuis {il} attend dans une vieille forteresse impériale, à la frontière entre Cyrodiil et Lenclume, où l’on a inscrit son nom dans le registre sans indiquer de date de sortie.'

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
