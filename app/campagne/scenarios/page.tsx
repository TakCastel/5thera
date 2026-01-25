import { BookPage } from '@/components/BookPage'
import { BookSection } from '@/components/BookSection'
import { RuleBox } from '@/components/RuleBox'

export default function Page() {
  return (
    <BookPage>
      <h1 className="page-title">Campaign Scenarios</h1>

      <BookSection title="Overview">
        <p>
          The &quot;Beyond Nirn&quot; campaign is divided into four major acts, each representing a significant
          narrative arc with clear objectives. Each act introduces different types of challenges (combat,
          exploration, diplomacy, puzzles) to offer a varied and complete adventure.
        </p>
      </BookSection>

      <BookSection title="The Four Acts">
        <ul>
          <li>
            <strong>Act I – The Twilight Escape</strong>: Characters start in captivity and must escape, thus forging their group.
          </li>
          <li>
            <strong>Act II – The Dawn Conspiracy</strong>: Exploration of Tamriel, investigation and travels to discover the truth about Thalmor plans.
          </li>
          <li>
            <strong>Act III – The Shadow of Numidium</strong>: The climax of the conflict on Nirn, with the revelation of Thalmor plans.
          </li>
          <li>
            <strong>Act IV – The Star Bastion</strong>: The final act takes place outside Nirn, offering total change of scenery while resolving the crisis.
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

