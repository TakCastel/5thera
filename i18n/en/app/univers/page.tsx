import Link from 'next/link'
import { BookHeading } from '@/components/BookHeading'
import { BookPage } from '@/components/BookPage'
import { BookSection } from '@/components/BookSection'
import { Hero } from '@/components/Hero'
import { RuleBox } from '@/components/RuleBox'

export const metadata = { title: 'The World' }

export default function Page() {
  return (
    <BookPage>
      <Hero
        art="univers"
        eyebrow="For players and the GM"
        title="The World"
        subtitle="The continent of Tamriel, its peoples, its great powers, and the ruins of those who came before them."
      />

      <BookSection title="Introduction">
        <p>
          The campaign takes place on Tamriel, the continent featured in the Elder Scrolls video games. It stretches from snow-covered mountains in the north to jungles in the south and is divided into nine large regions called provinces. The world as a whole, with its seas and its other continents, is called Nirn.
        </p>
        <p>
          This page covers what an ordinary inhabitant of Tamriel knows, and therefore what the characters know at the start of the adventure. Three other pages add to it. <Link href="/univers/geographie">Geography</Link> describes the provinces and the sky, <Link href="/univers/histoire">History</Link> recounts the events that shaped the present day, and <Link href="/univers/cultures">Peoples and Cultures</Link> introduces the ten peoples available to player characters. None of them reveals the plot of the campaign.
        </p>
      </BookSection>

      <BookSection title="Life in Tamriel">
        <p>
          Daily life resembles that of medieval Europe. People travel on foot, on horseback, or by boat, a letter takes weeks to reach its destination, and towns close their gates at nightfall.
        </p>
        <BookHeading>Peoples</BookHeading>
        <p>
          Ten major peoples share the continent. Four are human and four are elven. The other two are the Khajiit, who resemble cats, and the Argonians, lizard-folk who can breathe underwater. All of them mingle in the great ports, while some mountain villages have never seen an Argonian pass through.
        </p>
        <BookHeading>Magic</BookHeading>
        <p>
          Everyone knows that magic exists, but few people practice it, because it takes years to learn. Temple healers close wounds by laying on hands. On a battlefield, a single mage can burn down a whole rank of soldiers. Because of that power, part of the population distrusts all spellcasters, healers included.
        </p>
        <BookHeading>The Gods</BookHeading>
        <p>
          There is no doubt that the gods exist. They are honored in temples and sometimes answer prayers. The Daedric Princes, beings almost as powerful, rule a neighboring world called Oblivion. They answer more readily than the gods but always demand something in return, and in most provinces their followers worship in secret.
        </p>
      </BookSection>

      <BookSection title="The Ruins of the Dwemer">
        <p>
          Several civilizations came before the kingdoms of today. The most mysterious is that of the Dwemer, a people of elven engineers who built their cities under the mountains and filled them with automatons. Thousands of years ago, every one of the Dwemer vanished at the same instant. No bodies were ever found, and no explanation has won general acceptance.
        </p>
        <p>
          Their machines still work. The halls remain lit, and metal guardians continue to make their rounds. Dwemer metal, which no one knows how to produce anymore, sells for enough to draw looters into these ruins. Many of them never come back.
        </p>
      </BookSection>

      <BookSection title="The Great Powers">
        <BookHeading>The Empire</BookHeading>
        <p>
          The Empire is ruled by the Imperials, a human people based in Cyrodiil, the central province. It governed almost the entire continent for centuries, and its roads, forts, and currency are still in use everywhere. After the Imperial family died out, the provinces broke away one after another, and the current emperor rules only a third of the continent.
        </p>
        <BookHeading>The Aldmeri Dominion</BookHeading>
        <p>
          To the southwest lies the Aldmeri Dominion, the realm of the High Elves. It is governed by the Thalmor, a faction that accuses humans of having stolen the world from the elves and intends to take it back. About sixty years ago, the Dominion’s armies invaded the Empire and nearly destroyed it. That conflict is remembered as the Great War.
        </p>
        <BookHeading>The White-Gold Concordat</BookHeading>
        <p>
          To obtain peace, the emperor accepted the Thalmor’s terms. The treaty, known as the White-Gold Concordat, bans the worship of Talos, the emperor who united Tamriel and whom humans came to worship as a god after his death. His statues were removed from the temples. Many families buried their own and still pray to him in secret.
        </p>
        <p>
          The treaty also allows the Thalmor to send their own soldiers, the Justiciars, into the Empire to hunt for worshippers of Talos. They question the inhabitants and make arrests. Imperial guards have orders not to interfere.
        </p>
        <BookHeading>The Independent Provinces</BookHeading>
        <p>
          The Empire also ceded part of Hammerfell, the desert province in the west, to the Dominion without consulting the Redguards who live there. The Redguards left the Empire and drove out the High Elves on their own. Imperial soldiers are still very unwelcome in Hammerfell. Morrowind, the land of the Dark Elves, and Black Marsh, the land of the Argonians, also govern themselves without the Empire or the Dominion.
        </p>
      </BookSection>

      <BookSection title="Tamriel at the Start of the Campaign">
        <p>
          The peace has held for several decades, but few people expect it to last. The cities of the Empire are repairing their walls, and their residents are stockpiling flour. The roads, once patrolled by the army, have become dangerous. Merchants must pay for their own escorts, and prices have risen accordingly.
        </p>
        <p>
          Worshippers of Talos are still being arrested, even in the villages. A single accusation is enough to make someone disappear, and neighbors are learning to distrust one another.
        </p>
        <p>
          In the north, in Skyrim, the dragons returned a few decades ago after an absence of thousands of years. No one disputes their existence anymore, though most people have never seen one.
        </p>

        <RuleBox label="Advice" title="Connecting the Campaign to Skyrim">
          <p>
            The campaign begins a few decades after the events of the video game Skyrim, in which several outcomes depend on the player’s choices. If someone in your group has finished the game, you can use their playthrough as a reference.
          </p>
          <p>
            Ask them who won the civil war in Skyrim, the province of the Nords, what happened to Titus Mede II, the emperor who signed the peace, and what became of the Dragonborn, the hero who fought the dragons. Their answers become part of your campaign’s history.
          </p>
          <p>
            If no one has played it, assume that a new emperor has taken the throne. He is said to be a cautious man and rarely appears in public.
          </p>
        </RuleBox>
        <RuleBox label="Advice" title="Where the Information Comes From">
          <p>
            Some of the boxes on this site carry a label that identifies the source of their contents.
          </p>
          <ul className="mb-4 list-disc space-y-2 pl-6">
            <li><strong>Canon.</strong> The information comes from the video games.</li>
            <li><strong>Apocryphal.</strong> It comes from an unofficial text or a fan theory and is open to debate.</li>
            <li><strong>Campaign invention.</strong> It was created for this campaign, and you can change it freely.</li>
          </ul>
        </RuleBox>
      </BookSection>
    </BookPage>
  )
}
