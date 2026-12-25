import type { Metadata } from 'next'
import Link from 'next/link'
import { ALire } from '@/components/ALire'
import { BookHeading } from '@/components/BookHeading'
import { BookPage } from '@/components/BookPage'
import { BookSection } from '@/components/BookSection'
import { Hero } from '@/components/Hero'
import { Pnj } from '@/components/Pnj'
import { RuleBox } from '@/components/RuleBox'
import { getAct, getScenario, scenarioHref } from '@/lib/scenarios'

export const metadata: Metadata = { title: 'Act I. Escape at Dusk' }

function TitreScenario({ id }: { id: string }) {
  const s = getScenario(id)!
  return (
    <BookHeading>
      <Link href={scenarioHref(id)}>
        {s.num}. {s.title}
      </Link>
    </BookHeading>
  )
}

export default function Page() {
  const act = getAct('act-i')!
  return (
    <BookPage>
      <Hero art="act-i" eyebrow={`Act ${act.roman}`} title={act.title} subtitle={act.pitch} />
      <p className="gm-note">For the game master only. Three scenarios, about ten hours of play.</p>

      <BookSection title="Overview">
        <p>
          Act I takes place over a single night and the morning that follows. The characters are prisoners in Fort Breakstone, an old mountain fort guarding an abandoned pass on the border between the Empire and Hammerfell. That night, elven soldiers storm the prison and slaughter everyone they find inside.
        </p>
        <p>
          The first scenario covers the escape from a burning fort that threatens to collapse. The second is a nighttime pursuit through the mountains. In the third, the fugitives reach a village where they can finally hide, tend their wounds, and learn why someone wants them dead.
        </p>
        <p>
          As they flee, the characters come across several people who need help. Stopping gives their pursuers time to close in. Moving on gains them ground, but the people they abandon remember it, and so do those people’s friends and families. Before each choice, tell the players clearly what their characters are risking.
        </p>
      </BookSection>

      <BookSection title="Background">
        <p>
          Some sixty years ago, the Empire came very close to defeat at the hands of the High Elves and survived only by signing a humiliating peace. It has lived in fear of another war ever since. The Thalmor, the faction that rules the High Elves, know this perfectly well and take advantage of it.
        </p>
        <p>
          <Pnj slug="ammar-al-rihad">Ammar al-Rihad</Pnj> was keeping a merchant’s books when he discovered that the Thalmor were secretly taking delivery of whole wagonloads of Dwemer machinery. The Dwemer were a people of engineers who vanished in an instant thousands of years ago, and even the least of their machines is worth a fortune.
        </p>
        <p>
          Ammar stole three documents that proved these purchases and took them to the Empire, hoping for a scandal. Terrified at the thought of a war, the Empire chose to bury the matter instead and locked him up in Fort Breakstone along with his evidence.
        </p>
        <p>
          The Thalmor eventually tracked him down. They want Ammar and his documents back, but attacking an Imperial fort in peacetime could start a war for which they are not ready. Their soldiers therefore have orders to leave no witnesses. The characters have never heard of Ammar. They have seen the attack, however, and that is enough to condemn them.
        </p>
        <p>
          The machines are being used to rebuild the Numidium, a metal giant capable of leveling a city. Keep this information to yourself until Act III.
        </p>
      </BookSection>

      <BookSection title="Starting the Act">
        <p>
          The characters have been held for several weeks and did not know one another before prison. If you wish, open the campaign with their arrival at the fort. This scene then replaces the questions asked at the beginning of scenario 1. Read or paraphrase the following text.
        </p>
        <ALire>
          <p>
            After a day on the road in the rain, the wagon comes to a halt and the canvas is pulled open. An old fort stands against the mountainside. A sodden Imperial flag hangs over an empty courtyard. Guards lock shackles around your wrists.
          </p>
          <p>
            Inside, a soldier sits at a table behind a thick ledger. Water drips from the ceiling into a bucket beside him. He stows your belongings behind his chair and dips his quill in the ink. “Your name, and the reason you are here.”
          </p>
        </ALire>
        <p>
          Each player answers for their character, who is entirely free to lie: the soldier writes down whatever he is told without checking any of it. Also ask each player which item was confiscated from their character, since it can be recovered in scenario 1.
        </p>
        <p>
          Then summarize the weeks of captivity. On some nights, the prisoners hear footsteps in the room above them, although the guards swear that it is empty. The footsteps are those of Ammar, whose presence is being kept secret even from the fort’s own soldiers. Then move on to scenario 1.
        </p>
      </BookSection>

      <BookSection title="Course of the Act">
        <TitreScenario id="act-i/prison-escape" />
        <p>
          During the assault, a cell gate torn from the wall frees <Pnj slug="srifa">S’rifa</Pnj>, a smuggler who belongs to the Khajiit, a people of cat-folk. She offers to open the characters’ cell if they take her with them.
        </p>
        <p>
          The fort is burning, and there is not enough time to save everything. The characters’ belongings are locked up on the floor above, a young soldier is pinned under a beam, and a Thalmor spy is about to get his hands on Ammar’s documents.
        </p>
        <p>
          To get out, the party must cross the courtyard, where <Pnj slug="justiciar-larethil">Justiciar Larethil</Pnj> is holding Ammar prisoner. Larethil commands the assault, and beginning characters have no chance of defeating her. She is in a hurry, however, and a cunning party can snatch her prisoner from her.
        </p>
        <TitreScenario id="act-i/the-pursuit" />
        <p>
          Four hours of darkness remain in which to descend the mountain and reach Hammerfell. That country belongs to the Redguards, who hate the High Elves, and Larethil’s soldiers will have to turn back at sunrise. Until then, the characters choose their route, cover their tracks, and come across Fenn, a seventeen-year-old soldier with a dislocated ankle.
        </p>
        <p>
          Imperial soldiers may also set out after them. <Pnj slug="captain-rorik-varo">Captain Rorik Varo</Pnj>, who commanded the fort, has lost his men and found the cells open. Unless he has been convinced otherwise, he believes that the characters helped the elves.
        </p>
        <TitreScenario id="act-i/the-refuge" />
        <p>
          In the morning, the party reaches Leanwell, a village of sixty people who willingly help fugitives but keep an eye on the road. There the characters find food, a healer, a forge, and time to examine Ammar’s documents. Among these is the map of a Dwemer ruin, the Hollow Brass, which only a scholar could decipher.
        </p>
        <p>
          The characters are told of two people who can read it: the archivist <Pnj slug="archivist-celinne-fairmont">Celinne Fairmont</Pnj>, in Wayrest, and the merchant <Pnj slug="factor-salim-jarin">Salim Jarin</Pnj>, in Sentinel. The party chooses one of the two cities, where Act II begins ten days later. It would do well not to linger, because three of Larethil’s men, disguised as merchants, will arrive in the village in a few hours.
        </p>
      </BookSection>

      <BookSection title="What to Keep Track Of">
        <p>
          At the end of each session, answer the following questions and write down your answers. You will need them throughout the campaign.
        </p>
        <BookHeading>Does the Party Have the Dossier?</BookHeading>
        <p>
          The dossier is the leather case that holds Ammar’s three documents: the list of machines purchased by the Thalmor, the map to the Hollow Brass, and an order signed by Vaelion Sul. This High Elf archmage is the main villain of the campaign, which the players do not know yet.
        </p>
        <p>
          If the characters do not have the dossier, S’rifa makes it possible for the campaign to continue. Three weeks before the attack, she was crossing the fort in the middle of the night with her goods when she stumbled on the map. Convinced that she had discovered a treasure, she copied it.
        </p>
        <p>
          If S’rifa escapes with the party, she eventually shows this copy to the characters. If they abandoned her or fell out with her, she sells it to <Pnj slug="riven-sloane">Riven Sloane</Pnj>, a forger in Leanwell, from whom they can recover it.
        </p>
        <BookHeading>Is Ammar Free?</BookHeading>
        <p>
          If the characters freed him, Ammar accompanies them to the village and tells them the whole story. A merchant then takes him away, hidden under his rugs, and drops him off with some cousins. If Ammar is still in Larethil’s hands, S’rifa or Riven provides the same explanations.
        </p>
        <p>
          In either case, the party keeps half of a small bone stick. Ammar split it in two and sent the other half to Celinne or Salim, who will thus know that the characters come on his behalf.
        </p>
        <BookHeading>Do the Thalmor Know the Characters’ Faces?</BookHeading>
        <p>
          The Thalmor have wanted posters put up, but the portraits are good likenesses only if someone has seen the characters up close. This is the case if any of the following events took place:
        </p>
        <ul className="mb-4 list-disc space-y-2 pl-6">
          <li>the characters took the keys from <Pnj slug="warden-brolin">Brolin</Pnj>, the jailer, then left him behind;</li>
          <li>they left Fenn, the injured young soldier, in the hands of the elves;</li>
          <li><Pnj slug="operative-elyndor">Elyndor</Pnj>, the spy who was searching the fort, had time to memorize their faces;</li>
          <li>they were captured during the night;</li>
          <li>one of the false merchants saw them in the village and escaped.</li>
        </ul>
        <p>
          The party then begins Act II with 1 point of Suspicion, a value that measures how much the Thalmor know about it.
        </p>
        <BookHeading>Does the Party Owe Any Debts?</BookHeading>
        <p>
          Riven and S’rifa sometimes do the party a favor in exchange for a promise. Riven will come to collect at the end of scenario 5, and S’rifa in scenario 8.
        </p>
        <BookHeading>Does the Party Have Varo’s Letter?</BookHeading>
        <p>
          This letter is found in Captain Varo’s office. In it, Councilor Daro, an influential man in the capital, orders that Ammar be hidden and that no one be told about him.
        </p>
        <p>
          In scenario 8, Daro will be willing to make many concessions to have the letter disappear. It also helps convince Legate Serena, a general from whom the councilor concealed the matter.
        </p>
      </BookSection>

      <BookSection title="Running This Act">
        <RuleBox title="Difficulty" label="Rule">
          <p>
            The DCs in this act range from 9 to 13. Only one roll reaches 15: the one to snatch Ammar from the soldiers.
          </p>
          <p>
            The characters can take on two or three guards without much risk, but Larethil and her troops are beyond them. Make this clear to the players before they try their luck. A failed roll costs time, attracts a guard, or injures a character, but never brings the story to a halt.
          </p>
        </RuleBox>
        <RuleBox title="The Hammerfell Border" label="Canon">
          <p>
            At the end of the Great War, the Empire bought peace by ceding part of Hammerfell to the High Elves. The Redguards rejected the agreement, left the Empire, and fought on alone for five years, until the High Elves withdrew. The oldest among them remember it and have told their grandchildren about it. In this country, hatred of the Thalmor is handed down within families.
          </p>
        </RuleBox>
      </BookSection>
    </BookPage>
  )
}
