import { BookPage } from '@/components/BookPage'
import { BookSection } from '@/components/BookSection'

export default function Page() {
  return (
    <BookPage>
      <h1 className="page-title">History and Historical Context</h1>

      <BookSection title="The Sun Birds">
        <p>
          In the past, the High Elves of Alinor had created the Sun Birds to explore the void of Oblivion
          and attempt to reach Aetherius (the plane of the Divines). Under King Reman&apos;s reign, the Empire
          had also funded similar expeditions. These attempts were abandoned due to the exorbitant magical
          cost they required.
        </p>
      </BookSection>

      <BookSection title="The Imperial Mananauts">
        <p>
          These expeditions left behind a mysterious legacy: the Imperial Mananauts, a corps of void
          explorers serving the Elder Council, active at the end of the 1<sup>st</sup> Era and during the
          Second Era. These Mananauts discovered that an unprepared mortal mind risked madness when
          traveling in the void of Oblivion, and had to use intermediate &quot;slip realms&quot; to acclimate their
          minds to the Void. Despite these feats, the project was dissolved, for lack of magicka and
          sufficient resources.
        </p>
      </BookSection>

      <BookSection title="Legends and Myths">
        <p>
          Obscure legends circulate about ancient journeys in the heavens: it is told, for example, that
          the Redguard hero Cyrus once sailed to the moon Masser aboard his ship, the Carrick, propelled by
          bags filled with Sload gas. Ancient Dwemer airships would have also existed.
        </p>
      </BookSection>

      <BookSection title="The Landfall Prophecy">
        <p>
          Certain apocalyptic prophecies – tolerated only in very esoteric circles – evoke a catastrophic
          future where the iron giant Numidium would resurface to annihilate Nirn during an event called
          Landfall. According to these apocryphal accounts, Nirn would be destroyed at the end of the 5
          <sup>th</sup> Era and Khajiit and Dunmer refugees would flee aboard a ship named Wonderweir to the
          moon Masser, where they would found underground colonies to survive.
        </p>
      </BookSection>
    </BookPage>
  )
}

