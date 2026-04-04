/**
 * Données pour la création de personnage joueur (fiche à remplir et exporter).
 * Aligné sur les règles : /regles/creation-personnage et /regles/mecaniques + /regles/magie.
 */

/** Catégories de races, wording JdR. */
export const RACE_CATEGORIES = [
  { id: 'tamriel', name: 'Races classiques', description: 'Peuples communs de Tamriel' },
  { id: 'advanced', name: 'Races anciennes', description: 'Peuples rares ou oubliés' },
  { id: 'akavir', name: 'Races d\'Akavir', description: 'Peuples du continent oriental' },
  { id: 'daedric', name: 'Races daedriques', description: 'Daedra liés à Nirn ou exilés' },
  { id: 'sentient', name: 'Bête-peuples', description: 'Créatures intelligentes et tribus sauvages' },
] as const

export type RaceCategoryId = (typeof RACE_CATEGORIES)[number]['id']

export interface Race {
  id: string
  name: string
  description: string
  lore?: string
  traits?: string
  category: RaceCategoryId
}

export const RACES: readonly Race[] = [
  // Tamriel (TESO)
  {
    id: 'imperial',
    name: 'Impérial',
    category: 'tamriel',
    description: 'Citoyens du cœur de Cyrodiil, diplomates et soldats. Bien adaptés aux intrigues et au combat organisé.',
    lore: 'Les Impériaux sont les natifs civilisés et cosmopolites de Cyrodiil, le cœur de Tamriel. Issus des tribus nédiques et cyro-nordiques de l\'ère mérethique, ils furent d\'abord asservis par les Ayleids, avant que la rébellion menée par sainte Alessia en 1E 242 ne chasse les Elfes Sauvages et ne fonde le premier Empire. Depuis, trois Empires se sont succédé : l\'Empire Alessien, l\'Empire de Reman (qui intégra les arts martiaux akaviri), et le Troisième Empire de Tiber Septim.\n\nLa culture impériale se caractérise par son cosmopolitisme et sa capacité à bâtir des ponts entre les peuples. Les Nibéniens de l\'est, héritiers des traditions nédiques, cultivent le mercantilisme, la magie de bataille et les cultes ancestraux ; les Coloviens de l\'ouest, plus proches des Nords, incarnent l\'esprit frondeur et martial. La Tour d\'Or-Blanc, au centre de la Cité Impériale, symbolise l\'unité de Tamriel sous la bannière des Huit ou Neuf Divins.\n\nLes Impériaux sont réputés pour leur discipline militaire, leur diplomatie habile et leur respect de la loi. Leur « Voix » légendaire peut calmer les foules et rallier les armées. Malgré les crises (Oblivion, Grande Guerre, chute des Septim), ils conservent la conviction que l\'Empire renaîtra, comme il l\'a toujours fait.',
    traits: 'Voix du Dragon (aptitude à la persuasion), résistance aux maladies.',
  },
  {
    id: 'breton',
    name: 'Breton',
    category: 'tamriel',
    description: 'Habitant de Hauteroche, résistance naturelle à la magie. Idéal pour les mages ou hybrides magie/épée.',
    lore: 'Les Bretons sont le fruit de siècles de métissage entre les Nédiques et les Elfes Direnni, qui dominèrent Hauteroche depuis la Tour d\'Adamant jusqu\'à la chute de l\'Hégémonie Direnni en 1E 498. Contrairement aux autres interactions Mer-Hommes, Direnni et Nédiques vécurent côte à côte et s\'unirent, créant un peuple hybride aux traits distincts. Le sang elfique confère aux Bretons une résistance naturelle à la magie et une affinité profonde pour les arts arcanes.\n\nLa province de Hauteroche, morcelée en royaumes et cités-États, a hérité de la structure féodale des Direnni. Les Bretons sont des marchands astucieux, des mages renommés et des chevaliers fiers. L\'Académie des Mages de Daggerfall forme les plus talentueux ; les royaumes rivaux (Daggerfall, Wayrest, Sentinel) se livrent à des intrigues sans fin. Les Reachmen des Marches, quant à eux, pratiquent une magie sauvage mêlant traditions nédiques et daedriques.\n\nBretons et Orques ont une histoire conflictuelle, notamment lors du siège d\'Orsinium. Pourtant, le Pacte de Daguefilante a uni Bretons, Rougegards et Orques sous la bannière de la liberté et du commerce. Les Bretons incarnent la synthèse entre la rigueur elfique et l\'ambition humaine.',
    traits: 'Résistance à la magie (25 %), affinité magique naturelle.',
  },
  {
    id: 'nord',
    name: 'Nord',
    category: 'tamriel',
    description: 'Guerriers du nord, résistance au froid et au chaos. Excellents combattants et survivants.',
    lore: 'Les Nords descendent des Atmorans, humains du continent gelé d\'Atmora au nord de Tamriel. Ysgramor, « le porteur de Mots », mena l\'exode vers Bordeciel après la Nuit des Larmes, lorsque les Elfes des Neiges massacrèrent Saarthal. Avec ses Cinq Cents Compagnons et la hache Wuuthrad, il reprit Bordeciel et en chassa les Falmer. Les descendants d\'Ysgramor régnèrent sur Bordeciel jusqu\'en 1E 369. Atmora, depuis, s\'est figée dans un hiver éternel.\n\nLa culture nordique célèbre le combat, l\'honneur et les héros. Ils vénèrent Talos (Tiber Septim), Shor, Kyne et les Divins, et méprisent souvent la magie au profit de l\'acier. Leur résistance au froid et au chaos les rend redoutables en montagne et en bataille. Les Compagnons de Jorrvaskr perpétuent la tradition des guerriers d\'Ysgramor. Les Skaal de Solstheim, isolés, honorent le Tout et vivent en harmonie avec la nature.\n\nLes Nords ont résisté aux invasions akaviri aux côtés des Dunmer, combattu l\'Empire Alessien et forgé des alliances complexes avec Cyrodiil. Leur ténacité et leur Cri de bataille, capable d\'intimider l\'ennemi, en font des soldats de premier ordre.',
    traits: 'Résistance au froid, Cri de bataille (intimidation).',
  },
  {
    id: 'redguard',
    name: 'Rougegard',
    category: 'tamriel',
    description: 'Guerriers d\'Hammerfell, agilité et maîtrise des armes. Parfait pour le combat au corps à corps ou à l\'arc.',
    lore: 'Les Rougegards sont les descendants des Yokudans, humains du continent occidental de Yokuda qui sombra dans les flots vers 1E 792. La Vague des Guerriers (Ra Gada) débarqua à Hammerfell en 1E 808, conquérant la province face aux Nédiques, Bretons et Orques. Le nom « Rougegard » viendrait de la Guerre des Chanteurs : les Ansei, gardiens couverts du sang de la bataille finale, quittèrent Yokuda pour Tamriel. Frandar Hunding, « premier Rougegard », mena son peuple vers la terre qu\'ils nommèrent Hammerfell.\n\nLa société rougegarde est profondément martiale. Les Ansei maîtrisent le Shehai (l\'épée spirituelle forgée par la volonté) et le Livre des Cercles de Hunding reste la référence. Les Couronnes préservent les traditions yokudanes ; les Forebears ont adopté les coutumes impériales. La magie est souvent méprisée ; l\'épée courbe et l\'honneur priment. Leur résistance aux poisons et leur agilité en font les guerriers les plus talentueux de Tamriel.\n\nLors de la Grande Guerre, les Rougegards refusèrent le Concordat Blanc-Or et repoussèrent seuls le Dominion Aldmeri dans le sud d\'Hammerfell. Leur ténacité et leur refus de plier devant l\'Empire ou les Thalmor les ont rendus légendaires.',
    traits: 'Résistance aux poisons, Adrénaline (récupération rapide).',
  },
  {
    id: 'dunmer',
    name: 'Dunmer',
    category: 'tamriel',
    description: 'Elfes des Cendres, résistance au feu. Souvent liés aux arts occultes et aux technologies dwemer.',
    lore: 'Les Dunmer sont nés des Cendres de la Bataille du Mont Écarlate (1E 700). Jadis Chimer, les Elfes à la peau dorée, ils suivirent le prophète Veloth depuis Summerset vers Resdayn (Morrowind) pour échapper à la stratification aldmeri. Après que Vivec, Sotha Sil et Almalexia trahirent leur serment à Nérévar et volèrent le pouvoir du Cœur de Lorkhan, Azura maudit les Chimer : leur peau devint grise, leurs yeux rouges. Les Dunmer considèrent souvent cette transformation comme un don marquant l\'ascension du Tribunal.\n\nLa société dunmer est divisée entre les Grandes Maisons (Hlaalu, Redoran, Telvanni, Indoril, Dres) et les Ashlanders, tribus nomades qui rejettent le Tribunal et honorent les bons Daedra (Azura, Boethiah, Mephala). Le Tribunal protégea Morrowind pendant des millénaires contre Dagoth Ur et les invasions. L\'Armistice avec Tiber Septim fit de Morrowind une province autonome ; l\'esclavage des Argonians fut protégé par l\'Empire.\n\nL\'Année Rouge (4E 5) vit Baar Dau s\'écraser sur Vivec, détruire Vvardenfell et déclencher l\'invasion argonianne. House Redoran repoussa les Saxhleel et devint la puissance dominante. Les Dunmer exilés peuplent désormais Solstheim et Bordeciel. Fiers, claniques et vindicatifs, ils restent des guerriers et mages redoutables.',
    traits: 'Résistance au feu, Ancêtre (invocation).',
  },
  {
    id: 'khajiit',
    name: 'Khajiit',
    category: 'tamriel',
    description: 'Peuple félin, agilité et perception. Excellents voleurs, éclaireurs et marchands.',
    lore: 'Les Khajiit sont un peuple félin natif de Tamriel, présents avant l\'arrivée des Hommes et des Mer. Leur mythe de création raconte qu\'Azurah prit les peuples de la forêt déchirés entre forme de bête et d\'humain et leur donna les multiples formes des Khajiit ; Y\'ffre façonna le reste en Bosmer. Leur morphologie (seize furstocks ou plus) dépend des phases des lunes Jone et Jode à la naissance : des Ohmes quasi-elfiques aux Senche-raht de la taille d\'un cheval, en passant par les Alfiq, chats domestiques doués de magie.\n\nElsweyr, divisé entre Anequina (nord, nomade) et Pellitine (sud, marchand), vit du sucre de lune (« lumière cristallisée » selon leur foi) et du commerce. Les Clan Mères contrôlent la récolte et le raffinage du sucre de lune. Les Khajiit subissent discrimination et esclavage, notamment en Morrowind. Leur art martial, les Danses de Griffes, mêle méditation et combat à mains nues ; leurs griffes rétractables et leur agilité en font d\'excellents voleurs et guerriers.\n\nLe Mane, chef spirituel unique, est censé n\'exister qu\'un à la fois. Les Baandari, marchands nomades, parcourent tout Tamriel. Le Skooma, dérivé du sucre de lune, alimente un commerce noir florissant. Malgré les préjugés, les Khajiit sont des alliés précieux et des adversaires redoutables.',
    traits: 'Vision nocturne, griffes naturelles.',
  },
  {
    id: 'altmer',
    name: 'Altmer',
    category: 'tamriel',
    description: 'Hauts Elfes, affinité magique forte. Mages naturels, au prix de préjugés dans l\'Empire.',
    lore: 'Les Altmer (Hauts Elfes) des Îles de l\'Automne se considèrent comme les plus purs descendants des Aldmer, les Elfes originels d\'Aldmeris. Leur société, extrêmement stratifiée, valorise la lignée, la magie et la transcendance. Leur longévité et leur affinité magique exceptionnelle les distinguent ; beaucoup cherchent à échapper à la prison de Nirn et à retrouver l\'état divin des ancêtres.\n\nLe Thalmor, faction politique et religieuse dominante du Dominion Aldmeri, prône la suprématie mer et l\'éradication du culte de Talos, considéré comme un blasphème. La Grande Guerre et le Concordat Blanc-Or ont imposé l\'interdiction du culte de Talos dans l\'Empire. Les Altmer de Tamriel subissent désormais des préjugés et des persécutions, bien que nombre d\'entre eux s\'opposent au Thalmor.\n\nLa culture altmer est raffinée : architecture élégante, arts magiques, généalogies millénaires. Leur résistance aux maladies et leur régénération magique en font des mages redoutables. Les Psijiques d\'Artaeum, ordre mystérieux, sont des Altmer dissidents qui préservent les Voies Anciennes.',
    traits: 'Régénération magique, résistance aux maladies.',
  },
  {
    id: 'bosmer',
    name: 'Bosmer',
    category: 'tamriel',
    description: 'Elfes des Bois, lien avec la nature et l\'archerie. Rangers et chasseurs par excellence.',
    lore: 'Les Bosmer (Elfes des Bois) de Val-Boisé sont les descendants des peuples de la forêt que Y\'ffre fixa dans une forme unique, contrairement aux Khajiit aux multiples formes. Le Pacte Vert, serment avec la forêt, leur interdit de manger tout végétal, de blesser les arbres de Val-Boisé et les oblige à consommer entièrement leurs proies. En échange, la forêt les protège et leur fournit tout ce dont ils ont besoin. Les Spinners préservent les récits et les traditions orales.\n\nLes Bosmer sont des archers légendaires, des chasseurs et des rangers. Leur lien avec la nature leur permet de commander les animaux et de se fondre dans la forêt. Les Vinedusk Rangers gardent les frontières ; certains s\'écartent du Pacte en territoire hostile. La culture bosmer mêle nomadisme et cités arboricoles comme Falinesti, la cité marchante.\n\nVal-Boisé a longtemps été un protectorat du Dominion Aldmeri. Les Bosmer partagent une origine commune avec les Khajiit, tous deux issus des peuples de la forêt, mais leurs chemins ont divergé. Leur résistance aux maladies et aux poisons, ainsi que leur agilité, en font des éclaireurs et des guerriers furtifs redoutables.',
    traits: 'Résistance aux maladies et poisons, Commandement des animaux.',
  },
  {
    id: 'orsimer',
    name: 'Orque',
    category: 'tamriel',
    description: 'Orques de Bordeciel, résistants et forgerons. Guerriers et artisans de confiance.',
    lore: 'Les Orques (Orsimers, « Pariah Folk ») sont les Elfes maudits par Boethiah : selon la légende, le Prince Daedrique dévora Trinimac, dieu aldmeri, et le recracha sous la forme de Malacath. Les fidèles de Trinimac devinrent les Orques (peau verte, défenses, physiques massifs) et suivirent Malacath, dieu des spoliés et des serments. Ils vivent dans des forteresses-clans isolées (Bordeciel, Hauteroche, Wrothgar), régies par le Code de Malacath : honneur, loyauté, force.\n\nExcellents forgerons (l\'acier orque est réputé) et guerriers redoutables, les Orques ont subi des siècles de persécution. Orsinium, leur cité-État, a été rasée à plusieurs reprises (notamment lors du siège de 1E 980 par Daggerfall et Sentinel). Malgré cela, ils ont servi la Légion impériale, le Pacte de Daguefilante, et nombre d\'entre eux sont mercenaires ou gardes de confiance.\n\nLes Orques d\'Orsinium tentent de fonder un royaume reconnu ; ceux des forteresses perpétuent les traditions claniques. Leur rage Berserker au combat et leur résistance physique en font des adversaires redoutables. Leur loyauté, une fois accordée, est inébranlable.',
    traits: 'Berserker (rage de combat), résistance.',
  },
  {
    id: 'argonian',
    name: 'Argonien',
    category: 'tamriel',
    description: 'Peuple reptilien du Marais Noir, résistance aux poisons. Infiltration et survie en milieu hostile.',
    lore: 'Les Argonians (Saxhleel, « Gens de la Racine ») sont un peuple reptilien du Marais Noir, lié aux arbres Hist, entités anciennes qui communiquent avec eux et influencent leur morphologie. Les œufs argonians, exposés à la sève de l\'Hist, déterminent la forme de l\'individu : Saxhleel standard, Naga imposants, Alfiq minuscules, Sarpa ailés. Les Lukiul, élevés loin de l\'Hist, ont une relation complexe avec leur héritage.\n\nLe Marais Noir a résisté à toutes les invasions : climat hostile, maladies, créatures. Les Argonians ont longtemps été esclavagisés par les Dunmer (House Dres, House Telvanni) ; la Peste de Knahaten (2E 560) frappa durement les slavers. Lors de l\'Année Rouge, les armées saxhleel envahirent le sud de Morrowind en représailles, avant d\'être repoussées par House Redoran.\n\nRésistance aux poisons, respiration aquatique et régénération font des Argonians des survivants et des infiltrateurs hors pair. Les Shadowscales (assassins nés sous l\'éclipse) servaient l\'ancien pouvoir. Leur culture, mystérieuse pour les étrangers, honore Sithis et l\'Hist.',
    traits: 'Résistance aux poisons, respiration aquatique, régénération.',
  },
  // Races avancées
  {
    id: 'maormer',
    name: 'Maormer',
    category: 'advanced',
    description: 'Elfes des Mers de Pyandonea. Peau nacrée ou bleutée, yeux pâles. Pirates et mages.',
    lore: 'Les Maormer (Elfes des Mers) habitent Pyandonea, continent brumeux au sud des Îles de l\'Automne. Ennemis ancestraux des Altmer depuis l\'ère mérethique, ils ont lancé de multiples invasions contre Alinor, toutes repoussées. Leur roi Orgnum, dit immortel et d\'une richesse infinie, mène ces croisades. Les Maormer possèdent une peau nacrée ou bleutée, des yeux pâles et des oreilles en forme de nageoire ; certains Léviathans arborent des écailles et une stature imposante.\n\nPirates et mages redoutables, ils maîtrisent la magie de l\'illusion et du climat (brumes, tempêtes) pour attaquer par surprise. Leur adaptation aquatique et leur résistance au poison les rendent redoutables en mer. Sur Tamriel, les Maormer sont extrêmement rares : exilés, prisonniers de guerre, espions ou marchands marginaux. Leur présence suscite méfiance et hostilité, surtout auprès des Altmer.\n\nLeur culture reste mal connue ; les récits les dépeignent comme des conquérants frustrés et des sorciers des mers. Un Maormer sur Tamriel doit naviguer entre préjugés et opportunités, souvent dans l\'ombre.',
    traits: 'Résistance au poison, affinité magique, adaptation aquatique.',
  },
  {
    id: 'sload',
    name: 'Sload',
    category: 'advanced',
    description: 'Peuple des Royaumes de Corail (Thras). Semi-aquatiques, nécromanciens, culture ancienne.',
    lore: 'Les Sload habitent les Royaumes de Corail de Thras, archipel à l\'ouest de Tamriel. Leur morphologie (corps massif, semi-aquatique, déplacement lent) et leur culture isolationniste les rendent énigmatiques. Maîtres de la nécromancie, ils pratiquent des rites funéraires complexes et entretiennent des relations commerciales et conflictuelles avec les Maormer. Leur langue, le Sloadic, est réputée impossible à prononcer correctement par les autres races.\n\nEn 1E 2260, la Peste Thrassienne (arme biologique ou malédiction) décima une grande partie de Tamriel. L\'Alliance de Tamriel contre-attaqua, détruisant Thras et dispersant les Sload. Les îles réémergèrent plus tard ; les Sload survivants reconstruisirent. Leur réputation de manipulateurs et de nécromanciens sans scrupules persiste. Les Sload des Mers, variante aquatique plus adaptée aux profondeurs, sont encore plus rares.\n\nSur Tamriel, un Sload est une exception : prisonnier, exilé, émissaire ou marchand. Leur constitution robuste et leur résistance aux poisons compensent leur lenteur. Leur affinité nécromantique naturelle en fait des sorciers redoutables, mais leur présence suscite terreur et rejet.',
    traits: 'Résistance aux poisons, affinité nécromantique, constitution robuste.',
  },
  {
    id: 'imga',
    name: 'Imga',
    category: 'advanced',
    description: 'Bête-peuple simiesque de Val-Boisé. Imitent la culture altmer, se considèrent supérieurs.',
    lore: 'Les Imga sont des humanoïdes simiesques de Val-Boisé, vivant en marge des forêts. Leur particularité culturelle (et leur tragédie) est leur vénération obsessionnelle des Altmer. Ils imitent les manières des Hauts Elfes (perruques poudrées, vêtements raffinés, discours affecté). Ils se considèrent supérieurs aux « singes » (terme qu\'ils appliquent aux autres races, y compris les Hommes) et s\'estiment les seuls dignes d\'approcher les Elfes.\n\nLes Altmer ne les considèrent pas comme des égaux ; au mieux ils les tolèrent, au pire ils les méprisent. Cette dynamique crée une société imga complexe : certains vivent en tribus « civilisées » proches des colonies aldmeri, d\'autres en tribus « sauvages » qui rejettent ou n\'ont pas accès à ces manières. Leur agilité et leur force physique sont remarquables ; leur mimétisme social peut les rendre surprenants en diplomatie.\n\nRares en dehors de Val-Boisé, les Imga peuvent être rencontrés comme serviteurs, exilés ou voyageurs excentriques. Leur croyance en leur propre supériorité civique les rend souvent comiques ou pathétiques aux yeux des autres, mais leur loyauté envers ceux qu\'ils considèrent comme leurs « maîtres » elfiques peut être absolue.',
    traits: 'Agilité, force physique, mimétisme social.',
  },
  {
    id: 'falmer',
    name: 'Elfe des Neiges (Falmer pur)',
    category: 'advanced',
    description: 'Anciens Elfes des Neiges. Survivants purs des sanctuaires cachés. Extrêmement rares.',
    lore: 'Les Falmer (Elfes des Neiges) régnaient sur Bordeciel avant l\'arrivée des Atmorans. Ils bâtirent des cités comme Saarthal et vécurent en paix jusqu\'à la Nuit des Larmes, lorsque les humains furent massacrés. Ysgramor revint avec les Cinq Cents Compagnons et mena une guerre d\'extermination ; les Falmer survivants se réfugièrent auprès des Dwemers, qui les trahirent en les aveuglant avec des champignons toxiques et en les réduisant en esclavage.\n\nUne poignée de Falmer « purs » (dont Gelebor, gardien du Sanctuaire d\'Auri-El) a survécu dans des sanctuaires cachés, préservant la culture elfique originelle. Peau pâle, yeux bleus, ils conservent l\'affinité magique et les sens aiguisés de leurs ancêtres. Leur rareté est extrême ; la plupart des « Falmer » rencontrés sont les descendants dégénérés, corrompus par les Dwemers.\n\nUn Falmer pur sur Tamriel est une anomalie historique : survivant d\'un peuple éteint, gardien d\'un savoir perdu, ou pèlerin errant. Leur résistance au froid et leur lien avec les anciennes traditions aldmeri en font des témoins vivants d\'un âge révolu.',
    traits: 'Sens aiguisés, résistance au froid, affinité magique.',
  },
  {
    id: 'ayleid',
    name: 'Ayleid',
    category: 'advanced',
    description: 'Anciens Elfes du Cœur. Extincts, mais des survivants cachés pourraient exister.',
    lore: 'Les Ayleids (Elfes Sauvages, « Cœur des Hauts Elfes ») bâtirent le premier empire de Cyrodiil à l\'ère mérethique. Ils construisirent la Tour d\'Or-Blanc, élevèrent des cités de cristal et de pierre blanche, et pratiquèrent un culte daedrique complexe : certains princes comme Meridia étaient vénérés, d\'autres comme Molag Bal redoutés. Leur peau bronze et leurs oreilles pointues les distinguaient des autres Mer. Ils réduisirent les Nédiques en esclavage et les sacrifièrent à leurs dieux.\n\nLa rébellion d\'Alessia en 1E 242, soutenue par les Divins et les Nordiques, renversa l\'empire ayleid. La plupart furent exterminés ou assimilés ; les survivants fuirent vers Val-Boisé, Hauteroche ou Morrowind. Des ruines ayleids parsèment encore Cyrodiil, et des trésors (armes, armures, artefacts) y dorment. La légende parle de descendants cachés, sang pur ou dilué, survivant dans l\'ombre.\n\nUn Ayleid « pur » serait une relique vivante ; un « sang ayleid » pourrait manifester des affinités magiques subtiles. Leur héritage architectural et magique influence encore Cyrodiil.',
    traits: 'Affinité magique, résistance aux maladies.',
  },
  // Akavir
  {
    id: 'tsaesci',
    name: 'Tsaesci',
    category: 'akavir',
    description: 'Peuple-serpent d\'Akavir. Guerriers vampiriques, ont envahi Tamriel à l\'Ère Première.',
    lore: 'Les Tsaesci d\'Akavir sont l\'un des peuples les plus énigmatiques de Nirn. Les récits les décrivent tantôt comme des serpents humanoïdes capables d\'« avaler » leurs ennemis, tantôt comme des vampires à la peau d\'écailles, tantôt comme des humains à traits serpentins. Cette ambiguïté (« serpents qui portent des hommes comme des vêtements ») reflète peut-être une assimilation ou une symbiose entre espèces. Leur longévité exceptionnelle et leur résistance aux poisons sont attestées.\n\nIls envahirent Tamriel en 1E 2703, dévastant Cyrodiil avant d\'être repoussés par Reman I. Les survivants se rallierent à l\'Empereur et fondèrent les Lames (Blades), gardes personnels des Empereurs. Leur art martial (katana, discipline, précision) influença durablement l\'Empire. Les Potentats Akaviri régnèrent après la chute des Reman. Des colonies « akaviri vraies » comme Hakoshae préservent les traditions.\n\nUn Tsaesci sur Tamriel peut être un descendant assimilé (traits dilués, culture hybride) ou un « serpent » à la morphologie controversée. Leur maîtrise des arts martiaux et leur réputation de guerriers légendaires en font des alliés ou des adversaires redoutables.',
    traits: 'Longévité, arts martiaux avancés, résistance aux poisons.',
  },
  {
    id: 'ka_po_tun',
    name: 'Ka Po\' Tun',
    category: 'akavir',
    description: 'Peuple-tigre d\'Akavir. En guerre avec les Tsaesci. Recherchent le vol des dragons.',
    lore: 'Les Ka Po\' Tun (Peuple-Tigre) habitent les montagnes d\'Akavir, en conflit permanent avec les Tsaesci. Leur chef Tosh Raka, dit « le Tigre-Dragon », a entrepris de transformer son peuple en dragons par des rites mystiques : il serait lui-même parvenu à une forme hybride. Leur culture mêle guerre, spiritualité et quête de transcendance. Bipèdes félins, ils partagent des traits avec les Khajiit, bien qu\'aucun lien génétique ne soit confirmé.\n\nLeur agilité féline, leur affinité magique et leur résistance au feu les rendent redoutables en combat. Leur objectif, devenir des dragons, reflète une ambition cosmique rare parmi les peuples mortels. Sur Tamriel, les Ka Po\' Tun sont quasi inexistants ; seuls des récits de voyageurs ou des exilés mythiques pourraient en mentionner.\n\nUn Ka Po\' Tun joueur serait une anomalie totale : émissaire, exilé ou survivant d\'une expédition perdue. Leur culture guerrière et mystique en ferait un personnage à la fois combatif et spirituel.',
    traits: 'Agilité féline, affinité magique, résistance au feu.',
  },
  {
    id: 'tang_mo',
    name: 'Tang Mo',
    category: 'akavir',
    description: 'Peuple-singe d\'Akavir. Pacifiques, vivent sur les îles. Rarement vus à Tamriel.',
    lore: 'Les Tang Mo (Peuple-Singe) habitent les îles d\'Akavir, à l\'écart des conflits entre Tsaesci et Ka Po\' Tun. Considérés comme les plus pacifiques des races akaviri, ils sont curieux, voyageurs et ouverts aux échanges. Leur morphologie simiesque (humanoïdes agiles, adaptés à la grimpe) et leur perception aiguë en font des éclaireurs et des messagers naturels. Leur société valorise la curiosité et la diplomatie.\n\nRares sur Tamriel, les Tang Mo peuvent y arriver comme marchands, exilés ou aventuriers. Leur nature pacifique ne les empêche pas de se défendre ; leur agilité et leur ruse compensent une force physique moindre. Ils entretiennent des relations complexes avec les autres peuples akaviri : méprisés par les Tsaesci, tolérés par les Ka Po\' Tun.\n\nUn Tang Mo sur Tamriel incarne l\'exotisme akaviri sous sa forme la plus accessible. Curieux des cultures tamrieliques, il peut servir de pont entre les continents ou de témoin des mystères d\'Akavir.',
    traits: 'Agilité, grimpe, perception aiguë.',
  },
  {
    id: 'akaviri',
    name: 'Akaviri (humain)',
    category: 'akavir',
    description: 'Humains d\'Akavir, ancêtres des Lames. Guerriers disciplinaires.',
    lore: 'Les Akaviri « humains » (ou Tsaesci assimilés à forme humaine) sont les guerriers qui envahirent Tamriel en 1E 2703. Après leur défaite face à Reman I, les survivants se rallièrent à l\'Empereur et formèrent le noyau des Lames (Blades), gardes personnels des Empereurs jusqu\'à la chute des Septim. Leur culture martiale stricte, leurs armures distinctives et leurs katanas (daikatanas) ont profondément influencé l\'Empire. La Dynastie des Potentats Akaviri régna sur Cyrodiil après l\'extinction des Reman.\n\nLeurs descendants sont intégrés à l\'Empire ; les noms akaviri sont rares et prisés. Les colonies comme Hakoshae préservent les traditions : Festival de l\'Épreuve, croyance que les cours d\'eau mènent au royaume des morts. Leur discipline, leur précision au combat et leur résistance à la fatigue en font des soldats d\'élite.\n\nUn Akaviri « pur » ou de sang fort incarne l\'héritage des Lames : loyauté à l\'Empereur, maîtrise du katana, code d\'honneur inflexible. Avec la dissolution des Blades, certains errent en quête d\'un nouveau Dragonborn à servir.',
    traits: 'Discipline martiale, précision au combat, résistance à la fatigue.',
  },
  // Races daedriques
  {
    id: 'dremora',
    name: 'Dremora',
    category: 'daedric',
    description: 'Daedra humanoïde, peau sombre ou bleutée, cornes. Guerriers et mages liés à Oblivion.',
    lore: 'Les Dremora (les Kyn, « le Peuple ») sont une race daedrique humanoïde, principalement associée à Mehrunes Dagon mais servant aussi Molag Bal, Clavicus Vile ou d\'autres Princes. Leur société clanique et militariste valorise les serments, l\'honneur et la hiérarchie. Huit rangs structurent leur ordre : du Varlet au Valkynaz. Ils se considèrent supérieurs aux autres Daedra et méprisent les mortels, bien qu\'ils soient souvent invoqués sur Tamriel comme guerriers, marchands ou gardiens de sanctuaires.\n\nUn Dremora joueur est une exception : lié à Nirn par un pacte, exilé de son clan, ou « Caitiff » (renégat sans maître). Sa présence en prison pourrait résulter d\'une capture après une invocation mal contrôlée, d\'une mission compromise, ou d\'un exil imposé par son Prince. Les Dremora n\'ont pas peur de la mort : détruits sur Nirn, ils régénèrent en Oblivion ; mais un lien forcé ou un serment brisé peut les piéger dans un corps mortel.\n\nPeau grise, rouge, bleue ou violette, cornes, voix gutturale. Résistance naturelle à la magie. Leur intégration parmi les mortels exige une dissimulation ou une tolérance rare des autorités.',
    traits: 'Résistance à la magie, intimidation naturelle, affinité destruction et invocation.',
  },
  // Sentients
  {
    id: 'falmer_corrupted',
    name: 'Falmer (corrompu)',
    category: 'sentient',
    description: 'Elfes des Neiges dégénérés. Aveugles, vivent dans les profondeurs. Hostiles mais intelligents.',
    lore: 'Les Falmer corrompus sont les descendants des Elfes des Neiges qui se réfugièrent auprès des Dwemers après la guerre contre Ysgramor. Les nains les trahirent : des champignons toxiques les aveuglèrent, les dégénérant au fil des générations. Réduits en esclavage, puis libérés après la disparition des Dwemers, ils peuplent désormais les ruines et cavernes de Bordeciel et Solstheim. Peau grise, stature voûtée, ils chassent en meute et attaquent tout intrus.\n\nMalgré leur apparence bestiale, ils conservent une intelligence et une culture rudimentaire : chamanes, artisans de chitine, organisation tribale. Leur « vision » dans le noir repose sur des sens du toucher et de l\'ouïe aiguisés. Leur résistance au froid et leur connaissance des profondeurs en font des survivants redoutables. Les rares « éveillés » (Falmer ayant retrouvé une part de conscience) peuvent quitter les cavernes et tenter de réintégrer le monde.\n\nUn Falmer corrompu joueur serait un « éveillé » : mémoire fragmentaire des Elfes des Neiges, déchiré entre son héritage et sa condition actuelle. Méprisé par les Nords et les autres races, il cherche peut-être rédemption ou vengeance.',
    traits: 'Vision dans le noir, résistance au froid, sens du toucher aiguisé.',
  },
  {
    id: 'minotaur',
    name: 'Minotaure',
    category: 'sentient',
    description: 'Bête-peuple bovin. Descendants de Morihaus et Alessia. Guerriers des montagnes.',
    lore: 'Les Minotaures sont les descendants de Morihaus (Bréha), le Prince-Daedra à tête de taureau, et d\'Alessia, la première esclave libérée. Leur sang divin les lie à l\'Empire : ils vénèrent l\'Empereur-dragon et considèrent les labyrinthes comme des lieux sacrés. Tête de taureau, corps humanoïde massif, ils incarnent la force brute et la loyauté. Leur présence à Cyrodiil et Bordeciel remonte à l\'ère d\'Alessia.\n\nDeux modes de vie coexistent : les Minotaures « civilisés » servent dans la Légion, comme mercenaires ou gardes. Les tribus « sauvages » vivent dans les montagnes, pratiquant des combats rituels et défendant leurs labyrinthes. Leur force exceptionnelle et leurs cornes naturelles en font des guerriers redoutables. Leur résistance aux chocs les rend difficiles à abattre.\n\nUn Minotaure joueur pourrait être un civilisé intégré ou un sauvage en quête de gloire. Leur héritage alessien les lie à l\'Empire ; leur physique imposant leur vaut méfiance et respect.',
    traits: 'Force exceptionnelle, cornes naturelles, résistance aux chocs.',
  },
  {
    id: 'centaur',
    name: 'Centaure',
    category: 'sentient',
    description: 'Bête-peuple mi-homme mi-cheval. Tribus des forêts et plaines.',
    lore: 'Les Centaures habitent les forêts de Val-Boisé et les plaines adjacentes. Mi-humains, mi-chevaux, ils partagent une parenté incertaine avec les Bosmer : certains récits les lient à Y\'ffre ou aux anciens peuples de la forêt. Leur vitesse à la course et leur endurance en font des chasseurs et des guerriers mobiles. Leur archerie naturelle, qui combine course et tir, est redoutable.\n\nPeu documentés, les Centaures sont décrits tantôt comme sauvages et hostiles, tantôt comme alliés des Bosmer contre les envahisseurs. Leur société tribale valorise la chasse et la guerre. Leur rareté en dehors de Val-Boisé en fait des créatures mystérieuses ; un Centaure joueur serait un exilé, un éclaireur ou un mercenaire ayant quitté sa tribu.\n\nLeur morphologie unique, impossible à dissimuler, les expose à la curiosité et à la méfiance. Leur vitesse et leur endurance compensent les difficultés d\'intégration dans les cités conçues pour des bipèdes.',
    traits: 'Vitesse à la course, endurance, archerie naturelle.',
  },
  {
    id: 'goblin',
    name: 'Gobelin',
    category: 'sentient',
    description: 'Petits humanoïdes verts. Tribus des grottes et ruines. Marchands ou pillards.',
    lore: 'Les Gobelins sont des bête-peuples de petite taille, à la peau verte et aux grandes oreilles. Ils habitent les grottes, ruines et zones souterraines de tout Tamriel. Leur intelligence varie selon les tribus : certains sont des pillards primitifs, d\'autres des commerçants astucieux ou des artisans. Les Rougegards les affrontèrent lors de leur arrivée à Hammerfell ; les Gobelins géants ont menacé la province à l\'ère première.\n\nLeur vision nocturne, leur agilité et leur ruse en font des adversaires redoutables dans l\'obscurité. Leur organisation tribale (chefs, shamanes) et leur capacité à fabriquer armes et pièges témoignent d\'une culture sophistiquée. Un Gobelin « civilisé » pourrait être un marchand, un exilé ou un individu ayant quitté sa tribu pour une raison singulière.\n\nMéprisés par la plupart des races, les Gobelins joueurs doivent surmonter des préjugés tenaces. Leur petite taille et leur agilité les rendent excellents en furtivité et en infiltration.',
    traits: 'Vision nocturne, agilité, ruse.',
  },
  {
    id: 'ogre',
    name: 'Ogre',
    category: 'sentient',
    description: 'Géants humanoïdes. Tribus des montagnes. Guerriers brutaux.',
    lore: 'Les Ogres sont des humanoïdes massifs, plus grands et plus lourds que les Orques. Leurs tribus montagnardes (Wrothgar, Hauteroche, Bordeciel) les mettent souvent en conflit avec les autres races. Leur culture guerrière et leur structure sociale simple (chefs, guerriers) les rapprochent des Orques, mais sans le code d\'honneur de Malacath. Leur force brute et leur constitution sont exceptionnelles.\n\nCertains Ogres s\'intègrent comme mercenaires ou gardes ; leur intimidation naturelle en fait des gardes du corps efficaces. Leur rareté en milieu civilisé suggère une méfiance réciproque. Un Ogre joueur pourrait être un mercenaire, un exilé de sa tribu ou un individu ayant choisi une voie différente.\n\nLeur physique imposant leur vaut crainte et respect. Leur simplicité culturelle peut masquer une sagesse ou une loyauté inattendue. Leur résistance aux chocs et leur force en font des tanks naturels au combat.',
    traits: 'Force brute, constitution, intimidation.',
  },
  {
    id: 'riekling',
    name: 'Riekling',
    category: 'sentient',
    description: 'Petits humanoïdes bleus de Solstheim. Chasseurs et cavaliers de sangliers.',
    lore: 'Les Rieklings sont des créatures humanoïdes bleues, natives de Solstheim. Leur peau résiste au froid, et ils maîtrisent l\'art de monter des sangliers : cavalerie redoutable pour leur taille. Leur organisation en meutes et leur capacité à chasser en groupe témoignent d\'une intelligence collective. Leur langage, rudimentaire, permet une communication avec ceux qui prennent la peine de les comprendre.\n\nLe Dovahkiin peut rallier une tribu de Rieklings en les aidant à reprendre un fort ; en échange, ils servent de compagnons ou d\'allies. Cette capacité d\'alliance suggère une flexibilité sociale rare. Un Riekling joueur serait un individu exceptionnel (peut-être plus intelligent ou plus curieux) ayant quitté sa tribu pour explorer le monde.\n\nLeur petite taille et leur apparence les rendent vulnérables aux préjugés. Leur résistance au froid et leur cavalerie sanglier compensent en milieu hostile. Leur travail d\'équipe en fait des alliés précieux.',
    traits: 'Résistance au froid, cavalerie sanglier, travail d\'équipe.',
  },
  {
    id: 'harpy',
    name: 'Harpie',
    category: 'sentient',
    description: 'Créatures mi-femme mi-oiseau. Nidifient dans les falaises. Chanteuses ensorceleuses.',
    lore: 'Les Harpies sont des créatures mi-femme mi-oiseau. Torse humain, ailes d\'oiseau, griffes acérées. Elles nidifient dans les falaises et montagnes de Tamriel. Leur chant peut charmer, ensorceler ou terrifier : une arme redoutable contre les voyageurs imprudents. Leur capacité de vol les rend insaisissables et dangereuses en combat aérien.\n\nLeur degré de civilisation varie : certaines tribus sont purement hostiles, d\'autres entretiennent des relations complexes avec les peuples voisins. Leur lien avec les divinités ou les Daedra reste obscur. Un Harpie joueur serait une anomalie : peut-être exilée de sa tribu, ou ayant développé une conscience singulière.\n\nLeur morphologie unique, impossible à dissimuler, les expose à la curiosité et à la peur. Leur chant ensorcelant et leur vol en font des combattantes et des éclaireuses redoutables. Leur rareté en milieu civilisé suggère une vie en marge.',
    traits: 'Vol, chant ensorcelant, griffes.',
  },
  {
    id: 'lamia',
    name: 'Lamia',
    category: 'sentient',
    description: 'Femmes-serpents. Sorcières des ruines. Affinité nécromantique.',
    lore: 'Les Lamias sont des créatures mi-femme mi-serpent. Torse humain, corps de serpent, elles habitent les ruines, marécages et zones désolées. Leur affinité magique (notamment nécromancie et sorcellerie) et leur lien avec les mythes de Mephala (la Dame des Intrigues) en font des ennemis redoutables. Leur résistance aux poisons et leur capacité de constriction complètent leur arsenal.\n\nRares et souvent hostiles, certaines Lamias peuvent négocier ou être approchées par des aventuriers suffisamment rusés. Leur culture reste mal connue ; les récits les dépeignent comme des sorcières solitaires ou des gardiennes de ruines. Un Lamie joueur serait une exception : peut-être exilée, ou poursuivant un objectif singulier.\n\nLeur morphologie unique et leur réputation de nécromanciennes suscitent méfiance et crainte. Leur affinité magique en fait des mages puissants ; leur résistance aux poisons les rend difficiles à neutraliser.',
    traits: 'Affinité magique, résistance aux poisons, constriction.',
  },
  {
    id: 'dreugh',
    name: 'Dreugh',
    category: 'sentient',
    description: 'Crustacés humanoïdes. Semi-aquatiques, mue annuelle. Ancienne race de Nirn.',
    lore: 'Les Dreughs sont des créatures crustacéennes semi-aquatiques. Vivant dans les eaux côtières, grottes et marais (notamment autour de Morrowind), ils muent chaque année, abandonnant une carapace précieuse pour l\'artisanat (armure de carapace de dreugh). Certains récits, notamment le « Sermon des 36 Leçons de Vivec », les décrivent comme une ancienne race dominante lors d\'une ère précédente, avant d\'être déchues.\n\nLeur intelligence varie : certains sont des prédateurs primitifs, d\'autres des artisans ou des gardiens de territoires. Leur adaptation aquatique et leur carapace en font des adversaires redoutables. Leur lien avec les plans d\'Oblivion (Mephala, Molag Bal) reste obscur. Un Dreugh joueur serait une anomalie totale : peut-être un individu ayant transcendé sa condition par magie ou rite.\n\nLeur morphologie crustacéenne et leur besoin d\'eau limitent leur intégration. Leur carapace et leurs pinces en font des combattants résistants. Leur héritage mythique suggère des secrets oubliés.',
    traits: 'Adaptation aquatique, carapace, pinces.',
  },
] as const

export type RaceId = (typeof RACES)[number]['id']

/** Sous-races par race parente. Les Khajiit ont 16 furstocks (formes lunaires). */
export interface SubRace {
  id: string
  name: string
  description: string
  lore?: string
}

export const SUB_RACES: Partial<Record<RaceId, readonly SubRace[]>> = {
  imperial: [
    { id: 'colovian', name: 'Colovien', description: 'Nord de Cyrodiil, guerriers et fermiers. Plus rudes que les Nibéniens.', lore: 'Les Coloviens du nord-ouest de Cyrodiil descendent des Cyro-Nords et incarnent l\'« main de fer » de l\'Empereur. Guerriers-paysans au tempérament frondeur, ils fournissent la majorité des Ruby Ranks (Légion). Leur style de vie austère et aventureux (mercenaires, pirates) et leur dévotion aux Divins (ils nomment Shezarr « Shor ») les rapprochent des Nords. Anvil, Chorrol, Skingrad et Kvatch sont des cités coloviennes.' },
    { id: 'nibenese', name: 'Nibénien', description: 'Est de Cyrodiil, marchands et mages. Culture raffinée.', lore: 'Les Nibéniens du bassin du Niben sont les plus proches des Nédiques purs. Marchands, mages de bataille et diplomates, ils cultivent le mercantilisme, les tatouages, les cultes ancestraux et la soie des Ancêtres. L\'aristocratie des mages de bataille, héritière de l\'Empire Alessien, domine la hiérarchie sociale. Bravil, Bruma, Cheydinhal et Leyawiin sont des cités nibéniennes.' },
  ],
  breton: [
    { id: 'breton', name: 'Breton (Hauteroche)', description: 'Habitants des royaumes de Hauteroche, résistance à la magie.', lore: 'Les Bretons des cités et royaumes (Daggerfall, Wayrest, Camlorn) incarnent la culture féodale de Hauteroche. Héritiers du métissage Nédique-Direnni, ils étudient à l\'Académie des Mages, pratiquent le commerce et les intrigues de cour. Leur résistance à la magie et leur affinité arcanique en font des mages et des chevaliers-mages redoutables.' },
    { id: 'reachman', name: 'Reachman', description: 'Tribus du Reach, magie sauvage et culture guerrière. « Sorciers de Hauteroche ».', lore: 'Les Reachmen habitent le Reach (Bordeciel) et les Marches occidentales. Leur magie sauvage mêle traditions nédiques, aldmeri et daedriques : Hircine, Molag Bal, les Vateshrans. Guerriers-chamanes, ils résistent à l\'Empire et aux Nords. Méprisés comme « sorciers » et « barbares », ils défendent farouchement leur territoire et leurs rites.' },
  ],
  redguard: [
    { id: 'crown', name: 'Couronne', description: 'Traditionalistes d\'Hammerfell, gardiens des anciennes voies Yokudan.', lore: 'Les Couronnes descendent du Haut Roi et des Na-Totambu de Yokuda. Ils préservent les traditions yokudanes, le panthéon originel (Satakal, Ruptga, Tava) et rejettent l\'influence étrangère. Majoritairement dans le sud désertique, leur influence a décliné depuis la mort du dernier Haut Roi en 2E 862. Ils méprisent les Forebears « assimilés ».' },
    { id: 'forebear', name: 'Forebear', description: 'Rougegards influencés par l\'Empire et les cultures de Tamriel.', lore: 'Les Forebears descendent de la classe guerrière Ra Gada, exposée aux traditions nédiques puis impériales. Cosmopolites, ils ont adopté les Divins, l\'architecture et les noms impériaux. Dominants dans les cités côtières (Sentinel, Stros M\'Kai), ils privilégient le commerce et les alliances. Les Lhotunics tentent de concilier les deux factions.' },
  ],
  dunmer: [
    { id: 'house', name: 'Grande Maison', description: 'Dunmer des grandes maisons de Morrowind (Hlaalu, Redoran, Telvanni…).', lore: 'Les Dunmer des Grandes Maisons (Hlaalu (commerce), Redoran (guerre), Telvanni (magie), Indoril (temple), Dres (esclavage)) vivent dans les cités et territoires de Morrowind. Citadins, nobles et marchands, ils vénèrent le Tribunal (Vivec, Almalexia, Sotha Sil) et pratiquent le culte des ancêtres. Leur culture sophistiquée contraste avec celle des Ashlanders.' },
    { id: 'ashlander', name: 'Ashlander', description: 'Tribus nomades des Cendres, vénèrent les bons daedra.', lore: 'Les Ashlanders sont les tribus nomades des terres désolées de Morrowind. Ils rejettent le Tribunal comme faux dieux et honorent les « bons Daedra » : Azura, Boethiah, Mephala : et les prophéties du Nérévarine. Ostracisés pendant des millénaires, ils conservent les traditions chimer originelles. Leur mode de vie rude et leur spiritualité les distinguent des Dunmer des Maisons.' },
  ],
  khajiit: [
    { id: 'ohmes', name: 'Ohmes', description: 'Ressemblent aux Elfes des Bois. Infiltrateurs hors d\'Elsweyr. Pas de fourrure.', lore: 'Les Ohmes naissent sous Masser nouvelle et Secunda pleine. Ressemblant aux Bosmer, ils n\'ont pas de fourrure et se tatouent ou se peignent le visage pour afficher leur nature féline. Excellents infiltrateurs hors d\'Elsweyr, ils sont souvent pris pour des Elfes des Bois. La forme la plus « humaine » des Khajiit.' },
    { id: 'ohmes-raht', name: 'Ohmes-raht', description: 'Plus grands qu\'Ohmes, ressemblent aux Hommes. Fourrure fine, queue.', lore: 'Les Ohmes-raht naissent sous Masser nouvelle et Secunda croissante. Plus grands que les Ohmes, avec une fourrure fine et une queue, ils peuvent passer pour des Humains ou des Elfes. Leur discrétion en fait des diplomates et des espions idéaux hors d\'Elsweyr.' },
    { id: 'suthay', name: 'Suthay', description: 'Bipèdes félins, forme classique vue en Morrowind/Oblivion.', lore: 'Les Suthay naissent sous Masser nouvelle et Secunda nouvelle. Bipèdes félins digitigrades, agiles, c\'est la forme « classique » des Khajiit vue en Morrowind et Oblivion. Leur silhouette reconnaissable et leur agilité définissent l\'image commune du Khajiit.' },
    { id: 'suthay-raht', name: 'Suthay-raht', description: 'Plus félins que Suthay. Forme commune en dehors d\'Elsweyr.', lore: 'Les Suthay-raht naissent sous Masser décroissante et Secunda nouvelle. Plus félins que les Suthay, c\'est la forme la plus répandue dans les jeux et hors d\'Elsweyr. Leur équilibre entre humanité et félinité permet une intégration relative tout en conservant les traits khajiit.' },
    { id: 'cathay', name: 'Cathay', description: 'Grands bipèdes, forme de Skyrim/ESO. Plus forts que Suthay-raht.', lore: 'Les Cathay naissent sous Masser croissante et Secunda pleine. Plantigrades, taille humaine, plus forts que les Suthay-raht. C\'est la forme la plus commune à Tamriel dans l\'ère récente (Skyrim, ESO). Leur physique et leur présence en font des guerriers et des marchands respectés.' },
    { id: 'cathay-raht', name: 'Cathay-raht', description: '« Hommes-jaguars », plus grands et agiles. Guerriers d\'élite.', lore: 'Les Cathay-raht naissent sous Masser et Secunda croissantes. Surnommés « hommes-jaguars » par les Impériaux, ils sont plus grands et plus agiles que les Cathay. Infanterie redoutable, plus agiles qu\'un loup-garou. Déployés comme guerriers d\'élite lors de la Guerre des Cinq Ans contre Val-Boisé.' },
    { id: 'tojay', name: 'Tojay', description: 'Petite forme, peu documentée. Vivant dans le sud d\'Elsweyr.', lore: 'Les Tojay naissent sous Masser croissante et Secunda nouvelle. Petite forme rare, peu documentée, vivant dans le sud d\'Elsweyr. Leur discrétion et leur rareté en font des Khajiit mystérieux, peut-être adaptés aux jungles de Pellitine.' },
    { id: 'tojay-raht', name: 'Tojay-raht', description: 'Plus grands que Tojay. Forêt de Tenmar.', lore: 'Les Tojay-raht naissent sous Masser croissante et Secunda décroissante. Plus grands que les Tojay, ils habitent la forêt de Tenmar. Leur lien avec la jungle dense et leur morphologie adaptée les distinguent des furstocks des plaines.' },
    { id: 'dagi', name: 'Dagi', description: 'Petits, vivent dans les arbres. Mages illusionnistes.', lore: 'Les Dagi naissent sous Masser décroissante et Secunda nouvelle. Petits et légers, ils habitent les branches hautes de la forêt de Tenmar. Mages illusionnistes talentueux, souvent comparés à des singes : insulte qu\'ils rejettent. Leur agilité arboricole est légendaire.' },
    { id: 'dagi-raht', name: 'Dagi-raht', description: 'Légèrement plus grands que Dagi. Affinité mystique.', lore: 'Les Dagi-raht naissent sous Masser et Secunda décroissantes. Légèrement plus grands que les Dagi, ils partagent leur habitat arboricole. Leur talent magique (notamment en mysticism) est sous-estimé par les étrangers. Affinité mystique et perception aiguë.' },
    { id: 'alfiq', name: 'Alfiq', description: 'Taille de chat domestique, quadrupède. Mages puissants, souvent pris pour des chats.', lore: 'Les Alfiq naissent sous Masser décroissante et Secunda pleine. Taille de chat domestique, quadrupèdes, ils peuvent lancer des sorts par la queue. Souvent pris pour des chats ordinaires, ils détestent cette confusion. Mages puissants, ils voyagent rarement hors d\'Elsweyr. Excellents espions par méprise.' },
    { id: 'alfiq-raht', name: 'Alfiq-raht', description: 'Légèrement plus grands qu\'Alfiq. Leaders naturels.', lore: 'Les Alfiq-raht naissent sous Masser décroissante et Secunda croissante. Légèrement plus grands que les Alfiq, ils sont sensibles à être confondus avec leurs cousins. Leaders naturels, ils dirigent souvent des communautés khajiit. Leur taille reste un sujet de fierté.' },
    { id: 'pahmar', name: 'Pahmar', description: 'Grands bipèdes tigres. Guerriers et gardes du corps.', lore: 'Les Pahmar naissent sous Masser pleine et Secunda nouvelle. Grands bipèdes à l\'allure de tigre, guerriers et gardes du corps. Leur physique imposant masque souvent une intelligence sous-estimée. Ils défendent les clans et les personnalités importantes.' },
    { id: 'pahmar-raht', name: 'Pahmar-raht', description: 'Plus grands que Pahmar. Guerriers d\'élite.', lore: 'Les Pahmar-raht naissent sous Masser pleine et Secunda décroissante. Plus grands que les Pahmar, ils constituent l\'élite guerrière des Khajiit. Leur stature et leur force en font des adversaires redoutables. Gardes du corps et soldats de choc.' },
    { id: 'senche', name: 'Senche', description: 'Quadrupèdes tigres, utilisés comme montures. Forme imposante.', lore: 'Les Senche naissent sous Masser pleine et Secunda pleine. Quadrupèdes de la taille d\'un tigre, ils servent parfois de montures aux autres Khajiit. Forme imposante, intelligente et pleinement consciente. Leur utilisation comme monture est un honneur partagé, non une servitude.' },
    { id: 'senche-raht', name: 'Senche-raht', description: 'Taille de cheval. « Senche-tigres » redoutables au combat.', lore: 'Les Senche-raht naissent sous Masser pleine et Secunda croissante. Les plus grands des furstocks, taille de cheval. « Senche-tigres » légendaires, guerriers redoutables, ils incarnent la puissance brute des Khajiit. Leur rareté et leur stature en font des figures mythiques.' },
  ],
  orsimer: [
    { id: 'stronghold', name: 'Forteresse', description: 'Orques des forteresses-clans traditionnelles (Bordeciel, Hauteroche).', lore: 'Les Orques des forteresses-clans vivent dans des citadelles isolées (Bordeciel, Hauteroche, Wrothgar). Ils suivent le Code de Malacath : honneur, loyauté, force. Forgerons réputés et guerriers redoutables, ils accueillent rarement les étrangers. Le Chef et la Chefesse règnent ; les mâles doivent prouver leur valeur. Tradition et isolement définissent leur mode de vie.' },
    { id: 'orsinium', name: 'Orsinium', description: 'Orques de la cité d\'Orsinium, plus intégrés à Tamriel.', lore: 'Les Orques d\'Orsinium tentent de fonder un royaume reconnu par l\'Empire et les autres races. Plus ouverts au commerce et aux alliances, ils ont servi le Pacte de Daguefilante et la Légion. La cité a été rasée plusieurs fois ; sa reconstruction symbolise la persévérance orque. Un Orsinium incarne l\'espoir d\'intégration.' },
  ],
  maormer: [
    { id: 'maormer', name: 'Maormer', description: 'Forme standard. Peau nacrée ou bleutée, oreilles en nageoire.', lore: 'Les Maormer « standard » ont une peau nacrée ou bleutée et des oreilles en forme de nageoire. Pirates, mages et guerriers de Pyandonea, ils maîtrisent la magie des brumes et du climat. Ennemis des Altmer depuis l\'ère mérethique, ils lancent des invasions répétées contre Alinor. Sur Tamriel, ils sont exilés, prisonniers ou espions.' },
    { id: 'leviathan', name: 'Léviathan', description: 'Sous-groupe plus grand, écailles. Une tête et demie de plus qu\'un Nord.', lore: 'Les Léviathans sont des Maormer à la peau écailleuse, une tête et demie plus grands qu\'un Nord. Guerriers d\'élite, ils mènent souvent les invasions contre les Îles de l\'Automne. Leur stature imposante et leur résistance en font des adversaires redoutables. Encore plus rares sur Tamriel que les Maormer standard.' },
  ],
  sload: [
    { id: 'sload', name: 'Sload', description: 'Forme terrestre. Semi-aquatique, lent mais puissant.', lore: 'Les Sload « terrestres » habitent les atolls de Thras. Semi-aquatiques, lents mais puissants, ils sont des nécromanciens experts. Leur culture isolationniste et leur morphologie inhabituelle les rendent énigmatiques. Sur Tamriel, un Sload terrestre est prisonnier, exilé ou émissaire.' },
    { id: 'sea_sload', name: 'Sload des Mers', description: 'Variante aquatique, plus adaptée aux profondeurs.', lore: 'Les Sload des Mers sont une variante aquatique, plus adaptée aux profondeurs océaniques. Encore plus rares sur Tamriel que leurs cousins terrestres, ils restent des créatures de légende. Leur affinité nécromantique et leur constitution robuste persistent ; leur habitat les rend quasi invisibles aux yeux des terriens.' },
  ],
  nord: [
    { id: 'nord', name: 'Nord (Bordeciel)', description: 'Guerriers des Holds, vénèrent Talos.', lore: 'Les Nords des Holds de Bordeciel (Blancherive, Vendeaume, Haute-Falaise) incarnent la culture guerrière nordique. Ils vénèrent Talos, Shor et les Divins, méprisent souvent la magie et privilégient l\'acier. Les Compagnons de Jorrvaskr perpétuent la tradition d\'Ysgramor. Leur résistance au froid et leur Cri de bataille en font des soldats redoutables.' },
    { id: 'skaal', name: 'Skaal', description: 'Tribu de Solstheim, chasseurs et chamanes.', lore: 'Les Skaal de Solstheim forment une tribu isolée, vivant en harmonie avec la nature. Chamanes et chasseurs, ils vénèrent le « Tout » : entité unique : et rejettent le panthéon nordique traditionnel. Leur savoir sur les créatures de l\'île et les rites de l\'All-Maker en font des guides précieux. Leur culture a été menacée par le culte de Miraak.' },
  ],
  bosmer: [
    { id: 'bosmer', name: 'Bosmer (Val-Boisé)', description: 'Elfes des Bois, Pacte Vert.', lore: 'Les Bosmer de Val-Boisé respectent strictement le Pacte Vert : pas de végétaux consommés, pas d\'arbres blessés, consommation totale des proies. En échange, la forêt les protège. Leur archerie légendaire et leur lien avec la nature en font des rangers et chasseurs redoutables. Les Spinners préservent les récits oraux.' },
    { id: 'vinedusk', name: 'Vinedusk', description: 'Rangers des frontières, moins stricts sur le Pacte.', lore: 'Les Vinedusk Rangers gardent les frontières de Val-Boisé, notamment la Marche du Moissonneur. En territoire hostile (hors de la forêt), certains s\'écartent du Pacte Vert pour survivre. Leur pragmatisme et leur expertise martiale en font des éclaireurs et des soldats d\'élite du Dominion.' },
  ],
  argonian: [
    { id: 'saxhleel', name: 'Saxhleel', description: '« Gens de la Racine », liés à l\'Hist.', lore: 'Les Saxhleel (« Gens de la Racine ») sont le nom que les Argonians se donnent. Liés aux arbres Hist qui déterminent leur forme à la naissance, ils partagent résistance aux poisons, respiration aquatique et régénération. Leur culture honore Sithis et l\'Hist. C\'est la forme la plus commune vue hors du Marais Noir.' },
    { id: 'naga', name: 'Naga', description: 'Grande forme (2 m+), crocs, guerrière.', lore: 'Les Naga sont des Argonians de grande taille (2 m et plus), aux crocs imposants. Les tribus comme Naga-Kur incarnent la forme guerrière saxhleel. Leur physique et leur tendance au combat en font des soldats redoutables. Leur morphologie inspire crainte chez les autres races.' },
    { id: 'agaceph', name: 'Agaceph', description: 'Visage en aiguille, couleurs vives.', lore: 'Les Agaceph vivent près de l\'Hist en Argonia centrale. Leur visage en aiguille et leurs couleurs vives les distinguent. Leur queue en fouet peut servir d\'arme. Leur proximité avec l\'Hist renforce leur lien spirituel avec la race.' },
    { id: 'lukiul', name: 'Lukiul', description: 'Assimilés, élevés loin de l\'Hist.', lore: 'Les Lukiul sont des Argonians élevés hors du Marais Noir, sans exposition à la sève de l\'Hist. Leur relation avec leur héritage est complexe : certains rejettent l\'Hist, d\'autres le cherchent. Ils s\'intègrent plus facilement aux sociétés tamrieliques mais peuvent se sentir déracinés.' },
    { id: 'sarpa', name: 'Sarpa', description: 'Forme ailée, capable de vol plané.', lore: 'Les Sarpa possèdent des membranes permettant le vol plané. Forme rare, ils sont précieux comme éclaireurs et messagers. Leur capacité aérienne les distingue des autres Argonians et en fait des alliés stratégiques uniques.' },
    { id: 'paatru', name: 'Paatru', description: 'Forme adaptée aux marais.', lore: 'Les Paatru sont des Argonians dont la morphologie est adaptée aux marais profonds. Leur connaissance des zones humides et leur résistance aux maladies des marécages en font des guides et des survivants hors pair dans le Marais Noir.' },
    { id: 'xal_krona', name: 'Xal-Krona', description: 'Béhémoths, taille imposante.', lore: 'Les Xal-Krona sont les plus grands des Argonians, des béhémoths à la taille imposante. Peu documentés, ils inspirent crainte et respect. Leur rareté et leur physique en font des guerriers ou des gardiens légendaires.' },
    { id: 'hapsleet', name: 'Hapsleet', description: 'Tribu des zones humides.', lore: 'Les Hapsleet sont une tribu argoniane des zones humides. Leur culture distincte et leur adaptation aux marécages les lient aux territoires les plus hostiles du Marais Noir. Leur savoir sur les créatures et les plantes locales est inestimable.' },
  ],
  imga: [
    { id: 'imga', name: 'Imga (Val-Boisé)', description: 'Simiens imitant les Altmer. Perruques, poudre, manières raffinées.', lore: 'Les Imga « civilisés » de Val-Boisé portent perruques, se poudrent le visage et imitent les manières des Altmer. Ils vénèrent les Hauts Elfes et se considèrent supérieurs aux « singes » (les autres races). Méprisés par les Elfes qu\'ils idolâtrent, ils persistent dans leur quête de reconnaissance. Leur mimétisme social peut surprendre en contexte diplomatique.' },
    { id: 'imga_wild', name: 'Imga sauvage', description: 'Moins civilisés, vivent en marge des tribus.', lore: 'Les Imga sauvages n\'ont pas adopté les manières altmer. Vivant en marge des tribus « civilisées », ils restent plus proches de la nature. Parfois méprisés par leurs cousins, ils conservent une agilité et une force physique intactes. Leur mode de vie les rapproche des autres bête-peuples de Val-Boisé.' },
  ],
  ayleid: [
    { id: 'ayleid', name: 'Ayleid (pur)', description: 'Descendant direct des Elfes Sauvages. Peau bronze, oreilles pointues.', lore: 'Un Ayleid « pur » serait un survivant caché du premier empire de Cyrodiil. Peau bronze, oreilles pointues, culture daedrique préservée. Une relique vivante, chassée ou cachée depuis la rébellion d\'Alessia. Leur affinité magique et leur savoir des ruines anciennes en feraient des alliés ou des ennemis redoutables.' },
    { id: 'ayleid_blood', name: 'Sang Ayleid', description: 'Lignée diluée, sang elfique dans une autre race.', lore: 'Les « sang ayleid » sont des Humains ou Mer portant une lignée ayleid diluée. Traits subtils (peut-être une affinité magique, des oreilles légèrement pointues) et parfois des liens avec les ruines anciennes. Plus intégrables que les Ayleids purs, ils incarnent un héritage fantomatique.' },
  ],
  tsaesci: [
    { id: 'serpent', name: 'Serpent', description: 'Forme serpentine ou vampirique. Longévité, arts martiaux.', lore: 'Les Tsaesci « serpents » possèdent une morphologie serpentine ou vampirique. Longévité exceptionnelle, résistance aux poisons, arts martiaux légendaires. Leur nature exacte : serpents humanoïdes, vampires à écailles : reste controversée. Sur Tamriel, un tel individu serait une anomalie totale, objet de crainte et de fascination.' },
    { id: 'assimilated', name: 'Assimilé', description: 'Descendant intégré à Tamriel. Traits dilués, culture hybride.', lore: 'Les Tsaesci assimilés sont les descendants des envahisseurs akaviri intégrés à l\'Empire. Physique plus humain, traits dilués, mais traditions martiales préservées. Ancêtres des Lames, ils incarnent l\'héritage des Potentats. Leur discipline et leur maîtrise du katana persistent à travers les générations.' },
  ],
  minotaur: [
    { id: 'civilized', name: 'Civilisé', description: 'Minotaure intégré. Cités, Légion, ou mercenariat.', lore: 'Les Minotaures civilisés vivent parmi les autres races. Certains servent la Légion impériale, des seigneurs ou comme mercenaires. Ils vénèrent l\'Empereur-dragon et considèrent leur sang alessien comme un lien sacré avec l\'Empire. Leur intégration reste fragile ; leur physique imposant suscite méfiance.' },
    { id: 'wild', name: 'Sauvage', description: 'Tribu des montagnes. Culture guerrière traditionnelle.', lore: 'Les Minotaures sauvages vivent dans des tribus isolées des montagnes. Labyrinthes sacrés, combats rituels, méfiance envers les étrangers. Leur culture guerrière traditionnelle et leur lien avec Morihaus définissent leur identité. Un sauvage en dehors de sa tribu poursuit peut-être une quête ou une vengeance.' },
  ],
  falmer_corrupted: [
    { id: 'feral', name: 'Féral', description: 'Falmer des cavernes. Hostile, culture rudimentaire.', lore: 'Les Falmer féraux sont les descendants typiques des Elfes des Neiges corrompus. Aveugles, chassant en meute dans les ruines dwemer, ils communiquent peu avec les autres races. Leur culture rudimentaire : chamanes, artisans de chitine : témoigne d\'une intelligence persistante. Hostiles par défaut, ils attaquent tout intrus.' },
    { id: 'awakened', name: 'Éveillé', description: 'Falmer ayant retrouvé une part de conscience. Rarissime.', lore: 'Les Falmer éveillés sont des individus rarissimes ayant retrouvé une part de conscience et de mémoire des Elfes des Neiges. Capables de quitter les cavernes, ils sont déchirés entre leur héritage et leur condition. Méprisés par les Nords, ils cherchent peut-être rédemption ou compréhension. Le seul exemple connu est Gelebor, un Falmer pur : les éveillés corrompus seraient encore plus rares.' },
  ],
}

export function getSubRacesForRace(raceId: RaceId): readonly SubRace[] {
  return SUB_RACES[raceId] ?? []
}

export function getSubRaceById(raceId: RaceId, subRaceId: string): SubRace | undefined {
  const subRaces = SUB_RACES[raceId]
  return subRaces?.find((s) => s.id === subRaceId)
}

export function getDisplayRaceName(raceId: RaceId, subRaceId?: string): string {
  const race = getRaceById(raceId)
  if (!race) return '…'
  const subRace = subRaceId ? getSubRaceById(raceId, subRaceId) : undefined
  return subRace ? `${race.name} : ${subRace.name}` : race.name
}

/** Compétences : 3 primaires (+4), 3 secondaires (+2), le reste à 0. */
export const SKILLS = [
  // Martial & physique
  { id: 'melee-combat', name: 'Combat au contact', category: 'Martial', description: 'Maîtrise des armes de mêlée : épée, hache, masse, lance, dague.', actions: 'Frapper, parer, combat à l\'épée ou à la hache' },
  { id: 'ranged-combat', name: 'Archerie', category: 'Martial', description: 'Précision avec arc, arbalète, javelot, fronde.', actions: 'Tirer à l\'arc, viser, toucher une cible à distance' },
  { id: 'defense', name: 'Défense', category: 'Martial', description: 'Protection efficace : bouclier, armure lourde, parade.', actions: 'Bloquer, parer, porter armure lourde efficacement' },
  { id: 'athletics', name: 'Athlétisme', category: 'Martial', description: 'Course, natation, escalade, saut, résistance à la fatigue.', actions: 'Courir, nager, escalader, sauter, résister à la fatigue' },
  { id: 'survival', name: 'Survie', category: 'Martial', description: 'Orientation, piste, chasse, campement, résistance aux intempéries.', actions: 'S\'orienter, pister, chasser, camper, allumer un feu' },
  // Furtivité & social
  { id: 'stealth', name: 'Furtivité', category: 'Furtivité', description: 'Passer inaperçu, se cacher, attaque en surprise.', actions: 'Se cacher, se faufiler, attaque en surprise' },
  { id: 'lockpicking', name: 'Crochetage', category: 'Furtivité', description: 'Ouvrir serrures et désamorcer pièges mécaniques.', actions: 'Crocheter une serrure, désamorcer un piège mécanique' },
  { id: 'pickpocket', name: 'Vol à la tire', category: 'Furtivité', description: 'Vol à la tire, dextérité fine, dissimulation d\'objets.', actions: 'Vol à la tire, dissimuler un objet, subtiliser' },
  { id: 'speech', name: 'Discours', category: 'Furtivité', description: 'Persuasion, négociation, intimidation, mensonges convaincants.', actions: 'Persuader, négocier, intimider, mentir avec conviction' },
  { id: 'perception', name: 'Perception', category: 'Furtivité', description: 'Détecter détails cachés, pièges, mensonges, ambushes.', actions: 'Détecter pièges, repérer une embuscade, déceler un mensonge' },
  // Magie
  { id: 'destruction', name: 'Destruction', category: 'Magie', description: 'Sorts offensifs : feu, foudre, givre, énergie.', actions: 'Lancer feu, foudre ou givre ; dégâts à distance' },
  { id: 'restoration', name: 'Restauration', category: 'Magie', description: 'Soins, guérison des maladies et poisons, protections divines.', actions: 'Soigner, guérir maladie ou poison, bénédiction' },
  { id: 'illusion', name: 'Illusion', category: 'Magie', description: 'Charme, peur, invisibilité, silence, lumières et sons trompeurs.', actions: 'Charmer, terrifier, devenir invisible, créer lumière' },
  { id: 'conjuration', name: 'Invocation', category: 'Magie', description: 'Invoquer créatures ou armes, nécromancie, armes liées.', actions: 'Invoquer créature, nécromancie, arme liée' },
  { id: 'alteration', name: 'Altération', category: 'Magie', description: 'Lévitation, marche sur l\'eau, ouverture de serrure, peau de chêne, télékinésie.', actions: 'Léviter, ouvrir serrure par magie, peau de chêne, télékinésie' },
] as const

export type SkillId = (typeof SKILLS)[number]['id']

export type SkillLevel = 'primary' | 'secondary' | 'none'

/** Élément d'inventaire. */
export interface InventoryItem {
  name: string
  quantity?: number
}

/** Emplacements d'équipement (style Oblivion, simplifié). */
export const EQUIPMENT_SLOTS = [
  { id: 'head', name: 'Casque' },
  { id: 'chest', name: 'Cuirasse' },
  { id: 'hands', name: 'Gants' },
  { id: 'feet', name: 'Bottes' },
  { id: 'amulet', name: 'Amulette' },
  { id: 'ring', name: 'Bague' },
  { id: 'weapon', name: 'Arme' },
  { id: 'shield', name: 'Bouclier' },
] as const

export type EquipmentSlotId = (typeof EQUIPMENT_SLOTS)[number]['id']

export interface PlayerCharacter {
  name: string
  raceId: RaceId
  subRaceId?: string
  primarySkills: [SkillId, SkillId, SkillId]
  secondarySkills: [SkillId, SkillId, SkillId]
  background?: string
  customClassName?: string
  inventory?: InventoryItem[]
  spells?: string[]
  equipment?: Partial<Record<EquipmentSlotId, string>>
  gold?: number
  notes?: string
  createdAt: string
}

export function getRaceById(id: RaceId) {
  return RACES.find((r) => r.id === id)
}

export function getRacesByCategory(categoryId: RaceCategoryId): readonly Race[] {
  return RACES.filter((r) => r.category === categoryId)
}

export function getCategoryById(id: RaceCategoryId) {
  return RACE_CATEGORIES.find((c) => c.id === id)
}

export function getSkillById(id: SkillId) {
  return SKILLS.find((s) => s.id === id)
}

export function getSkillLevel(pc: PlayerCharacter, skillId: SkillId): SkillLevel {
  if (pc.primarySkills.includes(skillId)) return 'primary'
  if (pc.secondarySkills.includes(skillId)) return 'secondary'
  return 'none'
}

export function getSkillBonus(level: SkillLevel): number {
  switch (level) {
    case 'primary': return 4
    case 'secondary': return 2
    default: return 0
  }
}

/**
 * Classes Morrowind / Oblivion (UESP) : Major + Minor skills mappés vers nos SkillIds.
 * Mapping : Blade/Blunt/Axe/Spear/Hand-to-hand → melee-combat, Marksman → ranged-combat,
 * Block/Armor/Armorer/Unarmored → defense, Athletics/Acrobatics → athletics,
 * Security → lockpicking, Sneak → stealth, Speechcraft/Mercantile → speech,
 * Alchemy → restoration, Enchant/Mysticism → alteration.
 */
export const TES_CLASSES = [
  { id: 'acrobat', name: 'Acrobate', description: 'Euphémisme poli pour voleurs agiles et passe-muraille. Évitent la détection par la furtivité, la mobilité et la ruse.', skills: ['athletics', 'ranged-combat', 'stealth', 'defense', 'speech', 'alteration', 'melee-combat'] },
  { id: 'agent', name: 'Agent', description: 'Opératifs experts en tromperie et évitement, entraînés à l\'autodéfense et à la force mortelle.', skills: ['speech', 'stealth', 'athletics', 'defense', 'melee-combat', 'conjuration', 'illusion'] },
  { id: 'archer', name: 'Archer', description: 'Combattants spécialisés dans le combat à distance. Gardent l\'ennemi à distance, l\'engagent en mêlée une fois blessé.', skills: ['ranged-combat', 'melee-combat', 'defense', 'athletics', 'restoration', 'stealth'] },
  { id: 'assassin', name: 'Assassin', description: 'Tueurs qui comptent sur la furtivité et la mobilité. Exécution à l\'arc ou à la dague.', skills: ['stealth', 'ranged-combat', 'defense', 'melee-combat', 'athletics', 'lockpicking', 'restoration'] },
  { id: 'barbarian', name: 'Barbare', description: 'Élite guerrière des nomades des plaines et des tribus montagnardes. Brutaux et directs.', skills: ['melee-combat', 'defense', 'athletics', 'ranged-combat'] },
  { id: 'bard', name: 'Barde', description: 'Maîtres du savoir et conteurs. Recherchent l\'aventure pour la sagesse. Épée, bouclier et sort les préservent.', skills: ['speech', 'restoration', 'athletics', 'melee-combat', 'defense', 'illusion', 'alteration', 'lockpicking'] },
  { id: 'battlemage', name: 'Mage de bataille', description: 'Mages-guerriers, entraînés au sortilège mortel et au combat en armure lourde.', skills: ['alteration', 'destruction', 'conjuration', 'melee-combat', 'defense', 'ranged-combat', 'restoration'] },
  { id: 'crusader', name: 'Croisé', description: 'Guerrier en armure lourde avec pouvoirs de sortilège et une bonne cause. Chasse monstres et vilains.', skills: ['melee-combat', 'destruction', 'defense', 'restoration'] },
  { id: 'healer', name: 'Guérisseur', description: 'Sorteurs qui jurent de guérir les affligés. Se défendent par la raison et la magie de désorientation.', skills: ['restoration', 'alteration', 'melee-combat', 'speech', 'illusion', 'defense'] },
  { id: 'knight', name: 'Chevalier', description: 'Guerriers civilisés, instruits aux lettres et à la courtoisie. Arts de la guerre et lore de la guérison.', skills: ['melee-combat', 'speech', 'defense', 'restoration'] },
  { id: 'mage', name: 'Mage', description: 'Étudient la magie pour ses récompenses intellectuelles. Passion ardente pour le sortilège.', skills: ['alteration', 'destruction', 'illusion', 'restoration', 'conjuration', 'defense', 'melee-combat'] },
  { id: 'monk', name: 'Moine', description: 'Étudiants des arts martiaux à mains nues. Évitent la détection par la furtivité, la mobilité et l\'agilité.', skills: ['melee-combat', 'defense', 'athletics', 'stealth', 'ranged-combat', 'restoration'] },
  { id: 'nightblade', name: 'Lame noire', description: 'Sorteurs qui utilisent la magie pour la mobilité, la dissimulation et le combat furtif.', skills: ['alteration', 'illusion', 'stealth', 'melee-combat', 'defense', 'destruction', 'ranged-combat', 'lockpicking'] },
  { id: 'pilgrim', name: 'Pèlerin', description: 'Voyageurs en quête de vérité. S\'arment pour la route et le wilderness. Persuasifs en commerce.', skills: ['speech', 'ranged-combat', 'restoration', 'defense', 'illusion', 'melee-combat'] },
  { id: 'rogue', name: 'Roublard', description: 'Aventuriers avec le don d\'entrer et sortir des ennuis. Charme, lames et sens des affaires.', skills: ['melee-combat', 'speech', 'defense', 'athletics'] },
  { id: 'scout', name: 'Éclaireur', description: 'Comptent sur la furtivité pour surveiller routes et adversaires. Armes à distance et tactiques de guérilla.', skills: ['stealth', 'melee-combat', 'defense', 'athletics', 'ranged-combat', 'restoration', 'alteration'] },
  { id: 'sorcerer', name: 'Sorcier', description: 'Sorteurs qui s\'appuient sur invocations et enchantements. Commandent morts-vivants et serviteurs daedriques.', skills: ['alteration', 'conjuration', 'destruction', 'defense', 'illusion', 'ranged-combat', 'melee-combat'] },
  { id: 'spellsword', name: 'Épéiste-sorcier', description: 'Spécialistes du sortilège entraînés à soutenir les troupes impériales. Mercenaires prisés.', skills: ['defense', 'restoration', 'melee-combat', 'destruction', 'alteration'] },
  { id: 'thief', name: 'Voleur', description: 'Pickpockets et chapardeurs. Préfèrent la furtivité et la subterfuge à la violence.', skills: ['lockpicking', 'stealth', 'athletics', 'defense', 'melee-combat', 'ranged-combat', 'speech'] },
  { id: 'warrior', name: 'Guerrier', description: 'Hommes d\'armes professionnels, soldats et mercenaires. Entraînés aux armes et armures.', skills: ['melee-combat', 'defense', 'athletics', 'ranged-combat'] },
  { id: 'witchhunter', name: 'Chasseur de sorcières', description: 'Dédiés à traquer et détruire cultes obscurs et sorcellerie profane. Guerre contre vampires et nécromanciens.', skills: ['conjuration', 'alteration', 'restoration', 'defense', 'ranged-combat', 'melee-combat', 'stealth'] },
] as const

export type TesClassId = (typeof TES_CLASSES)[number]['id']

export type TesClass = (typeof TES_CLASSES)[number]

/**
 * Déduit le profil (classe TES) le plus proche des compétences choisies.
 * Score brut : 2 pts par compétence primaire correspondante, 1 pt par secondaire.
 * Normalisation : on pénalise les classes trop larges (catch-all) pour favoriser
 * les classes spécialisées. Score final = brut × (5 / nb_compétences_classe).
 * En cas d'égalité, préfère la classe avec le plus de correspondances primaires.
 */
export function deduceClass(
  primarySkills: SkillId[],
  secondarySkills: SkillId[]
): TesClass {
  const allSkills = [...primarySkills, ...secondarySkills]
  let best: TesClass = TES_CLASSES[0]
  let bestScore = 0
  let bestPrimaryCount = 0

  for (const cls of TES_CLASSES) {
    let rawScore = 0
    let primaryCount = 0
    const classSkills = cls.skills as readonly SkillId[]
    for (const skillId of allSkills) {
      if (classSkills.includes(skillId)) {
        const isPrimary = primarySkills.includes(skillId)
        rawScore += isPrimary ? 2 : 1
        if (isPrimary) primaryCount++
      }
    }
    // Pénaliser les classes trop larges (ex. Acrobate 7 skills) pour éviter les catch-all
    const score = rawScore * (5 / classSkills.length)
    if (score > bestScore || (score === bestScore && primaryCount > bestPrimaryCount)) {
      bestScore = score
      bestPrimaryCount = primaryCount
      best = cls
    }
  }

  return best
}

/** Pistes pour rédiger l'histoire prison (frontière Cyrodiil–Hammerfell). */
export const PRISON_HINTS = {
  context: 'Votre personnage est détenu dans une forteresse impériale en ruine à la frontière entre Cyrodiil et Hammerfell. La région est tendue : l\'Empire affaibli, les Rougegards indépendants, les Thalmor en embuscade.',
  motives: [
    'Soldat déserteur ou désobéissant',
    'Voleur ou contrebandier arrêté à la frontière',
    'Espion (Empire, Thalmor, ou autre faction)',
    'Erreur judiciaire ou dénonciation calomnieuse',
    'Dette ou conflit avec un noble local',
    'Prisonnier de guerre ou otage',
    'Crime politique ou religieux',
    'Simple voyageur au mauvais endroit au mauvais moment',
  ],
}

/** Compétences magiques, pour identifier l'école principale. */
const MAGIC_SKILLS: SkillId[] = ['destruction', 'restoration', 'illusion', 'conjuration', 'alteration']

/** Raisons typiques d'emprisonnement par race (frontière Cyrodiil–Hammerfell). */
export const PRISON_REASONS_BY_RACE: Partial<Record<RaceId, string>> = {
  imperial: 'vous pouvez avoir été arrêté pour désertion, intrigue politique, dette envers un noble, ou simple erreur judiciaire à la frontière.',
  breton: 'vous pouvez vous être retrouvé en prison pour commerce illicite entre les royaumes, pratique de magie non autorisée, ou conflit avec une maison noble de Hauteroche.',
  nord: 'vous pouvez avoir déserté la Légion, provoqué une rixe mortelle, ou franchi illégalement la frontière en fuyant Bordeciel.',
  redguard: 'vous pouvez avoir été pris pour espion à la frontière, avoir refusé de collaborer avec l\'Empire, ou vous être battu contre des gardes impériaux.',
  dunmer: 'en tant qu\'exilé, vous pouvez être suspecté de sorcellerie, de vol d\'artefacts dwemer, ou simplement arrêté par méprise à cause de votre race.',
  khajiit: 'vous êtes souvent présumé voleur ou contrebandier de sucre de lune ; une simple présence au mauvais endroit suffit parfois.',
  altmer: 'vous pouvez être persécuté pour avoir refusé de collaborer avec le Thalmor, ou au contraire suspecté de liens avec le Dominion.',
  bosmer: 'vous pouvez avoir transgressé le Pacte Vert en territoire impérial, ou être pris pour un espion du Dominion.',
  orsimer: 'vous pouvez avoir été arrêté après une rixe, une affaire de forge illicite, ou simplement à cause des préjugés.',
  argonian: 'vous êtes souvent suspecté d\'espionnage ou de vol ; les anciens esclaves en fuite sont aussi pourchassés.',
  maormer: 'sur Tamriel, vous êtes presque toujours considéré comme pirate, espion ou prisonnier de guerre.',
  sload: 'vous êtes immédiatement suspecté de nécromancie et de manigances ; votre présence seule justifie une arrestation.',
  imga: 'vous pouvez avoir offensé un noble en imitant les manières altmer, ou être pris pour une bête dangereuse.',
  falmer: 'en tant que relique vivante, votre arrestation pourrait relever de la curiosité morbide ou de la chasse aux artefacts.',
  ayleid: 'vous seriez traqué pour votre héritage magique ou pour avoir pillé des ruines anciennes.',
  tsaesci: 'vous pouvez être suspecté d\'espionnage akaviri, ou arrêté pour votre morphologie inhabituelle.',
  ka_po_tun: 'sur Tamriel, vous seriez une anomalie totale, peut-être capturé comme curiosité ou otage.',
  tang_mo: 'vous pouvez avoir été confondu avec un pillard ou arrêté pour avoir vu quelque chose que vous ne deviez pas.',
  akaviri: 'vous pouvez être suspecté de complot, ancien Blade en disgrâce, ou simplement mal vu depuis la chute des Septim.',
  dremora: 'votre présence en prison résulte probablement d\'une capture après une invocation mal contrôlée, ou d\'un exil imposé par votre Prince.',
  falmer_corrupted: 'vous seriez pourchassé comme monstre, ou capturé pour étude par des mages peu scrupuleux.',
  minotaur: 'vous pouvez avoir été arrêté après un combat rituel mal interprété, ou pour avoir défendu votre labyrinthe.',
  centaur: 'hors de Val-Boisé, vous êtes souvent pris pour une créature sauvage ; votre capture peut relever de la chasse.',
  goblin: 'vous devez surmonter des préjugés tenaces ; un vol ou une rixe suffit pour vous enfermer.',
  ogre: 'vous pouvez avoir été arrêté pour violence, ou engagé comme mercenaire dans une affaire qui a mal tourné.',
  riekling: 'hors de Solstheim, vous seriez une curiosité ; votre capture pourrait être accidentelle ou intentionnelle.',
  harpy: 'en tant qu\'exilée, vous pourriez avoir été capturée pour votre chant ensorcelant, ou après une attaque de voyageurs.',
  lamia: 'vous seriez immédiatement suspectée de nécromancie et de sorcellerie profane.',
  dreugh: 'sur la terre ferme, vous seriez capturé comme créature rare, ou pour avoir menacé des pêcheurs.',
}

/** Raisons additionnelles par sous-race (clé: raceId_subRaceId). */
export const PRISON_REASONS_BY_SUBRACE: Record<string, string> = {
  breton_reachman: 'Votre magie sauvage et votre réputation de sorcier du Reach vous valent des accusations de pratiques daedriques.',
  dunmer_ashlander: 'Les Ashlanders sont considérés comme des hors-la-loi par l\'Empire ; votre mode de vie nomade et vos rites vous rendent suspect.',
  redguard_crown: 'En tant que Couronne, votre refus des coutumes impériales et votre fierté yokudane peuvent vous avoir valu des ennuis.',
  redguard_forebear: 'Même assimilé, un Forebear à la frontière peut être pris pour espion au service de Hammerfell.',
  orsimer_stronghold: 'Un Orque des forteresses, loin de son clan, est souvent vu comme un barbare dangereux.',
  orsimer_orsinium: 'Votre quête de reconnaissance pour Orsinium peut vous avoir mêlé à des conflits politiques.',
  nord_skaal: 'Un Skaal hors de Solstheim a peut-être transgressé une loi impériale en traversant la frontière sans autorisation.',
  bosmer_vinedusk: 'En territoire hostile, un Vinedusk qui s\'écarte du Pacte Vert peut être accusé de sorcellerie.',
  argonian_lukiul: 'Élevé loin de l\'Hist, vous pouvez être suspecté par les deux mondes : trop « humain » pour les vôtres, trop différent pour les autres.',
  maormer_leviathan: 'Votre stature imposante et votre rareté vous font passer pour une menace immédiate.',
  sload_sea_sload: 'Un Sload des Mers sur la terre ferme est une anomalie qui suscite terreur et arrestation préventive.',
  imga_imga_wild: 'Sans les manières « civilisées », vous êtes traité comme une bête sauvage à capturer.',
  tsaesci_assimilated: 'Même assimilé, votre héritage akaviri peut vous valoir des soupçons de complot.',
  minotaur_wild: 'Un Minotaure sauvage est chassé comme une créature dangereuse ; votre capture peut être « préventive ».',
  falmer_corrupted_awakened: 'En tant qu\'éveillé, vous êtes déchiré entre deux mondes ; les autorités ne savent pas quoi faire de vous.',
}

/** Raisons typiques d'emprisonnement par classe. */
export const PRISON_REASONS_BY_CLASS: Record<TesClassId, string> = {
  acrobat: 'Votre agilité et votre goût pour les toits vous ont peut-être conduit à un cambriolage ou une évasion ratée.',
  agent: 'Une mission de tromperie a mal tourné ; vous avez été dénoncé ou confondu avec quelqu\'un d\'autre.',
  archer: 'Une flèche perdue, une chasse en territoire interdit, ou un conflit à distance qui a dégénéré.',
  assassin: 'Une mission qui a mal tourné, une cible qui vous a dénoncé, ou une confusion d\'identité.',
  barbarian: 'Une rixe, une résistance aux gardes, ou un franchissement de frontière sans autorisation.',
  bard: 'Vos chansons séditieuses, un charme mal interprété, ou une intrigue de cour qui a explosé.',
  battlemage: 'L\'usage de magie en combat a été mal vu ; vous avez peut-être blessé un allié par erreur.',
  crusader: 'Votre croisade contre le mal vous a mis en conflit avec des autorités corrompues ou des nobles puissants.',
  healer: 'Avoir soigné le « mauvais » blessé (un hors-la-loi, un rebelle) peut suffire à vous faire arrêter.',
  knight: 'Un conflit d\'honneur, une dette, ou avoir pris parti dans une querelle de seigneurs.',
  mage: 'Pratique de magie non autorisée, expérience qui a mal tourné, ou accusation de sorcellerie.',
  monk: 'Une démonstration de force à mains nues mal interprétée, ou une affaire de furtivité.',
  nightblade: 'Magie de dissimulation utilisée pour un vol ou une mission qui a échoué.',
  pilgrim: 'Avoir traversé une frontière sans autorisation, ou être pris pour un espion déguisé en pèlerin.',
  rogue: 'Charme, lames et sens des affaires : une combine qui a mal tourné.',
  scout: 'Surveillance de routes ou de troupes : vous avez été repéré et pris pour un espion.',
  sorcerer: 'Invocation de créatures ou nécromancie en public, même défensive, cela suffit à vous faire arrêter.',
  spellsword: 'Mercenariat au service d\'une faction perdante, ou usage de magie en zone interdite.',
  thief: 'Vol, recel, ou crochetage ; une affaire qui a mal tourné.',
  warrior: 'Désertion, rixe, ou avoir servi le mauvais employeur au mauvais moment.',
  witchhunter: 'Avoir traqué un « sorcier » qui s\'est révélé être un noble ou un allié des autorités.',
}

/** Raisons liées à l'école magique principale. */
export const PRISON_REASONS_BY_MAGIC: Record<SkillId, string> = {
  destruction: 'Avoir utilisé la magie de destruction en public (même en légitime défense) vous a valu une arrestation.',
  restoration: 'Avoir soigné un hors-la-loi ou un rebelle peut vous avoir fait passer pour complice.',
  illusion: 'Avoir charmé ou effrayé quelqu\'un a été dénoncé ; l\'illusion est redoutée des autorités.',
  conjuration: 'Avoir invoqué une créature en public, même brièvement, suffit à vous faire arrêter pour nécromancie ou sorcellerie.',
  alteration: 'Ouverture de serrure par magie, lévitation en zone interdite, ou peau de chêne lors d\'une rixe : la magie altère les faits aux yeux de la loi.',
  'melee-combat': '',
  'ranged-combat': '',
  defense: '',
  athletics: '',
  survival: '',
  stealth: '',
  lockpicking: '',
  pickpocket: '',
  speech: '',
  perception: '',
}

/**
 * Récits narratifs à la troisième personne pour le fond de personnage.
 * Chaque entrée raconte l'histoire du personnage jusqu'à son emprisonnement.
 */
const PRISON_NARRATIVE_BY_RACE: Partial<Record<RaceId, string>> = {
  imperial: 'Originaire du cœur de Cyrodiil, il a grandi parmi les intrigues et les armées de l\'Empire.',
  breton: 'Né en Hauteroche, il a baigné dans les royaumes rivaux et les arts arcanes des mages de Daggerfall.',
  nord: 'Il vient des Holds de Bordeciel, où l\'honneur se mesure à l\'acier et où les rixes de taverne font la loi.',
  redguard: 'Enfant d\'Hammerfell, il porte le sang des guerriers yokudans et la fierté des épées courbes.',
  dunmer: 'Exilé de Morrowind après l\'Année Rouge, il erre depuis sur les routes de Tamriel, suspect aux yeux de tous.',
  khajiit: 'Marchand, voyageur ou voleur selon les regards, il a toujours su que sa fourrure suffisait à le faire condamner.',
  altmer: 'Haut elfe en terre impériale, il porte le poids des préjugés : espion du Thalmor pour les uns, traître pour les autres.',
  bosmer: 'Il a quitté Val-Boisé et le Pacte Vert pour voir le monde ; la frontière ne pardonne pas aux elfes des bois.',
  orsimer: 'Orque des forteresses ou d\'Orsinium, il connaît le mépris des autres races et la violence des préjugés.',
  argonian: 'Du Marais Noir aux cités impériales, il a appris que les Saxhleel sont toujours suspects.',
  maormer: 'Pirate ou exilé de Pyandonea, sa peau nacrée et ses oreilles en nageoire le désignent comme ennemi.',
  sload: 'Sur Tamriel, un Sload n\'est jamais innocent : nécromancien, manipulateur, ou simple curiosité à enfermer.',
  imga: 'Il a quitté Val-Boisé avec ses manières altmer et sa conviction d\'être supérieur ; le monde l\'a rudement ramené à la réalité.',
  falmer: 'Relique vivante d\'un peuple éteint, il intrigue et effraie : curiosité morbide pour les uns, chasse aux artefacts pour les autres.',
  ayleid: 'Sang des Elfes Sauvages ou descendant caché, son héritage magique le fait traquer par des mages et des pillards.',
  tsaesci: 'Serpent d\'Akavir ou assimilé, sa morphologie et ses arts martiaux le font passer pour espion ou monstre.',
  ka_po_tun: 'Sur Tamriel, un Ka Po\' Tun est une anomalie : capturé comme curiosité, otage, ou survivant d\'une expédition perdue.',
  tang_mo: 'Pacifique et curieux, il a quitté les îles d\'Akavir ; on l\'a confondu avec un pillard ou il a vu ce qu\'il ne devait pas.',
  akaviri: 'Descendant des Lames ou guerrier de sang fort, il traîne la chute des Septim et les soupçons de complot.',
  dremora: 'Capturé après une invocation mal contrôlée, ou exilé par son Prince, il croupit dans une chair mortelle.',
  falmer_corrupted: 'Éveillé parmi les siens dégénérés, il est déchiré entre deux mondes ; les autorités ne savent qu\'en faire.',
  minotaur: 'Descendant de Morihaus et Alessia, il a défendu son labyrinthe ou servi comme mercenaire ; sa tête de taureau inspire la peur.',
  centaur: 'Hors de Val-Boisé, les bipèdes le chassent comme une bête sauvage ; sa capture a peut-être été « préventive ».',
  goblin: 'Il a quitté sa tribu pour une raison qu\'il garde ; un vol, une rixe, et les préjugés ont fait le reste.',
  ogre: 'Mercenaire ou exilé de sa tribu, sa masse et sa violence ont fini par le rattraper.',
  riekling: 'Hors de Solstheim, il est une curiosité bleue ; sa capture, accidentelle ou non, l\'a conduit ici.',
  harpy: 'Exilée de sa tribu, son chant ensorcelant a effrayé des voyageurs ; ou c\'est elle qui a attaqué.',
  lamia: 'Femme-serpent des ruines, elle est suspectée de nécromancie et de sorcellerie avant même d\'ouvrir la bouche.',
  dreugh: 'Sur la terre ferme, il est une créature rare : capturé pour sa carapace, ou pour avoir menacé des pêcheurs.',
}

/** Compléments narratifs par sous-race. */
const PRISON_NARRATIVE_BY_SUBRACE: Record<string, string> = {
  breton_reachman: 'Ses pratiques de sorcier du Reach et sa magie sauvage mêlée aux daedra lui ont valu des accusations de sorcellerie.',
  dunmer_ashlander: 'Ashlander, nomade des Cendres, il a toujours été hors-la-loi aux yeux de l\'Empire ; ses rites et son mode de vie le rendent suspect.',
  redguard_crown: 'Couronne jusqu\'à la moelle, son refus des coutumes impériales et sa fierté yokudane ont croisé le mauvais garde au mauvais moment.',
  redguard_forebear: 'Même assimilé aux Divins, un Forebear à la frontière Cyrodiil-Hammerfell est vite pris pour espion.',
  orsimer_stronghold: 'Loin de sa forteresse, sans clan pour le défendre, il a été traité comme le barbare dangereux que tous redoutent.',
  orsimer_orsinium: 'Sa quête de reconnaissance pour Orsinium l\'a mêlé à des conflits politiques dont il ne pouvait sortir gagnant.',
  nord_skaal: 'Chasseur de Solstheim, il a transgressé une loi impériale en traversant la frontière sans autorisation, ou été pris dans une rafle.',
  bosmer_vinedusk: 'Ranger des frontières, il a dû s\'écarter du Pacte Vert en territoire hostile ; on l\'a accusé de sorcellerie.',
  argonian_lukiul: 'Élevé loin de l\'Hist, il n\'est ni tout à fait saxhleel ni tout à fait humain ; les deux mondes le suspectent.',
  maormer_leviathan: 'Sa stature imposante et sa rareté ont suffi : menace immédiate aux yeux des gardes.',
  sload_sea_sload: 'Un Sload des Mers sur la terre ferme est une anomalie qui suscite terreur et arrestation préventive.',
  imga_imga_wild: 'Sans les manières « civilisées », il a été traité comme une bête sauvage à capturer.',
  tsaesci_assimilated: 'Même assimilé, son héritage akaviri lui vaut des soupçons de complot à chaque poste de garde.',
  minotaur_wild: 'Sauvage des montagnes, il a été chassé comme une créature dangereuse ; sa capture était « préventive ».',
  falmer_corrupted_awakened: 'Éveillé parmi les siens, déchiré entre son héritage et sa condition, les autorités ne savent qu\'en faire.',
}

/** Récits narratifs par classe (métier et circonstances). */
const PRISON_NARRATIVE_BY_CLASS: Record<TesClassId, string> = {
  acrobat: 'Son agilité et son goût pour les toits l\'ont conduit à un cambriolage audacieux, ou une évasion qui a mal tourné.',
  agent: 'Une mission de tromperie a pris fin ; dénoncé ou confondu avec un autre, il a atterri dans les geôles.',
  archer: 'Une flèche perdue, une chasse en territoire interdit, ou un conflit à distance qui a dégénéré : l\'arc ne pardonne pas.',
  assassin: 'Une cible qui a parlé, une mission compromise, ou une confusion d\'identité ; les assassins finissent souvent enchaînés.',
  barbarian: 'Une rixe de trop, une résistance aux gardes, ou un franchissement de frontière sans autorisation : la violence a un prix.',
  bard: 'Ses chansons séditieuses, un charme mal interprété, ou une intrigue de cour ont explosé ; les bards savent trop de choses.',
  battlemage: 'L\'usage de magie en combat a été mal vu ; peut-être a-t-il blessé un allié par erreur, ou effrayé des témoins.',
  crusader: 'Sa croisade contre le mal l\'a mis en conflit avec des autorités corrompues ou des nobles puissants.',
  healer: 'Il a soigné le « mauvais » blessé : un hors-la-loi, un rebelle. La compassion suffit parfois à mener en prison.',
  knight: 'Un conflit d\'honneur, une dette impayée, ou avoir pris parti dans une querelle de seigneurs : l\'honneur coûte cher.',
  mage: 'Pratique de magie non autorisée, expérience qui a mal tourné, ou simple accusation de sorcellerie ; les mages font peur.',
  monk: 'Une démonstration de force à mains nues mal interprétée, ou une affaire de furtivité qui a dérapé.',
  nightblade: 'Magie de dissimulation, vol ou mission : quelque chose a échoué, et les gardes ont fini par le trouver.',
  pilgrim: 'Il a traversé une frontière sans autorisation, ou on l\'a pris pour un espion déguisé en pèlerin.',
  rogue: 'Charme, lames et sens des affaires : une combine a mal tourné, et les dés étaient pipés contre lui.',
  scout: 'Surveillance de routes ou de troupes ; il a été repéré, pris pour espion, et la suite s\'est écrite en chaînes.',
  sorcerer: 'Invocation de créatures ou nécromancie en public, même défensive : cela suffit à mener en prison.',
  spellsword: 'Mercenariat au service d\'une faction perdante, ou usage de magie en zone interdite ; l\'épée et le sort ont des ennemis.',
  thief: 'Vol, recel, crochetage : une affaire a mal tourné, et les serrures ont fini par le trahir.',
  warrior: 'Désertion, rixe, ou avoir servi le mauvais employeur au mauvais moment ; les guerriers connaissent la prison.',
  witchhunter: 'Il a traqué un « sorcier » qui s\'est révélé être un noble ou un allié des autorités ; la chasse a tourné court.',
}

/** Compléments narratifs par école magique. */
const PRISON_NARRATIVE_BY_MAGIC: Partial<Record<SkillId, string>> = {
  destruction: 'Sa maîtrise de la magie de destruction, utilisée en public, lui a valu une arrestation immédiate ; même en légitime défense, le feu et la foudre effraient.',
  restoration: 'Avoir soigné un hors-la-loi ou un rebelle l\'a fait passer pour complice aux yeux des gardes.',
  illusion: 'Charme ou peur : quelqu\'un a dénoncé son usage de l\'illusion, et les autorités redoutent les sorciers qui manipulent les esprits.',
  conjuration: 'Une créature invoquée en public, même brièvement, suffit à valoir une arrestation pour nécromancie ou sorcellerie.',
  alteration: 'Ouverture de serrure par magie, lévitation en zone interdite, ou peau de chêne lors d\'une rixe : la magie altère les faits aux yeux de la loi.',
}

/** Type minimal pour la génération d'histoire (wizard). */
export interface WizardPCInput {
  name: string
  raceId: RaceId
  subRaceId?: string
  primarySkills: SkillId[]
  secondarySkills: SkillId[]
}

/**
 * Génère une suggestion d'histoire de prison basée sur les paramètres du personnage.
 * Priorité : race (et sous-race) d'abord, puis classe, puis magie si applicable.
 */
export function generateStorySuggestion(pc: WizardPCInput): string {
  const name = pc.name.trim() || 'un inconnu'
  const displayRace = getDisplayRaceName(pc.raceId, pc.subRaceId)
  const tesClass =
    pc.primarySkills.length === 3 && pc.secondarySkills.length === 3
      ? deduceClass(pc.primarySkills, pc.secondarySkills)
      : null

  const allSkills = [...pc.primarySkills, ...pc.secondarySkills]
  const firstMagicSkill = MAGIC_SKILLS.find((s) => allSkills.includes(s))

  const raceReason = PRISON_REASONS_BY_RACE[pc.raceId]
  const subRaceKey = pc.subRaceId ? `${pc.raceId}_${pc.subRaceId}` : null
  const subRaceReason = subRaceKey ? PRISON_REASONS_BY_SUBRACE[subRaceKey] : null
  const classReason = tesClass ? PRISON_REASONS_BY_CLASS[tesClass.id] : null
  const magicReason =
    firstMagicSkill && PRISON_REASONS_BY_MAGIC[firstMagicSkill]
      ? PRISON_REASONS_BY_MAGIC[firstMagicSkill]
      : null

  const parts: string[] = []

  // 1. Identité et race (priorité première)
  parts.push(`Vous êtes ${name}, un ${displayRace}.`)
  if (raceReason) {
    parts.push(`En tant que ${displayRace}, ${raceReason}`)
    if (subRaceReason) parts.push(subRaceReason)
  } else if (subRaceReason) {
    parts.push(subRaceReason)
  }

  // 2. Classe (priorité seconde)
  if (tesClass) {
    parts.push(`Vous êtes ${tesClass.name}.`)
    if (classReason) parts.push(classReason)
  }

  // 3. Magie (complément si applicable)
  if (magicReason) parts.push(magicReason)

  const reasonBlock =
    parts.length > 1
      ? ' ' + parts.slice(1).join(' ')
      : ' Vous pourriez vous retrouver en prison pour des raisons liées à votre passé, votre métier ou les circonstances de votre arrestation.'

  const conclusion = ' Vous pouvez modifier ce texte et écrire votre propre histoire.'

  return parts[0] + reasonBlock + conclusion
}

/**
 * Génère un récit de fond à la troisième personne, sous forme de paragraphe narratif.
 * Raconte l'histoire du personnage selon sa race, sous-race, classe et magie.
 * Utilisé quand le joueur clique sur « Utiliser cette suggestion ».
 */
export function generateNarrativeBackground(pc: WizardPCInput): string {
  const name = pc.name.trim() || 'Un inconnu'
  const displayRace = getDisplayRaceName(pc.raceId, pc.subRaceId)
  const tesClass =
    pc.primarySkills.length === 3 && pc.secondarySkills.length === 3
      ? deduceClass(pc.primarySkills, pc.secondarySkills)
      : null

  const allSkills = [...pc.primarySkills, ...pc.secondarySkills]
  const firstMagicSkill = MAGIC_SKILLS.find((s) => allSkills.includes(s))
  const subRaceKey = pc.subRaceId ? `${pc.raceId}_${pc.subRaceId}` : null

  const raceNarrative = PRISON_NARRATIVE_BY_RACE[pc.raceId]
  const subRaceNarrative = subRaceKey ? PRISON_NARRATIVE_BY_SUBRACE[subRaceKey] : null
  const classNarrative = tesClass ? PRISON_NARRATIVE_BY_CLASS[tesClass.id] : null
  const magicNarrative =
    firstMagicSkill ? PRISON_NARRATIVE_BY_MAGIC[firstMagicSkill] : null

  const parts: string[] = []

  parts.push(`${name} est un ${displayRace}.`)
  if (raceNarrative) parts.push(raceNarrative)
  if (subRaceNarrative) parts.push(subRaceNarrative)
  if (tesClass) {
    parts.push(`De métier, ${name} est un ${tesClass.name}.`)
    if (classNarrative) parts.push(classNarrative)
  } else if (classNarrative) {
    parts.push(classNarrative)
  }
  if (magicNarrative) parts.push(magicNarrative)

  if (parts.length === 1) {
    parts.push(
      `${name} se retrouve en prison pour des raisons liées à son passé, son métier ou les circonstances de son arrestation.`
    )
  }

  const closing =
    ' Aujourd\'hui, il croupit dans une forteresse en ruine à la frontière entre Cyrodiil et Hammerfell, où personne ne viendra le chercher.'
  return parts.join(' ') + closing
}
