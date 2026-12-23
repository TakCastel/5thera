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
    nom: 'The Imperials',
    texte: [
      'The Imperials live in Cyrodiil, the central province. Their ancestors, slaves of the elves, revolted against their masters and founded the Empire, which long governed the entire continent. They built its roads and wrote most of its laws. Their culture rests on the conviction that hostile peoples can live together under the authority of fair judges and a strong army.',
      'The Great War shook that confidence. In the west, on the farms and in the fortified cities, families still send their children to the Legion, the Imperial army, but dread seeing them go. In the east, the merchants who live along the great river are already planning for the fall of the Empire and looking for new partners. Everywhere, the faithful pray to Talos behind closed shutters.'
    ],
    table:
      'An Imperial character knows the law, the customs of the palaces, and the proper way to address the powerful. The player can decide whether the character still believes in the Empire, a question that will come up often.'
  },
  {
    nom: 'The Bretons',
    texte: [
      'The Bretons live in High Rock, in the northwest. They are descended from elven lords and their human subjects, and from this ancestry they get a gift for magic and a strong attachment to titles. Their land has countless castles and orders of chivalry. Alliances there are sealed by arranged marriages, and a ruined noble will give up comfort more readily than a coat of arms.',
      'Breton tales tell of knights, forest spirits, and witches. The witches are real. They live in the east, in the gorges of the Reach, among the Reachfolk, cousins of the Bretons who obey no king. Some of the Reachfolk, known as the Forsworn, have taken up arms to drive outsiders from their mountains and are feared on every farm along the border.'
    ],
    table:
      'A Breton character grew up surrounded by intrigue and knows how to spot a liar. The player can decide whether the character’s family holds a title, and what the family had to do to keep it.'
  },
  {
    nom: 'The Nords',
    texte: [
      'The Nords live in Skyrim, the coldest province in Tamriel. Their ancestors fled across the sea from a continent overrun by ice, and songs about that crossing are still sung in the great halls. Those who die bravely in battle hope to reach Sovngarde, the hall where heroes feast until the end of the world.',
      'They bury their dead in vast stone tombs and avoid returning to them, because some of those dead rise again. They set great store by a person’s word and distrust mages. Talos, whom they consider one of their own, is their best-loved god. The ban on his worship caused a revolt and, a few decades ago, a civil war that split even families.'
    ],
    table:
      'A Nord character’s family supported either the Empire or the rebels, who are called the Stormcloaks. Some of the character’s relatives may have fought on the opposite side, and the grudges remain.'
  },
  {
    nom: 'The Redguards',
    texte: [
      'The Redguards come from Yokuda, a continent swallowed by the ocean. They conquered Hammerfell, a land of ports and deserts in the west of Tamriel. It is said that their greatest swordmasters could summon a blade by willpower alone. The art is almost lost, but the schools still teach that the sword is an extension of the soul.',
      'Their respect for the dead forbids them to raise a hand against them, even when a necromancer has animated the bodies. One desert tribe takes on this task. Considered both indispensable and unclean, it must camp away from the cities.',
      'For centuries, the land has been divided between the Crowns, who hold to the customs of Yokuda, and the Forebears, who are more open to foreigners. The two sides nevertheless joined forces when the Empire ceded their land to the High Elves at the end of the Great War. Their victory made Hammerfell independent.'
    ],
    table:
      'A Redguard character’s weapon is often an heirloom, sometimes one precious enough to have a name. The character can become friends with an Imperial, but the abandonment of Hammerfell remains a sensitive subject between them.'
  }
]

const ELFES: readonly Peuple[] = [
  {
    nom: 'The High Elves, or Altmer',
    texte: [
      'The High Elves claim descent from gods trapped in mortal bodies. Tall and golden-skinned, they live for several centuries in the Summerset Isles, in the southwest. They spend much of that long life perfecting an art, whether it is a spell, a poem, or a garden. Every High Elf can name twenty generations of ancestors and is expected to prove worthy of them.',
      'The Thalmor, the faction that has ruled the isles for two centuries, exploit this pride. They teach that humans stole the world from the elves and that the elves must take it back. Many agree, and the others keep silent. A few resisters risk their lives to supply fugitives with false papers.'
    ],
    table:
      'A High Elf character is often taken for a spy in the Empire and for a traitor by the Thalmor. The player chooses what drove the character to leave the isles and decides whether to reveal it to the others.'
  },
  {
    nom: 'The Dark Elves, or Dunmer',
    texte: [
      'The Dark Elves owe their gray skin and red eyes to the curse of a goddess. Their land, Morrowind, in the northeast, was devastated by a volcano a little over two hundred years ago. Those who still live there obey the Great Houses, powerful families that compete according to precise rules. The foremost of them, Redoran, saved the north of the country when the Argonians invaded.',
      'The rest of the Dark Elves went into exile and settled in the poor districts of the northern cities. Their people live so long that the oldest among them remember the land as it was before the disaster.',
      'The dead remain part of family life. Their ashes are kept on an altar, and their ghosts sometimes answer those who consult them. The Dark Elves also worship three Daedric Princes, Azura, Boethiah, and Mephala, whom other peoples regard as demons.'
    ],
    table:
      'A Dark Elf character grew up in Morrowind or in exile. The player can choose an ancestor whom the character regularly consults and imagine what that ancestor thinks of the character’s companions.'
  },
  {
    nom: 'The Wood Elves, or Bosmer',
    texte: [
      'According to their stories, the Wood Elves were originally beings without form. The god of the forest gave them one, and in return they swore never to harm a plant in Valenwood, their homeland in the southwest. This oath is the Green Pact. They live in trees shaped into houses, eat meat, drink fermented milk, and work bone and leather. They are considered the best archers in Tamriel, and their bows are either made of horn or bought abroad.',
      'Small and quick, they are renowned as storytellers. There is one subject they avoid, however, and that is their last resort. When their people are threatened with destruction, a group of Wood Elves can give up their form and turn into a horde of ravenous beasts. This transformation is permanent.',
      'The Thalmor rule Valenwood today. Part of the population accepts the situation, while others live in hiding in the depths of the forest.'
    ],
    table:
      'The Green Pact applies only to the plants of Valenwood. Outside their forest, a Wood Elf character may therefore eat bread. The player decides whether the character makes use of this freedom or refuses it.'
  },
  {
    nom: 'The Orcs, or Orsimer',
    texte: [
      'The Orcs were once elves who served a warrior god. Defeated and humiliated by a Daedric Prince, he became Malacath, the god of outcasts, and his followers were transformed along with him. Their skin turned green and they grew tusks. Other peoples have treated them as monsters ever since.',
      'Their city, Orsinium, has been razed at least four times by its neighbors. It now stands in the mountains between Skyrim and Hammerfell, where it is still being rebuilt. Other Orcs live in isolated strongholds under the authority of a chief whom anyone may challenge. Their smiths are almost the only ones who have mastered orichalcum, a green metal.',
      'Many enlist in the Legion, the army of the Empire. They are respected there, though often placed in the front rank, and their smiths are in high demand.'
    ],
    table:
      'An Orc character is judged on appearance before saying a word. An unexpected talent, such as poetry or cooking, gives the character a chance to surprise people.'
  }
]

const BETES: readonly Peuple[] = [
  {
    nom: 'The Khajiit',
    texte: [
      'The Khajiit live in Elsweyr, in the south. All their newborns look alike, but the position of the two moons at birth determines the body each child will have as an adult. There are sixteen forms. Most are human-sized cat-folk. One looks like a small house cat and can speak and cast spells. Another is a great cat large enough to be ridden into battle, if it consents. A single family can include several of these forms.',
      'Their caravans travel as far as the snows of the north, where they sell spices. Khajiit merchants are often suspected of theft and must camp outside the walls of many cities. They carry moon sugar, which is sacred to them and illegal in the Empire.',
      'More than a century ago, the moons disappeared for two years, and the Thalmor claim to have brought them back. Many Khajiit are still grateful to them. Those who have doubts speak of it only within the family.'
    ],
    table:
      'A Khajiit character may refer to themselves in the third person, as many of their people do. The player chooses the form the moons gave the character and decides whether the character’s parents had hoped for a different one.'
  },
  {
    nom: 'The Argonians',
    texte: [
      'Argonians hatch from eggs in Black Marsh, in the southeast, among the roots of a Hist. This tree is capable of thought. It feeds the child with its sap, which the adult later drinks in order to hear its counsel. When an Argonian dies, the body is returned to the marsh and the soul goes back to the tree, which one day places it in another egg.',
      'Argonians resemble lizards, breathe underwater, and resist almost every poison. Their language has no verbs for the past or the future, and they live mostly in the present. Even so, they remember the centuries when the Dark Elves kept them as slaves. When a volcano devastated Morrowind a little over two hundred years ago, they invaded the south of the country.',
      'Some are born far from the marsh, in the ports of the continent, and have never been near a Hist. They sometimes dream of a tree without understanding why.'
    ],
    table:
      'An Argonian character can explore submerged places that the rest of the party cannot reach. The player decides whether the character has ever heard the voice of a Hist, and whether they miss it.'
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
          Ten major peoples live in Tamriel, and every character belongs to one of them. The descriptions that follow cover their history, their beliefs, and their reputation. Each ends with suggestions for a player who chooses that people.
        </p>
        <p>
          These portraits describe widespread customs, and a character doesn’t have to conform to them. A character’s origins mainly affect how others receive them. The rules benefits of each people are listed on the <Link href="/regles/creation-personnage">Character Creation</Link> page.
        </p>
      </BookSection>

      <BookSection title="The Aftermath of the Great War">
        <p>
          About sixty years ago, the Aldmeri Dominion, the realm of the High Elves, nearly defeated the human Empire. To obtain peace, the Empire banned the worship of Talos, a former emperor who became a god, and ceded part of its territory. Almost every people still resents this treaty.
        </p>
        <p>
          The Dominion is led by the Thalmor, a faction that wants to establish elven rule over the entire continent. The full story of the war can be found on the <Link href="/univers/histoire">History</Link> page.
        </p>
      </BookSection>

      <BookSection title="The Human Peoples">
        <Peuples liste={HUMAINS} />
      </BookSection>

      <BookSection title="The Elven Peoples">
        <p>
          Each elven people has two names, one in the common tongue, which everyone uses, and one in its own language.
        </p>
        <Peuples liste={ELFES} />
      </BookSection>

      <BookSection title="The Khajiit and the Argonians">
        <Peuples liste={BETES} />
      </BookSection>

      <BookSection title="The Dwemer, a Vanished People">
        <p>
          The Dwemer are often called Dwarves, although they were elves of ordinary height. They dug entire cities beneath the mountains, heated by steam and guarded by automatons. They refused to pray to the gods and studied divine powers in the hope of reproducing them.
        </p>
        <p>
          They all vanished at the same instant, thousands of years ago. Their automatons still maintain the corridors and attack intruders.
        </p>
        <p>
          Dwemer metal doesn’t rust, and the secret of making it has been lost. The Empire claims ownership of these ruins and everything in them. Even so, entire villages make their living by smuggling the metal.
        </p>
      </BookSection>

      <BookSection title="Powers and Institutions">
        <BookHeading>The Empire</BookHeading>
        <p>
          The emperor resides in the Imperial City, in Cyrodiil. He governs with the Elder Council, an assembly of nobles and wealthy notables whose consent is needed to levy a tax, and which holds power when the throne is vacant. The Penitus Oculatus protects the emperor and serves as his intelligence service.
        </p>
        <p>
          The Legion guards the roads and forts with very few troops. A bridge or a pass can go unwatched as soon as one soldier falls ill, and bandits are quick to take advantage.
        </p>

        <BookHeading>The Synod and the College of Whispers</BookHeading>
        <p>
          A single guild once brought together all the mages of the Empire. It was dissolved at the beginning of the Fourth Era, two centuries ago. Two rival institutions arose from it, and they compete for its books, the emperor’s favor, and children with a gift for magic.
        </p>
        <p>
          The Synod seeks out the most powerful magic items, locks them away, and keeps its discoveries secret. The College of Whispers studies practices that the old guild prohibited, such as summoning Daedra, the demons of Oblivion.
        </p>

        <BookHeading>The Aldmeri Dominion</BookHeading>
        <p>
          The Thalmor govern the Summerset Isles and Valenwood. They also hold influence over the Khajiit kings, who owe them both gratitude and money.
        </p>
        <p>
          In the Empire, they are represented by the Justiciars, soldiers in black and gold robes whose task is to arrest worshippers of Talos. They sometimes use this as a pretext to seize other people. The Thalmor also employ spies who wear no uniform, frequent the inns, and pay their informants well.
        </p>

        <BookHeading>Local Authorities</BookHeading>
        <p>
          Most people deal only with the authorities closest to them, such as the tax collector, who comes by every autumn, or the harbormaster, who decides the order in which ships are unloaded.
        </p>
        <p>
          Those who are running from these authorities can rely on discreet networks. Priests hide fugitives in their temples, and guides take them across rivers by night. A favor is usually expected in return.
        </p>
      </BookSection>

      <BookSection title="Gods and Beliefs">
        <BookHeading>The Divines</BookHeading>
        <p>
          The Empire once honored nine gods, among them Mara, goddess of love, Arkay, guardian of the dead, and Talos. Since the treaty, its priests recognize only eight. Many temples still have an empty niche that the faithful greet as they pass.
        </p>
        <p>
          Temples care for the sick, bury the dead, and welcome all travelers. A character on the run can almost always find a meal and a bed there.
        </p>

        <BookHeading>The Daedric Princes</BookHeading>
        <p>
          Each of the Daedric Princes rules a part of Oblivion and a sphere of their own, such as secrets or madness. They answer more readily than the Divines, but their gifts always come at a price.
        </p>
        <p>
          The Dark Elves and the Orcs openly worship some of them. Elsewhere, simply owning a statuette is enough for a person to be shunned by the neighbors and reported to the temple.
        </p>

        <BookHeading>A Character’s Faith</BookHeading>
        <p>
          A character can pray to the Divines, consult their ancestors as the Dark Elves do, or watch the moons as the Khajiit do. They can also believe in nothing at all. The choice belongs to the player.
        </p>

        <RuleBox label="Advice" title="Prejudice at the Table">
          <p>
            The peoples of Tamriel distrust one another, and the characters will sometimes suffer the consequences. Before the first session, ask each player what they are comfortable seeing in the game and what they would rather avoid.
          </p>
          <p>
            Hostility toward a character can be shown without slurs. An innkeeper charges them double for a room, or a guard searches them while letting their companions through.
          </p>
        </RuleBox>
      </BookSection>
    </BookPage>
  )
}
