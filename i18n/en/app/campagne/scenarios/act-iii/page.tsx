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

export const metadata: Metadata = { title: 'Act III. The Shadow of the Numidium' }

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
  const act = getAct('act-iii')!
  return (
    <BookPage>
      <Hero art="act-iii" eyebrow={`Act ${act.roman}`} title={act.title} subtitle={act.pitch} />
      <p className="gm-note">For the game master only. Five scenarios, or five to six sessions.</p>

      <BookSection title="In short">
        <p>
          The Empire once sent explorers to the moons, the Mananauts. Their voyages devoured so much magic that the Empire gave them up, and for centuries nobody has left the world. Your players will do it at the end of this act, aboard a ship built in their own cellar.
        </p>
        <p>
          As the act opens, they arrive in the Imperial City, the capital of the Empire, with the plans for a flying ship that they found in a ruin. They know that their enemies, the High Elves of the Thalmor, want to reach Masser, the great red moon. They don’t know why, and they want to get there first.
        </p>
        <p>
          They’ll find out the reason when they see it walking. The Thalmor have rebuilt the Numidium, a metal giant that no weapon can hurt, and are sending it against the Empire. Only a very old machine on Masser can stop it. The party needs allies, workers, and parts, and everything has to be ready in three weeks. All help is paid for with a promise. Write every one of them down, because your allies will come back to talk about them.
        </p>
      </BookSection>

      <BookSection title="What the players don’t know">
        <BookHeading>The giant that mixes up histories</BookHeading>
        <p>
          The Numidium was built by the Dwemer, a people of engineers who vanished thousands of years ago. Tiber Septim, the founder of the Empire, used it to complete his conquest of the continent. It was destroyed more than two hundred years ago, and <Pnj slug="archmage-vaelion-sul">Archmage Vaelion Sul</Pnj>, the villain of the whole campaign, has been gathering up its pieces since the end of the Great War, near Alinor, the capital of the High Elves.
        </p>
        <p>
          Wherever this giant walks, a single night can happen in two ways at once. In the morning, neighbors remember opposite things, and they’re all right. After a few hours, the world keeps one of the two versions and forgets the other, along with anyone who was only alive in that one.
        </p>
        <BookHeading>Why the moon stops it</BookHeading>
        <p>
          The two moons force the world to have a single history, the way a rope holds a boat to its dock. When Masser shines in the sky, it pulls on the rope, and the giant can’t move. As soon as the moon sets or a cloud covers it, the giant starts walking again. The machine on Masser, the Aetherius Pylon, controls the moons. If someone wakes it, it can hold the giant even when the moon is out of sight.
        </p>
        <BookHeading>What Vaelion wants to do up there</BookHeading>
        <p>
          Vaelion taught magic, and he lost almost all his students in the war against the Empire. The giant loosens the rope that ties the world to its history. The Pylon makes it possible to tie that rope somewhere else, and this is how Vaelion means to replace the history of the world with another one, where the Empire never existed and his students are alive. He already has a flying ship. What he lacks is the key to the machine, the small blue crystal the characters found in the ruin.
        </p>
        <p>
          So it suits him for the party to reach the moon with that key, and to be unable to come back. That’s why he has a saboteur at the shipyard. His generals know nothing of this plan, and their army is looking for the ship in order to destroy it. The spy Vaelor sees to it that the army is delayed.
        </p>
      </BookSection>

      <BookSection title="How the act begins">
        <p>
          At the end of Act II, the party’s contact wrote to the mages in the capital to announce their visit. The contact meant well. But the palace opens the mages’ mail, and the news had gone around every office before the characters arrived. Read this text for the last evening of their journey.
        </p>
        <ALire>
          <p>
            Tomorrow you’ll be in the Imperial City. Tonight the inn is packed, the tables have been pushed together, and you’re sharing yours with a wine merchant who has gravy on his sleeve. He delivers barrels to the palace, and he’s dying to tell somebody something.
          </p>
          <p>
            He glances at the next table, then leans in. “I got this from a clerk, so keep it to yourselves. They’re expecting travelers up there, coming from the west with the plans for a ship. A ship that flies. They’re already fighting over who gets to see them first.”
          </p>
          <p>
            He dunks his bread, then takes a better look at you. “You’re from out west, aren’t you? Didn’t happen to run into them, did you?”
          </p>
        </ALire>
        <p>
          Let the players answer him. The story hasn’t gotten out of the palace yet, and nobody there is talking about the moon. Six weeks ago, the characters were eating prison soup. Tomorrow, a legate and a councilor of the Empire will each want to speak with them before anyone else does.
        </p>
        <BookHeading>The five powers of the capital</BookHeading>
        <p>
          They come on stage in scenario 8 and stay until the end of the campaign. Take a sheet of paper for each of them.
        </p>
        <ul className="mb-4 list-disc space-y-2 pl-6">
          <li><Pnj slug="legate-serena-aquilios">Legate Serena Aquilios</Pnj> is a general in the Legion, the Empire’s army. She is fifty, she receives visitors standing up and in her cuirass, and she is waiting for the next war against the High Elves. She lends a fort and demands regular reports.</li>
          <li><Pnj slug="councilor-vicentius-daro">Councilor Vicentius Daro</Pnj> is a round old man with rosy cheeks who serves pears before any discussion. He sits on the Elder Council, he would do anything to prevent a war, and he demands secrecy. He is the one who had Ammar, the bookkeeper from scenario 1, locked up.</li>
          <li><Pnj slug="magister-calara-vorian">Magister Calara Vorian</Pnj> wears her cap crooked and has burns all over her forearms. This scholar of the Synod, a great school of mages, has studied aetherium for forty years and owns a single grain of it. The party’s small crystal makes her tremble with longing.</li>
          <li><Pnj slug="whisper-agent-silene-noct">Silene Noct</Pnj> spies for the College of Whispers, the rival school, and her own superiors swear she doesn’t exist. She receives visitors disguised as a fishwife. She and Calara can’t stand each other.</li>
          <li><Pnj slug="redoran-envoy-vedran-relas">Vedran Relas</Pnj>, the very dignified envoy of a great family from Morrowind, the land of the Dark Elves, would like to bring his family a copy of the Dwemer journal. Serena will arrest the party if that copy crosses the border.</li>
        </ul>
      </BookSection>

      <BookSection title="The five scenarios">
        <TitreScenario id="act-iii/the-weight-of-thrones" />
        <p>
          The party has two days to meet these five people and choose their allies. They can come to terms with several of them or turn them all down. But if they have no protector, the Elder Council, which runs the Empire, will take their plans.
        </p>
        <p>
          They then move into an out-of-the-way fortress, above a cellar as big as a ship. From here on, this place is called “the bastion.” In an Imperial hangar, an old Dwemer hull also turns up. It has been lying there for two centuries, and it looks a lot like the one in the plans.
        </p>
        <TitreScenario id="act-iii/storm-over-cyrodiil" />
        <p>
          To fly, the ship needs a big aetherium stone. Customs officers in Anvil, a port in the west, seized one from the Thalmor without knowing what it was. The party is waiting for it to be handed over, among the fishermen and the children of the port, when the High Elf fleet appears on the horizon.
        </p>
        <p>
          During the battle, Vaelion’s voice rises from the water and calls on the townspeople to surrender. Thieves carry off the stone, and at the same moment forty people find themselves trapped in a burning building. Whatever they choose, the characters will leave with the stone, but it may be cracked.
        </p>
        <p>
          That evening, Serena lets them take it away on one condition. Her secretary, <Pnj slug="aide-caeso-vibius">Caeso Vibius</Pnj>, will go and live at the bastion to hire the workers, and he’ll tell her everything that goes on there.
        </p>
        <TitreScenario id="act-iii/the-rumor-of-walk-brass" />
        <p>
          On the way back, the Numidium comes out of the mist in front of an inn. The next day, half of the characters have seen a woman die during the night, and the other half played cards with her until dawn. The world will keep only the version they decide to tell together, and either one will cost them something.
        </p>
        <p>
          At the bastion they meet <Pnj slug="mananaut-savant-irius-quill">Irius Quill</Pnj>, a scholar who has studied the Mananauts for twenty years without ever leaving the ground. Together they work out that the moon stops the giant, and that someone has to go and wake the Pylon. The evening of departure is set.
        </p>
        <TitreScenario id="act-iii/dawn-of-cyrodiil" />
        <p>
          The ship is now called the Hope of Cyrodiil, and it still needs three parts. The party goes to get them from an old army vault, a haunted library, and a faraway swamp, where they run into <Pnj slug="justiciar-larethil">Justiciar Larethil</Pnj> again, the elf who attacked their prison.
        </p>
        <p>
          Every time they’re away, someone secretly damages the ship. It’s <Pnj slug="saboteur-lucan-meroval">Lucan Meroval</Pnj>, an employee the whole shipyard loves. On their return from each journey, the players can find a clue that points to him.
        </p>
        <TitreScenario id="act-iii/course-to-the-stars" />
        <p>
          The Hope takes off in the middle of a storm and flies all night through the Void, the great black space between the world and its moons. Daedra, the demons of this world, hear the big stone singing and come aboard. Someone will also have to go outside on the end of a rope to repair the hull.
        </p>
        <p>
          In the morning, the ship reaches Masser. If it has held together, it lands. If it hasn’t, it crashes, and the characters climb out of the wreck alive. Act IV begins when they open the door.
        </p>
      </BookSection>

      <BookSection title="Why they can’t leave on another day">
        <p>
          Your players will ask, and Irius will answer them in scenario 10. Here is what you need to help him.
        </p>
        <p>
          Once a month, at the new moon, Masser can’t be seen at all for three days. Nothing will stop the giant then. It will walk for three days and three nights without a break, and it will mix up so many histories that the world will never find its own again. This didn’t happen the month before, because the Thalmor had only just finished the giant at the time of the battle of Anvil. This new moon will be the first.
        </p>
        <p>
          The ship can only climb to Masser on one evening each month, when the small moon, Secunda, passes right in front of the big one. This month, that’s two days before the new moon. So the party leaves that evening no matter what, and their choices decide what shape the ship is in. For the return trip, there’s no need to wait. Nirn, which is much bigger than the moons, draws the ship in, and all it has to do is let itself drop.
        </p>
      </BookSection>

      <BookSection title="What to write down for later">
        <BookHeading>What have they promised, and to whom?</BookHeading>
        <p>
          On the sheet for each of the five, write what that person gives, what the party has promised in return, and what would make them angry. As long as the agreement holds, that ally helps the shipyard. If it breaks, the ally leaves and takes their workers along.
        </p>
        <p>
          In scenario 10, the allies will also say what they want to do with the machine after the victory. Some will want to destroy it, others to keep it. Write down the players’ answer word for word, because they’ll be reminded of it in scenario 15.
        </p>
        <BookHeading>What shape is the ship in?</BookHeading>
        <p>
          The answer is a number, Hull, explained in the box further down. If it’s too low on arrival, the ship crashes on the moon, and the characters will have trouble getting home.
        </p>
        <BookHeading>Who comes aboard?</BookHeading>
        <p>
          Calara, Silene, and the artificer <Pnj slug="master-artificer-helvion-sarn">Helvion Sarn</Pnj>, who repaired the ship, come along in every case. Irius comes if he survived an accident in scenario 11, and Vedran if he is still the party’s ally. All of them can help on the moon.
        </p>
        <BookHeading>Who or what are they leaving behind?</BookHeading>
        <p>
          During the takeoff in scenario 12, ask each player what place or person their character is looking for down below. This is called their anchor. Write it down. You’ll use it right up to the last session.
        </p>
        <BookHeading>What does the enemy have to work with?</BookHeading>
        <p>
          Three facts from this act will weigh on the final battle: whether Larethil is free, whether her soldiers carried off the enchanted glass in scenario 11, and whether a demon left its mark on the ship in scenario 12. The page for Act IV has the full list, with the effects.
        </p>
      </BookSection>

      <BookSection title="Before the first session">
        <RuleBox title="The ship’s Hull" label="Rule">
          <p>
            Hull shows how sound the ship is. It starts at 6. Each time the ship is damaged, we say it has a fault, and Hull drops by 1 point. Before takeoff, it never falls below 2.
          </p>
          <p>
            The ship can have three faults before scenario 11 even begins. Count one for each of these situations:
          </p>
          <ul className="mb-4 list-disc space-y-2 pl-6">
            <li>the party turned down every alliance in scenario 8;</li>
            <li>the stone from Anvil is cracked;</li>
            <li>craftspeople left with the fleet in scenario 10.</li>
          </ul>
          <p>
            After that, every act of sabotage that nobody notices adds another. On arrival, the ship needs at least 2 points of Hull to land in one piece and be able to go home.
          </p>
        </RuleBox>
        <RuleBox title="The army looking for the bastion" label="Rule">
          <p>
            From scenario 10 on, a Thalmor army is looking for the shipyard. Draw a circle divided into eight boxes and put it on the table. This is the clock. When the party loses time or leaves a trail, check off a box, and always tell the players how many a decision is going to cost them.
          </p>
          <p>
            In scenario 10, you can’t check off more than two. In scenario 11, the three journeys take up five on their own. Some choices change the count:
          </p>
          <ul className="mb-4 list-disc space-y-2 pl-6">
            <li>if the party keeps the letter from Livia, a courier in scenario 10 who was carrying a report on the army, the clock has nine boxes instead of eight;</li>
            <li>at the start of scenario 11, erase one check mark if the party still has at least two allies;</li>
            <li>at the same time, check off one box if they’ve fallen out with the owner of the bastion.</li>
          </ul>
          <p>
            When every box is checked, the army surrounds the bastion. The ship has one more fault, and it takes off under a hail of arrows. If the party sent the Imperial fleet to attack Alinor in scenario 10, the army has gone home to defend its capital and nothing happens.
          </p>
        </RuleBox>
        <RuleBox title="The two blue stones" label="Keeping track">
          <p>
            Your players are going to mix them up, so get ahead of it. The small one, the size of a thumb, comes from the ruin in Act II. It’s called “the shard,” and it’s the key to the Pylon.
          </p>
          <p>
            The big one comes from Anvil. It’s called “the heart,” because it’s installed in the middle of the ship and makes it fly. When the two stones are brought close together, they start to sing, and the small one sings higher.
          </p>
        </RuleBox>
        <RuleBox title="Make them love the bastion, and show little of the giant" label="Advice">
          <p>
            The bastion is the party’s first home. Let the players give it a name, pick their rooms, and argue with the cook. The more attached to it they are, the angrier the sabotage will make them.
          </p>
          <p>
            The Numidium should always be bigger than what anyone can see of it. In scenario 8, someone says that a patrol caught sight of a metal arm in the mist. In scenario 10, the characters make out a foot in the river, then a knee. Let them imagine the rest.
          </p>
          <p>
            The number to reach on the dice, the DC, runs from 12 to 16, and a skill can go as high as 8. At the end of scenario 12, each character gains +1 in one more skill than usual, because the act is over.
          </p>
        </RuleBox>
      </BookSection>
    </BookPage>
  )
}
