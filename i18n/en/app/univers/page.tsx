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
          The campaign takes place on Tamriel, the continent of The Elder Scrolls video games. It stretches from the snowy mountains of the north to the jungles of the south and is divided into nine large regions, the provinces. The world as a whole, with its seas and its other continents, is called Nirn.
        </p>
        <p>
          This page brings together what an ordinary inhabitant of Tamriel knows, and therefore what the characters know when the adventure begins. Three other pages complete it. <Link href="/univers/geographie">Geography</Link> describes the provinces and the sky, <Link href="/univers/histoire">History</Link> tells how the world came to be the way it is, and <Link href="/univers/cultures">Peoples and Cultures</Link> presents the ten peoples the players can choose from. None of them reveals the plot of the campaign.
        </p>
      </BookSection>

      <BookSection title="Life in Tamriel">
        <p>
          Daily life resembles that of medieval Europe. People travel on foot, on horseback, or by boat, a letter takes weeks to find its recipient, and towns close their gates at nightfall. Latecomers sleep outside.
        </p>
        <BookHeading>Peoples</BookHeading>
        <p>
          Ten great peoples share the continent. Four are human and four are elven. The last two are the Khajiit, a cat-folk, and the Argonians, a lizard-folk who can breathe underwater. In the great ports, they all mingle without a second glance. In some mountain villages, no one has ever seen an Argonian pass through.
        </p>
        <BookHeading>Magic</BookHeading>
        <p>
          Everyone knows about magic, but few people practice it, because it takes years to learn. In the temples, healers close wounds by laying on hands. On a battlefield, a single mage can burn a whole row of soldiers. Many people never forget that second image, and they distrust all spellcasters, healers included.
        </p>
        <BookHeading>The Gods</BookHeading>
        <p>
          No one doubts that the gods exist. People honor them in temples, and the gods sometimes answer prayers. The Daedric Princes, beings almost as powerful, rule over a neighboring world called Oblivion. They answer more readily than the gods, but always demand something in return. In most provinces, their followers hide in order to pray to them.
        </p>
      </BookSection>

      <BookSection title="The Ruins of the Dwemer">
        <p>
          Several civilizations came before the present kingdoms. The most enigmatic is that of the Dwemer, a people of elven engineers who built their cities beneath the mountains and filled them with automatons. Thousands of years ago, all the Dwemer vanished in the same instant. No bodies were ever found, and scholars are still arguing about what might have happened.
        </p>
        <p>
          Their machines still work. The halls remain lit, and metal guardians continue their rounds for masters who will never return. No one knows how to make Dwemer metal anymore, so it sells for a high price and draws looters into these ruins. Many never come out.
        </p>
      </BookSection>

      <BookSection title="The Great Powers">
        <BookHeading>The Empire</BookHeading>
        <p>
          The Empire is the work of the Imperials, a human people settled in Cyrodiil, the central province. For centuries it governed almost the entire continent, and its roads, forts, and currency are still in use everywhere. Then the imperial family died out, and the provinces left one after another. The current emperor rules over only a third of Tamriel.
        </p>
        <BookHeading>The Aldmeri Dominion</BookHeading>
        <p>
          To the southwest lies the Aldmeri Dominion, the kingdom of the High Elves, whose banners bear a golden eagle. It is governed by the Thalmor, a faction that accuses humans of having stolen the world from the elves and intends to take it back. Some sixty years ago, its armies invaded the Empire and nearly destroyed it. This conflict is known as the Great War.
        </p>
        <BookHeading>The White-Gold Concordat</BookHeading>
        <p>
          To obtain peace, the emperor accepted the terms set by the Thalmor. The White-Gold Concordat forbids the worship of Talos, the emperor who had united Tamriel and whom humans worshiped as a god after his death. His statues were removed from the temples. Many families buried theirs at the bottom of the garden and still pray to him in secret.
        </p>
        <p>
          The treaty also allows the Thalmor to send their own soldiers, the Justiciars, into the Empire to hunt down the faithful of Talos. They question the inhabitants and arrest whomever they please. The Imperial guards have orders to let them.
        </p>
        <BookHeading>The Independent Provinces</BookHeading>
        <p>
          The Empire also ceded part of Hammerfell, the desert province of the west, to the Dominion, without asking the Redguards who live there. The Redguards left the Empire and drove out the High Elves on their own. Even today, an Imperial soldier gets a very cold welcome there. Morrowind, the land of the Dark Elves, and Black Marsh, the land of the Argonians, also govern themselves without the Empire or the Dominion.
        </p>
      </BookSection>

      <BookSection title="Tamriel at the Start of the Campaign">
        <p>
          The peace has lasted for several decades, but few people believe it is permanent. The cities of the Empire are repairing their walls, and prudent families are stocking up on flour. The army no longer watches the roads, which have become dangerous. Merchants therefore pay for their own escorts, and prices are climbing.
        </p>
        <p>
          The Justiciars arrest followers of Talos even in the villages. A simple denunciation is enough to make a man disappear, and neighbors have learned to distrust one another.
        </p>
        <p>
          To the north, in Skyrim, the dragons returned a few decades ago after an absence of thousands of years. No one denies their existence anymore, even if most people have never seen one.
        </p>

        <RuleBox label="Advice" title="Connecting the Campaign to Skyrim">
          <p>
            The campaign begins a few decades after the events of the game Skyrim, several of whose outcomes depend on the player’s choices. If one of the participants has finished it, their playthrough can serve as a reference.
          </p>
          <p>
            Ask that player three questions. Who won the civil war in Skyrim, the province of the Nords? What became of Titus Mede II, the emperor who had signed the peace? And what happened to the Dragonborn, the hero who fought the dragons? The answers are now part of the history of your campaign.
          </p>
          <p>
            If no one has played it, assume that a new emperor has taken the throne. He is said to be cautious and rarely appears in public.
          </p>
        </RuleBox>
        <RuleBox label="Advice" title="Where the Information Comes From">
          <p>
            Some of the boxes on this site carry a label that specifies where their content comes from.
          </p>
          <ul className="mb-4 list-disc space-y-2 pl-6">
            <li><strong>Canon.</strong> The information comes from the video games.</li>
            <li><strong>Apocryphal.</strong> It comes from an unofficial text or a fan theory, and remains disputed.</li>
            <li><strong>Campaign invention.</strong> It was created for this campaign, and you can change it freely.</li>
          </ul>
        </RuleBox>
      </BookSection>
    </BookPage>
  )
}
