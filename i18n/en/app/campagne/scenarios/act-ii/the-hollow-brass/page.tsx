import type { Metadata } from 'next'
import { Adversaires } from '@/components/Adversaires'
import { ALire } from '@/components/ALire'
import { Autrement } from '@/components/Autrement'
import { Bilan } from '@/components/Bilan'
import { BookHeading } from '@/components/BookHeading'
import { BookSection } from '@/components/BookSection'
import { Choix } from '@/components/Choix'
import { Plan } from '@/components/Plan'
import { Pnj } from '@/components/Pnj'
import { RuleBox } from '@/components/RuleBox'
import { ScenarioPage } from '@/components/ScenarioPage'

export const metadata: Metadata = { title: 'Into the Hollow Brass' }

export default function Page() {
  return (
    <ScenarioPage id="act-ii/the-hollow-brass">
      <BookSection title="In short">
        <p>
          The Dwemer were the greatest engineers in Tamriel, and they all vanished on the same day, thousands of years ago. Their machines are still running under the mountains. Tonight, your players go down into one of their workshops, the Hollow Brass, the ruin drawn on the map stolen from the Thalmor.
        </p>
        <p>
          At the bottom sleeps an unfinished ship, built to go to the moon. The party can bring back its plans, engraved on a metal tablet, along with its builders’ journal and a small blue crystal. Puzzles bar the way into nearly every room. A patient party gets through unharmed. A party in a hurry can force their way past everything, but noise wakes the machines, and the last of them is a metal giant standing outside the workshop.
        </p>
      </BookSection>

      <BookSection title="What the players don’t know">
        <p>
          The Dwemer worked metal with sound as much as with hammers. They believed the world was built on a handful of notes, and they were searching for the right ones so they could give it orders. That is why a song opens this ruin, and why the same song played backward can shut it down.
        </p>
        <p>
          The engineers of the Hollow Brass were aiming for Masser, the great red moon. Up there stands a machine older than they were, the Aetherius Pylon, which controls both moons. They needed two crystals of aetherium, a very rare magical stone. The small one is the key to the Pylon. The big one, which they called the heart, was meant to lift the ship, and they never installed it. The small one is still in the workshop, where it powers all the machines and sings through the walls. The other scenarios call it “the shard.”
        </p>
        <p>
          Vaelion Sul is the archmage of the Thalmor, the faction in power among the High Elves, and he already has a flying ship. What he lacks is the route, which is engraved on the tablet, and the key. With the Pylon, he means to give the world a different history, one without the Empire. Tonight, your players will find out only that the Thalmor want to go to the moon. If they ask why, the journal doesn’t say.
        </p>
        <p>
          Ten days ago, the Thalmor paid three shepherds from the nearby pass to test the traps, without telling them so. The song at the entrance didn’t stop them, because it can be heard in the rock all over the plateau. One trap killed the first man in a corridor, and another killed the second in front of a door. The third, shut inside a room, is banging on a pipe to call for help. The dead will serve as clues for the party, and the living man knows a way out.
        </p>
        <p>
          Keep this map close at hand. After the great shaft and a trapped corridor, everything branches off from a junction, where two routes lead to the centurion’s gallery and the workshop.
        </p>
        <Plan id="act-ii/the-hollow-brass" cle="ruine" />
      </BookSection>

      <BookSection title="Yara has hardly said a word all day">
        <p>
          On the eve of the descent, the party camps beside the old mine road, half a day from the shaft. Their guide, <Pnj slug="guide-yara-stonepath">Yara Stonepath</Pnj>, a small, wiry woman of about fifty, is never talkative. Today she has spoken twice, both times to criticize their shoes. If they ask her what’s wrong, she first puts more wood on a fire that doesn’t need it.
        </p>
        <p>
          “They came to me first. Elves, very polite. Way too much money for a walk. I said no.” She looks at her hands. “Next day, three shepherds said yes. I knew about it, and I didn’t warn anybody.”
        </p>
        <p>
          Let your players respond. A little later, the two moons rise together, and Secunda, the small pale moon, slides right in front of Masser. Yara points at them with her chin.
        </p>
        <p>
          “Look at that, two in one. My mother used to bring the goats in, nights like this.” If they want to know why, she shrugs. “No idea. I bring them in too.”
        </p>
        <p>
          Draw the two circles on a sheet of paper, one in front of the other, and leave it on the table without comment. It is the solution to a puzzle in the workshop.
        </p>
        <RuleBox title="The mountain that whistled" label="A story to tell">
          <p>
            If a player asks for a story, or whistles, Yara tells them why nobody ever whistles on this plateau.
          </p>
          <p>
            “My grandfather did it when he was six, to call his dog. The mountain answered him. Three notes.” She rubs her arms. “The dog came home on its own. My grandfather, they found him that evening with his ear pressed to the ground. He was waiting for it to start again.”
          </p>
          <p>
            What he heard was the crystal, whose song opens the first door. If a character whistles those three notes on the plateau tomorrow, they hear the shaft repeat them, louder. It’s harmless, and your players will already know the tune.
          </p>
        </RuleBox>
        <BookHeading>The gifts from scenario 5</BookHeading>
        <p>
          While the party packs their bags, remind your players what they’ve been given. Each gift works only once.
        </p>
        <ul>
          <li>
            <strong>The brass rod</strong> from Odran the farmer, a Dwemer tool: +2 to open or jam a machine.
          </li>
          <li>
            <strong>The Dwemer manual</strong> translated by Celinne, the Wayrest archivist: +2 to one Lore roll.
          </li>
          <li>
            <strong>The mine survey</strong> from Nahla the bookseller, if she took over as their contact in the city: +2 to one Lore roll.
          </li>
        </ul>
        <Autrement titre="If the party came without going back to the city">
          <p>
            They have neither the manual nor the survey, and they don’t know what the Thalmor are after. Yara tells them this evening. Those very polite elves wanted an engraved tablet with the plans of a ship on it.
          </p>
        </Autrement>
      </BookSection>

      <BookSection title="Someone is humming at the bottom of the shaft">
        <p>
          At noon the next day, read this text.
        </p>
        <ALire>
          <p>
            You’ve been walking into the wind all morning. The trail squeezes through the narrows, so tight that you have to go two by two, and comes out on a plateau of bare stone at the foot of a cliff. The wind has died. Under your boots, the stone sounds hollow.
          </p>
          <p>
            In the middle is the mouth of a shaft, wide enough to swallow a cart. Its walls are yellow metal without a speck of rust, and rungs lead down into the dark. Warm air rises from it, smelling of oil. And far below, someone is humming. Three notes, a silence, then the same three notes.
          </p>
        </ALire>
        <p>
          The shaft is empty, and it’s the walls that are singing. Hum the tune yourself during the descent, so that your players still have it in their heads when they reach the first door.
        </p>
        <p>
          Check Head Start, the counter from scenario 5 that measures how many days ahead of the Thalmor the party is. It determines what they see from the plateau, and how many mercenaries will be outside when they leave.
        </p>
        <RuleBox title="Who got here first" label="Rule">
          <p>
            <strong>Head Start of 2 or more.</strong> The mountain is deserted. Three mercenaries will arrive this evening.
          </p>
          <p>
            <strong>Head Start of 1.</strong> Campfires are smoking far off in the valley. There will be four mercenaries.
          </p>
          <p>
            <strong>Head Start of 0.</strong> New ropes are already hanging in the shaft, and scouts are spying on the party from the rocks. On a Perception roll, DC 15, a character catches sight of them. They run off too fast to be caught, but they leave behind a bag with five cups in it, one for each mercenary expected tonight.
          </p>
        </RuleBox>
        <p>
          Yara ties her blue rope to the ring at the top of the shaft, in case someone falls, and checks her knot twice. She won’t go any farther.
        </p>
        <p>
          “We said as far as the shaft. Pay me, and I’ll stay and watch the trail. If anybody comes, I cut the rope and I’m gone. You find it on the ground on your way back, you know there’s someone waiting for you.”
        </p>
        <p>
          If they suggest she come down with them, she takes a step back. “Three men went that way. You see any of them up here?”
        </p>
        <Choix
          options={[
            {
              quoi: 'Pay Yara to keep watch',
              prix: '30 septims or a good weapon',
              suite: 'She will cut the rope when the mercenaries arrive, and the party will be warned. They can still climb back up by the rungs.'
            },
            {
              quoi: 'Let Yara go',
              suite: 'She heads home, relieved. Tell your players that her rope will stay where it is, even with ten enemies up there.'
            },
            {
              quoi: 'Climb down the rungs',
              test: 'Athletics DC 10',
              suite: 'One rung in five turns under the hand. The character points out the bad ones to those who follow.',
              rate: 'the roll misses by 5 or more. The character falls and the rope stops them with a jerk, dealing 1d6 damage. An item from their bag smashes thirty meters below.'
            }
          ]}
        />
        <p>
          “On a failure” has this meaning throughout the chapter. If a roll misses by only 1 to 4, the action succeeds with a minor complication, such as a scratch or a broken tool.
        </p>
        <Autrement titre="If the party heard about the shaft in scenario 4">
          <p>
            They have brought their own ropes, and everyone has +2 to this roll.
          </p>
        </Autrement>
      </BookSection>

      <BookSection title="The door that waits for its song">
        <ALire>
          <p>
            You step down onto a warm floor. A lamp comes on in the ceiling, with no flame and no sound. The room is round, all yellow metal, and behind the walls you can hear water running through pipes. There is no dust.
          </p>
          <p>
            Facing you is a smooth door with no handle and no lock. To its right, five metal bars hang on the wall, from longest to shortest, beneath a grate that breathes out a little steam. A mallet dangles at the end of a chain. Its handle has been worn down by thousands of hands. All around you, the walls play their three notes, then fall silent.
          </p>
        </ALire>
        <p>
          For the Dwemer, this was the door they used every morning. You arrived at work, you gave the house its song back, and it let you in. This room is called the Threshold. The door is too thick to be broken down.
        </p>
        <RuleBox title="The five metal bars" label="Puzzle">
          <p>
            <strong>What they hear.</strong> A low note, a high one, a middle one, then a silence lasting two breaths. Play it on the table, over and over, with your fist, a glass, and the flat of your hand.
          </p>
          <p>
            <strong>How it works.</strong> The longer the bar, the lower the note. The song of the walls has to be repeated, silence included.
          </p>
          <p>
            <strong>The solution.</strong> The longest, the shortest, the middle one, then two breaths without touching anything. The door slides into the wall.
          </p>
          <p>
            <strong>On a mistake.</strong> After a wrong note, or a strike during the silence, the grate spits out a jet of steam. Whoever is holding the mallet takes 2 damage and Noise goes up by 1. They can try again when the song starts over.
          </p>
          <p>
            <strong>The clues.</strong> Three of the bars are more worn than the others: the first, the third, and the fifth. Next, with a Lore (Dwemer) roll, DC 10, a character remembers that the Dwemer counted silences as notes.
          </p>
        </RuleBox>
        <Plan id="act-ii/the-hollow-brass" cle="barres" />
        <Choix
          titre="If your players get tired of puzzling it out"
          options={[
            {
              quoi: 'Go through the grate',
              test: 'Lockpicking DC 12',
              prix: '1 damage',
              suite: 'With the grate unscrewed, one character crawls through the scalding duct, comes out behind the door, and opens it for the others.',
              rate: 'the screws snap and steam hisses through the whole room. Noise goes up by 1.'
            }
          ]}
        />
        <p>
          On the inside, the door has an ordinary handle, so they won’t need the song on the way back.
        </p>

        <BookHeading>Noise wakes the machines</BookHeading>
        <p>
          At the first mistake, or at the latest when this door opens, something clicks far off in the ruin, then stops. That is when to explain Noise to your players.
        </p>
        <RuleBox title="How to track Noise" label="Rule">
          <p>
            Noise runs from 0 to 3. Show it with a die in the middle of the table.
          </p>
          <p>
            It goes up by 1 for a mistake in a puzzle, a door forced open, or a fight lasting more than two rounds. Within the same room, further mistakes no longer count, but a forced door always does.
          </p>
          <p>
            Tell your players only that noise wakes things up. The rest is for you.
          </p>
          <p>
            <strong>At 1,</strong> a metal spider wakes in the room where the living shepherd is.
          </p>
          <p>
            <strong>At 2,</strong> the giant in the gallery wakes in turn. It is a centurion, the mechanical soldier of the Dwemer.
          </p>
          <p>
            <strong>At 3,</strong> a second centurion joins it, and its footsteps echo through the entire ruin. At that point, tell your players frankly that they will have to run, because nobody wins against two centurions. They never leave the gallery.
          </p>
        </RuleBox>
        <p>
          Give out the puzzle clues one at a time, in order. If the last one isn’t enough, a character eventually finds the answer by trial and error, and Noise goes up by 1.
        </p>
      </BookSection>

      <BookSection title="The corridor where the chalk is wrong">
        <ALire>
          <p>
            Beyond the door is a long corridor. A small lamp comes on near you, then another a little farther along, and so the light travels all the way to the end. The floor is made of large slabs in even rows, with a copper strip running across it halfway along. Someone has drawn crosses in chalk.
          </p>
          <p>
            Under one of the last lamps, a man in a green jacket lies across the passage, one arm stretched toward the exit. The blood around him has dried. A shepherd’s staff sticks out of his pack, notched in two places.
          </p>
        </ALire>
        <p>
          Show your players the drawing. There are sixteen rows, with row 1 right in front of them and row 16 at the edge of the exit. Four are trapped, and blades spring out of the walls there at leg height.
        </p>
        <Plan id="act-ii/the-hollow-brass" cle="dalles" />
        <RuleBox title="Which slabs are trapped" label="Puzzle">
          <p>
            <strong>What they see.</strong> Crosses on rows 3, 6, and 9, the copper strip between 8 and 9, the body on 11, and a small metal hatch in the right-hand wall, near row 1. Make a point of the copper strip, because everything depends on it.
          </p>
          <p>
            <strong>How it works.</strong> Every third row is trapped, but the count starts again from zero after the copper strip.
          </p>
          <p>
            <strong>The solution.</strong> Step over 3, 6, 11, and 14. Row 9 is harmless, despite its cross. With those four numbers, they can cross without a roll, both going in and coming back.
          </p>
          <p>
            <strong>On a mistake.</strong> The blades slash at the character’s legs for 1d8 damage, and Noise goes up by 1. They slide straight back in, ready to spring out again.
          </p>
          <p>
            <strong>With a staff.</strong> Probing the slabs is a good idea. The blades hit nothing but wood, but the first time they snap, Noise goes up by 1.
          </p>
          <p>
            <strong>The clues.</strong> Ask why the man died on 11, when he was marking every third row. Then have them count the rows starting from the copper strip. Finally, a Perception roll, DC 12, reveals that the trapped slabs stick up by a hair.
          </p>
        </RuleBox>
        <Choix
          titre="If your players get tired of puzzling it out"
          options={[
            {
              quoi: 'Run across',
              test: 'Athletics DC 14',
              suite: 'The character gets through between two sweeps of the blades. Everyone makes their own roll.',
              rate: 'the blades drive them back to the entrance with 1d8 damage, and Noise goes up by 1.'
            },
            {
              quoi: 'Open the hatch in the right-hand wall',
              test: 'Lockpicking DC 12',
              suite: 'It hides a lever that stops the blades or starts them up again, including against the mercenaries in scenario 7.',
              rate: 'the lever jams with a terrible screech. Noise goes up by 1.'
            }
          ]}
        />

        <BookHeading>The man in the green jacket</BookHeading>
        <p>
          This shepherd was in the lead, probing the floor with his staff. The blades snapped against the wood at row 3, then at row 6. He thought he had it figured out, so he put the staff away and marked row 9 without testing it, for his two friends. He stepped over it, and he died two rows farther on.
        </p>
        <p>
          He was in his thirties, with a shepherd’s hands. His jacket is too big for him, the sleeves turned back twice. Make sure your players notice this, because his brother is still looking for him.
        </p>
      </BookSection>

      <BookSection title="Someone is knocking behind the right-hand door">
        <p>
          The corridor opens into a round room, the junction. An enormous hum fills it, rising until it rattles their teeth, sinking almost to silence, then rising again, about once every ten seconds. At its lowest, they can make out someone banging on a pipe behind the right-hand door. Three knocks, a pause, three knocks.
        </p>
        <p>
          Three round doors, to the left, straight ahead, and to the right, are closed by metal leaves like the pupil of an eye. In the center, a metal drum sits on a stand. To open a door, you strike this drum at the right moment in the hum.
        </p>
        <Plan id="act-ii/the-hollow-brass" cle="carrefour" />
        <RuleBox title="The drum that opens the doors" label="Puzzle">
          <p>
            <strong>What they see.</strong> A wave engraved on the edge of the stand, with a dot on the rising slope, a solid circle at the crest, and an empty circle in the trough. The same marks appear beside the doors. On the left, the dot. Straight ahead, the solid circle. On the right, the empty circle.
          </p>
          <p>
            <strong>How it works.</strong> The wave is a picture of the hum. The mark beside a door shows when to strike, and it takes a single blow.
          </p>
          <p>
            <strong>The solution.</strong> For the left-hand door, strike while the hum is rising. For the one straight ahead, at its loudest. For the right-hand one, at its quietest.
          </p>
          <p>
            <strong>How to play it.</strong> Raise and lower your hand slowly with the sound, and have a player tap the table at the moment they choose. Allow them a second either way.
          </p>
          <p>
            <strong>On a mistake.</strong> Striking several times, or while the hum is falling, makes the stand snap. Nothing opens and Noise goes up by 1. A blow on another door’s mark simply opens that other door.
          </p>
          <p>
            <strong>The clue.</strong> Trace the wave on the drawing with one finger, in time with your other hand.
          </p>
        </RuleBox>
        <Plan id="act-ii/the-hollow-brass" cle="tambour" />
        <p>
          Only one door stays open at a time, and each new one that opens closes the last. Behind the left-hand door and the one straight ahead, a lever on the inside lets them come back. The room on the right has no lever, which is how the shepherd got caught. Warn your players, so that they think of leaving someone at the drum.
        </p>
        <Choix
          titre="Where the players can go"
          options={[
            {
              quoi: 'Take the left-hand door',
              suite: 'It opens on the crawlway, a tunnel so low that they have to crawl, with heavy armor taken off and dragged behind. It bypasses the Guardroom and comes out on the catwalk in the gallery. Go to “The giant asleep in the wall.”'
            },
            {
              quoi: 'Take the door straight ahead',
              suite: 'This is the main route, through the Guardroom. Go to “Three cubes in front of a door.”'
            },
            {
              quoi: 'Take the right-hand door',
              suite: 'It’s a dead end, and the living shepherd is shut in there. Go to “A man hiding under the workbench.”'
            },
            {
              quoi: 'Pry open the leaves of a door by force',
              test: 'Athletics DC 14',
              prix: 'Noise +1',
              suite: 'The door gives way, broken for good. In scenario 7, the mercenaries will be able to get through it too.',
              rate: 'the leaves snap shut on the character’s arms for 1d6 damage, and the door stays closed.'
            },
            {
              quoi: 'Search the walls',
              prix: '1 hour',
              suite: 'Near the corridor they came in by, a pivoting panel hides a staircase. It climbs to a large door in the cliff, above the narrows, closed from the inside by two bolts. This is a second way out, and nobody is watching it.'
            }
          ]}
        />
      </BookSection>

      <BookSection title="A man hiding under the workbench">
        <p>
          The right-hand door opens on a repairman’s workshop. A stool lies overturned, and on the workbench at the back, a pair of pliers has been gripping the same screw since the day the Dwemer vanished. Three Dwemer words are engraved in the metal, each with a small drawing.
        </p>
        <p>
          In the corner to the left of the entrance stands a metal spider the size of a dog, the Keeper of the Plans. With five or more players, a second one clings to the ceiling directly above. At Noise 0, they are asleep. From 1 up, they attack anyone standing upright, but they mistake anyone on all fours for a machine.
        </p>
        <p>
          The shepherd learned this the hard way. The slam of his door had woken the spider, and he spent the first night flat on his stomach before it went back to sleep. His steady knocking on the pipe doesn’t bother it, because the old ruin is forever clanking and hissing. When he sees the party come in, he waves both hands at the floor to get everyone down.
        </p>
        <Plan id="act-ii/the-hollow-brass" cle="veilleur" />
        <Choix
          options={[
            {
              quoi: 'Crawl over to him on all fours',
              suite: 'No roll is needed. If a spider is awake, it comes and prods a character with the tip of one leg, then goes back to its corner.'
            },
            {
              quoi: 'Fight the spider',
              suite: 'If it lasts more than two rounds, Noise goes up by 1. The wreck contains a vial of oil, which gives +2 to one roll to open or jam a machine.'
            },
            {
              quoi: 'Look at the words engraved on the workbench',
              suite: 'They are an apprentice’s writing exercise. The drawings make it possible to read “push,” “carry,” and “grip,” the three words on the Guardroom door.'
            }
          ]}
        />

        <BookHeading>The third shepherd wants to know where his friend is</BookHeading>
        <p>
          His name is Tamsin if your party comes from Wayrest, Iddar if they come from Sentinel. He dreamed of buying a flock of his own. He doesn’t come out of hiding right away, because first he checks them for pointed ears.
        </p>
        <p>
          “Are you with them? The ones who pay?” If they reassure him, he cries, and apologizes for it. “The one in the green jacket, I know. I was right behind him. But the other one? He took the door straight ahead. I called to him for two days. Have you seen him?”
        </p>
        <p>
          That friend died in the Guardroom, and the party may have already seen his body. Let your players choose their answer. The shepherd nods, then asks if they have any bread, and he talks while he eats.
        </p>
        <p>
          “We ran the last bit of the corridor, didn’t even look. He was messing around with the drum, and I was poking around in here. His door opened, mine closed.” For ten days, he has been licking the water off the pipes.
        </p>
        <p>
          He also knows about the secret staircase at the junction. “The panel swings round, near the corridor. I’d gone right up to the top. There were just two bolts to pull.” He stops chewing. “But we’d only had half the money. We’d get the rest when the job was done. So I came back down.”
        </p>
        <Choix
          options={[
            {
              quoi: 'Take him with them',
              suite: 'He walks badly and needs a shoulder to lean on. If your players are worried about him, he can wait at the junction. In scenario 7, his story will make the mercenaries think twice.'
            },
            {
              quoi: 'Leave him here and promise to come back',
              suite: 'He agrees in return for a flask of water, and he asks their names, so he’ll know who to call for. His door will close the next time another one opens. One well-timed blow on the drum will be enough to free him.'
            }
          ]}
        />
      </BookSection>

      <BookSection title="Three cubes in front of a door">
        <p>
          The door straight ahead leads to the Guardroom, a large square chamber where three metal cubes rest on three pedestals. At the far end is a heavy door with no handle, and in it are three square holes the size of the cubes.
        </p>
        <p>
          The second shepherd is lying there, in front of the middle hole, with a square burn on his chest. One of the cubes is still hissing softly on its pedestal, and the air smells of singed wool.
        </p>
        <Plan id="act-ii/the-hollow-brass" cle="garde" />
        <RuleBox title="Which cube goes in which hole" label="Puzzle">
          <p>
            <strong>What they see.</strong> The holes are at chest height, with a Dwemer word under each. From left to right: “push,” “carry,” and “grip.” The spider’s workbench teaches them to read these, or a Lore (Dwemer) roll, DC 12. Here “carry” means to hold up a weight, so tell your players that.
          </p>
          <p>
            <strong>What they feel when they touch them.</strong> The first cube is as heavy as a man, and it takes two people to lift it. The second is a magnet, and the weapon of whoever carries it stays stuck to it until it’s in place. The third spits steam and deals 2 damage, unless it’s handled through a wet cloth.
          </p>
          <p>
            <strong>How it works.</strong> The word under the hole describes the job the cube does.
          </p>
          <p>
            <strong>The solution.</strong> Steam pushes, on the left. The heavy cube presses down on a pillar and carries the great door, in the middle. The magnet grips metal, on the right. Each correct answer produces a click, and at the third, the door rises and stays up.
          </p>
          <p>
            <strong>On a mistake.</strong> The hole spits the cube back at whoever was carrying it, dealing 1d6 damage, and Noise goes up by 1. A metal arm comes down from the ceiling and puts the cube back on its pedestal.
          </p>
          <p>
            <strong>The clues.</strong> Suggest looking into the holes. They can see the end of a pipe on the left, the top of a pillar in the middle, and iron filings stuck to the inside on the right. Then remind them of the burn on the dead man. He had tried the steam cube in the middle.
          </p>
        </RuleBox>
        <Plan id="act-ii/the-hollow-brass" cle="cubes" />
        <Choix
          titre="If your players get tired of puzzling it out"
          options={[
            {
              quoi: 'Lever the door up with a bar',
              test: 'Athletics DC 15',
              prix: 'Noise +1',
              suite: 'It rises about two hand-widths. They wedge it, and everyone slides underneath.',
              rate: 'the bar bends and the door drops back down.'
            },
            {
              quoi: 'Go around by the crawlway',
              suite: 'The party returns to the junction and opens the left-hand door.'
            }
          ]}
        />
      </BookSection>

      <BookSection title="The giant asleep in the wall">
        <p>
          Only one room still lies between the party and the workshop, a gallery that takes two rounds to run through. In the first alcove on the left stands the centurion, as tall as two men, connected to the wall by three thick steam pipes.
        </p>
        <p>
          Coming from the Guardroom, they enter at ground level. Coming from the crawlway, they arrive four meters up, on a catwalk fixed to the left-hand wall, with a ladder at the far end. Halfway along, a heavy iron gate hangs from the ceiling on a chain fastened to the right-hand wall. It can fall without touching the catwalk.
        </p>
        <p>
          At the far end, near the ladder, a small door one and a half meters high opens by itself as the party approaches. That is the workshop. Point it out to your players as soon as they enter, and make it clear that the centurion is too big to fit through.
        </p>
        <Plan id="act-ii/the-hollow-brass" cle="galerie" />

        <BookHeading>At Noise 0 or 1, the centurion is asleep</BookHeading>
        <p>
          A thin stream of steam puffs from its helmet at regular intervals, and nothing else moves. Warn your players that running or a bright light will wake it.
        </p>
        <Choix
          options={[
            {
              quoi: 'Sneak past very quietly',
              test: 'Stealth DC 13, group roll',
              suite: 'It’s enough for half of them to succeed, whether on the ground or on the catwalk. The centurion’s head swivels to follow them, then returns to its place. They will have to roll again on the way back.',
              rate: 'the centurion steps out of its alcove. The characters whose rolls succeeded act before it does.'
            }
          ]}
        />

        <BookHeading>At Noise 2, it is awake</BookHeading>
        <p>
          It advances on the nearest intruder and never runs. It can be beaten, but it is very tough, and the safest course is to slow it down and make for the small door. Its arm can reach the catwalk, so anyone who stops up there is in danger.
        </p>
        <Choix
          options={[
            {
              quoi: 'Cut one of its pipes',
              test: 'Lockpicking or Athletics DC 13',
              suite: 'Starved of steam, it loses its next turn. This works three times, once per pipe.',
              rate: 'the pipe holds. If the roll misses by 1 to 4, it breaks anyway, and the steam deals 1d6 damage to the character.'
            },
            {
              quoi: 'Drop the gate on it',
              prix: 'The way back',
              suite: 'One character lures it under the gate, another unhooks the chain. The centurion takes 2d6 damage and is pinned for two rounds. But the gate now blocks the room, and they will have to go back by the catwalk and the crawlway.'
            },
            {
              quoi: 'Run to the small door',
              suite: 'The run takes two rounds. On the ground, the centurion attacks one character each round. On the catwalk, it can only catch stragglers who stand still. The workshop is out of its reach.'
            }
          ]}
        />

        <BookHeading>At Noise 3, there are two of them</BookHeading>
        <p>
          If Noise reaches 3 while they are crossing, huge footsteps boom from a tunnel at the far end on the right. The second centurion arrives in two rounds, with no pipes to cut and too far from the gate. They have to reach the small door before it does.
        </p>
        <p>
          If Noise was already at 3, both of them can be heard walking from as far away as the Guardroom. Advise your players to take the crawlway. One character can run along the catwalk making a racket to draw them to the other end, at no risk as long as they don’t stop. The others climb down the ladder behind the centurions’ backs, and the runner joins them.
        </p>
      </BookSection>

      <BookSection title="A ship with no mast and no sail">
        <ALire>
          <p>
            You come in through the small door bent double. As you straighten up, you look for the ceiling and can’t find it. A metal ship as big as an inn rests on trestles in the middle of the room. It has no mast and no sail. On the workbenches, the tools are arranged by size, next to a cup.
          </p>
          <p>
            Great copper arms hold three spheres above the hull. And at the very back, against the wall, a small blue light is pulsing in the dark. Three flashes, a pause, three flashes. It keeps time with the song, and that is where the song is coming from.
          </p>
        </ALire>
        <p>
          Let your players wander around, touch the hull, and look in the cup, where there’s a dry brown ring, like old tea. The machines don’t come in here. Ten minutes’ rest restores 1d6 Health and 2 Magicka to each character.
        </p>
        <Plan id="act-ii/the-hollow-brass" cle="atelier" />

        <BookHeading>The builders’ journal</BookHeading>
        <p>
          At the foot of the hull, the engineers’ working notebook lies open on a stand. Its pages are metal, and it can be taken right away. Three of the drawings make sense even to someone who can’t read the text. Describe them one by one.
        </p>
        <ul>
          <li>Two circles, one in front of the other, above a ship. “Departure when the two moons are one.”</li>
          <li>A small crystal set into a lock. “The small crystal is the key to the old machine, up there.”</li>
          <li>An enormous crystal in the middle of the hull. “To lift the hull, a much bigger stone is needed, the heart.”</li>
        </ul>
        <p>
          A character with knowledge of the Dwemer reads the sentences without a roll, and so does a party that has the manual or the mine survey. For anyone else, show only the drawings. Their contact in the city will read them the text at the end of scenario 7.
        </p>
        <Choix
          titre="Taking a closer look at the ship"
          options={[
            {
              quoi: 'Study the hull and the drawings',
              test: 'Lore (Dwemer or stars) DC 13',
              suite: 'The character finds an empty socket in the hull, big enough to sit in. They realize that two crystals are needed, the small key and the enormous heart. In scenario 8, they will have +2 to convince a scholar.',
              rate: 'the character comes away with the right pages and a completely wrong theory, which a scholar will correct later.'
            }
          ]}
        />

        <BookHeading>The tablet locked beneath the spheres</BookHeading>
        <p>
          Next to the journal, a locked frame protects the tablet, with the plans of the ship and the route to Masser. This is the treasure the Thalmor want. The frame is opened with the three spheres hanging above the ship, which can be reached by climbing onto the trestles.
        </p>
        <RuleBox title="The three copper spheres" label="Puzzle">
          <p>
            <strong>What they see.</strong> In the center, the biggest is Nirn, the characters’ world. Around it, two moons can be slid by hand along circular rails, Secunda on the small rail and Masser on the large one. Name them clearly.
          </p>
          <p>
            <strong>How it works.</strong> The moons have to be put back where they were on the day of departure, one in front of the other, as in the previous night’s sky.
          </p>
          <p>
            <strong>The solution.</strong> With their backs to the small door, they slide both moons all the way to the right, each against the stop on its rail. Nirn, Secunda, and Masser are then in a straight line. The frame opens, and a copper needle points to a spot on Masser, the place where the ship was supposed to land.
          </p>
          <p>
            <strong>On a mistake.</strong> Nothing breaks and Noise doesn’t change. If the moons are lined up anywhere other than against the stops, the frame shudders without opening, and you can tell your players they’re almost there.
          </p>
          <p>
            <strong>The clues.</strong> The first drawing in the journal, then your sheet of paper from the night before, then the two stops, which are both on the same side.
          </p>
          <p>
            <strong>With a Khajiit in the party.</strong> The cat-folk live by the rhythm of the moons, whose position at a Khajiit’s birth decides what form that Khajiit will have as an adult. Give the player the solution and let them explain it to the others.
          </p>
        </RuleBox>
        <Plan id="act-ii/the-hollow-brass" cle="spheres" />
        <Choix
          titre="If your players get tired of puzzling it out"
          options={[
            {
              quoi: 'Force the frame',
              test: 'Lockpicking DC 14',
              suite: 'The tablet comes out intact.',
              rate: 'a corner of the tablet breaks off and stays in the frame, along with a piece of the route to Masser. In scenario 10, that route will be harder to calculate.'
            }
          ]}
        />
      </BookSection>

      <BookSection title="The crystal that keeps the ruin alive">
        <p>
          Against the back wall, the small crystal is set in a metal mount, cold and humming under their fingers. Just below it are five small bars and a mallet, the same as at the entrance. Point them out to your players.
        </p>
        <p>
          Before anyone touches it, spell out the danger. The whole ruin lives off this crystal and will react if it’s torn out, even if they put a rock in its place. Advise them to take the tablet first, then let them talk it over.
        </p>
        <Choix
          titre="What the players can do with the crystal"
          options={[
            {
              quoi: 'Shut down the ruin before taking it',
              suite: 'Play “The song backward.” After that the crystal comes out safely, but the traps die with the ruin and will be no use against the mercenaries.'
            },
            {
              quoi: 'Tear it out and run',
              prix: 'Noise 3 and all heavy armor',
              suite: 'Play “Running with the crystal.” Tell them beforehand that nobody can drag heavy armor through the crawlway with two centurions behind them. The traps will work until dawn.'
            },
            {
              quoi: 'Leave it there',
              suite: 'The party leaves with the tablet and the journal, and the ruin goes on singing. But the mercenaries will come down and take the crystal, and the party will have to get it back from them in scenario 7.'
            }
          ]}
        />

        <BookHeading>How to shut down the ruin</BookHeading>
        <RuleBox title="The song backward" label="Puzzle">
          <p>
            <strong>What they see.</strong> A page of the journal shows two sequences of bars. The first is the song from the entrance, next to a door. The second is the same song backward, next to a centurion lying down. So the answer is written out for them, and that’s intentional, to reward a party that reads.
          </p>
          <p>
            <strong>How it works.</strong> Played forward, the song starts the ruin up. Played backward, on the small bars, it stops it.
          </p>
          <p>
            <strong>The solution.</strong> The middle one, the shortest, the longest, then two breaths of silence.
          </p>
          <p>
            <strong>On a mistake.</strong> A jet of steam deals 2 damage to the musician, and Noise goes up by 1.
          </p>
          <p>
            <strong>The clues.</strong> The page of the journal, if nobody has turned to it. Then ask what could have happened to that centurion lying down.
          </p>
        </RuleBox>
        <Plan id="act-ii/the-hollow-brass" cle="berceuse" />
        <p>
          On the last note, the humming stops, the lamps dim, the machines freeze, and all the doors open. This mountain had not been silent for thousands of years. Wait for a player to speak before you go on.
        </p>
        <Autrement titre="If the party wants to sleep in the silent ruin">
          <p>
            With at least 1 point of Head Start, they can, and they lose 1, which may add a mercenary. The company arrives in the evening, doesn’t dare go down, and camps on the trail. Scenario 7 then begins in the morning. At 0, voices are already echoing in the shaft and nobody gets a wink of sleep.
          </p>
        </Autrement>

        <BookHeading>Running with the crystal</BookHeading>
        <p>
          Once the crystal is torn out, the song turns into a howl and tools rain down off the workbenches. In the gallery, both centurions are up. One of them kneels at the small door and thrusts its arm through up to the shoulder, groping around.
        </p>
        <p>
          Your players will think they’re trapped. Show them right away the rungs above the small door, which lead up to a trapdoor. It opens onto the gallery catwalk.
        </p>
        <p>
          The run lasts two rounds, with the centurions right below, arms raised. Halfway across, a metal fist hits the catwalk from underneath and buckles it. Everyone makes an Athletics roll, DC 12. On a failure, the character falls to their knees and takes one attack before getting up again.
        </p>
        <p>
          They abandon their heavy armor at the mouth of the crawlway and crawl to the junction, where the shock has jammed all three doors open. The spider is awake, but it stays in its own room. In the corridor, rows 3, 6, 11, and 14 are still trapped.
        </p>
        <Autrement titre="If the party had destroyed the first centurion">
          <p>
            The second one wakes up alone and plays both parts, at the small door and then under the catwalk.
          </p>
        </Autrement>
        <Autrement titre="If a centurion is guarding the gallery but the crystal is still in place">
          <p>
            The trapdoor, the catwalk, and the crawlway can be used in this case too, without a roll, as long as nobody stops.
          </p>
        </Autrement>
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
            note: 'Armor 1. This is the Keeper of the Plans. It doesn’t leave its room.'
          },
          {
            nom: 'Dwarven Centurion',
            nombre: '1, and a second if Noise is at 3',
            sante: 36,
            garde: 13,
            attaque: 16,
            degats: '2d6',
            note: 'Armor 2. The first loses a turn for each pipe cut. They don’t leave the gallery.'
          }
        ]}
      />

      <BookSection title="A brother waits outside">
        <p>
          At the junction, the party can finally catch their breath. Remind your players about the shepherd shut in his room, if they promised him they’d come back.
        </p>
        <p>
          If he is with them, he sits down against the drum and asks to see what they found. His two friends died for it, and nobody has told him what it was. He takes the tablet with the tips of his fingers, or the journal if they don’t have the tablet, and waits for an explanation. Let your players give it.
        </p>
        <p>
          “So they wanted to go to the moon. And so do the elves.” He hands it back to them. “Us, they only sent us down to try out the traps. You think they’re going to let you go home with that?”
        </p>
        <p>
          Fill in anything they miss, because what follows depends on it. The Thalmor want to go to Masser. The small crystal is the key to a machine up there. A ship like this won’t fly without a much bigger crystal. If the shepherd isn’t there, go over these points with your players before they climb out.
        </p>
        <p>
          Meanwhile, the mercenaries have taken up position in the narrows, west of the plateau, on the only trail down to the valley. Ask your players which way they’re going out.
        </p>
        <Plan id="act-ii/the-hollow-brass" cle="plateau" />
        <Choix
          titre="Which way out"
          options={[
            {
              quoi: 'Climb back up the shaft',
              suite: 'Mention the blue rope. If Yara was paid, it has fallen to the bottom of the shaft, and the party knows someone is waiting for them. If not, it’s still hanging there, which proves nothing.'
            },
            {
              quoi: 'Take the hidden staircase at the junction',
              suite: 'The shepherd shows them the pivoting panel. Without him, it takes an hour to find. The staircase leads to the door in the cliff, which the mercenaries believe to be sealed.'
            },
            {
              quoi: 'Wait for the mercenaries down below',
              suite: 'It’s a good idea if the ruin is still running, for example by using the lever in the corridor to start the blades again at the right moment.'
            }
          ]}
        />

        <BookHeading>The shepherd in the wool cap</BookHeading>
        <p>
          Read this text when they come out of the shaft.
        </p>
        <ALire>
          <p>
            After all those hours underground, the icy air stings your eyes. The wind has come back, and the plateau looks deserted.
          </p>
          <p>
            A pebble rolls up against your boot. A man in a wool cap, lying flat behind a rock, signals you to get down. He counts you with his finger, counts you again, then cranes his neck to see if anyone else is coming out of the shaft.
          </p>
        </ALire>
        <p>
          He is a shepherd from the pass, the brother of the dead man in the green jacket. Every evening for ten days, he has climbed up here by a rock face only he knows, and he watches the shaft without daring to go down. He speaks in a whisper.
        </p>
        <p>
          “There was one with a green jacket. Too big for him. It’s mine, I lent it to him because he’d be cold down there.” He wipes his nose. “He’s my brother. Did you see him?”
        </p>
        <Choix
          options={[
            {
              quoi: 'Tell him the truth',
              suite: 'He asks if his brother suffered, and what he died for. Then he points to the narrows. “There are people with weapons over there. I think it’s you they’re waiting for.” In scenario 7, the Perception roll to spot the ambush drops from DC 15 to DC 12, and the shepherd will help the party once from the heights.'
            },
            {
              quoi: 'Lie or say nothing',
              suite: 'Their faces tell him enough. He glances toward the narrows and disappears among the rocks without warning them. In scenario 7, he will try to hinder their escape.'
            }
          ]}
        />
        <p>
          If the third shepherd is there, he breaks the news himself, and the two men hold each other for a long time. The survivor is too weak for the rock face and will follow the party down to the valley. If he is still under his workbench, the brother has to be told, and the people of the pass will go and get him. Otherwise, he will starve to death.
        </p>
        <p>
          Your players may want to leave by the rock face. The shepherd looks at their packs and shakes his head. “You hang on up there by your fingertips. With that on your back, you’ll fall.”
        </p>
        <Autrement titre="If the party comes out by the door in the cliff">
          <p>
            The brother saw them open it. He joins them on the ramp outside the door, a finger to his lips, and points to an archer lying in wait below. He asks the same question, even more quietly. Skip the read-aloud text; the rest doesn’t change.
          </p>
        </Autrement>
        <Autrement titre="If the party waits below">
          <p>
            The brother leans over the shaft and whispers his question into the dark. Since the walls carry sound, everyone hears it.
          </p>
        </Autrement>
        <Autrement titre="If a shepherd died at the pass because of the party">
          <p>
            The people of the pass haven’t forgiven the characters for that death in scenario 5. No brother is there to wait for them or warn them, and nobody will go and fetch a shepherd left below.
          </p>
        </Autrement>

        <BookHeading>The end of the session</BookHeading>
        <p>
          They still have to get all this back to their contact in the city, and the only trail goes through the narrows. End the session as the party sets off, or starts down the ramp from the cliff. If they have stayed underground, end it when they put out their lamps to wait in the dark. Scenario 7 picks up at that very moment.
        </p>
      </BookSection>

      <BookSection title="What to write down for later">
        <p>
          Each character gains +1 in a skill they used tonight. Write down the remaining Head Start, then check off what happened at your table.
        </p>
        <p>
          The party keeps the journal whatever happens, even after a disastrous escape, because Act III needs it.
        </p>
        <Bilan
          lignes={[
            { fait: 'The party has the whole tablet.', change: 'They have the plans of the ship and the route to Masser. The mercenaries are there to take them.', quand: 'Scenarios 7 to 10' },
            { fait: 'The tablet lost a corner.', change: 'A piece of the route is missing, and the landing point will be harder to calculate.', quand: 'Scenario 10' },
            { fait: 'The party shut down the ruin and took the crystal.', change: 'They have the key to the Pylon, and the traps are dead.', quand: 'Scenario 7' },
            { fait: 'The party tore out the crystal.', change: 'They have the key to the Pylon. The traps work until dawn, and the lever in the corridor controls the blades.', quand: 'Scenario 7' },
            { fait: 'The party left the crystal.', change: 'The mercenaries go down to get it. The party will have to take it back from them.', quand: 'Scenario 7' },
            { fait: 'A door at the junction was forced.', change: 'It stays open, for the mercenaries too.', quand: 'Scenario 7' },
            { fait: 'Yara was paid to keep watch.', change: 'Her cut rope warns the party. If Head Start was at 0 when they reached the shaft, the mercenaries have captured her. Otherwise, she is hiding at the top of the scree slope, a bank of loose stones in the narrows.', quand: 'Scenario 7' },
            { fait: 'The survivor, Tamsin or Iddar, got out with the party.', change: 'He tells the mercenary captain what the Thalmor’s promises are worth. +2 to convince the captain.', quand: 'Scenario 7' },
            { fait: 'The party told the shepherd in the cap the truth.', change: 'He helps them from the heights. If the party promised the people of the pass, in scenario 5, that they would look for the three shepherds, that promise is kept.', quand: 'Scenario 7' },
            { fait: 'The party lied to the shepherd in the cap, or a shepherd died at the pass in scenario 5.', change: 'Stones will fall on the characters if they flee by the scree slope.', quand: 'Scenario 7' },
            { fait: 'A character realized that the ship is missing two crystals.', change: '+2 to convince a scholar to help the party.', quand: 'Scenario 8' }
          ]}
        />
      </BookSection>
    </ScenarioPage>
  )
}
