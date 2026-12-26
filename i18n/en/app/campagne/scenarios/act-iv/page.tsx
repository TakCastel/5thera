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

      <BookSection title="Overview">
        <p>
          The characters have just reached Masser, the great red moon, a plain of ash without air or wind. They are looking for the Aetherius Pylon, a very ancient machine and the only thing that can stop the Numidium, the metal giant marching on the capital of the Empire.
        </p>
        <p>
          They have one day and one night to find it and wake it. <Pnj slug="archmage-vaelion-sul">Archmage Vaelion Sul</Pnj>, the main villain of the campaign, took off a few hours after them and is following their ship. He wants the same machine, but he needs the key the party is carrying.
        </p>
        <p>
          Once Vaelion is defeated, the party must choose between two ways of stopping the giant for good, both of which carry a very high price. The campaign concludes with the characters’ return, if it is possible, and an epilogue set one year later.
        </p>
      </BookSection>

      <BookSection title="Background">
        <BookHeading>The Pylon</BookHeading>
        <p>
          In Act III, the characters learned that the two moons keep the world in a single history, the way a rope holds a boat to its dock, and that the Numidium tangles histories together as it passes. The giant stops when Masser is visible. The new moon, however, begins the next day, and Masser will be gone from the sky for three days.
        </p>
        <p>
          The Pylon controls the moons and can hold the giant in their place. Its key is the shard, the small blue crystal found in the ruin in Act II, which is enough to power it for one night. After that, the machine works only as long as someone remains in the stone seat at its base. If that person stands up, everything stops.
        </p>
        <BookHeading>The Observatory and Jazhira</BookHeading>
        <p>
          Centuries ago, about forty people settled on Masser with their children. Among them were Khajiit, the catlike people who hold the moons sacred, and Mananauts, the explorers the Empire sent into the sky. No one on Nirn ever learned what became of them. They lived in an observatory buried under the ash, directly above the Pylon. This is the “Star Bastion” that gives the act its title.
        </p>
        <p>
          The machine supplied them with air. The inhabitants took turns in the seat, and a crystal similar to the shard kept the machine awake while they changed places. When food ran short, half of them left to find grain aboard the only ship. But the ship needed the crystal to fly, and without the crystal, no one could be relieved. Someone had to occupy the seat without a break until the others came back, two months later. The pilot, a Khajiit named Jazhira, volunteered.
        </p>
        <p>
          The ship never returned, and Jazhira stayed in the seat for the rest of her life so that the others could breathe. Her skeleton is still there, a blue shawl around its shoulders. Her ghost haunts the dormitory, where it mends children’s hammocks and watches for the ship, not fully aware that she is dead.
        </p>
        <p>
          Jazhira does not know that Nisha and Zaira, two little girls who left aboard that ship, reached Nirn alive, and that Nisha still has descendants there. The characters can discover this during the epilogue.
        </p>
        <BookHeading>Vaelion’s Intentions</BookHeading>
        <p>
          Vaelion taught magic. During the war against the Empire, the High Elf army asked him for his best students. He chose sixty, of whom only four came back. Today they are his guards, and they have accompanied him to the moon.
        </p>
        <p>
          He wants to use the Pylon to impose another history on the world, one without the Empire and without the war, in which the other fifty-six would still be alive. Millions of people who owe their birth to the Empire would then never have existed. He knows this and prefers not to speak of it.
        </p>
        <p>
          When he arrives, he first tries to persuade the characters. Play him as a sincere, sorrowful, and self-assured man whose arguments deserve serious thought.
        </p>
      </BookSection>

      <BookSection title="Starting the Act">
        <p>
          The ship has just landed or crashed, and everyone aboard is still inside. Read or paraphrase the following text.
        </p>
        <ALire>
          <p>
            The shaking has stopped. For the first time since yesterday, you can hear yourselves breathe. A cup slides off a bench and falls so slowly that someone has time to put a hand out beneath it.
          </p>
          <p>
            Beyond the window, the red ash kicked up by the ship settles grain by grain. The sun shines in a black sky full of stars. Around you, people are tightening straps and checking waterskins. “Shall we?” asks a voice near the gangplank lever.
          </p>
        </ALire>
        <p>
          Ask each player what their character does before the gangplank opens, then continue with scenario 13.
        </p>
      </BookSection>

      <BookSection title="Course of the Act">
        <TitreScenario id="act-iv/ash-under-a-blue-world" />
        <p>
          On Masser, the characters can jump three times as high as on Nirn, and they can breathe only inside the bubble cast by a magic lantern whose supply of air slowly runs down. They must therefore choose which places they have time to visit. Beneath the ash, they find the entrance to the observatory, then the ghost of Jazhira, who asks them for news of the ship.
        </p>
        <p>
          When they learn from her what the seat is for, they realize that one of them may have to stay in it. At the end of the scenario, they open the shaft that leads down to the Pylon. If they descend at once, they are tired but arrive ahead of Vaelion. If they rest, they recover all their strength, but Vaelion catches up with them.
        </p>
        <TitreScenario id="act-iv/the-aetherius-pylon" />
        <p>
          The final battle of the campaign takes place around the machine. To wake it, the party must push great stone rings into position and set the crystal in its notch. A character then places a hand on the column and concentrates on the world they know.
        </p>
        <p>
          Vaelion and his guards arrive before the work is finished. The archmage tries to persuade the characters to let him have the machine, then fights to take it. The battle ends when it awakens. Far away, on Nirn, the Numidium freezes with one foot raised above a village.
        </p>
        <TitreScenario id="act-iv/resolution-activation-or-failure" />
        <p>
          The giant stays motionless until sunrise. The party therefore has the night to bury the dead, repair the ship, and talk with the survivors on both sides. Two allies who came with the party, <Pnj slug="mananaut-savant-irius-quill">the scholar Irius Quill</Pnj> and <Pnj slug="magister-calara-vorian">Magister Calara Vorian</Pnj>, explain the price of each solution. If one of them is dead, the other does so alone.
        </p>
        <p>
          Once the decision has been made and the return voyage has been played, move on to the epilogue, one year later, and give each character a short scene. Plan for a long session.
        </p>
      </BookSection>

      <BookSection title="Possible Endings">
        <p>
          The campaign offers two solutions, and it ends in catastrophe if the party chooses neither. The players must know the price of each before they decide.
        </p>
        <BookHeading>Destroying the Machine</BookHeading>
        <p>
          During this night, the Pylon is holding both the giant and the moons. Destroying it breaks the giant for good, and all the characters can go home.
        </p>
        <p>
          The moons also suffer the shock. The sea, which follows their movements, swallows entire ports. Magic weakens for years, and sick people who were being kept alive by spells die. As it falls, the giant crushes the village beneath its foot, whose inhabitants have had the night to leave.
        </p>
        <p>
          It must be destroyed before dawn. At sunrise, the machine releases the giant, and destroying it would then affect only the moons. If someone agrees to take the seat, the party gains three days to have a few ports evacuated. On the third day, that person can still leave the moon through a portal while a companion destroys the machine. Any later, the destruction would kill them.
        </p>
        <BookHeading>Appointing a Keeper</BookHeading>
        <p>
          The machine can also be set to take the giant apart piece by piece, with almost no effect on Nirn. A volunteer, either a character or an ally, then takes Jazhira’s place and remains there until death. This person becomes the keeper.
        </p>
        <p>
          If the keeper stands up, or dies without a successor, the giant rebuilds itself. Someone else can take the keeper’s place, but not for a year. During the exchange, the crystal is what keeps the machine awake. The night of the battle will have drained it, and it takes a year to recharge. Since the giant obeys whoever is in the seat, the party must choose someone it trusts.
        </p>
        <p>
          If Vaelion is alive, he volunteers. He would fill the role perfectly, but he would use it to complete his work. If no player asks him about his intentions, an ally does so aloud, and Vaelion does not lie. Leaving him on the moon with another keeper is still dangerous. No one can tear a keeper from the seat, but Vaelion could kill the keeper and take their place.
        </p>
        <BookHeading>Making No Decision</BookHeading>
        <p>
          If the sun rises before the party has acted, the giant starts walking again. Three days later, the world the characters knew no longer exists. Before it comes to this, give the players a clear warning.
        </p>
      </BookSection>

      <BookSection title="Information to Gather">
        <p>
          Before scenario 13, reread your notes and answer the following five questions.
        </p>
        <BookHeading>Can the Ship Take Off Again?</BookHeading>
        <p>
          The return trip requires a Hull of at least 2. If it is 0 or 1, the party will have to repair the ship or find another way off the moon.
        </p>
        <BookHeading>Who Is with the Party?</BookHeading>
        <p>
          Each ally who goes down to the Pylon chamber helps the party once during the battle. In scenario 15, the characters can also ask one of them to become the keeper. None of them offers unprompted.
        </p>
        <BookHeading>Which Events Influence the Final Battle?</BookHeading>
        <p>
          Note which of these events took place in your game. All of them have an effect in scenario 14.
        </p>
        <div className="table-wrap">
          <table className="stat-table">
            <thead>
              <tr>
                <th>Event</th>
                <th>Effect</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Larethil, the Justiciar who attacked the prison, left the swamp a free woman in scenario 11.</td>
                <td>She fights alongside Vaelion.</td>
              </tr>
              <tr>
                <td>Her soldiers got away with the ward glass, the enchanted panes from the swamp.</td>
                <td>Vaelion’s ship fires on the chamber twice instead of once.</td>
              </tr>
              <tr>
                <td>The mark carved by a demon officer on the door to the ship’s heart, in scenario 12, is still glowing.</td>
                <td>It guides Vaelion. The party loses 1 round of lead.</td>
              </tr>
              <tr>
                <td>Lucan, the saboteur, was taken prisoner in scenario 11.</td>
                <td>The party has brought cables along. If it uses them to block the shaft in scenario 13, it gains 1 round of lead.</td>
              </tr>
              <tr>
                <td>The Thalmor know the route to the moon, because the tablet was lost or copied in scenario 7, or copied by a spy in scenario 8.</td>
                <td>Vaelion and his guards act before the characters in the first round.</td>
              </tr>
            </tbody>
          </table>
        </div>
        <BookHeading>What Is Each Character’s Anchor?</BookHeading>
        <p>
          The anchor is the place or person each character looked for while leaving Nirn, in scenario 12. When a character fails a Composure roll, a companion can name that character’s anchor aloud, which cancels the penalty. During the final night, the machine may require someone to forget theirs.
        </p>
        <BookHeading>What Promises Has the Party Made?</BookHeading>
        <p>
          Go back over the promises made to the five powers of the capital in scenario 8, and what the party told them about the machine in scenario 10. During the crossing, a character may also have given their name to a demon officer so that he would not mark the ship. Add whatever the party promises Jazhira. All of these people may reappear in the epilogue.
        </p>
      </BookSection>

      <BookSection title="Running This Act">
        <RuleBox title="Difficulty" label="Rule">
          <p>
            The DCs in this act range from 12 to 16, and a skill can reach 10.
          </p>
          <p>
            During the battle in scenario 14, a failed roll never undoes progress already made on the machine. The character is wounded or loses something, and the action continues.
          </p>
        </RuleBox>
        <RuleBox title="Elements from the Games" label="Canon">
          <p>
            According to books found in the games, the moons are the remains of a dead god, Lorkhan, whose heart was meant to power the Numidium. The Mananauts and the Sunbirds, the elves’ flying ships, also come from the games.
          </p>
        </RuleBox>
        <RuleBox title="Elements from Related Texts" label="Apocryphal">
          <p>
            Michael Kirkbride, one of the writers of the games, has written texts outside them in which the Numidium destroys the world and the survivors take refuge on the moons. This catastrophe, called Landfall, inspired the darkest ending of the campaign.
          </p>
        </RuleBox>
        <RuleBox title="Invented Elements" label="Campaign invention">
          <p>
            The Pylon, the observatory, and Jazhira do not appear in any game. An optional scene in scenario 14 also features a second giant, piloted by the hero of the game Morrowind. It is mainly intended for players who know that game and can be omitted.
          </p>
        </RuleBox>
        <RuleBox title="Continuing the Adventure" label="Advice">
          <p>
            Either solution can serve as the starting point for a new campaign. If there is a keeper on the moon, that person will one day have to be replaced. If the machine is destroyed, a generation grows up with almost no magic, under a cracked moon. At the end of the final session, ask the players which of these situations they would like to explore.
          </p>
        </RuleBox>
      </BookSection>
    </BookPage>
  )
}
