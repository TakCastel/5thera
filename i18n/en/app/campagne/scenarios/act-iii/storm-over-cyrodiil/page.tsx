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

export const metadata: Metadata = { title: 'Storm over Cyrodiil' }

export default function Page() {
  return (
    <ScenarioPage id="act-iii/storm-over-cyrodiil">
      <BookSection title="Introduction">
        <p>
          The characters travel to Anvil, a port on the west coast of the Empire, to take possession of a large aetherium stone. This blue crystal is meant to power the flying ship being built for them and carry them to Masser, the great red moon. The stone is locked in a military warehouse that can be opened only on a written order.
        </p>
        <p>
          The party waits three days for that order among the people of the port. At dawn on the fourth, a High Elf fleet attacks the city, and the characters must help the garrison hold out until a storm forces the ships to withdraw. At the height of the battle, forty townspeople are trapped in a burning building. At the same moment, thieves make off with the stone at the other end of the dock.
        </p>
        <p>
          The stone returns to the party whatever happens, either intact or cracked. Townspeople who die during this scenario, however, are lost for good.
        </p>

        <BookHeading>Background</BookHeading>
        <p>
          The stone belongs to <Pnj slug="archmage-vaelion-sul">Vaelion Sul</Pnj>, the High Elf archmage who is the main villain of the campaign. It was supposed to carry his own flying ship to Masser. Last month, Anvil’s customs officers seized the crate because of forged papers, without realizing the value of its contents. Deprived of his stone, Vaelion will have to lift his ship by his magic alone and will reach the moon exhausted.
        </p>
        <p>
          A corrupt clerk sold the number of the warehouse to the Thalmor, the faction that rules the High Elves. A few thieves would be enough to recover the stone, and the fleet is only a diversion. Near Alinor, the capital of the High Elves, Vaelion is having the Numidium completed, a metal giant capable of razing a city. The Empire must not notice anything before it is set in motion.
        </p>
        <p>
          Three days before the battle, other ships attacked High Rock, a province to the northwest. Half of the Legion, the imperial army, has gone there to fight, and Anvil has almost no one left to call on for help.
        </p>
      </BookSection>

      <BookSection title="Running the Adventure">
        <p>
          The events of scenarios 1 and 7 determine who is in Anvil. Consult your notes and identify the cases that apply to your party.
        </p>
        <ul className="mb-4 list-disc space-y-2 pl-6">
          <li><strong>Sergeant Dalia survived scenario 1.</strong> She commands the twenty militia members who guard the harbor gate, referred to here as <strong>the squad</strong>.</li>
          <li><strong>Dalia is dead.</strong> Corporal Tarn, a fisherman who joined the militia last month, takes her place in every scene. He has never been in a fight and readily admits it.</li>
          <li><strong>Cassian and the party parted on good terms, and at least one of his companions is alive.</strong> The former mercenary captain is hiding at the inn with his companions Tomas and Linneve, or with whichever of them survived. Syllandil, a Thalmor inquisitor, commands the thieves.</li>
          <li><strong>The party stripped Cassian of his weapons and mules, or killed one of his two companions who was surrendering.</strong> The Thalmor have forced Cassian back into their service under threat of hanging. He commands the thieves and does not appear before scene 5.</li>
          <li><strong>In all other cases,</strong> including if Cassian is dead or has lost both of his companions, he is absent and Syllandil commands the thieves. If Syllandil is dead, a Thalmor officer takes his place.</li>
        </ul>
        <Plan id="act-iii/storm-over-cyrodiil" cle="port" />
        <p>
          The dock runs north to south for two hundred paces. Warehouse 7 stands at its northern end, near the harbor mouth, the channel connecting the harbor to the sea. The net hall, a large wooden shed, is at the other end, a few steps from the harbor gate, a narrow passage that opens onto the beach. Three hundred families of sailors live in the harbor district, between the dock and the city walls. The garrison numbers fifty legionaries and one hundred militia members for the entire city, including the twenty in the squad.
        </p>

        <RuleBox title="The Squad’s Morale" label="Rule">
          <p>
            Morale represents the squad’s ability to hold the harbor gate. It starts at 5 and changes according to the party’s actions, including those taken before the battle. Explain this rule at the beginning of scene 3 and keep the total where everyone can see it.
          </p>
          <p>
            The enemy attacks in three waves. Each wave poses two problems at once, which must be handled by two different characters. The others can Help them, which grants a +2 bonus on the roll. The player describes what their character does and you choose the skill, such as Archery for a shot or Speech for an order, always against a DC of 14.
          </p>
          <ul className="mb-4 list-disc space-y-2 pl-6">
            <li><strong>Success.</strong> The problem is dealt with at no cost.</li>
            <li><strong>Short by 1 to 4 points.</strong> The problem is dealt with, but the player chooses between 1d6 damage to their character and the loss of 1 Morale.</li>
            <li><strong>Short by 5 points or more.</strong> The problem is not dealt with, and the squad loses 1 Morale.</li>
            <li><strong>No one handles it.</strong> The squad loses 2 Morale. Announce this cost before the players divide up the tasks.</li>
          </ul>
          <p>
            If Morale falls to 0, the squad flees and the gate is taken. Olvar, the harbor captain, dies covering the retreat, and Dalia leads the survivors to the Chapel of Dibella, behind the city walls. Go immediately to scene 5.
          </p>
        </RuleBox>
        <RuleBox title="Successes and Failures" label="Rule">
          <p>
            Outside of the waves, a roll is a failure only if it falls short of the DC by 5 points or more. If it falls short by 1 to 4, the action still succeeds but causes a minor complication of your choice. Exceptions are noted in the text. For full details, see <Link href="/regles">the rules</Link>.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="1. Waiting in Anvil">
        <p>
          The characters reach Anvil after eight days on the road. At the entrance to the city stands an immense stone mermaid, older than the houses around it. During the first meal at the inn, two dockworkers ask the characters to settle an old argument. One claims that the statue depicts the Selkie of West Skerry, a seal-woman who guides sailors through the fog. The other believes it is Azura, the goddess of dusk, carved by a people of the sea. Write down the characters’ answer, which comes up again later.
        </p>

        <BookHeading>The Harbor Captain</BookHeading>
        <p>
          <Pnj slug="captain-olvar-reet">Captain Olvar Reet</Pnj>, a fifty-year-old officer who knows every child on the dock by name, commands the garrison. He has been asking for reinforcements since spring. The capital’s only reply has been an order to protect Warehouse 7 first. He does not know what the crate contains and resents having to put it before the townspeople.
        </p>
        <p>
          Ask the players which pass they received from their ally at the end of scenario 8. Olvar allows the characters to move about the harbor, but he will open the warehouse only on an order from Legate Serena, the Legion’s general in the region. She is inspecting the western forts, and her secretary, Caeso, has gone to join her. No roll can change Olvar’s mind, even if he is shown a safe-conduct from the Legate. If he disobeys, he will be replaced by an officer who will let the district burn.
        </p>
        <p>
          A party that turned down every ally in scenario 8 is traveling under a false name and has no pass. Olvar drives the characters away from the warehouse, and no order is on its way for them. They can get to the crate before the thieves only by picking the lock, either at night or during the battle.
        </p>

        <BookHeading>Sergeant Dalia</BookHeading>
        <p>
          <Pnj slug="sergeant-dalia-cassia">Sergeant Dalia Cassia</Pnj>, whom the characters met at Fort Breakstone with two wounded soldiers, joins the party’s table on the first evening. If the characters helped her carry the men, both survived, and one of them has just had a daughter. Otherwise, one of the two died on the road. Dalia buried him alone, and she tells the story without reproach.
        </p>
        <p>
          Her twenty recruits have never fought, and she asks the characters for an hour of training. Use the lesson to introduce two militia members who will fight at their side. Berthe, the dockside baker, corrects everyone’s stance, including the instructors’. Josse, who is sixteen, waits until the others are busy to ask one of the characters a question. “Your first time, were you scared?”
        </p>

        <BookHeading>Cassian’s Request</BookHeading>
        <p>
          If <Pnj slug="mercenary-captain-cassian-vel">Cassian Vel</Pnj> has come as a friend, he is waiting for the characters at the back of the inn’s common room on the second evening. In scenario 7, the Thalmor had hired him to steal their discovery and kill the witnesses. He spared them, and there is now a price on his head, as well as on those of Tomas and Linneve. He asks the party to take his companions in at the bastion, the refuge where the ship is being built. If invited to move in as well, he declines, because he is being followed.
        </p>
        <p>
          If the characters agree, Cassian promises to defend the gate with the squad, which immediately gains 1 Morale. If the party owed him a debt, it is cleared. If they refuse, he sets sail during the night with his companions and does not appear again until the campaign’s epilogue.
        </p>

        <BookHeading>The Third Evening</BookHeading>
        <p>
          Play this evening out in detail, because the fleet arrives in the morning. Ask each player what their character is doing, then introduce Odalie, who mends the harbor’s nets, and Nilo, the seven-year-old grandson she is raising alone. Nilo has just learned to count and counts everything he sees. For three days, he has been following the tallest of the characters everywhere.
        </p>
        <p>
          While hiding under a table, Nilo overheard talk of the escape from Fort Breakstone, and he begs one of the characters for the story. Let the player tell it and interrupt them with the child’s questions. “How many guards were there? And how many doors? Was their leader tall?” Nilo falls asleep before the end and will ask for the rest later.
        </p>
        <p>
          Odalie was his age when the High Elves captured Anvil some sixty years ago, during the Great War. Her mother hid her under the ropes in the net hall, which no soldier ever entered. She tells this story if asked, and predicts that a storm will break the next day, before evening.
        </p>

        <BookHeading>The Defense Plan</BookHeading>
        <p>
          Once the room has emptied, Olvar spreads a map of the harbor on a table. Fishermen have sighted sails in the distance, and he would like the opinion of people who have faced the High Elves before. “If you were them, where would you attack?” Give the players the harbor map (see “Running the Adventure”).
        </p>
        <p>
          The defense has two weak points. A salt cart with a broken axle prevents one side of the gate from closing, and the breakwater, from which archers could sweep the entire dock, is watched by only two elderly guards. If the players suggest a good solution to either problem, the squad gains 1 Morale. This gain is awarded only once.
        </p>
        <p>
          The characters can also try to evacuate the district during the night, with Olvar’s help. Most of the residents have seen sails go by many times before and refuse to get out of bed, but about ten families make their way to safety behind the city walls. Odalie does not want to wake Nilo and promises to leave in the morning.
        </p>

        <BookHeading>Stealing the Stone</BookHeading>
        <p>
          Two legionaries patrol around the warehouse. On each round, they leave the door unguarded for a count of fifty. Inside are hundreds of similar crates, but aetherium makes metal vibrate, and the nails in the right crate are trembling in the darkness. The stone is the size of a head. Its crate is no bigger than a small barrel, but it takes two people to carry.
        </p>
        <p>
          Opening the lock requires a DC 14 Lockpicking roll. On a success, the party takes the stone and chooses where to hide it. Olvar does not notice the theft before the battle, and the Thalmor’s thieves will find an empty warehouse (see “Syllandil’s Bargain” in scene 5). On a failure, a guard raises the alarm. The characters escape without being recognized, but the crate stays where it is and Olvar doubles the patrols.
        </p>
        <p>
          If the party leaves Anvil with the stone, the battle takes place without it. The gate is taken, Olvar is killed, and twenty people die when the net hall burns, including Odalie. That same evening, the leader of the thieves and his four soldiers catch up with the characters on the road east. If the characters win, Serena’s regiment comes across them and brings them back to Anvil for scene 7. If they lose, see “If the Characters Are Defeated” at the end of scene 6.
        </p>
      </BookSection>

      <BookSection title="2. The Arrival of the Fleet">
        <p>
          On the morning of the fourth day, the characters are eating on the dock with Odalie and Nilo. Read or paraphrase the following text.
        </p>
        <ALire>
          <p>
            A pink mist drifts over the sea, and the bread being passed around on the dock steps is still warm. Odalie is mending a net. Beside her, Nilo counts aloud the boats appearing offshore. He has just reached twelve.
          </p>
          <p>
            By the time he gets to twenty, the fishermen have stopped talking. At twenty-five, the mist tears open on a line of gigantic sails that covers the entire horizon. A bell rings in the city. Odalie puts the bread away, picks up her jug, and takes the child by the hand.
          </p>
          <p>
            “Wait, I’m not done!”
          </p>
        </ALire>
        <p>
          An old fisherman says a prayer to the great mermaid, using the name the characters chose. Let the players react, then read the rest.
        </p>
        <ALire>
          <p>
            The water in Odalie’s jug quivers, and a man’s voice rises from it, courteous and a little weary. The same voice comes from the buckets, the cooking pots, and the whole of the harbor.
          </p>
          <p>
            “People of Anvil, my name is Vaelion Sul. Before noon, this port will be mine. Stay in your homes, lay down your weapons, and I give you my word that none of you will die today. The sky does not wait for empires.”
          </p>
          <p>The surface of the water grows still. The whole dock is silent.</p>
        </ALire>
        <p>
          Let the players recognize the name and the phrase. Vaelion signed the order hidden in the prison in scenario 1, and the Thalmor letter in scenario 7 ended with the same words. He is speaking by means of a spell cast from one of the ships, though there is no way to tell which. The effort has exhausted him, and he takes no further part in the day’s events.
        </p>

        <BookHeading>Rallying the Militia</BookHeading>
        <p>
          The militia members waver, and one of them has already leaned his pike against a wall. A character can answer Vaelion publicly by succeeding on a DC 13 Speech roll. Ask the player for the exact words their character speaks. On a success, the squad gains 1 Morale, and the reply will be repeated in the taverns of Anvil for years to come. On a failure, ten militia members go home. Three of them belong to the squad, which loses 1 Morale.
        </p>
        <p>
          If no character speaks up, Dalia does. “I was at Breakstone. These people didn’t mean to leave anyone alive. Pick up your pikes. Thank you.” If Tarn has taken her place, he calls his neighbors one by one by their first names. In either case, everyone returns to their post and Morale does not change.
        </p>

        <BookHeading>The Legate’s Order</BookHeading>
        <p>
          <Pnj slug="aide-caeso-vibius">Caeso Vibius</Pnj>, Serena’s secretary, arrives on horseback after riding all night. He brings the order to open the warehouse, signed the day before in Kvatch, and bad news. High Rock has been under attack for three days, and the Legate has only one regiment left. She will set out as soon as she sees the signal fire but will not reach Anvil before evening. Olvar has the fire lit at once.
        </p>
        <p>
          At this point, remind the players of the storm Odalie predicted. A fleet so close to the rocks will have to return to open water as soon as the wind picks up, and the garrison needs to hold out only until then.
        </p>
        <p>
          If the party has no allies, Caeso speaks only to Olvar. He recognizes the characters and does not give them away, but his order does not apply to them, and the warehouse remains closed to them.
        </p>

        <BookHeading>Choosing a Post</BookHeading>
        <p>
          The large ships cannot fit through the narrow harbor mouth, and the first longboats land on the beach. To reach the houses, the enemy must pass through the harbor gate, which twenty militia members are enough to defend. Olvar needs two hours to bring the families behind the city walls.
        </p>
        <p>
          However, soldiers have landed three ballistae on the breakwater, whose guards had to swim for their lives, even if they were reinforced during the night. These giant crossbows are aimed at the gate. Each ballista destroyed restores 1 Morale to the squad.
        </p>
        <p>
          Olvar reminds the characters that they are not under his command and asks them where they want to fight.
        </p>
        <ul className="mb-4 list-disc space-y-2 pl-6">
          <li><strong>Defend the gate.</strong> Play scene 3.</li>
          <li><strong>Destroy the ballistae.</strong> Play scene 4. If all the characters go there, the waves take place without them and Morale is no longer used. Dalia holds the gate if at least one ballista is destroyed. Otherwise, the gate is taken and Olvar is killed.</li>
          <li><strong>Split up between the two.</strong> Alternate between one wave and one ballista. Warn the players that a lone defender will leave one problem unanswered in each wave, and that the squad will hold only if their companions succeed on the breakwater.</li>
          <li><strong>Secure the stone first.</strong> If the Legate’s order applies to the party, Olvar has the key handed over. Otherwise, a successful DC 14 Lockpicking roll is needed. The warehouse is no longer guarded, because Olvar has sent the legionaries to evacuate the families. The characters who carry the crate miss the first wave. Once the stone has been hidden, the fire in scene 5 leads to Syllandil’s bargain. On a failure, the lock holds and the bell calls the characters back to the harbor. They have missed the first wave, the stone stays in the warehouse, and scene 5 plays out as normal.</li>
        </ul>
      </BookSection>

      <BookSection title="3. The Harbor Gate">
        <p>
          The salt cart is still blocking the gate, and the militia members have used sacks to complete the barricade. If the party had it cleared away during the night, they have dragged it back across the passage to reinforce the doors. Josse stands in the front rank, and Berthe is handing out bread. Introduce them if the characters have not met them yet. Cassian is here as well if he promised to help.
        </p>
        <Plan id="act-iii/storm-over-cyrodiil" cle="porte" />

        <BookHeading>First Wave</BookHeading>
        <p>
          Ten soldiers advance up the beach under a roof of golden shields, carrying a tree trunk. As they approach, Josse drops his pike and runs for the city in full view of his comrades.
        </p>
        <p>
          <strong>The battering ram.</strong> The characters can shoot between the shields, spill oil under the carriers’ feet, or brace the gate with a beam. On a success, the soldiers abandon the trunk and fall back. On a failure, the impact drives the cart backward and knocks aside the militia members leaning against it.
        </p>
        <p>
          <strong>Josse.</strong> A character can reason with him or bring him back by force. On a success, the boy returns to his place, and those beside him hand him back his weapon without mocking him. On a failure, he disappears into the streets, and two men throw down their helmets and follow him.
        </p>

        <BookHeading>Second Wave</BookHeading>
        <p>
          Half an hour later, a mage positioned behind an overturned boat hurls lightning bolts that leap from shield to shield. One of them sets the cart on fire, and thick smoke covers the barricade. Blinded, the militia members begin to strike one another.
        </p>
        <p>
          <strong>The mage.</strong> The characters can aim for his hand when it shows above the hull, absorb the lightning by magic, or order the militia members to throw away their iron-rimmed shields. On a success, the mage withdraws with a wounded leg. On a failure, a lightning bolt passes through the entire front rank.
        </p>
        <p>
          <strong>The smoke.</strong> Someone must put out the fire or make themselves heard over the din so that everyone can return to their post. On a failure, a militia member is cut down by their own comrades.
        </p>
        <p>
          After this wave, a ballista bolt fired from a ship brings the front of a building down across the south street, which runs behind the net hall. The main street is already choked with people, and the last families heading for the city walls are driven back toward the dock.
        </p>

        <BookHeading>Third Wave</BookHeading>
        <p>
          An hour later, the soldiers raise ladders against the wall beside the gate. They climb onto the roofs of the neighboring houses and run across the tiles to attack the squad from behind. At the same moment, Berthe is hit in the thigh by an arrow. She falls on the wrong side of the barricade and calls for help. Her comrades are about to go to her, under fire from the archers.
        </p>
        <p>
          <strong>The rooftops.</strong> The characters can wait for the climbers on the roof tiles or push the ladders over. On a success, no attacker reaches the street alive. On a failure, two soldiers leap into the midst of the militia and wound several people before being cut down.
        </p>
        <p>
          <strong>Berthe.</strong> A character can go and get her and bring her back over their shoulders. They can also hold her comrades back and give up on rescuing her. In that case, the problem is dealt with if the roll succeeds, but Berthe dies on the beach after calling each of them by their first name. On a failure, the soldiers reach her before help can and kill her.
        </p>

        <BookHeading>Refugees in the Net Hall</BookHeading>
        <p>
          During the third wave, the characters see Odalie and Nilo go by among the families who were driven back. Unable to reach the city walls, Odalie is leading her neighbors to the net hall, where she hid as a child. Forty people shut themselves inside.
        </p>
        <p>
          A character who gives up their action during this wave can clear a path for Odalie and Nilo through the crowd on the main street and escort them to the city walls, with no roll. The two of them are then out of danger for the rest of the scenario, but their neighbors stay in the hall. After this wave, the enemy falls back. Go to scene 5.
        </p>
      </BookSection>

      <BookSection title="4. The Breakwater">
        <p>
          The breakwater is a narrow strip of wet stone. The three ballistae are set up along it, thirty paces apart, each operated by two soldiers. The snap of the cables covers other sounds whenever the weapons fire, but silence returns each time they are reloaded.
        </p>
        <Plan id="act-iii/storm-over-cyrodiil" cle="digue" />

        <BookHeading>Approaching the Breakwater</BookHeading>
        <p>
          The characters can cross the harbor lying flat in a rowboat, under a tarpaulin. They can also follow the breakwater on foot along its seaward side, over the seaweed exposed by the tide. This second route starts from the beach, on the other side of the harbor gate, and must be taken before the first wave.
        </p>
        <p>
          In either case, the approach requires a DC 13 Stealth group roll, which succeeds if at least half of the characters do. On a success, the first roll made against a ballista gains a +2 bonus. On a failure, one of the ballista crew leans out over the water. A character can silence him with a DC 14 roll, using a skill of their choice. If that roll fails as well, the alarm is raised.
        </p>

        <BookHeading>Destroying the Ballistae</BookHeading>
        <p>
          <strong>Sabotage.</strong> Pulling out a pin or cutting a cable requires a DC 14 Lockpicking or Athletics roll for each ballista. On a success, the squad gains 1 Morale. On a failure, the weapon can still fire. The alarm is raised on the second roll that does not reach the DC, even if it falls short by only 1 to 4 points.
        </p>
        <p>
          <strong>Attacking the crews.</strong> The fight must be over within two rounds. After that, the last soldier standing raises the alarm. The abandoned ballista can then be destroyed without a roll, which earns 1 Morale.
        </p>
        <p>
          <strong>Setting fire to the oil supply.</strong> Barrels are stored between the two ballistae closest to the beach. A DC 14 Destruction roll causes an explosion that destroys both weapons and earns 2 Morale. The alarm is raised whether or not the roll succeeds. On a failure, the oil burns without damaging the ballistae.
        </p>
        <p>
          A ballista captured by the characters can also be turned against the beach. It then counts as destroyed.
        </p>

        <BookHeading>The Alarm</BookHeading>
        <p>
          When the alarm is raised, a battlemage and three soldiers come running from the beach. The characters can fight them or dive into the harbor and swim back, with no roll. If the alarm is never raised, they leave the breakwater whenever they like. Whether they return by boat or by swimming, they can come ashore anywhere they choose along the dock. Then go to scene 5.
        </p>
      </BookSection>

      <BookSection title="5. The Burning Net Hall">
        <p>
          This scene begins at the end of the third wave or as soon as the gate is taken. Read or paraphrase the following text. If the stone has already been hidden, read only the first paragraph, then go to “Syllandil’s Bargain.”
        </p>
        <ALire>
          <p>
            A flaming projectile whistles past and tears through the roof of the net hall. The tarred wood catches all at once, along the entire length of the building. The door opens a crack, then jams. Fingers grip its edge through the smoke. Inside, people are coughing and screaming.
          </p>
          <p>
            At the other end of the dock, four soldiers in golden armor come out of Warehouse 7. Two of them are carrying a crate. A fifth figure points them toward a longboat moored at the foot of the steps.
          </p>
        </ALire>
        <Plan id="act-iii/storm-over-cyrodiil" cle="quai" />
        <p>
          If Odalie and Nilo are in the net hall, a neighbor tells the characters so. The building is a few steps from the harbor gate, and the stone is two hundred paces away. Dalia cannot spare any of the militia, because the enemy is regrouping on the beach. If the gate has been taken, the Thalmor’s soldiers let through anyone bringing water.
        </p>
        <p>
          <Pnj slug="inquisitor-syllandil">Inquisitor Syllandil</Pnj>, an old High Elf with the manners of a professor, leads the thieves. The characters may have spied on him in scenario 4. His longboat came in through the harbor mouth during the fighting, and he found the warehouse unguarded, because Olvar had disobeyed his orders and sent the guards to evacuate the families. Depending on the cases described in “Running the Adventure,” Cassian or an officer takes his role.
        </p>
        <p>
          Give the players one minute to discuss the situation, then ask each of them where their character is going.
        </p>
        <p>
          If the whole party goes to the net hall, the thieves load the crate aboard. If the whole party goes to the warehouse, it catches up with the thieves at the water’s edge. Meanwhile, Olvar and a few men, or ordinary townspeople if the captain is dead, manage to save only twenty of the forty refugees. If Odalie and Nilo were inside, Nilo survives and his grandmother dies.
        </p>
        <p>
          If the characters split up, play one round of combat at the warehouse, then the roll at the net hall, then the rest of the fight.
        </p>

        <BookHeading>Saving the Refugees</BookHeading>
        <p>
          A beam has fallen behind the net hall’s only door, and the crowd is wedging it tighter by pushing. If Nilo is inside, he can be heard counting through the gap. Odalie promised him that the door would open before he got to a hundred, and he has reached seventy-one.
        </p>
        <p>
          The rescue is resolved with a single roll. First, ask each player what their character is doing to contribute, such as reassuring Nilo, calming the crowd, or throwing water on the flames. Together, these actions grant a +2 bonus, however many there are.
        </p>
        <p>
          Opening the door requires a DC 15 Athletics or Alteration roll. Another method, such as breaking through the wall with an axe, uses the same DC with the appropriate skill. On a success, all forty refugees are saved. If the roll falls short by 1 to 4 points, they are saved as well, but a beam deals 1d8 damage to the rescuer. On a failure, the rescuer takes 1d8 damage and four neighbors die before the door gives way. If Nilo is there, he counts the survivors, stops at thirty-six, and starts again, touching each person’s shoulder.
        </p>
        <p>
          During the rescue, a character can run along the dock and try to sink the thieves’ longboat with a DC 14 Archery, Destruction, or Athletics roll. That character will be unable to take part in the last assault (scene 6). On a success, the boat sinks in the calm water of the harbor, and the crate is fished out before evening. The stone is intact. On a failure, the longboat pulls away and the archers on board deal 1d6 damage to the character.
        </p>
        <p>
          A longboat that escapes capsizes in the harbor mouth when the storm breaks. Fishermen find the crate at nightfall, on the rocks to the north. The stone is cracked, which causes a fault, a permanent defect in the ship, in scenario 11.
        </p>

        <BookHeading>Recovering the Stone</BookHeading>
        <p>
          The crate is guarded by four soldiers and their leader. Each round, two of the soldiers drag it toward the water instead of attacking. The thieves abandon it and flee in the longboat once they have lost two soldiers or their leader has lost half his Health. The stone is then intact. Characters who take part in this fight are too far from the harbor gate to join the last assault.
        </p>
        <p>
          If Cassian commands the thieves, he begs the characters to stand aside. “I’m sorry. Please, let me through. If I go back without this crate, they’ll hang my companions along with me.” Tomas and Linneve, or whichever of them survived, are waiting for him two streets away. Cassian changes sides if the party promises to shelter them and succeeds on a DC 14 Speech roll. He then turns on his four soldiers, and his companions will join the bastion. Without that promise, or on a failure, he apologizes and attacks.
        </p>
        <p>
          If the thieves win or no one intervenes, the longboat capsizes in the harbor mouth and the stone comes back cracked. If no one goes to help at the net hall, twenty refugees die, including Odalie if she was there.
        </p>
        <p>
          If Odalie is dead, Nilo goes from one passerby to the next after the fighting, asking where his grandmother is, and finally puts the question to the character who told him about the escape. Give the player time to answer.
        </p>

        <BookHeading>Syllandil’s Bargain</BookHeading>
        <p>
          This scene replaces the previous two if the stone has already been hidden. Faced with an empty warehouse, Syllandil guesses that it was taken by the strangers who have been asking for the crate for three days. He posts his four soldiers in front of the burning net hall and sends a resident to fetch the characters. “Give me back the stone, and my men will help you open this door. Please, decide quickly.”
        </p>
        <p>
          Syllandil is sincere and takes offense if accused of wanting to burn the refugees alive. If reminded of Vaelion’s promise, he replies that the shot was aimed at the gate and that he wishes to make amends for the mistake.
        </p>
        <p>
          If the characters hand over the stone, he keeps his word and all forty refugees are saved. His longboat then capsizes in the harbor mouth, and the stone is returned that same evening, cracked.
        </p>
        <p>
          If they attack him or try to force their way past, his soldiers fight, then flee after their second loss or once he has lost half his Health. The stone remains hidden and intact. The net hall must still be opened, as described in “Saving the Refugees.” The last assault takes place nearby, and the characters can take part in it.
        </p>
        <p>
          If they give him a false crate, Syllandil places his hand on the lid, feels no vibration, and sees through the trick. Part of the roof collapses at the same moment. The characters can now only give up the stone or fight.
        </p>
        <p>
          If they refuse and walk away, Syllandil eventually has the net hall opened anyway, but he waits too long. Twenty refugees survive. If Odalie was inside, she dies.
        </p>
        <p>
          When Cassian commands the thieves, he reluctantly offers the same bargain, to save his companions and himself from the gallows. A promise of shelter and a DC 14 Speech roll persuade him to change sides, as described in “Recovering the Stone.”
        </p>

        <BookHeading>The Shard</BookHeading>
        <p>
          The shard is the small blue crystal discovered in scenario 6. It serves as the key to a machine on Masser and is essential to the end of the campaign. If the party lost it in scenario 7, it is always recovered here. Otherwise, ignore this section.
        </p>
        <p>
          Two pieces of aetherium vibrate when they are close to each other, and the leader of the thieves used the shard to locate the stone. He wears it around his neck in an open lead case. The case falls off during a fight with him, or is fished out along with the crate if the longboat sank near the dock. Cassian returns it of his own accord if he changes sides. In all other cases, Nilo picks it up on the dock after the battle and brings it to his favorite character.
        </p>
      </BookSection>

      <BookSection title="6. The Last Assault">
        <p>
          If the gate has been taken, or if the whole party spent the battle on the breakwater, go directly to “The Storm.”
        </p>
        <ALire>
          <p>
            The wind rises suddenly. Shutters bang throughout the district, and waves begin to heave in the harbor. Out at sea, the leading ships are turning toward open water.
          </p>
          <p>
            On the beach, the soldiers look back at their longboats. One officer still marches toward the gate, sword in hand, and climbs onto the charred cart. Two men follow him.
          </p>
        </ALire>
        <p>
          Dalia points out to sea. “Look, their ships are leaving! One more assault and it’s over!” If Josse is still there, he is the first to climb onto the sacks.
        </p>
        <p>
          The characters at the gate, including those returning from the net hall, face the officer and his two soldiers. Once he has lost half his Health, the officer salutes his opponents and withdraws, and the gate is saved. If the characters are defeated or flee, the gate falls, and Olvar dies defending it.
        </p>
        <p>
          If no character is available, the squad fights alone and loses 2 Morale. If it has at least 1 Morale left, Dalia drives the officer back and the gate is saved. At 0, the enemy enters the harbor and Olvar is killed.
        </p>

        <BookHeading>The Storm</BookHeading>
        <p>
          Waves crash over the breakwater, and the fleet heads out to sea, abandoning the soldiers it had landed. If the gate was taken, these soldiers occupy the dock and honor Vaelion’s promise: no unarmed resident is mistreated. Otherwise, they remain on the beach. In either case, left without ships, they surrender to Serena’s regiment that same evening.
        </p>

        <BookHeading>If the Characters Are Defeated</BookHeading>
        <p>
          If the whole party is defeated during the scenario, the Thalmor capture the characters for questioning. They regain consciousness in the hold of a ship, their wrists bound and their feet in water. Their belongings have been thrown down near them, along with a casket containing the shard. The crate has slid against the hull. If the characters had hidden the stone, the soldiers eventually found it.
        </p>
        <p>
          Ask the players which character breaks free first and how. Any reasonable idea works, and that character then unties the others. The ship then strikes a rock and quickly fills with water. The stone takes two people to carry, and each character must abandon one item of their choice to fit through the breach. The party returns to Anvil on foot, along the coast, with the shard and a cracked stone.
        </p>
        <p>
          The battle has ended without them. If the last assault had not yet taken place, the squad fought it alone, as described above. If the net hall was still closed, twenty refugees have died, including Odalie if she was there.
        </p>
      </BookSection>

      <BookSection title="7. The Chapel of Dibella">
        <p>
          In the evening, the wounded are gathered behind the city walls in the chapel of Dibella, the goddess of beauty and love. The crate is there too, brought by the party or by the fishermen who recovered it. Allow at least half an hour of play for this scene.
        </p>
        <ALire>
          <p>
            Rain hammers on the chapel roof. The pews have been pushed back against the walls, and the wounded fill the entire nave. One priestess is cutting bandages from the embroidered altar cloth. Another washes the faces of the dead and combs their hair.
          </p>
          <p>
            In a corner, the candlesticks standing near a crate rattle without stopping. Horses come to a halt outside. A tall woman with gray hair enters, her red cloak soaked through, and kneels beside each of the wounded in turn.
          </p>
        </ALire>
        <p>
          Before the newcomer speaks to the party, let the characters find the townspeople they know. Nilo, leaning against Odalie, asks for the end of the escape story. If his grandmother is dead, he is sitting alone near the crate with the bread basket on his lap. If Berthe survived, she is looking for someone to light her oven before dawn.
        </p>

        <BookHeading>Legate Serena</BookHeading>
        <p>
          <Pnj slug="legate-serena-aquilios">Legate Serena Aquilios</Pnj> has marched all day with her regiment and arrives after the battle. She asks for the number of dead. Olvar has counted sixty-one, and the search continues. If he was killed, Dalia answers in his place.
        </p>
        <p>
          Serena then gives the party a paper taken from an enemy officer. Caeso has written the translation in the margin.
        </p>
        <RuleBox title="The Officer’s Orders" label="Handout">
          <p>
            “Take all the aetherium. Capture the scholars alive. Recover the Dwemer tablets. Hold the Empire here until the assembly is complete, on the coast of Alinor.”
          </p>
        </RuleBox>
        <p>
          Let the players interpret the last line. The purchase list from scenario 1 can help them. It records hundreds of parts made by the Dwemer, a vanished people of engineers, and delivered near Alinor. If they realize that the attack was a diversion, Serena confirms it. Otherwise, she puts the question to them. “They sent twenty-five ships. Five thieves were enough. Why the others?” She does not know what machine is being assembled there.
        </p>
        <p>
          She does know, however, that the Council in the capital wants to keep the stone. The order is already on its way and will arrive around noon the next day. She therefore urges the characters to leave with the crate at dawn. In return, Caeso will move into the bastion, hire the workers, and report to her on everything that happens there. The secretary learns this at the same time as the party. “Excuse me. Will my room have a window?”
        </p>

        <BookHeading>The Arrest Warrant</BookHeading>
        <p>
          Serena has come to arrest the characters if they turned down every ally in scenario 8, or if they gave Vedran, the envoy from Morrowind, a copy of the Dwemer journal without her consent. She shows them the warrant, then puts it away. Tonight, a ship is more useful to her than a trial, but she makes no guarantees about what comes next. The stone and Caeso still leave with the party. If Serena was the characters’ ally, that alliance is broken, and her signature will be of no help to them in scenario 11.
        </p>

        <BookHeading>Treasure</BookHeading>
        <p>
          If Olvar survived, he finally asks the characters what is in the crate. Whatever they answer, he writes out an order for them in the name of the Legion and leaves the purpose of the request blank. In scenario 11, this document grants a +2 bonus with Hestor Valens, the keeper of a military depot.
        </p>
      </BookSection>

      <Adversaires
        liste={[
          { nom: 'Thalmor Soldier', nombre: '2 to 4', sante: 12, garde: 12, attaque: 13, degats: '1d8', note: 'Two per ballista, three after the alarm, four with the thieves, two in the last assault. Targets the character giving the orders first.' },
          { nom: 'Battlemage', nombre: '1 on the breakwater', sante: 12, garde: 13, attaque: 14, degats: '1d10', note: 'Keeps at a distance and attacks through the smoke.' },
          { nom: 'Thalmor Officer', nombre: '1 in the last assault', sante: 22, garde: 14, attaque: 14, degats: '1d8', note: 'Two attacks per round. Withdraws at half Health. Use the same statistics for Syllandil and Cassian.' }
        ]}
      />

      <BookSection title="Conclusion">
        <p>
          Before the party leaves, each player chooses one person to whom their character says goodbye. If the party promised shelter to Cassian’s companions, they take their places in Caeso’s wagon. Cassian stays in Anvil to reinforce the squad. Then read or paraphrase the following text.
        </p>
        <ALire>
          <p>
            The wagon leaves Anvil at daybreak in a light rain. At the edge of the city, water streams down the face of the great mermaid. A wheel sinks into the mud at her feet, and the crate hums softly beneath its tarpaulin.
          </p>
        </ALire>
        <p>
          A dockworker greets the statue by the name the characters gave it, then helps them free the wheel. The scenario ends on the road east.
        </p>
        <p>
          During the battle, the High Elves fitted the last part of the Numidium, and it has begun to walk. Say nothing of this to the players. Their characters will encounter the giant three days later, in scenario 10.
        </p>

        <BookHeading>Advancement</BookHeading>
        <p>
          Each character gains +1 in a skill they used during this scenario.
        </p>

        <BookHeading>Consequences</BookHeading>
        <p>
          Write down the events that took place during the game. The following table lists their effects on the rest of the campaign.
        </p>
        <Bilan
          lignes={[
            { fait: 'The aetherium stone is intact.', change: 'It becomes the heart of the ship and carries it without a fault.', quand: 'Scenario 11' },
            { fait: 'The stone is cracked.', change: 'The ship takes a fault.', quand: 'Scenario 11' },
            { fait: 'The party recovered the shard it lost in scenario 7.', change: 'It once again holds the key to the machine on Masser.', quand: 'Scenario 14' },
            { fait: 'All forty refugees were saved.', change: 'Odalie and Nilo are alive, and the whole port knows the characters’ names.', quand: 'Scenario 15' },
            { fait: 'Thirty-six refugees were saved.', change: 'Odalie and Nilo are alive, but four of their neighbors are dead.', quand: 'Scenario 15' },
            { fait: 'Twenty refugees died.', change: 'Odalie is dead, unless a character escorted her to the city walls. If she is dead, Dalia takes Nilo in, or a neighbor does if Dalia is dead. Some of the port’s people resent the characters.', quand: 'Scenario 15' },
            { fait: 'The harbor gate held.', change: 'Olvar is alive. His written order grants a +2 bonus with Hestor Valens, the keeper of the depot.', quand: 'Scenario 11' },
            { fait: 'The harbor gate was taken.', change: 'Olvar is dead, and the party does not have his written order.', quand: 'Scenario 11' },
            { fait: 'The party promised shelter to Tomas and Linneve.', change: 'They move into the bastion, or whichever of them survived does. Cassian remains a friend, and the debt owed to him from scenario 7 is cleared.', quand: 'Scenarios 11 and 15' },
            { fait: 'Cassian commanded the thieves to the end.', change: 'If he survived, he disappears with his companions and returns only in the epilogue of scenario 15.' },
            { fait: 'Serena let the stone go.', change: 'Caeso lives at the bastion, hires the workers, and speaks on the Legate’s behalf.', quand: 'Scenarios 10 and 11' },
            { fait: 'Serena had an arrest warrant.', change: 'Any alliance with her is broken, and her signature no longer helps the party.', quand: 'Scenario 11' },
            { fait: 'The party read the officer’s orders.', change: 'It knows that the war is concealing the assembly of a machine near Alinor.', quand: 'Scenario 10' }
          ]}
        />
      </BookSection>
    </ScenarioPage>
  )
}
