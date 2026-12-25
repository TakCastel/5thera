import { BookHeading } from '@/components/BookHeading'
import { BookPage } from '@/components/BookPage'
import { BookSection } from '@/components/BookSection'
import { RuleBox } from '@/components/RuleBox'

export const metadata = { title: 'History' }

const REPERES: readonly { date: string; fait: string }[] = [
  { date: 'Merethic Era', fait: 'The ancestors of the elves settle in Tamriel. The first humans arrive from Atmora.' },
  { date: '1E 242 and 243', fait: 'Alessia frees the human slaves and founds the first empire.' },
  { date: 'Around 1E 700', fait: 'The Dwemer vanish.' },
  { date: '1E 2703', fait: 'Reman Cyrodiil halts the invasion from Akavir and founds a new empire.' },
  { date: 'Around 2E 582', fait: 'Three alliances fight over the Imperial throne.' },
  { date: '2E 896', fait: 'Tiber Septim completes the conquest of Tamriel.' },
  { date: '3E 417', fait: 'The Warp in the West strikes the Iliac Bay.' },
  { date: '3E 427', fait: 'The Nerevarine saves Morrowind.' },
  { date: '3E 433', fait: 'The gates of Oblivion open. The Septim bloodline dies out.' },
  { date: '4E 5', fait: 'Red Mountain devastates Morrowind in what becomes known as the Red Year.' },
  { date: '4E 22 to 29', fait: 'The Thalmor seize power and restore the Aldmeri Dominion.' },
  { date: 'Around 4E 48', fait: 'The flying city of Umbriel crosses the Empire.' },
  { date: '4E 98 to 100', fait: 'Both moons disappear from the sky.' },
  { date: '4E 171 to 175', fait: 'The Dominion and the Empire fight the Great War.' },
  { date: '4E 180', fait: 'Hammerfell, abandoned by the Empire, drives back the Dominion alone.' },
  { date: '4E 201', fait: 'Civil war breaks out in Skyrim, and the dragons return.' },
  { date: 'Today', fait: 'The campaign begins, a few decades later.' }
]

export default function Page() {
  return (
    <BookPage>
      <h1 className="page-title">History</h1>

      <BookSection>
        <p>
          The history of Tamriel is divided into eras. When an event transforms the entire continent, a new era is proclaimed, and the count of years starts over at one. There have been four eras so far. Before them stretches the Merethic Era, a very long period whose chronology remains uncertain. Books abbreviate these dates, so that “4E 201” means year 201 of the Fourth Era.
        </p>
        <p>
          Three events still weigh on daily life, and every character knows of them: Alessia’s revolt, the Great War, and the return of the dragons. The players can discover the others over the course of the campaign.
        </p>
        <div className="table-wrap">
          <table className="stat-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Event</th>
              </tr>
            </thead>
            <tbody>
              {REPERES.map((r) => (
                <tr key={r.date}>
                  <td>{r.date}</td>
                  <td>{r.fait}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </BookSection>

      <BookSection title="The First Peoples">
        <p>
          At first, the elves rule the continent unchallenged, and many humans live there as slaves. One day, these slaves revolt. They seize their masters’ cities and found kingdoms of their own there. The High Elves, for their part, have never accepted that humans should rule Tamriel.
        </p>

        <BookHeading>The Arrival of the Aldmer</BookHeading>
        <p>
          During the Merethic Era, a people without a homeland comes ashore in Tamriel. They are the Aldmer, the ancestors of all elves, and no one today remembers where their country lay. They spread out across the islands, the forests, and the mountains. Within a few centuries, their descendants have become separate peoples.
        </p>

        <BookHeading>Ysgramor and the Five Hundred</BookHeading>
        <p>
          Toward the end of this era, ice slowly creeps over Atmora, a northern continent, and humans take to the sea to escape it. They found the city of Saarthal near the Snow Elves. One night, the Snow Elves burn the city and massacre its inhabitants. Ysgramor, the humans’ leader, escapes with his two sons.
        </p>
        <p>
          He makes his way back to Atmora, returns at the head of five hundred warriors, and conquers the entire land. The Nords are descended from this army, and their songs preserve the name of every one of its ships.
        </p>

        <BookHeading>The Dragon War</BookHeading>
        <p>
          The Nords then fall under the rule of dragons. They build temples to these new masters, and masked priests collect gold and lives in the dragons’ name. The most powerful of the dragons is called Alduin. A prophecy foretells that he will devour the world.
        </p>
        <p>
          At the very end of the Merethic Era, the people rise up. Three heroes confront Alduin at the summit of the highest mountain in Tamriel, but they are unable to kill him. They unroll a magical scroll instead and cast the dragon out of time. Alduin will not reappear until thousands of years later.
        </p>

        <BookHeading>Alessia’s Revolt</BookHeading>
        <p>
          At the beginning of the First Era, the humans of Cyrodiil, the central province of Tamriel, are slaves of the Ayleids. These refined and cruel elves live in palaces of white stone. In 242, a slave named Alessia escapes and begs the gods for help. According to tradition, they send her a warrior in armor and a winged bull that can speak.
        </p>
        <p>
          Alessia leads her people in revolt. The following year, she captures the White-Gold Tower, in the heart of the Ayleid capital, and founds the first human empire. The Imperials are its heirs.
        </p>

        <BookHeading>The Disappearance of the Dwemer</BookHeading>
        <p>
          The Dwemer are an elven people of builders. They live under the mountains, mainly in Morrowind, in the northeast of the continent. They pray to no god and build machines that no one has ever equaled. Around the year 700 of the First Era, they go to war with their neighbors on the surface, the Chimer. The two armies meet at the foot of a volcano, Red Mountain.
        </p>
        <p>
          In the middle of the battle, all the Dwemer vanish at the same instant, including those on the other side of the continent. Some scholars believe that they had tried to wield a power reserved for the gods. Their deserted cities have stayed lit, and their machines are still at work there.
        </p>
        <p>
          The Chimer survive the war, but they have broken an oath in the course of it. To punish them, the goddess Azura gives them ash-colored skin and red eyes. They have been called Dark Elves ever since.
        </p>

        <BookHeading>Reman’s Empire</BookHeading>
        <p>
          In 2703, a fleet from Akavir, a continent to the east, invades Tamriel. Alessia’s empire collapsed long ago, and the human kingdoms are divided. The warlord Reman Cyrodiil unites them and halts the invaders. The chronicles claim that the enemy soldiers knelt when they heard his voice, convinced that they had found the master they were looking for.
        </p>
        <p>
          Reman takes them into his service and founds a new empire. His dynasty rules for two centuries and sends the first human explorers into the sky. The assassination of its last emperor brings the First Era to a close.
        </p>
      </BookSection>

      <BookSection title="The Age of Emperors">
        <p>
          After the death of the last Reman emperor, two Akaviri advisers govern the Empire one after the other for more than four centuries. Both are eventually assassinated. Warlords then fight over the throne for more than four hundred years, until a conqueror unites the continent. His family governs in turn for more than four centuries, a period the Imperials consider the height of their history.
        </p>

        <BookHeading>The War of the Three Alliances</BookHeading>
        <p>
          Around the year 582 of the Second Era, the throne stands vacant, and three alliances go to war to claim it. The High Elves lead the first, which already bears the name Aldmeri Dominion. The second unites the Bretons, the Orcs, and the Redguards. The third brings together the Nords, the Dark Elves, and the Argonians, despite their old hatreds.
        </p>
        <p>
          Molag Bal, a Daedric Prince, one of the lords of the demons, takes advantage of the conflict to try to seize the world. Immense black anchors descend from the sky on chains and drag Tamriel toward his realm. Faced with this threat, heroes from all three alliances join forces and drive him back. These are the events of the video game The Elder Scrolls Online.
        </p>

        <BookHeading>Tiber Septim</BookHeading>
        <p>
          At the end of the Second Era, a general named Talos becomes emperor under the name Tiber Septim. By war or by treaty, he brings the provinces under his rule one after another. Soon, only the High Elves still resist him.
        </p>
        <p>
          In 896, he sends a metal giant designed by the Dwemer against them. The High Elves, who had never been defeated, surrender. They live so long that the memory of this humiliation remains fresh, and their elders heard the story from the survivors themselves.
        </p>
        <p>
          For the first time, all of Tamriel obeys a single ruler, and the Third Era begins. After his death, Tiber Septim is worshipped under his former name, and Talos becomes the ninth god of the Empire.
        </p>

        <BookHeading>The Warp in the West</BookHeading>
        <p>
          In the year 417 of the Third Era, forty-four small kingdoms are fighting over the shores of the Iliac Bay, in northwestern Tamriel. Suddenly, for three days, the flow of time breaks. Several versions of the same days unfold at once, and in each of them a different ruler wins. When time resumes its course, only four large kingdoms remain, and each of them remembers having won.
        </p>
        <p>
          The accounts contradict one another, yet none of them is false. The Empire’s spies reported seven battles on the same dates, fought by armies that couldn’t have had time to move from one to the next. Priests see it as a miracle. Scholars are still searching for the cause.
        </p>

        <BookHeading>The Nerevarine</BookHeading>
        <p>
          A Dark Elf prophecy foretold the return of Nerevar, a hero dead for thousands of years. In 427, the Empire frees an unknown prisoner and leaves them in a small port in Morrowind without telling them why. This prisoner fulfills the prophecy and is given the name Nerevarine. Beneath Red Mountain hides a false god who takes control of sleepers through their dreams. The Nerevarine descends into his lair and destroys him. These are the events of the video game Morrowind.
        </p>

        <BookHeading>The Oblivion Crisis</BookHeading>
        <p>
          In 433, the emperor and his heirs are assassinated. A very old protection disappears with them, and gates of fire open outside the cities. They lead to Oblivion, the world of the Daedra, and these demons stream out by the thousands.
        </p>
        <p>
          But the emperor had a secret son, Martin, a priest who knew nothing of his birth. When the Daedric Prince Mehrunes Dagon enters the capital, Martin turns into a dragon of light, drives him out, and dies. His petrified form still stands in the temple of the Imperial City. With him, the Septim bloodline and the Third Era come to an end. These are the events of the video game Oblivion.
        </p>
      </BookSection>

      <BookSection title="The Fourth Era">
        <p>
          The current era has lasted for more than two centuries. It opens with an empty throne and cities in ruins. A new family of emperors, the Medes, rebuilds the Empire but fails to hold on to all of its provinces. In the southwest, the High Elves prepare their revenge.
        </p>

        <BookHeading>The Red Year</BookHeading>
        <p>
          For centuries, a rock the size of a hill had floated above Vivec, the most beautiful city of the Dark Elves. A living god had stopped it as it fell. When this god disappears, mages build a machine to hold the rock in place. In the year 5, the machine breaks.
        </p>
        <p>
          The rock destroys the city, and Red Mountain erupts. Soon afterward, the Argonians invade the south of the country, whose people had long kept them as slaves. Thousands of Dark Elves take the road into exile and make their way to Skyrim, the province of the Nords, or to the island of Solstheim.
        </p>

        <BookHeading>The Rise of the Thalmor</BookHeading>
        <p>
          In their homeland, the Summerset Isles, the High Elves are still mourning the victims of the Daedric invasion. A faction that had long remained in the shadows, the Thalmor, claim to have closed the gates of Oblivion and win the favor of the people. In 22, the Thalmor overthrow the kings and rule in their place.
        </p>
        <p>
          Seven years later, they help their supporters seize power in Valenwood, the land of the Wood Elves. The two provinces unite and take back the name Aldmeri Dominion.
        </p>

        <BookHeading>Umbriel</BookHeading>
        <p>
          Around the year 48, a flying island with a city on top appears off the coast of Black Marsh, the land of the Argonians. Its name is Umbriel. Every living thing dies in its path, and the dead rise to follow it. The island makes its way up to the Imperial City, where a handful of adventurers manage to banish it from this world. The Empire is saved, but its losses are heavy, and several provinces have seen that it can no longer protect them.
        </p>

        <BookHeading>The Disappearance of the Moons</BookHeading>
        <p>
          In 98, Masser and Secunda, the two moons of the world of Nirn, stop appearing in the sky. They are gone for two years. Their absence spreads terror in Elsweyr, the land of the Khajiit, where the position of the moons determines the form each child will take.
        </p>
        <p>
          When the moons return, the Thalmor claim to have brought them back. Many Khajiit remain deeply grateful, and their kingdoms soon draw closer to the Dominion. The cause of the disappearance has never been established.
        </p>

        <BookHeading>The Great War</BookHeading>
        <p>
          In 171, a Thalmor ambassador comes before Emperor Titus Mede II. He demands gold, land, and a ban on the worship of Talos. The emperor refuses. The ambassador then has the heads of the Imperial spies sent into the Dominion dumped on the floor.
        </p>
        <p>
          The elven armies invade Hammerfell, the province of the Redguards, then Cyrodiil. After three years, they capture and sack the Imperial City. Over the winter, the emperor pretends to negotiate his surrender and gathers his last troops. In the spring, he retakes the city. But the victory has exhausted the Legion, the Empire’s army, which is no longer able to continue the war.
        </p>
        <p>
          Titus Mede II resigns himself to signing the White-Gold Concordat, a treaty that includes almost all the terms he had refused. The worship of Talos is banned, and the Thalmor’s Justiciars are given the right to arrest his followers throughout the Empire. The south of Hammerfell is ceded to the Dominion.
        </p>

        <BookHeading>The Independence of Hammerfell</BookHeading>
        <p>
          The Redguards refuse to give up their land, and the Empire stops supporting them in order to preserve the peace. One Imperial general nevertheless finds a way to help them. Before he leaves, he declares hundreds of his soldiers too badly wounded to travel and has them stay behind. Many of them return to the fight once he is gone.
        </p>
        <p>
          The province’s two rival factions join forces and hold out for five years. In 180, the Dominion withdraws. Hammerfell has been independent ever since and celebrates the departure of the High Elves every year.
        </p>

        <BookHeading>The Return of the Dragons</BookHeading>
        <p>
          In Skyrim, some of the Nords refuse to accept the ban on Talos. These rebels, the Stormcloaks, take up arms against the Empire. In 201, while civil war ravages the province, Alduin reappears and awakens the other dragons. A hero who can speak their language, the Dragonborn, sets out to face him. These are the events of the video game Skyrim.
        </p>

        <BookHeading>Today</BookHeading>
        <p>
          A few decades have passed. The Empire and the Dominion are still officially at peace, and both are rebuilding their armies.
        </p>
        <p>
          Astrologers are predicting that the Fourth Era will soon end. The prediction worries people, because the previous eras ended with the death of an emperor or with a war, and prophets are multiplying in the cities.
        </p>
      </BookSection>

      <BookSection title="The Characters’ Past">
        <p>
          What a character remembers depends on their people. High Elves and Dark Elves live for several centuries and may have fought in the Great War. A very old Dark Elf may even have witnessed the eruption of Red Mountain. Humans, on the other hand, have a life expectancy similar to our own. A forty-year-old Imperial never knew the war, but their grandparents lived through it.
        </p>
        <p>
          Before the first session, each player can think about the following questions.
        </p>
        <ul className="mb-4 list-disc space-y-2 pl-6">
          <li>What did the character’s family lose in the Great War, and whom do they blame for it?</li>
          <li>How would the character react to seeing a stranger wear an amulet of Talos, the forbidden god?</li>
          <li>Which side would the character choose if war broke out again?</li>
        </ul>
      </BookSection>

      <BookSection title="Voyages into the Sky">
        <p>
          On several occasions, flying ships have left Nirn to explore the sky. These voyages ended long ago, and the scholars who still study them are regarded as dreamers. A character whose field of Lore is “sky and stars” or “elven history” knows the accounts that follow.
        </p>

        <BookHeading>The Sunbirds</BookHeading>
        <p>
          The first travelers in the sky are Aldmer of the Merethic Era. They seek to reach Aetherius, a world of light beyond the stars from which magic comes. Their ships and their order share the same name, the Sunbirds.
        </p>
        <p>
          Legends claim that some of them returned. A city in the Summerset Isles preserves an immense moving model of the heavens, whose spheres are said to be made of a material brought back from Aetherius. Excavations have also uncovered a feather that changes color, whose purpose remains unknown. But each departure consumed a vast amount of magic, and the order was eventually disbanded.
        </p>

        <BookHeading>The Mananauts</BookHeading>
        <p>
          Thousands of years later, the emperors of the Reman dynasty resume these explorations. Their travelers, the Mananauts, must cross the Void, the black expanse that surrounds the world. A human mind that is poorly prepared goes mad there.
        </p>
        <p>
          To accustom themselves to it, the Mananauts spend time in in-between places where two contradictory realities exist side by side. There, a door can be both open and closed, and the same person can be in two rooms. According to the accounts, some came back so changed that those closest to them no longer recognized them.
        </p>
        <p>
          The Mananauts outlive the Reman dynasty, with fewer and fewer resources, and their voyages cease at the end of the Third Era. Their notebooks survive in a few libraries, where almost no one can decipher them anymore.
        </p>

        <BookHeading>The Ships of the Dwemer</BookHeading>
        <p>
          The Dwemer also had flying ships. Long after they vanished, a mage repaired one using ancient parts and flew north. He crashed on the island of Solstheim, where the wreck can still be seen. No one knows how high these ships could fly.
        </p>

        <RuleBox label="Apocryphal" title="Doubtful Tales">
          <p>
            <strong>Captain Cyrus.</strong> The sailors of Stros M’Kai, an island off the coast of Hammerfell, tell the story of this captain. He is said to have bought a gas lighter than air from the Sload, a people of sorcerers from the western seas, and to have filled skins with it and tied them to his boat. In this way he supposedly rose all the way to Masser, the larger of the two moons. Accounts differ as to what happened next.
          </p>
          <p>
            <strong>Landfall.</strong> Forbidden books use this name for a future catastrophe that would make Nirn uninhabitable. The temples destroy these books, and the last copies sell for very high prices.
          </p>
        </RuleBox>
      </BookSection>
    </BookPage>
  )
}
