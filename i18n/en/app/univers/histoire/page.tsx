import { BookHeading } from '@/components/BookHeading'
import { BookPage } from '@/components/BookPage'
import { BookSection } from '@/components/BookSection'
import { RuleBox } from '@/components/RuleBox'

export const metadata = { title: 'History' }

interface Evenement {
  date: string
  titre: string
  texte: readonly string[]
}

const DEBUTS: readonly Evenement[] = [
  {
    date: 'Merethic Era',
    titre: 'The elves arrive first',
    texte: [
      'The Aldmer, ancestors of all the elves, land in Tamriel after losing their homeland. Their descendants no longer remember where it was. They scatter through the forests, islands, and mountains, and within a few centuries they’ve become separate peoples.'
    ]
  },
  {
    date: 'Toward the end of the Merethic Era',
    titre: 'Ysgramor returns with five hundred warriors',
    texte: [
      'Humans arrive from Atmora, a northern continent that is slowly freezing over. They found a city, Saarthal, next to the Snow Elves. One night, these elves burn it with everyone inside. Ysgramor, the humans’ leader, escapes by ship with his two sons.',
      'He goes home, tells of the massacre, and comes back with five hundred warriors. Their revenge wins them the whole country. The Nords, the human people of the north, are descended from them and still sing the names of their ships.'
    ]
  },
  {
    date: 'At the very end of the Merethic Era',
    titre: 'Three heroes cast a dragon out of time',
    texte: [
      'In their new country, the Nords serve dragons. They build them temples, and masked priests collect gold and lives in their name. The most terrible of the dragons is called Alduin, and a prophecy says he will devour the world.',
      'In the end the Nords rise up. Three of them face Alduin at the top of the tallest mountain in Tamriel. Since no weapon can kill him, they open a magic scroll and drive him into the future, hoping he’ll be lost there. He will come out again thousands of years later.'
    ]
  },
  {
    date: 'Years 242 and 243 of the First Era',
    titre: 'A slave overthrows her masters',
    texte: [
      'In Cyrodiil, at the center of the continent, humans are the property of the Ayleids, refined and cruel elves who live in palaces of white stone. A slave named Alessia escapes and asks the gods for help. The books say they send her a warrior in armor and a winged bull who speaks like a man.',
      'With them at her side, she raises her people in revolt and takes the White-Gold Tower, in the heart of the elves’ capital. She founds the first human empire, and today’s Imperials are descended from its people. The children of Cyrodiil still play at storming the tower, with sticks and pot lids.'
    ]
  },
  {
    date: 'Around the year 700 of the First Era',
    titre: 'The Dwemer vanish',
    texte: [
      'In the northeast, under the mountains of Morrowind, live the Dwemer. These elves pray to no god and build machines that no one has equaled since. War breaks out between them and their neighbors on the surface, the Chimer, and the two armies meet at the foot of a volcano, Red Mountain.',
      'In the middle of the battle, all the Dwemer vanish at the same instant, both the soldiers and the families who had stayed behind at the other end of the continent. Some scholars think they had just laid hands on a power reserved for the gods. The lights in their cities stayed on, and their machines are still at work there.',
      'The Chimer had broken an oath in that war. The goddess Azura punishes them by turning their skin to ash and their eyes to embers. They have been called the Dark Elves ever since.'
    ]
  },
  {
    date: 'Year 2703 of the First Era',
    titre: 'Invaders kneel before Reman',
    texte: [
      'Alessia’s empire is long gone when a huge fleet arrives from Akavir, a continent to the east that almost no one has ever returned from. A warlord, Reman Cyrodiil, rallies the human kingdoms and stops it. The story goes that when the enemy soldiers heard his voice, they laid down their weapons and dropped to their knees, certain they had found their master at last.',
      'Reman takes them into his service and founds a new empire. His family rules for two centuries, and it sets its sights higher than any other. These are the emperors who will send people into the sky, as you’ll read at the end of this page. Then the last of them is assassinated, and the First Era comes to an end.'
    ]
  }
]

const EMPIRE: readonly Evenement[] = [
  {
    date: 'Around the year 582 of the Second Era',
    titre: 'Chains fall from the sky',
    texte: [
      'There is no emperor anymore, and three alliances are fighting for the throne. The High Elves lead the first, which is already called the Aldmeri Dominion. The Bretons, Orcs, and Redguards form the second. In the third, Nords, Dark Elves, and Argonians who hated one another the day before find themselves fighting side by side.',
      'While they wear themselves out, a Daedric Prince, Molag Bal, tries to steal the entire world. Enormous black anchors drop from the clouds on their chains, dig into the ground, and drag Tamriel toward his realm. Heroes from all three sides finally join forces to stop him. This is the story of the online game The Elder Scrolls Online.'
    ]
  },
  {
    date: 'Year 896 of the Second Era',
    titre: 'Tiber Septim unites all of Tamriel',
    texte: [
      'A general named Talos becomes emperor under the name Tiber Septim. He takes the provinces one after another, by war or by treaty, and soon only the High Elves are still holding out.',
      'Then he sends in the Numidium, a metal giant designed by the Dwemer. The High Elves, whom no one had ever defeated, surrender. They live so long that their elders heard the story from the survivors themselves, and they still tell it to their children.',
      'For the first time, the whole continent obeys one man, and the Third Era begins. When he dies, people start praying to him under his old name, Talos, and he becomes the Empire’s ninth god.'
    ]
  },
  {
    date: 'Year 417 of the Third Era',
    titre: 'Forty-four kingdoms become four',
    texte: [
      'Around the Iliac Bay, in the west, forty-four small kingdoms are fighting over the same coasts. Then, for three days, time breaks. Several versions of the same days happen at once, and in each one a different king wins the war. When time mends, only four large kingdoms are left, and each of them remembers winning.',
      'The witnesses contradict one another, and yet none of them is lying. The Empire’s spies reported seven battles over those same days, fought by armies that had arrived much too fast. Priests see it as a miracle. Scholars call it the Warp in the West, and they’re still looking for the cause.'
    ]
  },
  {
    date: 'Year 427 of the Third Era',
    titre: 'A prisoner lands in Morrowind',
    texte: [
      'Among the Dark Elves, an old prophecy foretells the return of Nerevar, a hero dead for thousands of years. One day, the Empire frees a prisoner no one has heard of and drops them off in a small Morrowind port without telling them why. This is the person the prophecy was waiting for.',
      'People call them the Nerevarine. They go down beneath the country’s volcano, Red Mountain, and destroy a false god who was taking hold of sleepers through their dreams. This is the story of the game Morrowind.'
    ]
  },
  {
    date: 'Year 433 of the Third Era',
    titre: 'The gates of Oblivion open',
    texte: [
      'The emperor and his heirs are assassinated. A very old protection dies with them, and gates of fire open outside the cities. They lead to Oblivion, the world of the Daedra, and these demons come through by the thousands.',
      'The emperor had a secret son, Martin, who knew nothing about his birth and lived as a simple priest. When Mehrunes Dagon, the prince of these demons, enters the capital in person, Martin turns into a dragon of light, drives him out, and dies. His form, turned to stone, still stands in the temple of the Imperial City. He had no children. Tiber Septim’s line ends with him, and so does the Third Era. This is the story of the game Oblivion.'
    ]
  }
]

const QUATRIEME: readonly Evenement[] = [
  {
    date: 'Year 5 of the Fourth Era',
    titre: 'A rock falls on Vivec City',
    texte: [
      'For centuries, a rock the size of a hill had floated above Vivec City, the most beautiful city of the Dark Elves. A living god had stopped it as it fell, and the people below had grown used to its shadow. But that god has disappeared. Mages built a machine to hold the rock in place, and one day the machine breaks.',
      'The rock falls and wipes out the city. Red Mountain erupts in turn and buries the country in ash. This disaster is known as the Red Year. Soon afterward the Argonians, the lizard-folk whom the Dark Elves had enslaved for centuries, cross the border and invade the south. Refugees leave by the thousands for Skyrim, the land of the Nords, and for Solstheim, an island in the north.'
    ]
  },
  {
    date: 'Years 22 to 29 of the Fourth Era',
    titre: 'The Thalmor take power',
    texte: [
      'In the Summerset Isles, home of the High Elves, everyone has been mourning someone since the demon invasion. The Thalmor, a faction that had long stayed in the shadows, claim that they were the ones who closed the gates, and people believe them. Within a few years they drive out the kings and rule in their place.',
      'Seven years later, they help their friends overthrow the rulers of Valenwood, the land of the Wood Elves. The two provinces unite and take back a name that had made the Empire tremble before, the Aldmeri Dominion.'
    ]
  },
  {
    date: 'Around the year 48 of the Fourth Era',
    titre: 'A city crosses the sky',
    texte: [
      'A flying island appears off the coast of Black Marsh, with a city clinging to it. Its name is Umbriel. Everyone beneath it dies as it passes over, and their corpses get up and follow it.',
      'It makes its way like this to the Imperial City, trailing an army of the dead. A handful of people manage to get aboard and make it disappear from this world. The Empire is saved, but it has lost still more soldiers, and several provinces have seen that it can no longer protect them.'
    ]
  },
  {
    date: 'Years 98 to 100 of the Fourth Era',
    titre: 'The two moons disappear',
    texte: [
      'One evening, Nirn’s two moons, Masser and Secunda, don’t rise. People watch for them the next night, then all month long. They’re gone for two years. To the Khajiit, the cat-folk, the moons are sacred and decide what form a child will take at birth, and expectant parents are terrified.',
      'Then one evening the moons rise again, and the Thalmor announce that they brought them back. Many Khajiit are grateful to them to this day, and their kingdoms soon draw closer to the Dominion. No one knows what made the moons disappear.'
    ]
  },
  {
    date: 'Years 171 to 175 of the Fourth Era',
    titre: 'The Great War',
    texte: [
      'A Thalmor ambassador comes before Emperor Titus Mede II with a covered cart. He demands gold, land, and a ban on the worship of Talos. The emperor refuses. The ambassador then tips over the cart, and the heads of the Imperial spies who had been sent among the elves roll across the floor.',
      'The Dominion’s armies march into Hammerfell, the land of the Redguards, and then into Cyrodiil. After three years, they take the Imperial City and sack it. The emperor spends the winter making them believe he’s about to surrender. In spring, he gathers his last troops and takes the city back. The High Elves are beaten that day, but the Legion, the Empire’s army, is exhausted and won’t be able to do it again.',
      'So Titus Mede II signs a peace, on almost all the terms he had refused at the start. It’s called the White-Gold Concordat. Talos becomes a forbidden god, and Thalmor soldiers, the Justiciars, can arrest his worshippers anywhere in the Empire. Southern Hammerfell is handed over to the Dominion.'
    ]
  },
  {
    date: 'Years 175 to 180 of the Fourth Era',
    titre: 'The Redguards fight on alone',
    texte: [
      'When the Redguards learn that their land has been given away, they refuse to accept it. The Empire withdraws its support so as not to break the peace. But one Imperial general leaves behind hundreds of soldiers whom he declares too badly wounded to march, and many of them are back on their feet as soon as the rest of the army is gone.',
      'With their help, and with two Redguard factions that had hated each other until then, the country holds out for five years. In the end the High Elves leave. Hammerfell has been independent ever since, and people there still celebrate the day they left.'
    ]
  },
  {
    date: 'Year 201 of the Fourth Era',
    titre: 'The dragons return',
    texte: [
      'In Skyrim, some of the Nords won’t accept being forbidden to worship Talos. These rebels, the Stormcloaks, take up arms to leave the Empire, and civil war spreads across the whole country.',
      'That’s when a shadow passes over the villages. Alduin, the dragon three humans had cast out of time thousands of years earlier, has just come out again, and he’s waking his kin in their graves. A hero who can speak their language, the Dragonborn, sets out to face him. This is the story of the game Skyrim.'
    ]
  },
  {
    date: 'Today',
    titre: 'Our campaign begins',
    texte: [
      'A few decades have passed. The Empire and the Dominion are still at peace. Each one counts the other’s soldiers and rebuilds its own army.',
      'Astrologers say the Fourth Era is coming to an end. The first three all ended in an emperor’s death or a war, so people listen to them uneasily, and every city already has its own prophet.'
    ]
  }
]

function Chronologie({ liste }: { liste: readonly Evenement[] }) {
  return (
    <>
      {liste.map((e) => (
        <div key={e.titre}>
          <BookHeading>{e.titre}</BookHeading>
          <p>
            <strong>{e.date}</strong>
          </p>
          {e.texte.map((t) => (
            <p key={t}>{t}</p>
          ))}
        </div>
      ))}
    </>
  )
}

export default function Page() {
  return (
    <BookPage>
      <h1 className="page-title">History</h1>

      <BookSection>
        <p>
          In Tamriel, an entire people vanished in the middle of a battle. Rebels cast a dragon out of time because they couldn’t kill it. The two moons left the sky for two years, then came back. Your character grew up with these stories the way we grew up with ours, and surely has a favorite.
        </p>
        <p>
          You don’t have to learn anything by heart. If you only read three of the stories, choose Alessia’s revolt, the Great War, and the return of the dragons. The people you’ll meet still talk about them every day.
        </p>
        <p>
          The people of Tamriel don’t count years from a single date. When something turns the whole continent upside down, a new era is declared and the count starts over at year one. There have been four eras so far, and before them a very long period with no reliable calendar, the Merethic Era. So when a book says “4E 201,” it means year 201 of the Fourth Era.
        </p>
      </BookSection>

      <BookSection title="The age of the first peoples">
        <p>
          In the beginning the continent belongs to the elves, and many of the humans there are slaves. Then these humans revolt, seize their masters’ cities, and found kingdoms of their own. The High Elves have never accepted it, and it was still behind the last war, sixty years ago.
        </p>
        <Chronologie liste={DEBUTS} />
      </BookSection>

      <BookSection title="The age of emperors">
        <p>
          After the death of the last Reman emperor, two advisors from Akavir rule one after the other, for more than four centuries, and both end up assassinated. Warlords then fight over the throne for more than four hundred years. Finally one man conquers the whole continent, and his family holds it for more than four centuries.
        </p>
        <p>
          Old Imperials miss those days, though they never saw them, and they’ll tell you all about the safe roads and the cheaper bread.
        </p>
        <Chronologie liste={EMPIRE} />
      </BookSection>

      <BookSection title="The Fourth Era">
        <p>
          This is the era your character lives in, and it has lasted more than two hundred years. It opens with an empty throne and cities in ruins. The Empire recovers under a new family of emperors, the Medes, and loses its provinces one after another while the High Elves, in the southwest, make their preparations.
        </p>
        <Chronologie liste={QUATRIEME} />
      </BookSection>

      <BookSection title="What your character has lived through">
        <p>
          It all depends on their people. High Elves and Dark Elves live for several centuries. If you play one, your character may have fought in the Great War, and may since have come face to face, at the market, with a man they wounded in their youth. A very old Dark Elf may even have seen the volcano explode behind them.
        </p>
        <p>
          Humans live as long as we do. A forty-year-old Imperial never knew that war, but their grandparents were in it. Maybe there’s a chair at the family table that no one sits in, or a sword hung too high for the children to reach.
        </p>
        <p>
          Before the first session, think about these three questions. You don’t have to write anything down.
        </p>
        <ul className="mb-4 list-disc space-y-2 pl-6">
          <li>What did your character’s family lose in the Great War, and whom do they blame?</li>
          <li>What would your character do if they saw a stranger wearing an amulet of Talos, the forbidden god?</li>
          <li>If the war started again tomorrow, which side would they be on?</li>
        </ul>
      </BookSection>

      <BookSection title="The travelers of the sky">
        <p>
          There’s one more story, and the schoolbooks no longer tell it. Several times, people have left Nirn aboard flying ships to explore the sky. The scholars who still take an interest in this are thought of as dreamers.
        </p>
        <p>
          When you create your character, you’ll choose a subject they know very well, their field of Lore. If they take “sky and stars” or “elven history,” they know the stories below and can tell them to the others some evening around the fire.
        </p>
        <BookHeading>The Sunbirds</BookHeading>
        <p>
          The first were Aldmer, the ancestors of the elves, in the Merethic Era. They wanted to reach Aetherius, the world of light beyond the stars where magic comes from. They built flying ships to leave the world, and both the ships and their crews were called the Sunbirds.
        </p>
        <p>
          Legend says that some of them came back. In one city of the Summerset Isles, you can see a huge moving model of the heavens, with spheres carved from a material brought back from up there. Researchers have also dug up a feather that changes color, and no one knows what it was for. But every launch used up a terrifying amount of magic, and in the end the order was disbanded.
        </p>
        <BookHeading>The Mananauts</BookHeading>
        <p>
          Thousands of years later, the emperors of Reman’s family took up the dream again. Their explorers were called the Mananauts. Before they could see the light of Aetherius, they had to cross the Void, the great dark space around the world, where an unprepared human mind goes mad.
        </p>
        <p>
          So they got used to it little by little, by staying in places halfway there, where two opposite things are true at the same time. A door is both open and shut. A friend talks to you when you’ve just left them in another room. It’s said that some Mananauts came home so changed that their children no longer recognized them.
        </p>
        <p>
          Reman’s family died out and the Mananauts carried on, more and more quietly, with less and less money. At the end of the Third Era, the voyages stopped. Their notebooks lie forgotten in libraries, and hardly anyone can read them now.
        </p>
        <BookHeading>The ships of the Dwemer</BookHeading>
        <p>
          The Dwemer, the vanished people of elven engineers, had flying ships too. A mage patched one together from old parts and took off for the north. He crashed on Solstheim, a snowy island in the northeast, where the wreck can still be seen. No one knows how high the real ones could climb.
        </p>
        <RuleBox label="Apocryphal" title="Two stories to take with a grain of salt">
          <p>
            On the island of Stros M’Kai, off the coast of Hammerfell, sailors talk about a captain named Cyrus. They say he bought a gas lighter than air from the Sload, a people of sorcerers from the western seas, filled skins with it, tied them to his ship, and rose that way all the way to Masser, the larger of the two moons. What happens next changes with every round of drinks.
          </p>
          <p>
            There are also forbidden books about “Landfall,” a future catastrophe that would leave Nirn uninhabitable. The temples burn them, and the last copies sell for a fortune.
          </p>
        </RuleBox>
      </BookSection>
    </BookPage>
  )
}
