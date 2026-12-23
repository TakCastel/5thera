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

export const metadata: Metadata = { title: 'The Light of the Pylon' }

export default function Page() {
  return (
    <ScenarioPage id="act-iv/the-aetherius-pylon">
      <BookSection title="In short">
        <p>
          The great battle of the campaign is fought tonight, at the bottom of a shaft, on the moon. Far below, a metal giant called the Numidium is crossing the Empire, crushing the cities in its path, and no army can beat it. Only one very old machine can, the Aetherius Pylon, which has been asleep for centuries under the ash of Masser, the great red moon.
        </p>
        <p>
          Your players built a flying ship to come and wake it. They have just opened the shaft that leads down to it, and they have its key, a small blue crystal they found in scenario 6, which the whole campaign calls “the shard.”
        </p>
        <p>
          Their enemy is close behind. The archmage <Pnj slug="archmage-vaelion-sul">Vaelion Sul</Pnj>, a High Elf, rebuilt the giant, and he needs the Pylon to give the world a different history. Since he doesn’t have the key, he will first try to talk your players into leaving it to him. If they refuse, he will fight.
        </p>
        <p>
          The party can win without killing him. They have to carry out six steps on the machine, and each one fills a box on a sheet of paper. At the sixth, the giant stops. So every round, the table will decide who works and who protects them.
        </p>
        <p>
          Time is short, because only the light of the red moon can still bring the giant to a halt, and tomorrow is the new moon. After that, nothing will keep it from walking.
        </p>
      </BookSection>

      <BookSection title="What to prepare before the session">
        <p>
          The party reaches the Pylon before Vaelion and can work for a few rounds with no enemy around. As in combat, each player has one action per round. Work out this lead from your notes on scenarios 11 to 13. Also copy the bonuses your players have earned onto slips of paper, using the list further down, and hand them out at the start of the session.
        </p>
        <RuleBox title="How many rounds before Vaelion arrives" label="Rule">
          <p>
            The party has <strong>1 round</strong> of lead, adjusted as follows.
          </p>
          <ul className="mb-4 list-disc space-y-2 pl-6">
            <li><strong>+1</strong> if they went down as soon as the shaft was open, without sleeping, lingering in the observatory or going back to the ship;</li>
            <li><strong>+1</strong> if they lined up the rings on the shaft door. They were able to close it again, and Vaelion has to force it;</li>
            <li><strong>+1</strong> if they blocked the shaft with the cables brought from scenario 11, which requires having captured the saboteur Lucan;</li>
            <li><strong>-1</strong> if the demon’s mark has been glowing on one of the ship’s doors since scenario 12. Its light guided Vaelion.</li>
          </ul>
          <p>
            At 0, Vaelion walks in right after you describe the chamber.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Down the shaft">
        <ALire>
          <p>
            You are standing at the edge of the shaft, below the old observatory. Cold air rises out of it and blows in your faces. It is a round hole, as wide as a farmyard, and you can’t see the bottom. There are no stairs. Three stone landings jut out of the wall, one below the other, and between them, four stone blades longer than a wagon stick out of the sides. At the very bottom, a pale light comes and goes.
          </p>
        </ALire>
        <Plan id="act-iv/the-aetherius-pylon" cle="puits" />
        <p>
          The air in the shaft is good to breathe, so the players can put their magic lantern away. The shaft is forty meters deep, but things fall very slowly on the moon, and all the characters have to do is jump from one landing to the next.
        </p>
        <p>
          The blades are a trap for thieves, controlled by a stone wheel on the first landing. If the party fought the two dead soldiers in the corridor, in scenario 13, the alarm has sounded and the blades are spinning. Otherwise they are still, and everyone gets down without a roll. A player may want to set them going against Vaelion, and the third option is there for that.
        </p>
        <Choix
          options={[
            {
              quoi: 'Jump between the blades',
              test: 'Athletics DC 14',
              suite: 'The character waits for the blade to go by and jumps right behind it. Everyone makes their own roll. The blades keep spinning, and Vaelion will lose a guard to them.',
              rate: 'the blade catches the character in midair. They take 1d10 damage and roll the rest of the way down.'
            },
            {
              quoi: 'Stop the blades with the wheel',
              test: 'Lockpicking DC 15',
              suite: 'The blades slow down, then lock in place. The way is clear in both directions.',
              rate: 'the wheel spins back and hits the character in the ribs. They take 1d6 damage, and the blades are still turning.'
            },
            {
              quoi: 'Set the blades spinning behind you',
              test: 'Athletics DC 14 for the last one down',
              suite: 'One character holds the wheel back while the others go down, then lets go and jumps after them. Vaelion will lose a guard to the blades. Remind the players that there is no other way out.',
              rate: 'the last one down is hit by a blade and takes 1d10 damage, but they make it to the bottom and the trap works.'
            }
          ]}
        />
        <p>
          The third landing leads to an archway with these words carved into it: “Here, what you say is heard.” Explain this to the players, because they will use it against Vaelion. In the Pylon chamber, every lie makes the light grow pale, in plain sight of everyone.
        </p>
      </BookSection>

      <BookSection title="The Pylon chamber">
        <ALire>
          <p>
            Your footsteps echo in an immense chamber. In the middle, a column of crystal and metal rises until the dark swallows it. Three stone rings float around it at shoulder height. Golden beams shoot out from it, and on the walls, carved moons light up one after another.
          </p>
          <p>
            At the foot of the column, the tiny skeleton of a Khajiit woman sits in a stone seat, a blue shawl around her shoulders. Little lines are scratched all around her, in groups of seven.
          </p>
          <p>
            The column begins to hum. A white glow passes over your faces, and in the noise, you hear a song.
          </p>
        </ALire>
        <p>
          Ask each player in turn what song their character hears. The machine plays each of them a tune from home, and the table will work that out by comparing answers. Then show the map, because this is where the battle will take place.
        </p>
        <Plan id="act-iv/the-aetherius-pylon" cle="salle" />
        <p>
          The column is the Pylon. The chamber is thirty meters wide, and the archway, to the south, is the only way out. Describe these four things to the players.
        </p>
        <ul className="mb-4 list-disc space-y-2 pl-6">
          <li>
            <strong>The three rings</strong> can be pushed with a shoulder. Each one has to stop facing its own moon, carved on the wall.
          </li>
          <li>
            <strong>The notch,</strong> on the east side of the column, is the size of a thumb and holds the shard. Whoever tunes it is working out in the open.
          </li>
          <li>
            <strong>The six beams</strong> burn. You can duck under them without a roll, but anyone pushed into one takes 1d10 damage, whatever armor they wear.
          </li>
          <li>
            <strong>The seat</strong> is no use tonight, but the whole end of the campaign will turn on it.
          </li>
        </ul>
        <p>
          The dead woman is Jazhira, a pilot. She was a Khajiit, one of the cat-folk. She spent her life in this seat to keep the machine awake, scratching one line a day. If the players talked to her ghost in the observatory, they will recognize the shawl, and one of them may have brought the blanket she told them to take. If that character wants to lay it over her knees, let them, and don’t count it as an action.
        </p>
      </BookSection>

      <BookSection title="How to wake the Pylon">
        <p>
          The Khajiit say that the moons hold the world in place, and they are right. Without them, the world would have several histories at once. They tie it to a single one, the way a rope ties a boat to a dock. The giant moves by rocking the boat. The Pylon controls the moons: once it is awake, it pulls the rope tight, and the giant is stuck.
        </p>
        <p>
          Draw six boxes on a sheet of paper in the middle of the table, then explain the rule.
        </p>
        <RuleBox title="The six boxes to fill" label="Rule">
          <p>
            <strong>Three steps, twice each.</strong> The party has to push the rings, tune the shard, then think of the real world. This last step is called “the mind.”
          </p>
          <p>
            <strong>The order.</strong> Rings and shard can be done in any order. The mind has to wait until all four of their boxes are full.
          </p>
          <p>
            <strong>The price.</strong> A step costs an action. You work or you attack, so you have to choose.
          </p>
          <p>
            <strong>Only one box per round.</strong> Several characters can try, but only one success counts. Boxes filled by allies come on top of that, and you fill them in immediately.
          </p>
          <p>
            <strong>On a miss by 1 to 4 points,</strong> the step still succeeds, but the character loses 1d6 Health or an item.
          </p>
          <p>
            <strong>On a miss by 5 points or more,</strong> the box stays empty, and you apply the “On a failure” line for that step. A box that is already full is never lost.
          </p>
          <p>
            <strong>At the fourth box, the Pylon sings,</strong> and it can be heard all the way to the surface. If Vaelion isn’t there yet, he blasts through every obstacle and comes in at once, even if there were rounds of lead left.
          </p>
        </RuleBox>
        <Choix
          titre="The three steps"
          options={[
            {
              quoi: 'Push a ring',
              test: 'Athletics or Lockpicking DC 15',
              suite: 'The ring grinds around and locks in place facing its moon.',
              rate: 'the ring swings back and throws the character into a beam, for 1d10 damage. A companion standing next to them can catch them, if they still have their move this round.'
            },
            {
              quoi: 'Tune the shard',
              test: 'Alteration or Lore (sky or Dwemer) DC 15',
              suite: 'The character turns the crystal gently, like the peg of a lute, and the column changes its note.',
              rate: 'the crystal pops out of the notch and floats across the chamber. The first to act, friend or foe, grabs it with their move. Tearing it away from a guard takes a Melee Combat, Athletics or Pickpocket roll against his Guard.'
            },
            {
              quoi: 'Think of the real world (the mind)',
              test: 'Composure DC 15',
              suite: 'The character lays a hand on the column, and their player describes a detail of Nirn, their world, something seen during the campaign. The Pylon ties the rope to that history.',
              rate: 'the character sees two versions of their memory and can’t tell which is the real one. They have -2 on all their rolls until a companion shouts the name of their anchor to them, which costs no action.'
            }
          ]}
        />
        <p>
          A character’s anchor is the place or person they looked for as the ship took off, in scenario 12. If you are missing one, ask the player what makes their character want to go home.
        </p>

        <BookHeading>Help from allies and bonuses already earned</BookHeading>
        <p>
          The allies chosen in scenario 13 are in the chamber. Each one helps the party once, before or during the battle, as soon as a player asks, and it costs no action. The rest of the time they stay under cover, and the enemy ignores them.
        </p>
        <RuleBox title="What each ally can do" label="Rule">
          <p>
            <strong><Pnj slug="magister-calara-vorian">Calara Vorian</Pnj>,</strong> a mage and an expert on the blue crystals, fills one shard box.
          </p>
          <p>
            <strong><Pnj slug="master-artificer-helvion-sarn">Helvion Sarn</Pnj>,</strong> the craftsman who built the ship, fills one ring box.
          </p>
          <p>
            <strong><Pnj slug="redoran-envoy-vedran-relas">Vedran Relas</Pnj>,</strong> the Dark Elf envoy and a good fighter, keeps one guard busy until the end of the fight.
          </p>
          <p>
            <strong><Pnj slug="mananaut-savant-irius-quill">Irius Quill</Pnj>,</strong> the old scholar, speaks through the shard from the ship. His advice gives +2 to one Composure roll.
          </p>
          <p>
            <strong><Pnj slug="whisper-agent-silene-noct">Silene Noct</Pnj>,</strong> the spy, is watching the walls. Her turn will come with the portal.
          </p>
        </RuleBox>
        <RuleBox title="The slips to hand out" label="Your notes">
          <ul className="mb-4 list-disc space-y-2 pl-6">
            <li><strong>+2 to tune the shard,</strong> for the character chosen at the observatory’s instrument, in scenario 13.</li>
            <li><strong>+2 to one Composure roll,</strong> for the character who told the truth to the ghost in the library, in scenario 11, if they haven’t spent it.</li>
            <li><strong>One Composure reroll,</strong> if Jazhira showed the party her trick against fear.</li>
            <li><strong>Another Composure reroll,</strong> if the party saved Livia, the Imperial courier, in scenario 10.</li>
          </ul>
          <p>
            Each slip is used once, then the player gives it back to you. A single roll can take at most one +2 and one reroll, not counting Help from a companion.
          </p>
        </RuleBox>

        <BookHeading>The first rounds, with no enemy</BookHeading>
        <p>
          Play out the party’s lead round by round. The characters push, tune, help each other for +2 or pick their positions for the battle. At the end of the round, fill in the box they earned, then let them hear the enemy. First, stones roll at the top of the shaft. The next round, Elven voices call to each other on the landings.
        </p>
        <Autrement titre="If the shard was left on the ship">
          <p>
            Corvus, one of the ship’s young mages, comes running with it, hugging the casket to his chest. If he died in scenario 13, his friend Aude takes his place. The wait has cost one round of lead.
          </p>
        </Autrement>
      </BookSection>

      <BookSection title="Vaelion Sul arrives and wants to talk">
        <p>
          Vaelion taught magic in Alinor, the capital of the High Elves. During the war against the Empire, some sixty years ago, the army asked for his best students. He drew up the list himself, sixty names, and four students came home. Ever since, he has been looking for a world where that war never happened, and he has found the one where Tiber Septim, the founder of the present Empire, never took power.
        </p>
        <p>
          Your players read his name the night they escaped and heard his voice above the harbor at Anvil. Tonight they see his face. When their lead runs out, read this text.
        </p>
        <ALire>
          <p>
            Footsteps come down the shaft. A very tall High Elf stoops to pass under the archway. He is old and thin, his white hair is tied at the nape of his neck, and the hem of his ivory robe is gray with ash. His guards come in behind him and take up positions in front of the exit.
          </p>
          <p>
            He hasn’t looked at you yet. He raises his head toward the column, searching for where it ends, and puts a hand on the wall to steady himself. Then he sees your blue crystal, and he signals to his guards not to move.
          </p>
        </ALire>
        <p>
          “Eleven years I have been studying this place. I imagined it smaller.” The players recognize the voice from Anvil. “I had people looking everywhere for that crystal, and here you are, bringing it to me. Let us talk a little, shall we? Before anyone does something foolish.”
        </p>
        <p>
          He is sincere, and exhausted from carrying his ship by magic alone. He also has good reason to chat: the rings and the shard have to be set before the mind, so the party is doing his work for him. The last step, though, he is keeping for himself, since the hand laid on the column chooses the history of the world. If a character tries it, he attacks.
        </p>

        <BookHeading>The guards who came with him</BookHeading>
        <p>
          His three guards are former students who came back from the war. The fourth survivor stayed aboard, where he is keeping their ship in the air. If the blades were spinning, they killed one of the guards, and Vaelion has blood on his sleeve. “Her name was Nirya,” he says. “She had come home from the war.”
        </p>
        <p>
          If <Pnj slug="justiciar-larethil">Justiciar Larethil</Pnj> walked free at the end of scenario 11, she takes the place of one guard, who is waiting at the ship. She led the attack on the prison in scenario 1. She adjusts her gloves as she looks at the characters, and the players recognize her by that gesture.
        </p>

        <BookHeading>How Vaelion answers the players</BookHeading>
        <p>
          Play this conversation without dice. Vaelion listens to each argument the way he used to listen to his students. He answers frankly, and he tells them what he is after from the start.
        </p>
        <p>
          “I want a world where Tiber Septim dies unknown. No Empire, therefore no war. My students are at home tonight, and perhaps your own dead are too.”
        </p>
        <ul className="mb-4 list-disc space-y-2 pl-6">
          <li>
            <strong>What about the cities you crushed?</strong> “Yes. Villages too, a great many. When I am done, they will be standing, and no one in them will ever have heard of me.”
          </li>
          <li>
            <strong>Why not an Empire at peace?</strong> “Tiber Septim took Alinor in less than an hour, with this same giant. I no longer trust his heirs.”
          </li>
          <li>
            <strong>What gives you the right?</strong> “You have lost someone too. If you could see them again tonight, whose permission would you ask?”
          </li>
          <li>
            <strong>And the people who will never be born?</strong> Without the Empire, millions of parents would never have met, and he knows it. “They will not suffer. They will never have existed.”
          </li>
          <li>
            <strong>And your sixty students, will they be born?</strong> He opens his mouth and finds nothing to say. For eleven years of study, he has avoided this question. “I don’t know,” he answers at last. The light doesn’t grow pale, and his guards turn to look at him.
          </li>
        </ul>
        <p>
          At the table, take a quarter of an hour if you like. In the chamber, only one round goes by, including Vaelion’s offer and Larethil’s doubts. One character talks, and all the others have their action.
        </p>
        <Choix
          titre="While Vaelion is talking"
          options={[
            {
              quoi: 'Keep working on the machine',
              suite: 'The rings and the shard are played as before. Vaelion sees it perfectly well and lets it happen. If the Pylon starts to sing, he smiles and finishes his sentence.'
            },
            {
              quoi: 'Keep him talking',
              test: 'Speech DC 16',
              suite: 'The party gains one more round. The character has +2 if they brought up the people who will never be born, or if they make a serious threat to break the shard. If they are bluffing, the light grows pale and they don’t get the bonus.',
              rate: 'Vaelion runs out of patience, and the fight starts at the end of the round.'
            },
            {
              quoi: 'Lay a hand on the column',
              suite: 'Vaelion stops in the middle of a word and attacks. The fight starts.'
            },
            {
              quoi: 'Attack first',
              suite: 'Vaelion was expecting it, so nobody is surprised. The fight starts, and the party loses this round of undisturbed work.'
            }
          ]}
        />

        <BookHeading>Vaelion offers a character another life</BookHeading>
        <p>
          Vaelion knows that ideas won’t be enough, and he looks around for the person with the most to get back. Use the character who had a vision in the greenhouse, in scenario 13, and describe the house in their player’s own words. If nobody had one, choose a character whose past the table knows well, and imagine their life without the prison.
        </p>
        <p>
          The white glow settles on the character’s face. An image appears above the rings, and the whole chamber sees their house, the table laid and their family around it. They are sitting there too, a little older.
        </p>
        <p>
          “In my world, no one ever came to arrest you,” Vaelion tells them. “You are having dinner, it is dark out, and my name means nothing to you. Give me the key, step aside, and you go home tonight.”
        </p>
        <p>
          Tell the players that the light stays bright: he isn’t lying. If the character asks whether they will be born without the Empire, Vaelion shows them their place at the table. Then wait for that player’s answer, and nobody else’s. Write it down word for word, because you will read it back to them at the end of the campaign.
        </p>
        <Autrement titre="If this character is tempted to accept">
          <p>
            Put the dice away and let the table argue it out. One refusal is enough for the fight to happen, because Vaelion needs the chamber empty. The tempted player then picks a side, or stays out of it.
          </p>
        </Autrement>
        <Autrement titre="If the whole party accepts">
          <p>
            Tell the players that this answer ends the campaign, and ask one last time whether everyone agrees. If they do, Vaelion lays his hand on the column. The characters wake up at home, in a world without an Empire where they never met. Only one of them remembers the others. The table chooses which one, that player describes their first morning, and you stop there, without playing scenario 15.
          </p>
        </Autrement>

        <BookHeading>Larethil begins to have doubts</BookHeading>
        <p>
          Larethil has to be present for this scene. She owes Vaelion her career, and she followed him here without admitting that she is afraid. The Empire had already existed for a long time when she was born, and she doesn’t know whether a world without it would have a place for her.
        </p>
        <p>
          She won’t be the one to bring it up. If a player raises the subject, her fingers stop on her glove and she looks at her master. “Will I be there?”
        </p>
        <p>
          “Of course,” says Vaelion, and the light grows pale all through the chamber.
        </p>
        <p>
          “And my sisters?” She has two in Alinor, who live on her pay. He says nothing more, and it is up to the players to talk to her.
        </p>
        <Choix
          options={[
            {
              quoi: 'Persuade Larethil to leave',
              test: 'Speech DC 15',
              prix: 'one action',
              suite: 'She sheathes her sword and climbs back up to the observatory without a glance at Vaelion. This roll can still be attempted during the fight.',
              rate: 'she owes this man everything, and she stays. She will be the first to strike.'
            }
          ]}
        />

        <BookHeading>Vaelion stops talking and attacks</BookHeading>
        <p>
          The conversation ends when Vaelion understands that they are not going to let him have the column. “A pity. I would have liked to have you in my class. Step away from that machine.” He gives everyone time to back off. Then he raises his hand, and his guards advance.
        </p>
      </BookSection>

      <BookSection title="The battle around the Pylon">
        <p>
          Start by reminding the players of their goal: to fill the last boxes while protecting whoever is working. Let them divide up the jobs, then put everyone in position.
        </p>
        <Plan id="act-iv/the-aetherius-pylon" cle="bataille" />
        <RuleBox title="How a round works" label="Rule">
          <p>
            Put a die next to the sheet with the six boxes to count the rounds. The enemy starts from the archway.
          </p>
          <p>
            Each player makes a Perception roll, DC 12, as in any combat. Players who succeed are fast and act before the enemy. The others are slow and act after them, until the end of the fight.
          </p>
          <p>
            <strong>1. You announce</strong> the round and what the enemy is visibly about to do.
          </p>
          <p>
            <strong>2. The fast players act.</strong> Each has one move and one action. A successful step on the machine puts a token next to its box.
          </p>
          <p>
            <strong>3. The enemy acts,</strong> Vaelion first, then his guards. In the second round, a portal opens right afterward. In the fourth, the enemy ship fires.
          </p>
          <p>
            <strong>4. The slow players act.</strong> They can earn a token too.
          </p>
          <p>
            <strong>5. A token still in place</strong> becomes a full box. The sixth ends the fight.
          </p>
        </RuleBox>
        <RuleBox title="Two things to check before the first round" label="Your notes">
          <p>
            <strong>Did Vaelion know where to land?</strong> He did if the party opened the buried door with the shard in scenario 13, because the light could be seen from far away. He also did if the Thalmor, his faction, stole or copied the tablet from the Hollow Brass, where the route is engraved. In that case, he and his guards act before all the players in the first round.
          </p>
          <p>
            <strong>Are the first four boxes already full?</strong> The fight will be short. Open the portal in the very first round and have the ship fire in the second.
          </p>
        </RuleBox>
        <RuleBox title="Protecting whoever is working" label="Rule">
          <p>
            <strong>A hit can make you let go of the machine.</strong> A character who is hurt while working makes an Athletics roll, DC 13. If they miss by even one point, they let go, and you take the token away. At 0 Health, they let go without a roll.
          </p>
          <p>
            <strong>A companion can cover them.</strong> If they are standing right next to the worker, they make the Defense roll in their place, once per round and without spending an action. On a failure, they take the hit themselves.
          </p>
        </RuleBox>
        <p>
          Slow players work in safety, since the enemy has already struck. A clever table will notice, and good for them. Give the slow ones reasons to act elsewhere: the portal opens just before their turn, and a friend on the ground is waiting for someone to pick them up.
        </p>

        <BookHeading>An example of a round in play</BookHeading>
        <p>
          The table already has three full boxes, and the fourth needs a success on the shard. Nadia plays Iszara, a warrior with a shield, and Chloe plays Oriane, a mage with no armor. Both are fast. Bastien, who plays the archer Dro’zhan, is slow. Vedran, their ally, is holding off one of the three guards.
        </p>
        <p>
          “Round 1,” says the GM. “Vaelion is staring at the notch, and two guards are charging you.” Oriane tunes the shard. Chloe rolls a 5, adds 8 and gets 13 against a DC of 15. She is 2 points short, so the step succeeds, at the cost of 3 Health. The GM puts down a token.
        </p>
        <p>
          Iszara moves right up next to Oriane and attacks a guard. With 19 against his Guard of 12, she takes 6 Health off him.
        </p>
        <p>
          The enemy acts. Vaelion’s first lightning bolt goes for Oriane, because of the crystal. “I’m getting in front of her!” shouts Nadia. Her Defense of 18 beats the Attack of 16, and the shield turns the bolt aside. The second one hits Dro’zhan, who loses 5 points.
        </p>
        <p>
          Then a guard wounds Oriane for 4 points. Iszara has already covered her once and can’t do anything more for her. So Chloe rolls Athletics against 13, gets 14, and Oriane keeps her fingers on the crystal.
        </p>
        <p>
          Bastien goes last. He gets 20 against 12, and his arrow takes 7 points off the wounded guard, who falls. The token is still there, the fourth box is full, and the column begins to sing. “Only two more,” says the GM. “Who’s putting a hand on it?”
        </p>

        <BookHeading>How to play Vaelion</BookHeading>
        <p>
          While everyone was talking, the party was working for him. Now he wants them away from the column, and his guards will finish setting the machine if they have to. He can’t simply lay his own hand on it, because changing the history of the world takes a long time, and quiet. He has to empty the chamber first.
        </p>
        <p>
          So he stays near the archway and casts two lightning bolts per round, at any distance, at two different people. The first is for whoever is working, or for the last person who touched the machine. He always avoids hitting the column.
        </p>

        <BookHeading>How to play his guards</BookHeading>
        <p>
          Vaelion has promised his guards that their comrades will come back. They fight well, and they are afraid. Every round, one of them charges the machine while the others attack its defenders. Larethil picks the most dangerous opponent.
        </p>
        <p>
          Each guard has a scrap of cloth sewn inside their sleeve, with part of a drawing of the steps, so that they can finish the work if their master dies. Larethil doesn’t have one. When the first guard falls, their sleeve tears, and you show the players this cloth covered in signs.
        </p>
        <Choix
          titre="What else the players can do during the fight"
          options={[
            {
              quoi: 'Read a guard’s cloth',
              prix: 'one action',
              suite: 'One ring or shard box is filled immediately, on top of the one for the round. If those four boxes are full, the cloth gives +2 to the next roll for the mind. Each scrap works once.'
            },
            {
              quoi: 'Push an enemy into a beam',
              test: 'Melee Combat or Athletics against their Guard',
              suite: 'They take 1d10 damage whatever armor they wear, go flying and lose their next turn. Vaelion can only lose a turn this way once.',
              rate: 'the character gets stuck between the enemy and the beam, and becomes their next target.'
            },
            {
              quoi: 'Break a lens',
              test: 'Archery, Destruction or Melee Combat DC 15',
              suite: 'Each of the six beams comes out of a glass lens on the column. The broken lens sends its beam askew, into an enemy of the player’s choice, for 1d10 damage, then goes dark.'
            }
          ]}
        />

        <BookHeading>A portal opens in the second round</BookHeading>
        <p>
          Aboard the enemy ship, mages are trying to send their master one more soldier. Right after the enemy’s attacks, the air shivers against the north wall, frost spreads over the stone, and a portal starts to open.
        </p>
        <p>
          Silene spied on Vaelion for three months, and she knows that frost. “He’s bringing people in! Stay on the machine, I’ll deal with it!” She grabs the edge of the portal with her bare hands, and the frost climbs to her elbows.
        </p>
        <p>
          Make the danger clear: without help before the enemy’s next attacks, she will close it, and it will kill her. Slow players can join her right now, fast ones at the start of the next round.
        </p>
        <Choix
          options={[
            {
              quoi: 'Close the portal',
              test: 'Athletics, Alteration or Conjuration DC 15',
              prix: 'one action',
              suite: 'The portal slams shut. Silene stumbles back, swearing, her hands white with frost, and returns to cover.',
              rate: 'the cold drives the character back. The others still have a chance before the next attacks.'
            },
            {
              quoi: 'Stay on the machine',
              suite: 'Silene closes the portal all by herself, and the cold kills her.'
            }
          ]}
        />
        <Autrement titre="If Silene isn’t here">
          <p>
            The same roll closes the portal. If nobody manages it, a guard with no cloth in his sleeve comes out the next round.
          </p>
        </Autrement>

        <BookHeading>The enemy ship fires in the fourth round</BookHeading>
        <p>
          The Sunbird, Vaelion’s ship, is hovering above the observatory. Its mages can hear the battle and want to blast a hole down to the chamber to rescue their master. The Hope of Cyrodiil, the party’s ship, can get in their way. At the start of the round, Irius calls through the shard. If he is dead, give his line to the young mage Aude.
        </p>
        <p>
          “They’re about to fire on your ceiling! I can put the Hope in front of it, but she’s going to take a beating. Yes or no? Quick!”
        </p>
        <p>
          Remind the players of their ship’s Hull, meaning how sound it is, tracked since scenario 11. It needs at least 2 points to get home.
        </p>
        <Choix
          options={[
            {
              quoi: 'Tell the crew yes',
              prix: '2 points of Hull',
              suite: 'A tremendous crash booms from far above. A little dust falls, and nobody is hurt.'
            },
            {
              quoi: 'Say no',
              suite: 'After the enemy’s attacks, the shot rocks the chamber. “Not the column!” Vaelion screams at the ceiling. The rock holds, but chunks of it break off. Each character who fails an Athletics roll, DC 15, takes 1d10 damage.'
            }
          ]}
        />
        <p>
          With 0 or 1 point of Hull, the Hope can’t take off, and the shot gets through. If the Thalmor made off with at least one pane of ward glass in scenario 11, the glass that protects flying ships, the Sunbird fires a second time two rounds later, and Irius asks his question again.
        </p>
        <Autrement titre="A second giant for Morrowind fans">
          <p>
            In the game Morrowind, the hero, known as the Nerevarine, faces another brass giant, Akulakhan. If your players love that hero, the Nerevarine can turn up just as the ship is about to fire, at the controls of this giant, and ram the Sunbird. The chamber shakes, and the shot never comes.
          </p>
          <p>
            This is a campaign invention. In the game, Akulakhan is destroyed, and the Nerevarine only pilots it in an unofficial text, <em>Landfall: Day One</em>.
          </p>
        </Autrement>

        <BookHeading>Vaelion tries to tear out the crystal</BookHeading>
        <p>
          At the fifth box, or as soon as he is down to 24 Health, Vaelion understands that the players are going to choose instead of him. He has one way left to stop them: take out the key. He leaves the archway and walks toward the notch without protecting himself, calling the roll of his class, one first name after another. His Guard drops to 13 and his Attack rises to 18.
        </p>
        <p>
          His guards used to answer that roll call. They lower their weapons to listen, and so does Larethil. Every round, Vaelion casts a single bolt at whoever is working, then reaches for the crystal. Ask the players who is standing in front of the notch. It has to be someone other than the person working, and you ask for only one roll per round.
        </p>
        <Choix
          options={[
            {
              quoi: 'Guard the notch',
              test: 'Melee Combat, Defense or Athletics against 18',
              suite: 'The character pushes Vaelion back, without spending their action. If they miss by 1 to 4 points, they hold their ground and lose 1d6 Health.',
              rate: 'if they miss by 5 points or more, Vaelion tears out the crystal. He also gets it, with no roll, if nobody is guarding the notch.'
            },
            {
              quoi: 'Take the crystal back from Vaelion',
              test: 'Melee Combat, Athletics or Pickpocket against 13',
              prix: 'one action',
              suite: 'The character wrenches it from him and puts it straight back in the notch.',
              rate: 'Vaelion clutches the crystal to his chest. As with an attack, missing by a single point is enough to fail.'
            }
          ]}
        />
        <p>
          The machine keeps running for one more round without its crystal, so a box can still be earned in that time. If Vaelion still has it on his next turn, the machine stops, and the boxes are frozen until someone takes it back from him. The guards start to believe in him again. They rejoin the fight, and from now on they act before all the players.
        </p>
      </BookSection>

      <Adversaires
        liste={[
          { nom: 'Vaelion Sul', sante: 36, garde: 15, attaque: 16, degats: '1d10', note: 'Two lightning bolts per round, at any distance, at two different targets. At 24 Health or at the fifth box, he has 13 Guard, 18 Attack and only one bolt per round.' },
          { nom: 'Archmage’s guard', nombre: 'three, or two if Larethil is here', sante: 12, garde: 12, attaque: 13, degats: '1d8', note: 'One fewer if the blades in the shaft were spinning. Each has a scrap of cloth in their sleeve.' },
          { nom: 'Justiciar Larethil', sante: 22, garde: 14, attaque: 14, degats: '1d8', note: 'Two attacks per round. Present if she walked free at the end of scenario 11.' }
        ]}
      />

      <BookSection title="The Pylon wakes">
        <p>
          For each of the two boxes of the mind, have the player describe the memory before they roll. Ask a companion for one too, because the column hears the whole chamber. If they are short of ideas, suggest Mara-Lys’s inn and Hadring’s forge in the village of Leanwell, a market morning at the harbor in Anvil, or the character’s anchor.
        </p>
        <p>
          The sixth box stops everything, even a blow already on its way, and the characters on the ground are saved. Read this text.
        </p>
        <ALire>
          <p>
            The column is singing a single note now, so clear that you can feel it in your teeth. Above the rings appears Nirn, your world, as wide as the chamber. It is night over Cyrodiil, and you recognize the river.
          </p>
          <p>
            A metal giant stands in the middle of the plain, one foot raised above a village. In the streets, little lanterns are running in every direction. One slows down, then stops and lifts toward the sky. Before long, none of them are moving.
          </p>
        </ALire>

        <BookHeading>Vaelion reaches for the column</BookHeading>
        <p>
          Let the players cheer, then lower your voice. The guards have dropped their weapons, but Vaelion is still walking. He is still calling the roll, he is three steps from the column, and he is raising his hand to start it all over again. Tell the players, ask them what they do, and say no more.
        </p>
        <p>
          The first to answer acts and succeeds, without a roll. Ask them to describe it all the way through: where they grab Vaelion, what they say to him, how the old man ends up on his knees. Your only part is Vaelion’s reaction.
        </p>
        <Choix
          options={[
            {
              quoi: 'Hold him back',
              suite: 'Vaelion barely struggles. He weighs less than a child, and he goes on calling the roll in the character’s arms, more and more quietly.'
            },
            {
              quoi: 'Hit him',
              suite: 'He doesn’t even raise an arm to defend himself. He falls to his knees, his fingers still feeling for the column.'
            },
            {
              quoi: 'Talk to him',
              suite: 'His hand stops an inch from the crystal, and he waits for the rest. Let the player find the words. Whatever they are, when it is over Vaelion sits down on the floor.'
            },
            {
              quoi: 'Let him do it',
              suite: 'He lays his hand on the column, and nothing changes. The Pylon has already chosen the players’ world. Vaelion keeps his hand there for a long moment, then his legs give way.'
            }
          ]}
        />
        <p>
          His roll call has stopped at one name, Ilmiril, and he keeps repeating it without going on to the next. Wait for a player to ask him who that is. “A student. She did not want to go. She came to see me in my office, the day before.” He looks at that player’s character. “I told her the list had already been sent. It was still on my desk.” The light doesn’t grow pale.
        </p>
        <p>
          What happens to him is now up to the whole table. Have every player speak before you apply the decision, and write it down for scenario 15.
        </p>
        <Choix
          titre="Vaelion’s fate"
          options={[
            {
              quoi: 'Finish him',
              suite: 'One of his guards asks to hold his hand. The players allow it or not, then whoever strikes the blow describes it.'
            },
            {
              quoi: 'Treat his wounds',
              suite: 'He looks at the bandage, then at the person tightening it. “Why?” He is waiting for a real answer.'
            },
            {
              quoi: 'Leave him there',
              suite: 'He drags himself to the wall and leans back against it. His former students sit down near him, without speaking to him.'
            }
          ]}
        />

        <Autrement titre="If Vaelion falls before the sixth box">
          <p>
            Whoever struck the blow describes his fall. Vaelion is still breathing, at the foot of the column. The guards, Larethil and the ship all stop fighting. Each player then describes how their character fills one of the empty boxes, with a memory of Nirn for the last ones, and no rolls. Read the text about the giant, then go on to Ilmiril’s name.
          </p>
        </Autrement>
        <Autrement titre="If all the characters are down">
          <p>
            Vaelion walks between the bodies, finishes setting the machine and touches the column. He is trying to think of his students, but he can hear the wounded breathing behind him, and the Pylon no longer understands what he wishes for. The white glow leaves him and looks for another face.
          </p>
          <p>
            It stops on a character of your choice. Ask their player for the character’s last memory before their eyes closed. The Pylon ties the world to that memory, and the shock drops Vaelion to 0 Health. Read the text about the giant. The guards, unarmed now, wake the survivors, who have 1 Health each.
          </p>
          <p>
            The chosen character gains a Wound, which can’t kill them, and will hear the Pylon’s thoughts until the end of the campaign. The party was unconscious for hours, so the clock in scenario 15 will have 4 segments instead of 6.
          </p>
        </Autrement>
        <Autrement titre="If the party flees up the shaft">
          <p>
            If they have the shard, they can catch their breath for ten minutes in the observatory, one time only, because Vaelion would rather wait for them by the machine. When they return, pick up at the same round with the same boxes full, and the enemy goes first.
          </p>
          <p>
            If they don’t have the shard, they are leaving Vaelion free to choose his history. Warn the players that this would be the end of the campaign. If they leave all the same, play the ending for a party that agrees with Vaelion.
          </p>
        </Autrement>
        <Autrement titre="If someone wants to destroy the shard">
          <p>
            Warn the player: the Pylon would sleep forever, and the giant would keep walking until nothing was left. If they insist, the crystal shatters. Vaelion sits down, his guards do too, and nobody has a reason to fight anymore. Scenario 15 then starts directly at “Dawn Without an Answer.”
          </p>
        </Autrement>
      </BookSection>

      <BookSection title="The giant is stopped for one night only">
        <p>
          Keep a quarter of an hour for this last scene. Let your players savor their victory, then tell them, or remind them, that the shard only has the strength for one night.
        </p>
        <ALire>
          <p>
            The dust settles, and the column is still holding its note. A distant impact shakes the rock, then another, fainter. One last pebble rolls down the shaft.
          </p>
          <p>
            Above you, Nirn turns slowly. A bright line has appeared in the east, at the edge of the sea. On the crystal of the column, letters light up one by one: “Held until dawn.”
          </p>
        </ALire>
        <p>
          The impact is the Sunbird. The fourth student had been carrying it for hours, and with the last of his strength he brought it down hard in the ash. He is alive, but the ship will never fly again.
        </p>
        <p>
          Irius has listened to it all through the shard. “It stopped. You really stopped it.” They hear him blow his nose. “And the column? Does it say anything? Read it to me, I can’t see a thing from here.”
        </p>
        <p>
          Have a player read the inscription aloud, and wait for them to ask what it means. “That’s what I was afraid of. Your crystal is good for one night. In the morning it’ll be empty, and the giant will finish its step.”
        </p>
        <p>
          And the night after that? “New moon. Three nights without Masser. So that’s three days and three nights of walking, and there won’t be much left to save. Right. Patch yourselves up, sit down. I’m taking the second lantern and I’m on my way. On one foot, but I’m on my way. We’ve got until dawn to come up with something better.”
        </p>
        <p>
          Show them the village one last time, under the giant’s foot. The people are bringing out their carts and starting to load them. Stop on that image. Scenario 15 begins in the same chamber, a few minutes later.
        </p>
        <Autrement titre="If Irius is dead">
          <p>
            Give his explanations to Calara or Helvion. If neither is here, Vaelion provides them himself, and the light doesn’t grow pale. If he is dead too, it is up to you.
          </p>
        </Autrement>
        <Autrement titre="If Larethil stayed with Vaelion to the end">
          <p>
            She used the moment when everyone was watching the image to climb back up the shaft. She joins the wreck of the Sunbird and its mages, who don’t want to fight anymore.
          </p>
        </Autrement>
      </BookSection>

      <BookSection title="What to write down for later">
        <p>
          Each character gains +1 in a skill they used tonight. Then check off what happened in your game, because scenario 15 depends on it.
        </p>
        <Bilan
          lignes={[
            { fait: 'The Pylon is awake, and at least one character was still standing.', change: 'The giant is frozen until dawn. The clock for the last night has 6 segments.', quand: 'Scenario 15' },
            { fait: 'All the characters went down.', change: 'The Pylon chose the memory of one of them, but much of the night is gone. The clock has only 4 segments.', quand: 'Scenario 15' },
            { fait: 'Vaelion is alive.', change: 'He is done fighting. He will offer to take the Pylon’s seat himself, and it is a trap, because whoever sits there also commands the giant.', quand: 'Scenario 15' },
            { fait: 'Vaelion is dead.', change: 'The party will find a notebook in his sleeve, with the price the machine demands.', quand: 'Scenario 15' },
            { fait: 'Larethil left the chamber before the end of the fight.', change: 'She is waiting in the observatory, her sword laid down in front of her, and will ask for a place on board.', quand: 'Scenario 15' },
            { fait: 'Larethil stayed with Vaelion and survived.', change: 'She is hiding in the wreck of the enemy ship and won’t fight again.', quand: 'Scenario 15' },
            { fait: 'Silene died closing the portal.', change: 'She wanted to destroy the machine. You will speak for her in the final discussion.', quand: 'Scenario 15' },
            { fait: 'The shard is destroyed or lost.', change: 'The Pylon stays asleep, and the giant is still walking.', quand: 'Scenario 15' },
            { fait: 'The Hope of Cyrodiil got in the way of the shot.', change: 'It lost 2 points of Hull for each shot. If it has fewer than 2 left, repairing it will take time.', quand: 'Scenario 15' },
            { fait: 'The Sunbird crashed.', change: 'Its wreck is an hour’s walk away, and its parts can be used to repair the Hope.', quand: 'Scenario 15' },
            { fait: 'The blades are still spinning in the shaft.', change: 'Reaching the wheel will take an Athletics roll, DC 14. On a failure, a blade deals 1d10 damage.', quand: 'Scenario 15' },
            { fait: 'A character turned down the other life Vaelion offered.', change: 'Keep their answer word for word. It will help the player describe their character’s future.', quand: 'Epilogues of scenario 15' }
          ]}
        />
      </BookSection>
    </ScenarioPage>
  )
}
