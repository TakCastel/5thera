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

export const metadata: Metadata = { title: 'Course for the Stars' }

export default function Page() {
  return (
    <ScenarioPage id="act-iii/course-to-the-stars">
      <BookSection title="In short">
        <p>
          Tonight, your players leave the world. At the beginning of autumn they were locked up in a mountain prison, and now they are aboard the Hope of Cyrodiil, a flying ship with a Dwemer hull, bound for Masser, the great red moon.
        </p>
        <p>
          Below them, the Numidium, a metal giant unleashed by the High Elves, is marching on the Imperial City, the capital of the Empire. Only the moons can stop it. On Masser lies a very ancient machine that controls them, and the characters are on their way to wake it.
        </p>
        <p>
          The crossing takes one night. The ship climbs out of a storm and into the Void, the black and freezing space between Nirn and its moons. Then demons attack, and someone has to repair the hull at the end of a rope. Tell the players that the ship will get there no matter what. What they decide tonight is what shape it will be in, and who will still be on board. If they let it take too much damage, it will crash and they won’t be able to go home. If they try to protect it at any price, a friend may die.
        </p>
        <p>
          They can’t wait for another night. The small white moon, Secunda, passes in front of Masser this evening. It will pull the ship halfway, and then Masser will take over. In two days comes the new moon, and for three days nothing will hold the giant back.
        </p>
      </BookSection>

      <BookSection title="What the players don’t know">
        <p>
          The ship flies thanks to a large blue crystal, its heart, which never stops singing. In the Void that song carries a very long way, as far as Oblivion, the realm of the Daedra, the demons of this universe. Prince Mehrunes Dagon, who loves destruction, will hear it and send an officer to mark the ship, so that he can find it again one day.
        </p>
        <p>
          <Pnj slug="master-artificer-helvion-sarn">Helvion Sarn</Pnj>, the ship’s artificer, knew about this danger. He kept quiet for fear that the voyage would be called off, and he will admit it at dinner.
        </p>
        <p>
          Finally, <Pnj slug="archmage-vaelion-sul">Vaelion Sul</Pnj>, the High Elf archmage who rebuilt the Numidium, will take off a few hours after the party in a flying ship of his own. He wants to use the machine on the moon to replace the history of the world with another one, in which there is no Empire. What he lacks is its key, the small crystal the characters are carrying, and he means to take it from them up there. He doesn’t appear tonight.
        </p>
      </BookSection>

      <BookSection title="Boarding">
        <p>
          The light is fading, and the storm is pounding on the courtyard doors. Below them, in the great cellar of the bastion, the party’s fortress, the last crates are being loaded. A pile of new blankets is waiting on the gangway, stamped with the seal of the Legion, with no note. The evening before, Legate Serena, who commands the army in the region, had asked the characters if they had enough.
        </p>

        <BookHeading>Goodbyes on the gangway</BookHeading>
        <p>
          Sergeant Dalia Cassia, who will be guarding the bastion’s door, has left her post for five minutes, which she isn’t used to doing. She comes to see the character who gave her a name the evening before, the person to write to if they don’t come home. She has folded the sheet of paper into her glove. “I’ve learned it by heart, in case it gets wet.” Then she points to the stairs. “When you get back, knock hard. I sleep badly, but I do sleep.”
        </p>
        <p>
          Caeso, the secretary, is checking the travelers off his list as they board. When he gets to the last character, his pen stops in the air. “If I check you off, you’re gone.” Let the player answer him, or make the mark for him.
        </p>
        <p>
          Then ask each player what the last thing is that their character slips into their pack.
        </p>
        <Autrement titre="If Dalia is dead">
          <p>
            Corporal Tarn, who took over from her, keeps the paper and guards the door. He makes the same promises, in a less steady voice.
          </p>
        </Autrement>

        <BookHeading>Your traveling companions</BookHeading>
        <p>
          Introduce them as they come aboard. Helvion is already on deck. This burly man of fifty-five grumbles from morning to night and checks everything three times, ever since a mine pump he approved without inspecting it killed two men. His life is at risk tonight, so make the players love him: he gives a character his own blanket, then scolds them for folding it badly.
        </p>
        <p>
          <Pnj slug="magister-calara-vorian">Calara Vorian</Pnj>, a magister of the Synod, one of the great schools of magic, is reciting the regulations to her three students. Sharp-eyed Aude climbs up a rope because the gangway is crowded. Tiberius is carrying his own bag and the other two’s. Corvus, the youngest, comes up, goes back down, and stays rooted at the bottom. A character can go and get him. Their work is called weaving: they take turns around the heart, calming it with spells, because without them it would race out of control.
        </p>
        <p>
          <Pnj slug="whisper-agent-silene-noct">Silene Noct</Pnj>, the spy from the rival school, the College of Whispers, found the best hammock before anyone else. She and Calara have signed a truce and no longer speak to each other. They talk through Helvion, who repeats what they say.
        </p>
        <p>
          <Pnj slug="mananaut-savant-irius-quill">Irius Quill</Pnj>, the scholar behind the voyage, has settled in near the helm with his notebooks and his scratched glasses. <Pnj slug="redoran-envoy-vedran-relas">Vedran Relas</Pnj>, the ambassador of the Dark Elves, comes aboard in ceremonial dress if the party is still his ally.
        </p>
        <Autrement titre="If Irius died in scenario 11">
          <p>
            Calara sits in his place with his notebooks and curses his handwriting. During the crossing, she tells the stories he used to tell, reading his notes aloud.
          </p>
        </Autrement>
      </BookSection>

      <BookSection title="A tour of the ship">
        <p>
          Show the players both maps while Helvion takes the characters around. The deck is open to the sky, with a rail along its edge. Its panes of enchanted glass will hold the air in once the ship is in the Void. At the front, a glassed-in cabin houses the helm, the pilot’s wheel.
        </p>
        <Plan id="act-iii/course-to-the-stars" cle="pont" />
        <p>
          Two hatches with ladders lead below deck. The forward hatch opens into the dormitory, and the aft hatch into the storeroom, where the food and tools are kept. The passageway runs between them, a corridor so narrow that two people can’t pass each other in it. Halfway along is the only door to the heart chamber.
        </p>
        <Plan id="act-iii/course-to-the-stars" cle="dessous" />
        <p>
          Don’t let the players confuse the heart, brought back from Anvil in scenario 9, with the shard, the thumb-sized crystal found in scenario 6 in the Hollow Brass. The shard is the key to the machine. This evening Calara gives the party back the lead casket that muffles its song. Ask who is carrying it. If nobody volunteers, it goes in the storeroom.
        </p>

        <BookHeading>The state of the ship</BookHeading>
        <p>
          Helvion goes below to light the heart. In the middle of the table, write down the Hull points you noted at the end of scenario 11, which measure how sound the ship is. If the saboteur Lucan did damage that nobody noticed, it shows now: a part rattles, a protective sign on the hull goes out. Take off 1 point for each fault, without going below 2.
        </p>
        <Autrement titre="If the players never found the saboteur">
          <p>
            Helvion comes back up with a split part. The break is too straight to be an accident. It was made with a saw. He takes out his inspection slips and compares the signatures.
          </p>
          <p>
            “Lucan Meroval. Lucan Meroval. And here, him again.” He folds the papers in four. “He used to ask me how my back was. Every morning.”
          </p>
          <p>
            <Pnj slug="saboteur-lucan-meroval">Lucan</Pnj>, the friendly man from the works, was working for the High Elves. He is no longer in the cellar. If the players want to go after him, Helvion holds them back: once the heart has been put out, it can’t be lit again the same evening. So Lucan escapes into the night.
          </p>
        </Autrement>

        <RuleBox title="The three stations" label="Rule">
          <p>
            At takeoff, and again during the repair, three stations have to be manned at the same time. The players divide them up, one character per station, and each one rolls once.
          </p>
          <p>
            <strong>The helm</strong> uses Lore (sky and stars) or Perception, <strong>the weaving</strong> uses Alteration or Composure, and <strong>the deck</strong>, with its ropes and hatches, uses Athletics. A character without a station can help someone at theirs and give them +2.
          </p>
          <p>
            <strong>Failed roll, even by one point.</strong> The player chooses: the ship loses 1 point of Hull, or their character takes the blow for it and loses 1d6 Health.
          </p>
          <p>
            <strong>Empty station.</strong> An ally mans it. Roll 1d20: on a 10 or less, the ship loses 1 point of Hull.
          </p>
          <p>
            <strong>Hull at 0.</strong> The ship still flies, and it will crash on arrival. From now on, each point lost hurts the nearest character instead, for 1d6 Health.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Takeoff">
        <Autrement titre="If the enemy army has surrounded the bastion">
          <p>
            The clock in scenario 11 was full, and High Elf archers are watching the courtyard. Warn the players before they divide up the stations: with arrows flying, the deck station goes up to DC 15. If the Imperial fleet attacked Alinor, the enemy capital, that army has gone back to defend it and nobody shoots.
          </p>
        </Autrement>
        <p>
          When everyone is aboard, read this text and go straight into the question.
        </p>
        <ALire>
          <p>
            The courtyard doors swing open above you, and all the rain that had gathered on them crashes down on the deck at once. Beneath your feet, the heart begins to sing, a note so low that the ropes tremble.
          </p>
          <p>
            The scaffolding slides downward. The workers go by one at a time, level with you, then below you. The ship is rising. The black sky widens, and a gust of wind rushes into the cellar. Everything tilts. The hull scrapes the wall in a shower of sparks. Below deck, one of the mages screams, and the heart’s note goes sour. A rope as thick as your arm snaps loose and whips across the deck at head height.
          </p>
        </ALire>
        <p>
          The helm, the heart, the rope. Who runs where?
        </p>
        <Choix
          titre="The three stations at takeoff"
          options={[
            {
              quoi: 'Take the helm',
              test: 'Lore (sky and stars) or Perception DC 13',
              suite: 'The ship rights itself and shoots through the opening, a hand’s breadth from the edge. The pilot gets +2 if Irius’s calculations were checked in scenario 10 and found to be correct.'
            },
            {
              quoi: 'Help the mages with the weaving',
              test: 'Alteration or Composure DC 13',
              suite: 'Fear has broken the four mages’ rhythm. The character beats time on the floorboards, and their voices come back together.'
            },
            {
              quoi: 'See to the deck',
              test: 'Athletics DC 13',
              suite: 'The character catches the rope in midair, ties it down, then slams the aft hatch shut with a shoulder. Rain had been getting into the storeroom that way.'
            }
          ]}
        />
        <p>
          Once all three rolls are made, the ship is out, and those on deck see the courtyard dropping away.
        </p>
        <ALire>
          <p>
            Down below, dozens of people are waving their caps in the downpour. In the middle of them, a small, drenched man clutches a list to his chest and doesn’t move. Near the door, someone is holding up a lantern at arm’s length. The faces fade first, then the courtyard, then the walls. You can still see the lantern when the clouds close.
          </p>
        </ALire>
        <p>
          The small man is Caeso, and the lantern is Dalia’s, or Tarn’s. Ask if anyone answers them, and how. A light or a spell could be seen from below, and the lantern would swing in reply.
        </p>
      </BookSection>

      <BookSection title="Above the clouds">
        <p>
          For a few minutes there is nothing to see but gray. Everyone comes back up on deck. Leave a silence, then read slowly.
        </p>
        <ALire>
          <p>
            The rain stops all at once. You have just broken through the clouds, and the streaming deck is bathed in golden light. The sun is setting. The storm stretches to the horizon like a white sea, with lightning underneath. Straight ahead is Masser. From the ground you could see only a crescent of it. From here you can make out the whole disk, immense, a red that is almost black, and the small white moon is passing in front of it.
          </p>
          <p>
            The clouds open over the Imperial City, no bigger than a coin beside its lake. On the plain, a speck of brass gleams, motionless. The clouds close. When they part again, the speck is closer to the city.
          </p>
        </ALire>
        <p>
          It is the Numidium, which moves forward whenever a cloud hides the moon from it. Let the players guess. If they need it, Calara, who is counting the seconds under her breath, tells them. “It walks when they close. In two days, it won’t need the clouds.”
        </p>

        <BookHeading>What each of them looks for</BookHeading>
        <p>
          Corvus has come up to the rail in spite of his fear. “My mother runs an inn in that valley. I wrote and told her I was copying books.” He leans out a little farther. “Do you think she saw us go by?”
        </p>
        <p>
          When someone has answered him, ask each player what their character is looking for down there: a house, someone they love, or the inn at Leanwell, their refuge in scenario 3. They write it on their character sheet. It is their character’s anchor, their reason to come home.
        </p>
        <RuleBox title="What the anchor is for" label="Rule">
          <p>
            A failed Composure roll gives -2 to all rolls, and it normally takes an ally’s action to shake it off. From now on, if an ally shouts out the character’s anchor, for example “Think of your mother’s inn!”, the -2 vanishes at once and the ally keeps their action.
          </p>
          <p>
            The rule applies until the final session. For your eyes only: in scenario 15, the machine can erase an anchor forever.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="A long night in the Void">
        <p>
          The sky turns violet, then black. The next few hours are calm, and each character recovers 1d6 Health and 2 Magicka. Take your time, because this is where the players will grow attached to the people they will have to protect later.
        </p>
        <ALire>
          <p>
            The wind drops, and it doesn’t come back. Along the rail, the glass panes light up one after another. Your feet gently leave the deck. In front of Tiberius’s nose floats a drop of water the size of a walnut, escaped from his canteen. He goes cross-eyed looking at it and doesn’t dare move.
          </p>
          <p>
            There are stars above you, on every side, and beneath the hull. Behind the ship floats a blue ball, and it is the entire world. Half of it is already in darkness. Cities are lighting up there by the dozen. Between the sea and the great lake, a long strip stays black.
          </p>
        </ALire>
        <p>
          That strip is the path the Numidium has taken from the coast. If anyone asks, Helvion looks for Kvatch, the city that was destroyed, and points to the spot where it ought to be shining.
        </p>
        <p>
          Everyone is almost weightless and gets around by pulling themselves along the ropes. Each character makes a Composure roll, DC 12, against vertigo. On a failure, they cling on with -2 to their rolls until someone shouts their anchor, which gives you a chance to try out the rule. Note who succeeds: they will get a bonus at the helm later in the night.
        </p>

        <BookHeading>Dinner in the corridor</BookHeading>
        <p>
          There is no dining room, so dinner is served in the passageway, with everyone in a row, their backs against one wall and their knees against the other. To let someone through, the entire row has to get up and back into the storeroom. Put the players through this at least once, since they will be fighting here later on. And Helvion’s soup won’t stay in the bowls. It drifts out in quivering balls that have to be caught with a spoon.
        </p>

        <BookHeading>Irius talks about the lost ships</BookHeading>
        <p>
          Irius raises his spoon like a glass. “To the Mananauts. They hated their soup too. Sorry, I’m starting at the end.” He is talking about the Empire’s explorers of long ago. “They made the round trip twice a year. I’ve read all their notebooks. And then one year, no more ships came back from Masser. Twenty years I’ve been looking for a name, a letter. Nothing.”
        </p>
        <p>
          Corvus asks in a small voice if they will have to wait for the moons to get home too. “No, no!” Irius answers. “To go up, we need them to pull us. On the way back, it’s Nirn that pulls us, any night we like. All we have to do is fall. Gently, I mean.”
        </p>
        <p>
          Make sure the players remember the story of the ships. In scenario 13, on the moon, a woman will ask them if one of those ships made it home.
        </p>

        <BookHeading>Calara and Silene argue</BookHeading>
        <p>
          Helvion is eating wedged between the two rivals. Corvus has fallen asleep, and his soup is drifting off toward the ceiling.
        </p>
        <p>
          “Helvion, tell the magister that her student’s dinner is leaving.”
        </p>
        <p>
          “Inform that lady that article nine forbids waking a mage at rest.”
        </p>
        <p>
          “This corridor’s one step wide,” says Helvion. “Sort it out yourselves.”
        </p>
        <p>
          With no interpreter, they finally have it out. “When the giant has been stopped, that machine will belong to scholarship,” says Calara. “We keep it and we study it.” Silene catches Corvus’s soup in a cup. “And the first person to steal the plans builds another one. We break it.” They both turn to the characters. “What about you?”
        </p>
        <p>
          Write down the answers word for word. In scenario 15 the choice will be real, and both women will remember what was said.
        </p>
        <Autrement titre="If Vedran is aboard">
          <p>
            Vedran is looking for a chronicler. “Where I come from, the elders will have it written that we were never afraid. My daughter will read that. I would like her to have the truth as well, with our mistakes and our dead.” He can’t do it himself. “I am an ambassador. Nobody believes what I write.” If a character promises, note their name for the epilogue of scenario 15.
          </p>
        </Autrement>

        <BookHeading>Helvion admits he hid a danger</BookHeading>
        <p>
          Save this scene for the end of the meal. Through the door, the song of the heart has been getting louder for an hour, and Helvion hasn’t eaten a thing.
        </p>
        <p>
          “The Dwemer journal, the one from the Hollow Brass, that told us which evening to leave. There are notes in the margins. Eleven warnings. I asked the translators to skip them.”
        </p>
        <p>
          “Warnings about what?” asks Calara.
        </p>
        <p>
          “About the heart. Out here you can hear it from a long way off, and there are things that come to look. I figured we were too small to interest them. I figured. I didn’t check.” He puts down his bowl, which floats right back up. “If I’d told you, you wouldn’t have come.”
        </p>
        <p>
          Let the players answer him. He accepts every reproach. There is no way to silence the heart without stopping the ship, but there is time to prepare.
        </p>
        <Choix
          options={[
            {
              quoi: 'Prepare for an attack',
              suite: 'The characters set up watches and tie themselves to the rail. At the start of the fight, the Perception test to act first is DC 12. If the players think to close the hatches, note that as well.'
            },
            {
              quoi: 'Hope that nothing comes',
              suite: 'Nobody is tied on, the attack takes them by surprise, and that Perception test goes up to DC 15.'
            }
          ]}
        />

        <BookHeading>The holes in the sky</BookHeading>
        <p>
          After the meal, the characters go back up for some air. Aude is on watch at the stern. The other three mages have gone down to the heart. Irius is leaning on the rail with his nose in the air.
        </p>
        <p>
          “Holes. The stars, I mean. When the gods built the world, some of them realized it was going to cost them their strength, and they ran away through the sky. Each one made a hole. The biggest is the sun. The light pours in from the other side, and all the magic with it.”
        </p>
        <p>
          He wipes his glasses and puts them back on. “When I was little, I wanted to look through. I think we’d have to get closer still.” If a character has another legend about the stars, from their people or their grandmother, this is the time to tell it. Then Aude calls them.
        </p>
        <Autrement titre="If Irius is dead">
          <p>
            Calara has stayed on deck for a moment with his notebooks. She reads out the legend, then the note he added in the margin: “Ask Calara if you can look through.” She closes the notebook and answers that she doesn’t know, then goes down to the weaving.
          </p>
        </Autrement>
      </BookSection>

      <BookSection title="Demons attack the ship">
        <ALire>
          <p>
            “There’s a star that’s getting bigger,” says Aude. She points it out to you, a red dot, a little to the left of Nirn.
          </p>
          <p>
            The star stretches, then tears open. The ship lurches, something grinds beneath the hull, and you are thrown against the rail. Now there is a great hole in the sky. Out of it come the glow of a forge, a smell of burning, and hundreds of little winged beasts. They are biting each other to get to the front, and they are coming toward you.
          </p>
        </ALire>
        <p>
          These are Dagon’s imps. In the second round his officer will follow them, to carve a mark on the door of the heart chamber. The grinding came from one of the hull plates, bent by the jolt. The characters will discover it after the battle.
        </p>
        <Plan id="act-iii/course-to-the-stars" cle="attaque" />

        <BookHeading>Who fights on deck and who goes below</BookHeading>
        <p>
          Tell the players what their characters see. Most of the imps swoop down on the deck and gnaw at the protective signs on the hull. The others head straight for the hatches. Below, Calara, Tiberius, and Corvus are weaving around the heart. If they stop, it will race out of control, so they can’t defend themselves.
        </p>
        <Plan id="act-iii/course-to-the-stars" cle="coursive" />
        <Choix
          titre="Where to stand"
          options={[
            {
              quoi: 'Fight on deck',
              suite: 'This protects the Hull. A character who jumps or climbs makes an Athletics roll, DC 13. If they fail it by 5 points or more, they go overboard. If they are tied on, they climb back by themselves and lose their next action. If not, they lose 1d6 Health per round until a companion spends an action to throw them a rope.'
            },
            {
              quoi: 'Hold the passageway',
              suite: 'This protects the mages. The corridor is so narrow that a single character on their feet stops the imps, with no roll.'
            },
            {
              quoi: 'Open the shard’s casket',
              suite: 'The small crystal sings brighter than the big one. Every swarm goes for whoever is holding it, and leaves the hull and the mages alone for as long as they keep it in their hand. The officer ignores it.'
            }
          ]}
        />

        <RuleBox title="The fight, round by round" label="Rule">
          <p>
            The imps fight in swarms, and each swarm counts as a single opponent that attacks the nearest character. The allies hold their own without any rolls. All Silene and Vedran can do is give +2 to a character next to them, once each.
          </p>
          <p>
            <strong>Round 1.</strong> Count one swarm for every two characters, rounded up. The first goes into the passageway and the others onto the deck. If the hatches are closed, the first one spends this round gnawing through them.
          </p>
          <p>
            <strong>Round 2.</strong> The officer lands at the stern and speaks. At the end of the round, if there is still a swarm on deck, the Hull loses 1 point. If there is a swarm in the passageway and nobody is holding it, Tiberius is badly wounded and won’t weave again tonight. With the hatches closed, this only happens at the end of round 3.
          </p>
          <p>
            <strong>Round 3.</strong> One last swarm arrives on deck. The officer goes below by the aft hatch, ripping it off if he has to, and walks toward the door of the heart chamber. At the end of the round, the Hull loses another 1 point if there is still a swarm on deck.
          </p>
          <p>
            <strong>Round 4.</strong> If the officer has reached the door, he carves his mark there at the end of the round. Mark or no mark, he then calls back his beasts and the fight stops.
          </p>
          <p>
            If the officer is driven off sooner, the hole closes, the swarms flee, and it is over at once.
          </p>
        </RuleBox>

        <BookHeading>The demons’ officer</BookHeading>
        <p>
          A tall warrior in black armor steps out of the hole and comes down toward the characters, walking on the Void as if on a staircase. He is a Dremora, a demon soldier, with the rank of kynreeve, the equivalent of a captain. The imps make way for him. His eyes search for whoever is in command.
        </p>
        <p>
          “Your stone has awakened my master, Mehrunes Dagon. I come to mark its door. Stand aside, and I will not touch you.”
        </p>
        <p>
          He is telling the truth, and he only strikes those who attack him or stand in his way. If someone asks what the mark is for, he answers frankly. “To find you again.” Warn the players that one on one, he is the stronger fighter. They don’t need to kill him. They only have to delay him until the end of round 4.
        </p>
        <Choix
          titre="What to do about the officer"
          options={[
            {
              quoi: 'Block the passageway',
              test: 'Defense DC 12, in round 3 and again in round 4',
              suite: 'One character spends their action on this. If they succeed, the officer strikes them but can’t get past. Hold him like this for both rounds, and he leaves without having touched the door.',
              rate: 'a companion standing behind them can try the same roll. If there is nobody, or if they fail too, the officer gets through.'
            },
            {
              quoi: 'Challenge him to a duel',
              suite: 'A Dremora never refuses. He forgets the door and fights only that character. If his opponent is still standing at the end of round 4, he salutes them and goes. If they fall, if they give up, or if anyone else steps in, the officer goes back to what he was doing.'
            },
            {
              quoi: 'Throw him overboard',
              test: 'Athletics DC 16',
              suite: 'The whole party gets a single attempt, in round 2, while he is on deck. He disappears into the hole.',
              rate: 'even by one point, he grabs the character’s wrist and twists it, for 1d10 damage. Then he goes below.'
            },
            {
              quoi: 'Negotiate',
              suite: '“A name would satisfy me. Whole, and freely given. My master will find the bearer as easily as the door.” Warn the player before they accept: giving your name to a demon means owing it a favor. If they do it, the officer repeats the name with care and calls back his beasts. He will come to collect at the end of the campaign.'
            }
          ]}
        />

        <BookHeading>The mark on the heart chamber door</BookHeading>
        <p>
          The officer traces it with a fingertip, and the metal glows red. The demons will take their time and won’t be back during the campaign. But the glow shines through the hull, and Archmage Vaelion will follow it from afar. He will arrive one round sooner in scenario 14.
        </p>
        <Choix
          titre="After the battle"
          options={[
            {
              quoi: 'Erase the mark',
              test: 'Alteration or Lore (Daedra) DC 15',
              prix: '3 Magicka or 1d6 Health',
              suite: 'It goes out and the door cools. Each character is allowed one try, and pays the price even if they fail.',
              rate: 'it is still burning.'
            }
          ]}
        />
        <Autrement titre="If all the characters fall during the fight">
          <p>
            The officer steps over them, carves his mark, and calls back his beasts. Afterward the mages tend to the characters, who each keep their Wound.
          </p>
        </Autrement>
      </BookSection>

      <Adversaires
        liste={[
          { nom: 'Swarm of Imps', nombre: 'one for every two characters, plus one in round 3', sante: 8, garde: 12, attaque: 12, degats: '1d4', note: 'An area spell always deals it maximum damage.' },
          { nom: 'Dremora Kynreeve', nombre: '1, in round 2', sante: 40, garde: 15, attaque: 16, degats: '1d10', note: 'Two attacks per round. Armor: takes 1 less damage from every hit. Accepts any duel.' }
        ]}
      />

      <BookSection title="Helvion goes out to repair the hull">
        <p>
          The wounded are bandaged, and scraps of wing drifting over the deck are plucked out of the air. Each character recovers 1d6 Health and 2 Magicka. If Tiberius was hurt, Silene carries him to his hammock. “He didn’t even tell me he was in pain.” Calara pulls the blanket up over the boy’s shoulder. “He never does. Thank you.”
        </p>
        <p>
          Then Irius calls from the cabin. Masser is no longer dead ahead. It is sliding toward the edge of the window. The bent plate is pulling the ship off course. In less than an hour, when it draws level with Secunda, it will have to be pointing straight at the red moon, or it will miss it and keep going into the dark.
        </p>
        <p>
          So someone has to go out into the Void and straighten the plate with a wrench. Helvion is already on deck with a rope around his waist. His fingers are shaking so badly that he is tying his knot for the third time.
        </p>
        <p>
          “Seventh plate from the stern. I’m the one who fitted it. Three turns of the wrench, not four. Two tugs on the rope, you pull me up. Three tugs, you cut it, because I’m dragging you down with me.”
        </p>
        <p>
          “Nobody is cutting anything,” says Calara. “Give me that knot.”
        </p>
        <p>
          Let the players get involved. If one of them wants to know why he is going in this state, Helvion answers that he hid the danger and that nobody is going to pay for it in his place. If someone suggests a chain, he shrugs: the chains stayed behind at the bastion, too heavy for takeoff. Then he climbs over the rail.
        </p>
        <Plan id="act-iii/course-to-the-stars" cle="corde" />

        <BookHeading>Three stations during the repair</BookHeading>
        <p>
          The rule is the same as at takeoff, except that the rope replaces the deck. Start with the rope. Here a failure, even by one point, costs neither Hull nor Health and leads to “The rope frays.” The other two stations come afterward. Having two people hold the rope or doubling its thickness gives +2, but won’t stop it from fraying, because the edge of the hull cuts like a blade.
        </p>
        <Choix
          titre="The three stations during the repair"
          options={[
            {
              quoi: 'Hold Helvion’s rope',
              test: 'Athletics or Survival DC 14',
              suite: 'Three turns of the wrench, and the plate is back in place. Two tugs on the rope. Helvion is hauled up, white as a sheet, and immediately demands that someone go and check his work.',
              rate: 'Helvion slips, and the rope runs through the character’s hands. Go to “The rope frays.”'
            },
            {
              quoi: 'Help the mages with the weaving',
              test: 'Alteration or Composure DC 14',
              suite: 'The heart stays calm through the turn. Without Tiberius, the roll goes up to DC 16.'
            },
            {
              quoi: 'Put the ship back on course',
              test: 'Lore (sky and stars) or Perception DC 14',
              suite: 'Masser moves back to the middle of the window. The pilot gets +2 if they fought off the vertigo before dinner. If the star chart was torn in scenario 11, the roll goes up to DC 16.',
              rate: 'on top of the usual choice between Hull and Health, the ship will land far from the machine.'
            }
          ]}
        />

        <BookHeading>The rope frays</BookHeading>
        <p>
          The character has caught the rope, which is now rubbing against the edge of the hull. The strands are giving way one by one before their eyes. Farther down, Helvion holds up the wrench: he is almost done. The player holding the rope must choose right now.
        </p>
        <p>
          If they want to pull him up, change the rope, and send him back out, Calara shakes her head. “We pass Secunda in a few minutes. He finishes now, or we go off course.”
        </p>
        <Choix
          options={[
            {
              quoi: 'Pull Helvion up now',
              prix: '1 point of Hull',
              suite: 'He is saved, and he complains all the way up. The pilot forces the ship back on course with the helm, and the bent plate tears the hull around it.'
            },
            {
              quoi: 'Let him finish',
              suite: 'The plate is straightened and the Hull loses nothing. On the last turn of the wrench, the rope breaks, and Helvion drifts away.'
            }
          ]}
        />
        <Choix
          titre="If the rope has broken"
          options={[
            {
              quoi: 'Jump with another rope',
              test: 'Athletics DC 15',
              suite: 'The character catches Helvion, and they are pulled back in together. If they miss by 1 to 4 points, they still save him, but they slam into the hull and lose 1d6 Health.',
              rate: 'by 5 points or more, they come back alone, with a Wound. Helvion is lost.'
            },
            {
              quoi: 'Don’t jump',
              suite: 'Helvion is lost. The same goes if someone cuts the rope.'
            }
          ]}
        />

        <BookHeading>If Helvion is lost</BookHeading>
        <p>
          Put down the dice and speak slowly. Helvion drifts off without any speed, and his face can be made out for a long time. He reaches for the rail, already too far away. Then he points at the plate, and keeps on pointing, until someone goes to check it.
        </p>
        <p>
          The plate has held. Helvion’s calipers, the tool he used every day, are still hanging from the rail, and a character can keep them. Ask the players if anyone wants to say a few words before the ship moves on.
        </p>
        <Autrement titre="If a character goes down in Helvion’s place">
          <p>
            Helvion refuses, then looks at his hands and holds out the wrench. Warn the player that their character could die. The rolls are the same: one companion holds the rope and, if it breaks, another can jump.
          </p>
          <p>
            If nobody catches them, Helvion dives with the last rope on board, too thin for two. He ties it around the character, who is pulled back up with a Wound, and he is the one the Void carries off.
          </p>
        </Autrement>
        <Autrement titre="If nobody wants to go out">
          <p>
            The Hull loses 1 point, and the other two stations are played as usual. Helvion puts away the rope.
          </p>
        </Autrement>
      </BookSection>

      <BookSection title="Between the two moons">
        <p>
          The ship draws level with Secunda, at the halfway point. Take your time reading this text, especially if the party has just lost someone.
        </p>
        <ALire>
          <p>
            Secunda passes on your left, so close that it hides half the stars. From a distance it looked smooth. Now you can see white mountains with sharp ridges, and plains of dust without a single footprint. Its light falls through the hatches all the way down into the passageway.
          </p>
          <p>
            Then everything that was floating on board begins to move. A spoon, then a forgotten cap, drift across the deck toward the bow. Ahead of the ship, Masser already fills a whole side of the sky. It has just caught you.
          </p>
        </ALire>
        <p>
          Aude asks if what the Khajiit say about the moons is true. To these cat-folk, they are two gods, Jone the small one and Jode the big one. Khajiit babies are all born tiny and alike, then each grows according to the moons at their birth. One will walk like a human, and another will have four legs and be as big as a tiger. A Khajiit character can tell her all this themselves, and say which moons they were born under. Otherwise, Irius or Calara does it.
        </p>
        <p>
          There are a few hours left. Let the players act out one last scene among themselves, at the helm or beside a wounded friend’s hammock. Helvion has fallen asleep against the door of the heart chamber. If he is dead, his blanket is in a corner, folded into a neat square, and nobody dares take it in spite of the cold.
        </p>
      </BookSection>

      <BookSection title="Arriving on the moon">
        <p>
          Everyone crowds into the helm cabin, with Aude half sitting on Silene.
        </p>
        <ALire>
          <p>
            The moon fills the whole window. Red mountains slide by on both sides, then craters wide enough to hold a city, then an endless plain of ash. A small black spot is racing across that plain, coming to meet you. It is the shadow of your ship.
          </p>
          <p>
            Your weight drops back into your knees all at once. A canteen that had been floating since last night smashes to the floor. The windows rattle. “Strap yourselves in!” someone shouts. There are straps hanging along the wall, within reach. The shadow grows, and now it is as big as the ship.
          </p>
        </ALire>
        <p>
          Ask one of the players to announce how many points of Hull are left.
        </p>

        <BookHeading>With 2 or more points of Hull</BookHeading>
        <p>
          The belly of the ship touches down, bounces twice in slow motion, then plows a long furrow through the ash. It comes to rest almost level, with nobody hurt. It will be able to take the party home if it keeps those 2 points to the end.
        </p>

        <BookHeading>With 0 or 1 point of Hull</BookHeading>
        <p>
          A plate tears off at the first impact, and ten more follow it. The ship plows across the plain and rolls onto its side. Each character loses 1d6 Health. Both crystals are intact and the air is holding on board, but there is no going home without repairs.
        </p>
        <Autrement titre="If the ship lands far from the machine">
          <p>
            The ship misses the machine’s crater if the helm roll failed during the repair, or if Irius’s calculations were wrong or went unchecked in scenario 10. The walk will be longer. Scenario 13 will start with 5 segments of air instead of 6, only one fewer even if both mistakes apply.
          </p>
        </Autrement>
      </BookSection>

      <BookSection title="First morning on Masser">
        <p>
          Keep a quarter of an hour for this ending. Nobody has left the cabin yet.
        </p>
        <ALire>
          <p>
            The ship has stopped moving. The metal creaks as it cools, then it, too, falls silent. Outside, the ash you stirred up is settling slowly, like snow. Someone undoes their strap, and the buckle clinks very loudly in the stillness.
          </p>
          <p>
            Little by little the dust thins and lets through a russet light. The sun is rising in a pitch-black sky, among the stars. In front of you, a red plain stretches to a long ridge of rock. Nothing moves there.
          </p>
        </ALire>
        <p>
          Irius has his palm flat against the window. “We’re here. Sorry, you can see that. I’m saying it for me.” He has been waiting for this morning for twenty years, and it takes him a moment before he can point to the ridge. “The rim of the crater. The machine’s underneath. The entrance should be on our side, at the foot of the rock. We find it, we go down, and your little crystal does the rest.”
        </p>
        <Autrement titre="If Irius is dead">
          <p>
            Calara opens his notebook to the last page. He had prepared a sentence for this morning, after crossing out several others. She reads the only one left. “We’re here.” She keeps her finger under it for a moment, then explains where to look for the entrance.
          </p>
        </Autrement>
        <p>
          “How long do we have?” asks Aude. Today and tonight, because Nirn will still see a thin crescent of Masser this evening, and nothing tomorrow. No book describes what lies beyond this window, and nobody on board knows what they will find.
        </p>
        <Autrement titre="If the party knows that Vaelion has a ship">
          <p>
            The party knows this if they read Lucan’s papers after capturing or killing him in scenario 11. “The archmage could get here tonight or in an hour,” Silene reminds everyone. “I wouldn’t hang around.” Otherwise, keep this surprise for scenario 13.
          </p>
        </Autrement>
        <p>
          Let the characters talk. Then Corvus, still clinging to his strap, tugs at the sleeve of whoever is closest. “Can you see home from here?” Aude already has her nose against the window. “It’s right behind us. We have to go outside.”
        </p>
        <p>
          In its casket, the shard is vibrating by itself, because the machine is so near. At the side of the deck, a lever lowers the gangway. Ask which character puts their hand on it, and end the game there. Vaelion is about ten hours behind them, but don’t tell them that.
        </p>
      </BookSection>

      <BookSection title="What to write down for later">
        <p>
          Each character gains +1 in a skill they used tonight, and a second +1 for the end of Act III. Write down the points of Hull left, then check off what happened at your table in this list.
        </p>
        <Bilan
          lignes={[
            { fait: 'Every character has an anchor.', change: 'Shouting it cancels the -2 from a failed Composure roll. At the end, the machine can erase one.', quand: 'Scenarios 13 to 15' },
            { fait: 'The ship landed with 2 or more points of Hull.', change: 'It will take everyone home if it keeps those 2 points.', quand: 'Scenario 15' },
            { fait: 'The ship crashed.', change: 'It will have to be repaired before anyone can go home, and that takes time.', quand: 'Scenarios 13 and 15' },
            { fait: 'The ship landed far from the machine.', change: 'The lantern starts with 5 segments of air instead of 6.', quand: 'Scenario 13' },
            { fait: 'The officer’s mark is still burning on the heart chamber door.', change: 'Vaelion follows it and arrives one round sooner.', quand: 'Scenario 14' },
            { fait: 'A character gave their name to the officer.', change: 'The demon will come to their door to claim a favor.', quand: 'Epilogue of scenario 15' },
            { fait: 'Helvion is alive.', change: 'He repairs the ship without a roll and helps turn the rings of the machine.', quand: 'Scenarios 13 to 15' },
            { fait: 'Helvion was lost in the Void.', change: 'The party has his calipers, but will have to turn the rings without him. Repairing the ship takes a Lore (Dwemer) roll, DC 14.', quand: 'Scenarios 14 and 15' },
            { fait: 'The party told Calara and Silene what they would do with the machine.', change: 'They will remind the characters of it when the time comes to choose.', quand: 'Scenario 15' },
            { fait: 'The party knows the story of the ships that never came back from Masser.', change: 'A woman will ask for news of one of them.', quand: 'Scenario 13' },
            { fait: 'A character promised Vedran to write the story of the voyage.', change: 'Vedran’s daughter will read it alongside the official version.', quand: 'Epilogue of scenario 15' },
            { fait: 'The saboteur Lucan was only discovered at takeoff.', change: 'He got away, and the party will hear of him again.', quand: 'Epilogue of scenario 15' }
          ]}
        />
      </BookSection>
    </ScenarioPage>
  )
}
