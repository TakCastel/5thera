import { BookHeading } from '@/components/BookHeading'
import { BookPage } from '@/components/BookPage'
import { BookSection } from '@/components/BookSection'

export default function Page() {
  return (
    <BookPage>
      <h1 className="page-title">Items and Artifacts</h1>

      <BookSection title="Introduction">
        <p>
          This section presents the magical items, artifacts and important technologies that appear in the
          campaign. These elements play a crucial role in the adventure.
        </p>
      </BookSection>

      <BookSection title="Dwemer Artifacts">
        <BookHeading>Aetherium Fragment</BookHeading>
        <p>
          A sparkling blue crystal discovered in Dwemer ruins. This aetherium fragment is essential for
          powering aethernautical technologies. It can be used to activate or repair Dwemer spacecraft.
        </p>

        <BookHeading>Aethernautical Vessel Plans</BookHeading>
        <p>
          Ancient documents describing how the Dwemer of that era designed a celestial ship capable of
          sailing the Void. These plans allow for the construction or repair of a spacecraft.
        </p>

        <BookHeading>Dwemer Tablet</BookHeading>
        <p>
          An ancient tablet speaking of an &quot;Aethernautical Vessel.&quot; It contains crucial information about
          lost space technologies.
        </p>
      </BookSection>

      <BookSection title="Space Vessels">
        <BookHeading>The Hope of Cyrodiil</BookHeading>
        <p>
          An aethernautical vessel built or hastily repaired using the recovered Dwemer plans. This vessel,
          possibly a Dwemer airship converted for space travel, is powered by the aetherium fragment and
          the combined magic of several mages. It allows characters to travel beyond Nirn.
        </p>
      </BookSection>

      <BookSection title="Cosmic Artifacts">
        <BookHeading>The Aetherius Pylon</BookHeading>
        <p>
          A major artifact located at the heart of a lunar complex. It is a kind of giant crystal or a
          mechanism connected to the stars. It is the weapon or tool that can shut down Numidium or
          counter the Thalmor&apos;s spell. Its use can have major consequences for the fate of Nirn.
        </p>
      </BookSection>

      <BookSection title="Numidium">
        <p>
          The immense Dwemer golem capable of bending reality, once used by Tiber Septim. Numidium
          represents the ultimate threat of the campaign. Whether it is the original Numidium reconstituted
          or a derivative creation, its power is cataclysmic. It can obliterate entire regiments with a
          devastating beam.
        </p>
      </BookSection>

      <BookSection title="Akulakhan">
        <p>
          The second unfinished Numidium of Morrowind. According to narrative choices, the legendary
          Nerevarine could appear piloting this giant golem to fight the main Numidium in space around Nirn.
        </p>
      </BookSection>
    </BookPage>
  )
}

