import Link from 'next/link'
import { BookHeading } from '@/components/BookHeading'
import { BookPage } from '@/components/BookPage'
import { BookSection } from '@/components/BookSection'
import { Hero } from '@/components/Hero'
import { RuleBox } from '@/components/RuleBox'

export default function Page() {
  return (
    <BookPage>
      <Hero
        tall
        art="home"
        eyebrow="A roleplaying game in the world of The Elder Scrolls"
        title="Beyond Nirn"
        subtitle="A campaign in fifteen scenarios, from a mountain prison to the moon."
      />

      <div className="mb-10 flex flex-wrap gap-3">
        <Link href="/creation-kit" className="ui-button ui-button--primary">
          Create a Character
        </Link>
        <Link href="/regles" className="ui-button">
          Read the Rules
        </Link>
        <Link href="/campagne" className="ui-button">
          Game Master
        </Link>
      </div>

      <BookSection title="Introduction">
        <p>
          Beyond Nirn is a roleplaying campaign: a long adventure played by a group around a table, over some fifteen evenings. Everything you need to play it is here, namely the rules, the description of the world, character creation, and the fifteen scenarios intended for the game master.
        </p>
        <p>
          The story takes place in the world of The Elder Scrolls video games, the best known of which is Skyrim. It is a medieval world where magic is real, where machines older than the kingdoms still run in the depths of ruins, and where two moons light the night. You do not need to have played these games.
        </p>

        <BookHeading>The Adventure</BookHeading>
        <p>
          The characters are rotting in an isolated fortress deep in the mountains. One night, soldiers from a neighboring kingdom storm the prison, under orders to leave no witnesses. The characters use the chaos to escape, and the hunt begins.
        </p>
        <p>
          As they flee, they gradually discover what lay behind the attack. The faction that ordered it is secretly rebuilding an ancient weapon, powerful enough to win a war on its own. The only way to stop it lies on the larger of the two moons. To get there, a handful of fugitives will have to gather allies, recover lost knowledge, and build a ship capable of leaving the world.
        </p>
        <p>
          That world is called Nirn, which gives the campaign its title.
        </p>
      </BookSection>

      <BookSection title="What Is a Roleplaying Game?">
        <p>
          In a roleplaying game, the participants tell a story together. Each player portrays one character and decides everything that character does and says. One participant has a role of their own, that of the game master, or GM. The GM describes the places, plays all the other inhabitants of the world, and applies the rules.
        </p>
        <p>
          The game unfolds like a conversation. The GM presents a situation, the players say what their characters do, and the GM describes what comes of it. When an action might fail and that failure would have consequences, the dice decide. The player rolls a twenty-sided die, adds the character’s skill, and compares the total to a difficulty class, or DC. The harder the action, the higher the number.
        </p>
        <p>
          Nobody wins or loses. The players form a party that pursues a common goal, and the GM is not their opponent. Their choices change what happens next: a stranger they saved, or abandoned, may well turn up again several evenings later.
        </p>

        <RuleBox label="Example" title="A Moment of Play">
          <p>
            Louise plays Hilde, a warrior from the north. Bastien plays Dro’zhan, a thief who belongs to a people of cat-folk. Their characters are having dinner at an inn.
          </p>
          <p>
            <strong>GM:</strong> “Two soldiers come in. They’re looking for worshippers of Talos, a forbidden god, and they’re searching the customers one table at a time. Yours is next. What do you do?”
          </p>
          <p>
            <strong>Louise:</strong> “Hilde is wearing an amulet of Talos. I slip it into my boot.”
          </p>
          <p>
            <strong>GM:</strong> “Make a Stealth roll, DC 12.”
          </p>
          <p>
            <strong>Louise:</strong> “I rolled a 7, and I have 2 in Stealth. That makes 9.”
          </p>
          <p>
            <strong>GM:</strong> “You’re 3 points short, so it works, with a complication. The soldiers didn’t see anything, but the man at the next table did, and he’s staring right at you.”
          </p>
          <p>
            <strong>Bastien:</strong> “Dro’zhan leans over and sets a gold coin down in front of the man’s glass.”
          </p>
          <p>
            When a roll falls short of the DC by 1 to 4, the action still succeeds, but with a complication. Beyond that, it fails.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="What You Need to Play">
        <p>
          The campaign is designed for three to six participants, including the game master. All you need is pencils, paper, one sheet per character, and a set of 4-, 6-, 8-, 10-, and 20-sided dice, which the whole table can share.
        </p>
        <p>
          The fifteen scenarios are played in order, and each one lasts three to five hours, or one evening. A group that prefers a shorter campaign can stop after the seventh, which offers a first conclusion to the story. The voyage to the moon takes up the second half.
        </p>
      </BookSection>

      <BookSection title="Where to Start">
        <BookHeading>Players</BookHeading>
        <p>
          Each player starts by <Link href="/creation-kit">creating a character</Link>. The assistant guides them step by step and offers a ready-made backstory if they need one. Allow fifteen minutes. When the adventure begins, the character is already in prison, and the player decides what led them there: a theft, a prayer to a forbidden god, or a mistake by the judges.
        </p>
        <p>
          Next, read the first parts of the <Link href="/regles">rules</Link>, then the description of your character’s people in <Link href="/univers/cultures">Peoples and Cultures</Link>. The other pages about <Link href="/univers">the world</Link> can be read at any time and reveal nothing of the plot.
        </p>
        <p>
          The “Game Master” part of the menu is reserved for the person running the campaign. It gives away everything that happens, ending included.
        </p>

        <BookHeading>The Game Master</BookHeading>
        <p>
          Read the <Link href="/regles">rules</Link> first, then <Link href="/campagne">the campaign overview</Link>, which summarizes the plot and explains how to prepare the first session. After that, you only need to read each scenario before the evening when you will run it.
        </p>
      </BookSection>
    </BookPage>
  )
}
