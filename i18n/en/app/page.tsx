import Link from 'next/link'
import { BookPage } from '@/components/BookPage'
import { BookSection } from '@/components/BookSection'
import { Hero } from '@/components/Hero'

export default function Page() {
  return (
    <BookPage>
      <Hero
        tall
        art="home"
        eyebrow="Tabletop roleplaying in the world of The Elder Scrolls"
        title="Beyond Nirn"
        subtitle="A roleplaying campaign set in the world of Skyrim, from a mountain prison to the moon."
      />

      <div className="mb-10 flex flex-wrap gap-3">
        <Link href="/creation-kit" className="ui-button ui-button--primary">
          Create a character
        </Link>
        <Link href="/regles" className="ui-button">
          Read the rules
        </Link>
        <Link href="/campagne" className="ui-button">
          I’m the game master
        </Link>
      </div>

      <BookSection>
        <p>
          Two moons rise every evening over Tamriel, the continent where this story takes place. The larger one is red. Its name is Masser, and the Empire of men used to send flying ships there. Those voyages took so much magic that they had to be abandoned, and these days the Empire can’t even keep its roads safe.
        </p>
        <p>
          Sixty years ago, the High Elves came close to crushing it. To get peace, the Empire gave up land and forbade its own people to worship Talos, their best-loved god. They have prayed to him at night ever since, down in their cellars. Meanwhile the Thalmor, the faction that rules the High Elves, are secretly buying up the machines of the Dwemer, a people who vanished thousands of years ago, and nobody knows what they are building with them.
        </p>
        <p>
          And then there’s you, locked up in Fort Breakstone, a prison lost in the mountains. Tonight the Thalmor attack the fort and slaughter guards and prisoners alike. If you make it out, they will hunt you across the entire continent. Along the way you will learn that the only way to stop them is on Masser, and you will have to follow the old ships’ route.
        </p>
        <p>
          Nirn is the name of this world, which is where the campaign gets its title. You play around a table, with dice, in a group of three to six people. That includes the game master, who narrates the story.
        </p>
      </BookSection>

      <BookSection title="Who you will be in this story">
        <p>
          When the first session begins, your character is already asleep in a prison cell, and you decide why. Maybe they stole a horse, prayed to Talos in front of the wrong neighbor, or were arrested in someone else’s place. The guards have taken their belongings, and their cellmates are your friends’ characters.
        </p>
        <p>
          You also choose your character’s people, and that has a lot to do with how others will treat them. The Redguards, for example, are humans from Hammerfell, a desert country. They carried on the war without the Empire and drove the High Elves off their land. A Redguard character will easily find a roof there. A High Elf may well be a fugitive, driven out by the Thalmor along with their whole family, but no one can tell that by looking, and many doors will close when they arrive.
        </p>
        <p>
          If you’re short on ideas, the <Link href="/creation-kit">Create a character</Link> page takes you through it step by step and offers you a ready-made story. Allow about fifteen minutes.
        </p>
      </BookSection>

      <BookSection title="What a game looks like">
        <p>
          Each player looks after a single character and decides what that character does. The game master, or GM, describes the places and plays everyone else. Here is a short piece of a session, made up as an example, in which Louise plays Hilde, a Nord, and Bastien plays Dro’zhan, one of the catlike Khajiit.
        </p>
        <p>
          <b>GM.</b> “It’s snowing and the inn is packed. The door opens, and two Thalmor Justiciars walk in, dressed in black robes. They’re looking for Talos worshippers. They go from table to table, asking very politely to see everyone’s amulets. Your table is next. What do you do?”
        </p>
        <p>
          <b>Louise.</b> “Hilde has an amulet of Talos. I unhook it and drop it in my soup.”
        </p>
        <p>
          <b>GM.</b> “With this many people around, someone might see you. Roll the twenty-sided die and add your Stealth. You need a 12.”
        </p>
        <p>
          <b>Louise.</b> “I rolled a 7, and I’ve got 2 in Stealth. That makes 9.”
        </p>
        <p>
          <b>GM.</b> “You’re three short. That’s very close, so you still pull it off, but with a minor complication. The Justiciars didn’t notice a thing. The man sitting next to you, though, got soup in his beard, and he saw the amulet sink to the bottom of your bowl.”
        </p>
        <p>
          <b>Bastien.</b> “Dro’zhan picks up Hilde’s bowl and holds out his own to the man. ‘Take Dro’zhan’s soup, friend. You saw nothing.’”
        </p>
        <p>
          <b>GM.</b> “He accepts your soup without taking his eyes off you. So now the amulet is sitting in front of you, and one of the Justiciars has just stopped behind your chair.”
        </p>
        <p>
          What happens next depends on how Louise and Bastien answer, and the GM doesn’t know any more about it than they do.
        </p>
      </BookSection>

      <BookSection title="What people say about the two moons">
        <p>
          Beside Masser, the people of Tamriel see Secunda, a smaller moon, very pale.
        </p>
        <p>
          The Khajiit, the cat people, worship both moons. Among them, the shape of the moons on the day of a birth decides what body the child will have. Most are the size of a human, but some stay as small as cats, and others are strong enough to carry a rider. So before every birth, the whole family watches the sky.
        </p>
        <p>
          More than a century ago, the moons disappeared for two years. When they came back, the Thalmor announced that this was their doing. Many Khajiit believed them and are still grateful. Others wonder how the Thalmor could be so sure.
        </p>
        <p>
          Between Nirn and the moons lies a great black expanse, the Void. The Empire’s explorers, the Mananauts, had to spend a long time preparing for it, because the human mind copes with it very badly. Long before them, elves had already flown up into the sky, and the <Link href="/univers/histoire">History</Link> page tells of their voyages.
        </p>
      </BookSection>

      <BookSection title="What you need to play">
        <p>
          Have some pencils, some paper, and a set of roleplaying dice, with 4, 6, 8, 10, and 20 sides. One set is enough for the whole table. You don’t need to know The Elder Scrolls video games, because we explain the world as we go.
        </p>
        <p>
          The campaign has fifteen scenarios, played in order. Each one lasts three to five hours, so a good evening. If fifteen evenings sounds like a lot, you can stop after the seventh. The story has an ending there, though your characters won’t make it to the moon.
        </p>
        <p>
          If you’re a player, start by creating your character, then read the <Link href="/regles">rules</Link> before the first session. And if you’re curious about how Argonians live or what Wood Elves eat, go for a wander through <Link href="/univers">the world</Link>. You can read everything there without learning anything about what’s to come.
        </p>
        <p>
          Don’t open the “Game master” section of the menu. It tells the whole story, right up to the last scene, and only the GM should know it. If that’s you, start with <Link href="/campagne">the campaign page</Link>.
        </p>
      </BookSection>
    </BookPage>
  )
}
