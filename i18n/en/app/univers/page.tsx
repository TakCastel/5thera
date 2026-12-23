import Link from 'next/link'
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
        subtitle="Cities built in the trees, machines thousands of years old under the mountains, and two moons above it all."
      />

      <BookSection>
        <p>
          Tamriel is a continent. Cross it from north to south and you start in a land of snow, at the foot of a monastery of silent monks, and come out weeks later in a jungle that belongs to a people of cat-folk. Along the way you’ll have slept in elven cities taken by the elves’ own former slaves, and walked over underground cities that no one has explored yet.
        </p>
        <p>
          This is where our campaign takes place, in the world of the Elder Scrolls video games, the best known of which is Skyrim. You don’t need to have played them. This page tells you what anyone living in Tamriel would know, which means it tells you what your character knows. It gives away nothing about the adventure, so you can read all of it.
        </p>
      </BookSection>

      <BookSection title="Life in Tamriel">
        <p>
          Life in Tamriel is a lot like our own Middle Ages. People travel on foot, on horseback, or by boat, towns shut their gates at night, and a letter takes weeks to arrive. The continent is divided into nine large regions called provinces, and the whole world, with its seas and its other continents, is called Nirn.
        </p>
        <p>
          Ten major peoples live there. Four are human, four are elven, and the last two are the Khajiit, who are cat-folk, and the Argonians, lizard-folk who can breathe underwater. In a big port they all work the same docks. In a mountain village, people may never have seen an Argonian, and on the day one passes through, the children follow along to the last house.
        </p>
        <p>
          Magic exists, and everyone has seen it at work. In a temple, a healer closes a wound by laying her hands on it. In a war, a single mage can burn down a whole rank of soldiers, so people are wary of all mages, healers included. Magic takes years to learn, and most people have never tried.
        </p>
        <p>
          The gods exist too. People pray to them in temples, and sometimes they answer. Other beings, the Daedric Princes, are almost as powerful and live in a neighboring world called Oblivion. They’re much quicker to answer, but they always want something in return, and their worshippers keep out of sight.
        </p>
      </BookSection>

      <BookSection title="The cities under the mountain">
        <p>
          Before the kingdoms of today, other peoples lived here, and they left ruins everywhere. The strangest belong to the Dwemer, elven engineers who lived under the mountains surrounded by machines. One day, thousands of years ago, they all vanished at the same instant. No bodies were ever found, and no explanation.
        </p>
        <p>
          Their machines still run. Shepherds who put an ear to the rock sometimes hear gears turning far below. A few looters go down there, either very brave or very deep in debt. The ones who make it back describe empty halls where the lights still burn and metal guardians walk their rounds. Then they sell their loot, and some of them go down again.
        </p>
      </BookSection>

      <BookSection title="The Empire and the High Elves">
        <p>
          For centuries, a single emperor ruled almost the whole continent. The Empire belongs to the Imperials, a human people who govern it from Cyrodiil, the province in the middle. It built the roads and the forts, and its coins are still used everywhere. Then the imperial family died out, the provinces left one after another, and today’s emperor rules only a third of the continent.
        </p>
        <p>
          Meanwhile, on islands to the southwest, another realm was growing. This is the Aldmeri Dominion, the realm of the High Elves. It’s ruled by a faction called the Thalmor, who teach that humans stole the world from the elves, and who fully intend to take it back.
        </p>
        <p>
          About sixty years ago, the Dominion attacked the Empire and came close to destroying it. That was the Great War. To get peace, the emperor accepted the Thalmor’s terms.
        </p>
      </BookSection>

      <BookSection title="The price of peace">
        <p>
          The treaty bans the worship of Talos, the emperor who united all of Tamriel and whom humans, after his death, came to worship as a god. To the Thalmor, a man who becomes a god is an insult. His statues were taken out of the temples, and many families buried their own at the bottom of the garden, taking careful note of the spot.
        </p>
        <p>
          To enforce the ban, the Thalmor are allowed to send their own soldiers, the Justiciars, into the Empire. They come to a village, ask their questions without raising their voices, and sometimes leave with someone. Imperial guards have orders to let them through.
        </p>
        <p>
          The Empire also gave up part of Hammerfell, the desert province to the west, without asking the people who lived there. The Redguards, whose country it is, refused. They left the Empire and drove out the High Elves on their own. To this day, an Imperial soldier gets a very cold welcome there.
        </p>
      </BookSection>

      <BookSection title="An evening at the inn">
        <p>
          To finish, picture your character walking into an inn somewhere in the Empire, one autumn evening, shortly before the campaign begins. They sit down by the fire and listen.
        </p>
        <p>
          A cloth merchant is laying into the innkeeper, who thinks his prices are too high. “I paid four guards to get here, I’ll have you know! There used to be soldiers on that road, and they were free.” The innkeeper replies that there used to be customers, too.
        </p>
        <p>
          At the next table, a woman is talking to her sister in a low voice. “They took the miller. He had an amulet of Talos in a drawer, and only three of us knew.” Her sister counts on her fingers, then asks who the third one is.
        </p>
        <p>
          Near the hearth, an old Nord, a man from the northern mountains, is telling everyone that a dragon once landed on the roof of his barn. Nobody doubts it, because dragons came back to Skyrim a few decades ago, after thousands of years away. But then he adds that the dragon asked him for directions, and the whole room bursts out laughing. Offended, he starts again from the beginning.
        </p>
        <p>
          Outside, masons have left their scaffolding up against the town wall. They’ve been repairing it since spring. When someone asks the captain of the guard if he’s expecting a war, he says it’s because of the frost. The innkeeper, hearing this, orders ten more sacks of flour.
        </p>
      </BookSection>

      <BookSection title="Which page to read next">
        <p>
          If you only have five minutes, look up your character’s people in <Link href="/univers/cultures">Peoples and Cultures</Link>. You’ll learn how they live, what they believe, and what others say about them. That’s enough to play.
        </p>
        <p>
          To choose where your character was born, go traveling with the <Link href="/univers/geographie">Geography</Link> page, which crosses all nine provinces and ends up in the sky.
        </p>
        <p>
          And if you want to know how a slave founded an empire, or why the moons disappeared for two years, it’s all on the <Link href="/univers/histoire">History</Link> page.
        </p>
      </BookSection>

      <RuleBox label="Advice" title="If one of you has played Skyrim">
        <p>
          Our campaign begins a few decades after that game, and in the game it’s the player who decides how several of the big stories end. If someone at your table has finished it, ask them what happened in their playthrough.
        </p>
        <p>
          Who won the civil war in Skyrim, the Nords’ home province? What happened to Titus Mede II, the emperor who signed the peace? What became of the Dragonborn, the hero who fought the dragons? Write down their answers. They’ll be true in your campaign.
        </p>
        <p>
          If nobody has played it, just say that a new emperor has taken the throne. People find him cautious, and he’s rarely seen in public.
        </p>
      </RuleBox>

      <RuleBox label="Advice" title="What the labels mean">
        <p>
          On this site, some boxes carry a label that tells you where the information comes from.
        </p>
        <p>
          <strong>Canon</strong> means it comes from the video games.
        </p>
        <p>
          <strong>Apocryphal</strong> means it comes from an unofficial text or a fan theory, and not everyone agrees on it.
        </p>
        <p>
          <strong>Campaign invention</strong> means we made it up. If you don’t like it, change it.
        </p>
      </RuleBox>
    </BookPage>
  )
}
