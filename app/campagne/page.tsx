import { BookPage } from '@/components/BookPage'
import { BookSection } from '@/components/BookSection'
import { RuleBox } from '@/components/RuleBox'

export default function Page() {
  return (
    <BookPage>
      <h1 className="page-title">The Campaign: Beyond Nirn</h1>

      <BookSection title="Overview">
        <p>
          The &quot;Beyond Nirn&quot; campaign is designed to offer a great variety of situations and give
          players a complete epic across Tamriel and beyond. It features a solid main plot divided into
          several acts, while leaving freedom for exploration and side quests.
        </p>
        <p>
          This campaign will scrupulously respect existing lore (history, geography, factions of the Elder
          Scrolls universe), while taking characters to events never seen in the games (inspired by obscure
          lore tales and fan contributions on Reddit).
        </p>
      </BookSection>

      <BookSection title="Campaign Structure">
        <p>
          Each Act corresponds to a major narrative arc with clear objectives, introducing different types
          of challenges (combat, exploration, diplomacy, puzzles) to offer &quot;a bit of everything&quot; in one
          great adventure.
        </p>
      </BookSection>

      <BookSection title="The Four Acts">
        <ul>
          <li>
            <strong>Act I – The Twilight Escape</strong> : Characters start in captivity and must escape, thus forging their group.
          </li>
          <li>
            <strong>Act II – The Dawn Conspiracy</strong> : Exploration of Tamriel, investigation and travels to discover the truth about Thalmor plans.
          </li>
          <li>
            <strong>Act III – The Shadow of Numidium</strong> : The climax of the conflict on Nirn, with the revelation of Thalmor plans.
          </li>
          <li>
            <strong>Act IV – The Star Bastion</strong> : The final act takes place outside Nirn, offering total change of scenery while resolving the crisis.
          </li>
        </ul>
      </BookSection>

      <RuleBox title="Note for the Game Master">
        <p>
          This campaign is designed to be flexible. Adapt each act according to your group, their choices
          and their gameplay preferences. Side quests can be integrated at any time to enrich the
          experience.
        </p>
      </RuleBox>
    </BookPage>
  )
}

