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

export const metadata: Metadata = { title: 'Into the Hollow Brass' }

export default function Page() {
  return (
    <ScenarioPage id="act-ii/the-hollow-brass">
      <BookSection title="Introduction">
        <p>
          In this scenario, the characters explore the Hollow Brass, the ruin marked on the map stolen from the Thalmor. This underground shipyard was built by the Dwemer, a people of engineers who vanished in a single day thousands of years ago. Its machines still run, and puzzles protect most of its rooms.
        </p>
        <p>
          The workshop at the far end of the ruin holds an unfinished ship designed to travel to the moon. The characters can bring back its plans, which are engraved on a metal tablet, along with the builders’ journal and a small blue crystal. A party that solves the puzzles can cross the ruin unharmed. A party that forces its way through saves time, but the noise wakes the mechanical guardians, and the most dangerous of them stands between the characters and the workshop.
        </p>

        <BookHeading>Background</BookHeading>
        <p>
          The Dwemer believed that the world rested on a few notes of music, and they tried to reproduce those notes in order to command it. Their machines therefore obey sound. A sequence of three notes, played constantly by the walls, opens the entrance to the Hollow Brass. Played backward, it shuts down the entire ruin.
        </p>
        <p>
          The engineers who worked here wanted to reach Masser, the great red moon. It is the site of the Aetherius Pylon, a machine older than the Dwemer themselves, which controls both moons. Their ship required two crystals of aetherium, a very rare magical stone. The larger one, which they called the heart, was meant to lift the ship and was never installed. The smaller one is the key to the Pylon. This campaign calls it <strong>the shard</strong>. It is still in the workshop, where it powers all the machines, and it is the source of the song in the walls.
        </p>
        <p>
          Vaelion Sul, the archmage of the Thalmor, the faction that rules the High Elves, already has a flying ship. He still needs the shard and the route to Masser, which is engraved on the tablet. He plans to use the Pylon to give the world a different history, one in which the Empire never existed. During this scenario, the characters learn only that the Thalmor want to go to the moon. The journal says nothing about their reasons.
        </p>
        <p>
          Ten days ago, the Thalmor paid three shepherds from the nearby pass to explore the ruin, without telling them that they were there to test the traps. The song can be heard through the rock all over the plateau, and the shepherds knew it well enough to open the entrance. The first died in the slab corridor (area 3) and the second in the Guardroom (area 7). The third is alive, trapped in the Keeper’s room (area 6). The two bodies provide clues about the traps, and the survivor knows of a second way out.
        </p>
      </BookSection>

      <BookSection title="Running the Adventure">
        <p>
          The great shaft (area 1) leads down to the Threshold (area 2), where a trapped corridor (area 3) runs to the junction (area 4). From there, two routes lead to the giant’s gallery (area 8), the last stage before the workshop (area 9): the crawlway (area 5) and the Guardroom (area 7).
        </p>
        <Plan id="act-ii/the-hollow-brass" cle="ruine" />
        <p>
          You also need the final value of <strong>Head Start</strong>, which measures the days gained on the Thalmor in scenario 5. It determines what the characters find on the plateau and how many mercenaries will be waiting for them when they come out.
        </p>

        <RuleBox title="Noise" label="Rule">
          <p>
            <strong>Noise</strong> measures how agitated the machines are, from 0 to 3. It starts at 0. Introduce it to the players when they make their first mistake, or at the latest when the door of the Threshold opens (area 2) and a clicking sound echoes from deep inside the ruin. Track its value with a die in the middle of the table, and say only that the racket is waking something up.
          </p>
          <p>
            Noise goes up by 1 each time the characters make a mistake in a puzzle, force a door, or fight a combat that lasts more than two rounds. Within a single room, only the first mistake counts. A forced door always counts. The following effects occur when Noise reaches the value shown.
          </p>
          <ul className="mb-4 list-disc space-y-2 pl-6">
            <li><strong>Noise 1.</strong> The mechanical spider in area 6 wakes up.</li>
            <li><strong>Noise 2.</strong> The centurion in area 8, a giant mechanical soldier, wakes up.</li>
            <li><strong>Noise 3.</strong> A second centurion joins the first, and their footsteps echo through the entire ruin. Warn the players clearly that their characters cannot defeat two centurions and will have to run. The centurions never leave area 8.</li>
          </ul>
        </RuleBox>
        <RuleBox title="Puzzles" label="Rule">
          <p>
            Every puzzle comes with hints. If the players are stuck, give them the hints one at a time, in the order in which they appear in the text. If the last hint is not enough, one of the characters eventually finds the solution by trial and error, and Noise goes up by 1. Most obstacles can also be forced, at the cost indicated.
          </p>
        </RuleBox>
        <RuleBox title="Successes and Failures" label="Rule">
          <p>
            As in the previous scenarios, a roll is a failure only if it misses the DC by 5 or more. If it misses by 1 to 4, the action succeeds with a minor complication, such as a scratch or a broken tool. The details are in <Link href="/regles">the rules</Link>.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="The Night Before the Descent">
        <p>
          The scenario begins in the evening beside the old mine road, half a day’s walk from the shaft. The characters are camping there with their guide, <Pnj slug="guide-yara-stonepath">Yara Stonepath</Pnj>, a small, wiry mountain woman of about fifty who says little. Today she has been unusually quiet, even for her.
        </p>
        <p>
          If the characters ask her what is wrong, Yara admits that some very polite elves offered her far too much money to take them to the ruin. She was suspicious and turned them down. The next day, three shepherds accepted in her place. She knew about it and warned no one, and she has blamed herself ever since.
        </p>
        <p>
          If the party set out for the ruin without going back through the city, it does not yet know what the Thalmor are looking for. Yara tells them: the elves wanted an engraved tablet bearing the plans of a ship.
        </p>

        <BookHeading>The Two Moons</BookHeading>
        <p>
          Later that evening, the two moons rise together, and Secunda, the small pale moon, passes directly in front of Masser. Yara points it out and says that her mother always brought the goats in on nights like this, without ever knowing why. Yara still does the same.
        </p>
        <p>
          Draw two circles on a sheet of paper, one in front of the other, and leave it on the table. This alignment is the solution to the sphere puzzle in the workshop (area 9).
        </p>

        <RuleBox title="The Mountain That Answers" label="Strange event">
          <p>
            If a character whistles or asks for a story, Yara explains that nobody whistles on this plateau. When her grandfather was six, he whistled for his dog here, and the mountain answered him with three notes. He was found that evening with his ear to the ground, waiting for them to start again.
          </p>
          <p>
            The boy had heard the song of the shard. If a character whistles these three notes on the plateau the next day, the shaft repeats them, louder. This is harmless, and it teaches the players the tune that opens the Threshold (area 2).
          </p>
        </RuleBox>

        <BookHeading>Help Received in Scenario 5</BookHeading>
        <p>
          Remind the players of the items their characters may have been given before they left. Each item’s bonus applies only once.
        </p>
        <ul className="mb-4 list-disc space-y-2 pl-6">
          <li><strong>The brass rod.</strong> This Dwemer tool, a gift from the farmer Odran, gives a +2 bonus on one roll to open or jam a machine.</li>
          <li><strong>The Dwemer manual.</strong> Translated by Celinne, the archivist of Wayrest, it gives a +2 bonus on one Lore roll.</li>
          <li><strong>The mine survey.</strong> Lent by the bookseller Nahla if she has replaced the party’s contact in the city, it gives a +2 bonus on one Lore roll.</li>
        </ul>
      </BookSection>

      <BookSection title="1. The Great Shaft">
        <p>
          The characters reach the plateau at noon the next day. Read or paraphrase the following text.
        </p>
        <ALire>
          <p>
            The path squeezes through a gap barely wide enough for two people side by side, then opens onto a plateau of bare stone at the foot of a cliff. The wind has been blowing since morning, but here it suddenly drops. The ground sounds hollow under your feet.
          </p>
          <p>
            In the center of the plateau is a shaft wide enough to swallow a cart. Its walls are of yellow metal, gleaming, without a trace of rust, and a row of rungs runs down into the dark. Warm air rises from it, heavy with the smell of oil. Far below, a voice seems to hum three notes, stops, then hums the same three notes again.
          </p>
        </ALire>
        <p>
          There is nobody in the shaft. The walls themselves are singing. Hum the tune for the players during the descent, because they will need it to open the first door.
        </p>

        <BookHeading>Signs of the Thalmor</BookHeading>
        <p>
          The mercenaries hired by the Thalmor will arrive in the evening. Their number and the signs of their approach depend on Head Start.
        </p>
        <ul className="mb-4 list-disc space-y-2 pl-6">
          <li><strong>Head Start 2 or more.</strong> The mountain is deserted. There will be three mercenaries.</li>
          <li><strong>Head Start 1.</strong> Smoke rises from campfires far off in the valley. There will be four mercenaries.</li>
          <li><strong>Head Start 0.</strong> New ropes are already hanging in the shaft, and scouts are watching the party from the rocks. A character who succeeds on a DC 15 Perception roll spots them. They run away and cannot be caught, but they leave behind a bag containing five cups, one for each of the mercenaries on the way.</li>
        </ul>

        <BookHeading>Yara’s Rope</BookHeading>
        <p>
          Yara ties her blue rope to the ring at the top of the shaft to secure the characters, but she refuses to go down with them. She reminds them that three men went into the ruin and none of them came out.
        </p>
        <p>
          In exchange for 30 septims or a good weapon, she agrees to watch the road. If anyone approaches, she will cut the rope before she flees. The characters will then find it at the bottom of the shaft and know that someone is waiting for them. They will still be able to climb back up the rungs. If they do not pay her, Yara goes home, relieved. In that case, make it clear to the players that the rope will stay in place even if there are enemies on the plateau.
        </p>

        <BookHeading>The Descent</BookHeading>
        <p>
          The shaft is thirty meters deep, and one rung in five turns under the hand. Each character makes a DC 10 Athletics roll, with a +2 bonus if the party heard about the shaft in scenario 4 and brought its own ropes. A character who succeeds points out the bad rungs to those who follow. On a failure, the character falls until the rope stops them with a violent jerk. They take 1d6 damage, and an item from their pack smashes at the bottom.
        </p>
      </BookSection>

      <BookSection title="2. The Threshold">
        <ALire>
          <p>
            The floor is warm. On the ceiling, a lamp comes on with no flame and no sound, and lights up a round room lined entirely with yellow metal. There is not a speck of dust. Water is running through pipes behind the walls.
          </p>
          <p>
            In front of you is a smooth door with no handle and no lock. To its right, five metal bars are fixed to the wall, arranged from longest to shortest, below a vent that lets out a little steam. A mallet hangs from a chain, its handle worn hollow with use. The walls play their three notes, then fall silent.
          </p>
        </ALire>
        <Plan id="act-ii/the-hollow-brass" cle="barres" />
        <p>
          The Dwemer workers came in through this door every morning by repeating the song of the walls. The door is too thick to break down. On the corridor side it opens with an ordinary handle, so the characters will not need to play the song again on the way back.
        </p>
        <RuleBox title="The Song for the Door" label="Puzzle">
          <p>
            The walls play a low note, a high note, and a middle note, followed by a silence two breaths long. Repeat this sequence in a loop at the table, using three clearly different sounds. Each bar produces one note, and the longer the bar, the lower the note. The whole song must be repeated, including the silence.
          </p>
          <p>
            The door opens when a character strikes the longest bar, the shortest bar, and then the middle bar, and touches nothing for the next two breaths.
          </p>
          <p>
            A wrong note, or a blow struck during the silence, releases a jet of steam. The character holding the mallet takes 2 damage and Noise goes up by 1. They can try again as soon as the song resumes.
          </p>
          <p>
            Examining the bars reveals that the first, third, and fifth are more worn than the others. In addition, a character who succeeds on a DC 10 Lore (Dwemer) roll remembers that this people counted silences as notes.
          </p>
        </RuleBox>
        <p>
          The characters can bypass the door by going through the vent. Unscrewing it requires a DC 12 Lockpicking roll. One character then crawls through the scalding duct, takes 1 damage, and opens the door from the other side. On a failure, the screws break, steam fills the room, and Noise goes up by 1.
        </p>
      </BookSection>

      <BookSection title="3. The Slab Corridor">
        <ALire>
          <p>
            Small lamps come on one after another and reveal a long corridor. The floor is covered with large slabs laid in even rows. A copper band runs across it halfway along, and three of the rows are marked with a chalk cross.
          </p>
          <p>
            Near the far end, a man in a green jacket lies across the passage in a patch of dried blood, one arm stretched toward the exit. A shepherd’s staff sticks out of his pack. There are two deep cuts in the wood.
          </p>
        </ALire>
        <Plan id="act-ii/the-hollow-brass" cle="dalles" />
        <p>
          The corridor has sixteen rows, numbered from 1, right in front of the characters, to 16, at the edge of the exit. Show the drawing to the players. Four of the rows are trapped: blades shoot out of the walls at leg height when someone steps on them.
        </p>
        <RuleBox title="The Trapped Rows" label="Puzzle">
          <p>
            The crosses mark rows 3, 6, and 9. The copper band lies between rows 8 and 9, and the body is on row 11. Emphasize the copper band in your description. Every third row is trapped, but the count starts over after the band.
          </p>
          <p>
            The characters must therefore step over rows 3, 6, 11, and 14. Row 9 is safe despite its cross. Characters who know these four numbers can cross the corridor without a roll, in either direction.
          </p>
          <p>
            A character who steps on a trapped row takes 1d8 damage, and Noise goes up by 1. The blades retract immediately and are ready to strike again. If the character probes the slabs with a staff, the blades hit only the wood, but Noise still goes up by 1 the first time they snap out.
          </p>
          <p>
            To help the players, ask them why the man died on row 11 when he was marking every third row, then have them count the rows starting from the copper band. Finally, a character who succeeds on a DC 12 Perception roll notices that the trapped slabs stand very slightly higher than the others.
          </p>
        </RuleBox>
        <p>
          The corridor can also be crossed at a run. Each character then makes a DC 14 Athletics roll. On a failure, the blades drive the character back to the entrance and deal 1d8 damage, and Noise goes up by 1.
        </p>
        <p>
          A small metal hatch is visible in the right-hand wall, near row 1. A character who succeeds on a DC 12 Lockpicking roll can open it and reach a lever that stops the blades or starts them again. The lever can be used against the mercenaries in scenario 7. On a failure, it jams with a piercing screech and Noise goes up by 1.
        </p>

        <BookHeading>The Shepherd in the Green Jacket</BookHeading>
        <p>
          The dead man, a shepherd of about thirty, was leading the way. His staff set off the blades on row 3, then on row 6. Thinking he had understood the trap, he put the staff away, marked row 9 for his two companions, and stepped over it. He was killed two rows farther on.
        </p>
        <p>
          His jacket is too big for him, and the sleeves are turned up twice. Point this detail out to the players. The jacket belongs to his brother, whom the characters will meet at the end of the scenario.
        </p>
      </BookSection>

      <BookSection title="4. The Junction">
        <ALire>
          <p>
            The corridor ends in a round room. A humming sound swells until it makes your teeth buzz, sinks almost to silence, then builds again. There are three round doors, one to the left, one ahead, and one to the right, each closed by overlapping metal leaves. A metal drum sits on a stand in the center of the room.
          </p>
          <p>
            Each time the humming fades, you hear someone knocking on a pipe behind the door on the right. Three knocks, a pause, then three knocks.
          </p>
        </ALire>
        <Plan id="act-ii/the-hollow-brass" cle="carrefour" />
        <p>
          The humming rises and falls about every ten seconds. The knocking comes from the shepherd trapped in area 6.
        </p>
        <RuleBox title="The Drum and the Three Doors" label="Puzzle">
          <p>
            A wave is engraved on the edge of the stand. It has a dot on its rising slope, a solid circle at its peak, and an empty circle in its trough. The same marks appear beside the doors: the dot on the left, the solid circle ahead, and the empty circle on the right. The wave represents the humming, and the mark beside a door shows when to strike the drum, once, to open that door.
          </p>
          <p>
            The door on the left therefore opens if the drum is struck while the sound is getting louder, the door ahead when it is at its loudest, and the door on the right when it is at its quietest. To play out the scene, slowly raise and lower your hand in time with the sound and ask a player to tap the table at the right moment. Allow them a second either way.
          </p>
          <p>
            If a character strikes more than once, or while the sound is falling, the stand gives a loud snap, no door opens, and Noise goes up by 1. If they strike at the moment that matches a different door, that door opens instead, with no other consequence.
          </p>
          <p>
            If the players do not make the connection, trace the wave in the drawing with one finger while your other hand follows the humming.
          </p>
        </RuleBox>
        <Plan id="act-ii/the-hollow-brass" cle="tambour" />

        <BookHeading>The Doors</BookHeading>
        <p>
          The door on the left leads to the crawlway (area 5), the one ahead to the Guardroom (area 7), and the one on the right to the Keeper’s room (area 6). Only one can be open at a time, and opening a door closes the previous one. The left door and the door ahead can be reopened from the inside with a lever. The door on the right has no lever, which is how the shepherd came to be trapped. Warn the players, so that they can leave someone beside the drum.
        </p>
        <p>
          A character can also pry the leaves apart by force with a DC 14 Athletics roll. The attempt increases Noise by 1. On a success, the door is broken for good and stays open, including for the mercenaries in scenario 7. On a failure, the leaves close on the character’s arms and deal 1d6 damage, and the door remains shut.
        </p>

        <BookHeading>The Secret Passage</BookHeading>
        <p>
          A pivoting panel near the entrance to the corridor conceals a staircase (area 10). The characters discover it if they spend 1 hour searching the walls, or if the shepherd in area 6 shows it to them.
        </p>
      </BookSection>

      <BookSection title="5. The Crawlway">
        <p>
          This tunnel bypasses the Guardroom (area 7) and comes out on the catwalk in the gallery (area 8). It is so low that the characters have to crawl. A character in heavy armor must take it off and drag it behind them.
        </p>
      </BookSection>

      <BookSection title="6. The Keeper’s Room">
        <p>
          The door on the right opens into a repair workshop. A stool lies overturned, and on the workbench at the back, a pair of pliers still grips a screw. The room is a dead end.
        </p>
        <Plan id="act-ii/the-hollow-brass" cle="veilleur" />
        <p>
          The Keeper of the Plans, a metal spider the size of a dog, stands in the corner to the left of the entrance. If there are five or more players, a second spider clings to the ceiling directly above it. They sleep as long as Noise is at 0. At 1 or higher, they attack anyone who is standing, but they mistake anyone on all fours for a machine.
        </p>
        <p>
          The surviving shepherd is hiding under the workbench. On the day he arrived, the slam of the door woke the spider, and he had to lie flat on his stomach for an entire night before it went back to sleep. His regular knocking on the pipe blends in with the sounds of the ruin and does not disturb it. When the characters come in, he signals to them with both hands to get down.
        </p>
        <p>
          Characters who move on all fours reach him without a roll. If the spider is awake, it feels one of them with the tip of a leg, then returns to its corner. The characters can fight it, but Noise goes up by 1 if the combat lasts more than two rounds.
        </p>

        <BookHeading>Treasure</BookHeading>
        <p>
          The wreck of a destroyed spider contains a vial of oil, which gives a +2 bonus on one roll to open or jam a machine.
        </p>
        <p>
          Three Dwemer words are engraved on the workbench, each with a small drawing beside it. They are a writing exercise left behind by an apprentice. The drawings make it possible to read “push,” “carry,” and “grip,” the three words inscribed on the door in the Guardroom (area 7).
        </p>

        <BookHeading>The Survivor</BookHeading>
        <p>
          The shepherd is named Tamsin if the party comes from Wayrest, and Iddar if it comes from Sentinel. He was hoping to earn enough to buy a flock of his own. At first he stays under the workbench, because he is afraid that the characters were sent by the elves who paid him, and he checks them for pointed ears.
        </p>
        <p>
          Once he is reassured, he bursts into tears. He knows that the man in the green jacket is dead, but not what happened to his other companion, whom he spent two days calling. “He took the door straight ahead. Did you see him?” That man died in area 7. Let the players decide what their characters tell him.
        </p>
        <p>
          The survivor then asks for food, since he has had nothing for ten days except the water that runs down the pipes. He explains that he and the other man ran the last stretch of the corridor. While he was searching this room, his companion was trying out the drum. When the door ahead opened, his own door closed.
        </p>
        <p>
          He also tells the characters about the secret passage at the junction (area 4). He had climbed all the way up the stairs, and only two bolts stood between him and the outside. He came back down because half of their wages would be paid only when the work was finished.
        </p>
        <p>
          He is weak and needs a shoulder to lean on when he walks. The characters can take him with them or have him wait at the junction (area 4). In scenario 7, his account will make the mercenaries hesitate. He also agrees to stay in the room if the party promises to come back and leaves him a flask of water. In that case, he asks for their names, so that he knows who to call for. His door will close the next time another one opens, and the drum will have to be struck at the right moment to free him.
        </p>
      </BookSection>

      <BookSection title="7. The Guardroom">
        <ALire>
          <p>
            Three metal cubes rest on three pedestals in the middle of a large square room. One of them is hissing softly. At the far end is a heavy door with no handle. Three square holes have been cut into it at chest height.
          </p>
          <p>
            A man is lying in front of the middle hole. There is a square burn on his chest, and the air smells of singed wool.
          </p>
        </ALire>
        <Plan id="act-ii/the-hollow-brass" cle="garde" />
        <p>
          The body is that of the second shepherd. He put the steam cube in the middle hole, and the door threw it back at him.
        </p>
        <RuleBox title="The Three Cubes" label="Puzzle">
          <p>
            A Dwemer word is engraved under each hole: “push” on the left, “carry” in the middle, and “grip” on the right. The characters can read these words if they examined the workbench in area 6 or if they succeed on a DC 12 Lore (Dwemer) roll. Make it clear to the players that “carry” here means to hold up a weight.
          </p>
          <p>
            The cubes can be told apart by touch. The first weighs as much as a man, and it takes two people to lift it. The second is a magnet, and the weapon of whoever carries it stays stuck to it until the cube is in place. The third spits steam and deals 2 damage to anyone who picks it up without wrapping it in a wet cloth. The word under each hole describes what the matching cube does.
          </p>
          <p>
            The steam cube, which pushes, goes on the left. The heavy cube goes in the middle, where its weight presses down on a pillar and carries the great door. The magnet, which grips metal, goes on the right. A click confirms each correct answer. At the third click, the door rises and stays open.
          </p>
          <p>
            A cube placed in the wrong hole is thrown back at whoever was carrying it, who takes 1d6 damage, and Noise goes up by 1. A mechanical arm then comes down from the ceiling and returns the cube to its pedestal.
          </p>
          <p>
            If the players hesitate, suggest that they look inside the holes. The left hole contains the end of a pipe, the middle one the top of a pillar, and the right one iron filings stuck to its sides. After that, remind them of the burn on the dead man, which shows where the steam cube does not go.
          </p>
        </RuleBox>
        <Plan id="act-ii/the-hollow-brass" cle="cubes" />
        <p>
          The door can be raised with a pry bar, which requires a DC 15 Athletics roll and increases Noise by 1. On a success, it lifts by two hand widths, and the characters wedge it open and slide underneath. On a failure, the bar bends and the door drops back down. The party can also return to the junction (area 4) and bypass the room through the crawlway (area 5).
        </p>
      </BookSection>

      <BookSection title="8. The Giant’s Gallery">
        <p>
          This long gallery is the last room before the workshop. It takes two rounds of running to cross it. A Dwarven Centurion, twice the height of a man, occupies the first alcove on the left, connected to the wall by three large steam pipes.
        </p>
        <Plan id="act-ii/the-hollow-brass" cle="galerie" />
        <p>
          Characters who come from the Guardroom (area 7) enter at floor level. Those who took the crawlway (area 5) arrive four meters higher, on a catwalk fixed to the left-hand wall, with a ladder leading down at the far end. In the middle of the room, a heavy iron gate hangs from the ceiling on a chain fastened to the right-hand wall. It can fall without touching the catwalk.
        </p>
        <p>
          At the far end, near the ladder, a small door one and a half meters high opens by itself as the party approaches and leads into the workshop (area 9). Describe it to the players as soon as they enter, and point out that the centurion is too big to fit through it.
        </p>

        <BookHeading>The Sleeping Centurion (Noise 0 or 1)</BookHeading>
        <p>
          A thin stream of steam escapes from the centurion’s helmet at regular intervals. Warn the players that running or a bright light will wake it. To go unnoticed, the whole party makes a DC 13 Stealth roll, whether on the floor or on the catwalk. If at least half of the characters succeed, the centurion’s head turns to follow them, then swings back. Otherwise, it steps out of its alcove, and the characters who succeeded on their roll act before it does. The roll must be made again on the way back.
        </p>

        <BookHeading>The Waking Centurion (Noise 2)</BookHeading>
        <p>
          The centurion walks toward the nearest intruder and never runs. Its arm can reach the catwalk. It can be defeated, but it is extremely tough, and the party is better off slowing it down and making for the small door.
        </p>
        <p>
          Cutting one of its pipes requires a DC 13 Lockpicking or Athletics roll and makes it lose its next turn. This can succeed three times, once per pipe. If the roll misses by 1 to 4, the pipe still gives way, but the steam deals 1d6 damage to the character. On a failure, the pipe holds.
        </p>
        <p>
          The characters can also drop the hanging gate on the centurion. One of them lures it underneath while another unhooks the chain. No roll is needed. The centurion takes 2d6 damage and is pinned for two rounds. After that, the gate blocks the room, and the party will have to return by way of the catwalk and the crawlway. Tell the players about this consequence before they act.
        </p>
        <p>
          Finally, they can run for the small door. On the floor, the centurion attacks one character in each of the two rounds it takes to get there. On the catwalk, it can reach only those who stop. The workshop is out of its reach.
        </p>

        <BookHeading>The Two Centurions (Noise 3)</BookHeading>
        <p>
          If Noise reaches 3 during the crossing, heavy footsteps echo from a tunnel at the far right. The second centurion enters the gallery two rounds later. It has no pipes to cut, and it is too far from the hanging gate to be caught under it. The characters must reach the small door before it does.
        </p>
        <p>
          If Noise was already at 3, the characters can hear both centurions walking from the Guardroom. Advise the players to take the crawlway. One character can then run along the catwalk making as much noise as possible to draw the centurions to the other end of the room, which is safe as long as they do not stop. The others climb down the ladder behind the centurions, and the runner joins them afterward.
        </p>

        <BookHeading>If the Characters Are Defeated</BookHeading>
        <p>
          The machines of the ruin attack only intruders who are standing. If all the characters are down, the spider goes back to its corner and the centurions return to their places. The party regains consciousness an hour later, where it fell, with 1 Health per character. It still has its equipment and everything it has found.
        </p>
        <p>
          The lost hour benefits the mercenaries, and Head Start goes down by 1. If it was already at 0, voices echo in the shaft and the characters must move on without taking a short rest.
        </p>
        <p>
          As long as they stay on the ground, they can crawl without a roll to the exit of their choice, beneath the feet of the machines. Noise drops back to 1, and the centurion in the gallery goes back to sleep. If the characters tore out the shard (area 9), however, the machines stay awake, and the party must make its way to the crawlway (area 5) on hands and knees.
        </p>
      </BookSection>

      <BookSection title="9. The Workshop">
        <ALire>
          <p>
            You have to stoop to get through the small door. On the other side, the ceiling is lost in darkness. A metal ship as big as an inn rests on trestles, with no mast and no sails. Above its hull, long copper arms hold up three spheres. The workbenches are covered with tools sorted by size, and next to them is a cup.
          </p>
          <p>
            Against the far wall, a small blue light pulses in the dark. It flashes three times, goes out, then starts again, in time with the song. This is where the notes are coming from.
          </p>
        </ALire>
        <Plan id="act-ii/the-hollow-brass" cle="atelier" />
        <p>
          The machines do not enter the workshop. The characters can rest here for ten minutes, and each regains 1d6 Health and 2 Magicka. All that is left in the cup is a dry brown residue that looks like tea.
        </p>

        <BookHeading>The Builders’ Journal</BookHeading>
        <p>
          The engineers’ working notebook lies open on a stand at the foot of the hull. Its pages are made of metal, and nothing prevents the characters from taking it. Three of the drawings can be understood without knowing the language of the Dwemer. Describe them one at a time.
        </p>
        <ul className="mb-4 list-disc space-y-2 pl-6">
          <li><strong>Two circles, one in front of the other, above a ship.</strong> “Departure when the two moons are one.”</li>
          <li><strong>A small crystal set into a lock.</strong> “The small crystal is the key to the old machine, up there.”</li>
          <li><strong>A huge crystal in the middle of the hull.</strong> “Lifting the hull will take a much larger stone, the heart.”</li>
        </ul>
        <p>
          A character who is well versed in Dwemer lore reads these sentences without a roll, as does any party that has the manual or the mine survey. Otherwise, provide only the drawings. The characters’ contact in the city will translate the text at the end of scenario 7.
        </p>

        <BookHeading>The Ship</BookHeading>
        <p>
          A character who studies the hull and the drawings can make a DC 13 Lore (Dwemer or stars) roll. On a success, they discover an empty socket in the hull, large enough to sit in, and realize that the ship requires two crystals: the small key and an enormous heart. This discovery will give them a +2 bonus to convince a scholar in scenario 8. On a failure, they find the right pages but draw an entirely false theory from them, which a scholar will correct later.
        </p>

        <BookHeading>The Tablet</BookHeading>
        <p>
          Next to the journal, a locked frame protects the tablet, on which the plans of the ship and the route to Masser are engraved. This is the object the Thalmor have sent their mercenaries to bring back. The frame is connected to the three spheres that hang above the ship, which can be reached by climbing onto the trestles.
        </p>
        <RuleBox title="The Three Spheres" label="Puzzle">
          <p>
            The largest sphere, in the center, represents Nirn, the characters’ world. The other two are the moons, which can be slid by hand along circular rails, Secunda on the small rail and Masser on the large one. Name them clearly for the players. The moons must be returned to their position on the day of departure, one in front of the other, as in the sky the night before.
          </p>
          <p>
            A character standing with their back to the small door must push both moons all the way to the right, each against the stop at the end of its rail. Nirn, Secunda, and Masser then form a straight line. The frame opens, and a copper needle points to the place on Masser where the ship was supposed to land.
          </p>
          <p>
            A mistake has no consequence and does not increase Noise. If the moons are lined up anywhere other than against the stops, the frame trembles but does not open. In that case, tell the players that they are getting close.
          </p>
          <p>
            Three hints are available: the first drawing in the journal, the sheet you drew the night before, and the two stops, which are on the same side. The Khajiit, a people of cat-folk, grow into an adult form determined by the position of the moons at their birth. If one of the characters is a Khajiit, give the solution to that player and let them explain it to the others.
          </p>
        </RuleBox>
        <Plan id="act-ii/the-hollow-brass" cle="spheres" />
        <p>
          Forcing the frame requires a DC 14 Lockpicking roll. On a success, the tablet is intact. On a failure, a corner breaks off and stays in the frame with part of the route to Masser, which will make the route harder to calculate in scenario 10.
        </p>

        <BookHeading>The Shard</BookHeading>
        <p>
          The shard is set in a metal mount against the far wall. It is cold and vibrates to the touch. Five small bars and a mallet, similar to those in the Threshold (area 2), are installed just below it. Point them out to the players.
        </p>
        <p>
          Before anyone touches the shard, warn the players that it powers the whole ruin and that the ruin will react if it is torn out, even if another object is put in its place. Advise them to take the tablet first. The characters then have three options.
        </p>
        <p>
          They can shut down the ruin by playing the song backward. The shard can then be removed safely, but the traps stop working and can no longer be used against the mercenaries.
        </p>
        <p>
          They can also tear it out and run, as explained in “Tearing Out the Shard.” Noise immediately goes to 3. Warn the players that heavy armor cannot be dragged through the crawlway during the escape and that all of it will have to be left behind. The traps remain active until dawn.
        </p>
        <p>
          Finally, they can leave it where it is and go back with the tablet and the journal. The ruin keeps running. The mercenaries will go down and take the shard, and the party will have to recover it from them in scenario 7. If a centurion is awake in the gallery, the party can avoid it by using the rungs and the hatch described in “Tearing Out the Shard,” then the catwalk and the crawlway. No roll is needed as long as nobody stops.
        </p>

        <RuleBox title="The Song Played Backward" label="Puzzle">
          <p>
            One page of the journal shows two sequences of bars. The first, drawn next to a door, is the song of the Threshold. The second, next to a centurion lying down, is the same sequence reversed. The song starts the ruin when it is played forward on the small bars, and shuts it down when it is played backward. Players who consult the journal therefore have the answer in front of them.
          </p>
          <p>
            A character must strike the middle bar, the shortest bar, and then the longest bar, and keep silent for two breaths.
          </p>
          <p>
            On a mistake, a jet of steam deals 2 damage to the character who is playing, and Noise goes up by 1.
          </p>
          <p>
            If the players have not seen this page of the journal, show it to them. Then ask them what might have happened to the centurion lying down.
          </p>
        </RuleBox>
        <Plan id="act-ii/the-hollow-brass" cle="berceuse" />

        <BookHeading>Shutting Down the Ruin</BookHeading>
        <p>
          When the reversed song ends, the humming stops for the first time in thousands of years. The lamps grow dim, the machines come to a halt, and all the doors open. The party can return to the junction (area 4) safely.
        </p>
        <p>
          If it has at least 1 point of Head Start left, the party can spend the night in the silent ruin. Head Start goes down by 1, which may add a mercenary to the troop. The mercenaries arrive in the evening, do not dare to come down, and camp on the path. Scenario 7 then begins in the morning. If Head Start is at 0, voices are already echoing in the shaft and no rest is possible.
        </p>

        <BookHeading>Tearing Out the Shard</BookHeading>
        <p>
          The song turns into a scream, and tools fall off the workbenches. Both centurions are up and moving in the gallery (area 8). One of them kneels in front of the small door and thrusts its arm through, up to the shoulder, groping for the intruders. If the characters destroyed the first centurion, the second wakes up alone and plays both parts, first at the door and then below the catwalk.
        </p>
        <p>
          Immediately tell the players about the rungs fixed to the wall above the small door. They lead to a hatch that opens onto the catwalk in the gallery. The crossing takes two rounds, with the centurions directly below. Halfway across, a metal fist hits the catwalk and buckles it. Each character makes a DC 12 Athletics roll. On a failure, the character falls to their knees and suffers one attack before they can get up.
        </p>
        <p>
          Heavy armor is left behind at the entrance to the crawlway (area 5), and the characters crawl back through it to the junction (area 4). There, the shock has jammed all three doors open. The spider is awake but does not leave area 6. Rows 3, 6, 11, and 14 of the corridor (area 3) are still trapped.
        </p>
      </BookSection>

      <BookSection title="10. The Hidden Stairs">
        <p>
          These stairs start behind the pivoting panel at the junction (area 4) and climb to a large gate set into the cliff above the narrows. Two bolts hold it shut from the inside. The mercenaries believe the gate is sealed and do not watch it.
        </p>
      </BookSection>

      <BookSection title="Leaving the Ruin">
        <p>
          The characters can catch their breath for a moment at the junction (area 4). If they promised the survivor that they would come back for him, remind the players.
        </p>
        <p>
          If the shepherd is with them, he asks to see what they found, since his two friends died for it. He examines the tablet, or the journal if they do not have it, and waits for an explanation. Let the players give him one. He concludes that the elves sent the three of them to their deaths to test the traps, and he doubts that they will let the characters leave with such a thing.
        </p>
        <p>
          Before you continue, make sure that the players have understood three points: the Thalmor want to go to Masser, the shard is the key to a machine located there, and the ship cannot fly without a much larger crystal. If the shepherd is not present, go over this information with them.
        </p>
        <p>
          In the meantime, the mercenaries have taken up position in the narrows, west of the plateau, on the only path down to the valley. Ask the players which way their characters intend to leave.
        </p>
        <Plan id="act-ii/the-hollow-brass" cle="plateau" />
        <p>
          <strong>The shaft (area 1).</strong> If Yara was paid, her blue rope is lying at the bottom of the shaft, and the party knows that someone is waiting. If not, the rope is still in place, which is no guarantee that the plateau is deserted.
        </p>
        <p>
          <strong>The hidden stairs (area 10).</strong> If the survivor shows them the pivoting panel, the characters can take the stairs right away. Without him, it takes them 1 hour to find it, unless they already know about it.
        </p>
        <p>
          <strong>Waiting in the ruin.</strong> The characters can let the mercenaries come to them. This choice works in their favor mainly if the ruin is still running, because the lever in the corridor (area 3) then allows them to trigger the blades at the right moment.
        </p>
      </BookSection>

      <Adversaires
        liste={[
          {
            nom: 'Dwarven Spider',
            nombre: '1, or 2 with five or more players',
            sante: 10,
            garde: 13,
            attaque: 13,
            degats: '1d6',
            note: 'Armor 1. The Keeper of the Plans. Does not leave area 6.'
          },
          {
            nom: 'Dwarven Centurion',
            nombre: '1, plus a second if Noise is at 3',
            sante: 36,
            garde: 13,
            attaque: 16,
            degats: '2d6',
            note: 'Armor 2. The first loses one turn per pipe cut. Does not leave area 8.'
          }
        ]}
      />

      <BookSection title="Conclusion">
        <p>
          When the characters climb out of the shaft, read or paraphrase the following text.
        </p>
        <ALire>
          <p>
            After the warmth of the ruin, the icy air stings your eyes. The wind has picked up again, and nothing is moving on the plateau.
          </p>
          <p>
            A pebble rolls to your feet. Behind a rock, a man in a wool cap is lying flat on his stomach and signaling you to get down. He counts you with one finger, counts again, then stares for a long time at the mouth of the shaft.
          </p>
        </ALire>

        <BookHeading>The Shepherd in the Wool Cap</BookHeading>
        <p>
          This man is the brother of the shepherd in the green jacket. Every evening for ten days, he has climbed to the plateau by a rock face that only he knows, and watched the shaft without daring to go down. In a low voice, he asks the characters if they have seen a man wearing a green jacket that was too big for him. “It’s mine. I lent it to him so he wouldn’t be cold.”
        </p>
        <p>
          If the characters tell him the truth, he wants to know whether his brother suffered and what he died for. He then warns them that armed people are waiting for them in the narrows. In scenario 7, the DC of the Perception roll to spot the ambush drops from 15 to 12, and the shepherd will help the party once from the heights.
        </p>
        <p>
          If they lie or say nothing, he reads the answer on their faces. He glances toward the narrows and disappears among the rocks without warning them. In scenario 7, he will try to hinder their escape.
        </p>
        <p>
          If the survivor is with the party, he breaks the news to the brother himself. He is too weak to climb down the rock face and will follow the characters to the valley. If he is still in area 6, the characters must tell the shepherd in the wool cap, so that the people of the pass can go and get him. Otherwise, he starves to death.
        </p>
        <p>
          The characters cannot use the rock face. The shepherd explains that there is nothing to hold on to except by the fingertips, and that they would fall with everything they are carrying.
        </p>

        <BookHeading>If the Party Does Not Leave by the Shaft</BookHeading>
        <p>
          If the characters leave by the gate in the cliff, do not read the text above. The shepherd saw them open it and joins them on the ramp outside. He signals them to keep quiet, shows them an archer lying in wait below, and asks his question in a whisper. If they wait in the ruin, he leans over the shaft and whispers it into the darkness. The walls carry his voice to the party. The rest of the encounter is unchanged.
        </p>

        <BookHeading>If a Shepherd Died at the Pass</BookHeading>
        <p>
          If the characters caused the death of a shepherd in scenario 5, the people of the pass hold it against them. Nobody is waiting for them outside or warns them of the ambush, and nobody will go to fetch a survivor left in the ruin.
        </p>

        <BookHeading>End of the Scenario</BookHeading>
        <p>
          The characters need to bring their discoveries to their contact in the city, and the only path goes through the narrows. The scenario ends when they set out across the plateau or start down the ramp from the cliff. If they stayed in the ruin, it ends when they put out their lamps to wait for the mercenaries. Scenario 7 begins at that moment.
        </p>

        <BookHeading>Advancement</BookHeading>
        <p>
          Each character gains +1 in a skill they used during this scenario.
        </p>

        <BookHeading>Consequences</BookHeading>
        <p>
          Write down the remaining Head Start and the events that took place during the game. The characters keep the journal no matter what, even after a disastrous escape, because it is essential to Act III. The following table shows how the other events affect the rest of the campaign.
        </p>
        <Bilan
          lignes={[
            { fait: 'The party has the tablet, intact.', change: 'It has the plans of the ship and the route to Masser, which the mercenaries have orders to take from it.', quand: 'Scenarios 7 to 10' },
            { fait: 'The tablet lost a corner.', change: 'Part of the route is missing, and the landing point will be harder to calculate.', quand: 'Scenario 10' },
            { fait: 'The party shut down the ruin and took the shard.', change: 'It holds the key to the Pylon. The traps no longer work.', quand: 'Scenario 7' },
            { fait: 'The party tore out the shard.', change: 'It holds the key to the Pylon. The traps remain active until dawn, and the lever in the corridor controls the blades.', quand: 'Scenario 7' },
            { fait: 'The party left the shard.', change: 'The mercenaries go down and take it, and the party will have to get it back from them.', quand: 'Scenario 7' },
            { fait: 'A door at the junction was forced.', change: 'It stays open, including for the mercenaries.', quand: 'Scenario 7' },
            { fait: 'Yara was paid to keep watch.', change: 'Her cut rope warns the party. If Head Start was at 0 on arrival at the shaft, the mercenaries have captured Yara. Otherwise, she is hiding at the top of the scree, a slope of loose stones in the narrows.', quand: 'Scenario 7' },
            { fait: 'The survivor, Tamsin or Iddar, got out with the party.', change: 'He tells the mercenaries’ captain what the promises of the Thalmor are worth, which gives a +2 bonus to convince the captain.', quand: 'Scenario 7' },
            { fait: 'The party told the shepherd in the wool cap the truth.', change: 'The shepherd helps it from the heights. If, in scenario 5, the characters promised the people of the pass that they would look for the three shepherds, that promise is kept.', quand: 'Scenario 7' },
            { fait: 'The party lied to the shepherd in the wool cap, or a shepherd died at the pass in scenario 5.', change: 'Stones fall on the characters if they escape down the scree.', quand: 'Scenario 7' },
            { fait: 'A character realized that the ship requires two crystals.', change: 'They have a +2 bonus to convince a scholar to help the party.', quand: 'Scenario 8' }
          ]}
        />
      </BookSection>
    </ScenarioPage>
  )
}
