import { BookPage } from '@/components/BookPage'
import { BookSection } from '@/components/BookSection'

export default function Page() {
  return (
    <BookPage>
      <h1 className="page-title">Cultures and Peoples of Tamriel</h1>

      <BookSection title="Main Factions">
        <p>The campaign features several important factions from the Elder Scrolls universe:</p>
      </BookSection>

      <BookSection title="The Empire of Cyrodiil">
        <p>
          The Empire of Cyrodiil has weakened after the Great War. It must contend with the powerful Third
          Aldmeri Dominion while maintaining order in its provinces. Characters can interact with Imperial
          representatives, Legates, and even members of the Elder Council.
        </p>
      </BookSection>

      <BookSection title="The Third Aldmeri Dominion (Thalmor)">
        <p>
          The Thalmor elves of Alinor represent the main threat of the campaign. They conduct esoteric
          experiments in the greatest secrecy, seeking to revive an ancient project aimed at traveling
          beyond Nirn, toward the stars and divine planes. Their ultimate goal would be to weaken the
          reality of Mundus to regain their lost divine immortality.
        </p>
      </BookSection>

      <BookSection title="The Dwemer">
        <p>
          Although they have disappeared, the Dwemer left behind a major technological legacy. Their ruins
          contain secrets about space travel and aethernautical technologies. Dwemer artifacts and plans
          play a crucial role in the campaign.
        </p>
      </BookSection>

      <BookSection title="Other Peoples">
        <p>Players can encounter representatives of various cultures of Tamriel:</p>
        <ul>
          <li>
            <strong>Redguards</strong> : Inhabitants of Hammerfell
          </li>
          <li>
            <strong>Bretons</strong> : Inhabitants of High Rock
          </li>
          <li>
            <strong>Khajiit</strong> : Merchant caravans and potential lunar refugees
          </li>
          <li>
            <strong>Dunmer</strong> : Former inhabitants of Morrowind, experts in Dwemer technologies
          </li>
          <li>
            <strong>Nords</strong> : Warriors of the north, potential allies of the Empire
          </li>
        </ul>
      </BookSection>
    </BookPage>
  )
}

