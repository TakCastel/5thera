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
          Act I takes place over one night and one morning. The characters are prisoners in Fort Breakstone, an old fort guarding a disused pass between Cyrodiil, the heart of the Empire, and the neighboring country of Hammerfell. High Elf soldiers storm the prison and kill everyone they find there.
        </p>
        <p>
          The characters must escape the fort before it collapses, make their way down the mountain with the enemy in pursuit, and reach a village where they can hide and work out why they are being hunted. Each of these stages is the subject of a scenario.
        </p>
        <p>
          During their flight, several people ask them for help. Stopping allows their pursuers to close in. Moving on saves time, but those who were left behind remember it. Tell the players what they are risking before you let them choose.
        </p>
      </BookSection>

      <BookSection title="Background">
        <p>
          About sixty years ago, the Empire was nearly defeated by the High Elves and signed a humiliating peace in order to survive. It has lived in fear of another war ever since, and the Thalmor, the faction that rules the High Elves, know it.
        </p>
        <p>
          <Pnj slug="ammar-al-rihad">Ammar al-Rihad</Pnj>, a merchant’s bookkeeper, discovered that the Thalmor were secretly taking delivery of whole wagonloads of Dwemer machinery. The Dwemer were a people of engineers who vanished in an instant thousands of years ago, and their machines are worth a fortune. Ammar stole three documents that prove these purchases and turned them over to the Empire, which locked him up in Fort Breakstone along with the documents to keep the matter quiet.
        </p>
        <p>
          The Thalmor eventually tracked him down. Attacking an Imperial fort in peacetime could start a war for which they are not ready. Their soldiers therefore have orders to recover Ammar and his documents, then to eliminate all witnesses, including the characters, who have never heard of this prisoner.
        </p>
        <p>
          The machines are being used to rebuild the Numidium, a metal giant capable of leveling a city. Do not reveal this to the players before Act III.
        </p>
      </BookSection>

      <BookSection title="Starting the Act">
        <p>
          The characters have been held for a few weeks and do not know one another yet. You can open the campaign with their arrival at the fort, in which case this scene replaces the questions asked at the beginning of scenario 1. Read or paraphrase the following text.
        </p>
        <ALire>
          <p>
            After a day on the road in the rain, the wagon comes to a halt and the canvas is pulled open. An old fort stands against the mountainside. A sodden Imperial flag hangs over an empty courtyard. Guards lock shackles around your wrists.
          </p>
          <p>
            Inside, a soldier sits at a table behind a thick ledger. Water drips from the ceiling into a bucket beside him. He puts your belongings behind his chair and dips his quill in the ink. “Your name, and the reason you are here.”
          </p>
        </ALire>
        <p>
          Each player answers for their character. The character is free to lie, since the soldier writes down whatever he is told. Also ask each player which item was confiscated from their character. It can be recovered in scenario 1.
        </p>
        <p>
          Then summarize the weeks of captivity. On some nights, the prisoners hear footsteps in the room above them, which the guards insist is empty. The footsteps are Ammar’s, and the Empire is hiding his presence even from its own soldiers. They should not be confused with the ones S’rifa hears in a secret passage on the night of the attack, which belong to a spy. Continue with scenario 1.
        </p>
      </BookSection>

      <BookSection title="Course of the Act">
        <TitreScenario id="act-i/prison-escape" />
        <p>
          During the assault, a cell gate torn from the wall frees <Pnj slug="srifa">S’rifa</Pnj>, a smuggler and one of the catlike Khajiit. She offers to open the characters’ cell if they take her with them. The fort is on fire, and not everything can be saved. The characters’ belongings are locked up on the floor above, a young soldier is pinned under a beam, and Ammar’s documents are about to fall into the hands of a Thalmor spy.
        </p>
        <p>
          To get out, the party must cross the courtyard, where <Pnj slug="justiciar-larethil">Justiciar Larethil</Pnj>, who commands the assault, is holding Ammar. She is too powerful for beginning characters, but she is in a hurry, and a clever ruse may be enough to get her prisoner away from her.
        </p>
        <TitreScenario id="act-i/the-pursuit" />
        <p>
          Four hours of darkness remain in which to descend the mountain and reach Hammerfell, the land of the Redguards, who hate the High Elves. Larethil’s soldiers will have to turn back at sunrise. The characters choose their route, cover their tracks, and come across Fenn, a seventeen-year-old soldier with a dislocated ankle.
        </p>
        <p>
          Imperial soldiers may also be after them. <Pnj slug="captain-rorik-varo">Captain Rorik Varo</Pnj>, who commanded the fort, has lost his men and found the cells open. If he was not convinced that the characters are innocent, he believes they helped the elves.
        </p>
        <TitreScenario id="act-i/the-refuge" />
        <p>
          In the morning, the party arrives in Leanwell, a village of sixty people who help fugitives and keep watch on the road. The characters find food, a healer, a forge, and time to examine Ammar’s documents. One of them is a map to a Dwemer ruin, the Hollow Brass, which only a scholar can decipher.
        </p>
        <p>
          They are given two names: the archivist <Pnj slug="archivist-celinne-fairmont">Celinne Fairmont</Pnj>, in Wayrest, and the merchant <Pnj slug="factor-salim-jarin">Salim Jarin</Pnj>, in Sentinel. The characters choose one of these cities, where Act II begins ten days later. It is in their interest to leave quickly, because three of Larethil’s men, disguised as merchants, will reach the village in a few hours.
        </p>
      </BookSection>

      <BookSection title="What to Keep Track Of">
        <p>
          At the end of each session, record the answers to the following questions. They matter throughout the campaign.
        </p>
        <BookHeading>Does the Party Have the Dossier?</BookHeading>
        <p>
          The dossier is the leather case that holds Ammar’s documents: the list of machines purchased by the Thalmor, the map to the Hollow Brass, and an order signed by Vaelion Sul. This High Elf archmage is the main villain of the campaign, which the players do not know yet.
        </p>
        <p>
          If the characters do not have the dossier, S’rifa makes it possible to continue the campaign. Three weeks before the attack, while crossing the fort at night with her goods, she discovered the map, mistook it for a treasure map, and copied it. If she escapes with the party, she eventually shows the characters this copy. If they abandoned or angered her, she sells it to <Pnj slug="riven-sloane">Riven Sloane</Pnj>, a forger in Leanwell, and the characters can recover it from him.
        </p>
        <BookHeading>Is Ammar Free?</BookHeading>
        <p>
          If he was rescued, Ammar accompanies the party to the village and tells the characters everything he knows. A merchant then hides him under his carpets and takes him to stay with cousins at a caravan stop. If Larethil took him away, S’rifa or Riven provides the same explanations.
        </p>
        <p>
          In either case, the party keeps half of a small bone stick that Ammar had split in two. Celinne or Salim has the other half and will use it to recognize the people Ammar has sent.
        </p>
        <BookHeading>Do the Thalmor Know the Characters’ Faces?</BookHeading>
        <p>
          The Thalmor put up wanted posters, but they need a witness for the portraits to be good likenesses. They have found one if any of the following events took place:
        </p>
        <ul className="mb-4 list-disc space-y-2 pl-6">
          <li><Pnj slug="warden-brolin">Brolin</Pnj>, the jailer, had his keys taken and was left behind;</li>
          <li>Fenn, the injured young soldier, was left to the pursuers;</li>
          <li><Pnj slug="operative-elyndor">Elyndor</Pnj>, the spy who was searching the fort, had time to memorize the characters’ faces;</li>
          <li>the party was captured during the night;</li>
          <li>one of the false merchants saw the party in the village and got away.</li>
        </ul>
        <p>
          If so, the party begins Act II with 1 point of Suspicion, a value that measures how much the Thalmor know about it.
        </p>
        <BookHeading>Does the Party Owe Any Debts?</BookHeading>
        <p>
          Riven and S’rifa sometimes help in exchange for a promise. Riven calls in his favor at the end of scenario 5, and S’rifa calls in hers in scenario 8.
        </p>
        <BookHeading>Does the Party Have Varo’s Letter?</BookHeading>
        <p>
          This letter, found in the captain’s office, is signed by Councilor Daro, an influential figure in the capital. In it, he orders that Ammar be hidden and that nothing be said about him. In scenario 8, Daro is willing to concede a great deal to make the letter disappear. It also helps convince Legate Serena, a general from whom he had concealed the matter.
        </p>
      </BookSection>

      <BookSection title="Running This Act">
        <RuleBox title="Difficulty" label="Rule">
          <p>
            The DCs in this act range from 9 to 13. Only the attempt to take Ammar from the soldiers reaches 15.
          </p>
          <p>
            The characters can face two or three guards without much risk, but they cannot defeat Larethil and her troops. Make this clear to the players before they try. A failed roll costs time, attracts a guard, or injures a character, but never brings the story to a halt.
          </p>
        </RuleBox>
        <RuleBox title="The Hammerfell Border" label="Canon">
          <p>
            At the end of the Great War, the Empire ceded part of Hammerfell to the High Elves in exchange for peace. The Redguards rejected the agreement, left the Empire, and fought on alone for five years until the High Elves withdrew. The oldest among them remember it and have passed the story on to their grandchildren, which explains the country’s hostility toward the Thalmor.
          </p>
        </RuleBox>
      </BookSection>
    </BookPage>
  )
}
