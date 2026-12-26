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

      <BookSection title="Overview">
        <p>
          The characters arrive in the Imperial City, the capital of the Empire, with the plans for a flying ship discovered in Act II. They know that the Thalmor, the faction that rules the High Elves, want to reach Masser, the great red moon. They do not know why, and they intend to get there first.
        </p>
        <p>
          The Thalmor have rebuilt the Numidium, a metal giant that no weapon can harm, and are sending it against the Empire. Only one machine, very ancient and located on Masser, is capable of stopping it. The party has three weeks to gather allies, workers, and the parts for its ship. All help comes at the price of a promise. Write down every one of them, because the party’s allies will bring them up again.
        </p>
        <p>
          The act ends with the launch of the ship and the crossing to the moon. The Empire once sent explorers there, the Mananauts, but these voyages required so much magic that it eventually gave them up. No one has left Nirn for centuries.
        </p>
      </BookSection>

      <BookSection title="Background">
        <BookHeading>The Numidium</BookHeading>
        <p>
          The Numidium is the work of the Dwemer, a people of engineers who disappeared thousands of years ago. Tiber Septim, the founder of the Empire, used it to complete his conquest of the continent, and the giant was destroyed more than two hundred years ago. Since the end of the Great War, <Pnj slug="archmage-vaelion-sul">Archmage Vaelion Sul</Pnj>, the main villain of the campaign, has been gathering its pieces near Alinor, the High Elves’ capital.
        </p>
        <p>
          Where the giant passes, a single night can unfold in two ways at once. In the morning, witnesses have contradictory memories, and all of them are telling the truth. After a few hours, the world keeps one of the two versions and forgets the other. Only the characters then remember both. Anyone who was alive only in the forgotten version is dead.
        </p>
        <BookHeading>The Influence of the Moon</BookHeading>
        <p>
          The two moons force the world to follow a single history, the way a rope holds a boat to its dock. When Masser shines in the sky, it keeps the histories from mixing, and the giant stops. The giant sets off again as soon as the moon sets or a cloud hides it. The Aetherius Pylon, the machine on Masser, controls the moons. Once awakened, it can hold the giant even when the moon is not visible.
        </p>
        <BookHeading>Vaelion’s Plan</BookHeading>
        <p>
          Vaelion taught magic and lost almost all of his students in the war against the Empire. He wants to give the world another history, one in which the Empire never existed and his students are alive. He needs both machines to do so: the giant works the world loose from its history, and the Pylon can fasten it to another. Vaelion already has a flying ship but lacks the key to the Pylon, the small blue crystal the characters found in the ruin.
        </p>
        <p>
          It is therefore in his interest for the party to reach the moon with this key and be unable to return, which is why he has placed a saboteur in the shipyard. His generals know nothing of the plan, and their army is looking for the ship in order to destroy it. The spy Vaelor, who is in on the secret, is doing what he can to slow it down.
        </p>
      </BookSection>

      <BookSection title="Starting the Act">
        <p>
          At the end of Act II, the party’s contact wrote to the mages of the capital to tell them the characters were coming. But the mages’ mail is opened at the palace, and the news spread there before the characters arrived. On the evening before they enter the city, read or paraphrase the following text.
        </p>
        <ALire>
          <p>
            The inn is full, the last one before the Imperial City. You are sharing your table with a wine merchant who delivers his barrels to the palace. He glances at the next table, then leans toward you.
          </p>
          <p>
            “I heard this from a clerk, so keep it to yourselves. They’re expecting travelers at the palace, coming from the west with the plans for a flying ship. People are already fighting over who gets to receive them.” He dips his bread in the sauce and looks at you more closely. “You’ve come from the west yourselves. You wouldn’t have run into them, would you?”
          </p>
        </ALire>
        <p>
          Let the players answer. The rumor has not yet spread beyond palace circles, and no one there is talking about the moon. Starting the next day, several of the most powerful people in the Empire will try to speak with the characters before their rivals do.
        </p>
        <BookHeading>The Five Powers of the Imperial City</BookHeading>
        <p>
          These five characters appear in scenario 8 and remain involved until the end of the campaign. Set aside a sheet of paper for each of them.
        </p>
        <ul className="mb-4 list-disc space-y-2 pl-6">
          <li><Pnj slug="legate-serena-aquilios">Legate Serena Aquilios</Pnj>, a general of the Legion, the Empire’s army, is fifty years old and receives visitors standing, in her breastplate. She is preparing for the next war against the High Elves. She lends a fort and demands regular reports.</li>
          <li><Pnj slug="councilor-vicentius-daro">Councilor Vicentius Daro</Pnj>, a round old man with pink cheeks, serves pears before any discussion. He sits on the Elder Council and is prepared to do anything to avoid a war. He demands secrecy. He is the one who had Ammar, the bookkeeper from scenario 1, locked up.</li>
          <li><Pnj slug="magister-calara-vorian">Magister Calara Vorian</Pnj>, whose cap sits crooked and whose forearms are covered in burns, is a scholar of the Synod, a major school of mages. She has studied aetherium for forty years, owns only a single grain of it, and covets the party’s small crystal.</li>
          <li><Pnj slug="whisper-agent-silene-noct">Silene Noct</Pnj> is a spy for the rival school, the College of Whispers, whose leaders deny that she exists. She receives visitors disguised as a fishmonger. She and Calara hate each other.</li>
          <li><Pnj slug="redoran-envoy-vedran-relas">Vedran Relas</Pnj>, a man of great dignity, is the envoy of one of the Great Houses of Morrowind, the land of the Dark Elves. He wants to bring his House a copy of the Dwemer journal. Serena will have the party arrested if that copy crosses the border.</li>
        </ul>
      </BookSection>

      <BookSection title="Course of the Act">
        <TitreScenario id="act-iii/the-weight-of-thrones" />
        <p>
          The party has two days to meet these five characters and choose its allies. It can come to terms with several of them or refuse them all. If it is left without a protector, however, the Elder Council, which governs the Empire, confiscates its plans.
        </p>
        <p>
          The party then moves into a secluded fortress, built over a cellar large enough to hold a ship. The rest of the campaign calls it <strong>the bastion</strong>. An old Dwemer hull, very similar to the one in the plans, also turns up in an Imperial shed, where it had been gathering dust for two centuries.
        </p>
        <TitreScenario id="act-iii/storm-over-cyrodiil" />
        <p>
          In order to fly, the ship needs a large aetherium stone. Customs officers in Anvil, a port in the west, have confiscated one from the Thalmor without knowing what it was. The party is staying in the port, waiting for the stone to be handed over, when the High Elf fleet appears on the horizon.
        </p>
        <p>
          During the battle, Vaelion’s voice rises from the water and calls on the townspeople to surrender. Thieves make off with the stone at the very moment forty people become trapped in a burning building, and the characters must choose where to run. They leave with the stone in any case, but it may be cracked.
        </p>
        <p>
          That evening, Serena allows them to take it on one condition. Her secretary, <Pnj slug="aide-caeso-vibius">Caeso Vibius</Pnj>, will move into the bastion to hire the workers and will report to her on everything that happens there.
        </p>
        <TitreScenario id="act-iii/the-rumor-of-walk-brass" />
        <p>
          On the way back, the Numidium passes close to the inn where the characters are sleeping. In the morning, half of them remember seeing a woman die during the night, and the other half remember playing cards with her until dawn. The world will keep only the night they decide to tell together, and each has a cost.
        </p>
        <p>
          At the bastion, the party meets <Pnj slug="mananaut-savant-irius-quill">Irius Quill</Pnj>, a scholar who has studied the Mananauts for twenty years without ever leaving the ground. With his help, the characters come to understand that the moon stops the giant and that they must wake the Pylon. The date of departure is set.
        </p>
        <TitreScenario id="act-iii/dawn-of-cyrodiil" />
        <p>
          The ship, now named the Hope of Cyrodiil, is still missing three parts. The party goes to find them in an old army depot, a haunted library, and a distant swamp. In the swamp, it comes face to face with <Pnj slug="justiciar-larethil">Justiciar Larethil</Pnj>, who attacked the prison.
        </p>
        <p>
          Whenever the party is away, <Pnj slug="saboteur-lucan-meroval">Lucan Meroval</Pnj>, an employee well liked by the entire shipyard, secretly damages the ship. On returning from each journey, the characters can discover a clue that points to him.
        </p>
        <TitreScenario id="act-iii/course-to-the-stars" />
        <p>
          The Hope takes off in the middle of a storm and spends a night crossing the Void, the dark expanse between Nirn and its moons. There, the song of the large stone attracts Daedra, the demons of that world, and they come aboard. Someone must also go outside, at the end of a rope, to repair the hull.
        </p>
        <p>
          In the morning, the ship reaches Masser. If it is in good enough condition, it lands. Otherwise, it crashes, and the characters come out of the wreck alive. Act IV begins when they lower the gangplank.
        </p>
      </BookSection>

      <BookSection title="The Date of Departure">
        <p>
          In scenario 10, Irius explains to the characters why the departure can be neither moved up nor postponed. The following information will help you answer the players’ questions.
        </p>
        <p>
          Once a month, at the new moon, Masser is invisible for three days. Nothing will stop the giant then. It will walk for three days and three nights without a break and will tangle so many histories together that the characters’ world will cease to exist. This did not happen the month before, because the Thalmor had only just completed the giant at the time of the battle of Anvil. This new moon is therefore the first.
        </p>
        <p>
          In addition, a ship can climb to Masser on only one evening each month, when the small moon, Secunda, passes directly in front of the large one. This month, that evening falls two days before the new moon. The party leaves on that date no matter what, and its choices determine the condition of the ship.
        </p>
        <p>
          The return trip does not depend on any date. Nirn, which is far larger than its moons, pulls the ship toward it, and the ship has only to let itself descend.
        </p>
      </BookSection>

      <BookSection title="What to Keep Track Of">
        <BookHeading>What Promises Has the Party Made?</BookHeading>
        <p>
          On the sheet for each of the five powers, write down what they provide, what the party promised them, and what would break the agreement. As long as the agreement holds, the ally supports the shipyard. If it is broken, the ally withdraws, along with their workers.
        </p>
        <p>
          In scenario 10, the allies also say what they want done with the machine after the victory. Some want to destroy it, others to keep it. Write down the players’ exact answer, because they will be reminded of it in scenario 15.
        </p>
        <BookHeading>What Condition Is the Ship In?</BookHeading>
        <p>
          The ship’s condition is measured by its Hull, described below. If the Hull is too low on arrival, the ship crashes on the moon and the characters’ return is in jeopardy.
        </p>
        <BookHeading>Who Is Coming Aboard?</BookHeading>
        <p>
          Calara, Silene, and the artificer <Pnj slug="master-artificer-helvion-sarn">Helvion Sarn</Pnj>, who repaired the ship, make the voyage in all cases. Irius comes aboard if he survived an accident in scenario 11, and Vedran does so if he is still the party’s ally. All of them can provide help on the moon.
        </p>
        <BookHeading>What Is Each Character’s Anchor?</BookHeading>
        <p>
          Just after the launch, in scenario 12, ask each player what place or person their character looks for as they leave Nirn. This is the character’s <strong>anchor</strong>. Write it down, because it is used until the final session.
        </p>
        <BookHeading>What Advantages Does the Enemy Have?</BookHeading>
        <p>
          Three events in this act influence the final battle: Larethil’s escape and the capture of the enchanted glass by her soldiers, in scenario 11, and the mark left on the ship by a demon, in scenario 12. Their effects are described in the introduction to <Link href={scenarioHref('act-iv')}>Act IV</Link>.
        </p>
      </BookSection>

      <BookSection title="Running This Act">
        <RuleBox title="The Ship’s Hull" label="Rule">
          <p>
            Hull measures how sturdy the ship is. It starts at 6. Any damage the ship suffers is a fault, which costs it 1 point. Before takeoff, Hull never drops below 2.
          </p>
          <p>
            The ship can have up to three faults at the very start of scenario 11. Count one for each of the following situations:
          </p>
          <ul className="mb-4 list-disc space-y-2 pl-6">
            <li>the party refused every alliance in scenario 8;</li>
            <li>the stone from Anvil is cracked;</li>
            <li>craftspeople left with the fleet in scenario 10.</li>
          </ul>
          <p>
            Each act of sabotage that goes unnoticed then adds another. On arrival, the ship needs a Hull of at least 2 to land without damage and be able to leave again.
          </p>
        </RuleBox>
        <RuleBox title="The Thalmor Army" label="Rule">
          <p>
            From scenario 10 onward, a Thalmor army is searching for the shipyard. Track its progress with an eight-segment clock, placed where everyone can see it. When the party loses time or leaves a trail, mark a segment. Always tell the players the cost of a decision before they make it.
          </p>
          <p>
            Scenario 10 cannot mark more than two segments. In scenario 11, the three journeys alone cost five. Certain choices change this count:
          </p>
          <ul className="mb-4 list-disc space-y-2 pl-6">
            <li>if the party keeps the letter carried by Livia, a courier in scenario 10 who was delivering a report on the army, the clock has nine segments instead of eight;</li>
            <li>at the start of scenario 11, erase one segment if the party still has at least two allies;</li>
            <li>at the same time, mark one segment if the party has fallen out with the owner of the bastion.</li>
          </ul>
          <p>
            When every segment is marked, the army surrounds the bastion. The ship takes an additional fault and lifts off under a hail of arrows. If the party sent the Empire’s fleet to attack Alinor in scenario 10, the army has gone home to defend its capital and nothing happens.
          </p>
        </RuleBox>
        <RuleBox title="The Shard and the Heart" label="Reminder">
          <p>
            Make sure the players can tell the two blue stones apart. <strong>The shard</strong>, the size of a thumb, comes from the ruin in Act II and serves as the key to the Pylon. <strong>The heart</strong>, the large stone from Anvil, is installed in the middle of the ship and makes it fly. When the two stones are brought close together, they begin to sing, the shard on a higher note.
          </p>
        </RuleBox>
        <RuleBox title="The Bastion and the Giant" label="Advice">
          <p>
            The bastion is the party’s first home. Let the players give it a name, choose their rooms, and get to know the people who live there, such as the cook. The more attached they become to the place, the more the sabotage will affect them.
          </p>
          <p>
            Never show the Numidium in its entirety. In scenario 8, a witness reports that a patrol caught sight of a metal arm in the mist. In scenario 10, the characters make out a foot in the river, then a knee.
          </p>
        </RuleBox>
        <RuleBox title="Difficulty and Advancement" label="Rule">
          <p>
            The DCs in this act range from 12 to 16, and a skill can reach 8. At the end of scenario 12, which concludes the act, each character gains +1 in one additional skill.
          </p>
        </RuleBox>
      </BookSection>
    </BookPage>
  )
}
