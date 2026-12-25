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

export const metadata: Metadata = { title: 'First Steps on the Red Moon' }

export default function Page() {
  return (
    <ScenarioPage id="act-iv/ash-under-a-blue-world">
      <BookSection title="Introduction">
        <p>
          The characters have just landed on Masser, the great red moon of Tamriel. They are looking for the Aetherius Pylon, an ancient machine and the only thing that can stop the Numidium, the metal giant the High Elves have unleashed on the capital of the Empire. They have one day and one night left to awaken it. The Pylon stands at the bottom of a shaft, and that shaft opens inside an abandoned observatory buried under the ash.
        </p>
        <p>
          This scenario is an exploration. Masser has no air, and the magic lantern that allows the party to breathe runs down with every place they visit. The characters must therefore choose what they take the time to explore. In the observatory’s dormitory, the ghost of a pilot named Jazhira can teach them what it costs to use the machine. Once the shaft is open, the party discovers that their enemy is approaching. They must then decide whether to go down at once, tired as they are, or rest first.
        </p>

        <BookHeading>Background</BookHeading>
        <p>
          The Pylon and the observatory were built by mages whose names have been forgotten. Thousands of years later, about forty people settled there with their children. Some were Mananauts, the Empire’s explorers of the sky, and the others were Khajiit, the cat-folk. Depending on the phases of the two moons at birth, a Khajiit grows up to look like a house cat, a catlike humanoid, or a battle tiger. The Khajiit therefore worship the moons, and to them, living on Masser meant living in the home of their gods.
        </p>
        <p>
          The Pylon supplied the village with air as long as someone occupied the stone seat at its base. The villagers took turns there with the help of a blue crystal, which kept the machine awake while they changed places. One day, food ran short, and half the village left to fetch grain from Nirn aboard their only ship. But the ship needed the crystal to fly. Without it, the Pylon falls asleep as soon as the person in the seat stands up, and nothing can awaken it again.
        </p>
        <p>
          Jazhira, the pilot, sat down for what was to be two months. The ship never came back. She spent the rest of her life there, and there she died. Her ghost is still waiting for the travelers, unaware that she is dead.
        </p>
        <p>
          <Pnj slug="archmage-vaelion-sul">Vaelion Sul</Pnj>, the High Elf archmage who had the Numidium rebuilt, wants to use the Pylon to give the world a different history, one in which the Empire never existed. To do so, he needs a blue crystal like the one the village had. The characters have been carrying one since scenario 6: <strong>the shard</strong>, discovered in the ruin called the Hollow Brass. Vaelion is coming to take it from them. His ship took off a few hours after theirs. Because he keeps it aloft with his own magic, without a crystal, it flies more slowly and is about ten hours behind. He will land this evening, and the characters will face him in scenario 14.
        </p>
        <RuleBox title="Sources" label="Campaign invention">
          <p>
            The Mananauts and the bond between the Khajiit and the moons come from the Elder Scrolls games. The observatory, its village, and Jazhira were created for this campaign.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Running the Adventure">
        <p>
          The scenario begins in the morning aboard the Hope of Cyrodiil, the party’s ship. Check its Hull, which has measured how sound the ship is since scenario 11. With 2 points or more, the ship can take the characters back to Nirn. With 0 or 1 point, it is lying on its side and will have to be repaired before it can leave. Make this clear to the players, because their characters have no other way home.
        </p>
        <p>
          Next, ask which character is carrying the shard. It is sealed in a lead casket and vibrates when the Pylon is near. If the players consider leaving it aboard, an ally reminds them that the machine will not awaken without it. The large stone from Anvil, which makes the ship fly, can’t take its place: the notch in the machine is the size of a thumb, and the stone would explode if anyone tried to cut it down.
        </p>

        <RuleBox title="The Lantern" label="Rule">
          <p>
            The lantern creates a bubble of air that extends ten paces around the person carrying it. Its supply is represented by six segments. Draw six boxes on a sheet of paper, place it where everyone can see it, and cross off a box each time the party spends 1 segment. Always tell the players what an action will cost before they decide.
          </p>
          <p>
            As the party sets out from the ship (area 1), cross off 1 segment for each of the following that applies.
          </p>
          <ul className="mb-4 list-disc space-y-2 pl-6">
            <li>All four allies described in area 1 are accompanying the characters.</li>
            <li>The ship landed far from the crater in scenario 12, which makes the walk longer.</li>
            <li>The party did not bring back any panes of enchanted glass in scenario 11. The lantern was fitted with greenhouse glass, and it leaks.</li>
          </ul>
          <p>
            After that, exploring costs 1 segment at the end of each of these five scenes: the walk on the surface (areas 1 and 2), the buried door and its corridor (areas 3 and 4), the great hall (area 5), the dormitory (area 6), and the greenhouse (area 7). Once the lantern is empty, each character loses 1d6 Health at the end of every scene.
          </p>
        </RuleBox>
        <RuleBox title="Moving on Masser" label="Rule">
          <p>
            The characters weigh next to nothing. They jump three times higher than on Nirn and land gently, with no roll required. A risky jump calls for a DC 13 Athletics roll. On a failure, the character travels too far and leaves the bubble of air, losing 1d6 Health unless a rope holds them back.
          </p>
        </RuleBox>
        <RuleBox title="Successes and Failures" label="Rule">
          <p>
            In this scenario, a roll is a failure only if it falls short of the DC by 5 points or more. If it falls short by 1 to 4 points, the action still succeeds but causes a minor complication of your choice. See <Link href="/regles">the rules</Link> for details.
          </p>
        </RuleBox>

        <BookHeading>Returning to the Ship</BookHeading>
        <p>
          Until the shaft is opened, the party can return to the ship once to refill the lantern. The trip takes several hours, and the party gives up the one-round lead over Vaelion that an immediate descent would have earned (see “Descending or Resting,” area 8). The characters can use the time to sleep, with the effects given in the same area. Warn the players that they will have no other opportunity to do so before scenario 14.
        </p>

        <BookHeading>If the Characters Are Defeated</BookHeading>
        <p>
          If all the characters collapse, the companions who stayed aboard go looking for them with a second lantern, which is kept on the ship for this kind of rescue. The characters regain consciousness in their hammocks with one Wound each, all their Health and Magicka, and a full lantern. Vaelion has made up for lost time while they slept, so treat the party as having already returned to the ship and rested there.
        </p>
      </BookSection>

      <BookSection title="1. The Ash Plain">
        <p>
          <Pnj slug="mananaut-savant-irius-quill">Irius Quill</Pnj>, the old scholar who first proposed the voyage, has been waiting for this moment for twenty years and is the first to go out. If he died in scenario 11, Aude, one of the ship’s young mages, fills his role throughout the scenario. When the gangplank is lowered, read or paraphrase the following text.
        </p>
        <ALire>
          <p>
            The gangplank sinks into the red ash without a sound. Irius walks down a few steps, gathers himself, and jumps. He rises as high as the ship’s railing, waving his arms, then comes down again ever so slowly and lands crooked.
          </p>
          <p>
            The plain runs out to a long ridge of rock under a black sky full of stars. Behind the ship hangs Nirn, your world, an immense blue sphere with clouds curling over the sea.
          </p>
        </ALire>
        <Plan id="act-iv/ash-under-a-blue-world" cle="dehors" />
        <p>
          Ask each player what their character does first on the moon. At the foot of the ship, the air held in by the glass around the deck can still be breathed. These opening moments therefore cost no segments and let the players get used to the rules for movement.
        </p>
        <p>
          Irius sprained his ankle when he landed and can’t accompany the party. He settles onto a stool at the entrance to the ship with its three young mages, Aude, Corvus, and Tiberius, and asks the characters to look closely at everything, down to the pebbles, so that they can tell him about it. If they offer to carry him, he refuses so as not to drain the lantern. “I breathe a great deal when I’m happy.”
        </p>

        <BookHeading>Allies</BookHeading>
        <p>
          Four allies ask to accompany the characters, provided they came on the voyage and are still alive. Each one who comes along will help the party once in scenario 14, during the battle against Vaelion, but bringing all four costs 1 segment. Explain the lantern rule to the players, then ask them whom they are taking.
        </p>
        <p>
          Magister <Pnj slug="magister-calara-vorian">Calara Vorian</Pnj> has been studying blue crystals for forty years. She never takes her eyes off the casket and scolds whoever is carrying it as soon as they let it tilt.
        </p>
        <p>
          <Pnj slug="master-artificer-helvion-sarn">Helvion Sarn</Pnj>, the ship’s artificer, is terrified of going outside. He expects a disaster and insists on being there to fix it.
        </p>
        <p>
          <Pnj slug="whisper-agent-silene-noct">Silene Noct</Pnj>, an Imperial spy, considers the machine too dangerous. She is coming to make sure that no one copies its plans, starting with Calara.
        </p>
        <p>
          <Pnj slug="redoran-envoy-vedran-relas">Vedran Relas</Pnj>, the envoy of a great Dark Elf family, is a dignified and ceremonious man. He promised his daughter that he would walk on the moon in the name of their people.
        </p>

        <BookHeading>The Footprints</BookHeading>
        <p>
          According to Irius, the entrance to the observatory lies at the foot of the ridge, somewhere under the ash. On the way, the characters come across very old footprints, perfectly preserved because there is no wind. Children once held a long jump contest here while an adult looked on. The adult stood still the whole time, and two deeper prints mark the spot where they held the lantern. A character can try to beat the children’s record with an Athletics roll that has nothing at stake.
        </p>
        <p>
          The footprints then head for the ridge and climb to the top (area 2). The villagers went there every day to watch for the return of their ship. At the foot of the slope, a rockslide has buried the tracks that led to the observatory entrance. The top overlooks the entire plain, which makes it a good vantage point from which to look for that entrance.
        </p>
      </BookSection>

      <BookSection title="2. The Ridge">
        <p>
          Beyond the summit, the ground drops straight down into an immense crater. Vedran has climbed the whole slope at a solemn walk, without a single leap. On the last stone, his foot slips. Out of pride, he pushes away the hand a companion holds out to him, and that motion is enough to lift him off the ground. He drifts backward over the drop with nothing to hold on to, toward the edge of the bubble of air.
        </p>
        <p>
          The fall itself would be slow and harmless, but Vedran would suffocate long before he reached the bottom. He realizes this and looks at the characters without calling for help. Ask the players how they react.
        </p>

        <BookHeading>Catching Vedran</BookHeading>
        <p>
          If the characters roped themselves to him before the climb, they bring him back with no roll required. Otherwise, one of them can throw him a rope by succeeding on a DC 13 Athletics or Survival roll. On a failure, the rope misses him and Vedran grabs hold of a rock on the crater wall, outside the bubble of air. A character can then go and get him, losing 1d6 Health in the process. If no one takes the risk, Vedran eventually loses his grip.
        </p>
        <p>
          A character can also jump after him with the lantern, then use the crater wall to bring him back. The rescue succeeds without a roll but costs 2 segments, and the others must hold their breath at the edge of the crater until the lantern returns.
        </p>
        <p>
          Once he is safe, Vedran sits down and watches his hands shake. Later, in a low voice, he thanks the character walking beside him. From now on he feels that he owes the party his life, and if asked in scenario 15, he will agree to take his place in the machine’s seat.
        </p>

        <BookHeading>Losing Vedran</BookHeading>
        <p>
          If the characters let him go or are unable to bring him back, Vedran takes off his signet ring, which bears his family’s arms, and throws it toward them with all his strength. “Give it to my daughter!” A character catches it. Vedran drifts away over the crater and disappears.
        </p>

        <BookHeading>If Vedran Is Absent</BookHeading>
        <p>
          If Vedran isn’t with the party, Helvion slips instead. If he isn’t rescued, he throws the characters his repair notebook. If Helvion is absent as well, the accident happens to Corvus, the youngest of the mages. He was supposed to stay with the ship, but he begged Irius to let him carry the ropes, and the scholar gave in. If Corvus isn’t rescued, he shouts to the characters to tell his mother.
        </p>

        <BookHeading>Avoiding the Ridge</BookHeading>
        <p>
          If the characters refuse to climb, they look for the entrance from the plain, using the roll described in area 3. Once the door has been found, Vedran asks them for a minute to go and see the crater from the top. Because he can’t stray from the lantern, the party has to climb with him, and the accident happens. If the characters refuse again, there is no accident, and Vedran is neither saved nor lost.
        </p>
      </BookSection>

      <BookSection title="3. The Buried Door">
        <p>
          From the top, a character who succeeds on a DC 13 Perception or Lore (sky and stars) roll notices a line at the foot of the ridge that is too straight to be natural. On a failure, the characters must climb back down and search the scree, and they find the door after spending 1 segment.
        </p>
        <p>
          The line is the lintel of a stone door that is almost completely buried. The two moons are carved into it. When the character carrying the shard comes near, a faint glow appears deep in the grooves, a hint that the crystal can be used as a key.
        </p>

        <BookHeading>Opening the Door</BookHeading>
        <p>
          If a character takes the shard out of its casket and holds it toward the carving, warn the players that the glow is growing stronger and that a light like this will be visible from very far away. If the character persists, the two moons blaze, the door swings open, and a beam shoots straight up into the sky. Vaelion now knows where to land, and he and his guards will act first in scenario 14.
        </p>
        <p>
          The characters can also clear the door by hand, which costs 1 segment. This reveals the full outlines of the two moons, worn smooth by the villagers’ fingers. Tracing them the same way, one moon after the other in the order in which they rise, is enough to make the door swing open without giving off any light. Vaelion notices nothing.
        </p>
      </BookSection>

      <BookSection title="4. The Guards’ Corridor">
        <ALire>
          <p>
            A corridor three meters wide runs down beneath the ridge into darkness. Three pits cut across it from wall to wall. Beyond the first, two figures in armor are pacing back and forth in front of a heavy chain set into the wall. Your light reaches them, and they turn toward you together. Behind the glass of their helmets, there is no one.
          </p>
        </ALire>
        <Plan id="act-iv/ash-under-a-blue-world" cle="couloir" />
        <p>
          A small hop is enough to clear each pit, with no roll required, as long as the characters duck their heads to avoid the ceiling. The two guards are between the first pit and the second.
        </p>
        <p>
          These men belonged to the village. Dravi, the captain of the lost ship, had asked them to let him in when he returned, and death has not released them from that order. They block the way. “Halt! What’s the watchword?” Their speech is so old-fashioned that the characters have to make them repeat it before they understand. The guards don’t answer any questions.
        </p>

        <BookHeading>The Watchword</BookHeading>
        <p>
          A character who raises the lantern can read a half-worn instruction on the guards’ breastplates: “Do not leave your post until relieved.” The word they are waiting for is “Relieved,” and any phrase announcing the end of their watch works just as well. A wrong answer has no consequences, and the guards repeat their question. If the players are stuck, draw their attention to the inscription.
        </p>
        <p>
          When they hear the answer, the guards take off their helmets and sit down side by side against the wall, at rest for good. One of the helmets still contains a little air. It allows its wearer to avoid, one time only, a loss of Health caused by lack of air.
        </p>

        <BookHeading>Avoiding or Fighting the Guards</BookHeading>
        <p>
          The characters can back up to the door, cover the lantern, and wait for the guards to resume their rounds. They then jump the first two pits in the dark, slipping past behind the guards’ backs. Each character makes a DC 14 Stealth roll, then a DC 13 Athletics roll. The party gets through if at least half the characters succeed on both rolls. Otherwise, the guards block their way once more and ask for the word again.
        </p>
        <p>
          If the characters attack, one of the guards pulls the chain at the first blow. A rumble rises from the depths: in the Pylon’s shaft, great stone blades meant to stop thieves begin to spin. The party will have to pass through them in scenario 14. The guards don’t pursue characters who flee, and the watchword ends the fight at any time.
        </p>
      </BookSection>

      <BookSection title="5. The Great Hall">
        <ALire>
          <p>
            The corridor opens into a round hall twenty meters across, beneath a dome. A colossal instrument fills the center, built of brass and stone circles nested one inside another, its long arms hanging motionless above your heads. To the left, behind a small, low door, someone is humming.
          </p>
        </ALire>
        <Plan id="act-iv/ash-under-a-blue-world" cle="salle" />
        <p>
          The low door leads to the dormitory (area 6). To the right, an arch lined with glittering crystals opens into the greenhouse (area 7). Steps pass beneath the instrument and lead to a round stone door, the entrance to the shaft (area 8). Remind the players how many segments they have left and that each room costs 1 segment. They can also go straight to the shaft.
        </p>

        <BookHeading>The Instrument</BookHeading>
        <p>
          The villagers used this instrument to watch Nirn, where their families lived. It stopped at the same time as the Pylon, when Jazhira died. The presence of the shard is enough to bring it back to life, provided its arms are aligned with the two moons.
        </p>
        <p>
          Aligning them requires a DC 15 Lore (sky and stars) or Alteration roll. On a success, the players choose the character who watched the procedure most closely. In scenario 14, that character will have a +2 bonus to tune the shard, which means adjusting the crystal in the machine. On a failure, the instrument lights up all the same, but no one gains the bonus. The character who made the roll is dazzled and has a -2 penalty on Perception rolls until their next rest. In either case, read or paraphrase the following text.
        </p>
        <ALire>
          <p>
            The circles begin to turn in silence, and the image of Nirn fills the hall all the way up to the dome. South of the Imperial City, a speck of brass is crossing the fields. Around it, every village appears twice, untouched and in flames at the same time. Then one of the two images fades, and sometimes only the fire is left.
          </p>
          <p>
            A second light, small and golden, shines far above the clouds. It has already come more than half the way from Nirn to Masser.
          </p>
        </ALire>
        <p>
          The speck of brass is the Numidium, and the golden light is Vaelion’s ship. The characters know this ship exists if they read the papers of Lucan, the saboteur from scenario 11. Otherwise, an ally recognizes it as a Sunbird, an ancient High Elf vessel that only the archmage Vaelion still knows how to fly. At this speed, it will arrive this evening.
        </p>

        <BookHeading>The Inscriptions</BookHeading>
        <p>
          The base of the instrument bears the same signs as the star chart that guided the ship. The characters had them in front of their eyes for the entire crossing and can decipher them without a roll. The signs describe the purpose of the Pylon, which you can explain to the players with the help of the following sidebar.
        </p>
        <RuleBox title="The Role of the Moons" label="Tell the players">
          <p>
            The world is like a boat at a dock, one that could drift off toward any of several histories. In one, a village is standing. In another, it has burned down. The two moons are the rope that holds the boat in place and guarantees that only one history exists.
          </p>
          <p>
            The Numidium rocks the boat. It mixes together the histories around it, and it can walk only in that mixture. When Masser shines overhead, the rope pulls tight and the giant stops.
          </p>
          <p>
            The Pylon governs the moons. It can pull the rope as tight as it will go and hold the giant still.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="6. The Dormitory">
        <ALire>
          <p>
            About forty hammocks, several of them very small, hang along the walls of this low room. Near the entrance, a wooden post is marked with lines at the height of a child, each with a name beside it. The last two read Nisha and Zaira.
          </p>
          <p>
            At the far end, beneath a fresco of cats of every size walking toward two moons, a Khajiit woman with a white muzzle is sitting on the floor, a blue shawl around her shoulders. She is mending a small hammock and humming a lullaby. The needle goes in and out, but the hole stays open. You can see the fresco through her body.
          </p>
        </ALire>
        <Plan id="act-iv/ash-under-a-blue-world" cle="dortoir" />
        <p>
          Jazhira is a talkative grandmother, a little inclined to scold, and delighted to have visitors. Like many Khajiit, she speaks of herself in the third person. She begins by asking the characters to shut the door, then complains about Nisha, who tore her hammock by climbing into it with her boots on. Nisha and Zaira, the blacksmith’s two daughters, left with the ship.
        </p>
        <p>
          When she realizes that her visitors come from Nirn, she assumes that they have seen her people there and asks for news of Dravi, the girls, and the other passengers. “They were going to fetch grain, two months, no more. Did they get there all right?” Remind the players of what Irius told them during the crossing: one day, ships stopped coming back from Masser, and in twenty years of research he has not found a single trace of the people aboard.
        </p>

        <BookHeading>Answering Jazhira</BookHeading>
        <p>
          The characters’ answer determines what Jazhira is willing to tell them. In every case, she explains to them how the seat works. A Khajiit character has a +2 bonus on the following rolls, because she is happy to meet one of her own people again. A character who owns a real needle and mends the small hammock has the same bonus. Jazhira watches the hole close at last and asks them to keep going.
        </p>
        <p>
          <strong>Telling the truth.</strong> Telling Jazhira that the ship disappeared requires a DC 13 Speech roll. On a success, she grieves, but she thanks the characters for their honesty and answers all their questions. She also teaches them her gesture against fear: touching the thumb to each finger in turn and saying the name of a loved one each time. The gesture will allow one character to reroll a Composure roll in scenario 14. On a failure, the news is broken too harshly: Jazhira weeps, explains the seat, then goes back to her mending and says no more.
        </p>
        <p>
          <strong>Lying.</strong> Making her believe that her people arrived requires a DC 14 Speech roll. On a success, she asks for details. She wants to know what the weather was like, what the girls had to eat, and how Dravi apologized for being late, and the player must make up the answers. She then explains the seat and answers only one other question. On a failure, she sees through the lie but doesn’t get angry. She explains the seat, then asks to be left alone.
        </p>
        <p>
          <strong>Saying nothing.</strong> Jazhira understands that the ship did not arrive. She explains the seat, then asks to be left alone.
        </p>

        <BookHeading>Jazhira’s Regret</BookHeading>
        <p>
          This scene takes place only if the characters told Jazhira the truth and succeeded on their roll. She realizes that centuries have passed. She confides in them that, as the pilot, she should have been at the helm. Because she was in the seat, Dravi took the helm in her place. She had told him about a flaw in the left sail and asked him to wait until it was repaired, but the children were hungry, and he left. She asks the nearest character whether the ship would have arrived with her at the helm.
        </p>
        <p>
          No one knows the answer, and no reply is better than another. Let the player respond freely. Jazhira then tries to take the character’s hand, and her fingers pass through it. It is at this point that she understands that she, too, is dead.
        </p>

        <BookHeading>How the Seat Works</BookHeading>
        <p>
          Jazhira hears the shard vibrating and guesses that the characters want to awaken the Pylon, which she calls “the pillar.” She refuses to let them go down without telling them the price. A crystal like theirs awakens the machine, which then supplies air and holds the moons in place. But if the crystal stays there for a full night, it is empty for a year. The villagers therefore preferred to entrust the machine to one of their own, because it runs without a crystal as long as the seat is occupied.
        </p>
        <p>
          If asked whether it is possible to leave the seat, she explains that the villagers took turns every evening. They set the stone in place, changed over, then took it back, which hardly drained it at all. When Dravi took the stone to make the ship fly, no one could be relieved anymore. If Jazhira had stood up, the pillar would have fallen asleep, and the village would have had only a few days of air left. Her own children were grown, so she volunteered.
        </p>
        <p>
          If anyone wants to know how she endured it, she answers that the pillar feeds whoever sits there and lets them sleep. In the beginning, the villagers came down every day to tell her about their quarrels. Then they grew old and died, one after another. Since the last of them died, she has been singing.
        </p>
        <p>
          The end of her story depends on what she knows. If she has understood that she is dead, she tells them that she passed away one evening in the seat, that the pillar stopped, and that her hands pass through it when she tries to start it again. Otherwise, she believes that she fell asleep, and she blames tiredness for the way her hands now slip on the stone. Let the players decide whether to tell her the truth. Her skeleton is still sitting at the foot of the machine, wearing the same blue shawl, and the characters will discover it in scenario 14.
        </p>
        <RuleBox title="The Price of the Machine" label="Rule">
          <p>
            The end of the campaign rests on the following four points. Make sure that all the players have understood them.
          </p>
          <ul className="mb-4 list-disc space-y-2 pl-6">
            <li><strong>Stopping the Numidium for one night.</strong> The shard is enough. The giant stays still until morning, and then the crystal is empty for a year.</li>
            <li><strong>Stopping it forever.</strong> Someone must spend their life in the seat, on Masser. If they stand up, the Numidium starts moving again.</li>
            <li><strong>Taking turns.</strong> Relieving the person in the seat requires a full crystal, and therefore another voyage a year later.</li>
            <li><strong>Destroying the machine.</strong> This is possible, but Jazhira doesn’t know what the consequences would be. The characters will learn them in scenario 15.</li>
          </ul>
        </RuleBox>

        <BookHeading>Jazhira’s Request</BookHeading>
        <p>
          As the characters are leaving the dormitory, Jazhira calls them back, even if she had asked to be left alone. When they return home, she would like them to look for traces of her people in Elsweyr, the land of the Khajiit, where someone may remember Nisha, Zaira, or Dravi. If she believes they arrived safely, she only gives the characters a message for the girls: their hammock is ready. Then she takes up her lullaby again.
        </p>
        <p>
          Make a note of any promises the characters make, and of the fact that they have heard this tune. The two girls did in fact survive and have families of their own. One of their descendants, a very old woman, will sing the rest of the lullaby in the epilogues of scenario 15. Don’t reveal this to the players.
        </p>

        <BookHeading>If the Characters Avoid the Dormitory</BookHeading>
        <p>
          The lullaby can be heard again as the characters are about to open the shaft. If they go down without having met Jazhira, she will come and explain the seat to them in scenario 15.
        </p>
      </BookSection>

      <BookSection title="7. The Greenhouse">
        <ALire>
          <p>
            The light of the lantern glints off thousands of crystals that cover the walls from floor to ceiling. Planting beds still stand in rows in the middle of the room, each with a name written on a small board. At the far end stand some twenty small carved stones.
          </p>
        </ALire>
        <Plan id="act-iv/ash-under-a-blue-world" cle="serre" />
        <p>
          The village grew its vegetables here. The greenhouse could feed twenty people, and forty lived in the village, which is why Dravi made his voyage. The stones at the far end each bear a name. They are the graves of the last villagers, and one of them belongs to Jazhira’s son.
        </p>

        <BookHeading>The Moon Sugar Crystals</BookHeading>
        <p>
          The Khajiit also grew moon sugar cane here. The sugar they make from it causes visions, and they regard it as moonlight fallen to earth. Over the centuries, it crystallized on the walls and trapped a little air inside, and a warm breath is enough to melt it. The party can partly refill its lantern this way, provided the characters are willing to breathe in the sugar along with the air. Warn the players of this risk.
        </p>
        <p>
          If the characters melt the crystals, the lantern regains a total of 2 segments, up to the level at which it started. Each character then makes a DC 13 Composure roll. On a success, the character sees only a few dancing colors and is left with a sweet taste on their tongue. On a failure, they have a vision.
        </p>
        <p>
          In scenario 11, a character may have told the truth to the ghost in the library and gained a +2 bonus on a single Composure roll. Before the roll, remind that character’s player that if they use the bonus here, they will no longer have it when they face the Pylon.
        </p>
        <RuleBox title="A Moon Sugar Vision" label="Strange event">
          <p>
            The character sees the life they would have led if they had never been imprisoned. Ask their player to describe it in two or three sentences, including the house they live in and the people who share their table. This life is a happy one, but none of their companions are in it, since they never met. The vision ends when another character takes them by the arm.
          </p>
          <p>
            Write down the player’s exact words. In scenario 14, Vaelion will offer to give the character this life for real. If several characters had a vision, keep the most tempting one.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="8. The Shaft">
        <p>
          At the bottom of the steps, a round door like a millstone seals the entrance to the shaft. It rolled into place when the Pylon stopped, and it has held in all the air behind it ever since. Its lock is made up of rings carved with moons, which must be turned to today’s moon. That is a crescent so thin that it is almost invisible, because the new moon is tomorrow.
        </p>

        <BookHeading>Opening the Round Door</BookHeading>
        <p>
          Vaelion will have to take the same route as the characters. Each obstacle they leave behind them gives them a lead of 1 round at the machine in scenario 14. Tell the players this in advance.
        </p>
        <p>
          Aligning the rings requires a DC 14 Lore (sky and stars) or Lockpicking roll. On a success, the door opens and the characters will be able to close it behind them, which will force Vaelion to break through it. The party gains 1 round of lead. On a failure, one of the rings bends. The door opens after an hour but can no longer be closed, and the party gains no lead.
        </p>
        <p>
          A crowbar makes short work of the lock, with no roll required. The door then stays open for Vaelion, and the party gains no lead in this case either.
        </p>
        <p>
          If the characters captured the saboteur Lucan alive in scenario 11, he told them that Vaelion would be coming, and they brought cables along in preparation. Once the door is open, they can stretch them across the shaft and lash large stones to them, leaving a gap to slip through on their way down. Ask a player to describe this barricade. It gives 1 round of lead, which is added to the one from the door.
        </p>

        <BookHeading>The Air Returns</BookHeading>
        <p>When the door opens, read or paraphrase the following text.</p>
        <ALire>
          <p>
            The round door rolls aside, and a cold wind hits you in the face. It whistles between the arms of the instrument and rushes into the corridor, and at the far end the door of the two moons slams shut. The lantern’s flame lies flat, then stands up again.
          </p>
          <p>
            An immense shaft opens at your feet, with stone landings clinging to its wall. At the very bottom, a pale light slowly brightens and fades. In its casket, the crystal pulses to the same rhythm.
          </p>
        </ALire>
        <p>
          The air from the shaft has filled the observatory for several days, and the lantern as well. Stop keeping track of segments. The outer door opens again with a simple push, and the trip to the ship is no longer dangerous. The characters can also visit any rooms they passed over. The first visit has no consequences, but the second costs them the one-round lead from an immediate descent.
        </p>

        <BookHeading>Irius’s Message</BookHeading>
        <p>
          Since the shaft was opened, the shard and the ship’s large stone have been vibrating together, and they carry the voice of Irius, which crackles out of the casket. The scholar has seen a golden light in the sky, growing larger and heading toward them. “The archmage is coming! Sorry, I’m starting at the end. Can you hear me?”
        </p>
        <p>
          Irius explains the situation. Vaelion wants the crystal. Tomorrow, the new moon will no longer hold back the Numidium, so the machine must be awakened tonight. If the characters leave right now, they will reach it before the archmage. If they sleep for a few hours, they will have just enough of the night left. Vaelion can do nothing with the machine without their crystal, so he will watch for them to set out and follow close behind.
        </p>
        <p>
          The archmage is interested only in the casket, and the crew is in no danger as long as the characters have it with them. If they come back to sleep aboard, Irius will put out all the lamps to hide the ship. If the characters tell him about Jazhira and the seat, he is silent for a moment, then asks whether she was alone for a long time.
        </p>

        <BookHeading>Descending or Resting</BookHeading>
        <p>
          The characters must now choose one of the following options. If they have already returned to the ship to refill the lantern, they have lost their one-round lead and taken their rest, and all they can do is descend.
        </p>
        <p>
          <strong>Descend immediately.</strong> The characters keep their injuries and regain no Magicka. They gain 1 round of lead in scenario 14, which is added to those from the door and the barricade.
        </p>
        <p>
          <strong>Sleep on the ship.</strong> A few hours of sleep restore all of each character’s Health and Magicka. If Helvion is alive, he uses the time to make repairs, and the ship gains 1 Hull point. The party gains no lead.
        </p>
        <p>
          <strong>Sleep in the dormitory.</strong> The characters also regain all their Health and Magicka, but the ship is not repaired and the party gains no lead. If they know Jazhira, she watches over them, humming. Footsteps in the corridor wake them: Vaelion has just entered the observatory. They have barely enough time to run to the shaft and jump.
        </p>
      </BookSection>

      <Adversaires
        liste={[
          { nom: 'Dead Guard', nombre: '2 in area 4', sante: 14, garde: 12, attaque: 14, degats: '1d8', note: 'A Restoration spell deals 1d6 extra damage to it. It stops fighting if it hears the word “Relieved.”' }
        ]}
      />

      <BookSection title="Conclusion">
        <p>
          As the characters prepare to go down, the lullaby breaks off. Jazhira has come out of the dormitory and is standing at the top of the steps. Through the low door, still open behind her, she points to a folded blanket on a hammock. “Take it with you, it’s cold down there. The day Jazhira sat down, she didn’t think of it.” Ask the players which character goes to get the blanket, and give them time to answer.
        </p>
        <p>
          This encounter doesn’t take place if the characters never saw Jazhira or if they are fleeing from Vaelion. In that case, they only hear the lullaby, very faint, behind the low door.
        </p>
        <p>
          Finally, ask which character jumps first. The scenario ends as they leap toward the first landing, and scenario 14 begins in the shaft.
        </p>

        <BookHeading>Advancement</BookHeading>
        <p>
          Each character gains +1 in a skill they used during this scenario.
        </p>

        <BookHeading>Consequences</BookHeading>
        <p>
          Record which of these events occurred during play. The following table shows how they affect the rest of the campaign.
        </p>
        <Bilan
          lignes={[
            { fait: 'The party opened the buried door with the shard.', change: 'Vaelion saw the light. He and his guards act first during the battle.', quand: 'Scenario 14' },
            { fait: 'The party fought the two dead guards.', change: 'Stone blades are spinning in the shaft, and the party must pass through them.', quand: 'Scenario 14' },
            { fait: 'The party succeeded in aligning the arms of the instrument.', change: 'The character chosen by the players has a +2 bonus to tune the shard to the Pylon.', quand: 'Scenario 14' },
            { fait: 'The party told Jazhira the truth and succeeded on the roll.', change: 'Her gesture against fear allows one character to reroll a Composure roll.', quand: 'Scenario 14' },
            { fait: 'Jazhira knows that she is dead.', change: 'She can keep the keeper company, if someone stays on Masser.', quand: 'Scenario 15' },
            { fait: 'The party did not meet Jazhira.', change: 'She comes in person to explain the seat to them.', quand: 'Scenario 15' },
            { fait: 'A character promised Jazhira to look for the ship’s passengers.', change: 'They travel to Elsweyr, where the lullaby is still sung.', quand: 'Epilogues of scenario 15' },
            { fait: 'A character had a vision in the greenhouse.', change: 'Vaelion offers them that life, described in the player’s exact words.', quand: 'Scenario 14' },
            { fait: 'The party saved Vedran.', change: 'Vedran feels that he owes them his life. If asked, he agrees to take his place in the seat.', quand: 'Scenario 15' },
            { fait: 'Vedran disappeared over the crater.', change: 'He is missing during the battle, and his ring must be taken to his daughter in Morrowind.', quand: 'Scenarios 14 and 15' },
            { fait: 'Helvion or Corvus disappeared in Vedran’s place.', change: 'He is dead. Calara or Silene takes over Helvion’s role in the scenes where he was supposed to appear, and Aude takes over Corvus’s.', quand: 'Scenarios 14 and 15' },
            { fait: 'The party aligned the rings of the round door.', change: 'They can close it behind them and gain 1 round of lead.', quand: 'Scenario 14' },
            { fait: 'The party built a barricade at the top of the shaft.', change: 'Vaelion has to clear it. The party gains 1 round of lead.', quand: 'Scenario 14' },
            { fait: 'The party went down without resting.', change: 'They keep their injuries and gain 1 round of lead, unless they returned to the ship to refill the lantern or visited two rooms after the shaft was opened.', quand: 'Scenario 14' }
          ]}
        />
      </BookSection>
    </ScenarioPage>
  )
}
