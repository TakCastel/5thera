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
          Beyond Nirn is a tabletop roleplaying campaign, a long adventure that a group of people plays together around a table over about fifteen evenings. This site contains everything you need to play it: the rules of the game, a description of the world, character creation, and the fifteen scenarios written for the game master.
        </p>
        <p>
          The story takes place in the world of The Elder Scrolls, the video game series best known for Skyrim. It is a medieval world where magic exists, where ruins house machines older than any kingdom, and where two moons light the night. You don’t need to have played the games.
        </p>

        <BookHeading>The Adventure</BookHeading>
        <p>
          The characters are prisoners in an isolated mountain fortress. One night, soldiers from a neighboring realm attack it with orders to leave no witnesses. The characters use the assault to escape, and it isn’t long before their pursuers pick up their trail.
        </p>
        <p>
          As they flee, they discover the reason for the attack. The faction that ordered it is secretly rebuilding an ancient weapon, powerful enough to decide a war by itself. The means to stop it lies on the larger of the two moons. To get there, the fugitives must gather allies, recover lost knowledge, and build a ship that can leave the world behind.
        </p>
        <p>
          That world is called Nirn, and the campaign takes its title from it.
        </p>
      </BookSection>

      <BookSection title="What Is a Roleplaying Game?">
        <p>
          In a roleplaying game, the participants tell a story together. Each player takes the role of a single character and decides what that character does and says. One participant has a different job, that of the game master, or GM, who describes the locations, plays everyone else in the world, and applies the rules.
        </p>
        <p>
          The game takes the form of a conversation. The GM presents a situation, the players say what their characters do, and the GM describes the result. When an action could fail and failure would have consequences, the player rolls a twenty-sided die, adds the character’s skill, and compares the total to a difficulty class, or DC. The harder the action, the higher the number.
        </p>
        <p>
          Nobody wins or loses. The players form a party with a shared goal, and the GM is not their opponent. The party’s choices change what happens next, and an ally saved or abandoned in one scenario may reappear several sessions later.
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
            When a roll falls short of the DC by 1 to 4 points, the action still succeeds but causes a complication. If it falls short by more than that, the action fails.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="What You Need to Play">
        <p>
          The campaign is designed for three to six participants, including the game master. All you need are pencils, paper, one character sheet per character, and a set of dice with 4, 6, 8, 10, and 20 sides, which the whole table can share.
        </p>
        <p>
          The fifteen scenarios are played in order. Each lasts three to five hours, or one evening. A group that wants a shorter campaign can stop after the seventh, which brings the story to a first conclusion. The journey to the moon takes up the second half.
        </p>
      </BookSection>

      <BookSection title="Where to Start">
        <BookHeading>Players</BookHeading>
        <p>
          Each player begins by <Link href="/creation-kit">creating a character</Link>. The character builder guides them through each step and can supply a ready-made backstory if they want one. Allow about fifteen minutes. The character is already in prison when the adventure begins, and the player decides what put them there, such as a theft, a prayer to a forbidden god, or a mistake by the judges.
        </p>
        <p>
          Next, we recommend reading the first few sections of the <Link href="/regles">rules</Link>, then the description of the character’s people in <Link href="/univers/cultures">Peoples and Cultures</Link>. The other pages about <Link href="/univers">the world</Link> can be read at any time and reveal nothing about the plot.
        </p>
        <p>
          The “Game Master” section of the menu is reserved for the person running the campaign. It gives away everything that happens, including the ending.
        </p>

        <BookHeading>The Game Master</BookHeading>
        <p>
          The game master should first read the <Link href="/regles">rules</Link>, then <Link href="/campagne">the campaign overview</Link>, which summarizes the plot and explains how to prepare the first session. After that, it is enough to read each scenario before the evening when it will be played.
        </p>
      </BookSection>
    </BookPage>
  )
}
