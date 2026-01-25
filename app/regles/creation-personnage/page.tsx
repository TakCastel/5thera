import { BookPage } from '@/components/BookPage'
import { BookSection } from '@/components/BookSection'
import { RuleBox } from '@/components/RuleBox'

export default function Page() {
  return (
    <BookPage>
      <h1 className="page-title">Character Creation</h1>

      <BookSection title="Overview">
        <p>
          Character creation in this system is simple and flexible. Each character is defined primarily by
          their skills, without a separate system of numerical attributes. Physical or mental traits can be
          described narratively, and the chosen skills already partially reflect the character&apos;s
          abilities.
        </p>
      </BookSection>

      <BookSection title="Skill Distribution">
        <p>
          During character creation, the player distributes some starting bonuses to reflect their training.
          The standard system offers:
        </p>
        <ul>
          <li>
            <strong>3 primary skills</strong> : The character is an expert in these areas (+4 to the d20 roll)
          </li>
          <li>
            <strong>3 secondary skills</strong> : The character has a good level in these areas (+2 to the roll)
          </li>
          <li>
            <strong>All other skills</strong> : Remain at 0 (untrained, no bonus)
          </li>
        </ul>
        <p>
          This distribution allows easy creation of a class-type profile (for example, a mage will have
          their three primary skills in Magic, a warrior in weapons/armor, etc., but any combination is
          possible).
        </p>
      </BookSection>

      <BookSection title="Profile Examples">
        <p>Here are some examples of typical character profiles:</p>

        <RuleBox title="The Mage">
          <p>
            Primary skills: Destruction, Restoration, Alteration
            <br />
            Secondary skills: Speech, Perception, Conjuration
          </p>
        </RuleBox>

        <RuleBox title="The Warrior">
          <p>
            Primary skills: Melee Combat, Defense, Athletics
            <br />
            Secondary skills: Survival, Perception, Ranged Combat
          </p>
        </RuleBox>

        <RuleBox title="The Thief">
          <p>
            Primary skills: Stealth, Lockpicking, Pickpocket
            <br />
            Secondary skills: Perception, Speech, Melee Combat
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="System Flexibility">
        <p>
          The game master can adjust the number of primary/secondary skills according to the desired
          starting power level. For a more epic campaign, the number of skills or bonuses granted can be
          increased.
        </p>
      </BookSection>

      <RuleBox title="Note: Hybrid Characters">
        <p>
          Nothing prevents a character from mixing categories. A scholar can very well learn to fight with
          a sword, a warrior can know a few practical magic tricks. Character creation is designed to be
          flexible and allow any creative combination.
        </p>
      </RuleBox>
    </BookPage>
  )
}

