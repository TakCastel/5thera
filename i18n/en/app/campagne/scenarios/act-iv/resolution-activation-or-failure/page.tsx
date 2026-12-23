import type { Metadata } from 'next'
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

export const metadata: Metadata = { title: 'The Price of Dawn' }

export default function Page() {
  return (
    <ScenarioPage id="act-iv/resolution-activation-or-failure">
      <BookSection title="In short">
        <p>
          On the plains of Cyrodiil, in the heart of the Empire, a metal giant stands motionless with one foot raised above a village. This is the Numidium, the weapon of the archmage Vaelion Sul. Your players have just stopped it from the surface of Masser, the great red moon, using the Pylon, an ancient machine buried under the ash.
        </p>
        <p>
          Vaelion is beaten, but the Pylon can only hold the giant until sunrise. That gives the party one night to be rid of it forever, and there are two ways to do it. If they destroy the Pylon, the giant breaks along with it, and the whole world suffers for years. If they set the Pylon to take the giant apart, their own world, Nirn, barely feels a thing, but a volunteer must stay seated at the foot of the machine, on the moon, until the day they die.
        </p>
        <p>
          This last session has almost no fighting in it. The characters tend their wounds, talk with their allies and their enemies, then make their choice and go home. After that you skip ahead a year, and each player describes their character’s new life.
        </p>
      </BookSection>

      <BookSection title="Before you begin">
        <p>
          The Pylon draws its power from the shard, a small blue crystal the party found in a ruin in scenario 6. The crystal is draining by the hour, and by dawn it will have gone dark. Normally the giant also stops whenever Masser is shining in the sky. But tomorrow night is the new moon: Masser vanishes for three days, and nothing will hold the Numidium back.
        </p>
        <p>Look over your notes and keep three things handy.</p>
        <ul className="mb-4 list-disc space-y-2 pl-6">
          <li><strong>Hull,</strong> which measures the condition of the party’s flying ship, the Hope of Cyrodiil. It needs at least 2 to make the trip home.</li>
          <li><strong>Each character’s anchor,</strong> the place or loved one they looked for at takeoff, in scenario 12. The machine could make them forget it.</li>
          <li><strong>The party’s promises</strong> to the powerful figures of the capital in scenario 8, and what they said about the machine’s future in scenario 10. You will need both after the break.</li>
        </ul>
        <Autrement titre="If the Pylon never stopped the giant">
          <p>
            Either the shard was destroyed or lost in scenario 14, or the party turned down the voyage twice in scenario 10. There is no choice left to make. Go straight to “Dawn Without an Answer,” further down this page.
          </p>
        </Autrement>
      </BookSection>

      <BookSection title="A night’s rest after the battle">
        <p>
          You pick up in the Pylon chamber, a few minutes after the victory. Read this aloud.
        </p>
        <ALire>
          <p>
            Your ears are still ringing. Next to you, someone has slid down the wall to the floor. They’re tugging at a buckle on their armor, and their fingers are shaking too hard to undo it. Beyond the arch, the shaft is empty and silent.
          </p>
          <p>
            Above the column, Nirn turns slowly. In the middle of a plain there’s a speck of shining brass: the giant, with its foot in the air. Right underneath it are rooftops, and tiny lanterns are moving away down the road, one behind another. Far to the east, out on the sea, a line of light is coming toward them.
          </p>
        </ALire>
        <Plan id="act-iv/resolution-activation-or-failure" cle="colonne" />
        <p>
          The lanterns belong to the fleeing villagers. If your players are worried about them, put their minds at rest: the villagers have all night, and by morning they will be far away. The line of light is daybreak.
        </p>
        <p>
          Then point out the two objects that matter tonight, side by side at the foot of the column. On the left is a stone seat with worn armrests, which still holds the skeleton of Jazhira, the Khajiit, one of the cat-folk, who tended the machine until she died. On the right is a vise, two heavy metal jaws that rose out of the floor when the Pylon awoke. Its builders feared that someone might misuse it one day. Crushing the shard in the vise is all it takes to destroy the machine.
        </p>
        <p>
          Remind the players what this room can do, too: its golden beams grow pale at every lie. Tonight they will judge Vaelion, the allies and the future keeper.
        </p>
        <RuleBox title="The clock for the night" label="Rule">
          <p>
            Draw a circle divided into 6 segments. If the whole party went down in the battle and had to be brought round, divide it into 4 instead.
          </p>
          <p>
            Fill in a segment each time the characters repair the ship, treat their wounds, bury the dead or have a long conversation. If they split up, everything happening at the same time costs a single segment between them. With each segment, the line of light draws closer to the plain.
          </p>
          <p>
            Debating what to do with the machine is free. When the last segment is filled, dawn has come: let the players finish their discussion, and then they must act.
          </p>
        </RuleBox>
        <p>
          Now let them wander. The awakened Pylon is filling the shaft with air, along with the observatory, a large round hall built directly above it, so the characters can put away their magic lanterns. The observatory opens onto a dormitory, a greenhouse and the corridor that leads to the ship.
        </p>
        <Plan id="act-iv/resolution-activation-or-failure" cle="chemin" />
        <p>
          <Pnj slug="mananaut-savant-irius-quill">Irius Quill</Pnj>, the old scholar who first dreamed up the voyage, joins them if he is alive. He has a sprained ankle, but a person weighs next to nothing on the moon, and he has hopped down the shaft on one foot. He empties his pockets, which are full of pebbles. “Keep one of each color for me. If I don’t get home, they’re for my sister. If I do, I want them back.”
        </p>
        <p>
          Vaelion, Larethil and Jazhira may be waiting as well, each at the spot marked on the map. Play their scenes in whatever order the characters visit them. To start the evening off, pick two characters who are close and ask their players what the two have never told each other.
        </p>
        <Choix
          options={[
            {
              quoi: 'Repair the Hope of Cyrodiil',
              test: 'Lore (Dwemer) DC 14',
              prix: '1 segment',
              suite: 'The ship regains 1 point of Hull. Helvion, who built it, manages this without a roll if he is alive.',
              rate: 'the point is regained anyway, but the repair takes 1 more segment.'
            },
            {
              quoi: 'Study the machine',
              test: 'Lore (sky and stars) or Alteration DC 15',
              prix: '1 segment',
              suite: 'The player asks you one question about either of the two solutions, and you answer it honestly. The whole party gains +2 on the rolls at the end of the night.',
              rate: 'you answer the question, but give no bonus. The character also sees an image of their anchor a year from now, after whichever choice frightens them most. Describe it.'
            }
          ]}
        />
        <Autrement titre="If the blades are still spinning in the shaft">
          <p>
            These huge stone blades, an old trap for thieves, may have been spinning since scenario 14. Irius stops them on his way down, using the wheel on the first landing. If he is dead, the first person to climb back up has to reach that wheel: Athletics DC 14. On a failure they still get there, but a blade deals them 1d10 damage.
          </p>
        </Autrement>

        <BookHeading>Vaelion has lost, and he knows it</BookHeading>
        <p>
          <Pnj slug="archmage-vaelion-sul">Vaelion</Pnj>, if he is alive, is sitting against the wall of the chamber. This very old High Elf used to teach magic. During the war against the Empire he sent sixty students into battle, and four came back. With the Pylon, he meant to give the world a different history, one without the Empire and without the war, and find them all alive again.
        </p>
        <p>
          Those four became his guards. The ones who survived have laid down their weapons and want to go home with the party. As the characters come in, one of the guards is talking to him.
        </p>
        <p>“You still took attendance, Professor. Every morning, all sixty names.”</p>
        <p>“I didn’t want to forget anyone.”</p>
        <p>“We were in the room. You never asked if we were sleeping.”</p>
        <p>
          Vaelion can find no answer, and the guard turns to the characters. “We have to take him with us. Leave him here alone and he’ll go on calling those names.” Let the players respond. Vaelion speaks quietly and tells no lies. He has an offer for the party, and he is waiting until they have finished arguing to make it.
        </p>
        <Autrement titre="If Vaelion is dead">
          <p>
            He was hiding a notebook up his sleeve, with a page in it torn from one of Irius’s books: the price of using the machine. He had copied it out in his own hand, so he knew everything you are about to tell the players.
          </p>
        </Autrement>

        <BookHeading>Larethil asks for a place on board</BookHeading>
        <p>
          <Pnj slug="justiciar-larethil">Larethil</Pnj>, an officer of the High Elves, commanded the massacre at Fort Breakstone, where the characters were imprisoned. If she never came to the moon, or if she is dead, skip this scene.
        </p>
        <p>
          If the party turned her against Vaelion, she is waiting for them on her feet in the middle of the observatory, with her sword on the floor in front of her. Vaelion’s ship is wrecked, and she has to ask her former victims for help.
        </p>
        <p>
          “I need a place on your ship. I’m not asking you to forget the fort. I have two sisters in Alinor, and I’m the only family they’ve got.”
        </p>
        <p>
          The players will want to know what she is offering in return. She promises to tell a court what happened that night, and if they make her repeat it in the Pylon chamber, the beams stay bright. If the players would rather take her back as a prisoner, she holds out her wrists.
        </p>
        <p>
          A few of Vaelion’s surviving mages surrender too. The Hope can carry everyone, if they squeeze in.
        </p>
        <Autrement titre="If Larethil fought to the end">
          <p>
            If she survived, she is hiding in the wreck of Vaelion’s ship, an hour’s walk away. Going to get her takes 1 segment. She no longer has the strength to lift her weapon, and the first thing she asks about is her master: “Is he alive?”
          </p>
        </Autrement>

        <BookHeading>Jazhira talks about her life in the seat</BookHeading>
        <p>
          Centuries ago, explorers from the Empire lived in this observatory alongside Khajiit, with their children. The Pylon gave them air, as long as there was always someone in the seat. Jazhira, who piloted their ship, sat down in it for two months and was never able to get up again. In the dormitory, her ghost is still mending children’s hammocks.
        </p>
        <p>
          She alone knows what a keeper’s life is like, and one of the players is bound to ask whether she regretted it. Like many Khajiit, she says her own name instead of “I.”
        </p>
        <p>
          “Some days, Jazhira regretted it very much. She heard the little ones running about up there, and they did not come down. And then someone would come and tell her about their day. Who had quarreled, what there was for supper.” She pulls her thread tight and looks at the characters, one after another. “You are leaving one of you down there? Which one?”
        </p>

        <BookHeading>Burying Jazhira</BookHeading>
        <p>
          Her skeleton still wears a blue shawl. It has to be moved to free the seat, and there is one space left at the back of the greenhouse, among the graves of her neighbors. The burial takes 1 segment.
        </p>
        <p>
          The ghost watches from the archway. If Jazhira knows she is dead, she gives instructions. “Next to her son, please. Push him over a little, he always took up all the room.”
        </p>
        <p>
          If she doesn’t, she is puzzled. “That is Jazhira’s, that shawl.” She touches the one around her own shoulders, then reads the names carved on the stones, one by one. “So it has been more than two months.” Make a note that she now knows the truth, because she will be able to keep the keeper company.
        </p>
      </BookSection>

      <BookSection title="What the two solutions cost">
        <p>
          Play this scene the first time someone asks about the machine, or as soon as a character goes near the seat or the vise, and no later than two segments before dawn. It doesn’t use up any segments.
        </p>
        <p>
          New letters have just lit up on the column. Irius calls everyone over, along with <Pnj slug="magister-calara-vorian">Calara Vorian</Pnj>, a Magister, meaning a great scholar of magic, and an expert on blue crystals. Give three different players one line each to read, in this order.
        </p>
        <ul className="mb-4 list-disc space-y-2 pl-6">
          <li>“I hold the giant. I hold the moons.”</li>
          <li>“Break me, and all that I hold takes the blow.”</li>
          <li>“Keep me, and I must have a keeper.”</li>
        </ul>
        <p>
          Ask the players what they think it means, and give them time to work it out. Irius confirms or corrects them. At the second line, Calara raises a hand to stop him.
        </p>
        <p>
          “If the moons are hit, so are our spells. I have six hundred patients in the hospice in the Imperial City. Magic is keeping them alive.”
        </p>
        <p>
          “My sister works in your hospice, Magister.” Irius takes off his glasses. “I’ve done the calculation three times. Check it, please. I would very much like to be wrong.”
        </p>
        <p>
          Then lay out every cost, even if the players don’t ask. If they found one out after making their choice, they would feel tricked.
        </p>
        <RuleBox title="If they destroy the Pylon" label="Tell the players">
          <ul className="mb-4 list-disc space-y-2 pl-6">
            <li>The Numidium is broken forever. The whole party can go home.</li>
            <li>It collapses onto the village, which is already evacuated. The people who live there lose their homes.</li>
            <li>The moons are thrown off course, and the sea with them. It swallows entire ports without warning.</li>
            <li>Among the Khajiit, the phase of the moons at birth decides what body a child will have. One will grow bigger than a horse, another will stay as small as a cat. Parents will no longer be able to tell in advance.</li>
            <li>Magic weakens for years. Sick people who are being kept alive by spells will die.</li>
          </ul>
        </RuleBox>
        <RuleBox title="If they leave a keeper in the seat" label="Tell the players">
          <ul className="mb-4 list-disc space-y-2 pl-6">
            <li>The Numidium comes apart piece by piece, and does no damage on Nirn.</li>
            <li>A character or an ally spends the rest of their life in the seat. The machine feeds them, but they grow old. They can see Nirn from up there, and they can have visitors.</li>
            <li>If they get up, or die with nobody to replace them, the giant puts itself back together.</li>
            <li>Replacing them takes a full crystal, which keeps the machine awake during the changeover. The shard will be empty at dawn, and it will take a year to fill up again.</li>
            <li>The giant obeys the keeper, who can also rebuild it and make it walk. It has to be someone they trust.</li>
          </ul>
        </RuleBox>
        <Autrement titre="If Irius or Calara is gone">
          <p>
            Whichever one is left plays both parts. With neither of them there, Vaelion hands the characters his notebook, or they find it on his body. The full price is written inside.
          </p>
        </Autrement>
        <Autrement titre="If the party never met Jazhira">
          <p>
            The ghost of an old Khajiit appears near the seat, wearing the same blue shawl as the skeleton. She introduces herself and tells them about her years as keeper. “One evening Jazhira fell asleep, and the pillar stopped. Since then, her hands go through the stone. Do you know why?” It is up to the players whether they tell her the truth.
          </p>
        </Autrement>

        <BookHeading>Questions the players may ask</BookHeading>
        <p>
          <strong>Can the big stone from the ship replace the shard?</strong> No. It is the size of a head, and the notch is the size of a thumb. If they tried to cut it down, it would explode.
        </p>
        <p>
          <strong>Can Jazhira sit down again?</strong> No, the machine needs someone living.
        </p>
        <p>
          <strong>Can we force a prisoner into it?</strong> No, the seat only accepts a true volunteer. Larethil and Vaelion’s guards refuse, because they have people waiting for them back home.
        </p>
        <p>
          <strong>Can we break the machine later?</strong> Yes, as long as someone is in the seat, and the empty shard will do for the vise. Without a keeper, the machine lets go of the giant at dawn, and breaking it after that would only damage the moons.
        </p>
        <p>
          <strong>How long can we wait?</strong> Three days. After that, the machine and its keeper are bound together for good, and destroying one kills the other, even if the keeper has given up the seat in the meantime.
        </p>
        <p>
          <strong>Can we melt down the pieces of the giant?</strong> They would come back. The Numidium is made of parts from several different histories of the world. Melt one down here and it still exists somewhere else, and it reappears as soon as the seat is empty.
        </p>
        <p>
          <strong>Can we choose a history with no Numidium?</strong> Irius has been thinking about that all night. “We can. That was Vaelion’s plan. But you have to take the whole history, with different people in it. My sister may not be there. You may not be, either.” If the players insist, warn them that the campaign will end there, then read “A rock in the rain,” at the bottom of this page.
        </p>
      </BookSection>

      <BookSection title="The party has to choose">
        <p>
          The whole campaign has been leading up to this discussion, and no dice are rolled for it. Each ally gives an opinion once, then leaves the players to talk. Even if things get heated, step in only to remind them of a fact they have forgotten.
        </p>

        <BookHeading>The allies who would stay</BookHeading>
        <p>
          Irius, Calara, Vedran and Helvion are all able to take the seat, but none of them volunteers. A player has to ask them to their face. When that happens, tell the player what the party would be losing.
        </p>
        <p>
          <strong>Irius</strong> says yes before the question is finished. “Twenty years I’ve dreamed of living here! I won’t miss a soul.” The beams grow pale, and he gives them an offended look. “My sister, a little.” He is also the only one who can plot a crossing. Without him, the party will have to train another scholar before anyone can come and relieve him.
        </p>
        <p>
          <strong>Calara</strong> accepts in exchange for a promise: that they will look after her three students, who stayed on the ship. “Aude, Corvus and Tiberius. Repeat that, if you please.” She corrects the slightest mistake. Without her, the patients in the hospice lose their best mage.
        </p>
        <p>
          <strong>
            <Pnj slug="redoran-envoy-vedran-relas">Vedran Relas</Pnj>
          </strong>
          , the envoy of a Great House of the Dark Elves, owes the party his life: they caught him above a crater in scenario 13. Where he comes from, a debt like that gets paid. “You will speak my name to the elders of my House. Then you will go to my daughter and explain why I did not come home. In that order. After her, you will not feel like seeing anyone.”
        </p>
        <p>
          <strong>
            <Pnj slug="master-artificer-helvion-sarn">Helvion Sarn</Pnj>
          </strong>
          , the ship’s artificer, is scared and says so. “Can you tinker, sitting in that thing? Do you get your hands free?” He agrees if they swear to come back and replace him, and he watches the beams while they answer. If the beams grow pale, he refuses. If he stays, the party will have to find another shipbuilder before they can come for him.
        </p>

        <BookHeading>Silene wants the machine destroyed</BookHeading>
        <p>
          <Pnj slug="whisper-agent-silene-noct">Silene Noct</Pnj>, the expedition’s spy, has spent her life breaking into places no one could break into. In her view, this will be another of them someday.
        </p>
        <p>
          “You’ll put soldiers at the door, and you’ll sleep soundly. Me, I’d need three weeks to learn their first names and one night to get in.”
        </p>
        <p>
          If a player offers her the seat, she bursts out laughing. “Six months. After that I’d open up for the first person who came along, just to have someone to talk to.” If she died in scenario 14, bring up her opinion yourself. This solution needs somebody to argue for it.
        </p>

        <BookHeading>Vaelion offers to sit down</BookHeading>
        <p>
          Vaelion speaks last. “Give me the seat, and none of you will have to grow old here. I know this machine better than you do, and I have no one left to go home to.”
        </p>
        <p>
          The beams stay bright, because every word is true. But he is keeping the most important part to himself, and you need to know it: once seated, he would command the giant. If a player asks what he would do with it, he doesn’t dodge the question. “I would finish. There would be no more Empire, and my students would be alive.”
        </p>
        <p>
          If nobody asks, one of the allies wonders aloud what he isn’t saying. The players are free to accept his offer, but they must know what it would lead to.
        </p>

        <BookHeading>Two other possible plans</BookHeading>
        <p>
          Your players will have ideas of their own. Say yes to them, as long as there is still a price to pay. These are the two most likely.
        </p>
        <p>
          <strong>Taking turns.</strong> The party swears to the keeper that they will be back in a year, once the crystal is full again. For that they will need a ship, a shipbuilder and a scholar, and the Empire would love to seize all three. Jazhira, if she knows she is dead, will keep the keeper company. If she doesn’t, she is still in the dormitory waiting for her family, and it doesn’t occur to her to come down.
        </p>
        <p>
          <strong>Warning the ports, then destroying the Pylon.</strong> A keeper takes the seat for three days, with one companion. Meanwhile the others return to Nirn, if the Hope can still fly. Each of those players chooses a port and has time to get it evacuated. On the third day, the keeper opens a portal to Nirn, the companion tightens the vise, and they jump.
        </p>
        <p>
          The other ports are drowned, and the moons and magic suffer just as described. The keeper, though, was still connected to the machine when the shock hit. A character loses their anchor to it, an ally their entire memory. Announce these losses before the ship leaves.
        </p>

        <BookHeading>If the discussion goes in circles</BookHeading>
        <p>
          Ask each player to put down a token, on the side of the seat or the side of the vise. The vote isn’t binding. Then get two players from the same side to talk: they seldom have the same reasons.
        </p>
        <Choix
          titre="If someone decides for the others"
          options={[
            {
              quoi: 'Act alone',
              test: 'Speech or Athletics, against the player who wants to stop them',
              suite: 'Freeze the scene as the character’s hand touches the vise or the seat, and reopen the discussion. Roll only if the whole table agrees to settle it that way. One roll each: the higher one wins, and a tie goes to the one holding them back.',
              rate: 'the other character grabs their arm in time, and the debate resumes.'
            },
            {
              quoi: 'Give Vaelion the seat',
              suite: 'He keeps his word and lets the party leave, through a portal if need be. Then he raises the giant again, and a world without the Empire takes the place of theirs. Read “A rock in the rain,” at the bottom of this page.'
            }
          ]}
        />

        <BookHeading>What to do with Vaelion</BookHeading>
        <p>
          If he is alive, the whole table decides his fate as well. Taken back to Nirn, he submits to a trial. Left in the chamber while it is destroyed, he doesn’t move, and he dies under the stones.
        </p>
        <p>
          He can also be left at the observatory with the keeper, but warn the players of the danger. Nobody can drag a keeper out of the seat. But someone could kill the keeper and take it. If the party accepts that risk, Vaelion comes down every day to sit across from the keeper, and a year later you will ask the keeper’s player how the two of them spend their evenings.
        </p>
      </BookSection>

      <BookSection title="The party takes action">
        <p>
          First, reassure the players: their plan is going to work. The dice only decide what it costs.
        </p>
        <p>
          Each player, except the future keeper’s, describes how they help and makes a single roll. They choose the skill that best fits who their character is today, and say why they picked that one.
        </p>
        <Choix
          titre="What each character does to help"
          options={[
            {
              quoi: 'If they are destroying the Pylon, protect a place',
              test: 'Player’s choice, DC 15',
              suite: 'As it breaks, the machine hurls lightning toward Nirn, and the character turns one bolt aside. Their player names a port, a people or a hospice, and the shock passes it by.',
              rate: 'if the roll fell short by 1 to 4 points, the place is saved, but the machine takes something from the character. If it fell short by 5 or more, the place is lost, and the machine still takes its due.'
            },
            {
              quoi: 'If there is a keeper, set the machine',
              test: 'Player’s choice, DC 15',
              suite: 'The character pushes one of the column’s stone rings into position around the seat. They also have time to give the keeper a present: a book, a plant, a song.',
              rate: 'the ring slides into place, but the machine takes something from the character.'
            }
          ]}
        />
        <RuleBox title="What the machine takes" label="Rule">
          <p>
            For each failed roll, even by a single point, the player chooses a loss. The party can suffer each one twice at most.
          </p>
          <ul className="mb-4 list-disc space-y-2 pl-6">
            <li><strong>The ship is damaged.</strong> It loses 1 point of Hull. This can’t be chosen if it is already at 0.</li>
            <li><strong>An ally is hurt.</strong> They throw themselves in front of a bolt of lightning. They survive, with a permanent injury that the player describes.</li>
            <li><strong>The character forgets their anchor.</strong> Cross it off their character sheet. Their companions still remember.</li>
          </ul>
        </RuleBox>

        <BookHeading>If the party destroys the Pylon</BookHeading>
        <p>Ask the players which of them closes the vise, then read this aloud.</p>
        <ALire>
          <p>
            The jaws close. The crystal grinds, then gives way all at once and crumbles into blue dust. The note from the column climbs until your teeth ache. In the image of Nirn, the giant leans, snaps at the waist and comes down on the village in a cloud of earth.
          </p>
          <p>
            The image goes out, and the note goes with it. In the dark, you hear the stone crack beneath your feet. Blue light bursts from the split, runs up the wall and reaches the ceiling. The first block smashes down beside the seat.
          </p>
        </ALire>
        <p>
          The chamber is caving in. Ask each player who or what they are carrying out, Vaelion included, then narrate the escape without a roll, because they have already paid. If anyone wants to stay below, warn them that they would die there.
        </p>
        <p>
          At the top of the shaft, the heavy round door is closing. Jazhira is holding it back with both arms. The Pylon’s awakening gave her back a little strength, and she is putting every bit of it into that door. “Go, go, it is heavy!”
        </p>
        <p>
          If a player calls to her to come with them, she shakes her head. “Jazhira is home here.” Wait for the party to answer. Once the last character is through, the stone rolls shut behind them, and the lullaby can no longer be heard.
        </p>

        <BookHeading>If someone becomes the keeper</BookHeading>
        <p>
          The characters clear the seat, if Jazhira’s bones are still in it, and wrap them in her shawl. The keeper then accepts out loud, beneath the beams, which grow pale if they have any doubt. Give the player all the time they want. Ask them how their character sits down, then read this aloud.
        </p>
        <ALire>
          <p>
            One by one, the beams leave the walls and come to rest on the figure in the seat, whose eyes close. The column drops by one tone, then by another, and settles on a deep note, and holds it.
          </p>
          <p>
            In the image of Nirn, a brass plate comes loose from the giant’s foot, then a hundred, then all the rest, and they drift down to the fields as slowly as feathers. The roofs of the village are untouched. On the road, the little lanterns have stopped. One of them turns back.
          </p>
        </ALire>
        <p>
          The keeper’s eyes open again. From now on, the keeper only has to think of a place on Nirn to see it from above, the way a bird would. Ask their player where they go first. If it is Irius, he looks for his sister’s window at the hospice, and if it is Vedran, for his daughter’s house.
        </p>
        <p>
          It is time to say goodbye. If the players don’t know how to begin, ask them two questions. What does the keeper want to hold on to? And who needs to be told, back home?
        </p>

        <BookHeading>Dawn Without an Answer</BookHeading>
        <p>
          If the party neither destroys the machine nor finds a volunteer, tell the players plainly that dawn is coming and that this is the worst ending of all. If they stand by their choice, narrate it. The characters watch it happen in the image of Nirn, from the deck of their ship, or with their own eyes if they never left Nirn.
        </p>
        <p>
          The light touches the plain, the giant finishes its step, and the village is gone. If nothing ever stopped it, it has simply kept on walking. The next night it is walking still, under a sky with no moon. Behind it, cities change their names, then their streets, and people come home to find another family at the table. On the third day, the characters’ world has disappeared.
        </p>
        <p>
          Finish with “A rock in the rain,” at the bottom of this page. A party that stayed on the moon can also keep playing, with a handful of survivors, a greenhouse full of air and a ship to repair. Some unofficial texts by writers of the Elder Scrolls games tell of a similar catastrophe, under the name <em>Landfall</em>.
        </p>
      </BookSection>

      <BookSection title="The voyage home">
        <p>
          The ship’s Hull decides which scene you play. Choose only one of these three.
        </p>

        <BookHeading>If the ship can fly</BookHeading>
        <p>
          The Hope takes off if it has 2 or more points of Hull. On the way up, it had to wait for the two moons to line up. Going home, Nirn pulls the ship in, and they only have to let it carry them down.
        </p>
        <p>
          With a keeper on Masser, the night’s voyage is peaceful, and the Hope lands in a meadow. Point out to the players a small blue dot at the bottom of the crater, the light of the Pylon, shrinking away behind them.
        </p>
        <p>
          If the Pylon was destroyed, the ship’s stone is growing weak. It could still lift the ship on the moon, where everything is light, but it gives out near the ground, and they have to glide. The whole party makes an Athletics or Survival roll, DC 14. On a success, the Hope skims across a lake and into the reeds. On a failure, it plows up a field and will never fly again. Each character then takes 2d6 damage, which can’t kill them.
        </p>

        <BookHeading>If the ship is wrecked and there is a keeper</BookHeading>
        <p>
          With 0 or 1 point of Hull, the Hope isn’t going anywhere. The keeper, however, can open a portal to Nirn, one time only. The air splits in the middle of the chamber, and on the other side are a wet meadow and a startled cow.
        </p>
        <p>
          The characters go through one at a time while the keeper holds the way open. The keeper could still get up and follow them, and everyone at the table knows it. After the last one leaves, say nothing until the keeper’s player answers.
        </p>
        <p>
          The Hope is lost. To come back someday, they will have to build another ship.
        </p>

        <BookHeading>If the ship is wrecked and the Pylon destroyed</BookHeading>
        <p>
          With 0 or 1 point of Hull and no keeper, the party is stranded on the moon. An hour’s walk to the west, the wreck of Vaelion’s ship has wood, metal and sails to offer. Rebuilding takes several months. The weakened stone has enough strength left for takeoff, and they glide home.
        </p>
        <p>
          Everyone sleeps in the greenhouse, the last room with any air. Going outside takes a magic lantern, and people squabble over whose turn it is. Ask each player what kept their character going, and who they fell out with.
        </p>
      </BookSection>

      <BookSection title="Dalia is waiting outside the bastion">
        <p>
          The characters finish the journey on foot. One morning they reach the bastion, the fortress where the Hope was built. Read this aloud.
        </p>
        <ALire>
          <p>
            You can smell wet grass. Up there, one jump would carry you over a wall. Here your boots are heavy, and you stop every hundred paces to catch your breath. The sky is growing pale. Somewhere a rooster crows, and a dog answers.
          </p>
          <p>
            At the end of the road, the bastion is still standing. A lantern is burning over the gate, and someone is asleep against it, wrapped in a blanket. A stone rolls under your boot. The figure jumps up, reaches for a sword, then stops. Her lips are moving. She’s counting you.
          </p>
        </ALire>
        <p>
          It is <Pnj slug="sergeant-dalia-cassia">Sergeant Dalia Cassia</Pnj>, who used to keep the prisoners’ register at Fort Breakstone. She has known the characters since their very first night, and she had promised to guard this gate until they came back. If she is dead, her place has been taken by Corporal Tarn, a fisherman from Anvil and an old comrade in arms.
        </p>
        <p>
          “Who’s missing?” Let the players say the names. Then Dalia takes out her pen. She owes a report to Legate Serena, the general in charge of the whole affair, and she asks the party to dictate it to her.
        </p>
        <p>
          <strong>If the Pylon was destroyed,</strong> she stops in the middle of a line. “Since yesterday, every other spell our healers try goes wrong, and a rider says the sea is in the streets of one of the ports. Did you know, before you did it?” She writes down their answer word for word.
        </p>
        <p>
          <strong>If there is a keeper,</strong> she writes down the name and looks up for Masser. It is the new moon, and the sky is empty. “Three nights from now, then, we’ll see the light.” She picks up her pen again. “And I’m adding that someone will have to go and take over. Otherwise they’ll say they didn’t know. Who’s signing with me?”
        </p>
        <Autrement titre="If the enemy army had surrounded the bastion when they left">
          <p>
            The fields are covered in empty tents. When word came that the giant was lost, the High Elves fled in the middle of the night, and the bastion’s cook has already helped himself to their cooking pots.
          </p>
        </Autrement>
        <Autrement titre="If the party spent months on the moon">
          <p>
            Everyone thought they were dead, except Dalia, who has been at her gate every night. In her line, replace “since yesterday” with “for months now.”
          </p>
        </Autrement>
        <p>
          Now take a real break. Pour some drinks, and choose the visitors for the final part using the list in “Who’s knocking at the door.”
        </p>
      </BookSection>

      <BookSection title="One year later">
        <p>
          Set aside about an hour. Describe the new world in two minutes, then play a short scene with each character.
        </p>

        <BookHeading>The world if the Pylon was destroyed</BookHeading>
        <p>
          A long blue scar runs across Masser. The High Elves, stripped of their giant and nearly all their magic, can no longer wage war. The tides have gone mad, and fishermen sleep in their boats so as not to lose them. In the temples, healers are opening the old herbals again. If you play in this world again, every spell costs double for years.
        </p>
        <p>
          In almost every inn, somebody buys the characters a drink. In one drowned port, which you name, an innkeeper asks them first whether they knew. Show them the places they protected on that last night, too, with their dry streets and the washing hung out at the windows.
        </p>

        <BookHeading>The world if there is a keeper</BookHeading>
        <p>
          On clear nights a blue dot shines on Masser, and children have named it after the keeper. The farmers of Cyrodiil turn up gears when they plow, and use them as doorstops. The High Elves have signed a truce, with their army intact.
        </p>
        <p>
          Legate <Pnj slug="legate-serena-aquilios">Serena</Pnj> wants to send soldiers to the moon, so that she alone controls the giant. Her secretary, <Pnj slug="aide-caeso-vibius">Caeso</Pnj>, would like to see the whole business buried. Both have written to the party asking for support. Ask the players who thought to consult the keeper.
        </p>

        <BookHeading>A scene for each character</BookHeading>
        <p>
          Start with one player. It is evening, and their character looks up at Masser. Where are they? What are their days like?
        </p>
        <p>
          To help, read the player’s own words back to them. In scenario 11, a clerk’s ghost asked their character what in their life they needed to put right. Have they done it? In scenario 14, Vaelion may have offered them a different life. Do they still think about it?
        </p>
        <p>
          Then there is a knock at the door. It is someone they know from the old days. Play out the visit for five or ten minutes, then move on to the next player.
        </p>
      </BookSection>

      <BookSection title="Who’s knocking at the door">
        <p>
          Plan on one visitor per player, two at the most, and read only the entries you need. Check your notes to make sure that each of them has met the party, and is alive, free and back from the moon.
        </p>
        <RuleBox title="How to choose in two minutes" label="Advice">
          <p>
            For each character, take the first line that is true.
          </p>
          <ul className="mb-4 list-disc space-y-2 pl-6">
            <li>They gave their name to the demon officer: the demon.</li>
            <li>They promised Jazhira they would look for her family: Jazhira’s song.</li>
            <li>They promised Vedran the story of the voyage: Vedran’s daughter.</li>
            <li>Joss was pestering them for a story in scenario 3: Joss.</li>
            <li>S’rifa stole from them in scenario 3: S’rifa.</li>
            <li>They bargained with one of the powerful figures of the capital: that person.</li>
            <li>They spared an enemy, or still hold a grudge against one: that enemy.</li>
            <li>None of the above: Dalia, Livia or Ammar.</li>
          </ul>
          <p>
            Save little Nilo for the end, with the whole table.
          </p>
        </RuleBox>

        <BookHeading>The easiest visits to play</BookHeading>
        <p>
          <strong>Dalia, the sergeant from Breakstone,</strong> gives the character back the sheet of paper she has kept in her glove since they left. On it they had written the name of the person to tell if they didn’t come home. “I still know it by heart. You did go and see them, at least?” She also opens the old prison register to the page with their crime on it, and holds out her pen. “Correct it.” If she is dead, Tarn brings the paper and the register.
        </p>
        <p>
          <strong>
            <Pnj slug="srifa">S’rifa</Pnj>, the Khajiit smuggler,
          </strong>{' '}
          puts the thing she stole in scenario 3 on the table and looks the other way. “S’rifa was going to give it back. And then you went off to save the world, so S’rifa kept it safe and warm.” She would like to be forgiven, and to be asked to dinner. She only asks for the dinner.
        </p>
        <p>
          <strong>
            <Pnj slug="ammar-al-rihad">Ammar</Pnj>, the bookkeeper who started the whole affair,
          </strong>{' '}
          has come to put the two halves of his small bone stick together on the tablecloth. He wants to know whether the three pages he stole did any good. If he was a prisoner of the High Elves, he is fresh out of their dungeons, and he never gave up his contact’s name. If he is dead, that contact, Celinne or Salim, brings the other half and asks the question for him.
        </p>
        <p>
          <strong>Livia, the messenger from scenario 10,</strong> arrives with Junia, age five, who now recognizes her from a long way off. She gets out her cards, and the little girl announces her mother’s hand to the whole room. Livia is looking for someone to ride with her on her next delivery. If she died at the river, the grandmother brings Junia, who would like to learn to play cards like her mama.
        </p>
        <p>
          <strong>Joss, the innkeeper’s son from Leanwell,</strong> has grown a head taller and brings a loaf of bread that got squashed on the way. In scenario 3, he was demanding a story that a character had promised him the day before, when that character was in prison. The promise came from another history of the world, and Joss still remembers it. He sits down and folds his arms. “You promised. I’ve got time.” Let the player choose their opening line.
        </p>
        <p>
          If the village rang the bell, or if there was fighting in the square, the High Elves came back this winter to take revenge. The villagers drove them off with spears made by Hadring the blacksmith. Joss tells the story with his mouth full.
        </p>
        <p>
          <strong>Nilo, the little boy from Anvil,</strong> was seven years old and counting enemy sails in scenario 9. He can now count to a thousand and is determined to prove it. His grandmother Odalie stops him somewhere around sixty. If she died in the attack, a neighbor comes with him. If the sea drowned Anvil, they live up on the hill.
        </p>
        <p>
          The night before the battle, he fell asleep during the story of the escape from Breakstone, and he wants to hear the end. The players tell it together. Interrupt them with Nilo’s questions whenever they leave somebody out.
        </p>

        <BookHeading>The other visitors</BookHeading>
        <Autrement titre="Companions from the voyage (Irius, Helvion, Vedran’s daughter)">
          <p>
            <strong>Irius</strong> carries trays at his sister’s hospice, and he smells of herbal tea. If there is a keeper, he unfolds a paper with the date of the next crossing. He is looking for someone careful to check his calculations, and above all to talk his sister into letting him go.
          </p>
          <p>
            <strong>Helvion</strong> pushes the plates aside and unrolls the plans for a new ship. “Tell me what’s wrong with it. Everyone else thinks it’s very good. They’ve never flown in one.” He needs a real flaw, and a volunteer for the test flight.
          </p>
          <p>
            <strong>Vedran’s daughter</strong> has come for the story her father was promised, mistakes and deaths included. Without sitting down, she compares it with the version told by the elders of her House. Then she asks the character about a passage the elders cut, and whether they will come and read it in front of them.
          </p>
        </Autrement>
        <Autrement titre="The powerful figures of the capital (Serena, Daro, Calara, Silene, Vedran, Tullus)">
          <p>
            Use only those who became allies in scenario 8. Serena and Silene wanted the Pylon destroyed, Calara wanted it saved, and Vedran wanted what was left of the giant. So your visitor is almost certainly disappointed, and says so. If the party was honest with them, there are a few sharp words and they finish the bottle together. If the party lied, the visitor stays standing and wants to know why.
          </p>
          <p>
            <strong>Serena, the Legate,</strong> had demanded a report every week. Her secretary, Caeso, arrives with a list of the missing ones, a list of the lies and a stack of blank paper. If the party hid a young deserter in scenario 10, Serena comes in person. She knows the whole story, and she talks about the weather while she waits for a confession.
          </p>
          <p>
            <strong>
              <Pnj slug="councilor-vicentius-daro">Daro</Pnj>, the old councilor,
            </strong>{' '}
            returns the object he kept as the price of his help, the metal tablet or the Dwemer journal, in a pretty little box. In exchange, he asks them to keep his name out of it. Remind the players that he was the one who sent Ammar to prison.
          </p>
          <p>
            <strong>Calara, the Magister,</strong> sends Aude, Corvus and Tiberius, or those who survived. They bring her rule book, with a bookmark for every rule the party broke, and they are hoping for a place on the next ship. If the party rigged the test of the shard, she sends no one.
          </p>
          <p>
            <strong>Silene, the spy,</strong> is waiting in the kitchen, behind a door that was locked. She had forbidden anyone to write down her name. If it appears anywhere, she puts the paper on the table and asks for an explanation before she burns it. If it doesn’t, she asks for dinner. If she is dead, a stranger would like to see her grave.
          </p>
          <p>
            <strong>Vedran, the envoy of the Dark Elves,</strong> invites the character to the trial run of a machine built from his copy of the Dwemer journal. If the party took pages out, it walks backward, and a very dignified elder runs after it demanding the pages.
          </p>
          <p>
            <strong>Tullus, the clerk,</strong> was selling names to the High Elves to pay for his little boy’s treatment. This time, the character is the one knocking at the door. If the party protected the child, he comes racing down the stairs to open it, and he isn’t even out of breath. If not, Tullus opens it alone, in a silent apartment, and waits for the character to speak.
          </p>
        </Autrement>
        <Autrement titre="Old enemies (Cassian, Larethil, Vaelor, Lucan, Syllandil, Elyndor)">
          <p>
            <strong>
              <Pnj slug="mercenary-captain-cassian-vel">Cassian</Pnj>, the mercenary from scenario 7,
            </strong>{' '}
            runs an inn with Tomas and Linneve, or with whichever of them survived. There are dishcloths drying on his sword. He won’t take the character’s money. He waits until the last customers have gone, then asks if they still hold it against him.
          </p>
          <p>
            <strong>Larethil, the officer behind the Breakstone massacre,</strong> arrives on foot with her two sisters. She is on her way to testify before a court, at Vaelion’s trial if he is alive, and she may well be convicted there herself. She asks the character to come and tell the court what they saw.
          </p>
          <p>
            <strong>
              <Pnj slug="agent-vaelor">Vaelor</Pnj>, the spy who was sent after them,
            </strong>{' '}
            sends an address with no signature. He no longer has a master, and he is looking for work. By way of a reference, he offers the notebook he kept while he was tailing them. The character recognizes themself in several of the sketches in the margins.
          </p>
          <p>
            <strong>
              <Pnj slug="saboteur-lucan-meroval">Lucan</Pnj>, who sabotaged the ship,
            </strong>{' '}
            works in an office in the city under a false name. The character recognizes his voice through a partition: he is patiently helping an old lady correct her letter. When their eyes meet, he asks for one thing only, to be allowed to finish the letter.
          </p>
          <p>
            <strong>
              <Pnj slug="inquisitor-syllandil">Syllandil</Pnj>, the inquisitor,
            </strong>{' '}
            is writing a history of the war. He submits the chapter on the party for the character’s approval. It has one error per page, every one of them in his favor. He wants a signature at the bottom, and he would pay handsomely for it.
          </p>
          <p>
            <strong>
              <Pnj slug="operative-elyndor">Elyndor</Pnj>, the spy from the Breakstone property room,
            </strong>{' '}
            has become an actor. Tonight he is playing a prince in tights. He spots the character in the third row and forgets his lines. The whole house is waiting, and his eyes beg his old enemy to whisper him the next one.
          </p>
        </Autrement>
        <Autrement titre="The demon comes to collect">
          <p>
            This is the Kynreeve, the Daedra officer who came aboard during the crossing. A character gave him their name, and among demons, a name given is a favor owed. He knocks three times, ducks to get through the door and asks for what he is due. The player makes up the favor, and decides whether to pay.
          </p>
          <p>
            If he carved his mark on the ship instead, and it is still there, it lights up again one night in the empty hangar.
          </p>
        </Autrement>

        <BookHeading>Jazhira’s song</BookHeading>
        <p>
          A character promised Jazhira they would find out what became of her family, who left to fetch grain from Nirn centuries ago. Two little girls, Nisha and Zaira, were on board, and the ship never returned to the moon.
        </p>
        <p>
          So the character is traveling through Elsweyr, the land of the Khajiit, where people pray to the two moons and put sugar in every dish. The only lead they have is Jazhira’s lullaby, and they sing it in village after village. Now and then someone gives them a coin to stop. One day a very old woman, shelling beans in front of her house, cuts them off.
        </p>
        <p>
          “You are forgetting the end. There is an auntie who stayed behind in the moon, and two little girls come down from the sky with their pockets full of grain. My grandmother had it from her grandmother, and it goes all the way back to a Nisha. And you, where did you learn it?”
        </p>
        <p>
          So the two little girls made it down alive. Let the player answer the old woman. If there is a keeper on Masser, Jazhira will learn how her song ends, because the keeper hears it and repeats it to her. If the Pylon was destroyed, the character can still sing it to the moon.
        </p>
      </BookSection>

      <BookSection title="Characters who died or stayed on the moon">
        <p>Their players deserve a scene too.</p>
        <p>
          <strong>A character died.</strong> Their player chooses someone who loved them, and plays that person. One of the companions has come to break the news. Begin outside the door, before the knock.
        </p>
        <p>
          <strong>A character forgot their anchor.</strong> Give another player the role of the forgotten person, or of a neighbor if the anchor was a place. This person meets the character in the street, takes them by the hands and asks where they have been all this time. Let the awkwardness last, then ask if one of the companions steps in to tell the character who this is.
        </p>
        <p>
          <strong>Vedran was lost above the crater.</strong> In scenario 13, he had just enough time to throw his ring to the party. A character brings it to his daughter in Morrowind, the land of the Dark Elves. She sees the ring before she sees the visitor. “Was he afraid?” The player chooses what to tell her.
        </p>

        <BookHeading>The visit to the keeper</BookHeading>
        <p>
          Save this for the end of the visits. For a year now, the keeper has been carving one mark a day after the last of Jazhira’s. They know which baker in Anvil gets up late, and they watched their companions go home. Ask the keeper’s player what they want to say to them, and what has become of their presents. If the keeper is an ally, play them yourself.
        </p>
        <p>
          Then footsteps echo in the shaft. The Hope, or a smaller ship, has made the crossing again, and the crystal is full once more. Ask the table who is coming down, then whether they are here to visit or to take over. Let them play the scene among themselves.
        </p>
        <RuleBox title="A sequel to this campaign" label="For another campaign">
          <p>
            All of Tamriel now knows it is possible to leave Nirn. The Empire and the High Elves are digging out the plans of their old ships, and there are Khajiit who dream of going to pray on their moons. In Black Marsh, the Argonians, the lizard-folk, are growing a tree in the shape of a hull.
          </p>
          <p>
            A new campaign could open in this era, the Age of the Void, on the day someone has to replace the keeper or mend the moon.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="The last scene of the campaign">
        <p>
          To finish, go back to where it all began. Many years have passed, and Fort Breakstone is a prison once more. A young woman is spending her first night there, and an old guard tells her about the characters.
        </p>
        <p>
          Have their names ready to fill in the brackets. If the party saved Quintus, the young soldier pinned under a beam in the first scenario, he is the old guard, and he has limped ever since that night. In that case, use his name in the text. Read slowly: first the opening, then the answer that matches the party’s choice, then the ending.
        </p>
        <ALire>
          <p>
            It’s night, and it’s raining on Fort Breakstone. The walls are new, but down in the dungeon the old stones are still black. A young woman is sitting on her straw mattress with her knees drawn up under her chin. On the stairs she hears a heavy step, then a step that drags.
          </p>
          <p>
            An old guard is coming down with a torch and some bread. He stops at her cell door. “This was [name]’s cell. And across the way, that was [name]. They left one night, and they went all the way to the moon. Eat.”
          </p>
        </ALire>

        <BookHeading>The answer if the Pylon was destroyed</BookHeading>
        <ALire>
          <p>“They’re the ones who cracked it?”</p>
          <p>
            “That was them. There was a colossus crushing everything, and they stopped it the only way they could. My brother lived in a port. He never forgave them.” The old man passes the bread through the bars. “Me, I lived on the road the colossus was taking.”
          </p>
        </ALire>

        <BookHeading>The answer if there is a keeper on the moon</BookHeading>
        <ALire>
          <p>“So it’s true, about the blue dot? There’s somebody up there?”</p>
          <p>
            “There’s always somebody. The first was [name of the moon’s keeper]. They say you can see us from up there.”
          </p>
          <p>
            The cell has no window. The young woman looks up at the ceiling anyway, and gives a little wave.
          </p>
        </ALire>

        <BookHeading>The ending</BookHeading>
        <p>Go straight on to this final text, whatever the party chose.</p>
        <ALire>
          <p>
            The old man goes back up. Most nights, he takes the torch with him. Tonight he hangs it at the end of the corridor and leaves it burning. His heavy step and his dragging step fade away up the stairs, and then there’s only the rain.
          </p>
          <p>
            The young woman breaks her bread. Across from her, in the cell she thought was empty, something moves. Two hands close around the bars.
          </p>
          <p>She goes to her own door and holds out half the bread. “What’s your name?”</p>
        </ALire>
        <p>Let the silence last a moment. Your campaign is over.</p>

        <BookHeading>A rock in the rain</BookHeading>
        <p>
          Read this ending in place of every scene after the return if the characters’ world has disappeared: dawn came with no decision, Vaelion took the seat, or the party chose another history.
        </p>
        <p>
          In this new world, Fort Breakstone was never built, and the characters are strangers to one another. Only one of them has a faint memory of the old world. Choose which one in secret.
        </p>
        <ALire>
          <p>
            It’s raining on a deserted mountain pass. Someone has taken shelter under a rock, and can’t sleep. They remember a corridor, a torch, two hands on the bars of the cell across from theirs. They talked about it once, in the village down below, and were asked if they had a fever.
          </p>
          <p>
            Footsteps are coming up the path. Someone slips in the mud and swears out loud. The one under the rock knows that voice, and stands up.
          </p>
        </ALire>
        <p>
          If the players ask who was under the rock, tell them. And if one of them says it was their character coming up the path, they’re right. Stop there.
        </p>
      </BookSection>

      <BookSection title="All the endings at a glance">
        <p>
          This table sums up the consequences of the choice and points you to the right part of this page. Read it over during the break.
        </p>
        <p>
          If you want to play these characters again someday, give each of them +1 in a skill they used tonight, and another +1 for the end of the act.
        </p>
        <Bilan
          titre="What the players chose and what it changes"
          lignes={[
            { fait: 'The Pylon is destroyed.', change: 'The giant will never return. The moons are off course, ports are drowned, and magic costs double for years.', quand: 'One year later' },
            { fait: 'A keeper is in the seat.', change: 'The giant stays in pieces. The keeper will have to be replaced before they die, and protected from rivals.', quand: 'One year later' },
            { fait: 'The party promised to relieve the keeper.', change: 'They need a ship that can fly. The keeper is waiting for them, and watching the shipyard from up there.', quand: 'The visit to the keeper' },
            { fait: 'The party warned some ports before destroying the Pylon.', change: 'Those ports were empty when the sea came in, and the others are drowned. The keeper who held the seat for three days lost their anchor, or their entire memory if they were an ally.', quand: 'One year later' },
            { fait: 'Vaelion took the seat, the party chose another history, or dawn came with no decision.', change: 'The characters’ world has disappeared, and the following year isn’t played.', quand: 'A rock in the rain' }
          ]}
        />
      </BookSection>
    </ScenarioPage>
  )
}
