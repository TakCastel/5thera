/**
 * Données et règles du créateur de personnage.
 * Aligné sur les pages /regles (création, compétences, combat, magie).
 */

export const RACE_CATEGORIES = [
  { id: 'tamriel', name: 'Peoples of Tamriel', description: 'These ten peoples live in Tamriel, the continent where the campaign takes place, and can be met in every one of its provinces. They are especially well suited to a first game.' },
  { id: 'advanced', name: 'Rare Peoples', description: 'These peoples have almost died out or live apart from the others, and they draw attention wherever they go. Ask your GM for approval before choosing one of them.' },
  { id: 'akavir', name: 'Peoples of Akavir', description: 'Akavir is a continent far to the east, and very few ships have ever returned from it. The inhabitants of Tamriel know little about it and react with curiosity or suspicion. Ask your GM for approval before choosing one of these peoples.' },
  { id: 'daedric', name: 'Daedra', description: 'The Daedra come from Oblivion, another world that the inhabitants of Tamriel dread. A character of this origin has a hard time earning their trust. Ask your GM for approval before choosing it.' },
  { id: 'sentient', name: 'Creatures', description: 'Most inhabitants of Tamriel regard these creatures as monsters, and towns are often closed to them. Ask your GM for approval before choosing one of them.' },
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
    name: 'Imperial',
    category: 'tamriel',
    description: 'Imperials are humans from Cyrodiil, the central province of Tamriel. They are known as educated people, able diplomats, and shrewd merchants, and their Empire ruled almost all the other peoples for centuries.',
    lore: 'In the east of Cyrodiil, they live mainly from river trade. In the west, they farm the land and supply many of the soldiers of the Legion, the Empire’s army. About sixty years ago, the High Elves invaded the province and took the capital. The Empire won it back at the price of a humiliating peace, and many families still mourn their dead.',
    trait: { name: 'Voice of the Emperor', rule: 'Once per session, you can reroll a failed Speech roll.' },
  },
  {
    id: 'breton',
    name: 'Breton',
    category: 'tamriel',
    description: 'Bretons are humans with elves among their ancestors, which explains their gift for magic. They live in High Rock, a province of hills and castles in the northwest of the continent.',
    lore: 'High Rock is divided into small rival kingdoms, whose ruling families go to war with one another and marry into one another by turns. Bretons attach great importance to birth, titles, and alliances, even when the family fortune is gone. The Empire readily recruits its mages and diplomats among them.',
    trait: { name: 'Dragonskin', rule: 'You have +4 on Defense or Athletics rolls made to avoid a spell.' },
  },
  {
    id: 'nord',
    name: 'Nord',
    category: 'tamriel',
    description: 'Nords are tall, sturdy humans accustomed to the cold. They live in Skyrim, a province of snow-covered mountains in the north of the continent, and are known as brave warriors who keep their word.',
    lore: 'They claim descent from the companions of Ysgramor, who crossed the sea with five hundred warriors to avenge a slaughtered city. Many worship Talos, an emperor who became a god, and whose worship the Empire banned in order to obtain peace with the High Elves. The faithful now meet in secret, and their loyalty to the Empire has suffered for it.',
    trait: { name: 'Battle Cry', rule: 'Once per session, you can reroll a failed Composure roll against fear, or a failed Speech roll made to intimidate someone.' },
  },
  {
    id: 'redguard',
    name: 'Redguard',
    category: 'tamriel',
    description: 'Redguards are brown-skinned humans from Hammerfell, a land of deserts and seaports in the west of the continent. They learn swordsmanship from childhood and are among the finest fighters in Tamriel.',
    lore: 'Their ancestors fled Yokuda, a continent swallowed by the ocean, then conquered Hammerfell by force of arms. About sixty years ago, the Empire tried to cede the south of the country to the High Elves in exchange for peace. The Redguards refused, continued the war without help, and drove back the invaders. Hammerfell has been independent ever since, and in the Empire its people inspire as much admiration as resentment.',
    trait: { name: 'Adrenaline Rush', rule: 'Once per session, you can reroll a failed Melee Combat or Athletics roll.' },
  },
  {
    id: 'dunmer',
    name: 'Dark Elf (Dunmer)',
    category: 'tamriel',
    description: 'Dark Elves, or Dunmer in their own language, have ash-colored skin and red eyes. They come from Morrowind, a volcanic province in the northeast, and have a reputation for being proud, reserved, and slow to forgive.',
    lore: 'More than two centuries ago, the eruption of Morrowind’s great volcano buried entire cities. The Argonians, whom the Dark Elves had long kept as slaves, then invaded the south of the province. Many Dark Elves have lived in exile since that time, while the rest answer to the Great Houses, powerful rival families. All of them honor their ancestors, whose ashes they keep and whose counsel they seek.',
    trait: { name: 'Child of Ash', rule: 'You have +4 on all rolls to avoid or withstand fire, lava, or smoke.' },
  },
  {
    id: 'khajiit',
    name: 'Khajiit',
    category: 'tamriel',
    description: 'The Khajiit are a catlike people from Elsweyr, a province of deserts and jungles in the south of the continent. They are agile, well traveled, and skilled in trade.',
    lore: 'A Khajiit’s form depends on the position of the two moons, Masser and Secunda, at the time of birth. Sixteen forms exist, from a talking house cat to a great beast larger than a horse. Khajiit caravans travel the entire continent, but their members are often suspected of theft, and many cities require them to camp outside the walls. Many Khajiit refer to themselves in the third person.',
    trait: { name: 'Cat’s Eyes', rule: 'You have +4 on Perception rolls in darkness or dim light.' },
  },
  {
    id: 'altmer',
    name: 'High Elf (Altmer)',
    category: 'tamriel',
    description: 'High Elves, or Altmer in their own language, are very tall and have golden skin. They come from the Summerset Isles, in the southwest, where the study of magic begins in childhood, and are considered learned and haughty.',
    lore: 'Their islands are ruled by the Thalmor, a faction that wants to place all other peoples under elven authority. About sixty years ago, the Thalmor waged a bloody war against the Empire, and they make High Elves who criticize them disappear. Whole families have taken refuge in the Empire, where their neighbors often mistake them for spies.',
    trait: { name: 'Highborn', rule: 'Once per session, you can reroll a failed magic roll. You do not pay for the spell a second time.' },
  },
  {
    id: 'bosmer',
    name: 'Wood Elf (Bosmer)',
    category: 'tamriel',
    description: 'Wood Elves, or Bosmer in their own language, are small, agile, and renowned for their skill with a bow. They come from Valenwood, a vast forest in the southwest where some of the trees hold entire villages and move from place to place.',
    lore: 'They are bound to this forest by the Green Pact, which forbids them to harm its plants and requires them to eat the animals they kill. They therefore live on meat and make their bows from horn or bone. The Pact does not apply outside Valenwood, but many continue to observe it. In the Empire, they are employed mainly as hunters and scouts.',
    trait: { name: 'Beast Tongue', rule: 'You have +4 on Survival rolls to calm an animal, follow its trail, or make it obey you.' },
  },
  {
    id: 'orsimer',
    name: 'Orc (Orsimer)',
    category: 'tamriel',
    description: 'Orcs, or Orsimer in their own language, are tall and powerful, with green skin and jutting tusks. They are related to the elves and are renowned for their endurance and the quality of their smithing.',
    lore: 'Their principal city, Orsinium, has been destroyed several times by its neighbors and rebuilt every time. Many Orcs live in mountain strongholds, under the authority of a chief, and worship Malacath, the god of outcasts. Others enlist in the Legion, the Empire’s army, which values their skill in battle. Townspeople often consider them brutish and give them nothing but heavy labor.',
    trait: { name: 'Berserker Rage', rule: 'Once per fight, when you are at half your Health or less, you have +4 on one Melee Combat roll.' },
  },
  {
    id: 'argonian',
    name: 'Argonian',
    category: 'tamriel',
    description: 'Argonians are a lizardlike people from Black Marsh, in the southeast of the continent. They breathe underwater, resist poisons, and have a reputation for being secretive and patient.',
    lore: 'Their life revolves around the Hist, ancient trees whose sap they drink and which speak to them in dreams. The Dark Elves of Morrowind enslaved them for centuries, until an eruption weakened the province and the Argonians invaded it in turn. Those who live in the Empire no longer hear the voice of the trees. They often work in the ports, where their ability to dive is in demand.',
    trait: { name: 'Marsh Blood', rule: 'You can breathe underwater. You also have +4 on all rolls to resist poison or disease.' },
  },

  // Peuples rares
  {
    id: 'maormer',
    name: 'Maormer',
    category: 'advanced',
    description: 'The Maormer are sea elves with entirely white eyes. They come from Pyandonea, a mist-shrouded archipelago far to the south, and many of them live by piracy.',
    lore: 'Their king, Orgnum, who is said to be immortal, has always been the enemy of the High Elves. His fleets include mages who can raise storms and sea serpents trained for war, and the southern ports fear them. A Maormer living in the Empire is usually a deserter or a castaway, with good reason to conceal their origin.',
    trait: { name: 'Mist of Pyandonea', rule: 'You have +4 on Stealth rolls in mist, in rain, or at sea.' },
  },
  {
    id: 'sload',
    name: 'Sload',
    category: 'advanced',
    description: 'The Sload are large, sluglike creatures from the coral islands of Thras, west of the continent. Intelligent, slow, and calculating, they are known for their mastery of necromancy, the magic of the dead.',
    lore: 'They are accused of having once spread a plague that killed a large part of the continent’s population. The other kingdoms responded by assembling an immense fleet and sinking their islands, which have since resurfaced. A Sload who travels in the Empire must expect suspicion from the authorities and fear from the inhabitants.',
    trait: { name: 'Business with the Dead', rule: 'You have +4 on Conjuration rolls to call back a dead person, question them, or give them an order.' },
  },
  {
    id: 'imga',
    name: 'Imga',
    category: 'advanced',
    description: 'The Imga are great apes capable of speech, native to Valenwood, the forest of the Wood Elves. They have boundless admiration for the High Elves, whom they regard as models of refinement.',
    lore: 'They imitate the High Elves’ clothing and speech and award themselves noble titles, and some shave and powder their faces. They find the smell of humans unpleasant and sometimes cover their noses with a scented handkerchief. The High Elves accept this homage without ever treating them as equals. Imga are very rare in the Empire, where people regard them as curiosities.',
    trait: { name: 'Borrowed Manners', rule: 'You have +4 on Speech rolls to pass yourself off as someone of higher rank than your own.' },
  },
  {
    id: 'falmer',
    name: 'Snow Elf (Falmer)',
    category: 'advanced',
    description: 'Snow Elves, or Falmer in their own language, have white skin and white hair. Almost everyone believes that they died out thousands of years ago.',
    lore: 'They inhabited Skyrim before the arrival of humans. The ancestors of the Nords massacred them, and most of the survivors sought refuge underground with the Dwemer, a people of inventors who turned them into blind slaves. A few escaped this fate in isolated sanctuaries among the glaciers, and your character comes from one of these. If they reveal their origin, they can expect disbelief from the Nords and covetous interest from scholars.',
    trait: { name: 'Child of Frost', rule: 'You have +4 on Survival and Perception rolls in snow, on ice, and in extreme cold.' },
  },
  {
    id: 'ayleid',
    name: 'Ayleid',
    category: 'advanced',
    description: 'The Ayleids are a very ancient elven people who ruled Cyrodiil before humans did. Historians consider them extinct.',
    lore: 'They built cities of white stone lit by magical crystals, where human slaves worked and died by the thousands. These slaves rose up under the leadership of Alessia, who founded the first Empire. Ayleid ruins still contain magical objects and traps. A character who can read their inscriptions is of great value to collectors, some of whom would not hesitate to resort to kidnapping.',
    trait: { name: 'Language of the Ruins', rule: 'You have +4 on all rolls to understand or use a magical object, a door, or a trap made by the Ayleids.' },
  },

  // Akavir
  {
    id: 'tsaesci',
    name: 'Tsaesci',
    category: 'akavir',
    description: 'The Tsaesci are the serpent people of Akavir. They once invaded Tamriel, and some of their soldiers settled there after their defeat.',
    lore: 'Scholars in the Empire disagree about their appearance. Some books give them the body of a snake, while others describe them as ordinary humans or as vampires. Work out with your GM what your character really looks like and how much of it they let others see.',
    trait: { name: 'Serpent’s Grace', rule: 'Once per session, you can reroll a failed Defense or Athletics roll made to avoid an attack.' },
  },
  {
    id: 'ka_po_tun',
    name: 'Ka Po’ Tun',
    category: 'akavir',
    description: 'The Ka Po’ Tun are the tiger people of Akavir, known for their discipline and warlike fervor. Their king, Tosh Raka, is said to have succeeded in turning himself into a dragon.',
    lore: 'Tosh Raka is described as the largest dragon in the world, with orange and black stripes, and he is rumored to be planning the conquest of Tamriel. Scholars in the Empire know little more than that. Most inhabitants mistake a Ka Po’ Tun for a Khajiit, a member of the cat people of the south, and show them the same distrust.',
    trait: { name: 'Tiger’s Discipline', rule: 'Once per session, you can reroll a failed Destruction roll, or a failed Composure roll against fear.' },
  },
  {
    id: 'tang_mo',
    name: 'Tang Mo',
    category: 'akavir',
    description: 'The Tang Mo are the monkey people of Akavir. They live on a thousand islands and have a reputation for being brave, generous, and unpredictable.',
    lore: 'Their neighbors have tried several times to enslave them and have never succeeded. Today they are allies of the Ka Po’ Tun, the tiger people. Very few inhabitants of the Empire know that they exist. Consider how your character crossed the ocean, because people will often ask about it.',
    trait: { name: 'Four Hands', rule: 'You have +4 on Athletics rolls to climb, jump, or keep your balance.' },
  },
  {
    id: 'akaviri',
    name: 'Akaviri of Cyrodiil',
    category: 'akavir',
    description: 'These humans belong to old families of Cyrodiil descended from warriors who came from Akavir. Their martial traditions and their discretion set them apart from other Imperials.',
    lore: 'Their ancestors were part of an invading army stopped by Reman, a Cyrodilic warlord to whom they later swore allegiance. They were the founders of the Blades, the secret guard that protected the emperors for centuries. Since the last war, the Thalmor, the faction that rules the High Elves, have had almost all the Blades assassinated. The families connected to them now hide their origin.',
    trait: { name: 'Dragonguard', rule: 'Once per session, when an enemy attacks an ally close to you, you can take the attack in their place. You then have +4 on your Defense roll.' },
  },

  // Daedra
  {
    id: 'dremora',
    name: 'Dremora',
    category: 'daedric',
    description: 'The Dremora are horned warriors from Oblivion, the world of the Daedra. Proud and disciplined, they serve the princes who rule that world.',
    lore: 'A Dremora who is killed takes shape again in Oblivion, where the defeat earns them the contempt of their kin. Every Dremora there belongs to a clan and holds a precise rank. Your character is stranded in Tamriel, where they are discovering hunger, sleep, and the customs of mortals. Work out with your GM whether they are bound by a pact, have been banished, or have lost the way home.',
    trait: { name: 'Authority of the Kyn', rule: 'You have +4 on Speech or Conjuration rolls when dealing with a Daedra.' },
  },

  // Créatures
  {
    id: 'falmer_corrupted',
    name: 'Deep Falmer',
    category: 'sentient',
    description: 'The Deep Falmer are descended from the Snow Elves. Blind and adapted to life underground, they have lived for thousands of years in the caverns of Skyrim, the northern province.',
    lore: 'Their ancestors, driven out by the Nords, asked for asylum among the Dwemer, an elven people who built machines. The Dwemer took their sight and enslaved them, then vanished, all on the same day. The Falmer have remained underground and attack anyone who ventures there. Your character has left their people to explore the surface, where they find their way by hearing and touch.',
    trait: { name: 'Ear of the Deep', rule: 'You have +4 on Perception rolls that rely on hearing or touch. In return, your character is blind: they cannot read or perceive anything that requires sight.' },
  },
  {
    id: 'minotaur',
    name: 'Minotaur',
    category: 'sentient',
    description: 'Minotaurs are giants with the heads of bulls. Many live in the ruins of the first Empire and consider themselves their guardians.',
    lore: 'According to legend, they are descended from Alessia, the first empress, and Morihaus, a demigod in the form of a bull. The Empire has forgotten this kinship and pays a bounty to hunters who kill them. Your character has learned to approach villages with caution and to speak before being attacked.',
    trait: { name: 'Charge', rule: 'Once per fight, if you take a running start before striking, you have +4 on your Melee Combat roll.' },
  },
  {
    id: 'centaur',
    name: 'Centaur',
    category: 'sentient',
    description: 'Centaurs have the upper body of a human and the body of a horse. They live in herds in the western forests, and most city dwellers believe that they exist only in legend.',
    lore: 'Centaurs hold to very ancient beliefs and protect their forests against woodcutters and hunters. It is exceptional for one of them to leave the herd, and you will need to decide what drove your character to go. The cities of the Empire are not built for a centaur’s body, and stairs and narrow passages can be a problem.',
    trait: { name: 'Full Gallop', rule: 'You have +4 on Athletics rolls to run, pursue someone, or flee.' },
  },
  {
    id: 'goblin',
    name: 'Goblin',
    category: 'sentient',
    description: 'Goblins are small, green-skinned creatures organized into tribes that live in caves. Cunning and good with their hands, they build formidable traps.',
    lore: 'Every tribe has a sacred totem, and its theft is enough to start a war. Humans hunt Goblins as vermin, and Goblins have learned both to hide and to listen. Your character has lived in a city long enough to know its language and its trade. Decide why they left their tribe and whether it is looking for them.',
    trait: { name: 'Snoop', rule: 'You have +4 on Lockpicking rolls to set, disarm, or salvage a trap.' },
  },
  {
    id: 'ogre',
    name: 'Ogre',
    category: 'sentient',
    description: 'Ogres are giants of exceptional strength, found in mountains and remote regions. They are believed to be stupid and violent, although some live in peace with their neighbors.',
    lore: 'An adult Ogre can lift a horse and its rider. Merchants sometimes hire one to free their wagons and pay for the work in food. Your character is peaceful by nature. Most people assume that an Ogre cannot understand them and speak freely, and your character learns a great deal that way.',
    trait: { name: 'Quarry Strength', rule: 'You have +4 on Athletics rolls to lift, push, hold back, or break something.' },
  },
  {
    id: 'riekling',
    name: 'Riekling',
    category: 'sentient',
    description: 'Rieklings are blue-skinned hunters the size of a child. They live in tribes on Solstheim, a snowy island in the northeast, and ride boars.',
    lore: 'They collect objects lost by humans and find new uses for them, often unrelated to their original purpose. Timid when alone, they show great courage in a group. Your character has lost their tribe and gives their loyalty to their traveling companions. Most inhabitants of the Empire have never heard of their people.',
    trait: { name: 'Pack Spirit', rule: 'Once per scene, when an ally helps you, you have +4 instead of +2.' },
  },
  {
    id: 'harpy',
    name: 'Harpy',
    category: 'sentient',
    description: 'Harpies have a woman’s face, wings, and talons. They nest in groups on cliffs and defend their young fiercely.',
    lore: 'Shepherds accuse them of stealing livestock, sometimes with good reason, and the Empire’s soldiers destroy nests close to the roads. Your character has chosen to live among the people of the plains. They are uneasy in enclosed spaces and prefer to sleep somewhere high up.',
    trait: { name: 'Wings', rule: 'You have +4 on Athletics rolls to glide, slow a fall, or reach a perch. Your wings can carry only you, without a heavy load.' },
  },
  {
    id: 'lamia',
    name: 'Lamia',
    category: 'sentient',
    description: 'Lamias are human down to the waist and serpent below it. They inhabit ruins and caves near water, where they practice magic.',
    lore: 'Most of them attack anyone who approaches their lair, but a few prefer to bargain with travelers. They have excellent memories and forget neither a debt nor an insult. Your character speaks the language of humans and is still unfamiliar with their customs. Villagers fear them and often refuse them hospitality.',
    trait: { name: 'Coils', rule: 'You have +4 on Melee Combat rolls to grab an opponent and hold them still.' },
  },
  {
    id: 'dreugh',
    name: 'Dreugh',
    category: 'sentient',
    description: 'The Dreugh are creatures of the seabed, protected by a shell and equipped with tentacles. They can also breathe in the open air, but long marches exhaust them.',
    lore: 'According to an ancient book, they ruled the world before all other peoples and treated their subjects cruelly. Armorers in the Empire prize their shells, from which they make armor of great value. Your character is therefore at risk of being hunted, and will sometimes meet a soldier wearing the remains of one of their own kind.',
    trait: { name: 'Carapace', rule: 'Once per fight, you can add +4 to a Defense roll. You must announce it before rolling the die.' },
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
    { id: 'colovian', name: 'Colovian', description: 'Colovians live in the west of Cyrodiil, a region of farms and vineyards whose main cities are Kvatch, Skingrad, and Anvil. Austere and true to their word, they supply the Empire with many of its soldiers.' },
    { id: 'nibenese', name: 'Nibenese', description: 'The Nibenese live in the east of Cyrodiil, on the banks of the Niben River. This merchant region is known for its silk, its tattoos, and its ancient cults, which the priests of the capital view with suspicion.' },
  ],
  breton: [
    { id: 'breton', name: 'From High Rock', description: 'The character comes from one of the kingdoms of High Rock, such as Daggerfall, Wayrest, or Camlorn. There they learned etiquette, heraldry, and the importance of alliances between families.' },
    { id: 'reachman', name: 'Of the Reach', description: 'The Reachfolk live in clans in the Reach, a mountainous region between Skyrim and High Rock. They worship ancient spirits as well as Hircine, the Daedric Prince of the hunt. The Empire and the Nords both regard all of them as rebels.' },
  ],
  redguard: [
    { id: 'crown', name: 'Crown', description: 'The Crowns are one of the two great factions of Hammerfell. They are descended from the nobility of Yokuda, the sunken continent of the Redguards, worship the old gods, and reject the influence of the Empire. Their most serious disputes are settled by duel.' },
    { id: 'forebear', name: 'Forebear', description: 'The Forebears are one of the two great factions of Hammerfell. They are descended from the first Redguard warriors to land in the country, hold ports such as Sentinel, and trade with every province. The Crowns, the rival faction, reproach them for their ties to the Empire.' },
  ],
  dunmer: [
    { id: 'house', name: 'Of the Great Houses', description: 'The character belongs to a family in the service of a Great House, one of the old dynasties that rule Morrowind. Choose from Redoran, Telvanni, Indoril, Dres, and Sadras. Some Houses long exploited Argonian slaves, who have not forgotten their former masters.' },
    { id: 'ashlander', name: 'Ashlander', description: 'Ashlanders are the nomads of Morrowind. They live in tents on the ash plains around the volcano and follow their herds. They worship the Daedric Princes Azura, Boethiah, and Mephala, although the priests of the cities long forbade them to do so.' },
  ],
  khajiit: [
    { id: 'cathay', name: 'Cathay', description: 'Cathay are the size of a sturdy human and are among the most common forms. At their birth, the large moon, Masser, is waxing, and the small one, Secunda, is full.' },
    { id: 'cathay-raht', name: 'Cathay-raht', description: 'Taller and stronger than the Cathay, Cathay-raht are often called “jaguar-men” by Imperials. Many become guards or fighters. At their birth, both moons, Masser and Secunda, are waxing.' },
    { id: 'suthay', name: 'Suthay', description: 'Suthay are slim, quick, and particularly quiet. At their birth, both moons, Masser and Secunda, are new, meaning that they cannot be seen.' },
    { id: 'suthay-raht', name: 'Suthay-raht', description: 'Slightly taller than the Suthay, Suthay-raht are excellent jumpers. Many of them live in Morrowind, the province of the Dark Elves. At their birth, the large moon, Masser, is new, and the small one, Secunda, is waning.' },
    { id: 'ohmes', name: 'Ohmes', description: 'Ohmes look very much like Wood Elves. They often have their faces tattooed to avoid confusion. At their birth, the large moon, Masser, is new, and the small one, Secunda, is full.' },
    { id: 'ohmes-raht', name: 'Ohmes-raht', description: 'Apart from their short fur and their tail, Ohmes-raht look almost human. Strangers trust them more readily, and caravans often leave negotiations to them. At their birth, the large moon, Masser, is new, and the small one, Secunda, is waxing.' },
    { id: 'tojay', name: 'Tojay', description: 'Tojay live in the marshes and jungles of southern Elsweyr. Scholars know little about them, and you can define their appearance with your GM. At their birth, the large moon, Masser, is waxing, and the small one, Secunda, is new.' },
    { id: 'tojay-raht', name: 'Tojay-raht', description: 'Tojay-raht share the marshes of southern Elsweyr with the Tojay and stand a head taller. Define the rest of their appearance with your GM. At their birth, the large moon, Masser, is waxing, and the small one, Secunda, is waning.' },
    { id: 'dagi', name: 'Dagi', description: 'Small and light, Dagi live in the trees of the Tenmar Forest, in the south of Elsweyr. They have a gift for magic. At their birth, the large moon, Masser, is waning, and the small one, Secunda, is new.' },
    { id: 'dagi-raht', name: 'Dagi-raht', description: 'Dagi-raht are slightly taller than the Dagi. They share their treetop villages in the Tenmar Forest, in the south of Elsweyr, and their gift for magic. At their birth, both moons, Masser and Secunda, are waning.' },
    { id: 'alfiq', name: 'Alfiq', description: 'Alfiq look like house cats. They understand everything that is said and can cast spells, which most strangers do not know. Work out with your GM how your character speaks and fights. At their birth, the large moon, Masser, is waning, and the small one, Secunda, is full.' },
    { id: 'alfiq-raht', name: 'Alfiq-raht', description: 'Slightly larger than the Alfiq, Alfiq-raht also look like house cats. Work out with your GM how your character speaks and fights. At their birth, the large moon, Masser, is waning, and the small one, Secunda, is waxing.' },
    { id: 'pahmar', name: 'Pahmar', description: 'Pahmar look like enormous tigers and walk upright. Merchants are glad to hire them as guards. At their birth, the large moon, Masser, is full, and the small one, Secunda, is new.' },
    { id: 'pahmar-raht', name: 'Pahmar-raht', description: 'Even more massive than the Pahmar, Pahmar-raht also look like tigers standing on their hind legs. They are feared guards and warriors. At their birth, the large moon, Masser, is full, and the small one, Secunda, is waning.' },
    { id: 'senche', name: 'Senche', description: 'Senche are great cats that walk on four legs, powerful enough to carry a rider when they consent to it. At their birth, both moons, Masser and Secunda, are full.' },
    { id: 'senche-raht', name: 'Senche-raht', description: 'Senche-raht walk on four legs and are considerably taller and heavier than a horse. Khajiit warriors ride them into battle. Work out with your GM how your character moves around inside buildings. At their birth, the large moon, Masser, is full, and the small one, Secunda, is waxing.' },
  ],
  orsimer: [
    { id: 'stronghold', name: 'From a stronghold', description: 'The character comes from a clan living far from the cities, in a fortified village governed by the law of Malacath, the god of the Orcs. The chief makes every decision there, with the advice of the smith and the wise woman. An outsider is admitted only after doing the clan an important service.' },
    { id: 'orsinium', name: 'From Orsinium', description: 'The character comes from Orsinium, the principal city of the Orcs, destroyed and rebuilt several times. They grew up among forges, merchants, and building sites, and know city life better than most of their people.' },
  ],
  argonian: [
    { id: 'saxhleel', name: 'Saxhleel', description: 'Saxhleel are the Argonians most often found outside Black Marsh. They grow up near a Hist, one of the great trees that speak to them in dreams, and often suffer from its silence when they travel.' },
    { id: 'lukiul', name: 'Lukiul', description: 'This Argonian word means “assimilated.” It refers to Argonians raised far from Black Marsh, in the towns and farms of the Empire, to whom the Hist have never spoken. Other Argonians regard them as outsiders.' },
    { id: 'naga', name: 'Naga', description: 'Naga stand over two meters tall and have jaws lined with fangs. They have a reputation as bandits, which some of them deserve.' },
    { id: 'agaceph', name: 'Agaceph', description: 'Agaceph have narrow snouts, very long tails, and brightly colored scales. Their tribes live in the heart of Black Marsh and have almost no contact with other peoples.' },
    { id: 'paatru', name: 'Paatru', description: 'Broad and squat, Paatru resemble toads. They lead a quiet life beside their ponds and find the bustle of cities hard to bear.' },
    { id: 'sarpa', name: 'Sarpa', description: 'Sarpa are winged Argonians and are extremely rare. Their wings slow a fall but do not allow them to fly.' },
    { id: 'xal_krona', name: 'Xal-Krona', description: 'Xal-Krona are giants whom most Argonians know only from legends. Determine their exact height with your GM.' },
    { id: 'hapsleet', name: 'Hapsleet', description: 'Hapsleet live in the deepest part of Black Marsh, and books record nothing but their name. Define their appearance and customs with your GM.' },
  ],
  altmer: [],
  bosmer: [
    { id: 'bosmer', name: 'From Valenwood', description: 'The character grew up in Valenwood, in a house built in the heart of a living tree. They respect the Green Pact, the ancient promise that forbids their people to harm the plants of the forest, and know the tales handed down by the storytellers.' },
    { id: 'vinedusk', name: 'Vinedusk Ranger', description: 'Vinedusk Rangers watch over the edge of Valenwood and often cross the border. Accustomed to long patrols outside the forest, they are flexible about the Green Pact, the ancient promise that forbids their people to harm its plants.' },
  ],
  nord: [
    { id: 'nord', name: 'From Skyrim', description: 'The character comes from a city in Skyrim, such as Whiterun, Windhelm, or Riften, or from one of its many villages. They still have relatives and neighbors there who remember them.' },
    { id: 'skaal', name: 'Skaal', description: 'The Skaal live in a village in the north of the island of Solstheim. They worship a single god, the All-Maker, and take from nature only what they need. Their shaman guides them in every important decision.' },
  ],
  maormer: [
    { id: 'maormer', name: 'From Pyandonea', description: 'Most Maormer have pale or bluish skin. They often grow up aboard ship and spend little time on land.' },
    { id: 'leviathan', name: 'Leviathan', description: 'Leviathans are scale-covered giants, taller than Nords. Maormer captains place them in the front line during boarding actions.' },
  ],
  sload: [
    { id: 'sload', name: 'From Thras', description: 'The Sload of the islands of Thras grow enormous in adulthood. They move and speak with extreme slowness.' },
    { id: 'sea_sload', name: 'Sea Sload', description: 'These Sload live on the seabed and do not tolerate dry land well. They must moisten their skin every day.' },
  ],
  imga: [
    { id: 'imga', name: 'Of good society', description: 'These Imga wear wigs, powder their faces, and introduce themselves as nobles. Their knowledge of High Elf etiquette is genuine, but their titles and estates usually are not.' },
    { id: 'imga_wild', name: 'Of the woods', description: 'These Imga have kept the tree-dwelling life of their ancestors. They feel no admiration for the High Elves and find the manners of their city cousins ridiculous.' },
  ],
  ayleid: [
    { id: 'ayleid', name: 'Of pure blood', description: 'The character belongs to one of the last fully Ayleid families, which have lived in hiding for centuries. The old language is still spoken there, but never in front of strangers.' },
    { id: 'ayleid_blood', name: 'Of mixed blood', description: 'The character has an Ayleid ancestor whose existence was unknown to the family or kept quiet. They discovered this when the mechanisms of a ruin reacted to their presence.' },
  ],
  tsaesci: [
    { id: 'serpent', name: 'Serpent', description: 'The character has scales and the pupils of a snake. Their people live much longer than humans, and they conceal their appearance as carefully as their age.' },
    { id: 'assimilated', name: 'Of diluted blood', description: 'The character is descended from Tsaesci who entered the service of the Empire and married humans. They look human, and all that remains of their ancestors is a remarkable suppleness and a few family heirlooms.' },
  ],
  minotaur: [
    { id: 'civilized', name: 'Of the cities', description: 'These Minotaurs work for humans, most often as guards or porters. They know human language, writing, and customs.' },
    { id: 'wild', name: 'Of the ruins', description: 'These Minotaurs have guarded for centuries a ruin entrusted to them by an emperor. They have remained faithful to this duty long after the fall of his Empire.' },
  ],
  falmer_corrupted: [
    { id: 'feral', name: 'Of the tunnels', description: 'The character grew up in an underground tribe that raises chaurus, large insects with hard shells. Their people communicate with gestures and clicks of the tongue. They learned the language of the surface by listening to its inhabitants.' },
    { id: 'awakened', name: 'Awakened', description: 'The character has dreams in which they can still see, and in which a white chapel and an unknown song keep returning. They believe that these are memories of their ancestors and are trying to find this place.' },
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
  { id: 'il', name: 'He' },
  { id: 'elle', name: 'She' },
  { id: 'neutre', name: 'They' },
] as const

export type Pronoun = (typeof PRONOUNS)[number]['id']

function gendered(entry: { name: string; fem?: string }, pronoun: Pronoun): string {
  return pronoun === 'elle' ? (entry.fem ?? entry.name) : entry.name
}

export function getDisplayRaceName(raceId: RaceId, subRaceId?: string, pronoun: Pronoun = 'il'): string {
  const race = getRaceById(raceId)
  if (!race) return '…'
  const subRace = subRaceId ? getSubRaceById(raceId, subRaceId) : undefined
  // « From Skyrim » sur un bouton, « Nord, from Skyrim » sur la fiche.
  const lineage = subRace && gendered(subRace, pronoun).replace(/^(From|Of) /, (word) => word.toLowerCase())
  return lineage ? `${gendered(race, pronoun)}, ${lineage}` : gendered(race, pronoun)
}

/* ------------------------------------------------------------------ */
/* Compétences                                                         */
/* ------------------------------------------------------------------ */

export const SKILL_CATEGORIES = [
  { id: 'combat', name: 'Combat and Terrain' },
  { id: 'ruse', name: 'Cunning and Speech' },
  { id: 'magie', name: 'Magic' },
] as const

/** À la création : 3 majeures (+4), 3 mineures (+2), les autres à 0. */
export const SKILLS = [
  { id: 'melee-combat', name: 'Melee Combat', category: 'combat', description: 'Used to attack with a sword, an axe, or bare hands.' },
  { id: 'ranged-combat', name: 'Archery', category: 'combat', description: 'Used to shoot a bow or crossbow and to throw a knife.' },
  { id: 'defense', name: 'Defense', category: 'combat', description: 'Used to parry blows with a weapon or a shield, even in heavy armor.' },
  { id: 'athletics', name: 'Athletics', category: 'combat', description: 'Used to run, climb, swim, and dodge blows.' },
  { id: 'survival', name: 'Survival', category: 'combat', description: 'Used to follow a trail, hunt, find your bearings, and dress a wound.' },
  { id: 'stealth', name: 'Stealth', category: 'ruse', description: 'Used to hide, move silently, and attack by surprise.' },
  { id: 'lockpicking', name: 'Lockpicking', category: 'ruse', description: 'Used to open a lock without a key and to set or disarm a trap.' },
  { id: 'pickpocket', name: 'Pickpocket', category: 'ruse', description: 'Used to take an object from a pocket, or swap it for another, without being seen.' },
  { id: 'speech', name: 'Speech', category: 'ruse', description: 'Used to persuade, negotiate, lie, or intimidate.' },
  { id: 'perception', name: 'Perception', category: 'ruse', description: 'Used to notice a trap, an ambush, or a lie. This skill comes up in every session.' },
  { id: 'destruction', name: 'Destruction', category: 'magie', description: 'Used to attack with fire, frost, or lightning.' },
  { id: 'restoration', name: 'Restoration', category: 'magie', description: 'Used to close wounds, treat poison, and drive back the undead.' },
  { id: 'illusion', name: 'Illusion', category: 'magie', description: 'Used to deceive the senses: calm or frighten a person, muffle a sound, or become invisible.' },
  { id: 'conjuration', name: 'Conjuration', category: 'magie', description: 'Used to summon a weapon or an allied creature, and to speak with the dead.' },
  { id: 'alteration', name: 'Alteration', category: 'magie', description: 'Used to harden your skin, create light, move an object from a distance, or breathe underwater.' },
] as const

export type SkillId = (typeof SKILLS)[number]['id']

export const MAGIC_SKILLS: readonly SkillId[] = ['destruction', 'restoration', 'illusion', 'conjuration', 'alteration']

export const SKILL_CAP = 10

/** Domaines de Savoir proposés. Le champ reste libre. */
export const SAVOIRS = [
  'Dwemer',
  'Imperial politics',
  'Daedra',
  'Sky and stars',
  'Trade',
  'War',
  'Religion',
  'Ayleid ruins',
  'Sea and ships',
  'Plants and poisons',
  'Laws and prisons',
  'Elven history',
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
  { id: 'warrior', name: 'Warrior', description: 'Warriors fight in the front rank, protected by their armor. Most were trained in an army or a company of soldiers.', core: ['melee-combat', 'defense', 'athletics'], side: ['survival', 'ranged-combat', 'perception'] },
  { id: 'barbarian', name: 'Barbarian', description: 'Barbarians combine strength in combat with a thorough knowledge of the wilderness. They learned to fight without a teacher, against beasts and bandits.', core: ['survival', 'melee-combat', 'athletics'], side: ['ranged-combat', 'defense', 'perception'] },
  { id: 'knight', name: 'Knight', description: 'Knights wear armor and protect those they have sworn to defend. They follow a code of honor and know the customs of the nobility.', core: ['defense', 'melee-combat', 'speech'], side: ['athletics', 'restoration', 'perception'] },
  { id: 'crusader', name: 'Crusader', description: 'Crusaders fight in the name of the gods. They are as capable of healing their allies as they are of striking their enemies.', core: ['restoration', 'melee-combat', 'defense'], side: ['destruction', 'athletics', 'speech'] },
  { id: 'archer', name: 'Archer', description: 'Archers attack from a distance, with a bow or a crossbow. They rely on mobility to stay out of their opponents’ reach.', core: ['ranged-combat', 'athletics', 'perception'], side: ['survival', 'stealth', 'melee-combat'] },
  { id: 'scout', name: 'Scout', description: 'Scouts go ahead of the group in unknown territory. They locate enemies, traps, and the safest routes.', core: ['survival', 'perception', 'stealth'], side: ['ranged-combat', 'athletics', 'melee-combat'] },
  { id: 'monk', name: 'Monk', description: 'Monks fight with their bare hands and move in silence. They owe their mastery to long years of discipline in a monastery.', core: ['melee-combat', 'stealth', 'athletics'], side: ['defense', 'restoration', 'perception'] },
  { id: 'assassin', name: 'Assassin', description: 'Assassins approach their target unseen and strike by surprise. They prefer to avoid prolonged fights.', core: ['stealth', 'ranged-combat', 'melee-combat'], side: ['lockpicking', 'athletics', 'perception'] },
  { id: 'thief', name: 'Thief', description: 'Thieves know how to pick locks, empty pockets, and move without a sound. They are quick to spot valuables and exits.', core: ['lockpicking', 'stealth', 'pickpocket'], side: ['perception', 'athletics', 'speech'] },
  { id: 'acrobat', name: 'Acrobat', description: 'Acrobats run, climb, and jump with remarkable ease. Their agility and dexterity take them to places that others think are out of reach.', core: ['athletics', 'stealth', 'pickpocket'], side: ['ranged-combat', 'perception', 'lockpicking'] },
  { id: 'rogue', name: 'Rogue', description: 'Rogues prefer negotiation and trickery to confrontation. They can still fight when they are found out.', core: ['speech', 'melee-combat', 'pickpocket'], side: ['defense', 'athletics', 'stealth'] },
  { id: 'agent', name: 'Agent', description: 'Agents gather secrets on behalf of an employer. They are masters of lies, concealment, and false identities.', core: ['speech', 'stealth', 'illusion'], side: ['lockpicking', 'melee-combat', 'pickpocket'] },
  { id: 'bard', name: 'Bard', description: 'Bards know countless songs and tales. They can captivate an audience, observe its reactions, and win its confidences.', core: ['speech', 'illusion', 'perception'], side: ['restoration', 'melee-combat', 'survival'] },
  { id: 'pilgrim', name: 'Pilgrim', description: 'Pilgrims travel the roads from shrine to shrine. They know how to survive outdoors, care for the sick, and obtain hospitality.', core: ['survival', 'speech', 'restoration'], side: ['perception', 'ranged-combat', 'athletics'] },
  { id: 'healer', name: 'Healer', description: 'Healers use magic to treat wounds and diseases. They also know how to reassure victims and defuse conflicts.', core: ['restoration', 'speech', 'alteration'], side: ['perception', 'survival', 'illusion'] },
  { id: 'mage', name: 'Mage', description: 'Mages study several schools of magic in order to attack, heal, or protect themselves. Their knowledge comes from books as much as from their own experiments.', core: ['destruction', 'restoration', 'alteration'], side: ['conjuration', 'illusion', 'perception'] },
  { id: 'sorcerer', name: 'Sorcerer', description: 'Sorcerers summon creatures from another world and impose their will on them. They supplement this power with Illusion and Destruction spells.', core: ['conjuration', 'illusion', 'destruction'], side: ['alteration', 'perception', 'defense'] },
  { id: 'battlemage', name: 'Battlemage', description: 'Battlemages cast their spells in armor, in the thick of the fighting. Many have served in an army.', core: ['destruction', 'conjuration', 'defense'], side: ['melee-combat', 'alteration', 'athletics'] },
  { id: 'spellsword', name: 'Spellsword', description: 'Spellswords fight with a weapon in one hand and a spell in the other. Many make their living as mercenaries.', core: ['melee-combat', 'destruction', 'alteration'], side: ['defense', 'restoration', 'athletics'] },
  { id: 'nightblade', name: 'Nightblade', description: 'Nightblades combine stealth with Illusion magic. They enter guarded places and cloud the memories of witnesses.', core: ['illusion', 'stealth', 'melee-combat'], side: ['alteration', 'destruction', 'lockpicking'] },
  { id: 'witchhunter', name: 'Witchhunter', description: 'Witchhunters track down necromancers, the mages who raise the dead. They study necromantic magic in order to fight it more effectively and prefer to face its users from a distance.', core: ['ranged-combat', 'conjuration', 'restoration'], side: ['perception', 'survival', 'alteration'] },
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
  return gendered(cls, pronoun)
}

/* ------------------------------------------------------------------ */
/* Équipement                                                          */
/* ------------------------------------------------------------------ */

export const WEAPON_TYPES = [
  { id: 'light', name: 'Light', damage: '1d6' },
  { id: 'one-hand', name: 'One-handed', damage: '1d8' },
  { id: 'bow', name: 'Bow or crossbow', damage: '1d8' },
  { id: 'two-hands', name: 'Two-handed', damage: '1d10' },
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
  warrior: { weapon: 'Soldier’s sword with the service number filed off', weaponType: 'one-hand', item: 'Whetstone', keepsake: 'An army friend’s cup' },
  barbarian: { weapon: 'Woodcutter’s axe', weaponType: 'two-hands', item: 'Bearskin', keepsake: 'A wolf’s tooth' },
  knight: { weapon: 'Family sword with an engraved pommel', weaponType: 'one-hand', item: 'Seal and sealing wax', keepsake: 'The glove of a lost love' },
  crusader: { weapon: 'Blessed mace', weaponType: 'one-hand', item: 'Healer’s kit', keepsake: 'The list of your dead, for prayers' },
  archer: { weapon: 'Yew shortbow', weaponType: 'bow', item: 'Twelve arrows and a spare string', keepsake: 'The head of your first arrow' },
  scout: { weapon: 'Hunting bow', weaponType: 'bow', item: 'Hand-drawn map of the trails', keepsake: 'Your old patrol leader’s whistle' },
  monk: { weapon: 'Iron-shod staff', weaponType: 'two-hands', item: 'Rope sandals', keepsake: 'A pebble from the monastery garden' },
  assassin: { weapon: 'Blackened dagger', weaponType: 'light', item: 'Empty poison vial', keepsake: 'The only contract you ever turned down' },
  thief: { weapon: 'Short-bladed knife', weaponType: 'light', item: 'Lockpicks', keepsake: 'The first key you ever stole' },
  acrobat: { weapon: 'Juggler’s knife', weaponType: 'light', item: 'Fifteen meters of thin rope', keepsake: 'A ribbon from your stage costume' },
  rogue: { weapon: 'Rapier bought on credit', weaponType: 'one-hand', item: 'Pair of loaded dice', keepsake: 'A friend’s IOU' },
  agent: { weapon: 'Boot dagger', weaponType: 'light', item: 'Three safe-conducts in three different names', keepsake: 'Half of a coin broken in two' },
  bard: { weapon: 'Stage sword, sharpened', weaponType: 'one-hand', item: 'Lute with a broken string', keepsake: 'The draft of a banned song' },
  pilgrim: { weapon: 'Long pilgrim’s staff', weaponType: 'two-hands', item: 'Flint and steel in a box', keepsake: 'A pouch of soil from home' },
  healer: { weapon: 'Herb sickle', weaponType: 'light', item: 'Satchel of dried plants', keepsake: 'A drawing by a child you healed' },
  mage: { weapon: 'Ash staff', weaponType: 'two-hands', item: 'Ink-stained spellbook', keepsake: 'Your letter of expulsion from school' },
  sorcerer: { weapon: 'Chipped ceremonial dagger', weaponType: 'light', item: 'Chalk, salt, and ritual candles', keepsake: 'The ring of the first dead person you called back' },
  battlemage: { weapon: 'War mace', weaponType: 'one-hand', item: 'Empty soul gem, an enchanter’s crystal', keepsake: 'The half-melted badge of your old company' },
  spellsword: { weapon: 'Saber with runes engraved on the blade', weaponType: 'one-hand', item: 'Your last mercenary contract', keepsake: 'The scarf of your old regiment' },
  nightblade: { weapon: 'Blackened blade', weaponType: 'light', item: 'Black velvet gloves', keepsake: 'The portrait of a friend who has forgotten you' },
  witchhunter: { weapon: 'Crossbow and silver bolts', weaponType: 'bow', item: 'Annotated prayer book', keepsake: 'A dead friend’s amulet' },
}

/** Ce que porte le personnage en cours de partie. */
export const EQUIPMENT_SLOTS = [
  { id: 'weapon', name: 'Weapon', hint: 'Short sword, 1d8' },
  { id: 'shield', name: 'Shield', hint: '+1 to Defense' },
  { id: 'chest', name: 'Armor', hint: 'Light, -1 damage' },
  { id: 'head', name: 'Head', hint: '' },
  { id: 'hands', name: 'Hands', hint: '' },
  { id: 'feet', name: 'Feet', hint: '' },
  { id: 'amulet', name: 'Amulet', hint: '' },
  { id: 'ring', name: 'Ring', hint: '' },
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

const STORY_WORDS: { [P in Pronoun]: Record<string, string> } = {
  il: { He: 'He', he: 'he', him: 'him', His: 'His', his: 'his', has: 'has', is: 'is' },
  elle: { He: 'She', he: 'she', him: 'her', His: 'Her', his: 'her', has: 'has', is: 'is' },
  neutre: { He: 'They', he: 'they', him: 'them', His: 'Their', his: 'their', has: 'have', is: 'are' },
}

/**
 * {Name} = nom du personnage. {He} {he} {him} {His} {his} = pronoms, {has} {is} = verbes accordés (they have, they are).
 * Tout le reste est au passé, sans « was » après un pronom : le même texte sert pour he, she et they.
 */
const ORIGIN_STORY: Record<RaceId, string> = {
  imperial: '{Name} grew up in a market town in Cyrodiil, the central province of the Empire. The town depended on its barracks, where {he} delivered bread every morning. When the Empire stopped paying the soldiers, the barracks closed and the town emptied. {Name} took to the road as well, looking for work.',
  breton: '{Name} grew up in Wayrest, a port in High Rock, in a Breton family divided by a dispute over an inheritance. After several years of lawsuits, {he} gave up {his} share. {He} borrowed twenty gold pieces from an aunt and traveled to Cyrodiil, the central province of the Empire.',
  nord: '{Name} grew up in Whiterun, in Skyrim, in a family that secretly worshiped Talos, a god whose worship the Empire has banned. {His} two brothers came to blows over an amulet that their mother kept. To protect the family, {he} took the amulet away and crossed the mountains to the south.',
  redguard: '{Name} grew up in a village in Hammerfell, the land of the Redguards. In a year of drought, the only well filled with sand, and the villagers could not afford to dig another. {He} crossed the border into the Empire to earn the money they needed.',
  dunmer: '{Name} comes from Morrowind, where the eruption of the great volcano buried the home of {his} ancestors. The family lived for a long time with cousins in an overcrowded town. When there was no longer enough room, {he} took a ship to the Empire, carrying a small box that held {his} ancestors’ ashes.',
  khajiit: '{Name} grew up in a caravan of Khajiit merchants that traveled the Empire. Guards kept {him} out of most cities, and their searches often ruined the merchandise. One winter, the caravan returned to Elsweyr, the land of the Khajiit. {Name} had promised to help a friend and chose to stay.',
  altmer: '{Name} studied in the Summerset Isles, the land of the High Elves. Two officers of the Thalmor, the faction that rules these islands, ordered {him} to denounce a friend in writing. {Name} asked for time until evening and fled with that friend during the night. The Empire granted them refuge, but {his} accent has always aroused suspicion there.',
  bosmer: '{Name} grew up in a village in Valenwood, the forest of the Wood Elves. High Elf soldiers came there and drew up a list of young people to be conscripted. {He} left the village before they returned and walked to the border of the Empire, where {he} lived on odd jobs.',
  orsimer: '{Name} grew up in an Orc clan in the mountains and learned to work the forge there. During a very harsh winter, the clan lost almost all its livestock. In the spring, {he} went to the cities of the Empire to practice {his} trade, but no one offered {him} anything except heavy labor.',
  argonian: '{Name} grew up in Black Marsh, near one of the Hist, the trees that speak to Argonians in dreams. One night, this tree showed {him} a river and a city of white stone. The village elders took the vision as an order to leave. {He} made {his} way to the Empire and worked in the ports, diving for objects that had fallen into the water.',
  maormer: '{Name} was serving on a ship from Pyandonea, the archipelago of the sea elves, when a storm wrecked it on the coast of the Empire. Local fishermen came to {his} aid, although pirates from Pyandonea had once burned their harbor. {He} hid {his} origin from them and lived in their village for some time.',
  sload: '{Name} left the islands of Thras to settle a matter of inheritance in the Empire. The notary died before giving his findings, and the dispute lasted for years. {Name} rented a cellar near a tannery and eventually settled in the city, despite constant surveillance by the authorities.',
  imga: '{Name} grew up in an Imga village in Valenwood, where everyone admired the High Elves. A High Elf lord who was passing through promised {him} a place in his household, and the whole village paid for the journey. When {he} arrived, a servant refused to let {him} in. {Name} did not dare to go home and crossed the border into the Empire.',
  falmer: '{Name} grew up in an isolated sanctuary in Skyrim, among the last of the Snow Elves. When the eldest of them died, {he} took the road south to look for other survivors of {his} people. {He} found none in the Empire, where {he} had to hide {his} origin from collectors.',
  ayleid: '{Name} belongs to one of the last Ayleid families, which traveled from ruin to ruin under false names. One evening, in an inn built on ancient foundations, {he} read an inscription aloud in front of a stranger. As a precaution, the family separated that same night.',
  tsaesci: '{Name} comes from Akavir, a continent far to the east, and crossed the ocean in the hold of a ship. {He} learned the language of Tamriel by listening to the sailors. In the Empire, {he} kept {his} people a secret and often moved from city to city to escape the curiosity of scholars.',
  ka_po_tun: '{Name} left Akavir, a continent far to the east, with explorers sent to map the coasts of Tamriel. A fever killed all the others. {He} kept their journal and made {his} way to the Empire, hoping to find a ship that would take {him} home.',
  tang_mo: '{Name} comes from an island of Akavir, a continent far to the east. {He} stowed away on a foreign ship that was sailing along the coast. Months later, a storm sank the ship within sight of Tamriel. Fishermen came to {his} rescue, and {he} decided to explore the country.',
  akaviri: '{Name} comes from an old family in Cyrodiil, long connected to the Blades, the former secret guard of the emperors. Since the last war, the Thalmor, the faction that rules the High Elves, have been hunting down such families. When Thalmor soldiers found the house, {he} took the family saber and drew the pursuers away along the road to give the others time to escape.',
  dremora: '{Name} comes from Oblivion, the world of the Daedra. An old sorcerer performed a summoning to make {him} the guardian of his tower and died before the ritual was complete. The passage closed. {Name} guarded the tower for a month, until hunger drove {him} to take to the road.',
  falmer_corrupted: '{Name} grew up among the blind Falmer who live beneath the mountains of Skyrim. A draft of air led {him} to the surface. A shepherdess offered shelter, and over three winters {he} learned the woman’s language. After the shepherdess died, {he} walked south until {he} reached the Empire.',
  minotaur: '{Name} spent a long time carrying baggage for a company of mercenaries. The men were wary at first, but in time {Name} was chosen to carry the company banner. When contracts became scarce, the company broke up. {Name} took to the road again, in a country where most villages closed their gates to {him}.',
  centaur: '{Name} lived with {his} herd in a western forest. A poacher wounded its youngest member, and {Name} swore to find the culprit. The pursuit lasted several weeks and led to a large city in the Empire, where the poacher disappeared. Winter then closed the road home.',
  goblin: '{Name} left {his} tribe to sell traps in a city of the Empire. At first, the inhabitants called the guard. An old scrap dealer recognized the quality of the traps and proposed a partnership. For several years, {Name} built them and the dealer sold them, keeping half of the money.',
  ogre: '{Name} worked for a merchant caravan that provided three meals a day in exchange for {his} strength. {Name} freed wagons that were stuck in the mud, and {his} presence discouraged bandits. The job ended in Cyrodiil, the central province of the Empire, where the caravan completed its journey.',
  riekling: '{Name} lived with {his} tribe on Solstheim, a snowy island in the northeast. One day, {he} took shelter in a barrel, and sailors loaded it aboard their ship. After the ship landed, {he} followed a group of travelers south into the Empire and learned their language along the way.',
  harpy: '{Name} lived with {his} sisters on a cliff, above an abandoned road that the Empire decided to reopen. When soldiers attacked the nest, {he} drew their attention so that the others could escape, and suffered an injury to one wing. A farmer gave {him} shelter for the winter. In the spring, {he} found the cliff deserted.',
  lamia: '{Name} lived in a ruined cistern near a village. For three summers, a young girl came to visit and taught {him} the language of humans. After the vault collapsed, the villagers discovered that a lamia was living there and took up arms. {Name} followed the river down to the cities of the Empire.',
  dreugh: '{Name} lived at the bottom of the sea. Fishermen from the Empire set a trap for {him} at the mouth of a river, intending to sell {his} shell to an armorer. The woman who employed them spared {his} life in exchange for a year of work. {He} brought up the anchors lost at the bottom of the harbor for her, then regained {his} freedom.',
}

/** Remplace l'origine quand la lignée raconte quelque chose de plus précis. */
const LINEAGE_STORY: Record<string, string> = {
  imperial_colovian: '{Name} grew up on a farm in Colovia, a region of vineyards in the west of the Empire. Several members of the family were already serving in the army, and {his} parents relied on {his} help with the harvests. One year, at grape-picking time, {he} followed a column of soldiers, leaving a letter for {his} mother.',
  imperial_nibenese: '{Name} grew up on the banks of the Niben, the great river in the east of the Empire, where {his} father sold silk. The shop burned down one night with all its stock, and the moneylenders immediately demanded repayment of their loans. {Name} left them the ruins of the business and boarded a barge.',
  breton_reachman: '{Name} comes from a clan of the Reach, a mountainous region between Skyrim and High Rock, and bears its tattoos on {his} face. Soldiers burned the camp during {his} childhood, and a Breton healer gave {him} a home. Years later, {he} took to the road to look for the survivors of {his} clan.',
  nord_skaal: '{Name} comes from a Skaal village on Solstheim, a snowy island in the northeast. One winter, the wind died down for three days, and the shaman saw this as a bad omen. {Name} agreed to look for the cause on the mainland. There {he} discovered laws and customs that were completely unknown to {him}.',
  redguard_crown: '{Name} comes from a noble family in Hammerfell, where serious disputes are still settled by duel. {Name} acted as arbiter when a cousin killed a neighbor over a well. The dead man’s brothers swore vengeance on the entire family. {Name} fled to the Empire by night, with the help of {his} grandmother.',
  redguard_forebear: '{Name} grew up in Sentinel, a port in Hammerfell, in a family of merchants who traded with the Empire. By the age of sixteen, {he} already traveled with the merchandise as far as Cyrodiil. The loss of two ships ruined the business. {Name} sold everything {he} owned to compensate the sailors’ families and set out for the Empire once more.',
  dunmer_house: 'For years, {Name} served one of the Great Houses, the old families that rule Morrowind. When an old poisoning case came to light again, the heads of the House decided to put the blame on {him}. Thanks to a cousin’s warning, {he} crossed the border during the night.',
  dunmer_ashlander: '{Name} comes from a clan of nomads who live on the ash plains of Morrowind. Two years in a row, ash covered the pastures and decimated the herds. The clan’s wise woman sent several young people to look for new lands. {Name} walked west for a year, all the way to the Empire.',
  bosmer_vinedusk: 'For years, {Name} watched over the edge of Valenwood, the forest of the Wood Elves, with other rangers. They secretly helped families fleeing the Thalmor, the faction that rules the High Elves, and kept a list of them in a register. When an officer demanded this register, {he} burned it, then fled to the Empire as well.',
  orsimer_stronghold: '{Name} grew up in an Orc stronghold in the mountains. The clan’s chief wanted to sell the forge to finance a war against the neighbors. {Name} hid all the hammers, and the sale fell through. The chief pronounced a sentence of banishment, and {he} went to the Empire with {his} tools.',
  orsimer_orsinium: '{Name} learned the smith’s trade in Orsinium, the principal city of the Orcs. {His} master wrote a letter of recommendation to an armorer in the Imperial City, the seat of the Empire. When {he} reached the capital, the armorer had been dead for a year. {Name} had to look for work elsewhere.',
  argonian_lukiul: '{Name} grew up in a port of the Empire without ever seeing Black Marsh, the land of the Argonians. Sailors from there refused to tell {him} about the Hist, the sacred trees of their people. When {his} parents died, {he} sold their belongings and set out for Black Marsh, but the money ran out long before the border.',
  imga_imga_wild: '{Name} grew up among the Imga who still live in the trees of Valenwood, the forest of the Wood Elves. A cousin who had settled in the city sent {him} an invitation to a party. At the door, the guards took {him} for an escaped animal and gave chase. {He} fled as far as the border of the Empire.',
  ayleid_ayleid_blood: '{Name} grew up in an ordinary village. When {his} grandmother died, {he} inherited an ancient ring that began to glow near an Ayleid ruin. This discovery revealed the family’s origin to {him}. {He} left the village to explore other ruins.',
  tsaesci_assimilated: '{Name} grew up in Cyrodiil, the central province of the Empire, in a family that never spoke of its ancestors. An old saber from the continent of Akavir was the only reminder of them. When a stranger asked questions about {his} grandmother that were far too specific, {his} parents sold the house. The family separated, and {he} {has} changed {his} name many times since that day.',
  minotaur_wild: '{Name} guarded a ruin that the emperors of old had entrusted to {his} family. Men carrying an imperial order arrived one day and took away everything it contained. The order appeared genuine but did not say where the objects were going. {Name} followed the wagons to find out and lost their trail.',
}

const ARREST_STORY: Record<TesClassId, string> = {
  warrior: '{Name} joined a company of soldiers and served in it for several years. An officer gave the order to burn down a hamlet whose inhabitants were hiding grain. {Name} refused to obey in front of the entire company, and the officer ordered {his} arrest.',
  barbarian: '{Name} lived by hunting for several years, far from the cities. At a guard post, a sergeant tried to confiscate {his} weapon and give it to his own son. {Name} refused, and several soldiers were injured in the brawl. The sergeant’s report described the incident as an attack on the post.',
  knight: 'A rich widow entrusted {Name} with the protection of her house and with her late husband’s armor. A young nobleman insulted the widow in front of her guests, and {Name} challenged him to a duel. The fight was conducted according to the rules, and the young man received only a wound to the shoulder. His uncle, however, was a judge and called in the guard.',
  crusader: 'During an epidemic, {Name} found refuge in a temple of Arkay, the god who watches over the dead, and chose to serve there. Several sick people from the neighborhood later disappeared. {He} followed their trail to a Daedric altar in a magistrate’s cellar. The magistrate disposed of the evidence and filed a complaint for breaking and entering.',
  archer: '{Name} lived by hunting and sold game to inns, without knowing that the forest belonged to a count. The gamekeepers organized a search to catch the poacher. That evening, one of {his} arrows struck a tax collector in the leg as he was crossing the woods. The gamekeepers arrested {Name} on the spot.',
  scout: 'For years, {Name} guided merchant convoys along routes that avoided bandits and tolls. {He} recorded the times of patrols by tying knots in a cord. During a search, an officer understood what the knots meant. The official report called it espionage.',
  monk: '{Name} spent several years in a mountain monastery, where {he} learned to fight barehanded. One market day, {he} disarmed two guards who were mistreating an old man. To hide their humiliation, the guards claimed that a gang of bandits had attacked them. Soldiers then stormed the monastery.',
  assassin: '{Name} was short of money and agreed to kill a moneylender, and other contracts followed. The target of the last one was a rich client’s brother. The day before the murder, the client lost his nerve and confessed everything to the guard. Soldiers were waiting in the victim’s bedroom.',
  thief: '{Name} first stole in order to eat, then took up burglary as a trade. At a fair, a merchant promised a hundred gold pieces to anyone who could open his new strongbox. {Name} won the prize in front of a large crowd. The captain of the guard recognized the marks left on the lock, which matched those found in twelve burgled houses.',
  acrobat: '{Name} toured the fairs for several summers with a troupe of acrobats. A fellow performer bet that no one could cross the roofs of the guard post without being noticed. {Name} accepted the challenge, but a tile gave way before the end of the crossing. The captain did not believe that it was a simple bet and concluded that it was an attempted break-in.',
  rogue: '{Name} lived by gambling, then by selling false titles and false relics, moving regularly from city to city. Eventually, {he} sold the same horse to two officers. Both of them served in the same garrison, and they discovered the swindle that very evening.',
  agent: '{Name} agreed to carry letters from one city to another for an employer who refused to give a name. {He} learned to change identities and came to understand that the letters were used to compromise influential people. At the last address, a captain of the Empire was waiting for {him} with all the previous correspondence.',
  bard: '{Name} learned an old musician’s entire repertoire and inherited the man’s lute. {Name} composed new songs, one of which accused a lord of the Empire of having profited from the peace signed with the High Elves. This song became very popular in the inns of the region. The lord heard about it and sent the guard.',
  pilgrim: 'After a serious illness, {Name} vowed to visit the oldest shrines in Tamriel. At a guard post, a soldier noticed that the seal on {his} safe-conduct was a forgery. A dishonest clerk had sold {him} the document. The garrison was looking for a spy at the time, and no one believed {his} explanations.',
  healer: '{Name} learned the trade from an old healer, then took over her house near a crossroads. One night, strangers brought in a seriously wounded man, and {Name} treated him without asking questions. The man was a rebel leader. The Empire captured him a few months later and traced the house.',
  mage: '{Name} studied magic until a fire led to {his} expulsion. {He} continued {his} research in a barn. One of {his} experiments turned the water of the village well into a fog that lasted three days. {Name} went to apologize to the bailiff, who had already called the soldiers.',
  sorcerer: '{Name} learned from an old book how to call back the dead and speak with them. Families secretly asked {him} to find a will or to pass on a last message. One client wanted to question his former business partner about a sum of money that had disappeared. The dead man’s widow recognized her husband’s voice and alerted the guard.',
  battlemage: '{Name} served in a company of soldiers that had noticed {his} gift for fire magic. One summer, raiders attacked a village, and {he} drove them back with a wall of flame. The wind then carried the fire to a judge’s barn and destroyed the entire harvest. The judge demanded {his} arrest.',
  spellsword: '{Name} made a living as a mercenary and served in three companies in turn. The last one was fighting the Empire’s troops. One night, its leaders accepted the enemy’s money and broke camp without warning the sentry. {Name} was standing guard when the Imperial soldiers occupied the hill.',
  nightblade: '{Name} had a gift for erasing memories, and rich people paid for {his} services. At night, {he} entered houses to steal letters and contracts, then clouded the memories of any witnesses. The last time, one of the servants escaped the spell and gave the guard a description that led to {his} arrest.',
  witchhunter: '{Name} investigated graves that had been opened in a village cemetery. {He} realized that a necromancer was raising the dead and followed the trail to the cellar of the bailiff, the emperor’s representative. {He} took the evidence to court, unaware that the bailiff sat there as judge. The bailiff ordered {his} arrest in the middle of the hearing.',
}

/** Quatre fins possibles, pour que deux personnages de la même table n'aient pas toujours la même. */
const CLOSING_STORIES = [
  '{Name} did not receive a trial. Soldiers took {him} to Fort Breakstone, a fortress of the Empire isolated in the mountains, where {he} {has} been waiting for several weeks for a judge to arrive.',
  'The town prison was full, and a convoy took {him} to Fort Breakstone, a fortress of the Empire isolated in the mountains. {Name} sent three letters asking for a trial and received no reply.',
  '{Name} refused to sign a confession that had been written in advance. A magistrate then ordered {his} transfer to Fort Breakstone, a fortress of the Empire isolated in the mountains. Every week, a guard presents {him} with the same document again.',
  'After a hasty trial, a judge handed down a sentence of one year’s detention at Fort Breakstone, a fortress of the Empire isolated in the mountains. {Name} arrived there only a few weeks ago.',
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
  const words: Record<string, string> = { ...STORY_WORDS[pc.pronoun], Name: pc.name.trim() || 'Your character' }
  const cls = deduceClass(pc.primarySkills, pc.secondarySkills)
  const origin = LINEAGE_STORY[`${pc.raceId}_${pc.subRaceId ?? ''}`] ?? ORIGIN_STORY[pc.raceId]
  // La fin dépend des choix du joueur : les mêmes choix redonnent toujours le même récit.
  const sum = [...getStoryKey(pc)].reduce((n, char) => n + (char.codePointAt(0) ?? 0), 0)
  return [origin, ARREST_STORY[cls.id], CLOSING_STORIES[sum % CLOSING_STORIES.length]]
    .join('\n')
    .replace(/\{(\w+)\}/g, (token, word: string) => words[word] ?? token)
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
    storyText: asText(d.storyText),
    storyKey: asText(d.storyKey, 400),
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
