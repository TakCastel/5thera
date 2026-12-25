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

export const metadata: Metadata = { title: 'Course for the Stars' }

export default function Page() {
  return (
    <ScenarioPage id="act-iii/course-to-the-stars">
      <BookSection title="Introduction">
        <p>
          The characters board the Hope of Cyrodiil, a flying ship with a Dwemer hull, and set out for Masser, the great red moon. An ancient machine there governs the moons, and the party holds the key that can awaken it. Meanwhile the Numidium, the High Elves’ metal giant, is marching on the Imperial City, and nothing but moonlight can hold it still.
        </p>
        <p>
          The crossing takes a full night. The ship lifts off in the middle of a storm, enters the Void, the frozen expanse between Nirn and its moons, comes under attack by a band of demons, and has to be repaired in flight. It will reach Masser no matter what happens, and you can tell the players so. What is at stake is the condition of the ship on arrival and the number of passengers still alive. A ship that has taken too much damage crashes and can no longer bring anyone home, while protecting it at all costs may cost an ally their life.
        </p>

        <BookHeading>Background</BookHeading>
        <p>
          The departure can’t be postponed. Tonight Secunda, the small white moon, passes in front of Masser. Its pull will draw the ship to the halfway point, where Masser’s will take over. The new moon begins in two days and lasts for three, and during that time nothing will stop the Numidium.
        </p>
        <p>
          The ship is powered by <strong>the heart</strong>, a large blue crystal brought back from Anvil in scenario 9. The crystal gives off a constant song that, in the Void, carries all the way to Oblivion, the world of the Daedra. Mehrunes Dagon, the Daedric Prince of Destruction, will hear it and send an officer to mark the ship so that he can find it again someday. <Pnj slug="master-artificer-helvion-sarn">Helvion Sarn</Pnj>, the ship’s artificer, is aware of this danger. He has kept it to himself for fear that the voyage would be called off, and he will finally confess during dinner (scene 4).
        </p>
        <p>
          <strong>The shard</strong>, the thumb-sized crystal discovered in the Hollow Brass in scenario 6, is the key to the lunar machine. <Pnj slug="archmage-vaelion-sul">Vaelion Sul</Pnj>, the High Elf archmage who rebuilt the Numidium, wants to seize it so that he can replace the history of the world with another in which the Empire does not exist. He will leave Nirn a few hours after the party, aboard a flying ship of his own. He does not appear in this scenario.
        </p>
      </BookSection>

      <BookSection title="Running the Adventure">
        <p>
          You will need the Hull points and the number of hidden faults you recorded at the end of scenario 11. The two maps below show the ship, and you can share them with the players as soon as the characters board.
        </p>
        <p>
          The deck is open to the sky. The railing around it is fitted with panes of enchanted glass, which hold in the air once the ship is in the Void. At the bow, a glass cabin houses the helm.
        </p>
        <Plan id="act-iii/course-to-the-stars" cle="pont" />
        <p>
          Two hatches lead belowdecks by ladder. The forward hatch opens into the dormitory, and the aft hatch into the storeroom, where the food and tools are kept. The two rooms are connected by the passageway, a corridor too narrow for two people to pass each other. The only door to the heart chamber is halfway along it.
        </p>
        <Plan id="act-iii/course-to-the-stars" cle="dessous" />

        <RuleBox title="Successes and Failures" label="Rule">
          <p>
            Unless stated otherwise, a roll is a failure only if it falls short of the DC by 5 points or more. If it falls short by 1 to 4 points, the action succeeds with a minor complication. Station rolls, Composure rolls, and combat rolls, however, fail if they miss by even a single point. See <Link href="/regles">the rules</Link> for details.
          </p>
        </RuleBox>
        <RuleBox title="Hull" label="Rule">
          <p>
            Hull points measure how sound the ship is. Write the total where everyone can see it and keep it up to date. The ship needs at least 2 on arrival to land undamaged and be able to make the return trip. With 1 or 0 points, it crashes on Masser.
          </p>
          <p>
            A ship at 0 Hull points keeps flying. From then on, each point it would lose instead deals 1d6 damage to the nearest character.
          </p>
        </RuleBox>
        <RuleBox title="The Three Stations" label="Rule">
          <p>
            During liftoff (scene 2) and the repair (scene 6), three stations must be manned at the same time. The players divide them up, one character to a station, and each of those characters makes a single roll. A character without a station can help another and give them a +2 bonus.
          </p>
          <ul className="mb-4 list-disc space-y-2 pl-6">
            <li><strong>The helm.</strong> Lore (sky and stars) or Perception.</li>
            <li><strong>The weaving.</strong> Alteration or Composure. The ship’s mages take turns around the heart, soothing it with spells to keep it from surging out of control.</li>
            <li><strong>The deck.</strong> Athletics, for the ropes and hatches.</li>
          </ul>
          <p>
            When a roll fails, even by one point, the player chooses between two consequences: the ship loses 1 Hull point, or the character shields the ship and takes 1d6 damage.
          </p>
          <p>
            An empty station is manned by an ally. Roll 1d20: on a 10 or lower, the ship loses 1 Hull point.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="1. Boarding">
        <p>
          The scenario begins late in the afternoon in the great cellar of the bastion, the party’s stronghold. The storm is pounding on the courtyard panels above the ship, and workers are hurrying to load the last crates. Ask each player what their character packs last.
        </p>

        <BookHeading>Farewells</BookHeading>
        <p>
          <Pnj slug="sergeant-dalia-cassia">Sergeant Dalia Cassia</Pnj> will guard the bastion while the party is away. She is waiting near the gangplank for the character who, the day before, gave her the name of someone to notify. She has learned the name by heart in case the paper is lost, and she promises to keep watch at the gate until the party returns. If Dalia is dead, her replacement, Corporal Tarn, takes this role with less confidence.
        </p>
        <p>
          <Pnj slug="aide-caeso-vibius">Caeso</Pnj>, the secretary, checks off the travelers’ names as they board. At the name of the last character, his pen stops: once the list is complete, nothing will hold up the departure any longer. The player can reassure him or check off the name themselves.
        </p>

        <BookHeading>The Passengers</BookHeading>
        <p>
          Introduce the party’s traveling companions as they come aboard.
        </p>
        <p>
          <strong>Helvion Sarn</strong>, a sturdy artificer of fifty-five, grumbles constantly and inspects every part three times. He once approved a mine pump without checking it, and it killed two men. He gives his own blanket to one of the characters, then scolds them for folding it badly. He will risk his life in scene 6.
        </p>
        <p>
          <strong><Pnj slug="magister-calara-vorian">Calara Vorian</Pnj></strong>, a magister of the Synod, one of the Empire’s two great schools of magic, directs the weaving with her three students. Aude has sharp eyes, and Tiberius carries his fellow students’ bags along with his own. Corvus, the youngest, is afraid to board and stays at the foot of the gangplank until someone comes to get him.
        </p>
        <p>
          <strong><Pnj slug="whisper-agent-silene-noct">Silene Noct</Pnj></strong> is a spy for the College of Whispers, the Synod’s rival school. She and Calara have agreed to a truce, but they refuse to speak to each other and communicate through Helvion.
        </p>
        <p>
          <strong><Pnj slug="mananaut-savant-irius-quill">Irius Quill</Pnj></strong>, the scholar who first proposed the voyage, settles in near the helm with his notebooks. If he died in scenario 11, Calara takes his place and reads his notes aloud. She then provides all the information attributed to Irius in this scenario.
        </p>
        <p>
          <strong><Pnj slug="redoran-envoy-vedran-relas">Vedran Relas</Pnj></strong>, the ambassador of a great Dark Elf family, boards in ceremonial dress if he is still the party’s ally.
        </p>

        <BookHeading>The Shard</BookHeading>
        <p>
          Calara hands the characters the shard, sealed in a lead casket that muffles its song. Ask who is carrying it. If no one volunteers, the casket goes in the storeroom. Make sure the players can tell the two crystals apart: the shard is the key to the machine, and the heart makes the ship fly.
        </p>

        <BookHeading>Sabotage</BookHeading>
        <p>
          Helvion goes below to light the heart, which reveals any faults that the saboteur Lucan caused and that went unnoticed in scenario 11. A part begins to rattle, or a protective sign goes dark on the hull. The ship loses 1 Hull point per fault, but this can’t reduce it below 2 points.
        </p>
        <p>
          If the saboteur was never unmasked, Helvion finds a part that has been sawed through and pulls out the inspection slips. Every damaged part was approved by the same man, <Pnj slug="saboteur-lucan-meroval">Lucan Meroval</Pnj>, an inspector well liked by the whole construction crew, who was in fact working for the High Elves. Lucan has already left the cellar. If the characters want to go after him, Helvion talks them out of it. The heart is lit, and if it goes out, it can’t be lit again tonight, which is the only night the way to Masser is open. Lucan therefore gets away.
        </p>
      </BookSection>

      <BookSection title="2. Liftoff">
        <p>
          When all the passengers are aboard, read or paraphrase the following text.
        </p>
        <ALire>
          <p>
            The courtyard panels swing open, and the rainwater pooled on top of them crashes down onto the deck. A deep note rises from the hold and sets the rigging humming. Slowly, the ship lifts between the scaffolds.
          </p>
          <p>
            Then a gust of wind rushes in through the opening and knocks the ship onto its side. The hull scrapes against stone in a shower of sparks. Someone cries out belowdecks, and the note wavers off key. A rope as thick as your arm snaps and lashes through the air at head height.
          </p>
        </ALire>
        <p>
          Ask the players to divide up the three stations. Each roll has a DC of 13.
        </p>
        <p>
          <strong>The helm.</strong> The pilot must right the ship and steer it through the opening without hitting the edge. They have a +2 bonus if Irius’s calculations were checked and found to be correct in scenario 10.
        </p>
        <p>
          <strong>The weaving.</strong> Calara and her three students have taken fright and are no longer singing in time. The character must set the tempo so that their voices come back into harmony.
        </p>
        <p>
          <strong>The deck.</strong> The character must catch and tie off the broken rope, then close the aft hatch, where water is pouring into the storeroom.
        </p>

        <BookHeading>If the Enemy Army Is Besieging the Bastion</BookHeading>
        <p>
          If the clock in scenario 11 was full, High Elf archers posted outside the walls shoot at the ship as soon as it appears, and the deck roll becomes DC 15. Warn the players before they choose their stations. The siege does not take place if the Imperial fleet attacked Alinor, the enemy capital, because the army has gone back to defend it.
        </p>

        <BookHeading>Leaving the Bastion</BookHeading>
        <p>
          Once all three rolls have been made, the ship clears the cellar. Read or paraphrase the following text.
        </p>
        <ALire>
          <p>
            The courtyard falls away beneath the hull. Down in the pouring rain, dozens of people are waving their caps around one small man who stands perfectly still, holding a list to his chest. Near the gate, someone is lifting a lantern at arm’s length. You can see its glow until the clouds close over the fortress.
          </p>
        </ALire>
        <p>
          The small man is Caeso, and the lantern belongs to Dalia or Tarn. If a character answers with a light or a spell, the lantern swings back and forth in reply.
        </p>
      </BookSection>

      <BookSection title="3. Above the Clouds">
        <p>
          After several minutes of gray, the ship climbs above the storm and the passengers gather on deck.
        </p>
        <ALire>
          <p>
            All at once the rain stops, and golden light floods the deck. The sun is setting over a sea of white clouds that flickers with lightning and stretches to the horizon. Ahead of the bow looms Masser, an immense disk of red so dark it is almost black, with the small white moon sliding across its face.
          </p>
          <p>
            A gap in the clouds reveals the Imperial City, tiny beside its lake. On the plain nearby gleams a speck of brass, motionless. The clouds close. When they part again, the speck has moved closer to the city.
          </p>
        </ALire>
        <p>
          The speck is the Numidium, which advances whenever a cloud hides the moon from it. If the players don’t work this out, Calara explains it to them, since she has been timing each movement for a while. She adds that in two days, the giant will no longer need the clouds.
        </p>

        <BookHeading>Anchors</BookHeading>
        <p>
          Each time the clouds part, Corvus searches for the valley where his mother keeps an inn. He wrote to her that he was going away to copy books, and he asks the characters whether the ship can be seen from down there. Then ask each player what place or person their own character looks for. It might be a house, a loved one, or the inn at Leanwell, where the party took refuge in scenario 3. This is the character’s <strong>anchor</strong>, the reason they want to go home. Each player writes it down on their character sheet.
        </p>
        <RuleBox title="Anchors" label="Rule">
          <p>
            A character who fails a Composure roll has a -2 penalty on all rolls, and an ally normally has to spend their action to steady them. From now on, an ally only needs to shout the character’s anchor to them, for example “Think of your mother’s inn!” The penalty ends immediately, and the ally keeps their action.
          </p>
          <p>
            This rule applies until the end of the campaign. Don’t tell the players that the machine will be able to erase an anchor permanently in scenario 15.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="4. A Night in the Void">
        <p>
          The ship leaves Nirn’s sky and flies for several hours without incident. Each character regains 1d6 Health and 2 Magicka.
        </p>
        <ALire>
          <p>
            The wind dies away completely. One by one, the glass panes light up along the railing, and everything that isn’t tied down drifts gently off the floor. A drop of water the size of a walnut has escaped from a canteen and hangs in front of Tiberius’s face.
          </p>
          <p>
            Stars shine on every side, even beneath the hull. Behind the ship floats Nirn, a blue sphere half sunk in night. Between the clouds, the lights of cities are coming on. From the sea to the great lake, one long strip stays dark.
          </p>
        </ALire>
        <p>
          The dark strip is the path the Numidium has taken from the coast. If asked, Helvion points out where Kvatch stood, a city the giant destroyed.
        </p>

        <BookHeading>Vertigo</BookHeading>
        <p>
          The passengers weigh next to nothing and get around by pulling themselves along ropes. Each character makes a DC 12 Composure roll. On a failure, the character clings to whatever is within reach and has the usual -2 penalty until an ally shouts their anchor, which gives the players a chance to try out the rule. Note which characters succeed, because they will have a bonus at the helm in scene 6.
        </p>

        <BookHeading>Dinner</BookHeading>
        <p>
          The meal is served in the passageway while Aude and Tiberius watch over the heart. To keep from floating off, the diners settle in a row with their backs braced against one wall and their knees against the other. Whenever someone wants to get by, the whole row has to stand up and back into the storeroom. Make it clear to the players how cramped the space is, because the characters may be fighting here in scene 5.
        </p>
        <p>
          <strong>The lost ships.</strong> Irius raises a toast to the Mananauts, the Empire’s explorers of old, who traveled to Masser twice a year. One year, none of their ships returned, and he has spent twenty years trying to learn what happened to them. Make sure the players remember this story: in scenario 13, a woman will ask them about one of those ships. The tale worries Corvus, who asks how they themselves will get home. Irius explains that the return trip doesn’t depend on the moons. Nirn itself draws the ship back, and they can make the descent on any night.
        </p>
        <p>
          <strong>The future of the machine.</strong> Calara and Silene argue by way of Helvion, who finally refuses to repeat what they say. Forced to speak to each other, they lay out their positions. Calara wants to preserve the machine and study it once the giant has been stopped. Silene wants to destroy it and burn the plans, since the first person to steal them could build another. They then ask the characters what they think. Write down their exact answers, because the two women will remind them of what they said in scenario 15, when the time comes to choose.
        </p>
        <p>
          <strong>The chronicle of the voyage.</strong> If Vedran is aboard, he is looking for someone to write an account of the journey. The elders of his family will have it recorded that no one was afraid, and he would like his daughter to be able to read the truth as well, including the mistakes and the deaths. He can’t write it himself, because no one believes what an ambassador writes. Note the name of the character who accepts, for the epilogue of scenario 15.
        </p>

        <BookHeading>Helvion’s Confession</BookHeading>
        <p>
          By the end of the meal, Helvion still hasn’t touched his plate. For the past hour, the song of the heart has been growing louder behind the door. The artificer finally admits that the Dwemer journal from the Hollow Brass, the one that supplied the departure date, had eleven warnings in its margins, and that he asked the translators to leave them out. In the Void, the heart can be heard from very far away, and it attracts creatures. He had hoped the ship would be too small to interest them. If someone asks why he said nothing, he looks down. “If I’d told you, you would have stayed on the ground.”
        </p>
        <p>
          Calara knew nothing about it, and her three students are spending the night beside the heart. She flies into a cold rage, which Helvion bears without protest, as he does whatever blame is laid on him. Turning back would mean missing the only night when the way to Masser is open, and the heart can’t be silenced without stopping the ship. The characters can, however, prepare. If they organize watches and tie themselves to the railing, the Perception roll at the start of scene 5 is DC 12. If they take no precautions, they are not tied on, and the roll becomes DC 15. Note also whether they think to close the hatches.
        </p>

        <BookHeading>Holes in the Sky</BookHeading>
        <p>
          After the meal, the characters go back up on deck. Aude comes up to keep watch at the stern, while Calara and Corvus join Tiberius beside the heart. Irius tells the characters where the stars come from. When the world was being created, some of the gods realized that the work would drain them of their power, and they fled through the sky. Each one left a hole behind, the largest of which is the sun, and it is through these openings that light and magic flow down onto Nirn. Ever since he was a child, Irius has dreamed of seeing what lies on the other side. A character can answer him with a legend of their own people.
        </p>
        <p>
          If Irius is dead, Calara reads this legend from his notebooks before going below for the weaving. She comes across a note in the margin: Irius had been meaning to ask her whether it was possible to see through the holes. She admits that she doesn’t know. Scene 5 begins shortly afterward.
        </p>
      </BookSection>

      <BookSection title="5. The Attack on the Ship">
        <p>When Aude calls the characters over, read or paraphrase the following text.</p>
        <ALire>
          <p>
            Aude points to a red dot, a little to the left of Nirn. “There’s a star over there, and it’s getting bigger.” The dot stretches, then tears open.
          </p>
          <p>
            A jolt heaves the ship upward and throws everyone against the railing. Metal groans somewhere in the hull. A gaping hole has opened in the sky, and out of it come a glow like a forge and the smell of burning. Hundreds of small winged creatures burst through and dive toward the deck.
          </p>
        </ALire>
        <p>
          These creatures are imps in the service of Mehrunes Dagon. They are clearing the way for an officer, who arrives in the second round and intends to carve a mark on the door of the heart chamber. The groaning came from a hull plate that was bent by the jolt. No one notices it until the fight is over.
        </p>
        <p>
          The hole stays open for only four rounds, and the fight lasts no longer than that. The characters don’t have to defeat all their opponents. They need to limit the damage to the Hull, protect the mages, and keep the officer away from the door until the end of the fourth round.
        </p>
        <Plan id="act-iii/course-to-the-stars" cle="attaque" />

        <BookHeading>Setting Up the Fight</BookHeading>
        <p>
          Before the first round, each player makes a Perception roll, at DC 12 if the party prepared and DC 15 if it did not. Each round, the characters who succeeded act first, then the opponents, then the characters who failed.
        </p>
        <p>
          Next, describe the situation to the players. Most of the imps swoop down on the deck and gnaw at the protective signs on the hull, while the rest make for the hatches. In the heart chamber, Calara, Tiberius, and Corvus are keeping up the weaving. If they stopped to defend themselves, the heart would surge out of control. Ask each player whether their character fights on deck or goes down to the passageway.
        </p>
        <p>
          The imps fight in swarms. Each swarm counts as a single opponent and attacks the nearest character. Allies defend themselves without rolling. Silene and Vedran can each give a +2 bonus to a character next to them, once during the fight.
        </p>

        <BookHeading>The Deck</BookHeading>
        <p>
          Characters on the deck protect the Hull by destroying the swarms. Anyone who attempts a jump or a climb makes a DC 13 Athletics roll. On a failure, the character goes overboard. If they are tied on, they climb back up unaided but lose their next action. Otherwise, they take 1d6 damage per round until a companion spends an action to throw them a rope.
        </p>

        <BookHeading>The Passageway</BookHeading>
        <Plan id="act-iii/course-to-the-stars" cle="coursive" />
        <p>
          Characters in the passageway protect the mages. The corridor is so narrow that a single character standing in front of the door to the heart chamber is enough to stop the imps, with no roll required.
        </p>

        <BookHeading>The Shard as Bait</BookHeading>
        <p>
          The shard’s song is clearer than the heart’s. If a character opens the casket and holds the crystal in their hand, all the swarms rush at that character and leave the hull and the mages alone. The officer pays it no attention.
        </p>

        <RuleBox title="How the Fight Unfolds" label="Rule">
          <p>
            Apply the following events in order. End-of-round effects occur once everyone in the fight has acted.
          </p>
          <div className="table-wrap">
            <table className="stat-table">
              <thead>
                <tr>
                  <th>Round</th>
                  <th>During the round</th>
                  <th>At the end of the round</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>1</strong></td>
                  <td>One swarm appears for every two characters, rounded up. The first enters the passageway, and the others attack the deck. If the hatches are closed, the first swarm is held up for this round, which it spends gnawing through them.</td>
                  <td>No effect.</td>
                </tr>
                <tr>
                  <td><strong>2</strong></td>
                  <td>The officer lands at the stern and addresses the party.</td>
                  <td>If any swarm remains on the deck, the ship loses 1 Hull point. If a swarm is in the passageway and no one is guarding it, Tiberius is seriously injured and can’t weave for the rest of the night. If the hatches were closed, Tiberius is not in danger until the end of round 3.</td>
                </tr>
                <tr>
                  <td><strong>3</strong></td>
                  <td>One last swarm arrives on the deck. The officer goes down through the aft hatch, tearing it off if it is closed, and walks toward the door of the heart chamber.</td>
                  <td>If any swarm remains on the deck, the ship loses 1 Hull point. If the hatches were closed, check now whether Tiberius is injured.</td>
                </tr>
                <tr>
                  <td><strong>4</strong></td>
                  <td>The officer continues to advance or fight.</td>
                  <td>If he has reached the door, he carves his mark on it. In any case, he calls back his imps and the fight ends.</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            If the officer is driven off before the end of round 4, the hole closes, the swarms flee, and the fight ends immediately.
          </p>
        </RuleBox>

        <BookHeading>The Officer</BookHeading>
        <p>
          In round 2, a warrior in black armor steps out of the hole and comes down toward the ship, walking through the Void as if on a staircase. He is a Dremora, a Daedric soldier, and his rank of Kynreeve is equivalent to captain. He speaks to whoever appears to be in command. “Mehrunes Dagon has heard your stone singing. I have come to set his mark on this ship. Let me do it, and I will call off my imps.”
        </p>
        <p>
          He keeps his word and strikes only those who attack him or stand in his way. If the characters ask him about the mark, he answers frankly that it will allow his master to find the ship again. If they let him pass, he calls back his imps at once, carves the mark, and leaves. If they want to stop him, warn the players that no character can defeat him alone and that they only need to delay him. They have several ways to do so.
        </p>
        <p>
          <strong>Blocking the passageway.</strong> In round 3, and again in round 4, a character standing in front of the door spends their action to make a DC 12 Defense roll. On a success, the officer strikes them but can’t advance. On a failure, the officer shoves them aside, and a companion standing behind them can attempt the same roll. If that companion also fails, or if no one is there, the officer reaches the door. If he is stopped in both rounds, he leaves without having touched it.
        </p>
        <p>
          <strong>Challenging him to a duel.</strong> A Dremora never refuses a duel. The officer forgets the door and fights only his challenger. If the challenger is still standing at the end of round 4, the officer salutes them and departs. If the challenger falls or yields, or if anyone interferes, the officer resumes his advance.
        </p>
        <p>
          <strong>Throwing him overboard.</strong> The party gets only one attempt, in round 2, while the officer is at the stern, right in front of the hole. A character must succeed on a DC 16 Athletics roll. On a success, the officer topples into the hole, which closes behind him, and the fight ends. If the roll fails, even by one point, the officer seizes the character’s wrist and twists it, dealing 1d10 damage, then goes below in the next round.
        </p>
        <p>
          <strong>Bargaining.</strong> The officer agrees to forgo the mark if one of the characters freely gives him their own name. His master will then be able to find a person rather than a ship. Before the player accepts, warn them that giving a demon your name means owing it a favor. If the bargain is struck, the officer repeats the name with care, calls back his imps, and leaves. He will come to collect at the end of the campaign.
        </p>

        <BookHeading>The Mark</BookHeading>
        <p>
          The officer traces the mark with a fingertip, and the metal of the door glows red. The demons will make no use of it before the epilogue of the campaign. However, the glow shines through the hull, and Vaelion will follow it from afar, which will cause him to arrive one round earlier in scenario 14.
        </p>
        <p>
          After the fight, the characters can try to erase the mark with a DC 15 Alteration or Lore (Daedra) roll. Each character gets only one attempt, which costs them 3 Magicka or 1d6 Health even if they fail. The mark goes out on the first success. If everyone fails, it keeps burning.
        </p>

        <BookHeading>If the Characters Are Defeated</BookHeading>
        <p>
          If all the characters are down, the officer carves his mark and calls back his imps. The mages then tend to the characters, each of whom keeps their Wound.
        </p>
      </BookSection>

      <Adversaires
        liste={[
          { nom: 'Swarm of Imps', nombre: 'one for every two characters, plus one in round 3', sante: 8, garde: 12, attaque: 12, degats: '1d4', note: 'An area spell always deals maximum damage to it.' },
          { nom: 'Dremora Kynreeve', nombre: '1, in round 2', sante: 40, garde: 15, attaque: 16, degats: '1d10', note: 'Two attacks per round. His armor reduces the damage of each hit he takes by 1. Accepts any duel.' }
        ]}
      />

      <BookSection title="6. The Repair">
        <p>
          The characters have time to tend their injuries. Each regains 1d6 Health and 2 Magicka. If Tiberius is injured, Silene carries him to his hammock, and Calara thanks her without going through Helvion.
        </p>
        <p>
          Irius then notices that Masser is sliding toward the edge of the window. The bent plate is pulling the ship off course. In less than an hour, when it draws level with Secunda, the ship must be pointed straight at Masser, or it will miss the moon and be lost in the Void.
        </p>
        <p>
          The plate can only be straightened from outside, with a wrench. It lies just below the railing, where the enchanted glass still holds in enough air to breathe. Helvion has already tied a rope around his waist, but his hands are shaking, and Calara reties the knot without a word. He installed this plate himself, the seventh from the stern, and he refuses to let anyone else pay for the danger he concealed. Two tugs on the rope will mean that they should pull him up, and three that they should cut it. A chain can’t be used instead of the rope, because the chains were too heavy and were left at the bastion.
        </p>
        <Plan id="act-iii/course-to-the-stars" cle="corde" />

        <BookHeading>The Three Stations</BookHeading>
        <p>
          The characters divide up three stations again, but this time the rope replaces the deck. Resolve the rope first.
        </p>
        <p>
          <strong>The rope.</strong> A character holds on to Helvion with a DC 14 Athletics or Survival roll. Having two people hold the rope, or doubling it, gives a +2 bonus but doesn’t keep it from fraying, because the edge of the hull is sharp. On a success, Helvion straightens the plate and climbs back safe and sound. If the roll fails, even by one point, the usual choice between Hull and Health does not apply. Instead, Helvion slips, and the scene continues under “The Rope Frays.”
        </p>
        <p>
          <strong>The weaving.</strong> A DC 14 Alteration or Composure roll keeps the heart stable during the turn. The DC becomes 16 if Tiberius is injured.
        </p>
        <p>
          <strong>The helm.</strong> A DC 14 Lore (sky and stars) or Perception roll brings the ship back in line with Masser. The pilot has a +2 bonus if they withstood the vertigo in scene 4. The DC becomes 16 if the star chart was torn in scenario 11. If the roll fails, the ship lands far from the machine, in addition to the usual choice between Hull and Health.
        </p>

        <BookHeading>The Rope Frays</BookHeading>
        <p>
          The character has just managed to hold on to the rope, but it is rubbing against the edge of the hull and its strands are giving way one by one. Below, Helvion signals that he is almost finished. The ship will pass Secunda in a few minutes, and there is no time to pull the artificer up, change the rope, and send him back down. The player whose character is holding the rope must decide immediately.
        </p>
        <p>
          If the character pulls Helvion up, he is saved, but the plate stays bent. The helm has to be forced to correct the course, the plate tears the hull, and the ship loses 1 Hull point. If the character lets him finish, the plate is straightened and the Hull is unharmed, but the rope snaps on the last turn of the wrench and Helvion drifts away.
        </p>
        <p>
          A character can then tie on to another rope and jump after him by making a DC 15 Athletics roll. On a success, both are brought back aboard. If the roll falls short by 1 to 4 points, Helvion is still saved, but the character hits the hull and takes 1d6 damage. On a failure, the character is pulled back up alone, with a Wound, and Helvion is lost. The artificer is also lost if no one jumps or if someone cuts the rope.
        </p>

        <BookHeading>If Helvion Is Lost</BookHeading>
        <p>
          Helvion drifts away slowly, and his face can be seen for a long time. At first he reaches out toward the railing. Then he points insistently at the plate until someone goes to check it. It has held. His calipers are still hanging from the railing, and a character can keep them. Give the players time to pay their respects before the ship continues on its way.
        </p>

        <BookHeading>If a Character Takes Helvion’s Place</BookHeading>
        <p>
          Helvion refuses at first, then looks at his hands and gives up the wrench. Warn the player that their character could die. The rolls are the same: one companion holds the rope and, if it breaks, another can jump. If no one catches the character, Helvion dives after them with the last rope on the ship, which is too thin to bring back two people. He ties it around the character, who is pulled back up with a Wound, and is himself lost in the Void.
        </p>

        <BookHeading>If No One Goes Outside</BookHeading>
        <p>
          The pilot has to force the helm against the bent plate, which tears the hull. The ship loses 1 Hull point, and the weaving and helm stations are played as usual.
        </p>
      </BookSection>

      <BookSection title="7. Between the Two Moons">
        <p>
          The ship reaches Secunda, the halfway point of its journey. Read or paraphrase the following text.
        </p>
        <ALire>
          <p>
            Secunda glides past on the left, blotting out half the stars. White mountains with knife-sharp ridges rise over plains of dust where nothing has ever left a track. Its light falls through the hatches and brightens the passageway.
          </p>
          <p>
            Suddenly, everything that was floating aboard the ship starts to drift forward. A spoon sails the length of the deck, followed by a cap. Beyond the bow, Masser fills an entire side of the sky.
          </p>
        </ALire>
        <p>
          Masser’s pull has just taken over. Aude would like to know whether what the Khajiit, the cat-folk, say about the moons is true. They see them as two gods, Jone the smaller and Jode the larger. Khajiit children are all born tiny and alike, then grow according to the position of the moons at their birth: some walk upright like humans, while others become four-legged and as large as a tiger. A Khajiit character can explain this to her and reveal which moons they were born under. Otherwise, Irius or Calara does so.
        </p>
        <p>
          A few hours of travel remain, which the characters can spend talking at the helm or at the bedside of someone who is injured. Helvion is asleep with his back against the door of the heart chamber. If he is dead, the blanket he gave away during boarding lies folded in a corner, and no one dares to use it despite the cold.
        </p>
      </BookSection>

      <BookSection title="8. Arrival on Masser">
        <p>
          All the passengers gather in the cabin at the helm.
        </p>
        <ALire>
          <p>
            The red moon fills the whole window. Mountains slide by on either side, then craters big enough to hold a city, then a plain of ash. A small black patch is racing across it to meet the ship. It is the ship’s own shadow.
          </p>
          <p>
            Your weight comes back all at once, and a canteen that has been floating since last night smashes to the floor. The windows rattle. Someone shouts to strap in. There are straps hanging along the wall, and the shadow is now as big as the ship.
          </p>
        </ALire>
        <p>
          The landing depends on how many Hull points are left. Ask a player to announce the total.
        </p>
        <p>
          <strong>With 2 or more Hull points,</strong> the ship bounces twice, plows a long furrow in the ash, and comes to rest almost level. No one is hurt. It will be able to take the party home if it still has at least 2 points at the end of the campaign.
        </p>
        <p>
          <strong>With 0 or 1 Hull points,</strong> the hull plates tear off at the first impact. The ship gouges its way across the plain and rolls onto its side, and each character takes 1d6 damage. The heart and the shard are intact and the air stays inside the ship, but the return trip is impossible without repairs.
        </p>

        <BookHeading>If the Ship Lands Far from the Machine</BookHeading>
        <p>
          The ship misses the machine’s crater if the helm roll in scene 6 failed, or if Irius’s calculations were wrong or were not checked in scenario 10. The walk will be longer, and scenario 13 will begin with 5 segments of air instead of 6. The loss is still only 1 segment if both errors apply.
        </p>
      </BookSection>

      <BookSection title="Conclusion">
        <p>Before anyone leaves the cabin, read or paraphrase the following text.</p>
        <ALire>
          <p>
            The ship is still. The metal ticks as it cools, and then there is silence. Outside, the ash thrown up by the landing is falling back as slowly as snow.
          </p>
          <p>
            The dust thins and lets through a russet light. The sun is rising in a black sky full of stars. An empty red plain runs out to a long ridge of rock.
          </p>
        </ALire>
        <p>
          Irius has been waiting for this moment for twenty years, and it takes him a while to find his voice. He points to the ridge, which forms the rim of the crater. The machine lies beneath it, and its entrance should be at the foot of the rock, on the side facing the ship. All they have to do is go down there and use the shard. If Irius is dead, Calara opens his notebook to the page he had prepared for this morning and reads the only sentence on it: “We’re here.” She then gives the same explanation.
        </p>
        <p>
          The characters have the day and the night. A thin crescent of Masser will still be visible from Nirn this evening, and nothing at all tomorrow. No one aboard knows what awaits them outside, because no book describes it.
        </p>
        <p>
          If the characters read the papers of Lucan, captured or killed in scenario 11, they know that Vaelion has a ship. In that case, Silene reminds them that the archmage could arrive at any time. Otherwise, save this revelation for scenario 13. Either way, don’t tell the players that he is about ten hours behind them.
        </p>
        <p>
          Corvus asks whether Nirn can be seen from the cabin. Aude tells him that it is behind the ship, and that they will have to go outside to look at it. In its casket, the shard has begun to vibrate now that the machine is near. A lever on the side of the deck lowers the gangplank. The scenario ends when a character puts a hand on it.
        </p>

        <BookHeading>Advancement</BookHeading>
        <p>
          Each character gains +1 in a skill they used during this scenario, and a second +1 for the end of Act III.
        </p>

        <BookHeading>Consequences</BookHeading>
        <p>
          Record the remaining Hull points and which of these events occurred during play. The following table shows how they affect the rest of the campaign.
        </p>
        <Bilan
          lignes={[
            { fait: 'Each character has an anchor.', change: 'Shouting it removes the -2 penalty from a failed Composure roll. The machine will be able to erase one at the end of the campaign.', quand: 'Scenarios 13 to 15' },
            { fait: 'The ship landed with 2 or more Hull points.', change: 'It can take the party home if it still has at least 2 points.', quand: 'Scenario 15' },
            { fait: 'The ship crashed.', change: 'It must be repaired before the return trip, which takes time.', quand: 'Scenarios 13 and 15' },
            { fait: 'The ship landed far from the machine.', change: 'The party’s lantern starts with 5 segments of air instead of 6.', quand: 'Scenario 13' },
            { fait: 'The officer’s mark is still burning on the door of the heart chamber.', change: 'Vaelion follows it and arrives one round earlier.', quand: 'Scenario 14' },
            { fait: 'A character gave the officer their name.', change: 'The demon comes to claim a favor from them.', quand: 'Epilogue of scenario 15' },
            { fait: 'Helvion is alive.', change: 'He repairs the ship without a roll and helps turn the rings of the machine.', quand: 'Scenarios 13 to 15' },
            { fait: 'Helvion was lost in the Void.', change: 'The party has his calipers but must turn the rings without him. Repairing the ship requires a DC 14 Lore (Dwemer) roll.', quand: 'Scenarios 14 and 15' },
            { fait: 'The party told Calara and Silene what it thinks should become of the machine.', change: 'They remind the party of this when the time comes to choose.', quand: 'Scenario 15' },
            { fait: 'The party knows the story of the lost ships.', change: 'A woman asks for news of one of them.', quand: 'Scenario 13' },
            { fait: 'A character promised Vedran to write the chronicle of the voyage.', change: 'Vedran’s daughter reads it alongside the official version.', quand: 'Epilogue of scenario 15' },
            { fait: 'The saboteur Lucan was not discovered until liftoff.', change: 'He escaped and reappears under a false name.', quand: 'Epilogue of scenario 15' }
          ]}
        />
      </BookSection>
    </ScenarioPage>
  )
}
