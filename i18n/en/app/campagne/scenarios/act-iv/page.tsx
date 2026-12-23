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

export const metadata: Metadata = { title: 'Act IV. The Star Bastion' }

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
  const act = getAct('act-iv')!
  return (
    <BookPage>
      <Hero art="act-iv" eyebrow={`Act ${act.roman}`} title={act.title} subtitle={act.pitch} />
      <p className="gm-note">For the game master only. Three scenarios, three to four sessions.</p>

      <BookSection title="In short">
        <p>
          The Khajiit, the cat-folk, say that the moons have watched over them since the first day of the world. Centuries ago, a few of them went up to live on the larger one, Masser, with explorers from the Empire. Nobody ever learned what became of them. Now your characters have landed there in their turn, on a plain of red ash where there is no wind and no air.
        </p>
        <p>
          They’re looking for a very old machine, the Aetherius Pylon. Nothing else can stop the Numidium, the metal giant that is marching on the capital of the Empire at this very moment. They have one day and one night to find the machine and wake it. Their enemy, <Pnj slug="archmage-vaelion-sul">Archmage Vaelion Sul</Pnj>, took off a few hours after they did. He wants the same machine, he needs their key, and he is following their ship.
        </p>
        <p>
          Once Vaelion is beaten, the players will still have to make the hardest decision of the campaign. There are two ways to stop the giant forever, and both cost a great deal. They choose, they go home if they can, and each of them tells what became of their character a year later.
        </p>
      </BookSection>

      <BookSection title="What the players don’t know">
        <BookHeading>What the Pylon does</BookHeading>
        <p>
          In Act III, the players understood part of what’s going on. The two moons hold the world to a single history, the way a rope holds a boat to its dock, and the Numidium mixes up histories wherever it goes. It stops when Masser is visible in the sky. But the new moon begins tomorrow, and Masser won’t be seen again for three days.
        </p>
        <p>
          The Pylon controls the moons, and it can hold the giant in their place. Waking it takes a key, the small blue crystal found in the ruin in Act II, which we call “the shard.” That crystal gives the machine enough power for one night. After that, it needs a person. Someone has to sit down in a stone seat at its foot and never get up again. If they do, everything stops.
        </p>
        <BookHeading>Jazhira, left alone on the moon</BookHeading>
        <p>
          Centuries ago, some forty people came to settle on Masser with their children. There were Khajiit, to whom the moons are sacred, and Mananauts, the explorers the Empire used to send into the sky. They made their home in an observatory buried under the ash, right above the Pylon. This is the “Star Bastion” of the title.
        </p>
        <p>
          The machine gave them air. They took turns sitting in the seat, and a crystal like the shard kept the machine awake while they changed places. Then the food ran short. Half of them left to look for grain in the only ship, and the ship needed the crystal to fly. Without it, they could no longer relieve one another. Someone had to sit down and wait for them to come back, in two months’ time. The pilot, a Khajiit named Jazhira, said she didn’t mind.
        </p>
        <p>
          The ship never came back. Jazhira held on for the rest of her life, so that those who had stayed behind could breathe. Her skeleton is still in the seat, a blue shawl over its shoulders. Now a ghost, she lives in the dormitory, where she mends children’s hammocks and watches for the ship, and she doesn’t really know that she’s dead. She also has no idea that Nisha and Zaira, two little girls who left on that ship, reached Nirn alive, and that Nisha still has descendants there. The players can discover this in the closing scenes.
        </p>
        <BookHeading>What Vaelion has come for</BookHeading>
        <p>
          Vaelion taught magic. During the war against the Empire, the High Elf army asked him for his best students. He chose sixty, and four came home. They are the ones who guard him today, and they have followed him here.
        </p>
        <p>
          With the Pylon, he wants to make the world live a different history, with no Empire and no war, in which the other fifty-six would have grown old. Millions of people who were born because of the Empire would then never have existed. He knows it, and he prefers not to talk about it.
        </p>
        <p>
          When he arrives, he starts by talking. Play him as sincere, sad, and sure of himself. If your players hesitate for a moment before answering him, you’ve played him well.
        </p>
      </BookSection>

      <BookSection title="How the act begins">
        <p>
          The ship has just landed, or crashed, and everyone is still inside. Read this text before the gangway is lowered.
        </p>
        <ALire>
          <p>
            Nothing is shaking anymore. For the first time since last night, you can hear your own breathing, and everyone else’s. A cup slides off a bench. It takes so long to fall that someone has time to reach out a hand underneath it.
          </p>
          <p>
            Outside the window, the ash the ship kicked up is settling, so slowly that you can follow a single grain all the way to the ground. It’s red. Above it, the sun is shining in a black sky full of stars.
          </p>
          <p>
            Around you, people are tightening straps and checking canteens. One of you has a hand on the gangway lever, and everyone turns to look. “Shall we?” asks a voice from the back.
          </p>
        </ALire>
        <p>
          Ask each player what their character does just before the gangway comes down, then move on to scenario 13.
        </p>
      </BookSection>

      <BookSection title="The three scenarios">
        <TitreScenario id="act-iv/ash-under-a-blue-world" />
        <p>
          On Masser, you can jump three times higher than at home, and you can only breathe inside the bubble of a magic lantern that is slowly running out. The characters have to choose what they have time to visit. They find the door of the observatory under the ash and then, at the back of a dormitory, a transparent old Khajiit who asks them for news of the ship.
        </p>
        <p>
          Jazhira explains what the seat is for, and the players realize that one of them may have to stay in it. At the end, they open the shaft that leads down to the Pylon. If they go right away, they’re tired and they get there before Vaelion. If they sleep, they recover all their strength, and he catches up with them.
        </p>
        <TitreScenario id="act-iv/the-aetherius-pylon" />
        <p>
          The great battle of the campaign is fought around the machine. To wake it, the party pushes huge stone rings and adjusts the crystal in its notch. Then one of the characters lays a hand on the column and thinks, as hard as they can, of the world they know.
        </p>
        <p>
          Vaelion arrives with his guards before they’re done. He talks, then he fights to take their place. When the machine wakes, the fighting stops, and far below, the Numidium freezes with one foot raised above a village.
        </p>
        <TitreScenario id="act-iv/resolution-activation-or-failure" />
        <p>
          The giant will stay motionless until sunrise. The characters bury the dead, repair the ship, and talk with the survivors from both sides. Two allies who came with the party, the <Pnj slug="mananaut-savant-irius-quill">scholar Irius Quill</Pnj> and <Pnj slug="magister-calara-vorian">Magister Calara Vorian</Pnj>, explain the price of each solution. If one of them is dead, the other does it alone.
        </p>
        <p>
          Once the party has chosen and the return trip has been played, skip ahead a year, then give each character a short scene. Plan for a long evening.
        </p>
      </BookSection>

      <BookSection title="The possible endings">
        <p>
          There are two real solutions, and a catastrophe if nobody makes up their mind. The players must know both prices before they choose. If they discover one of them afterward, they’ll feel you tricked them.
        </p>
        <BookHeading>Destroying the machine</BookHeading>
        <p>
          Tonight, the Pylon is holding both the giant and the moons. If someone breaks it now, the giant breaks with it, for good, and everyone can go home.
        </p>
        <p>
          The moons take the shock as well. The sea, which follows them, rises and drowns entire ports. Magic weakens for years, and sick people who were being kept alive by spells die. The giant crushes the village beneath it as it falls, but the villagers have had all night to get out.
        </p>
        <p>
          It has to be done before dawn, because at sunrise the machine lets go of the giant, and breaking it would then harm only the moons. If someone sits in the seat, the party gains three days to have a few ports evacuated. After that, destroying the machine also kills whoever is sitting there.
        </p>
        <BookHeading>Leaving someone in the seat</BookHeading>
        <p>
          The machine can also be set to take the giant apart piece by piece. On Nirn, the characters’ world, people will feel almost nothing. A volunteer, whether a character or an ally, takes Jazhira’s place and stays there until they die. This person is called the keeper.
        </p>
        <p>
          If the keeper gets up, or dies with nobody to take over, the giant puts itself back together. Someone can come and relieve them, because the crystal keeps the machine awake during the switch. A few moments hardly drain it, but the night of the battle will have emptied it, and it will need a year to fill up again. And since the giant obeys whoever is in the seat, the party has to choose someone they trust.
        </p>
        <p>
          If Vaelion is alive, he volunteers. He would hold the machine very well, and he’d use it to finish what he started. If no player asks him what he intends to do, an ally asks out loud, and Vaelion doesn’t lie. Leaving him on the moon with another keeper is still dangerous. Nobody can tear a keeper out of the seat, but Vaelion could kill them and take their place.
        </p>
        <BookHeading>Letting dawn come</BookHeading>
        <p>
          If the sun rises and the party has done nothing, the giant puts its foot down and starts walking again. Three days later, the world the characters knew no longer exists. Warn the players clearly before it comes to that.
        </p>
      </BookSection>

      <BookSection title="What to dig out of your notes">
        <p>
          Reread your notes before scenario 13 and answer these five questions.
        </p>
        <BookHeading>Can the ship take off again?</BookHeading>
        <p>
          Look at Hull, which has tracked the ship’s condition since Act III. It takes at least 2 to get home. At 0 or 1, they’ll have to repair the ship or find another way off the moon.
        </p>
        <BookHeading>Who came with them?</BookHeading>
        <p>
          Each ally who goes down to the Pylon chamber helps the party once during the battle. In scenario 15, the players can also ask one of them to sit in the seat. None of them will offer.
        </p>
        <BookHeading>What will help Vaelion, or get in his way?</BookHeading>
        <p>
          Check off what happened in your game. All of it matters in scenario 14.
        </p>
        <ul className="mb-4 list-disc space-y-2 pl-6">
          <li>Larethil, the elf who attacked the prison, left the swamp free in scenario 11. She fights alongside Vaelion.</li>
          <li>Her soldiers carried off ward glass, the enchanted panes from the swamp. Vaelion’s ship fires on the chamber twice instead of once.</li>
          <li>A demon officer carved his mark on the door to the ship’s heart in scenario 12, and it’s still glowing. It guides Vaelion, and the party loses 1 round of lead.</li>
          <li>Lucan, the saboteur, was taken prisoner in scenario 11. The party therefore brought cables along, and they gain 1 round of lead if they use them to block the shaft in scenario 13.</li>
          <li>The Thalmor have the route to the moon, because the tablet was lost or copied in scenario 7, or copied by a spy in scenario 8. Vaelion acts first.</li>
        </ul>
        <BookHeading>What is each character’s anchor?</BookHeading>
        <p>
          It’s the place or person each of them looked for as they left their world in scenario 12. When a character loses their nerve and fails a Composure roll, a companion can say their anchor out loud, and the penalty goes away. During the last night, the machine may ask someone to forget theirs.
        </p>
        <BookHeading>What have they promised?</BookHeading>
        <p>
          Reread what the party promised the five powers of the capital in scenario 8, and what the characters told them about the machine in scenario 10. During the crossing, a character may also have given their name to a demon officer so that he would let the ship pass. Add whatever the party promises Jazhira. All of these people can come back in the closing scenes.
        </p>
      </BookSection>

      <BookSection title="Before the first session">
        <RuleBox title="How hard this act is" label="Rule">
          <p>
            The target number for a roll, the DC, runs from 12 to 16. A skill can go as high as 10.
          </p>
          <p>
            During the battle in scenario 14, a failed roll never undoes what the party has already accomplished on the machine. The character is hurt or loses something, and play goes on.
          </p>
        </RuleBox>
        <RuleBox title="What comes from the games" label="Canon">
          <p>
            Books found in the games say that the moons are the remains of a dead god, Lorkhan, and that the Numidium was meant to run on that god’s heart. The Mananauts and the Sunbirds, the elves’ flying ships, come from the games too.
          </p>
        </RuleBox>
        <RuleBox title="What comes from other texts" label="Apocryphal">
          <p>
            Michael Kirkbride, one of the writers of the games, has written texts on his own in which the Numidium destroys the world and the survivors take refuge on the moons. That catastrophe is called Landfall. The bad ending of the campaign comes from there.
          </p>
        </RuleBox>
        <RuleBox title="What we made up" label="Campaign invention">
          <p>
            The Pylon, the observatory, and Jazhira don’t exist in any of the games. In scenario 14, an optional scene also brings in a second giant, piloted by the hero of the game Morrowind. Players who know that game will enjoy it, and the others can do without.
          </p>
        </RuleBox>
        <RuleBox title="If you want to keep playing afterward" label="Advice">
          <p>
            The ending leaves room for another campaign. If there is a keeper on the moon, someone will have to go and replace them one day. If the machine is destroyed, children will grow up with almost no magic, under a cracked moon. At the end of the last session, ask the players which of these stories they’d like to play.
          </p>
        </RuleBox>
      </BookSection>
    </BookPage>
  )
}
