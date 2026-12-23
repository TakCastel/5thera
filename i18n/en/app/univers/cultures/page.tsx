import Link from 'next/link'
import { BookHeading } from '@/components/BookHeading'
import { BookPage } from '@/components/BookPage'
import { BookSection } from '@/components/BookSection'
import { RuleBox } from '@/components/RuleBox'

export const metadata = { title: 'Peoples and Cultures' }

interface Peuple {
  nom: string
  texte: readonly string[]
  /** Conseil au joueur qui choisit ce peuple. */
  table: string
}

const HUMAINS: readonly Peuple[] = [
  {
    nom: 'Imperials',
    texte: [
      'Their ancestors were slaves. They revolted and took the palace of their elven masters, and out of that victory came the Empire, which for a long time ruled the whole continent. The Imperials live in Cyrodiil, the province in the middle. They built the roads and wrote most of Tamriel’s laws. They believe that peoples who hate each other can be made to live together, as long as there are good judges and a strong army.',
      'Since their last war with the High Elves, they believe it less. In the west of the country, on the farms and in the walled towns, families still send their children to the Legion, the Imperial army, but nobody throws a party anymore when they leave. In the east, along the great river, merchants in shiny fabrics are already working out whom they’ll have to trade with if the Empire falls. And in the evening, all over the country, people close their shutters to pray to Talos.'
    ],
    table:
      'If you play an Imperial, your character can read a law, find the right door in a palace, and speak to someone important without blushing. Sooner or later, someone will ask whether they still believe in the Empire. Have their answer ready.'
  },
  {
    nom: 'Bretons',
    texte: [
      'A very long time ago, elven lords ruled High Rock, in the northwest, and had children with their human subjects. The Bretons are descended from those families. The elves left them a gift for magic, and the lords left them a taste for titles. Their country has dozens of castles, orders of knights, and arranged marriages, and a ruined noble would rather sleep under a leaking roof than sell the family coat of arms.',
      'Children there are raised on tales of knights, forest spirits, and witches. The witches are real. They live to the east, in the gorges of the Reach, among the Reachfolk, cousins of the Bretons who obey no king. Some of the Reachfolk, the Forsworn, have taken up arms to drive outsiders from their mountains, and on the farms along the border people lower their voices when they mention them.'
    ],
    table:
      'If you play a Breton, decide whether your character’s family has a title, and what it had to do to keep it. They grew up surrounded by intrigue and excellent manners, and they’re quick to spot a liar.'
  },
  {
    nom: 'Nords',
    texte: [
      'The Nords live in Skyrim, in the far north, and they think of the cold as their own. Their ancestors came by ship from a continent lost to the ice, and that crossing is still sung in the great halls, with the name of every ship. A Nord who dies fighting well hopes to reach Sovngarde, a hall where heroes feast until the end of the world.',
      'They bury their dead in huge stone tombs, and they don’t go back without a good reason, because some of those dead get up again. They keep their promises and distrust mages. They love Talos more than any other god, because they consider him one of their own. When the Empire banned him, part of the country rebelled, and a few decades ago the civil war set brother against brother.'
    ],
    table:
      'If you play a Nord, your character’s family chose a side in that war, either the Empire or the rebels, the Stormcloaks. There may be an uncle on the other side, whose name is no longer spoken at the table.'
  },
  {
    nom: 'Redguards',
    texte: [
      'Their first homeland, Yokuda, sank into the ocean. The Redguards put to sea with their swords and their gods and conquered Hammerfell, a land of ports and deserts in the west of Tamriel. It’s said that their greatest masters could make a blade appear in their hand by willpower alone. Hardly anyone alive has seen it done, but the fencing schools still teach that the sword is an extension of the soul, and students spend whole nights trying to make one appear.',
      'They honor their dead so deeply that they refuse to raise a hand against them, even when a necromancer has them walking. One desert tribe is willing to do it in their place. People need this tribe, but they consider it unclean, and it has to camp far from the cities.',
      'Two camps have divided the country for centuries, the Crowns, faithful to the customs of Yokuda, and the Forebears, more open to foreigners. Yet they fought side by side when the Empire gave up their land to the High Elves, at the end of the Great War. They won, and their children grew up in a free country that owes nothing to anyone.'
    ],
    table:
      'If you play a Redguard, your character takes great care of their weapon and may have given it a name. It has often been handed down by a relative, and if it’s stolen, they’ll fight to get it back. They can become friends with an Imperial, but one day they’ll bring up how Hammerfell was abandoned.'
  }
]

const ELFES: readonly Peuple[] = [
  {
    nom: 'High Elves, or Altmer',
    texte: [
      'The High Elves say that their ancestors were gods who were tricked into mortal bodies. They are tall, with golden skin. They live for several centuries on the Summerset Isles, in the southwest, and spend a good part of that time perfecting a spell, a line of verse, or a garden. A young High Elf can recite twenty generations of ancestors and is expected not to embarrass them.',
      'The Thalmor, the faction that has ruled these islands for two centuries, have made this nostalgia into a weapon. They keep repeating that humans stole the world and that the elves must take it back. Many believe it, and others keep quiet when a soldier passes in the street. A few resisters forge papers for fugitives, at the risk of their lives.'
    ],
    table:
      'If you play a High Elf, people in the Empire will often take your character for a spy, and the Thalmor for a traitor. Your character had a good reason to leave the islands. Tell the other players what it was, or keep it secret.'
  },
  {
    nom: 'Dark Elves, or Dunmer',
    texte: [
      'According to their legends, a goddess cursed them, and their skin turned gray and their eyes red. Then, a little over two centuries ago, a volcano laid waste to their country, Morrowind, in the northeast. They survived both, and they don’t expect pity from anyone. Those who stayed answer to the Great Houses, powerful families that fight one another according to precise rules. The foremost of them, Redoran, saved the north of the country during the Argonian invasion.',
      'The rest left. You’ll find Dark Elves in the poor quarters of many northern cities. Since they live for centuries, some families still have a grandmother who knew the country before the ash and who describes to the little ones the street where she used to live.',
      'Their dead never leave them. Families keep the ashes on an altar and ask them for advice, and sometimes a ghost comes to answer. The Dark Elves also pray to three Daedric Princes, Azura, Boethiah, and Mephala, whom other peoples consider demons.'
    ],
    table:
      'If you play a Dark Elf, decide whether your character grew up in Morrowind or in exile. Then choose an ancestor they talk to in the evening, and what that ancestor thinks of their new companions.'
  },
  {
    nom: 'Wood Elves, or Bosmer',
    texte: [
      'In the first days, they say, nothing had a shape yet, and the god of the forest gave them one. In return, they swore never to harm a plant of Valenwood, their country in the southwest. This is the Green Pact. So they live in trees that have agreed to become houses, they eat meat and drink fermented milk, and they use bone and leather in place of wood. There are no better archers in Tamriel, and their bows are made of horn or come from abroad.',
      'They are small, quick, and excellent storytellers. But there’s one story that even they cut short. When their people are on the brink of destruction, Wood Elves can give up their shape and turn, all together, into a horde of ravenous beasts. There is no changing back.',
      'The Thalmor rule their country today. Many put up with it, and others live in hiding, in the places where soldiers get lost.'
    ],
    table:
      'If you play a Wood Elf, your character is allowed to eat bread outside their forest. Some refuse to all their lives, others secretly love it. Make your choice, because the question will come up at the very first meal.'
  },
  {
    nom: 'Orcs, or Orsimer',
    texte: [
      'The Orcs used to be elves, in the service of a warrior god whom all elves admired. A Daedric Prince defeated and humiliated him, and he turned into Malacath, the god of outcasts. His followers changed with him. Their skin went green and they grew tusks, and they’ve been treated as monsters ever since.',
      'Their great city, Orsinium, has been razed by its neighbors at least four times. Today it stands in the mountains between Skyrim and Hammerfell, and the masons are still at work on it. Other Orcs live in isolated strongholds, behind a palisade, under a chief who can be challenged. Their smiths work a green metal, orichalcum, which armorers of other peoples almost always ruin.',
      'Many enlist in the Legion, the Empire’s army. They’re respected there, even if they’re often put in the front rank, and officers fight over their smiths.'
    ],
    table:
      'If you play an Orc, people will look at your character’s tusks before they listen. So pick an unexpected talent, such as poetry or cooking, and let the others find out about it.'
  }
]

const BETES: readonly Peuple[] = [
  {
    nom: 'Khajiit',
    texte: [
      'One night a child is born in Elsweyr, in the south, and the whole family goes outside to look at the sky. The shape of the two moons at that moment decides what body the child will have as an adult, because all Khajiit babies look alike. Most Khajiit grow up to be cat-men and cat-women, about our size. But there are sixteen forms. One looks exactly like a small house cat, except that it talks and casts spells. Another is a beast so big that people ride it into war, with its permission. So one sister may sleep on another’s shoulder.',
      'Their caravans travel all the way up to the northern snows. People buy spices from them and suspect them of stealing, and plenty of towns make them sleep outside the walls. They carry moon sugar, which is sacred to them and illegal in the Empire.',
      'The Thalmor claim to have brought back the moons, which disappeared for two years more than a century ago. Many Khajiit are still grateful to them, and the skeptics only talk about it within the family.'
    ],
    table:
      'If you play a Khajiit, you can say your character’s name in place of “I,” the way many Khajiit do. Their parents watched the moons on the night they were born, and may have been hoping for a different form.'
  },
  {
    nom: 'Argonians',
    texte: [
      'An Argonian hatches among the roots of a tree in Black Marsh, in the southeast. The tree is a Hist. It is alive, it thinks, and it offers the child a little of its sap. Later in life, the Argonian will drink more of it to hear the tree. In the end, the body will be given back to the marsh, and the soul will return to the tree, which will one day give it to another egg.',
      'Argonians look like lizards, they breathe underwater, and poisons barely affect them. Their language has no verbs for the past or the future, and they live mostly in the moment. Still, they haven’t forgotten the Dark Elves, who for centuries came and carried them off as slaves. When a volcano devastated their masters’ country, a little over two centuries ago, they crossed the border and took the south of it.',
      'Some are born far from there, in a port at the other end of the continent, and have never seen a Hist. Sometimes they dream of a tree and don’t know why.'
    ],
    table:
      'If you play an Argonian, remind the table that your character can breathe underwater whenever a river turns up, because everyone is going to forget. If they have ever heard the voice of a Hist, they’ve missed it since they left the marsh.'
  }
]

function Peuples({ liste }: { liste: readonly Peuple[] }) {
  return (
    <>
      {liste.map((p) => (
        <div key={p.nom}>
          <BookHeading>{p.nom}</BookHeading>
          {p.texte.map((t) => (
            <p key={t}>{t}</p>
          ))}
          <p>{p.table}</p>
        </div>
      ))}
    </>
  )
}

export default function Page() {
  return (
    <BookPage>
      <h1 className="page-title">Peoples and Cultures</h1>

      <BookSection>
        <p>
          One market morning, in a port of the Empire, a cat-man is unrolling his rugs, a lizard-woman is coming up from the bottom of the harbor with a basket of shellfish, and a very old elf is scolding them both for setting up where the old fountain used to be. He swam in it as a child, two hundred years ago.
        </p>
        <p>
          Ten major peoples live in Tamriel, and your character belongs to one of them. Each has its own way of praying, taking revenge, and burying its dead. Here you’ll find their reputations, their beliefs, and some advice on playing one of them.
        </p>
        <p>
          Nobody says you have to fit the mold. You can play a shy High Elf or a Nord who hates the cold, and it’ll be even funnier if you know what their people are known for.
        </p>
        <p>
          Each people also has its own advantage in the rules, described on the <Link href="/regles/creation-personnage">Character Creation</Link> page.
        </p>
      </BookSection>

      <BookSection title="The war everyone remembers">
        <p>
          About sixty years ago, the realm of the High Elves, the Aldmeri Dominion, nearly defeated the human Empire in the Great War. To get peace, the Empire banned the worship of Talos, its former emperor who had become a god, and almost every people still holds a grudge over that treaty.
        </p>
        <p>
          You’ll find the full story on the <Link href="/univers/histoire">History</Link> page. The name to remember is the Thalmor, the faction in power among the High Elves, who believe elves should rule everywhere.
        </p>
      </BookSection>

      <BookSection title="The four human peoples">
        <Peuples liste={HUMAINS} />
      </BookSection>

      <BookSection title="The four elven peoples">
        <p>
          Each elven people has two names. The first is the one everybody uses, and the second is what they call themselves in their own language.
        </p>
        <Peuples liste={ELFES} />
      </BookSection>

      <BookSection title="The Khajiit and the Argonians">
        <Peuples liste={BETES} />
      </BookSection>

      <BookSection title="The lost people of the Dwemer">
        <p>
          An eleventh people once lived in Tamriel. They’re nicknamed the Dwarves, but the Dwemer were elves, as tall as any others. Under the mountains they dug entire cities, heated by steam and guarded by machines. They didn’t pray to the gods. They studied their powers in order to imitate them.
        </p>
        <p>
          They all vanished at the same instant, thousands of years ago, leaving their tools on the workbench. The machines go on repairing the corridors, greasing their gears, and attacking anyone who comes in.
        </p>
        <p>
          Dwemer metal doesn’t rust, and no one knows how to make it anymore. The Empire claims ownership of all these ruins and everything in them. So the metal is sold on the black market, and whole villages make their living from it.
        </p>
      </BookSection>

      <BookSection title="Who’s in charge in Tamriel">
        <BookHeading>The Empire</BookHeading>
        <p>
          The emperor lives in the Imperial City, in Cyrodiil. He governs with the Elder Council, an assembly of nobles and very rich people. He needs it to raise a tax, and it takes his place when the throne is empty. A personal guard, the Penitus Oculatus, protects the emperor and spies for him.
        </p>
        <p>
          Out in the country, the face of the Empire is a tired bridge guard. The Legion watches the roads and the forts with far fewer soldiers than it used to have. When a guard falls ill, the bridge is left unwatched, and the bandits hear about it within the day.
        </p>
        <BookHeading>The two schools of mages</BookHeading>
        <p>
          There used to be a single guild for all the Empire’s mages. It tore itself apart at the beginning of the Fourth Era, two centuries ago, and its heirs are still fighting over the books and the emperor’s favor.
        </p>
        <p>
          The Synod sends out expeditions to find the most powerful magical objects, then locks them away and keeps its discoveries secret. The College of Whispers studies practices the old guild had banned, such as summoning Daedra, the demons of Oblivion. When a child sets fire to a curtain without touching it, an envoy from each school is knocking at the parents’ door within the week.
        </p>
        <BookHeading>The Aldmeri Dominion</BookHeading>
        <p>
          The Thalmor rule the islands of the High Elves and Valenwood, the land of the Wood Elves. They also have a hold on the Khajiit kings, through gratitude and through debt.
        </p>
        <p>
          The peace treaty allows them to send their Justiciars into the Empire, soldiers in black and gold robes whose job is to arrest worshippers of Talos. Sometimes they take other people away on the same pretext. Other agents wear no uniform at all. They listen in the inns and pay well for gossip, and your character may already have shared a drink with one.
        </p>
        <BookHeading>Where to find help</BookHeading>
        <p>
          For most people, power goes no higher than the tax collector, who comes around every autumn, and the harbormaster, who decides which ship gets unloaded first.
        </p>
        <p>
          Other names are passed along quietly. A priestess keeps a bed behind the flour sacks for fugitives. A ferryman takes people across the river with no lantern and no questions. If your character is in trouble, these are the people they’ll run to, and they’ll probably be asked for a favor in return.
        </p>
      </BookSection>

      <BookSection title="Gods and beliefs">
        <BookHeading>The Divines</BookHeading>
        <p>
          In the Empire, people used to pray to nine gods. Mara watches over love, Arkay over the dead, and the ninth was Talos. Since the treaty, the priests name only eight, and in many temples there’s an empty niche that worshippers nod to as they pass.
        </p>
        <p>
          The temples take in everyone. The sick are cared for there and the dead are buried, and if your character is on the run, they can knock at the door. There will almost always be a bed and some soup.
        </p>
        <BookHeading>The Daedric Princes</BookHeading>
        <p>
          The world of Oblivion is ruled by beings as powerful as gods, each the master of their own realm. One collects secrets, another offers to let you party until you lose your mind. They answer more readily than the Divines, but every one of their gifts has its price.
        </p>
        <p>
          The Dark Elves and the Orcs pray to some of them openly. Anywhere else, if a statuette of a Prince is found in someone’s house, the neighbors stop speaking to them and tell the temple.
        </p>
        <BookHeading>What your character believes</BookHeading>
        <p>
          They can pray to the Divines, consult their ancestors like a Dark Elf, or read the moons like a Khajiit. They can also believe in nothing. In that case, imagine how they calm their nerves the night before a battle.
        </p>
      </BookSection>

      <BookSection title="Prejudice in play">
        <RuleBox label="Advice" title="Talk about it before you start">
          <p>
            The peoples of Tamriel distrust one another, and your characters will suffer for it from time to time. Before the first session, ask everyone what they’re willing to hear at the table and what they’d rather avoid.
          </p>
          <p>
            You don’t need insults to show that a character isn’t welcome. An innkeeper charges them double for a room, or a guard searches them and waves everyone else through. The players will understand right away.
          </p>
        </RuleBox>
      </BookSection>
    </BookPage>
  )
}
