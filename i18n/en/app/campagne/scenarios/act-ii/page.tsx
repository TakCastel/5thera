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

      <BookSection title="In short">
        <p>
          Under a mountain in the west, a ruin has been waiting thousands of years for someone to come and finish its builders’ work. It’s called the Hollow Brass. The characters have the map to it, stolen from the High Elves during their escape in Act I, and they can’t read it.
        </p>
        <p>
          So they head for the city to find a scholar. There they learn that the Thalmor, the faction that governs the High Elves, are preparing an expedition to the same ruin. If they leave first, they’ll discover the plans of a ship that can fly to the moon, deep inside the mountain. On the way out, mercenaries will be waiting to take those plans from them.
        </p>
        <p>
          This act is a race, even when the characters are sitting at the inn. Every day spent asking around or helping someone makes them stronger, and it also gives the Thalmor one more day. The players need to know this, and to decide for themselves when it’s time to go.
        </p>
      </BookSection>

      <BookSection title="What the players don’t know">
        <p>
          The Dwemer were the greatest engineers in the world. They had discovered that a machine even older than their own people, the Aetherius Pylon, lay sleeping on Masser, the great red moon. In the Hollow Brass they were building a ship to go and see it, and they had already cut its key, a blue crystal the size of a thumb. Then they all vanished at the same instant, in the middle of a working day. The key stayed in the ruin, along with a metal tablet on which they had engraved the route to the moon.
        </p>
        <p>
          <Pnj slug="archmage-vaelion-sul">Archmage Vaelion Sul</Pnj>, the villain of the whole campaign, wants to use that machine. He has a flying ship of his own. What he lacks is the route and the key, and that’s why the Thalmor are sending men under the mountain.
        </p>
        <p>
          Don’t confuse the Pylon with the other machine that comes up during this act. That one is being built near Alinor, the capital of the High Elves. It’s the Numidium, a metal giant, and Vaelion needs both of them to rewrite the history of the world.
        </p>
        <p>
          By the end of the act, the players will have understood that the Thalmor are aiming for the moon. They won’t start to learn what the elves plan to do there until scenario 10.
        </p>
        <BookHeading>Two elves have taken over the hunt</BookHeading>
        <p>
          In Act I, Justiciar Larethil chased the party with soldiers and torches. She failed, and her superiors punished her. They’ve handed the case to two men who don’t need to run.
        </p>
        <p>
          The <Pnj slug="agent-vaelor">spy Vaelor</Pnj> has to find the escapees. This very polite young High Elf makes the rounds of innkeepers and merchants, takes notes, and waits for someone to slip up over a name. If he’s wounded, he leaves, and he turns up again later. Don’t confuse him with Vaelion, his master.
        </p>
        <p>
          <Pnj slug="inquisitor-syllandil">Inquisitor Syllandil</Pnj>, white-haired and soft-spoken, is looking for Dwemer parts and for scholars who can read the inscriptions on them. If any characters get arrested, he’s the one who questions them. Then he lets them go, and has them followed.
        </p>
      </BookSection>

      <BookSection title="How the act begins">
        <p>
          Ten days have passed since the party left the village of Leanwell. Their wounds have healed, and the road has been quiet. Read this text so the players can enjoy the calm, and feel that someone is still looking for them.
        </p>
        <ALire>
          <p>
            The road is wide now, and you no longer have it to yourselves. Carts roll past you, loaded with apples and barrels. A priest waved to you from the back of his donkey. The weather is mild, and nobody is chasing you.
          </p>
          <p>
            A peddler has been walking beside you since this morning. He’s sold you bread, he’s talked about the weather, and then about his son-in-law, who’s good for nothing. He counts out your change in the palm of his hand, coin by coin. Before he gives it to you, he looks up at your wrists.
          </p>
          <p>
            “So where are you folks coming from, then? The border?”
          </p>
        </ALire>
        <p>
          Let the players answer. The man really is a peddler, and he nods and wishes them a safe journey. Nothing comes of his curiosity. But the players are going to hear the same question in the city, from Thalmor informants.
        </p>
        <BookHeading>You only play one of the two cities</BookHeading>
        <p>
          At the end of Act I, the players chose where to have their map read. The scenarios work for both cities, and they refer to the scholar as “the contact.” In both cases, the ruin is two days’ walk away.
        </p>
        <p>
          <strong>Wayrest</strong> is a city in High Rock, a province of the Empire. The peace treaty allows the Thalmor to conduct their investigations there, and the city guard has to help. The contact is <Pnj slug="archivist-celinne-fairmont">Celinne Fairmont</Pnj>, an archivist whose books on the Dwemer are disappearing one after another.
        </p>
        <p>
          <strong>Sentinel</strong> is the great port of Hammerfell, the land of the Redguards. The Thalmor are banned there, and their spies pass themselves off as scholars or antiques buyers. The contact is <Pnj slug="factor-salim-jarin">Salim Jarin</Pnj>, a merchant who has seen pieces of machinery cross his dock listed as cauldrons.
        </p>
      </BookSection>

      <BookSection title="The four scenarios">
        <TitreScenario id="act-ii/city-of-paper-and-quiet-knives" />
        <p>
          The party enters the city under false names. The contact is frightened and in hiding, and has to be won over before agreeing to read the papers. The contact then discovers that an enormous machine is being built near Alinor, the capital of the High Elves, and that the trail to the Hollow Brass starts from an old roadside marker, Milestone Seven.
        </p>
        <p>
          The contact has also heard about a secret meeting the following evening. If the characters go and listen in, they catch Syllandil organizing the expedition to the ruin. Three shepherds were sent ahead to find the way in. Nobody has heard from them since.
        </p>
        <TitreScenario id="act-ii/quiet-work-and-sharp-teeth" />
        <p>
          Nobody in the city remembers where Milestone Seven stands. So the contact shows them three letters from mountain people asking for help. A hamlet is raided every night. At an inn, guests are being robbed in their locked rooms. Below a pass, angry shepherds are blocking a caravan and demanding the return of their three missing men.
        </p>
        <p>
          Each of these jobs leads to the milestone, so one is enough to move on. If the party takes care of a second, they gain money, an item, or friends, and they lose a day or two.
        </p>
        <TitreScenario id="act-ii/the-hollow-brass" />
        <p>
          In the ruin, the lamps still light up and the machines still walk their rounds. Each room is protected by a mechanism. A patient party that figures out how it works gets through safely. A party that forces the doors makes noise, and wakes metal guardians.
        </p>
        <p>
          At the far end, the hull of the ship rests in its workshop, just as the workers left it. Three treasures surround it: the tablet with the plans and the route, the engineers’ journal, and the small blue crystal. That crystal powers the entire ruin. If someone pulls it out without shutting down the machines, everyone will have to run for the exit.
        </p>
        <TitreScenario id="act-ii/courtesy-of-steel" />
        <p>
          Outside, a polite man is waiting in the middle of the path. <Pnj slug="mercenary-captain-cassian-vel">Captain Cassian Vel</Pnj> and his mercenaries have been hired to bring the Thalmor the tablet and the crystal. They were also ordered to kill the witnesses, and Cassian is the only one who knows it. He’d like everyone to go home alive, but he needs to get paid.
        </p>
        <p>
          The players can fight, negotiate, or slip away. If they lose either of the two items, they have the night to take it back, before Cassian hands it to a Thalmor courier at dawn, in a mountain inn.
        </p>
        <p>
          The following evening, the party meets their contact around a campfire and shows what they’ve found. Building a ship like that takes the mages of the Imperial City, the capital of the Empire. The journey will take three weeks, and Act III begins when they arrive.
        </p>
      </BookSection>

      <BookSection title="What to write down for later">
        <p>
          Answer these questions at the end of each session. Act III will make heavy use of them.
        </p>
        <BookHeading>Who has the tablet and the small crystal?</BookHeading>
        <p>
          If the tablet is lost, the party still has the engineers’ journal, which describes the same ship. They’ll simply have a harder time working out the route in scenario 10. If the Thalmor have the tablet, or a copy that includes the route, write that down too. Vaelion will know where to land on the moon, and he’ll act first in the battle in scenario 14.
        </p>
        <p>
          The small crystal is made of aetherium, a very rare magical stone. The rest of the campaign calls it “the shard,” and the party absolutely must have it on the moon. If the Thalmor get away with it, the characters can take it back in scenario 9, in Anvil, an Imperial port.
        </p>
        <BookHeading>How did they part with Cassian?</BookHeading>
        <p>
          If the characters won him over, spared him, or paid him, or if they struck a deal with him, he comes back in scenario 9 to ask them for shelter for his two companions. If they agree, he’ll fight at their side.
        </p>
        <p>
          If they humiliated him by taking his weapons and mules after beating him, or if they killed one of his companions who was surrendering, he’ll be on the other side. Otherwise, he isn’t seen again.
        </p>
        <BookHeading>Do they still have their evidence?</BookHeading>
        <p>
          In the capital, they’ll have wary people to convince. Ammar’s three sheets, stolen from the Thalmor and kept in the case we call “the dossier,” will help them a lot. So will the written order that Cassian received. It’s signed “V. S.,” for Vaelion Sul.
        </p>
        <p>
          That order ends with the archmage’s favorite line: “The sky does not wait for empires.” The players must know it before the end of the act, because in scenario 9 a voice will speak it in the middle of a battle, and they’ll know who is talking. If they haven’t seen the order, the contact shows them a note with the same line on it.
        </p>
        <BookHeading>Who did they help along the way?</BookHeading>
        <p>
          If the party rid the hamlet of its raiders or brought a shepherd out of the ruin alive, the news reaches the capital before they do, and important people will be readier to listen. If they hid Kesta, the thief from the inn, or if she is lying to the Thalmor for them, the spy Silene will trust them more easily in scenario 8.
        </p>
        <p>
          Also note whether the contact was arrested in scenario 4 because the party gave them away. Nahla, the city’s bookseller, takes the contact’s place until the end of the act. Finally, check whether the party owes a favor to <Pnj slug="riven-sloane">Riven Sloane</Pnj>, the forger in Leanwell. Riven comes to collect at the end of scenario 5. He wants the name of the man who had his friend Tobin killed.
        </p>
      </BookSection>

      <BookSection title="Before the first session">
        <RuleBox title="The two counters in this act" label="Rule">
          <p>
            You’re going to keep track of two numbers. Write them on a sheet the players can see.
          </p>
          <p>
            <strong>Suspicion</strong> is mostly used in scenarios 4 and 5. It runs from 0 to 6 and measures how much the Thalmor know about the party. It starts at 0, or at 1 if the enemy already knows their faces. It goes up when the characters draw attention to themselves. At 6, the Thalmor come after them directly. Write down its final value, because at 3 or more, Cassian will recognize them at first glance in scenario 7.
          </p>
          <p>
            <strong>Head Start</strong> is used in scenarios 5 to 7. It counts how many days ahead of the Thalmor expedition the party is. The more of it they keep, the fewer mercenaries there will be outside the ruin.
          </p>
        </RuleBox>
        <RuleBox title="Let them live in the city" label="Advice">
          <p>
            In this act, the number to reach on the dice, the DC, runs from 10 to 15, and a skill can go as high as 6.
          </p>
          <p>
            After the escape in Act I, give the players time to wander around and talk to people. The danger will show in the traces it leaves: a shelf in the archives emptied overnight, or a craftsman who no longer dares open his door.
          </p>
        </RuleBox>
        <RuleBox title="What everyone should have understood by the end" label="Advice">
          <p>
            During the campfire scene in scenario 7, ask the players to go over what they’ve learned, and fill in anything they’ve missed.
          </p>
          <ul className="mb-4 list-disc space-y-2 pl-6">
            <li>The Dwemer wanted to go to the moon, and the Thalmor want to go there too.</li>
            <li>The small crystal is the key to a machine that is up there.</li>
            <li>To make the ship fly, they’ll need another aetherium crystal, a much bigger one.</li>
            <li>At the same time, the Thalmor are building an enormous machine near Alinor.</li>
          </ul>
          <p>
            Don’t give them the name of that last machine, the Numidium, just yet. They’ll see it walk in scenario 10.
          </p>
        </RuleBox>
      </BookSection>
    </BookPage>
  )
}
