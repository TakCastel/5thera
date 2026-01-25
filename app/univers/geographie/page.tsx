import { BookPage } from '@/components/BookPage'
import { BookSection } from '@/components/BookSection'

export default function Page() {
  return (
    <BookPage>
      <h1 className="page-title">Geography of Tamriel</h1>

      <BookSection title="Overview">
        <p>
          Tamriel is the main continent where most of the campaign takes place. Characters will travel
          through different provinces, each with its unique geographical characteristics.
        </p>
      </BookSection>

      <BookSection title="Main Provinces">
        <p>Adventures can lead players to various regions of Tamriel:</p>
        <ul>
          <li>
            <strong>Cyrodiil</strong> : The heart of the Empire, with its great cities and fertile lands.
          </li>
          <li>
            <strong>Hammerfell</strong> : Border region with Cyrodiil, starting point of the campaign.
          </li>
          <li>
            <strong>High Rock</strong> : Mountainous lands with cities like Wayrest.
          </li>
          <li>
            <strong>Alinor (Summerset Isles)</strong> : Domain of the Thalmor, source of many threats.
          </li>
          <li>
            <strong>Morrowind</strong> : Ancient lands of the Dunmer, rich in Dwemer technologies.
          </li>
        </ul>
      </BookSection>

      <BookSection title="Beyond Nirn">
        <p>The campaign also explores territories beyond the known borders of Nirn, including:</p>
        <ul>
          <li>
            <strong>The Moons (Masser and Secunda)</strong> : Possible destinations for space travel.
          </li>
          <li>
            <strong>The Void of Oblivion</strong> : The space between planes, traversed during stellar voyages.
          </li>
          <li>
            <strong>Aetherius</strong> : The plane of the Divines, ultimate goal of certain expeditions.
          </li>
        </ul>
      </BookSection>
    </BookPage>
  )
}

