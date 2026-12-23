/**
 * Données et règles du créateur de personnage.
 * Aligné sur les pages /regles (création, compétences, combat, magie).
 */

export const RACE_CATEGORIES = [
  { id: 'tamriel', name: 'Peoples of Tamriel', description: 'These are the ten peoples you meet all over Tamriel, the continent where the story takes place. If this is your first game, choose one of them.' },
  { id: 'advanced', name: 'Rare peoples', description: 'Hardly anyone has ever met one of these people, and you’ll be asked questions in every village. Talk to your GM before you choose.' },
  { id: 'akavir', name: 'Peoples of Akavir', description: 'Akavir is another continent, very far to the east, and almost no ship has ever come back from it. Your character will make people very curious. Talk to your GM before you choose.' },
  { id: 'daedric', name: 'Daedra', description: 'Your character comes from Oblivion, another world that people here imagine to be full of demons. Earning their trust will take time. Talk to your GM before you choose.' },
  { id: 'sentient', name: 'Creatures', description: 'In the street, people will take your character for a monster, and every town gate will become an adventure. Talk to your GM before you choose.' },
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
    description: 'Imperials are humans from Cyrodiil, the province at the center of the continent. Their Empire ruled almost all the other peoples for centuries, and many of them still hold a grudge.',
    lore: 'A child in Cyrodiil learns early how to talk, how to count, and how to find the right office. In the east, people trade along the great river. In the west, they farm, and many of the young join the Legion, the Empire’s army. About sixty years ago the High Elves invaded the country and took the capital. The Empire won it back but had to sign a humiliating peace, and nearly every family still keeps on the wall the sword of someone who died in that war.',
    trait: { name: 'Voice of the Emperor', rule: 'Once per session, you can reroll a failed Speech roll.' },
  },
  {
    id: 'breton',
    name: 'Breton',
    category: 'tamriel',
    description: 'Bretons are humans with elven blood and a great gift for magic. They live in High Rock, a province of hills and castles in the northwest.',
    lore: 'High Rock is carved up into small kingdoms that have always been at war with one another. To end one war, the two kings marry off their children, and now and then the inheritance starts another. A Breton knight may own a very old name, a tower with no roof, and a mountain of debt, while his cousin studies spells in the only heated room. As soon as your character gives their family name, some other Breton will want to know which king their people fought for.',
    trait: { name: 'Dragonskin', rule: 'When someone casts a spell at you and you try to avoid it, you get +4 to your Defense or Athletics roll.' },
  },
  {
    id: 'nord',
    name: 'Nord',
    category: 'tamriel',
    description: 'Nords are tall, sturdy humans who are used to the cold. Their homeland is Skyrim, in the far north, all mountains and snow.',
    lore: 'In Skyrim they still sing about Ysgramor, an ancestor who crossed the sea with five hundred warriors to avenge a slaughtered city. Nords love these songs because they are about promises kept. Many of them pray to Talos, an emperor who became a god, even though the Empire banned his worship to make peace with the High Elves. So they meet at night, in a cellar or deep in the woods. Ask yourself whether your character used to go, and who else knew about it.',
    trait: { name: 'Battle Cry', rule: 'Once per session, you can reroll a failed Composure roll made to resist fear. You can use it instead on a failed Speech roll, if you were trying to scare someone.' },
  },
  {
    id: 'redguard',
    name: 'Redguard',
    category: 'tamriel',
    description: 'Redguards are brown-skinned humans. They come from Hammerfell, a land of deserts and seaports where children start learning the sword early.',
    lore: 'Their ancestors lived in Yokuda, a continent swallowed by the ocean. They came to Hammerfell by sea, with their gods and their schools of swordsmanship, and conquered the country. About sixty years ago, the Empire tried to buy peace by giving the south of Hammerfell to the High Elves. The Redguards refused, fought on without help, and won. Their country has been independent ever since. In the Empire, people will ask your character why the Redguards left, and your character will have plenty to say.',
    trait: { name: 'Adrenaline Rush', rule: 'Once per session, you can reroll a failed Melee Combat or Athletics roll.' },
  },
  {
    id: 'dunmer',
    name: 'Dark Elf (Dunmer)',
    category: 'tamriel',
    description: 'Dark Elves, or Dunmer in their own language, have ash-colored skin and red eyes. They come from Morrowind, a volcanic province in the northeast.',
    lore: 'More than two centuries ago, the great volcano of Morrowind erupted and buried whole cities. The Argonians, the lizard-folk the Dark Elves had long kept as slaves, took the opportunity to invade the south. Many Dark Elves have lived in exile ever since, and the rest answer to the Great Houses, old families that keep a close eye on one another. Wherever they settle, they keep the ashes of their ancestors and talk to them in the evening. Before any important decision, your character will probably ask for their opinion.',
    trait: { name: 'Child of Ash', rule: 'You get +4 to all your rolls to avoid or endure fire, lava, or smoke.' },
  },
  {
    id: 'khajiit',
    name: 'Khajiit',
    category: 'tamriel',
    description: 'The Khajiit are the cat-folk. They come from Elsweyr, a southern province of deserts and jungles.',
    lore: 'Two moons rise over this world, big Masser and little Secunda, and their shape on the day of the birth decides what body a Khajiit will have. There are sixteen kinds, from a talking house cat to a fighting beast bigger than a horse, and two brothers may look nothing alike. Their caravans travel all the way to the northern snows, but people often take them for thieves and make them camp outside the walls. Many refer to themselves by name and never say “I,” and you can do the same at the table.',
    trait: { name: 'Cat’s Eyes', rule: 'You get +4 to Perception in darkness or dim light.' },
  },
  {
    id: 'altmer',
    name: 'High Elf (Altmer)',
    category: 'tamriel',
    description: 'High Elves, or Altmer in their own language, are very tall and have golden skin. They come from the Summerset Isles in the southwest, where children learn magic along with their letters.',
    lore: 'Their islands are ruled by a faction called the Thalmor. They want elves to command all other peoples, and about sixty years ago they fought a terrible war against the Empire. High Elves who criticize them disappear, so whole families have put to sea at night to go and live among humans. Their new neighbors often take them for spies. Ask yourself how your character left their island, and who they left behind.',
    trait: { name: 'Highborn', rule: 'Once per session, you can reroll a failed magic roll. You don’t pay for the spell a second time.' },
  },
  {
    id: 'bosmer',
    name: 'Wood Elf (Bosmer)',
    category: 'tamriel',
    description: 'Wood Elves, or Bosmer in their own language, are small, nimble, and deadly with a bow. They come from Valenwood, a vast forest in the southwest.',
    lore: 'In Valenwood, some trees hold an entire village, and the oldest ones walk around with everyone on board. Long ago the Wood Elves made this forest a promise, the Green Pact: they never harm any of its plants, and they eat the animals they kill. So they live on meat and carve their bows from horn and bone. The Pact only applies at home, and even so, your character may hesitate over their first slice of bread.',
    trait: { name: 'Beast Tongue', rule: 'You get +4 to Survival to calm an animal, follow its trail, or get it to do what you want.' },
  },
  {
    id: 'orsimer',
    name: 'Orc (Orsimer)',
    category: 'tamriel',
    description: 'Orcs, or Orsimer in their own language, are tall, strong, and green, with a fine pair of tusks. They belong to the elven family, and their smiths are among the best on the continent.',
    lore: 'Their great city is called Orsinium. Their neighbors have destroyed it several times, and the Orcs have always built it again. They pray to Malacath, the god of outcasts, and many live in the mountains, in strongholds where quarrels are settled in front of the chief. Others join the Legion, the Empire’s army, which likes to put them in the front rank. In an Empire town, people will offer your character an axe or some crates to carry before they even ask what your character does for a living.',
    trait: { name: 'Berserker Rage', rule: 'Once per fight, when you are at half your Health or less, you get +4 to one Melee Combat roll.' },
  },
  {
    id: 'argonian',
    name: 'Argonian',
    category: 'tamriel',
    description: 'Argonians are the lizard-folk. They come from Black Marsh, in the southeast. They can breathe underwater, and they resist poison very well.',
    lore: 'In the middle of their marsh grow the Hist, trees older than any kingdom. Argonians drink their sap, and the trees send them dreams and orders. For centuries the Dark Elves of Morrowind came to capture them as slaves. When the volcano devastated Morrowind more than two hundred years ago, it was the Argonians’ turn to cross the border. Far from the marsh the voice of the trees fades, and your character has to manage without it.',
    trait: { name: 'Marsh Blood', rule: 'You can breathe underwater. You also get +4 to all your rolls to resist poison or disease.' },
  },

  // Peuples rares
  {
    id: 'maormer',
    name: 'Maormer',
    category: 'advanced',
    description: 'The Maormer are the sea elves. They come from Pyandonea, an archipelago lost in the mist far to the south, and many of them live by piracy.',
    lore: 'Their king, Orgnum, is said to be immortal. He hates the High Elves and has been sending fleets against them since ancient times, with mages who raise storms and trained sea serpents. In the southern ports, people ring the bell as soon as they sight Maormer sails. If your character lives on land, they probably deserted or were shipwrecked, and their all-white eyes will give them away. Prepare the story they tell curious strangers, then the true one.',
    trait: { name: 'Mist of Pyandonea', rule: 'You get +4 to Stealth in mist, in the rain, or at sea.' },
  },
  {
    id: 'sload',
    name: 'Sload',
    category: 'advanced',
    description: 'The Sload are large and very intelligent slugs. They come from the coral islands of Thras, in the west, and their mages are said to know how to wake the dead.',
    lore: 'A Sload thinks for a long time before answering and finds humans awfully hasty. Long ago, a plague killed a good part of the continent, and the Sload were accused of spreading it. The other kingdoms gathered the largest fleet in history and sank their islands, which have since risen again. Nobody has forgotten. Your character will have to win people over one at a time, often starting with the guard at the town gate.',
    trait: { name: 'Business with the Dead', rule: 'You get +4 to Conjuration when you call back a dead person, question them, or give them an order.' },
  },
  {
    id: 'imga',
    name: 'Imga',
    category: 'advanced',
    description: 'The Imga are great apes who can talk. They come from Valenwood, the forest of the Wood Elves, and they admire the High Elves above all else.',
    lore: 'They copy the High Elves’ clothes and their way of speaking, they give themselves noble titles, and some of them shave and powder their faces every morning. In a crowd they hold a scented handkerchief under their noses, because the smell of humans bothers them. The High Elves gladly accept their bows and never invite them anywhere. During the campaign your character will finally meet their idols, who won’t bow back.',
    trait: { name: 'Borrowed Manners', rule: 'You get +4 to Speech when you pass yourself off as someone more important than you are.' },
  },
  {
    id: 'falmer',
    name: 'Snow Elf (Falmer)',
    category: 'advanced',
    description: 'Snow Elves, or Falmer in their own language, have white skin and white hair. Everyone believes they died out thousands of years ago.',
    lore: 'They lived in Skyrim, the great northern land, long before humans did. The ancestors of the Nords slaughtered them, and almost all the survivors took refuge underground with the Dwemer, a people of inventors who made them into blind slaves. A few did survive in sanctuaries out on the ice, and your character comes from one of those. In northern inns people still sing about the battle where the Snow Elves died, and your character will be asked to join in the chorus.',
    trait: { name: 'Child of Frost', rule: 'You get +4 to Survival and Perception in snow, on ice, and in bitter cold.' },
  },
  {
    id: 'ayleid',
    name: 'Ayleid',
    category: 'advanced',
    description: 'The Ayleids are a very ancient elven people who ruled Cyrodiil, the province at the center of the continent, before humans did. According to every book, they are extinct.',
    lore: 'They built cities of white stone lit by crystals that had fallen from the sky, and human slaves died there by the thousands. Those slaves rose up behind a woman named Alessia and founded the first Empire. What remains of the cities is ruins, full of magical objects and traps. Your character can read their inscriptions, and plenty of collectors would pay a fortune for such an interpreter, whether willing or in chains.',
    trait: { name: 'Language of the Ruins', rule: 'You get +4 to all your rolls to understand or use a magical object, a door, or a trap made by the Ayleids.' },
  },

  // Akavir
  {
    id: 'tsaesci',
    name: 'Tsaesci',
    category: 'akavir',
    description: 'The Tsaesci are the serpent people of Akavir. Long ago they invaded Tamriel, the continent where the story takes place, and some of their soldiers stayed.',
    lore: 'No scholar in Tamriel knows what they look like. One book gives them a long snake’s body, another swears they are ordinary humans, and the oldest talks about vampires. Your character knows the answer. Decide with your GM what face is really under the hood.',
    trait: { name: 'Serpent’s Grace', rule: 'Once per session, you can reroll a failed Defense or Athletics roll made to avoid an attack.' },
  },
  {
    id: 'ka_po_tun',
    name: 'Ka Po’ Tun',
    category: 'akavir',
    description: 'The Ka Po’ Tun are the tiger people of Akavir. The story goes that their king wanted so badly to become a dragon that he managed it.',
    lore: 'This king is called Tosh Raka. He is the largest dragon in the world, with orange and black stripes, and he has promised to cross the ocean one day and take Tamriel, the continent where the story takes place. Scholars here know nothing more about it, because they have all read the same book. On the road, people will take your character for a Khajiit, one of the cat-folk of the south. They’ll ask how much the rugs are, and your character will have to decide whether to correct them.',
    trait: { name: 'Tiger’s Discipline', rule: 'Once per session, you can reroll a failed Destruction roll, or a failed Composure roll made to resist fear.' },
  },
  {
    id: 'tang_mo',
    name: 'Tang Mo',
    category: 'akavir',
    description: 'The Tang Mo are the monkey people of Akavir. They live on a thousand islands and are said to be brave, generous, and a little crazy.',
    lore: 'All their neighbors have tried to enslave them, and all of them gave up in the end. Today they are allies of the tiger people, and they are waiting for the next war by throwing parties. To get here, your character crossed an ocean that almost nobody has ever crossed. Make up two or three stories from the voyage, because the rest of the group will ask for one some evening around the fire.',
    trait: { name: 'Four Hands', rule: 'You get +4 to Athletics to climb, jump, or keep your balance.' },
  },
  {
    id: 'akaviri',
    name: 'Akaviri of Cyrodiil',
    category: 'akavir',
    description: 'Your character is human and comes from an old family in Cyrodiil, the province at the center of the Empire. Their ancestors were warriors from Akavir.',
    lore: 'Long ago an army from Akavir invaded the country, and a warlord named Reman stopped it. When the warriors heard him speak they went down on one knee, and he took them into his service. That was the beginning of the Blades, the secret guard that protected the emperors for centuries. Since the last war, the Thalmor, the faction that rules the High Elves, have had almost all of them killed. In your character’s family, someone took the saber down from the wall, and the children were made to swear they’d keep quiet.',
    trait: { name: 'Dragonguard', rule: 'Once per session, when an enemy attacks an ally close to you, you can take the attack in their place. You then get +4 to your Defense roll.' },
  },

  // Daedra
  {
    id: 'dremora',
    name: 'Dremora',
    category: 'daedric',
    description: 'The Dremora are horned warriors. They come from Oblivion, the other world, home of the Daedra, whom people call demons. Yours is stuck here and can’t find the way back.',
    lore: 'When a Dremora is killed, the body grows back in its own world, and the Dremora wakes up ashamed of having lost. At home, everyone belongs to a clan and knows their exact rank. Here your character has neither clan nor rank, and is discovering hunger, sleep, and people who change their minds. What keeps them here is up to you. They may be bound by a pact they can’t break, or their own kind may have thrown them out, and they don’t dare say so.',
    trait: { name: 'Authority of the Kyn', rule: 'You get +4 to Speech or Conjuration when dealing with a Daedra.' },
  },

  // Créatures
  {
    id: 'falmer_corrupted',
    name: 'Deep Falmer',
    category: 'sentient',
    description: 'The Deep Falmer are descended from the Snow Elves. They are blind and have lived underground for thousands of years.',
    lore: 'When the Nords drove them out, the Snow Elves asked for refuge with the Dwemer, an elven people who built machines under the mountains. The Dwemer demanded their eyes in return, then made slaves of them. One day, all the Dwemer vanished. Their slaves stayed down there, and they attack intruders. Your character wanted to know how people lived up above. They find their way by ear, and patient people can understand them.',
    trait: { name: 'Ear of the Deep', rule: 'You get +4 to Perception when you listen or touch. However, your character is blind: they can’t read, or notice anything that has to be seen.' },
  },
  {
    id: 'minotaur',
    name: 'Minotaur',
    category: 'sentient',
    description: 'Minotaurs are giants with the heads of bulls. Many live in the ruins of the first Empire, which they still guard.',
    lore: 'They are said to descend from Alessia, the first empress, and Morihaus, a bull demigod who loved her. The Empire has forgotten the story and pays hunters to bring in their horns. When your character enters a village, people run. So your character has gotten into the habit of sitting down by the side of the road and speaking first, very softly, until a door opens.',
    trait: { name: 'Charge', rule: 'Once per fight, if you take a long run-up before you strike, you get +4 to your Melee Combat roll.' },
  },
  {
    id: 'centaur',
    name: 'Centaur',
    category: 'sentient',
    description: 'Centaurs are half human, half horse. In the cities, many people think they are a legend.',
    lore: 'They live in herds deep in the western forests, where they follow very old beliefs and chase off woodcutters who come in too far. Your character has left the herd, and it’s up to you to work out why. Since then they have been discovering towns, stairs, and low ceilings. Innkeepers will hesitate between giving them a room and offering them the stable.',
    trait: { name: 'Full Gallop', rule: 'You get +4 to Athletics to run, chase someone, or get away.' },
  },
  {
    id: 'goblin',
    name: 'Goblin',
    category: 'sentient',
    description: 'Small and green, Goblins are excellent tinkerers. They live in caves, in tribes, and everyone underestimates them.',
    lore: 'Every tribe has a totem, a sacred object it values more than its food stores. If another tribe steals it, war breaks out at once. Humans hunt Goblins like rats, and Goblins have learned to listen at doors to know when it’s time to leave. Yours has lived in town. They know every price in the market and hide their money in several places. Their tribe may still be looking for something they took when they left.',
    trait: { name: 'Snoop', rule: 'You get +4 to Lockpicking to set a trap, disarm it, or salvage it.' },
  },
  {
    id: 'ogre',
    name: 'Ogre',
    category: 'sentient',
    description: 'Ogres are huge and very strong. This one is rather nice, especially after a good meal.',
    lore: 'A full-grown Ogre can lift a horse along with its rider. Merchants sometimes hire one to push their wagons and pay in food, until the day they add up the bill. Since people think Ogres are stupid, they talk to yours slowly and very loudly, then go back to their conversation right in front of them. Your Ogre therefore hears a lot of secrets, and the rest of the group will ask for them.',
    trait: { name: 'Quarry Strength', rule: 'You get +4 to Athletics to lift, push, hold back, or break something.' },
  },
  {
    id: 'riekling',
    name: 'Riekling',
    category: 'sentient',
    description: 'Rieklings are blue-skinned hunters about the height of a child. They ride boars across Solstheim, a snowy island in the northeast.',
    lore: 'They pick up things that humans lose and invent a use for them. A fork makes a good comb, and a book burns for a long time. They always live in groups, and they get very brave once there are ten of them. Yours has lost their tribe and will soon decide that the other characters are the new one. They’ll pick one of them as chief and bring that person presents found along the way.',
    trait: { name: 'Pack Spirit', rule: 'Once per scene, when an ally helps you, you get +4 instead of +2.' },
  },
  {
    id: 'harpy',
    name: 'Harpy',
    category: 'sentient',
    description: 'Harpies have a woman’s face, wings, and talons. They nest in cliffs, among sisters.',
    lore: 'Whenever a sheep goes missing, the shepherds blame the Harpies, and sometimes they are right. Very few people have seen a Harpy nest up close, because you have to climb the cliff and the sisters defend the eggs together. Your character has settled among the people down below. They sleep badly under a roof and often end the night on the windowsill, watching the sky.',
    trait: { name: 'Wings', rule: 'You get +4 to Athletics to glide, break a fall, or fly up to a perch. Your wings can only carry you, with nothing heavy.' },
  },
  {
    id: 'lamia',
    name: 'Lamia',
    category: 'sentient',
    description: 'Lamias are human down to the waist and snake below it. They live in ruins near the water.',
    lore: 'Most of them cast spells on anyone who comes close, and fishermen go the long way around. A few would rather bargain with travelers, and they remember a face for years, especially when it owes them something. Your character has learned the language of humans and still has to understand their habits, starting with chairs. In villages, people will bar their doors when your character arrives, until a child comes over to talk.',
    trait: { name: 'Coils', rule: 'You get +4 to Melee Combat to grab someone and keep them from moving.' },
  },
  {
    id: 'dreugh',
    name: 'Dreugh',
    category: 'sentient',
    description: 'The Dreugh are creatures of the seabed, with a shell and tentacles. Long marches exhaust them.',
    lore: 'One old book says that they ruled the world before any other people, and that they were cruel masters. Your character changes the subject when it comes up. They can breathe in the open air, but they look for a river at every stop and get into the water before they’ve even put down their pack. Humans make armor out of Dreugh shells. One day your character will pass a soldier wearing one, and it may have been a friend.',
    trait: { name: 'Carapace', rule: 'Once per fight, you can get +4 to a Defense roll. You have to say so before rolling the die.' },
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
    { id: 'colovian', name: 'Colovian', description: 'Colovia is the west of Cyrodiil, with its farms, its vineyards, and cities like Kvatch, Skingrad, and Anvil. People there work the land in summer and carry weapons in winter. Colovians don’t talk much, and they remember for twenty years what you promised them.' },
    { id: 'nibenese', name: 'Nibenese', description: 'Your family lives in the east of Cyrodiil, along the Niben, a river so wide that merchants spend their whole lives on it. People there love silk, tattoos, and old cults that the priests in the capital distrust. At the table they talk about prices, then politics, and the two end up getting mixed together.' },
  ],
  breton: [
    { id: 'breton', name: 'From High Rock', description: 'You come from one of the kingdoms of High Rock. Choose Daggerfall, Wayrest, or Camlorn, or make one up. You were taught to greet a duke, to recognize a coat of arms, and never to ask where the money comes from. You also know what a knighthood costs.' },
    { id: 'reachman', name: 'Of the Reach', description: 'Your clan lives in the Reach, a mountain country between Skyrim and High Rock. People there pray to old spirits and to Hircine, a demon prince, the lord of the hunt. The Empire and the Nords take all Reachfolk for rebels, and you’ve learned to go the long way around when a patrol is coming.' },
  ],
  redguard: [
    { id: 'crown', name: 'Crown', description: 'Two great factions divide Hammerfell, and your family belongs to the Crowns. Their ancestors were the nobles of Yokuda, the lost continent of the Redguards. The Crowns keep the old gods, refuse the ways of the Empire, and still settle serious matters with a duel at sunrise.' },
    { id: 'forebear', name: 'Forebear', description: 'Two great factions divide Hammerfell, and your family belongs to the Forebears. Their ancestors were the first Redguard warriors to land in the country. The Forebears hold ports like Sentinel and trade with everyone, even the Empire. The Crowns, the other faction, call them sellouts, which doesn’t stop the two sides from marrying.' },
  ],
  dunmer: [
    { id: 'house', name: 'Of the Great Houses', description: 'Your family serves a Great House, one of the old dynasties that hold power in Morrowind. Choose Redoran, Telvanni, Indoril, Dres, or Sadras. The House gave you a trade, and you inherited its enemies at the same time. Some Houses lived for a long time off the work of Argonian slaves, and the Argonians you meet haven’t forgotten it.' },
    { id: 'ashlander', name: 'Ashlander', description: 'Ashlanders are the nomads of Morrowind. They live in tents on the ash plains around the volcano and follow their herds. They pray to three Daedric Princes, Azura, Boethiah, and Mephala. For centuries the priests in the cities tried to forbid it, and the Ashlanders went on praying.' },
  ],
  khajiit: [
    { id: 'cathay', name: 'Cathay', description: 'You are the size of a well-built human. This form is very common, and every caravan has several. When you were born, the big moon, Masser, was waxing, and the little one, Secunda, was full.' },
    { id: 'cathay-raht', name: 'Cathay-raht', description: 'Cathay-raht are bigger and stronger than Cathay, the most common form. Imperials call them “jaguar-men” and keep their distance. People who organize fights often offer you a spot. When you were born, both moons, Masser and Secunda, were waxing.' },
    { id: 'suthay', name: 'Suthay', description: 'Your body is slim and quick, and your paws barely touch the ground. People don’t hear you coming, so you cough a little before you walk in. When you were born, both moons, Masser and Secunda, were new, which means that nobody could see them.' },
    { id: 'suthay-raht', name: 'Suthay-raht', description: 'Suthay-raht are slim and quick, a little taller than their cousins the Suthay. In one leap, you can reach the edge of a roof. There are many of them in Morrowind, among the Dark Elves. When you were born, the big moon, Masser, was new, and the little one, Secunda, was waning.' },
    { id: 'ohmes', name: 'Ohmes', description: 'You look so much like a Wood Elf that people get it wrong every day. Many Ohmes have their faces tattooed so that everyone can tell right away where they come from. When you were born, the big moon, Masser, was new, and the little one, Secunda, was full.' },
    { id: 'ohmes-raht', name: 'Ohmes-raht', description: 'With your short fur, you could be mistaken for a human, except for the tail. Strangers talk to you more easily than to other Khajiit, and caravans send you to negotiate at town gates. When you were born, the big moon, Masser, was new, and the little one, Secunda, was waxing.' },
    { id: 'tojay', name: 'Tojay', description: 'You come from the south of Elsweyr, where your family lives between marsh and jungle. Scholars rarely venture there, and they talk all sorts of nonsense about your people. Make up your appearance with your GM. When you were born, the big moon, Masser, was waxing, and the little one, Secunda, was new.' },
    { id: 'tojay-raht', name: 'Tojay-raht', description: 'You come from the marshes in the south of Elsweyr, like the Tojay, and you are a head taller than they are. The books say nothing more, so make up the rest with your GM. When you were born, the big moon, Masser, was waxing, and the little one, Secunda, was waning.' },
    { id: 'dagi', name: 'Dagi', description: 'Small and light, your body is made for the branches of Tenmar Forest, in the south of Elsweyr, where you grew up. Dagi learn magic easily, and the youngest use it to knock down fruit. When you were born, the big moon, Masser, was waning, and the little one, Secunda, was new.' },
    { id: 'dagi-raht', name: 'Dagi-raht', description: 'Dagi-raht are barely taller than their cousins, the Dagi. You share Tenmar Forest with them, in the south of Elsweyr, along with its treetop villages and a real gift for magic. When you were born, both moons, Masser and Secunda, were waning.' },
    { id: 'alfiq', name: 'Alfiq', description: 'People take you for a house cat. You understand everything they say and you can cast spells, but they don’t know that, and they scratch your head without asking. Work out with your GM how you talk and how you fight. When you were born, the big moon, Masser, was waning, and the little one, Secunda, was full.' },
    { id: 'alfiq-raht', name: 'Alfiq-raht', description: 'Alfiq-raht are slightly larger cousins of the Alfiq, with the same house-cat looks. Other Khajiit see the difference at a glance, and humans never do. Work out with your GM how you talk and how you fight. When you were born, the big moon, Masser, was waning, and the little one, Secunda, was waxing.' },
    { id: 'pahmar', name: 'Pahmar', description: 'You are an immense tiger who walks upright, with very broad shoulders, and merchants hire you to walk beside their strongbox. When you were born, the big moon, Masser, was full, and the little one, Secunda, was new.' },
    { id: 'pahmar-raht', name: 'Pahmar-raht', description: 'Pahmar-raht walk upright and look like tigers, as the Pahmar do, only bigger still. When someone asks you to guard a door, you sit down in front of it, and people use another one. When you were born, the big moon, Masser, was full, and the little one, Secunda, was waning.' },
    { id: 'senche', name: 'Senche', description: 'You are a big cat that walks on four legs. You can carry someone on your back, and you choose who. When you were born, both moons, Masser and Secunda, were full.' },
    { id: 'senche-raht', name: 'Senche-raht', description: 'You walk on four legs. You are far taller and heavier than a horse, and warriors sometimes ride you into battle. Plan ahead with your GM for doorways. When you were born, the big moon, Masser, was full, and the little one, Secunda, was waxing.' },
  ],
  orsimer: [
    { id: 'stronghold', name: 'From a stronghold', description: 'Your clan lives apart from everyone, in a village with a palisade around it, under the law of Malacath, the god of the Orcs. The chief commands everybody and still listens to the smith and the wise woman. An outsider who wants to come in must first do the clan a very great service.' },
    { id: 'orsinium', name: 'From Orsinium', description: 'You come from Orsinium, the great city of the Orcs, destroyed and rebuilt several times. You are used to crowded streets, merchants, and building sites. At night, when a town is too quiet, you miss the sound of the forges.' },
  ],
  argonian: [
    { id: 'saxhleel', name: 'Saxhleel', description: 'Most Argonians who travel have this form. You grew up near a Hist, one of the great trees of Black Marsh, and it spoke to you in dreams. Since you left, your nights have been silent, and you aren’t used to it yet.' },
    { id: 'lukiul', name: 'Lukiul', description: '“Lukiul” means “assimilated.” You grew up far from Black Marsh, in a town or on a farm in the Empire, and the Hist, the trees that speak to your people, have never said a thing to you. Other Argonians can tell just from the way you walk.' },
    { id: 'naga', name: 'Naga', description: 'You stand over two meters tall, with a mouth full of fangs. Naga have a reputation as bandits, and some of them are. In the street, people get out of your way even when you’re going to buy bread.' },
    { id: 'agaceph', name: 'Agaceph', description: 'Your snout is narrow, your scales are brightly colored, and your tail is very long. Your tribe lives in the heart of Black Marsh, which outsiders hardly know at all. Snow, stairs, coins: you are discovering all of it as you travel.' },
    { id: 'paatru', name: 'Paatru', description: 'Broad and squat, your body looks a lot like a toad’s. The Paatru are calm people, fond of their pond and of silence. The first big city will give you a headache.' },
    { id: 'sarpa', name: 'Sarpa', description: 'Winged Argonians are very rare, and you are one of them. Your wings slow a fall but won’t let you fly. Everywhere you go, children ask you to try.' },
    { id: 'xal_krona', name: 'Xal-Krona', description: 'Your tribe is a legend, even to other Argonians, and you are a giant. Settle your exact height with your GM, and keep doors in mind.' },
    { id: 'hapsleet', name: 'Hapsleet', description: 'Your tribe lives in the depths of Black Marsh, and the books give nothing but its name. So you can make up its customs with your GM, starting with what people eat there and what they fear.' },
  ],
  altmer: [],
  bosmer: [
    { id: 'bosmer', name: 'From Valenwood', description: 'You grew up in the forest, in a house hollowed out of the heart of a living tree. You keep the Green Pact, your people’s old promise, so you eat meat and never cut a branch. The village storyteller taught you tales that you still know by heart.' },
    { id: 'vinedusk', name: 'Vinedusk Ranger', description: 'Vinedusk Rangers watch the edges of the forest of Valenwood and often cross the border. The Green Pact, your people’s old promise, forbids them to touch the forest’s plants. Outside, after three days on patrol with one loaf of bread for four, everyone finds their own way around the rule.' },
  ],
  nord: [
    { id: 'nord', name: 'From Skyrim', description: 'You grew up in Whiterun, Windhelm, Riften, or a village somewhere in Skyrim. Everyone there knows your parents, and people still bring up the stupid thing you did when you were ten.' },
    { id: 'skaal', name: 'Skaal', description: 'The Skaal live in a small village in the north of the island of Solstheim. They pray to a single god, the All-Maker, and take from the forest just what they need for the winter. Before an important decision, their shaman goes outside to listen to the wind.' },
  ],
  maormer: [
    { id: 'maormer', name: 'From Pyandonea', description: 'Your skin is pale or bluish, and your eyes are white. You grew up on a ship, and you sleep badly when the floor isn’t moving.' },
    { id: 'leviathan', name: 'Leviathan', description: 'You are a colossus covered in scales, a good head taller than a Nord. On a ship, captains put you up front in plain sight, and the crew on the other side often surrenders before anyone boards.' },
  ],
  sload: [
    { id: 'sload', name: 'From Thras', description: 'You come from the islands of Thras, and you are an adult Sload, which means enormous. You talk so slowly that people finish your sentences for you, and they often get them wrong.' },
    { id: 'sea_sload', name: 'Sea Sload', description: 'You come from the seabed, and dry land wears you out. Your skin has to be wetted every day, so find out where the wells and rivers are before you cross a desert.' },
  ],
  imga: [
    { id: 'imga', name: 'Of good society', description: 'With your wig and your powder, you introduce yourself everywhere as a baron. You know the manners of the High Elves better than most of them do, and you dread the day a guest asks to see your lands.' },
    { id: 'imga_wild', name: 'Of the woods', description: 'Your family lives in the trees and does very well without wigs. You laugh a lot at your cousins in the city and their High Elf manners. They still come to your place for the holidays, and they take off their shoes when they arrive.' },
  ],
  ayleid: [
    { id: 'ayleid', name: 'Of pure blood', description: 'All your ancestors were Ayleids, and your family has been in hiding for centuries. The old language is still used at home, for lullabies and arguments. Outside, you never say a word of it.' },
    { id: 'ayleid_blood', name: 'Of mixed blood', description: 'Your parents were ordinary people. One day, in a ruin, a very old door opened for you all by itself. You asked questions, someone finally answered them, and you learned that you had an Ayleid ancestor.' },
  ],
  tsaesci: [
    { id: 'serpent', name: 'Serpent', description: 'Your skin is covered in scales, and you have the pupils of a snake. Your people live much longer than humans, so you lie about your age, and you wear a hood even in summer.' },
    { id: 'assimilated', name: 'Of diluted blood', description: 'You look human. Long ago, your Tsaesci ancestors entered an emperor’s service and married local people. What you have left is a surprising suppleness and an old saber that your grandmother never would talk about.' },
  ],
  minotaur: [
    { id: 'civilized', name: 'Of the cities', description: 'You have worked for humans as a guard or a porter, and you can sign your name. You go through doors at an angle because of your horns, without even thinking about it.' },
    { id: 'wild', name: 'Of the ruins', description: 'Your family has guarded the same ruin for centuries, because an emperor asked them to. His Empire fell long ago, and nobody came to tell you that you could go.' },
  ],
  falmer_corrupted: [
    { id: 'feral', name: 'Of the tunnels', description: 'You grew up underground, in a tribe that raises chaurus, big insects with hard shells. People there talk with gestures and clicks of the tongue. You learned the language of the surface by listening to people through their walls.' },
    { id: 'awakened', name: 'Awakened', description: 'Someone else’s memories are mixed in with yours. You often dream of an all-white chapel, along with a song that nobody ever taught you. These may be the memories of your ancestors, from the days when they could still see, and you are traveling to find that chapel.' },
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
  { id: 'combat', name: 'Combat and terrain' },
  { id: 'ruse', name: 'Cunning and words' },
  { id: 'magie', name: 'Magic' },
] as const

/** À la création : 3 majeures (+4), 3 mineures (+2), les autres à 0. */
export const SKILLS = [
  { id: 'melee-combat', name: 'Melee Combat', category: 'combat', description: 'You strike with a sword, an axe, or your fists.' },
  { id: 'ranged-combat', name: 'Archery', category: 'combat', description: 'You shoot a bow or a crossbow, and you know how to throw a knife.' },
  { id: 'defense', name: 'Defense', category: 'combat', description: 'You stop blows with your weapon or your shield, even in heavy armor.' },
  { id: 'athletics', name: 'Athletics', category: 'combat', description: 'You run, climb, swim, and dodge blows.' },
  { id: 'survival', name: 'Survival', category: 'combat', description: 'You follow tracks, hunt, find your way, and know how to bandage a wound.' },
  { id: 'stealth', name: 'Stealth', category: 'ruse', description: 'You hide, you walk without a sound, and you can attack by surprise.' },
  { id: 'lockpicking', name: 'Lockpicking', category: 'ruse', description: 'You open a lock without the key, and you know how to set a trap or disarm one.' },
  { id: 'pickpocket', name: 'Pickpocket', category: 'ruse', description: 'You take something out of a pocket, or swap two objects, without anyone seeing.' },
  { id: 'speech', name: 'Speech', category: 'ruse', description: 'You know how to persuade, negotiate, lie, or scare people.' },
  { id: 'perception', name: 'Perception', category: 'ruse', description: 'You notice a trap, an ambush, or someone who is lying. It comes up in every session.' },
  { id: 'destruction', name: 'Destruction', category: 'magie', description: 'You attack with fire, frost, or lightning.' },
  { id: 'restoration', name: 'Restoration', category: 'magie', description: 'You close wounds, treat poison, and drive back the undead.' },
  { id: 'illusion', name: 'Illusion', category: 'magie', description: 'You deceive the senses. You can calm someone, frighten them, muffle a sound, or turn invisible.' },
  { id: 'conjuration', name: 'Conjuration', category: 'magie', description: 'You summon a weapon, or a creature that fights for you. You can also speak with the dead.' },
  { id: 'alteration', name: 'Alteration', category: 'magie', description: 'You harden your skin, make light, move an object from a distance, or breathe underwater.' },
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
  { id: 'warrior', name: 'Warrior', description: 'You fight in the front rank, with a weapon and armor. You learned the job in a company of soldiers, with a sergeant yelling at you, for pay that always came late.', core: ['melee-combat', 'defense', 'athletics'], side: ['survival', 'ranged-combat', 'perception'] },
  { id: 'barbarian', name: 'Barbarian', description: 'You fight very well, and you can live outdoors in any season. You learned in the wild, without a teacher, against beasts and bandits.', core: ['survival', 'melee-combat', 'athletics'], side: ['ranged-combat', 'defense', 'perception'] },
  { id: 'knight', name: 'Knight', description: 'You wear armor, you protect others, and you know how to talk to nobles. You refuse to cheat, even to win.', core: ['defense', 'melee-combat', 'speech'], side: ['athletics', 'restoration', 'perception'] },
  { id: 'crusader', name: 'Crusader', description: 'You fight for the gods, and your faith is sincere. You also know how to heal, and when a friend goes down, you put away your weapon to take care of them.', core: ['restoration', 'melee-combat', 'defense'], side: ['destruction', 'athletics', 'speech'] },
  { id: 'archer', name: 'Archer', description: 'You attack from a distance, with a bow or a crossbow. When an enemy gets too close, you change position and start again.', core: ['ranged-combat', 'athletics', 'perception'], side: ['survival', 'stealth', 'melee-combat'] },
  { id: 'scout', name: 'Scout', description: 'You walk without a sound, far ahead of the group, then come back to report how many enemies there are and the best way through.', core: ['survival', 'perception', 'stealth'], side: ['ranged-combat', 'athletics', 'melee-combat'] },
  { id: 'monk', name: 'Monk', description: 'You fight with your bare hands and move in silence. You learned both in a mountain monastery, between prayers and hauling water.', core: ['melee-combat', 'stealth', 'athletics'], side: ['defense', 'restoration', 'perception'] },
  { id: 'assassin', name: 'Assassin', description: 'You know how to get close to a target in silence, strike by surprise, and leave before the household wakes up.', core: ['stealth', 'ranged-combat', 'melee-combat'], side: ['lockpicking', 'athletics', 'perception'] },
  { id: 'thief', name: 'Thief', description: 'You know how to open locks, empty pockets, and walk without a sound. When you enter a room, you spot the valuables and the exits.', core: ['lockpicking', 'stealth', 'pickpocket'], side: ['perception', 'athletics', 'speech'] },
  { id: 'acrobat', name: 'Acrobat', description: 'You run, climb, and jump better than anyone, and you have very quick hands. You often go by way of the roofs, because guards rarely look up.', core: ['athletics', 'stealth', 'pickpocket'], side: ['ranged-combat', 'perception', 'lockpicking'] },
  { id: 'rogue', name: 'Rogue', description: 'When you have a problem, you try negotiating first and cheating second. If you get caught, you also know how to fight.', core: ['speech', 'melee-combat', 'pickpocket'], side: ['defense', 'athletics', 'stealth'] },
  { id: 'agent', name: 'Agent', description: 'You know how to lie, hide, and play a part. People pay you to uncover secrets, and your employer will deny knowing you if you’re caught.', core: ['speech', 'stealth', 'illusion'], side: ['lockpicking', 'melee-combat', 'pickpocket'] },
  { id: 'bard', name: 'Bard', description: 'You know a hundred stories and just as many songs, and you can read the mood of a room as you walk in. After three songs, people buy you drinks and tell you their secrets.', core: ['speech', 'illusion', 'perception'], side: ['restoration', 'melee-combat', 'survival'] },
  { id: 'pilgrim', name: 'Pilgrim', description: 'You have been traveling on foot for a long time. You know how to light a fire in the rain, nurse the sick, and ask for shelter at any door.', core: ['survival', 'speech', 'restoration'], side: ['perception', 'ranged-combat', 'athletics'] },
  { id: 'healer', name: 'Healer', description: 'You heal people with magic without asking for their names or their crimes, and that has already gotten you into trouble.', core: ['restoration', 'speech', 'alteration'], side: ['perception', 'survival', 'illusion'] },
  { id: 'mage', name: 'Mage', description: 'You know several schools of magic, for attacking, for healing, and for protecting yourself. You studied from books, then tried the experiments they forbid.', core: ['destruction', 'restoration', 'alteration'], side: ['conjuration', 'illusion', 'perception'] },
  { id: 'sorcerer', name: 'Sorcerer', description: 'You summon creatures from another world and give them orders. They follow those orders to the letter, so you weigh every one of your words.', core: ['conjuration', 'illusion', 'destruction'], side: ['alteration', 'perception', 'defense'] },
  { id: 'battlemage', name: 'Battlemage', description: 'You cast your spells in armor, in the middle of the battle. You hold the line like a soldier, and your flames clear the way for the others.', core: ['destruction', 'conjuration', 'defense'], side: ['melee-combat', 'alteration', 'athletics'] },
  { id: 'spellsword', name: 'Spellsword', description: 'You fight with a sword in one hand and a spell in the other. You hire out your services, and you leave an employer at the first unjust order.', core: ['melee-combat', 'destruction', 'alteration'], side: ['defense', 'restoration', 'athletics'] },
  { id: 'nightblade', name: 'Nightblade', description: 'You can slip in anywhere unseen. If a guard runs into you, your magic wipes your face from their memory.', core: ['illusion', 'stealth', 'melee-combat'], side: ['alteration', 'destruction', 'lockpicking'] },
  { id: 'witchhunter', name: 'Witchhunter', description: 'You hunt necromancers, the mages who wake the dead. You studied their magic to fight it better, and you’d rather attack them from a distance.', core: ['ranged-combat', 'conjuration', 'restoration'], side: ['perception', 'survival', 'alteration'] },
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
  imperial: '{Name} grew up in Cyrodiil, the province at the center of the Empire, in a town that lived off its barracks. Before dawn {he} brought the soldiers their bread, and {he} knew every one of them by first name. Then the Empire ran short of money to pay the men, and the barracks closed. The baker moved away, then the blacksmith, and one autumn morning {Name} left on the last wagon.',
  breton: '{Name} grew up in Wayrest, a great port in High Rock, the land of the Bretons, in a house that three branches of the family were fighting over in court. The night {his} grandmother changed her will for the fifth time, {he} gave up {his} share, borrowed twenty gold pieces from an aunt, and took the road to Cyrodiil, the province at the center of the Empire.',
  nord: '{Name} came from Whiterun, a city in Skyrim, the land of the Nords. Under a flagstone {his} mother kept an amulet of Talos, a god the Empire has forbidden people to worship. One of {his} two brothers wanted to throw it in the river, the other wanted to hang it on the door, and on a feast night the two of them came to blows. {Name} pulled them apart, took the amulet, and crossed the mountains to the south to keep the family safe.',
  redguard: '{Name} came from a village in Hammerfell, the land of the Redguards, where the elders still tell how they drove out the High Elves’ army without the Empire’s help. One year of drought the well filled up with sand, and the village needed money to dig another. {Name} decided to cross the border into the Empire. {His} mother handed over some water for the road and didn’t say a word.',
  dunmer: '{Name} came from Morrowind, the land of the Dark Elves, where a volcano had buried the home of {his} ancestors. The family was crammed in with cousins in a town gray with ash. When there was no more room, {he} took a ship west, carrying a little of {his} ancestors’ ashes in a small box. Every evening {he} told the ancestors about the day and asked for advice.',
  khajiit: '{Name} spent {his} childhood in a caravan of Khajiit merchants, among rugs and sacks of spices. At the town gates the guards emptied the wagons into the mud, then the caravan camped outside, and someone told the little ones about the two moons to get them to sleep. One winter everyone set off again for Elsweyr, the land of the Khajiit. {Name} had promised to help a friend in the Empire and was supposed to catch up with the wagons in the spring.',
  altmer: '{Name} grew up in the Summerset Isles, the islands of the High Elves, where {his} teachers promised {him} a bright future. One morning two officers of the Thalmor, the faction that rules there, set a sheet of paper next to {Name}’s breakfast bowl, with a friend’s name on it. All it needed was a signature. {He} asked for time until evening to think it over, and that night the two friends left the island. In the Empire, conversations stopped whenever people heard {his} accent.',
  bosmer: '{Name} grew up in Valenwood, the forest of the Wood Elves, in a village clinging to the branches of a tree that moved with the seasons. High Elf soldiers came there looking for young people for their army, with a list in hand. {Name} jumped out the window and walked all the way to the border without lighting a fire. After that {he} lived on odd jobs in the Empire and asked every traveler where {his} village had stopped.',
  orsimer: '{Name} grew up in an Orc clan in the mountains and could hold a hammer before {he} could talk. One winter the snow closed the pass, and the clan ate its animals one by one. When the thaw came, {he} left {his} share to the smallest children and walked down the valley to look for a forge in the Empire. Mostly people gave {him} crates to carry, and {he} carried them, watching from a distance while the smiths ruined good steel.',
  argonian: '{Name} came from Black Marsh, the land of the Argonians, where very old trees called the Hist speak in dreams to those who drink their sap. One night the village tree showed {him} a river and a city of white stone, and explained nothing. By morning the elders had already packed a bag. From port to port {he} worked {his} way upstream into the Empire, diving for things that people along the river had lost.',
  maormer: '{Name} was serving on a ship from Pyandonea, the islands of the sea elves, when a storm broke the hull on the coast of the Empire. Some fishermen offered {him} a blanket and a place by the fire. Then the sun came up, and everyone saw {Name}’s all-white eyes. Pirates from Pyandonea had once burned the harbor. {He} said {his} family came from a tiny island nobody had heard of, and the oldest of the fisherwomen pretended to believe it.',
  sload: '{Name} left the islands of Thras, the land of the Sload, to settle an inheritance in the Empire. The trip was supposed to take a month. The notary died, his sons fought over the papers, and the years went by. {Name} came to like this country where everyone is always running, and rented a nice damp cellar under a tannery. Customs officers always read {his} papers twice, because of a very old plague that people blame on the Sload.',
  imga: '{Name} grew up in Valenwood, the forest of the Wood Elves, in a village of great apes who admired the High Elves more than the gods. A High Elf lord who was passing through promised {him} a seat at his table, and the whole village chipped in for the wig. After three weeks on the road, a servant opened the door, looked at the wig, and closed it again. {Name} crossed the border into the Empire and wrote home that everything was going well.',
  falmer: '{Name} spent {his} childhood in a sanctuary lost among the ice of Skyrim, the land of the Nords, with a few elders who believed they were the last of the Snow Elves. Every evening the eldest lit a candle for the ones who would come home. When she died, {Name} walked south to look for others. In the Empire {he} found only a collector, who offered a good price for {his} skull.',
  ayleid: '{Name} was descended from the Ayleids, elves who ruled the region thousands of years ago and whom everyone believes extinct. The family traveled from ruin to ruin under false names, and at night the children learned to read from the walls, always in a whisper. One evening, tired out, in an inn built on old stones, {he} read an inscription out loud. A traveler copied down every word, and the family had to split up before morning.',
  tsaesci: '{Name} came from Akavir, a continent very far to the east, and made the crossing in the hold of a ship. {He} learned the local language by listening to the sailors through the bulkhead, mostly the swearing. In Tamriel the books disagree about the Tsaesci, and some describe snakes that drink blood. So {he} kept {his} hood up and moved to another town every time a scholar got too friendly.',
  ka_po_tun: '{Name} came from Akavir, a continent very far to the east, and crossed the ocean with explorers sent to map the coasts. Fever took the others, and all that was left of them was a journal that nobody here can read. {Name} kept it going, one page every evening, while waiting for a ship that could take it home. Because of {his} tiger’s head, people talked to {him} as if to a Khajiit, one of the cat-folk of the south, and strangers came asking {him} to pay a cousin’s debts.',
  tang_mo: '{Name} came from Akavir, a continent very far to the east, where the Tang Mo live on islands. As a child {he} used to climb the tallest tree to watch the ships go by, and one day a ship passed close enough to jump aboard. {Name} lived at the top of the mast for months, until a storm sank the ship within sight of Tamriel. Some fishermen handed over soup and dry clothes, and {Name} wanted to see whether the rest of the country was as friendly.',
  akaviri: '{Name} came from an old family in Cyrodiil that had long served the Blades, the emperors’ secret guard. Since the last war, the High Elves have been hunting those families. The saber was hidden under the floorboards, and the grown-ups coughed at the table whenever a child mentioned it. One morning soldiers came with a list of names. {Name} took the saber and made enough noise on the road that they left the house alone.',
  dremora: '{Name} came from Oblivion, the world of the Daedra, whom people here call demons. An old sorcerer spoke the incantation to make {him} guard his tower, and died of it before the last word. The way back closed. {Name} guarded the tower for a month out of habit. Then hunger came, and {he} had to learn to eat, to sleep, and to apologize. By autumn {he} more or less knew how to behave in an inn.',
  falmer_corrupted: '{Name} grew up beneath the mountains of Skyrim, the land of the Nords, in tunnels where everyone is blind. One day a draft carried in a smell {he} didn’t know. {Name} followed it all the way to the surface, and it was the smell of grass. A shepherdess was frightened at first, then spent three winters teaching {him} the words one by one. After her death, {Name} took a stick and walked south, all the way into the Empire.',
  minotaur: '{Name} carried crates for a company of mercenaries for a long time. The first few nights, the men slept on the other side of the fire. Then they saw the enemy back away from those horns. After that {Name} carried the company’s flag, and the cook set aside a whole pot of food. When contracts grew scarce, the men went home to their families, and {Name} took to the road again, in a country where people close their shutters at the sound of {his} footsteps.',
  centaur: '{Name} lived with {his} herd in a forest in the west. A poacher wounded the youngest with an arrow, and {Name} swore to bring back his bow. The chase lasted for weeks and crossed two borders, all the way to a big city in the Empire, where the poacher disappeared into the crowd. {Name} searched every street except the ones with stairs, and when the snow fell, the trail home was gone too.',
  goblin: '{Name} left {his} tribe with a sack full of traps to sell at the market in an Empire town. The first day, someone called the guard. The second day, someone called them again. On the third, an old scrap dealer stuck his finger in one of the traps, yelled a lot, then asked the price. The traps sold very fast. The scrap dealer did the talking and kept half the money.',
  ogre: '{Name} found a job in a merchant caravan that provided three meals a day in exchange for pushing the wagons. By the end of the week, the boss was going over his accounts and sighing. But the wagons no longer got stuck in the mud, and the bandits stayed up on their hill. So {he} kept the job to the end of the road, in Cyrodiil, at the center of the Empire, where the merchants said goodbye with a ham.',
  riekling: '{Name} lived with {his} tribe on Solstheim, a snowy island. One afternoon {he} took a nap in a barrel, some sailors loaded it onto their ship, and when {he} woke up there was sea on every side. On landing {he} had a spear, a spoon, and three words of the local language. {Name} picked out a group of travelers who looked sturdy, decided this was {his} new tribe, and followed them south into the Empire.',
  harpy: '{Name} lived with {his} sisters on a cliff above an abandoned road. The Empire wanted to reopen the road, and soldiers climbed up with nets. {Name} drew them off to one side while the sisters flew away on the other, and ended the night in a barn with an injured wing. The farmer kept the secret, because wolves now stayed away from his animals. By spring the wing had healed, and the cliff was empty.',
  lamia: '{Name} lived in a ruined cistern where pilgrims sometimes left bread. A little girl from the village used to come and sit on the edge and tell the water about her day, until the evening the water answered. The language lessons went on for three summers. Then the vault collapsed, and the grown-ups came to look, with pitchforks. {Name} went down the river toward the cities of the Empire, hoping to find other friends there.',
  dreugh: '{Name} lived at the bottom of the sea. One night {he} followed a strange song to the mouth of a river in the Empire, where some fishermen were waiting with a net. An armorer had promised them a good price for a Dreugh shell. The woman they worked for preferred a different deal. {Name} spent a year working for her, bringing up the anchors lost at the bottom of the harbor, and the last anchor paid for {his} freedom.',
}

/** Remplace l'origine quand la lignée raconte quelque chose de plus précis. */
const LINEAGE_STORY: Record<string, string> = {
  imperial_colovian: '{Name} grew up on a farm in Colovia, a region of vineyards in the west of the Empire, where nearly every family has a child in the army. {His} mother counted hers every night. One morning during the grape harvest, a column of soldiers went by on the road, singing, and {Name} set {his} basket down at the end of the row to hear better. The next day {his} bed was empty, and a letter promised news before winter.',
  imperial_nibenese: '{Name} grew up on the banks of the Niben, the great river in the east of the Empire, among rolls of silk. {His} father kept a small shop and owed money to some very cheerful moneylenders. One night the shop burned down with all the silk inside, and in the morning the moneylenders came to offer their condolences and ask for their money. {Name} left them the keys to what remained and jumped on the first barge out.',
  breton_reachman: '{Name} came from a clan in the Reach, a mountain region between Skyrim and High Rock, and wore the clan’s tattoos on {his} face. To the Empire, all Reachfolk are rebels. {Name} was ten years old when soldiers burned the camp, and a Breton healer took {him} in. Years later {he} set out again to find the others. At every guard post, the soldiers looked at the tattoos, then called the sergeant.',
  nord_skaal: '{Name} came from Solstheim, a snowy island that is home to a small people called the Skaal. One winter the wind went quiet for three days. The shaman said that someone had to go and see what had stopped it, and everyone looked at the fire. {Name} raised a hand. On the mainland {he} found out that forests had owners, and that you could be chased off for sleeping by the side of a path.',
  redguard_crown: '{Name} came from Hammerfell, the land of the Redguards, and from an old noble family that still settled its disputes by duel. A cousin fought a neighbor over a well, and {Name} gave the signal. The neighbor died, and his brothers swore to take a life in return. One night {Name}’s grandmother opened the stable door. From then on {he} lived in the Empire and never told anyone {his} father’s name.',
  redguard_forebear: '{Name} grew up in Sentinel, a great port in Hammerfell, the land of the Redguards, in a family that traded with everyone, even the Empire. By sixteen {he} already traveled with the goods all the way to Cyrodiil. Then two ships sank in the same year with all the family’s money. {Name} sold {his} rings to pay the sailors’ widows and took the road to Cyrodiil again, this time with nothing to sell.',
  dunmer_house: '{Name} came from Morrowind, the land of the Dark Elves, where a few old families, the Great Houses, share power among themselves. {He} served one of them for years and kept its secrets. When an old poisoning came back to light, the heads of the House looked for someone to punish. A cousin came and knocked three times on the shutter, and {he} had a single night to get across the border.',
  dunmer_ashlander: '{Name} came from Morrowind, the land of the Dark Elves, and from a clan of nomads who live in tents near the volcano. Two years in a row, ash covered the grass and the animals starved. The clan’s wise woman sent out a few of the young to look for pasture, each in a different direction. {Name} was given the west and walked for a year, all the way into the Empire. The grass was tall there, but behind every hedge someone wanted to be paid for the field.',
  bosmer_vinedusk: '{Name} came from Valenwood, the forest of the Wood Elves, and spent years watching over its edge with other rangers. Families came through at night, fleeing the Thalmor, the High Elf faction that rules the country. The rangers wrote down their names so that relatives could have news of them. In the end, a Thalmor officer demanded the register. {Name} burned it page by page, then took the same trail as those families.',
  orsimer_stronghold: '{Name} grew up in an Orc stronghold in the mountains, where the whole clan obeys a single chief. One winter that chief decided to sell the forge to some merchants to pay for a war against the neighbors. The night before the sale, {Name} hid all the hammers. The merchants went away, the forge stayed, and the chief pointed to the gate. {Name} picked up {his} tools and went down the mountain to look for work in the Empire.',
  orsimer_orsinium: '{Name} learned to forge in Orsinium, the great city of the Orcs, under a master who never paid anyone a compliment. One evening the old Orc handed {him} a sealed letter for a famous armorer in the Imperial City, the capital of the Empire. When {he} got there, the armorer had been dead for a year and the shop was selling hats. {Name} opened the letter, found {his} master’s first compliment inside, and went looking for another anvil.',
  argonian_lukiul: '{Name} grew up in a port in the Empire and had never seen Black Marsh, the land of the Argonians. On the docks, sailors from there talked to {him} slowly, as if to a child, and changed the subject whenever {he} asked about the Hist, the great trees that speak to their people. When {his} parents died, {Name} sold the furniture to go and ask in person. The money ran out long before the border.',
  imga_imga_wild: '{Name} came from Valenwood, the forest of the Wood Elves, where {his} family of great apes lived in the trees. A cousin in the city, who had given himself the title of baron, sent an invitation to a party. {Name} made the trip to be polite, with a basket of eggs. At the door the guards thought they were looking at an escaped animal and got out the nets, and the cousin shut his window. {Name} ran all night, as far as the border of the Empire.',
  ayleid_ayleid_blood: '{Name} grew up in an ordinary village and dreamed at night in a language that nobody knew. {His} grandmother, when she died, left {him} an old ring. One evening it began to glow near a ruin, and there on the walls were the words from the dreams. It was a city of the Ayleids, elves who ruled the region thousands of years ago. {Name} wanted to see the others, and left the village with a lantern.',
  tsaesci_assimilated: '{Name} grew up in Cyrodiil, the province at the center of the Empire, in a house where nobody ever talked about the ancestors. An old saber lay under the bed, and it came from Akavir, a very distant continent. At the market, a stranger complimented {him} on {his} suppleness, then asked very politely for {his} grandmother’s name. The next week {his} parents sold the house. They took one road and {Name} took another, with a new last name in every town.',
  minotaur_wild: '{Name} guarded a ruin in the mountains, like {his} parents and grandparents before {him}, because an emperor had asked the family to a very long time ago. One morning some people arrived with a paper from the Empire. The seal was good, so {Name} let the visitors fill their crates and even carried the heaviest ones. By evening the ruin was empty. It was {his} duty to guard those things, and the paper didn’t say where the crates were going, so {he} followed the wagons.',
}

const ARREST_STORY: Record<TesClassId, string> = {
  warrior: 'A company of soldiers was looking for recruits, and {he} signed up for a few years. {He} made real friends there. Then their officer ordered them to burn a hamlet where people were hiding grain. {Name} stuck {his} torch in the mud in front of the whole company and refused to move. The others looked at the ground, and the officer had {Name} arrested.',
  barbarian: 'For a few years {he} lived by hunting and slept outdoors with {his} weapon within reach. At a guard post on the border, a sergeant tried to confiscate that weapon to give it to his son. {Name} wouldn’t let go of it. The soldiers called for help, and six people ended up rolling around the courtyard, with two benches broken and the cooking pot knocked over. In his report, the sergeant wrote that the post had been attacked.',
  knight: 'An old lady who owned three mills and had a lot of enemies trusted {Name} with the protection of her house and with her husband’s armor. One evening a young nobleman called the lady a thief in front of her guests, and {Name} threw a glove on the table. The duel took place at sunrise, according to the rules. The young man got away with a wound to the shoulder, but his uncle was a judge, and the guard was already waiting at the garden gate.',
  crusader: 'One winter, sick with fever, {he} knocked at the door of a temple of Arkay, the god who watches over the dead, and found a bed there, then work, and before long faith. When several sick people from the neighborhood disappeared, {Name} followed their trail to a demon prince’s altar in a magistrate’s cellar. By the time the guard came, the magistrate had had everything cleaned up. All the soldiers found was a broken door, and they asked who had broken it.',
  archer: 'To keep from starving, {he} hunted in the woods and sold the game to inns, not knowing that the forest belonged to a count. For two winters the gamekeepers had been trying to find out who was killing those stags with a single arrow. On the evening they went out in force, the tax collector was coming down the same trail. {Name} still swears there was a stag right behind the man. The arrow went through the tax collector’s thigh, and the gamekeepers only had to follow the screams.',
  scout: 'Merchants paid well for a good guide, and for years {he} led convoys for them, well away from bandits and tolls. In {his} bag was a cord where every knot marked the time of a patrol. During a search, an officer counted the knots and recognized his own guard shifts. Nobody would believe that all this was to protect barrels of herring, and the report called it spying.',
  monk: 'A mountain monastery opened its door to {him} one snowy evening, and {he} spent several years there hauling water and learning how to throw a giant. One market day, two guards knocked over an old man’s stall. {Name} took their weapons away without being hit once and laid them on the counter. The guards were ashamed, so their report mentioned ten bandits, and soldiers climbed up to the monastery.',
  assassin: 'One winter {he} had no money left, and a stranger offered {him} a great deal of it to kill a moneylender whom everyone hated. Other clients followed. The last one wanted to be rid of his brother, but he lost his nerve the day before and confessed everything to the guard. {Name} crossed the sleeping house without making a single floorboard creak, pushed open the bedroom door, and found six soldiers sitting on the bed.',
  thief: 'Hunger taught {him} to open other people’s doors, and {he} went on doing it for fun. At a fair, a merchant promised a hundred gold pieces to the first lockpicker who could open his new strongbox. {Name} walked around it for an hour, then opened it with a pin in front of everyone. During the applause, the captain of the guard was comparing the scratches on the strongbox with the ones from twelve burgled houses.',
  acrobat: 'A troupe of acrobats that toured the fairs made room for {him} in its wagon, and {he} spent several summers walking a rope above town squares. On nights without an audience, {he} practiced on the rooftops. A friend from the troupe bet a month’s pay that nobody could cross the roof of the guard post without being seen. {Name} was winning the bet right up to the last tile, which gave way above the table where the captain was having dinner.',
  rogue: 'At first, cards paid for {his} dinners, and lies paid for {his} travels. From town to town {he} sold noble titles and brand-new relics, until the fine brown horse that two officers from the same garrison bought on the same morning. Each of them paid cash. That evening the two officers met at the stable to compare their horses, and there was only one.',
  agent: 'A very polite man offered {him} a good salary to carry letters from one city to another without asking questions. {He} learned to change names, coats, and accents, and eventually understood that those letters were ruining people. The last one was addressed to a house with no lights on, at the end of a dock. Behind the door, an Imperial captain had laid out all the earlier letters on the table.',
  bard: 'An old musician taught {him} a hundred songs and, when he died, left {him} his lute. {Name} wrote more of them, and people sang them in every inn in the region. The most requested one told how a certain lord of the Empire got rich on the day the peace with the High Elves was signed. One evening a well-dressed man listened to the very last verse, bought drinks for the whole room, then sent for the guard.',
  pilgrim: 'After an illness that was nearly fatal, {he} promised the gods to walk to their oldest shrines. {He} slept in barns and prayed for {his} hosts. At a guard post, a soldier scratched the seal on {his} safe-conduct, a travel permit, and the wax came off. A dishonest clerk had sold {him} a fake, and the garrison happened to be looking for a spy.',
  healer: 'An old healer passed her trade on to {Name}, and later her house near a crossroads. {He} treated all the wounded there without asking their names. One night some strangers laid a man on the table, cut open from shoulder to belly, and carried him away alive before dawn. He was a rebel leader. Months later the Empire captured him, and an army doctor recognized the stitches.',
  mage: 'All {his} savings went into studying magic, and after one fire too many {his} teachers finally showed {him} the door. {He} went on with {his} experiments in a barn. One morning a spell went wrong by the well, and all the water turned into fog. For three days nobody could see a thing. {Name} was brave enough to go and apologize to the bailiff, who had already sent for the soldiers.',
  sorcerer: 'From a book bought for next to nothing at a market, {he} learned to call back the dead and talk to them. Families came, in secret at first, to find a will or to ask for forgiveness. The last client wanted to know where his business partner had buried their money. The dead man answered with a howl, and his widow, who was asleep upstairs, recognized the voice and ran barefoot to the guard post.',
  battlemage: 'Some soldiers noticed that fire obeyed {him}, so the army provided armor, pay, and a place in the thick of the fighting. One summer, raiders surrounded a village, and {Name} drove them off with a single wall of flame. The villagers were crying with joy and already rolling out the barrels. Then the wind changed, and the judge’s barn burned down with his whole harvest.',
  spellsword: 'A blade and a little magic are enough to join the mercenaries, soldiers for hire, and {he} changed companies three times but always kept the same sword. One autumn, the third company was camped across from the Empire’s soldiers. One night its leaders got a better offer and quietly broke camp without telling the sentry. When morning came, {Name} was guarding an empty hill, and the Empire was coming up the slope.',
  nightblade: '{He} had a gift for blurring memories, and some rich people found a use for it. At night {he} would enter a house and take a letter or a contract, and anyone who woke up remembered nothing in the morning. The last time, a servant was sleeping against the door, and {Name} made him forget the whole evening. Another servant was still up in the kitchen and gave the guard a description, and that was enough.',
  witchhunter: 'In a village where {he} had friends, people began to find open graves. A necromancer was waking the dead. {Name} spent the winter keeping watch in the cemetery and followed a set of footprints to the cellar of the bailiff, the emperor’s representative. {He} took the evidence to court. But the bailiff was also the judge, and the soldiers closed the doors of the courtroom.',
}

/** Quatre fins possibles, pour que deux personnages de la même table n'aient pas toujours la même. */
const CLOSING_STORIES = [
  '{Name} was put in irons without a trial. A cart rolled for several days to Fort Breakstone, an Empire prison lost in the mountains. {He} {has} been down in its dungeons ever since, waiting for a judge who is promised every week.',
  'The town prison was full. {Name} was put in irons, and a convoy took the road to Fort Breakstone, an Empire prison lost in the mountains. {He} {has} sent three letters asking for a trial and {is} still waiting for an answer.',
  'The guards brought out a confession that was already written, and {he} refused to sign it. A cart rolled for several days to Fort Breakstone, an Empire prison lost in the mountains. Every week someone brings {him} the same sheet of paper and a quill.',
  'A judge in a hurry handed down one year in prison at Fort Breakstone, an Empire fortress lost in the mountains. The year was over long ago. The gate can’t be opened without a written order, and {he} {has} been asking for it every morning.',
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
