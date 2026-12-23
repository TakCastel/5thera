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

export const metadata: Metadata = { title: 'Act II. The Dawn Conspiracy' }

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
  const act = getAct('act-ii')!
  return (
    <BookPage>
      <Hero art="act-ii" eyebrow={`Act ${act.roman}`} title={act.title} subtitle={act.pitch} />
      <p className="gm-note">For the game master only. Four scenarios, 14 to 15 hours of play.</p>

      <BookSection title="Overview">
        <p>
          The characters have the map to the Hollow Brass, stolen from the High Elves in Act I, but do not know how to read it. They travel to the city to have it deciphered and learn there that the Thalmor, the faction that rules the High Elves, are preparing an expedition to the same ruin.
        </p>
        <p>
          If they get there first, they discover beneath the mountain the plans for a ship capable of flying to the moon. Outside, mercenaries are waiting to take the plans from them.
        </p>
        <p>
          This act is a race against the Thalmor. Each day spent gathering information or helping someone strengthens the characters, but also gives the enemy expedition another day. Make sure the players know this and decide for themselves when to leave.
        </p>
      </BookSection>

      <BookSection title="Background">
        <p>
          The Dwemer, a people of engineers, had discovered a machine older than themselves on Masser, the great red moon: the Aetherius Pylon. In the Hollow Brass, they were building a ship to reach it and had already cut its key, a blue crystal the size of a thumb. They all disappeared at the same instant, in the middle of a working day. The key remained in the ruin, along with a metal tablet engraved with the route to the moon.
        </p>
        <p>
          <Pnj slug="archmage-vaelion-sul">Archmage Vaelion Sul</Pnj>, the main villain of the campaign, wants to use this machine. He already has a flying ship but lacks the route and the key. The Thalmor are sending an expedition to the ruin to obtain them.
        </p>
        <p>
          The Pylon should not be confused with the machine under construction near Alinor, the High Elves’ capital, which also comes up in this act. That machine is the Numidium, a metal giant. Vaelion needs both to rewrite the history of the world.
        </p>
        <p>
          By the end of the act, the characters know that the Thalmor are trying to reach the moon. They do not begin to discover why until scenario 10.
        </p>
        <BookHeading>The New Pursuers</BookHeading>
        <p>
          Justiciar Larethil, who hunted the party in Act I, has been punished for her failure. The Thalmor have handed the matter over to two more discreet agents.
        </p>
        <p>
          <Pnj slug="agent-vaelor">The spy Vaelor</Pnj>, a young High Elf with impeccable manners, is responsible for finding the escapees. He questions innkeepers and merchants, takes notes, and waits for a character to slip up and use the wrong name. If he is wounded, he withdraws and reappears later. Do not confuse him with Vaelion, his master.
        </p>
        <p>
          <Pnj slug="inquisitor-syllandil">Inquisitor Syllandil</Pnj>, a soft-spoken elf with white hair, is searching for Dwemer parts and for scholars able to read the inscriptions on them. He personally questions any characters who are arrested, then releases them and has them followed.
        </p>
      </BookSection>

      <BookSection title="Starting the Act">
        <p>
          Ten days have passed since the party left Leanwell. The characters’ wounds have healed, and the journey has been uneventful. Read or paraphrase the following text.
        </p>
        <ALire>
          <p>
            The road has widened. Carts loaded with apples and barrels roll past you, and a priest greets you from the back of his donkey. The air is mild. Behind you, the road is quiet.
          </p>
          <p>
            A peddler has been walking alongside you since this morning. He has sold you some bread and is counting out your change in his palm. Before handing it over, he looks at your wrists. “And where might you be coming from? The border?”
          </p>
        </ALire>
        <p>
          Let the players answer. The man is a genuine peddler. He wishes them a safe journey, and his curiosity has no consequences. In the city, however, the characters will hear the same question from Thalmor informants.
        </p>
        <BookHeading>Wayrest or Sentinel</BookHeading>
        <p>
          The characters chose their destination at the end of Act I. Only that city is played. The scenarios work for both and refer to the scholar as the <strong>contact</strong>. In either case, the ruin is two days’ walk away.
        </p>
        <p>
          <strong>Wayrest</strong> is a city in High Rock, a province of the Empire. The peace treaty allows the Thalmor to conduct investigations there, and the city guard is required to assist them. The contact is <Pnj slug="archivist-celinne-fairmont">Celinne Fairmont</Pnj>, an archivist whose books on the Dwemer are disappearing one after another.
        </p>
        <p>
          <strong>Sentinel</strong> is the great port of Hammerfell, the land of the Redguards. The Thalmor are banned there, and their spies pose as scholars or buyers of antiquities. The contact is <Pnj slug="factor-salim-jarin">Salim Jarin</Pnj>, a merchant who has seen machine parts pass through his dock declared as cauldrons.
        </p>
      </BookSection>

      <BookSection title="Course of the Act">
        <TitreScenario id="act-ii/city-of-paper-and-quiet-knives" />
        <p>
          The party enters the city under false names. The contact is in hiding and must be won over before agreeing to examine the documents. From them, the contact concludes that an enormous machine is being built near Alinor and that the path to the Hollow Brass starts at an old stone marker, Milestone Seven.
        </p>
        <p>
          The contact also mentions a secret meeting planned for the following evening. Characters who spy on it overhear Syllandil organizing the expedition to the ruin. Three shepherds sent ahead to find the entrance have not been heard from since.
        </p>
        <TitreScenario id="act-ii/quiet-work-and-sharp-teeth" />
        <p>
          No one in the city remembers where Milestone Seven stands. The contact shows the party three letters from people in the mountains who are asking for help. A hamlet is raided every night, guests at an inn are being robbed in their locked rooms, and shepherds are holding up a caravan below a pass to demand the return of three missing companions.
        </p>
        <p>
          Each of these problems leads to the milestone, and one is enough to move on. Resolving a second brings money, an item, or allies, but takes a day or two.
        </p>
        <TitreScenario id="act-ii/the-hollow-brass" />
        <p>
          The machines of the Hollow Brass still work, and every room is protected by a mechanism. A patient party that figures out how it works can pass safely. A party that forces the doors makes noise and wakes metal guardians.
        </p>
        <p>
          The unfinished hull of the ship lies at the far end of the ruin, in its workshop. There the party can take the tablet, engraved with the plans and the route, along with the engineers’ journal and the small blue crystal. The crystal powers the entire ruin. Tearing it out without first shutting down the machines forces the characters to run for the exit.
        </p>
        <TitreScenario id="act-ii/courtesy-of-steel" />
        <p>
          <Pnj slug="mercenary-captain-cassian-vel">Captain Cassian Vel</Pnj> and his mercenaries are waiting for the party outside. They are to bring the tablet and the crystal to the Thalmor. Cassian alone knows that their orders also call for killing the witnesses. He wants to avoid bloodshed, but he needs to be paid.
        </p>
        <p>
          The characters can fight, negotiate, or flee. If they lose either item, they have the night to take it back before Cassian delivers it to a Thalmor courier, at dawn, in a mountain inn.
        </p>
        <p>
          The following evening, the party rejoins its contact and shows what it has found. Only the mages of the Imperial City, the capital of the Empire, can help build such a ship. The journey takes three weeks, and Act III begins on arrival.
        </p>
      </BookSection>

      <BookSection title="What to Keep Track Of">
        <p>
          At the end of each session, record the answers to the following questions. Act III refers to them often.
        </p>
        <BookHeading>Who Has the Tablet and the Crystal?</BookHeading>
        <p>
          If the tablet is lost, the party still has the engineers’ journal, which describes the same ship, but calculating the route is harder in scenario 10. Also note whether the Thalmor have the tablet or a copy of the route. If they do, Vaelion will know where to land on the moon and will act first in the battle of scenario 14.
        </p>
        <p>
          The small crystal is aetherium, a very rare magical stone. The rest of the campaign calls it <strong>the shard</strong>, and the party must have it on the moon. If it has fallen into the hands of the Thalmor, the characters can recover it in scenario 9, in the Imperial port of Anvil.
        </p>
        <BookHeading>On What Terms Did the Party Leave Cassian?</BookHeading>
        <p>
          If the characters won him over, spared him, paid him, or struck a deal with him, Cassian comes to them in scenario 9 to ask for shelter for his two companions. If they agree, he fights at their side.
        </p>
        <p>
          If they humiliated him by taking his weapons and mules after defeating him, or if they killed one of his companions who was surrendering, he joins their enemies. In all other cases, he does not reappear.
        </p>
        <BookHeading>Did the Party Keep Its Evidence?</BookHeading>
        <p>
          In the capital, two things help convince people who are wary of the characters: the dossier, which contains the three documents stolen by Ammar, and the written order Cassian received, signed “V. S.” for Vaelion Sul.
        </p>
        <p>
          This order ends with the archmage’s motto, “The sky does not wait for empires.” The characters must know it before the end of the act, because a voice speaks it during the battle of scenario 9 and allows them to identify Vaelion. If they have not seen the order, the contact shows them a note bearing the same sentence.
        </p>
        <BookHeading>Whom Did the Party Help?</BookHeading>
        <p>
          If the characters rid the hamlet of its raiders or brought a shepherd back alive from the ruin, word of it reaches the capital before them, and the powerful are more willing to listen. If they hid Kesta, the thief from the inn, or if she lies to the Thalmor for them, the spy Silene is quicker to trust them in scenario 8.
        </p>
        <p>
          If the contact was arrested in scenario 4 because the party gave them away, Nahla, the city’s bookseller, takes their place until the end of the act. Finally, check whether the party owes a favor to <Pnj slug="riven-sloane">Riven Sloane</Pnj>, the forger from Leanwell. He comes to collect at the end of scenario 5 and asks for the name of the man who had his friend Tobin killed.
        </p>
      </BookSection>

      <BookSection title="Running This Act">
        <RuleBox title="Suspicion and Head Start" label="Rule">
          <p>
            This act uses two counters. Keep their values where the players can see them.
          </p>
          <p>
            <strong>Suspicion</strong> is used mainly in scenarios 4 and 5. It ranges from 0 to 6 and measures how much the Thalmor know about the party. It starts at 0, or at 1 if the enemy already knows the characters’ faces, and increases when they draw attention to themselves. At 6, the Thalmor move against them directly. Keep the final value: if it is 3 or higher, Cassian recognizes the characters immediately in scenario 7.
          </p>
          <p>
            <strong>Head Start</strong> is used in scenarios 5 to 7. It indicates how many days the party is ahead of the Thalmor expedition. The higher it is, the fewer mercenaries are waiting outside the ruin.
          </p>
        </RuleBox>
        <RuleBox title="Difficulty and Pacing" label="Advice">
          <p>
            The DCs in this act range from 10 to 15, and a skill can reach 6.
          </p>
          <p>
            After the flight of Act I, give the characters time to explore the city and meet its people. At first, the threat shows itself through the traces it leaves, such as an archive shelf emptied overnight or a craftsman who no longer dares to open his door.
          </p>
        </RuleBox>
        <RuleBox title="What the Characters Should Know by the End of the Act" label="Advice">
          <p>
            During the campfire scene in scenario 7, ask the players to summarize what their characters have learned, and fill in anything they have missed.
          </p>
          <ul className="mb-4 list-disc space-y-2 pl-6">
            <li>The Dwemer wanted to travel to the moon, and the Thalmor intend to do the same.</li>
            <li>The small crystal is the key to a machine located there.</li>
            <li>Another, much larger aetherium crystal is needed to make the ship fly.</li>
            <li>At the same time, the Thalmor are building an enormous machine near Alinor.</li>
          </ul>
          <p>
            Do not reveal the name of that last machine, the Numidium, yet. The characters see it walking in scenario 10.
          </p>
        </RuleBox>
      </BookSection>
    </BookPage>
  )
}
