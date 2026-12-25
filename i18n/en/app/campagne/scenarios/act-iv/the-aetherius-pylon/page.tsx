import type { Metadata } from 'next'
import Link from 'next/link'
import { Adversaires } from '@/components/Adversaires'
import { ALire } from '@/components/ALire'
import { Bilan } from '@/components/Bilan'
import { BookHeading } from '@/components/BookHeading'
import { BookSection } from '@/components/BookSection'
import { Plan } from '@/components/Plan'
import { Pnj } from '@/components/Pnj'
import { RuleBox } from '@/components/RuleBox'
import { ScenarioPage } from '@/components/ScenarioPage'

export const metadata: Metadata = { title: 'The Light of the Pylon' }

export default function Page() {
  return (
    <ScenarioPage id="act-iv/the-aetherius-pylon">
      <BookSection title="Introduction">
        <p>
          This scenario contains the final battle of the campaign. The characters descend to the bottom of a shaft sunk into Masser, the great red moon, to awaken the Aetherius Pylon. This ancient machine is the only power capable of stopping the Numidium, the metal giant that is crossing the Empire and leveling the cities in its path.
        </p>
        <p>
          The party holds the key to the Pylon, the blue crystal found in scenario 6 and known as <strong>the shard</strong>. To awaken the machine, the characters must complete three steps, each of them twice, and so fill in six boxes. Their enemy catches up with them while they work. They must then divide their efforts between the machine and the defense of whoever is operating it. Victory depends on the six boxes, and the party can win without killing its adversary.
        </p>

        <BookHeading>Background</BookHeading>
        <p>
          The archmage <Pnj slug="archmage-vaelion-sul">Vaelion Sul</Pnj>, the High Elf who rebuilt the Numidium, once taught magic in Alinor, his people’s capital. Some sixty years ago, during the war against the Empire, the army demanded his best students. He drew up a list of sixty names himself, and only four of them came back. Ever since, Vaelion has been searching for a world in which that war never took place. He has found it in a history where Tiber Septim, the founder of the current Empire, never came to power.
        </p>
        <p>
          The Khajiit, the cat-folk, claim that the moons hold the world in place, and they are right. Several histories of the world could exist at once, and the moons bind it to a single one. The Numidium weakens that bond with every step. The Pylon, for its part, controls the moons. Once awake, it tightens the bond and brings the giant to a halt. It also allows its user to choose the history to which the world is bound, which is why Vaelion covets it. Since he does not have the shard, he first tries to persuade the characters to give it to him.
        </p>
        <p>
          For now, the giant still stops whenever Masser shines in the sky. But the new moon falls tomorrow, and after that nothing will hinder the Numidium’s advance. The Pylon must be awakened tonight.
        </p>
      </BookSection>

      <BookSection title="Running the Adventure">
        <p>
          Gather your notes from scenarios 10 through 13. They determine the party’s lead over Vaelion, which allies are present, and what bonuses the characters have available. Look up the Hull of the Hope of Cyrodiil, the party’s flying ship, which has measured its condition since scenario 11. Finally, note each character’s <strong>anchor</strong>, the place or person they looked for during the takeoff in scenario 12. If you are missing an anchor, ask the player what makes their character want to go home.
        </p>

        <RuleBox title="The Party’s Lead" label="Rule">
          <p>
            The characters reach the Pylon chamber before Vaelion and have a few rounds to work without opposition. As in combat, each character has one move and one action per round. The party has a lead of <strong>1 round</strong>, modified as follows.
          </p>
          <ul className="mb-4 list-disc space-y-2 pl-6">
            <li><strong>+1</strong> if the party went down as soon as the shaft was open, without sleeping, lingering in the observatory, or returning to the ship.</li>
            <li><strong>+1</strong> if the party aligned the rings on the shaft door. The characters were able to close it behind them, and Vaelion has to force it.</li>
            <li><strong>+1</strong> if the party barred the shaft with the cables taken in scenario 11, which requires the saboteur Lucan to have been captured. Vaelion has to clear the way.</li>
            <li><strong>-1</strong> if the mark that the demon engraved in scenario 12 still glows on the door to the heart, aboard the ship. Vaelion followed its light and arrives one round sooner.</li>
          </ul>
          <p>
            If the lead is 0 or less, Vaelion arrives as soon as you have described the chamber (area 2).
          </p>
        </RuleBox>
        <RuleBox title="Bonuses Already Earned" label="Rule">
          <p>
            Write each of these bonuses on a slip of paper. At the start of the session, hand it to the appropriate player, or to the party as a whole if it is a reroll. Each slip can be used only once. A single roll can benefit from no more than one +2 bonus and one reroll, not counting Help from a companion.
          </p>
          <ul className="mb-4 list-disc space-y-2 pl-6">
            <li><strong>+2 to tune the shard,</strong> for the character chosen at the observatory’s instrument in scenario 13.</li>
            <li><strong>+2 to one Composure roll,</strong> for the character who told the truth to the ghost in the library in scenario 11, if they have not used it yet.</li>
            <li><strong>One reroll of a Composure roll,</strong> if Jazhira’s ghost taught the party her gesture against fear in scenario 13.</li>
            <li><strong>A second reroll of a Composure roll,</strong> if the party saved Livia, the Imperial courier, in scenario 10.</li>
          </ul>
        </RuleBox>
        <RuleBox title="Successes and Failures" label="Rule">
          <p>
            In this scenario, a roll is a failure only if it falls short of the DC by 5 points or more. If it falls short by 1 to 4 points, the action succeeds with a minor complication. Attacks and Defense rolls follow the usual rule and fail if they fall short by even 1 point. Other exceptions are noted in the text. See <Link href="/regles">the rules</Link> for details.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="1. The Shaft">
        <p>
          The scenario begins at the edge of the shaft, beneath the observatory. Read or paraphrase the following text.
        </p>
        <ALire>
          <p>
            Icy air rises from a circular shaft wide enough to hold a house. No stairs lead down. Three stone landings are set one below another along the wall, separated by four immense stone blades that jut from the sides. Far below, at the very bottom, a pale glow slowly swells and fades.
          </p>
        </ALire>
        <Plan id="act-iv/the-aetherius-pylon" cle="puits" />
        <p>
          The air in the shaft is breathable, and the characters no longer need their magic lantern. The bottom is forty meters down, but falls are very slow on the moon, and the characters can simply jump from one landing to the next.
        </p>

        <BookHeading>The Blades</BookHeading>
        <p>
          The blades are a trap meant for thieves, controlled by a stone wheel on the first landing. They are spinning if the alarm was raised in scenario 13, during the fight against the two dead guards in the corridor. In that case, describe their motion to the players before the characters jump. Otherwise the blades are motionless, and the descent requires no roll.
        </p>
        <p>
          To get past the spinning blades, each character makes a DC 14 Athletics roll. On a failure, the character is struck in midair, takes 1d10 damage, and tumbles the rest of the way down.
        </p>
        <p>
          A character can also jam the mechanism for good by working the wheel, which requires a DC 15 Lockpicking roll. Once stopped, the blades let everyone through, including Vaelion. On a failure, the wheel spins back and hits the character for 1d6 damage, and the blades keep turning.
        </p>
        <p>
          The party can also turn the trap against its pursuers. One character holds the wheel in place, which keeps the blades still while the others descend. That character then releases it and jumps last, with a DC 14 Athletics roll. On a failure, the character takes 1d10 damage but still reaches the bottom, and the trap works. Remind the players that the shaft is the only way out. If the blades are spinning when Vaelion comes through, they kill one of his guards.
        </p>

        <BookHeading>The Arch</BookHeading>
        <p>
          The last landing opens onto an arch carved with these words: “Here, what you say is heard.” Explain to the players what this means. In the Pylon chamber, the light grows pale at every lie, and everyone present can see it.
        </p>
      </BookSection>

      <BookSection title="2. The Pylon Chamber">
        <ALire>
          <p>
            The arch opens onto a chamber so tall that its ceiling is lost in darkness. At its center rises a column of crystal and metal, encircled by three stone rings that float at shoulder height. Six golden beams shoot out from it. Along the walls, carved moons light up one after another.
          </p>
          <p>
            A stone seat stands at the foot of the column. In it sits the skeleton of a Khajiit woman, hardly bigger than a child’s, wrapped in a blue shawl. All around her, the stone is covered with small scratches, in groups of seven.
          </p>
          <p>
            A hum fills the chamber, and a white glow brushes your faces. Little by little, the sound becomes a song.
          </p>
        </ALire>
        <p>
          Ask each player what song their character hears. The Pylon plays everyone a tune from their homeland, which the players discover when they compare their answers.
        </p>
        <Plan id="act-iv/the-aetherius-pylon" cle="salle" />
        <p>
          The chamber is thirty meters wide, and the arch on the south side is the only exit. Point out the following features to the players, as they will matter during the battle.
        </p>
        <ul className="mb-4 list-disc space-y-2 pl-6">
          <li><strong>The rings.</strong> The characters duck under them to reach the column. A ring can be pushed with a shoulder and must be stopped in front of the carved moon that matches it. One of the three is already in position, which leaves the other two to set.</li>
          <li><strong>The notch.</strong> Cut into the east side of the column and no wider than a thumb, it holds the shard. A character working at the notch has no cover.</li>
          <li><strong>The six beams.</strong> Each one comes from a glass lens fixed to the column. A character can duck under a beam without a roll, but a creature pushed into one takes 1d10 damage, which armor does not reduce.</li>
          <li><strong>The seat.</strong> It plays no part in this scenario but is central to the next one.</li>
        </ul>

        <BookHeading>The Keeper</BookHeading>
        <p>
          The skeleton is that of Jazhira, a Khajiit pilot who spent her life in this seat keeping the machine awake. She carved one scratch per day. Characters who met her ghost in the observatory recognize her shawl. If one of them brought the blanket she advised them to take, they can lay it across the skeleton’s knees without spending an action.
        </p>

        <BookHeading>Awakening the Pylon</BookHeading>
        <p>
          Draw six boxes on a sheet of paper in the center of the table, two for each of the three steps: the rings, the shard, and the mind. Then explain the following rule to the players.
        </p>
        <RuleBox title="The Six Boxes" label="Rule">
          <p>
            The Pylon awakens when all six boxes are filled. Attempting a step costs an action, and each success fills one box. The two ring boxes and the two shard boxes can be filled in any order. The two mind boxes become available only when those first four are full.
          </p>
          <div className="table-wrap">
            <table className="stat-table">
              <thead>
                <tr>
                  <th>Step</th>
                  <th>Boxes</th>
                  <th>Roll</th>
                </tr>
              </thead>
              <tbody>
                <tr><td>Push a ring</td><td>2</td><td>Athletics or Lockpicking DC 15</td></tr>
                <tr><td>Tune the shard</td><td>2</td><td>Alteration or Lore (sky or Dwemer) DC 15</td></tr>
                <tr><td>The mind</td><td>2</td><td>Composure DC 15</td></tr>
              </tbody>
            </table>
          </div>
          <p>
            <strong>One box per round.</strong> Several characters can attempt a step in the same round, but only one success counts. Boxes granted by an ally or an item are in addition to this one and are filled immediately.
          </p>
          <p>
            <strong>Result of the roll.</strong> If the roll falls short by 1 to 4 points, the step succeeds, but the character loses 1d6 Health or an item. If it falls short by 5 points or more, the box stays empty and the character suffers the effect described below for that step. A box that has been filled is never lost.
          </p>
          <p>
            <strong>The song of the Pylon.</strong> When the fourth box is filled, the column begins to sing, and the sound carries all the way to the surface. If Vaelion has not arrived yet, he sweeps aside every obstacle and enters at once, even if the party had rounds of lead remaining.
          </p>
        </RuleBox>
        <p>
          <strong>Push a ring.</strong> The ring turns with a rumble and locks in front of its moon. On a failure, it swings back sharply and throws the character into a beam for 1d10 damage. A companion standing beside the character can catch them and prevent this damage, provided that companion has not yet used their move for the round.
        </p>
        <p>
          <strong>Tune the shard.</strong> The character turns the crystal in the notch, the way one tunes a lute, until the column’s note changes. On a failure, the crystal shoots out of the notch and floats through the chamber. The next creature to act, friend or foe, can use its move to grab it. Taking it back from a guard requires a Melee Combat, Athletics, or Pickpocket roll against that guard’s Guard.
        </p>
        <p>
          <strong>The mind.</strong> The character places a hand on the column and thinks of the world they want to keep. The player describes a detail of Nirn, the characters’ world, that was seen during the campaign, and the Pylon binds the world to that history. On a failure, two versions of the memory overlap, and the character can no longer tell which one is real. They take a -2 penalty on all rolls until a companion shouts the name of their anchor to them, which does not cost an action.
        </p>

        <BookHeading>The Allies</BookHeading>
        <p>
          The allies the party brought along in scenario 13 are present in the chamber. Each of them helps once, before or during the battle, when a player asks. This help does not cost an action. The rest of the time, the allies stay under cover, and the enemies do not attack them.
        </p>
        <ul className="mb-4 list-disc space-y-2 pl-6">
          <li><strong><Pnj slug="magister-calara-vorian">Calara Vorian</Pnj>,</strong> a mage and an expert on blue crystals, fills one shard box.</li>
          <li><strong><Pnj slug="master-artificer-helvion-sarn">Helvion Sarn</Pnj>,</strong> the craftsman who built the ship, fills one ring box.</li>
          <li><strong><Pnj slug="redoran-envoy-vedran-relas">Vedran Relas</Pnj>,</strong> an envoy of the Dark Elves and a seasoned warrior, holds off one guard until the end of the fight.</li>
          <li><strong><Pnj slug="mananaut-savant-irius-quill">Irius Quill</Pnj>,</strong> the old scholar behind the voyage, has stayed on the ship and speaks through the shard. If he is alive, his advice grants a +2 bonus to one Composure roll.</li>
          <li><strong><Pnj slug="whisper-agent-silene-noct">Silene Noct</Pnj>,</strong> a spy, watches the walls. She steps in when the portal opens (area 4).</li>
        </ul>

        <BookHeading>The Rounds of Lead</BookHeading>
        <p>
          Play out the party’s lead round by round. The characters attempt steps, help each other for a +2 bonus, or take up positions for the battle. At the end of each round, fill in the box that was earned, then signal the enemy’s approach. At first, stones roll at the top of the shaft. Later, elven voices call to each other from one landing to the next.
        </p>
        <p>
          If the party had left the shard on the ship, it had to wait for it at the edge of the shaft before going down, and it loses 1 round of lead. Corvus, a young mage from the crew, brought it over in its lead casket. If he died in scenario 13, his fellow student Aude brought it instead.
        </p>
      </BookSection>

      <BookSection title="3. Vaelion’s Offer">
        <p>
          Vaelion enters when the party’s lead runs out or when the fourth box is filled. The characters may have read his name on the night of their escape, and they heard his voice above the harbor at Anvil, but they have never seen him before. If the shard has not left its casket, mention the casket instead of the blue crystal in the following text.
        </p>
        <ALire>
          <p>
            Footsteps draw closer in the shaft. An aged High Elf appears beneath the arch, so tall that he has to bow his head. He is thin, his white hair is tied at the nape of his neck, and ash has blackened the hem of his ivory robe. Guards follow him in and spread out in front of the exit.
          </p>
          <p>
            At first he looks only at the column, following it from its base to the point where it vanishes into the dark, one hand resting on the wall. Then his gaze moves down to the blue crystal. With a gesture, he halts his guards.
          </p>
        </ALire>
        <p>
          Vaelion has studied this place for eleven years and has had people searching everywhere for the shard. He thanks the characters for bringing it to him and suggests that they talk. His offer is sincere, and he is exhausted from keeping his ship aloft by his magic alone.
        </p>
        <p>
          The conversation also serves his interests. The rings and the shard have to be set before the mind, so the party is doing part of his work for him. He reserves the last step for himself, however, since it decides the history of the world, and he attacks anyone who places a hand on the column.
        </p>

        <BookHeading>The Escort</BookHeading>
        <p>
          Three guards accompany the archmage. They are former students who came back from the war. The fourth survivor has remained aboard their ship, the Sunbird, to keep it in the air. If the blades in the shaft were spinning, they killed a guard named Nirya, and there is blood on Vaelion’s sleeve. The archmage wants the characters to know the dead woman’s name. “She was called Nirya. She was one of those who came back from the war.”
        </p>
        <p>
          If <Pnj slug="justiciar-larethil">Justiciar Larethil</Pnj>, who commanded the assault on Fort Breakstone in scenario 1, walked free from the marsh in scenario 11, she replaces one of the guards, who waits on the ship. The characters recognize her by the way she adjusts her gloves as she studies them.
        </p>

        <BookHeading>The Discussion</BookHeading>
        <p>
          The discussion is played without rolls, except for those given below. Vaelion states his goal from the outset: a world where Tiber Septim dies unknown, where the Empire does not exist, and where the war never broke out. His students would be alive there, and perhaps the dead whom the characters mourn would be too. He listens to every argument with a teacher’s attention and answers it frankly.
        </p>
        <ul className="mb-4 list-disc space-y-2 pl-6">
          <li><strong>The destroyed cities.</strong> He admits that he had them crushed, along with many villages. He maintains that all of them will be intact in the new world, where no one will ever have heard of him.</li>
          <li><strong>An Empire at peace.</strong> He does not believe in it. Tiber Septim took Alinor in less than an hour with this same giant, and Vaelion refuses to trust his heirs.</li>
          <li><strong>The right to decide for everyone.</strong> He answers with a question. “If you could see someone you have lost again tonight, whose permission would you ask?”</li>
          <li><strong>The people who will never be born.</strong> He knows that without the Empire, millions of parents would never meet. He replies that these people will not suffer, since they will never have existed.</li>
          <li><strong>The birth of his sixty students.</strong> He has avoided this question for eleven years, and at first he finds nothing to say. In the end he admits that he does not know whether his students will be born. The light stays bright, and his guards turn to look at him.</li>
        </ul>
        <p>
          However long it lasts at the table, this entire scene takes up only one round, including the offer and Larethil’s doubts described below. One character leads the conversation while each of the others has their action. They can continue setting the rings and the shard under the usual rules. Vaelion notices and lets them proceed. If the Pylon begins to sing, he smiles and finishes his sentence.
        </p>
        <p>
          The character who is speaking can prolong the discussion by succeeding on a DC 16 Speech roll, which gives the party one additional round. They gain a +2 bonus if they raised the subject of the people who will never be born, or if they seriously threaten to break the shard. If they are bluffing, the light grows pale and the bonus is lost. On a failure, Vaelion loses patience and combat begins at the end of the round.
        </p>
        <p>
          If a character places a hand on the column, Vaelion breaks off and combat begins immediately. It also begins if the party attacks first. Vaelion was expecting this: no one is surprised, and the characters lose that round of work.
        </p>

        <BookHeading>Another Life</BookHeading>
        <p>
          Vaelion then turns to the character who has the most to regain. Choose the one who had a vision in the greenhouse in scenario 13, and describe the home in the player’s own words. If no one had a vision, pick a character whose past is well established and imagine their life without prison.
        </p>
        <p>
          The white glow settles on that character’s face, and an image visible to everyone forms above the rings. It shows their home, a table set for a meal, and their family gathered around them. The character is a little older there than they are now. Vaelion explains that in that world, no one ever came to arrest them. “Give me the key and step back. You will sleep in your own home tonight.”
        </p>
        <p>
          Point out to the players that the light stays bright, which means Vaelion is telling the truth. If the character asks whether they will be born in a world without the Empire, the archmage shows them the place they occupy at the table. Only the player concerned responds to this offer. Write down their answer word for word, as you will read it back to them at the end of the campaign.
        </p>
        <p>
          If the character is tempted, let the party debate the matter without rolls. Vaelion needs the chamber to be empty, and a single refusal is enough to start the fight. The tempted character then chooses a side or stays out of it.
        </p>
        <p>
          If everyone accepts, warn the players that this decision ends the campaign and ask them to confirm it. If they do, Vaelion completes the settings and places his hand on the column. Each character wakes up at home, in a world without the Empire where the party never existed. Only one of them remembers the others. The players decide together which one, and that character’s player describes their first morning. The campaign ends there, and scenario 15 is not played.
        </p>

        <BookHeading>Larethil’s Doubts</BookHeading>
        <p>
          If Larethil is present, the characters can turn her away from her master. She owes her career to Vaelion and has followed him without confessing her fear to him. The Empire existed long before she was born, and she does not know whether a world without it would have a place for her or for her two sisters, who live in Alinor on her pay.
        </p>
        <p>
          She does not bring up the subject herself, but she adjusts her gloves whenever the talk turns to the people who will never be born. If a character speaks to her about it, she turns to Vaelion. “And what about me, Archmage? Will I exist in your world?” He assures her that she will, and the light grows pale throughout the chamber. “And my sisters?” she asks. He says nothing.
        </p>
        <p>
          From that point on, a character can persuade her to leave by spending an action and succeeding on a DC 15 Speech roll. She sheathes her sword and climbs back up to the observatory without looking at the archmage. On a failure, she stays out of loyalty and strikes before the other enemies when combat begins. This roll can still be attempted during the battle.
        </p>

        <BookHeading>The End of the Discussion</BookHeading>
        <p>
          Vaelion ends the conversation when he realizes that the party will not surrender the column to him. He expresses his regret, asks the characters to move away from the machine, and gives them time to step back. He then raises his hand, and his guards advance.
        </p>
      </BookSection>

      <BookSection title="4. The Battle of the Pylon">
        <p>
          Remind the players that their goal is to fill the remaining boxes while protecting those who are working. Place the characters where they were at the end of the discussion. Vaelion and his guards start at the arch.
        </p>
        <Plan id="act-iv/the-aetherius-pylon" cle="bataille" />
        <RuleBox title="Sequence of a Round" label="Rule">
          <p>
            At the start of combat, each player makes a DC 12 Perception roll as usual. Characters who succeed are fast and act before the enemies. The others are slow and act after them. This order holds for the entire fight. Keep track of the rounds with a die placed near the sheet with the six boxes. Each round has five stages.
          </p>
          <ol className="mb-4 list-decimal space-y-2 pl-6">
            <li><strong>Announcement.</strong> You announce the number of the round and what the enemies visibly intend to do.</li>
            <li><strong>Fast characters.</strong> Each one has a move and an action. If a step succeeds, place a token next to its box.</li>
            <li><strong>Enemies.</strong> Vaelion acts first, followed by his guards. The events of the round, if any, occur as indicated in the “Battle Events” table.</li>
            <li><strong>Slow characters.</strong> They take their turns and can also earn the token.</li>
            <li><strong>End of the round.</strong> If the token is still in place, the box is filled. The sixth box ends the combat.</li>
          </ol>
        </RuleBox>
        <RuleBox title="Protecting Those Who Work" label="Rule">
          <p>
            A character who is wounded after succeeding on a step may lose their hold on the machine before the end of the round. They make a DC 13 Athletics roll, which fails if it falls short by even 1 point. On a failure, remove the token. A character reduced to 0 Health lets go of the machine with no roll.
          </p>
          <p>
            A companion standing beside the character who is working can cover them once per round without spending an action. The companion makes the Defense roll in their place and, on a failure, takes the damage instead.
          </p>
        </RuleBox>
        <RuleBox title="Battle Events" label="Rule">
          <div className="table-wrap">
            <table className="stat-table">
              <thead>
                <tr>
                  <th>Round</th>
                  <th>Event</th>
                </tr>
              </thead>
              <tbody>
                <tr><td>2</td><td>A portal opens immediately after the enemies’ attacks.</td></tr>
                <tr><td>4</td><td>Irius asks for a decision at the start of the round. The Sunbird fires after the enemies’ attacks.</td></tr>
                <tr><td>6</td><td>A second shot is fired under the same conditions, two rounds after the first, if the Thalmor obtained ward glass in scenario 11.</td></tr>
              </tbody>
            </table>
          </div>
          <p>
            <strong>Short battle.</strong> If the first four boxes are already full when combat begins, the portal opens in round 1 and the first shot is fired in round 2.
          </p>
          <p>
            <strong>Prepared enemies.</strong> If Vaelion knew where to land, he and his guards act before all the characters in the first round. He knew if the party used the shard to open the buried door in scenario 13, because the light could be seen from very far away. He also knew if the Thalmor, the faction that rules the High Elves, stole or copied the tablet from the Hollow Brass, on which the route is engraved.
          </p>
        </RuleBox>
        <p>
          A slow character can work in safety, since the enemies have already acted by the time their turn comes. This is a legitimate tactic. To keep the choice difficult, give slow characters other emergencies to deal with, such as a fallen companion or the portal, which opens just before their turn.
        </p>

        <RuleBox title="A Round of Battle" label="Example">
          <p>
            Three boxes are full, and the fourth is a shard box. Nadia plays Iszara, a warrior with a shield, and Chloe plays Oriane, a mage without armor. Both are fast. Bastien plays the archer Dro’zhan, who is slow. Their ally Vedran is holding off one of the three guards.
          </p>
          <p>
            <strong>Announcement.</strong> The GM announces round 1. Vaelion is looking at the notch, and two guards are running toward the machine.
          </p>
          <p>
            <strong>Fast characters.</strong> Oriane tunes the shard. Chloe rolls a 5 and adds 8, for a total of 13 against a DC of 15. The roll falls short by 2 points: the step succeeds, Oriane loses 3 Health, and the GM places a token. Iszara moves next to her and strikes the first guard to come running. Her result of 19 beats the Guard of 12, and she deals 6 damage.
          </p>
          <p>
            <strong>Enemies.</strong> Vaelion casts his first lightning bolt at Oriane. Iszara covers her and gets an 18 on Defense against an Attack of 16, which deflects the bolt. The second bolt hits Dro’zhan, who loses 5 Health. One guard attacks Iszara, who parries the blow. The other strikes Oriane for 4 damage. Iszara has already covered her this round and cannot step in again. Chloe therefore makes a DC 13 Athletics roll and gets a 14, so Oriane does not let go of the crystal.
          </p>
          <p>
            <strong>Slow characters.</strong> Dro’zhan shoots at the wounded guard. He gets a 20 against a Guard of 12 and deals 7 damage, which takes the guard out of the fight.
          </p>
          <p>
            <strong>End of the round.</strong> The token is still in place. The fourth box is filled, the Pylon begins to sing, and the mind boxes become available.
          </p>
        </RuleBox>

        <BookHeading>Vaelion’s Tactics</BookHeading>
        <p>
          Vaelion wants to drive the characters away from the column. Changing the history of the world takes time and quiet, so he has to clear the chamber before he can place his hand on it. His guards will finish the settings if necessary. He stays near the arch and casts two lightning bolts per round, at any distance, against two different targets. The first is aimed at the character who is working or, if there is none, at the last one to have touched the machine. He is always careful not to hit the column.
        </p>

        <BookHeading>The Guards’ Tactics</BookHeading>
        <p>
          The guards fight bravely in spite of their fear, because Vaelion has promised them the return of their comrades. Each round, one of them rushes toward the machine while the others attack those defending it. Larethil takes on the most dangerous opponent.
        </p>
        <p>
          Sewn into each guard’s sleeve is a piece of cloth showing part of the steps, so that the guards can finish the work if the archmage dies. Larethil does not have one. When the first guard falls, his sleeve tears and reveals the cloth covered in symbols.
        </p>
        <p>
          Reading a piece costs an action and immediately fills one ring or shard box, in addition to the one earned that round. If those four boxes are full, the cloth grants a +2 bonus to the next mind roll. Each piece can be used only once.
        </p>

        <BookHeading>Using the Beams</BookHeading>
        <p>
          A character can push an enemy into a beam with a Melee Combat or Athletics roll against the enemy’s Guard. The target takes 1d10 damage, which armor does not reduce, and loses its next turn. Vaelion can lose a turn this way only once. On a failure, the character is caught between the enemy and the beam and becomes that enemy’s next target.
        </p>
        <p>
          A character can also break a lens with a DC 15 Archery, Destruction, or Melee Combat roll. The deflected beam strikes an enemy of the player’s choice for 1d10 damage, then goes out for good.
        </p>

        <BookHeading>The Portal</BookHeading>
        <p>
          In round 2, the mages aboard the Sunbird try to send a soldier as reinforcement. The air shimmers against the north wall, frost spreads over the stone, and a portal begins to open. Silene, who spied on Vaelion for three months, recognizes this frost. She warns the party and seizes the edge of the portal with her bare hands to force it shut.
        </p>
        <p>
          Make the danger clear to the players. If no one helps Silene before the enemies next attack, she closes the portal alone and dies of cold. Slow characters can join her immediately, and fast characters at the start of the next round.
        </p>
        <p>
          Closing the portal costs an action and requires a DC 15 Athletics, Alteration, or Conjuration roll. On a success, Silene returns to cover, her hands coated in frost. On a failure, the cold drives the character back, but the others can still try within the same time limit.
        </p>
        <p>
          If Silene is not there, the same roll closes the portal. If no one manages it, the soldier steps out in the next round. He has the statistics of an archmage’s guard but no cloth in his sleeve.
        </p>

        <BookHeading>The Sunbird’s Shot</BookHeading>
        <p>
          Vaelion’s ship is hovering above the observatory. In round 4, its mages try to blast through the rock to the chamber to rescue their master. At the start of the round, Irius warns the party through the shard and offers to place the Hope of Cyrodiil in the line of fire. If he is dead, the young mage Aude speaks in his place. Remind the players of their ship’s Hull and tell them that it needs at least 2 points to make the trip home.
        </p>
        <p>
          If the party agrees, the Hope loses 2 points of Hull. A crash echoes above the chamber and a little dust falls, but no one is hurt.
        </p>
        <p>
          If the party refuses, the shot strikes the rock after the enemies’ attacks. Vaelion shouts at his mages to spare the column, but they are too far away to hear him. The ceiling holds, but chunks of it break loose. Each character must succeed on a DC 15 Athletics roll or take 1d10 damage.
        </p>
        <p>
          With 0 or 1 point of Hull, the Hope cannot take off, and the shot hits the rock. If the Thalmor carried off at least one plate of ward glass, the glass that protects flying ships, in scenario 11, the Sunbird fires a second time two rounds later. Irius then asks the same question again.
        </p>
        <RuleBox title="The Second Giant" label="Option">
          <p>
            This option is intended for players who know the game Morrowind. Its hero, the Nerevarine, faces another brass giant in it, named Akulakhan. When the shot is about to be fired, the Nerevarine can appear at the controls of this giant and ram the Sunbird. The impact shakes the chamber and prevents the shot.
          </p>
          <p>
            This is an invention of this campaign. Akulakhan is destroyed in the game, and the Nerevarine pilots it only in an unofficial text, <em>Landfall: Day One</em>.
          </p>
        </RuleBox>

        <BookHeading>The Roll Call</BookHeading>
        <p>
          When the fifth box is filled, or as soon as Vaelion is down to 24 Health, he decides to tear the shard free. He leaves the arch and walks toward the notch without protecting himself, reciting the first names of his former students one by one. His Guard drops to 13, but his Attack rises to 18. His guards, who used to answer this roll call, lower their weapons to listen, and so does Larethil.
        </p>
        <p>
          On each of his turns, Vaelion casts a single lightning bolt at the character who is working, then reaches for the crystal. Ask the players who is defending the notch. It must be a different character from the one who is working.
        </p>
        <p>
          The defender makes a single DC 18 Melee Combat, Defense, or Athletics roll, without spending their action. If the roll falls short by 1 to 4 points, the defender holds firm but loses 1d6 Health. On a failure, Vaelion seizes the crystal. He takes it with no roll if no one is guarding the notch.
        </p>
        <p>
          Taking the crystal back costs an action and requires a DC 13 Melee Combat, Athletics, or Pickpocket roll. As with an attack, this roll fails if it falls short by even 1 point. On a success, the character immediately puts the crystal back in the notch.
        </p>
        <p>
          The machine keeps running for one round without the crystal, which allows the party to earn one more box. If Vaelion still has the crystal on his next turn, the machine stops, and no more boxes can be filled until the characters recover it. The guards then regain hope and resume the fight, and from that point on they act before all the characters.
        </p>

        <BookHeading>If Vaelion Falls Before the Sixth Box</BookHeading>
        <p>
          Let the player who defeated him describe his fall. Vaelion collapses at the foot of the column, but he is still breathing. His guards, Larethil, and the Sunbird stop fighting at once. The empty boxes are filled without a roll: each player describes how their character completes one of the remaining steps, with a memory of Nirn for those of the mind. Then read the text in area 5 and continue from “The Student.”
        </p>

        <BookHeading>If the Party Flees</BookHeading>
        <p>
          If the party flees up the shaft with the shard, Vaelion lets it go. He prefers to wait beside the machine, since the giant can be stopped only tonight and the characters will have to come back with their key. They can rest for ten minutes in the observatory, once only. When they return, combat resumes in the same round, with the same boxes filled, and the enemies act first.
        </p>
        <p>
          A party that leaves the shard behind lets Vaelion choose the history of the world. Warn the players that the campaign would end there. If they leave anyway, play the ending described in “Another Life” (area 3) for a party that accepts the offer.
        </p>

        <BookHeading>If a Character Wants to Destroy the Shard</BookHeading>
        <p>
          Warn the player that the Pylon would remain asleep forever and that nothing could stop the giant anymore. If the player confirms this choice, the crystal shatters. Vaelion and his guards sit down, since no one has any reason left to fight. Scenario 15 then begins directly at “Dawn Without an Answer.”
        </p>

        <BookHeading>If the Characters Are Defeated</BookHeading>
        <p>
          If all the characters are down, Vaelion completes the settings and touches the column. He tries to think of his students, but he can hear the wounded breathing behind him, and the Pylon can no longer make sense of his wish. The white glow leaves him and settles on a character of your choice.
        </p>
        <p>
          Ask that character’s player what the character last remembers from before they lost consciousness. The Pylon binds the world to this memory, and the shock reduces Vaelion to 0 Health. Read the text in area 5: though unconscious, the chosen character perceives this scene through the Pylon. The guards, who have dropped their weapons, then revive the survivors, who come to with 1 Health. Continue from “The Student” (area 5).
        </p>
        <p>
          The chosen character receives a Wound, which cannot kill them, and will hear the Pylon’s thoughts until the end of the campaign. The party has been unconscious for hours: the clock in scenario 15 has 4 segments instead of 6.
        </p>
      </BookSection>

      <Adversaires
        liste={[
          { nom: 'Vaelion Sul', sante: 36, garde: 15, attaque: 16, degats: '1d10', note: 'Casts two lightning bolts per round, at any distance, against two different targets. At 24 Health or at the fifth box, his Guard becomes 13 and his Attack 18, and he casts only one bolt per round.' },
          { nom: 'Archmage’s Guard', nombre: 'three, or two if Larethil is present', sante: 12, garde: 12, attaque: 13, degats: '1d8', note: 'One fewer if the blades in the shaft were spinning. Each has a piece of cloth in their sleeve.' },
          { nom: 'Justiciar Larethil', sante: 22, garde: 14, attaque: 14, degats: '1d8', note: 'Two attacks per round. Present if she was free at the end of scenario 11.' }
        ]}
      />

      <BookSection title="5. The Pylon Awakens">
        <p>
          For each of the two mind boxes, ask the player to describe their character’s memory before the roll. Ask one of the character’s companions for a memory as well, since the column hears the whole chamber. If the players are short of ideas, suggest Mara-Lys’s inn or Hadring’s forge in the village of Leanwell, a market morning in the harbor at Anvil, or the character’s anchor.
        </p>
        <p>
          As soon as the sixth box is filled, the combat ends, and any characters who are down are saved. If Vaelion was still holding the crystal, it slips from his hand, and a character puts it back in the notch without a roll. Read or paraphrase the following text.
        </p>
        <ALire>
          <p>
            The column’s song narrows to a single note, so pure that you feel it in your bones. An image of Nirn unfolds above the rings and fills the chamber. It is night over Cyrodiil, and the great river draws a dark line across it.
          </p>
          <p>
            On the plain, a metal giant stands frozen, one foot suspended above the roofs of a village. Tiny lanterns dart through the streets. One of them stops moving, then lifts toward the sky. One by one, the others stop as well.
          </p>
        </ALire>

        <BookHeading>Vaelion’s Last Attempt</BookHeading>
        <p>
          The guards have dropped their weapons, but Vaelion has not given up. Three paces from the column, he goes on calling the roll and raises his hand to begin all over again. Ask the players what they do. The first character to step in succeeds without a roll, and that character’s player describes the scene up to the moment when the archmage stops struggling.
        </p>
        <p>
          If the character holds him back, Vaelion barely resists and goes on reciting names in their arms, his voice growing weaker and weaker. If the character strikes him, the old man does not defend himself and falls to his knees, one hand still reaching for the column. If the character speaks to him, Vaelion keeps walking, stops an inch from the crystal to listen, and eventually sits down on the floor, whatever words are used. If no one intervenes, he touches the column to no effect, because the Pylon has already chosen the characters’ world, and then his legs give way.
        </p>

        <BookHeading>The Student</BookHeading>
        <p>
          Vaelion’s roll call has stopped at the name Ilmiril, which he repeats without going on to the next. If a character asks him about it, he explains that she was one of his students and did not want to go to war. She came to tell him so the day before they left. “I told her the list had already been sent. It was still on my desk.” The light does not grow pale during this confession.
        </p>

        <BookHeading>Vaelion’s Fate</BookHeading>
        <p>
          The party decides what becomes of the archmage. Ask each player for their opinion before carrying out the decision, then write it down for scenario 15.
        </p>
        <p>
          If the characters choose to finish him off, one of his guards asks to hold his hand, which they can allow or refuse. The player whose character deals the blow describes the scene. If they tend to his wounds, Vaelion asks the one bandaging him why and waits for an honest answer. If they leave him where he is, he drags himself to the wall and leans back against it. His former students sit down near him without saying a word to him.
        </p>
      </BookSection>

      <BookSection title="Conclusion">
        <p>
          Once Vaelion’s fate is settled, read or paraphrase the following text.
        </p>
        <ALire>
          <p>
            The dust settles, and the column’s note still rings through the chamber. Somewhere above you, an impact shakes the rock. A second one follows, duller than the first, and a few pebbles clatter down the shaft.
          </p>
          <p>
            The image of Nirn slowly turns. To the east, a thin bright line edges the sea. In the crystal of the column, letters light up one after another: “Held until dawn.”
          </p>
        </ALire>
        <p>
          The impact came from the Sunbird. The fourth student, who had been keeping it aloft for hours, had no strength left. The ship drifted, then came down hard in the ash, an hour’s walk away. The student survived, but the Sunbird will never fly again.
        </p>
        <p>
          Irius, who has followed everything through the shard, congratulates the characters, his voice full of emotion, and asks them to read him the inscription. If they ask what it means, he explains that the shard has only enough power for one night. At dawn, the crystal will be empty and the giant will complete its step. The following night is the new moon, and Masser will disappear for three nights. The Numidium will therefore walk for three days and three nights, and there will be almost nothing left to save.
        </p>
        <p>
          Despite his injured ankle, Irius takes the second lantern and sets out to join the party. He advises the characters to tend their wounds and rest while they wait for him, since they have until dawn to find another solution. If he is dead, Calara or Helvion provides these explanations. If neither of them is there, Vaelion does so, and the light does not grow pale. If he is dead too, give the players this information yourself.
        </p>
        <p>
          If Larethil stayed with Vaelion until the end of the fight, she climbed back up the shaft while everyone was watching the image of Nirn. In the wreck of the Sunbird she finds the ship’s mages, who have also given up the fight.
        </p>
        <p>
          The scenario ends with the image of the village, where the inhabitants are beginning to load their carts beneath the giant’s foot. Scenario 15 opens in the same chamber, a few minutes later.
        </p>

        <BookHeading>Advancement</BookHeading>
        <p>
          Each character gains +1 in a skill they used during this scenario.
        </p>

        <BookHeading>Consequences</BookHeading>
        <p>
          Write down which of these events took place during the session. The following table shows how they affect the final scenario.
        </p>
        <Bilan
          lignes={[
            { fait: 'The Pylon is awake and at least one character was still standing.', change: 'The giant is motionless until dawn. The night clock has 6 segments.', quand: 'Scenario 15' },
            { fait: 'All the characters fell.', change: 'The Pylon has bound itself to the memory of one of them, but part of the night has passed. The clock has only 4 segments.', quand: 'Scenario 15' },
            { fait: 'Vaelion is alive.', change: 'He no longer fights. He offers to take the Pylon’s seat himself. This offer is a trap, because whoever sits there also commands the giant.', quand: 'Scenario 15' },
            { fait: 'Vaelion is dead.', change: 'The party finds a notebook in his sleeve that reveals the price demanded by the machine.', quand: 'Scenario 15' },
            { fait: 'Larethil left the chamber before the end of the fight.', change: 'She waits in the observatory with her sword laid in front of her and asks for a place on board.', quand: 'Scenario 15' },
            { fait: 'Larethil stayed with Vaelion and survived.', change: 'She hides in the wreck of the Sunbird and no longer fights.', quand: 'Scenario 15' },
            { fait: 'Silene died closing the portal.', change: 'She wanted to destroy the machine. Present her opinion on her behalf during the final discussion.', quand: 'Scenario 15' },
            { fait: 'The shard is destroyed or lost.', change: 'The Pylon remains asleep and the giant keeps walking.', quand: 'Scenario 15' },
            { fait: 'The Hope of Cyrodiil moved into the line of fire.', change: 'It lost 2 points of Hull per shot. If it has fewer than 2 left, the party must take the time to repair it.', quand: 'Scenario 15' },
            { fait: 'The Sunbird crashed.', change: 'Its wreck is an hour’s walk away, and its parts can be used to repair the Hope.', quand: 'Scenario 15' },
            { fait: 'The blades are still spinning in the shaft.', change: 'Reaching the wheel requires a DC 14 Athletics roll. On a failure, a blade deals 1d10 damage.', quand: 'Scenario 15' },
            { fait: 'A character refused the other life offered by Vaelion.', change: 'Their answer, recorded word for word, helps their player describe the character’s future.', quand: 'Epilogues of scenario 15' }
          ]}
        />
      </BookSection>
    </ScenarioPage>
  )
}
