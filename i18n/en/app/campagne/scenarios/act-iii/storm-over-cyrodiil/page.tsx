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

export const metadata: Metadata = { title: 'Storm over Cyrodiil' }

export default function Page() {
  return (
    <ScenarioPage id="act-iii/storm-over-cyrodiil">
      <BookSection title="In short">
        <p>
          Tonight your players will defend a port and its people against an entire fleet. They have come to Anvil, on the Empire’s west coast, for a huge aetherium stone. This blue crystal will lift the ship being built for them in secret, the one that is to carry them to Masser, the great red moon.
        </p>
        <p>
          The stone is locked in a warehouse, and the harbor captain can’t open it without a written order. For three days the characters wait, eating and laughing with the people of the docks. On the fourth morning the High Elves land, and those new friends are standing in their way.
        </p>
        <p>
          At the height of the battle, a hall catches fire with forty people inside, just as thieves are carrying off the stone at the other end of the docks. The players will have to choose which way to run, and they may not be able to save everything. The stone will come back to them whatever happens, whole or cracked, but their friends on the docks can die for good.
        </p>
      </BookSection>

      <BookSection title="What the players don’t know">
        <p>
          <Pnj slug="archmage-vaelion-sul">Vaelion Sul</Pnj>, a very old High Elf archmage, is the main villain of the campaign. He already owns a flying ship, and this stone was meant to carry it to Masser. Last month the Anvil customs office seized the crystal over forged papers, with no idea what it was for. If he doesn’t get it back, Vaelion will have to lift his ship by his own magic alone, and he will reach the moon exhausted when he faces the characters.
        </p>
        <p>
          He runs these projects for the Thalmor, the faction that rules the High Elves, and a corrupt clerk has sold him the number of the warehouse. A handful of thieves would be enough to take the stone back. The fleet is there for another reason. Near Alinor, their capital, the High Elves are finishing the Numidium, a metal giant that can crush a city, and the Empire must not notice anything until it walks. Three days ago, other ships attacked High Rock, a province to the northwest, and half of the Legion, the Imperial army, rushed there. Today it is Anvil’s turn.
        </p>
      </BookSection>

      <BookSection title="Three days outside a locked warehouse">
        <BookHeading>Who is in Anvil tonight</BookHeading>
        <p>
          Go back over your notes from scenarios 1 and 7, then check off the lines that are true at your table. They also decide who leads the thieves.
        </p>
        <ul className="mb-4 list-disc space-y-2 pl-6">
          <li>
            <strong>Dalia survived scenario 1.</strong> The sergeant commands the twenty militia who guard the harbor gate, “the squad.”
          </li>
          <li>
            <strong>Dalia is dead.</strong> Give all her scenes to Corporal Tarn, a fisherman who joined the militia last month. He has never seen a battle, and he admits it.
          </li>
          <li>
            <strong>Cassian parted on good terms with the characters.</strong> The former mercenary captain is hiding at the inn with Tomas and Linneve, or with whichever of them survived. Syllandil, a Thalmor inquisitor, will lead the thieves.
          </li>
          <li>
            <strong>The characters took Cassian’s weapons and mules, or killed one of his companions who was surrendering.</strong> The Thalmor forced him back into their service by threatening him with the noose. He will lead the thieves, so keep him out of sight until then.
          </li>
          <li>
            <strong>In every other case.</strong> Cassian isn’t in Anvil, and Syllandil will lead the thieves.
          </li>
        </ul>

        <BookHeading>The mermaid at the edge of town</BookHeading>
        <p>
          After eight days on the road, the characters enter Anvil and pass an immense stone mermaid. She bears no inscription, and she is older than the city built around her. The locals have been arguing about her for centuries.
        </p>
        <p>
          Let that argument break out over the first meal, between two dockhands. One recognizes the Selkie of West Skerry, a seal-woman who guides sailors through the coastal fog. The other swears it’s Azura, the goddess of dusk, carved by a people of the sea. They ask the characters to settle it. Write down which version wins, because it will come up again on the morning of the battle.
        </p>

        <BookHeading>Olvar hates that crate</BookHeading>
        <p>
          <Pnj slug="captain-olvar-reet">Captain Olvar Reet</Pnj> commands the harbor, a fisherman’s coat thrown over his rusty breastplate. He is fifty, sleeps three hours a night and knows the first name of every child on the docks. He has been asking for reinforcements to protect them since spring. The capital told him to guard Warehouse 7 first.
        </p>
        <p>
          “Three hundred families, and they’ve got me guarding a box! Do you know what’s in it? No, don’t tell me. I might just throw it in the harbor.”
        </p>
        <p>
          Ask your players which pass they hand him. Their ally from scenario 8 gave it to them when they set out. Olvar reads it and gives it back.
        </p>
        <p>
          “This lets you walk around my port. The crate only leaves on an order from Legate Serena, brought by her secretary. His name’s Caeso, he should be here already, and if you run into him, tell him to hurry.”
        </p>
        <p>
          Serena, the Legion’s general in the region, is inspecting the western forts, and Caeso is out looking for her. No roll will change Olvar’s mind, not even with a safe-conduct signed by her. “If I disobey, they replace me. With somebody who’ll do as he’s told and let the neighborhood burn.”
        </p>
        <Autrement titre="If the characters turned down every ally">
          <p>
            They are traveling under a false name, without a pass, and Olvar chases them away from the warehouse. Nobody has asked for an order on their behalf. They will have to pick the lock, either tonight or during the battle.
          </p>
        </Autrement>

        <BookHeading>Dalia is recruiting at the inn</BookHeading>
        <p>
          On the first evening, <Pnj slug="sergeant-dalia-cassia">Sergeant Dalia Cassia</Pnj> puts her drink down in the middle of the characters’ table and pulls up a chair. The last time they saw her, she was blocking a doorway in Fort Breakstone, with the prison in flames, to protect two wounded soldiers.
        </p>
        <p>
          “Shove over a bit. I’ve been yelling at bakers all day.”
        </p>
        <p>
          Give your players news of the two wounded. If the characters carried them, both lived, and one has just had a daughter. Without that help, one died on the road. Dalia dug the grave by herself, and she says so without reproach, looking into her drink.
        </p>
        <p>
          Mostly, she has come to ask a favor. Her twenty recruits have never fought, and she would like an hour’s training from people who got out of Breakstone alive. If a character agrees, play out the lesson. Josse, sixteen, grips his pike with both hands and wants to know if you get scared, the first time. Berthe, the dockside baker, corrects everyone’s stance, including the teacher’s. The characters will be fighting beside them.
        </p>

        <BookHeading>Cassian needs two beds</BookHeading>
        <p>
          If <Pnj slug="mercenary-captain-cassian-vel">Cassian Vel</Pnj> is here as a friend, he is waiting on the second evening at the back of the room, in a seat facing the door. In scenario 7, the Thalmor had paid him to steal what the characters had discovered and kill the witnesses. He spared everyone. Now there is a price on his head, and on Tomas’s and Linneve’s too.
        </p>
        <p>
          “Linneve knows how to hide. Tomas has already told the innkeeper our life story. I hear you have a fortress. You wouldn’t have two beds?”
        </p>
        <p>
          He means the bastion, the characters’ refuge, where their ship is being built. If they offer him a third bed, he smiles and declines. “No, thank you. People follow me.”
        </p>
        <Choix
          options={[
            {
              quoi: 'Take in his companions',
              suite: 'Cassian shakes everyone’s hand, and shakes the most suspicious character’s twice. Tomorrow he will defend the gate with the squad, and you can write down +1 to its Morale now. If the characters owed him a debt, it is now settled.'
            },
            {
              quoi: 'Refuse',
              suite: '“I understand. I had to ask.” He takes ship that night with his people, and the campaign will not see him again.'
            }
          ]}
        />

        <BookHeading>Nilo wants to hear about the escape</BookHeading>
        <p>
          Play the third evening in detail, because the fleet arrives at dawn. The inn is full, and each player chooses how their character spends the night.
        </p>
        <p>
          A little boy climbs onto the bench next to the tallest member of the party, whom he has been following everywhere for three days. Nilo is seven. He has just learned to count, and he practices on everything: steps, seagulls, the cook’s teeth. His grandmother Odalie mends the harbor’s nets and is raising him alone.
        </p>
        <p>
          “I heard you broke out of a prison. How many guards were there?”
        </p>
        <p>
          “Let them eat,” says Odalie.
        </p>
        <p>
          “You can eat and count.”
        </p>
        <p>
          Let the player tell the story, and interrupt with Nilo’s questions. How many doors? And the bad guy, how big was he? If anyone asks who told him about the prison, the boy answers, “Nobody. I was under the table.” Then he falls asleep in the middle of an answer, against the character’s arm. He will want the rest tomorrow.
        </p>
        <p>
          Odalie takes the chance to finish her drink. She was Nilo’s age during the Great War, some sixty years ago, when the High Elves took Anvil. Her mother hid her under the ropes in the net hall, and no soldier ever came in. If someone asks, she tells it in a single sentence, then looks out the window. “Bring your washing in. It’s going to blow before tomorrow evening.”
        </p>

        <BookHeading>Olvar spreads his map on a barrel</BookHeading>
        <p>
          Once the room has emptied, Olvar joins the characters with a rolled-up map under his arm. Fishermen have spotted sails, a long way out.
        </p>
        <p>
          “You’ve fought them before. I’ve been staring at this drawing for an hour and I can’t see it anymore. What did I miss?”
        </p>
        <Plan id="act-iii/storm-over-cyrodiil" cle="port" />
        <p>
          Give your players the map and let Olvar talk them through it. The docks run for two hundred paces, from Warehouse 7 in the north to the net hall, a big wooden shed, in the south. Beside the hall, a narrow gate opens onto the beach. Across the water, a breakwater shelters the calm harbor basin, and boats leave through the harbor mouth, right by the warehouse.
        </p>
        <p>
          The harbor district grew up outside the walls because sailors like to sleep near their boats. Three hundred families live there. For the whole city, Olvar has fifty legionaries and a hundred militia, bakers and sailors armed with pikes, including the twenty at the gate.
        </p>
        <p>
          He has missed two dangers. A salt cart with a broken axle is blocking one side of the gate. And the breakwater is guarded by two old men playing dice, when archers posted there could cover the whole of the docks. A good idea for either one gives the squad +1 Morale, once only.
        </p>
        <p>
          Your players may want to evacuate the district tonight. Olvar goes knocking on doors with them. Most people have seen sails on the horizon a hundred times, and they go back to bed. But one old neighbor opens her door fully dressed, bag in hand, and about ten families follow her behind the walls. Odalie promises to leave in the morning, because she doesn’t want to wake Nilo.
        </p>

        <BookHeading>Stealing the stone at night</BookHeading>
        <p>
          Two legionaries circle the warehouse. On each round, the door is unguarded for a count of fifty. Inside are hundreds of crates that all look alike, but the nails in one of them are trembling by themselves in the dark. Aetherium makes metal vibrate. The stone is the size of a head, its crate the size of a small keg, and it takes two people to carry.
        </p>
        <Choix
          options={[
            {
              quoi: 'Pick the lock tonight',
              test: 'Lockpicking DC 14',
              suite: 'The stone is theirs, and the players choose where to hide it. Olvar won’t find out until the battle. Tomorrow the thieves will discover an empty warehouse, and you will play “Syllandil proposes a trade.”',
              rate: 'a guard shouts. The characters get away without being recognized, but the crate hasn’t moved and Olvar doubles the patrols.'
            },
            {
              quoi: 'Wait until morning',
              suite: 'Caeso will arrive at dawn with the signed order, at the same time as the fleet.'
            }
          ]}
        />
        <Autrement titre="If the characters flee Anvil with the stone">
          <p>
            The battle happens without them. The gate falls, Olvar dies, and the hall burns with twenty people in it, Odalie among them.
          </p>
          <p>
            That evening, the leader of the thieves and his four soldiers catch up with the characters on the road east. If the characters win, Serena’s regiment comes marching the other way and takes them back to Anvil for the chapel scene. If they lose, play “If the whole party is captured.”
          </p>
        </Autrement>
      </BookSection>

      <BookSection title="Nilo counts too many ships">
        <p>
          On the fourth morning, the characters are having breakfast on the docks with Odalie and Nilo. Read this in a quiet voice.
        </p>
        <ALire>
          <p>
            The sun is coming up. You are sitting on the harbor steps with bread that is still warm. A pink mist lies on the sea. Beside you, Odalie is mending a net, and Nilo is counting the boats out loud. He is up to twelve.
          </p>
          <p>
            At twenty, the fishermen stop talking. At twenty-five, the mist opens, and huge sails fill the horizon, far too tall for fishing boats. In the city, a bell starts to ring. Odalie has already filled the water jug and put the bread away in her basket. She takes the boy by the hand. “But I’m not finished,” says Nilo.
          </p>
        </ALire>
        <p>
          An old fisherman turns toward the city and mumbles a prayer to the mermaid, using the name the characters settled on at the first meal. Ask your players how they react, then read on.
        </p>

        <BookHeading>A voice from the water jug</BookHeading>
        <ALire>
          <p>
            The water trembles in Odalie’s jug. Nobody has touched it. A man’s voice comes out of it, friendly, a little tired, and the same voice rises from the buckets, the cooking pots, the whole harbor.
          </p>
          <p>
            “People of Anvil, my name is Vaelion Sul. My soldiers will hold your port before noon. Go home and close your shutters. Everyone who lays down their weapons will still be alive tonight. You have my word. The sky does not wait for empires.”
          </p>
          <p>
            The water goes still. Along the docks, nobody is running anymore.
          </p>
        </ALire>
        <p>
          Let your players recognize their enemy. He signed the order hidden in the prison in scenario 1, and his last sentence closed the Thalmor letter in scenario 7. He is speaking through a spell cast from one of the ships, with no way to tell which, and the effort has drained him for the day.
        </p>
        <p>
          Around the characters, the militia waver. One man has already leaned his pike against a wall, though he can’t quite bring himself to let go of it. Someone has to speak to them now.
        </p>
        <Choix
          options={[
            {
              quoi: 'Answer Vaelion in front of the whole harbor',
              test: 'Speech DC 13',
              suite: 'Ask the player for their exact words. The pikes come back up, the squad gains 1 Morale, and the taverns of Anvil will be repeating that line for years.',
              rate: 'ten of the militia go home, including three from the squad, which loses 1 Morale.'
            },
            {
              quoi: 'Let Dalia do the talking',
              suite: '“I was in a fort when those people came in, and they didn’t mean to leave anyone alive! So pick up those pikes!” Everyone goes back to their place, and Morale doesn’t change. If it’s Tarn, he calls his neighbors by their first names until they come back.'
            }
          ]}
        />

        <BookHeading>Caeso has ridden all night</BookHeading>
        <p>
          A horse white with lather pulls up in front of Olvar. <Pnj slug="aide-caeso-vibius">Caeso Vibius</Pnj>, Serena’s secretary, climbs down covered in mud, holding a folded paper to his chest. He brings the order to open the warehouse, signed last night in Kvatch, and bad news.
        </p>
        <p>
          “High Rock has been under attack for three days, and half the Legion has gone there. The Legate has only one regiment, in Kvatch. Light the beacon and she’ll come, but not before tonight. I’m sorry, Captain. I came as fast as the horse could.”
        </p>
        <p>
          Olvar has the beacon lit. Now remind your players of what Odalie said. When the wind rises, a fleet this close to the rocks will have to head back out to sea, and Anvil only needs to hold until then.
        </p>
        <Autrement titre="If the characters have no allies">
          <p>
            Caeso has come only for Olvar. He recognizes the characters, lowers his eyes and doesn’t turn them in. The warehouse stays locked.
          </p>
        </Autrement>
      </BookSection>

      <BookSection title="Two hours to save three hundred families">
        <p>
          The first landing boats touch the sand. To reach the houses, the enemy has to get through the harbor gate, which is so narrow that twenty militia can hold it. Olvar asks for two hours, long enough to move the families behind the city walls. Halfway through explaining this, he looks toward the breakwater and breaks off.
        </p>
        <p>
          “They’ve put ballistas on my breakwater. Three of them.”
        </p>
        <p>
          These giant crossbows shoot bolts as thick as tree trunks, and they are aimed at the gate. Enemy soldiers landed them while the whole city was watching the beach. The guards on the breakwater, even if they were reinforced overnight, are swimming back. Each ballista destroyed will put some heart back into the squad.
        </p>
        <p>
          “You’re not my soldiers,” says Olvar. “I’m asking, that’s all. I need people at the gate, and I could use some out there. Where are you going?”
        </p>
        <Choix
          titre="Where the characters fight"
          options={[
            {
              quoi: 'Defend the gate',
              suite: 'Explain Morale, then play the three waves.'
            },
            {
              quoi: 'Destroy the ballistas',
              suite: 'Go to “Crawling up to the ballistas.”'
            },
            {
              quoi: 'Split up',
              suite: 'Alternate between a wave and a ballista, so that nobody goes long without playing. Warn the table: a lone defender leaves one problem unanswered in every wave, and the squad will only hold if their friends succeed on the breakwater.'
            },
            {
              quoi: 'Get the stone to safety first',
              prix: 'the first wave',
              suite: 'Olvar tosses his key to Caeso. “Take your damn box, then get back here!” Without a written order, they have to pick the lock, Lockpicking DC 14. Whoever carries the crate misses the first wave, and the fire at the hall will lead to “Syllandil proposes a trade.”'
            }
          ]}
        />

        <RuleBox title="The squad’s Morale" label="Scenario rule">
          <p>
            Morale measures the courage of the twenty militia. Start at 5, apply any points gained or lost since the night before, and show the total with a die in the middle of the table.
          </p>
          <p>
            Each wave brings two problems at once. One character takes on the first, another the second, and everyone else can Help them, for +2 to the roll. The player describes what they do and you choose the skill, for example Archery for a shot or Speech for a shouted order. The DC is always 14.
          </p>
          <ul className="mb-4 list-disc space-y-2 pl-6">
            <li>
              <strong>Success.</strong> The problem is dealt with, at no cost.
            </li>
            <li>
              <strong>Failed by less than 5.</strong> The problem is dealt with, but the player chooses between 1d6 damage to their character and the loss of 1 Morale.
            </li>
            <li>
              <strong>Failed by 5 or more.</strong> The problem isn’t solved, and Morale drops by 1.
            </li>
            <li>
              <strong>Problem ignored.</strong> Morale drops by 2. Say so before the players divide up the work.
            </li>
            <li>
              <strong>Morale at 0.</strong> The squad runs and the gate falls. Olvar dies covering the retreat, and Dalia leads the survivors to the Chapel of Dibella, behind the walls. Go straight to “The net hall burns and the stone is getting away.”
            </li>
          </ul>
        </RuleBox>

        <p>
          Since nobody managed to move the salt cart, the militia have turned it into a barricade, with sacks piled chest high. Josse is in the front rank. Berthe is handing out bread, because nobody fights well on an empty stomach. If your players haven’t met these two yet, take a moment to introduce them.
        </p>
        <Plan id="act-iii/storm-over-cyrodiil" cle="porte" />

        <BookHeading>A battering ram comes up the beach</BookHeading>
        <p>
          Ten soldiers advance in step under a roof of golden shields, a tree trunk in their arms. With every stride, a little salt trickles from the sacks. Then a pike clatters onto the cobbles behind the characters. Josse is running for the city, and several heads turn to watch him go.
        </p>
        <Choix
          titre="The two problems of the first wave"
          options={[
            {
              quoi: 'Stop the ram',
              test: 'DC 14',
              suite: 'An arrow between two shields, oil under their boots, a beam braced against the gate: any good idea will do. The soldiers drop the trunk and fall back.',
              rate: 'the impact shoves the cart back a full step, along with everyone leaning on it. The squad loses 1 Morale.'
            },
            {
              quoi: 'Catch Josse',
              test: 'DC 14',
              suite: 'The character talks him round or drags him back by the collar. “I wasn’t going far,” says Josse, and the others hand him his pike without making fun of him.',
              rate: 'Josse disappears around the corner, and two men throw down their helmets and follow him. The squad loses 1 Morale.'
            }
          ]}
        />

        <BookHeading>A mage hides behind a boat</BookHeading>
        <p>
          Half an hour goes by. Down on the beach, a mage crouches behind an overturned boat, and lightning leaps from shield to shield. One bolt sets the cart alight. Smoke from the tarred wood swallows the barricade, and a cooper has just hit his brother-in-law, thinking he was an elf.
        </p>
        <Choix
          titre="The two problems of the second wave"
          options={[
            {
              quoi: 'Silence the mage',
              test: 'DC 14',
              suite: 'The characters can shoot at the mage’s hand when it shows above the hull, absorb the lightning with magic, or have the militia throw down their iron-rimmed shields. The mage retreats, dragging one leg.',
              rate: 'a bolt of lightning runs down the whole line. The squad loses 1 Morale.'
            },
            {
              quoi: 'Restore order in the smoke',
              test: 'DC 14',
              suite: 'A bucket of water on the fire, one voice louder than the rest, and everyone finds their place again behind the sacks.',
              rate: 'a man goes down, struck by his own side. The squad loses 1 Morale.'
            }
          ]}
        />
        <p>
          Next, show your players the street behind the gate. A ballista bolt fired from one of the ships brings a house front down across the south street. The last families were on their way to the walls, and now they are being pushed back toward the docks with their mattresses on their heads. The main street is already packed, and the crowd there has stopped moving.
        </p>

        <BookHeading>Soldiers come over the rooftops</BookHeading>
        <p>
          An hour in, roof tiles start falling into the street. The enemy has set ladders against the neighboring houses, and soldiers are running across the roofs to jump down behind the squad.
        </p>
        <p>
          At the same moment, a woman calls from the beach. “Hey, boys? Can you hear me?” Berthe has fallen on the wrong side of the barricade with an arrow in her thigh. Her comrades are already climbing over the sacks to reach her, in full view of the enemy archers.
        </p>
        <Choix
          titre="The two problems of the third wave"
          options={[
            {
              quoi: 'Clear the rooftops',
              test: 'DC 14',
              suite: 'The characters can meet the climbers up there or push the ladders over. Not one soldier reaches the street alive.',
              rate: 'two of them jump into the middle of the line and wound several militia before they are killed. The squad loses 1 Morale.'
            },
            {
              quoi: 'Deal with Berthe',
              test: 'DC 14',
              suite: 'One character runs out and brings her in on their back. Another may prefer to hold her comrades back. In that case she goes on calling for a few minutes, each of them by name, and then they don’t hear her anymore.',
              rate: 'soldiers get to her before any help does. The squad loses 1 Morale.'
            }
          ]}
        />
        <p>
          During this wave, Odalie crosses the street, holding Nilo tight. She has given up on the crush, and she is leading her neighbors to the net hall, where she hid as a child. “We’ll be all right in there,” she tells Nilo’s favorite character. Forty people go inside.
        </p>
        <Autrement titre="If a player wants to take them to the walls">
          <p>
            It works without a roll, with Nilo riding on the character’s shoulders, but the character misses this wave. Odalie and Nilo are out of danger for today. The neighbors stay in the hall.
          </p>
        </Autrement>
        <p>
          When the enemy falls back, go to “The net hall burns and the stone is getting away.”
        </p>

        <BookHeading>Crawling up to the ballistas</BookHeading>
        <p>
          The breakwater is a strip of wet stone a few paces wide, with three ballistas in a row, one every thirty paces. Each has a crew of two soldiers. When the cable snaps forward, you feel it in your teeth. Between shots it is quiet for as long as it takes to reload, and anyone can hear a pebble roll.
        </p>
        <p>
          The characters can cross the harbor lying flat in a boat, under a tarp covered in fish scales. They can also go along the breakwater on foot, on the seaward side, over seaweed left bare by the tide. That second route starts on the beach, and they have to take it before the first wave.
        </p>
        <Plan id="act-iii/storm-over-cyrodiil" cle="digue" />
        <Choix
          options={[
            {
              quoi: 'Approach quietly',
              test: 'Stealth DC 13, group roll',
              suite: 'The characters get so close that they can hear two soldiers betting on their next shot. The first roll against a ballista gets +2.',
              rate: 'one of the crew leans out over the water. One character gets a DC 14 roll, with a skill of their choice, to keep the soldier quiet. If it fails, the alarm goes up.'
            },
            {
              quoi: 'Sabotage a ballista',
              test: 'Lockpicking or Athletics DC 14',
              suite: 'Pulling a pin or cutting a cable is enough, and the squad regains 1 Morale. Each ballista needs its own roll.',
              rate: 'it can still shoot. The second failure, even a narrow one, raises the alarm.'
            },
            {
              quoi: 'Attack the crew',
              suite: 'The fight has to be over in two rounds, or the last soldier standing raises the alarm. After that, the abandoned ballista can be wrecked without a roll, for 1 Morale.'
            },
            {
              quoi: 'Set fire to the oil supply',
              test: 'Destruction DC 14',
              suite: 'The barrels stand between the two ballistas closest to the beach. The explosion takes out both, restores 2 Morale and raises the alarm.',
              rate: 'the oil burns for nothing, and the alarm goes up.'
            }
          ]}
        />
        <p>
          If a player would rather turn a ballista on the beach, say yes, and describe the officers lying flat behind their landing boats. It counts as destroyed.
        </p>
        <p>
          When the alarm goes up, a battlemage and three soldiers come running from the beach. You will find them in the table of opponents. The characters can fight them, or dive in and swim back, without a roll.
        </p>
        <Autrement titre="If all the characters are on the breakwater">
          <p>
            The waves play out without them, and you no longer need Morale. If they destroy even one ballista, Dalia holds the gate. Otherwise it is taken and Olvar dies.
          </p>
        </Autrement>
      </BookSection>

      <BookSection title="The net hall burns and the stone is getting away">
        <p>
          Read this at the end of the third wave, or as soon as the gate falls. Characters coming back from the breakwater arrive by boat and can land anywhere along the docks. If the stone is already in a safe place, stop after the first paragraph and play “Syllandil proposes a trade.”
        </p>
        <ALire>
          <p>
            A flaming bolt hisses over your heads and punches through the roof of the net hall. The tar catches at once, and fire races from one end of the building to the other. The big door opens a hand’s width, then jams. Fingers push through the gap. Behind it, people are coughing, pounding on the wood, screaming names.
          </p>
          <p>
            At the far north end of the docks, five figures in golden armor come out of Warehouse 7. Four of them are carrying a crate. The fifth points to a boat at the bottom of the steps.
          </p>
        </ALire>
        <Plan id="act-iii/storm-over-cyrodiil" cle="quai" />
        <p>
          If Odalie and Nilo are inside, a neighbor shouts it to the characters. The hall is a few steps away, the stone two hundred paces. Let the argument run for a minute, then ask each player which way they are running.
        </p>
        <p>
          Dalia keeps her people at the barricade, because the enemy is already regrouping on the beach. “If I give you even one, they’re in! You go!” If the gate has fallen, the victors let through anyone carrying a bucket.
        </p>
        <p>
          <Pnj slug="inquisitor-syllandil">Inquisitor Syllandil</Pnj>, an old High Elf with the manners of a professor, is leading the thieves. The characters may have spied on him in scenario 4. He came in by boat through the harbor mouth during the fighting and found the warehouse unguarded, because Olvar, against his orders, had sent the guards to evacuate the families. Replace him with Cassian if your list from the beginning says so, or with an officer if he is dead.
        </p>
        <Choix
          titre="The people or the stone"
          options={[
            {
              quoi: 'Run to the hall',
              suite: 'The crate reaches the boat. Play “Forty people behind a door.”'
            },
            {
              quoi: 'Run to the warehouse',
              suite: 'The characters catch up with the thieves at the water’s edge. Play “Taking the stone back from the thieves.” To the south, Olvar and a handful of men save twenty of the forty. If Odalie and Nilo were inside, Nilo is brought out, but his grandmother is not.'
            },
            {
              quoi: 'Split up',
              suite: 'They could save everything, and they could also lose everything. Alternate: one round of combat in the north, the roll at the hall, then the rest of the fight.'
            }
          ]}
        />

        <BookHeading>Forty people behind a door</BookHeading>
        <p>
          A beam has fallen across the only door, on the inside, and the crowd jams it tighter with every push. If Nilo is there, his voice comes through the gap. He is counting, because Odalie promised him the door would open before he got to a hundred. He is up to seventy-one.
        </p>
        <p>
          A single roll will decide everything, so first give each player something to do. A character who talks to Nilo hears him lose count and start over. One who calms the crowd gets them to leave a little room behind the door. One who throws a bucket of water sees the paint blistering through the steam. These actions give +2 in all, however many there are.
        </p>
        <Choix
          options={[
            {
              quoi: 'Open the hall',
              test: 'Athletics or Alteration DC 15',
              suite: 'Forty people collapse on the dock, coughing, and Nilo counts every one of them. If the roll fails by less than 5, everyone still gets out, but a beam deals 1d8 damage to the rescuer. If the characters chop through the wall with an axe or find some other way in, keep the same DC and change the skill.',
              rate: 'the rescuer takes 1d8 damage, and the door gives way too late for four of the neighbors. Nilo gets to thirty-six. He starts again from the beginning, touching each person on the shoulder.'
            },
            {
              quoi: 'Sink the thieves’ boat',
              test: 'Archery, Destruction or Athletics DC 14',
              prix: 'this character will miss the last assault',
              suite: 'During the rescue, one character sprints up the docks and sends the boat to the bottom in the calm water of the harbor. The crate will be fished out before evening, with the stone intact.',
              rate: 'the boat pulls away, and the archers on board deal 1d6 damage to the runner.'
            }
          ]}
        />
        <p>
          If the boat gets away, it won’t go far. The storm Odalie predicted will capsize it in the harbor mouth, and fishermen will find the crate after dark on the rocks to the north. The stone will be cracked, and in scenario 11 the characters’ ship will have a permanent fault.
        </p>

        <BookHeading>Taking the stone back from the thieves</BookHeading>
        <p>
          Four soldiers and their leader defend the crate. Each round, two of them drag it closer to the water instead of attacking, its nails scraping on the stone of the dock. They abandon it and jump into the boat once they have lost two soldiers, or when their leader drops to half Health. The stone is then intact. The characters here are too far from the gate to take part in the last assault.
        </p>
        <Autrement titre="If Cassian is leading the thieves">
          <p>
            “Step back, please. Tomas and Linneve are waiting for me two streets from here. If I go back without this crate, they’ll hang all three of us.”
          </p>
          <p>
            If the characters promise his companions shelter and succeed at a Speech DC 14 roll, he changes sides. He turns on his four soldiers, and his companions will join the bastion. Without that promise, or if the roll fails, he murmurs, “I’m sorry,” and attacks.
          </p>
        </Autrement>
        <Autrement titre="If the thieves win, or nobody goes after them">
          <p>
            The boat capsizes in the harbor mouth, and the stone comes back cracked. If nobody helped at the hall, twenty people die there, including Odalie if she was inside.
          </p>
        </Autrement>
        <p>
          If Odalie is dead, show Nilo as soon as the fight is over. He is asking everyone who goes by where his grandmother is. At last he reaches the character who told him about the escape, and asks the same question. Wait for the player to answer, however long it takes.
        </p>

        <BookHeading>Syllandil proposes a trade</BookHeading>
        <p>
          This scene replaces the race along the docks if the characters have already moved the stone to safety. One look at the empty warehouse and Syllandil understands. Strangers have been asking for this crate for three days. He posts his four soldiers in front of the burning hall and sends for the characters.
        </p>
        <p>
          “I have no wish to see these people die. Give me back the stone, and we shall lift that beam together. But do make up your minds, please. That roof looks very poor to me.”
        </p>
        <p>
          If they accuse him of burning people alive, he is genuinely hurt. “I? I am waiting for your answer.” And if they remind him of Vaelion’s promise, he lowers his voice. “That bolt was meant for the gate. It is a dreadful mistake. Help me put it right.”
        </p>
        <Choix
          options={[
            {
              quoi: 'Give up the stone',
              suite: 'He keeps his word, rolls up his sleeves and pushes with everyone else. All forty people are saved. His boat then capsizes in the harbor mouth, and the stone comes back that evening, cracked. Count one fault for the ship in scenario 11.'
            },
            {
              quoi: 'Attack him outside the hall',
              suite: 'His soldiers run when the second of them falls, or when he has lost half his Health. The stone stays intact and hidden. The hall still has to be opened, as in “Forty people behind a door.” The last assault takes place right next to it, and the characters can join in.'
            },
            {
              quoi: 'Hand him a fake crate',
              suite: 'He lays his palm on the lid and feels no vibration. “Have you another idea?” Behind him, a section of the roof caves in. That leaves two choices, the real stone or a fight.'
            },
            {
              quoi: 'Refuse to be blackmailed',
              suite: 'He waits too long, then has the hall opened anyway, his face gray. Twenty people come out. If Odalie was inside, she isn’t one of them.'
            }
          ]}
        />
        <Autrement titre="If Cassian replaces Syllandil">
          <p>
            “Hello. I’m sorry, I really am. Give me that stone, and we’ll all lift the beam together. If you don’t, they’ll hang Tomas and Linneve with me.” Here too, a promise of shelter and a Speech DC 14 roll will make him change sides.
          </p>
        </Autrement>

        <BookHeading>Recovering the lost shard</BookHeading>
        <p>
          Skip this passage if the characters still have the shard, the small blue crystal from scenario 6. If they lost it in scenario 7, they are certain to get it back today, because this crystal is the key to a machine on the moon and the end of the campaign can’t happen without it.
        </p>
        <p>
          The leader of the thieves wears it around his neck, in an open lead case. Two pieces of aetherium vibrate together, and the small one led him straight to the big one. The case comes loose in a fight with him, or is fished out with the crate if the boat sank near the docks. Cassian hands it over unasked if he changes sides.
        </p>
        <p>
          In any other case, Nilo has picked it up off the cobbles. He brings it to his favorite character, holding it at arm’s length. “It tickles.”
        </p>
      </BookSection>

      <BookSection title="One last assault before the storm">
        <p>
          This scene takes place if the gate is still holding and the characters didn’t all spend the whole battle on the breakwater. Otherwise, go straight to the storm.
        </p>
        <ALire>
          <p>
            The wind gets up all at once. Shutters bang all over the district, and the harbor heaves. Out at sea, the first ships are turning their bows toward open water.
          </p>
          <p>
            On the beach, the soldiers are looking at their boats. One officer turns his back on them. He climbs onto the burned-out cart alone, sword held low, and in the end two men follow him.
          </p>
        </ALire>
        <p>
          Dalia has seen the ships too. “This is their last one! After this, we go home!” If Josse is still here, he is up on the sacks before anyone else, and somebody has to hold him back by the belt.
        </p>
        <Choix
          titre="Who is still at the gate"
          options={[
            {
              quoi: 'Fight alongside the squad',
              suite: 'The officer and his two soldiers fight in earnest. At half Health he steps back, salutes and leaves, and the gate is saved. If the characters lose or run, it costs them the gate, and the life of Olvar, who is the last to leave.'
            },
            {
              quoi: 'Leave the squad on its own',
              prix: '2 Morale',
              suite: 'If at least 1 Morale is left, Dalia drives the officer back with her shield, and the gate is saved. At 0, the enemy gets in and Olvar is killed.'
            }
          ]}
        />
        <p>
          The storm breaks. Whole waves come over the breakwater, and the fleet runs for the open sea, abandoning its men on shore. If the gate has been taken, these soldiers occupy the docks and honor Vaelion’s promise: no unarmed resident is harmed. That same evening, with no boats left, they will surrender to Serena’s regiment.
        </p>

        <BookHeading>If the whole party is captured</BookHeading>
        <p>
          The Thalmor want answers, so they keep the people they defeat alive. The characters come to in the hold of a ship, wrists tied, in water up to their ankles. The crate has slid against the hull, and the shard is glowing in a small chest close by. Overhead, sailors are screaming in Elvish.
        </p>
        <p>
          Ask who gets free first, and what they use. Any good idea works, and the first one loose unties the rest. Then a rock opens the hull. The water is rising fast, the stone takes two people to carry, and each player chooses one item from their pack to leave behind so they can squeeze through the breach. The characters walk back along the coast in the rain, with the shard and a cracked stone.
        </p>
        <p>
          In Anvil, the battle has ended without them. If the last assault hadn’t been played yet, apply “Leave the squad on its own.” If the hall was still shut, count twenty dead, including Odalie if she was inside.
        </p>
      </BookSection>

      <Adversaires
        liste={[
          { nom: 'Thalmor Soldier', nombre: '2 to 4', sante: 12, garde: 12, attaque: 13, degats: '1d8', note: 'Two per ballista, three as reinforcements after the alarm, four with the thieves, two in the last assault. They go first for the character giving the orders.' },
          { nom: 'Battlemage', nombre: '1 on the breakwater', sante: 12, garde: 13, attaque: 14, degats: '1d10', note: 'Keeps at a distance and shoots through the smoke.' },
          { nom: 'Thalmor Officer', nombre: '1 in the last assault', sante: 22, garde: 14, attaque: 14, degats: '1d8', note: 'Attacks twice per round and withdraws at half Health. Use this profile for Syllandil and Cassian.' }
        ]}
      />

      <BookSection title="The night in the Chapel of Dibella">
        <p>
          Set aside a good half hour for this evening. The wounded are being cared for in the chapel behind the walls, which belongs to Dibella, goddess of beauty and love. The crate is there too, brought by the characters or set down a moment ago by dripping fishermen.
        </p>
        <ALire>
          <p>
            The rain is beating so hard on the roof that you have to raise your voices. The benches have been pushed back and the wounded laid out in the middle. A priestess is cutting up the embroidered altar cloth to make bandages. Another is washing the faces of the dead, slowly, and combing their hair.
          </p>
          <p>
            In one corner, around a crate, all the candlesticks are trembling. Horses pull up outside. A tall woman with gray hair comes in, her red cloak dripping on the flagstones. She crouches beside each of the wounded, without missing one, before she looks around for you.
          </p>
        </ALire>
        <p>
          Hold Serena back a moment longer, and show Nilo. Leaning against Odalie’s shoulder, he opens one eye and asks for the end of the escape story. If he has lost his grandmother, he is sitting alone near the crate with the bread basket on his knees. Give your players time.
        </p>
        <p>
          If Berthe was rescued, she is worried about her oven. Someone ought to light it before dawn, and she is looking at the characters.
        </p>

        <BookHeading>The last line on the list</BookHeading>
        <p>
          <Pnj slug="legate-serena-aquilios">Legate Serena Aquilios</Pnj> has marched all day with her regiment, and she has arrived after the battle. With no bench free, she sits down on the crate.
        </p>
        <p>
          “How many, Captain?”
        </p>
        <p>
          “Sixty-one,” says Olvar. “We’re still looking.” If he is dead, Dalia answers in his place, and it takes her two tries to get it out.
        </p>
        <p>
          Serena closes her eyes for a moment, then hands the characters a paper found on an enemy officer. Her Elvish is poor, and Caeso has written a translation in the margin. Read it aloud.
        </p>
        <ALire>
          <p>
            “Seize all aetherium. Bring the scholars back alive. Recover the Dwemer tablets. Keep the Empire occupied until the assembly, Alinor coast.”
          </p>
        </ALire>
        <p>
          Ask your players what they make of the last line, and let them work on it. The purchase list from scenario 1 can help: it had hundreds of parts made by the Dwemer, a vanished people of engineers, all delivered near Alinor. If they get it, Serena nods. “Sixty-one men, to make us look the other way.” If they’re stuck, all she asks is, “Why send twenty-five ships when five thieves would do?”
        </p>
        <p>
          She doesn’t know what machine is being assembled there. She does know that the Council, back in the capital, will want to keep the stone. “I’ll receive their order tomorrow, around noon. Be gone by dawn. And be on Masser before they are.”
        </p>
        <p>
          In return, she is sending Caeso to live at the bastion. He will hire the workers there, and write to her about everything that goes on. Caeso learns this at the same time as the characters. “Will there be a window?”
        </p>
        <Autrement titre="If Serena had come to arrest them">
          <p>
            This applies if the characters turned down every ally in scenario 8, or gave Vedran, the envoy from Morrowind, a copy of the Dwemer journal without the Legate’s consent.
          </p>
          <p>
            “I had this for you.” She shows them an arrest warrant, spotted with rain, and tucks it back inside her breastplate. “Tonight I need a ship more than I need a trial. Tomorrow, I promise nothing.”
          </p>
          <p>
            The stone still leaves with them, and so does Caeso. Any earlier alliance with her is broken, and her signature won’t open any doors in scenario 11.
          </p>
        </Autrement>

        <BookHeading>Leaving Anvil</BookHeading>
        <p>
          If Olvar survived, he sits down heavily next to the characters. “Right. Now tell me what’s in that box.” Let your players answer him, with the truth or a lie. Then he borrows Caeso’s pen and writes out an order in the name of the Legion. “I don’t know what you’ll need. I left a blank.” In scenario 11, this paper will give +2 with Hestor Valens, the keeper of a military vault.
        </p>
        <p>
          If the characters promised Cassian’s companions shelter, they climb into Caeso’s wagon, and Tomas has already made friends with the horses. Cassian stays behind with the squad. The gate is short of hands.
        </p>
        <p>
          At dawn, each player says goodbye to a person of their choice. The wagon passes the great mermaid, streaming with rain. A dockhand greets her by the name chosen at the first meal, then helps push a wheel out of the mud. End the session on the road east.
        </p>
        <p>
          Only you know what comes next. During the battle, the High Elves fitted the last piece of the Numidium, and the giant began to walk. Three days from now, in scenario 10, the characters will feel the ground shake beneath an inn.
        </p>
      </BookSection>

      <BookSection title="What to write down for later">
        <p>
          Each character gains +1 in a skill they used during the session. Then check off the lines that are true at your table.
        </p>
        <Bilan
          lignes={[
            { fait: 'The aetherium stone is intact.', change: 'It will become the heart of the ship and carry it without a fault.', quand: 'Scenario 11' },
            { fait: 'The stone is cracked.', change: 'The ship will fly with a fault.', quand: 'Scenario 11' },
            { fait: 'The characters recovered the shard they lost in scenario 7.', change: 'They have the key to the machine on the moon again.', quand: 'Scenario 14' },
            { fait: 'Forty people came out of the hall.', change: 'Odalie and Nilo are well, and the whole harbor knows the characters’ names.', quand: 'Scenario 15' },
            { fait: 'Thirty-six people came out of the hall.', change: 'Odalie and Nilo are safe, but they lost four neighbors.', quand: 'Scenario 15' },
            { fait: 'Twenty people died in the hall.', change: 'Odalie is dead, unless a character had taken her to the walls. Dalia then takes Nilo in, or a neighbor does if Dalia is gone. Part of the harbor holds it against the characters.', quand: 'Scenario 15' },
            { fait: 'The harbor gate held.', change: 'Olvar is alive, and his written order gives +2 with Hestor Valens, the keeper of the vault.', quand: 'Scenario 11' },
            { fait: 'The enemy took the gate.', change: 'Olvar is dead, and the characters don’t have his written order.', quand: 'Scenario 11' },
            { fait: 'Tomas and Linneve have a place at the bastion.', change: 'They move in, or whichever of them survived does. Cassian remains a friend, and any debt owed to him from scenario 7 is settled.', quand: 'Scenarios 11 and 15' },
            { fait: 'Cassian led the thieves to the end.', change: 'If he survived, he disappears with his companions and never comes back.' },
            { fait: 'Serena let the stone go.', change: 'Caeso lives at the bastion, hires the workers and speaks for the Legate.', quand: 'Scenarios 10 and 11' },
            { fait: 'The characters read the officer’s list.', change: 'They know the war is hiding the assembly of a machine, near Alinor.', quand: 'Scenario 10' }
          ]}
        />
      </BookSection>
    </ScenarioPage>
  )
}
