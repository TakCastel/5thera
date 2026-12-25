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

export const metadata: Metadata = { title: 'The Brass Colossus Walks' }

export default function Page() {
  return (
    <ScenarioPage id="act-iii/the-rumor-of-walk-brass">
      <BookSection title="Introduction">
        <p>
          The characters leave Anvil, the port they defended against the High Elves in scenario 9. They are bringing a large aetherium stone back to the bastion, the fortress where the flying ship that will carry them to Masser, the great red moon, is being repaired in secret. On the way, they get their first sight of the metal giant that the Thalmor have rebuilt.
        </p>
        <p>
          This encounter throws the night they spend at an inn into confusion: it unfolds in two ways at once. Half the party sees a courier named Livia die, while the other half plays cards with her until dawn, and the characters must decide together which of these two nights the world will keep. Once at the bastion, they discover what stops the giant, learn why they have to leave within three weeks, and secure command of the ship from their allies.
        </p>

        <BookHeading>Background</BookHeading>
        <p>
          The giant is the Numidium, a weapon built by the Dwemer, a people of engineers who vanished thousands of years ago. Tiber Septim, the founder of the Empire, used it to conquer the High Elves, whose capital, Alinor, fell in less than an hour. After his death, the Empire made him a god, Talos. The Thalmor, the faction that rules the High Elves, forbid the worship of that god, yet they have just rebuilt his weapon outside the very city it once defeated.
        </p>
        <p>
          Archmage Vaelion Sul, the main villain of the campaign, directed the work. The last part was fitted three days ago, during the battle of Anvil. Since then, the Numidium has been walking on its own toward the Imperial City, the capital of the Empire. It advances, disappears, and reappears farther on, and it will take several weeks to arrive.
        </p>
        <p>
          Wherever it goes, a single day can unfold in several ways at once. This campaign calls the phenomenon a <strong>warp</strong>. Two centuries ago, the giant’s awakening near the Iliac Bay, in the west of the continent, allowed several enemy kingdoms to win the same war. The Numidium came out of it in pieces, each one trapped in a different version of history. The Thalmor have brought the pieces together, and the warps have begun again.
        </p>
        <p>
          Vaelion intends to use this disorder to replace the history of the world with another, one in which the Empire does not exist. To do so he needs a second machine, a very ancient one, hidden on Masser. The characters learn of this machine in the course of this scenario, but they won’t discover the archmage’s full plan until scenario 13.
        </p>
      </BookSection>

      <BookSection title="Running the Adventure">
        <p>
          Go back to your notes from scenario 8. You will need the name and details the players gave the bastion, the list of allies with whom they made an agreement, and the promises made to each one. Have a deck of cards ready as well, along with a place where you can talk to some of the players without the others hearing.
        </p>

        <RuleBox title="The Two Nights at the Inn" label="Rule">
          <p>
            In areas 1 to 3, all the characters spend the same night in the same place, but that night unfolds in two ways. In one, the courier Livia drowns. In the other, she plays cards until morning. No one dreamed any of it: both versions are true until the party chooses one of them. The sequence is played in four stages.
          </p>
          <ol className="mb-4 list-decimal space-y-2 pl-6">
            <li><strong>The evening (area 1).</strong> All the players are together. The characters meet Livia, then see the giant cross the river. Up to this point, everyone has the same memories.</li>
            <li><strong>The two nights (area 2).</strong> Split the players into two halves. The first half lives through the night of the river, in which Livia entrusts them with her letter and then drowns. The second lives through the night of the cards, in which Livia survives but loses that letter. Neither half knows what the other experienced.</li>
            <li><strong>The morning (area 3).</strong> Bring the players back together. Their characters compare memories and find that they contradict each other.</li>
            <li><strong>The choice (area 3).</strong> The party decides together which night took place. The other is erased, along with everything in it. Only the characters remember that there were two.</li>
          </ol>
          <p>
            The party can keep Livia or the letter she was carrying, never both.
          </p>
        </RuleBox>

        <RuleBox title="The Bastion Clock" label="Rule">
          <p>
            A Thalmor army has landed in Cyrodiil, the province where the bastion is hidden, and is searching for the ship. Its progress is tracked on a clock with eight segments, which you draw in front of the players when they learn that this army exists (area 3). Mark a segment each time the party loses time or leaves the enemy a trail to follow. When the eighth is marked, the army finds the bastion, and the ship will have to take off under a hail of arrows.
          </p>
          <p>
            If a ruse allows the party to clear a segment while the clock is empty, make a note of it: the party won’t mark the next segment that comes due.
          </p>
          <p>
            The clock can’t go above 2 segments during this scenario, because scenario 11 alone costs at least five. If the characters would have to mark a third, write down “exhausted workers” instead: the party will take a -2 penalty on its first roll against the sabotage in scenario 11. This penalty applies only once, however many segments were avoided.
          </p>
        </RuleBox>

        <RuleBox title="Successes and Failures" label="Rule">
          <p>
            A roll is a failure only if it misses the DC by 5 or more. If it misses by 1 to 4, the action succeeds, but with a minor complication of your choice. The route calculation in area 8 is an exception. In this scenario, a failure costs a segment only when the text says so. Full details are in <Link href="/regles">the rules</Link>.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="1. The Inn by the Bridge">
        <p>
          The party has been traveling for three days, with the aetherium stone hidden under a tarp in the back of its wagon. Whole families are fleeing the coast along the same road. Shortly before nightfall, the characters come across a farming couple standing in front of the ruins of their barn. The woman says that a giant trampled it with their two cows inside. Yet her husband is carrying a pail of milk, still warm, and says he has just finished milking them. Both are sincere. This is a first warp, which the characters have no way of understanding yet.
        </p>
        <p>
          The wagon then crosses an old stone bridge over a river swollen by rain. The inn where the party stops for the night stands just past the bridge, on the east bank.
        </p>

        <BookHeading>Livia</BookHeading>
        <p>
          Livia Cento, a tall redhead of twenty-eight, is a courier for the Legion, the Empire’s army. She sleeps in a different inn every night and is always looking for company at cards. She sits down at the characters’ table and deals without waiting for them to agree. She cheats badly, hands back her extra cards when she is caught, and always demands a rematch.
        </p>
        <p>
          As the game goes on, Livia asks the characters where they come from and whether they have children. Her daughter Junia, who is four, lives with her grandmother in Skingrad and didn’t recognize Livia on her last visit. In her satchel, Livia is carrying a letter that she has to deliver in that city the following evening. If she arrives on time, the Legion will give her a post there, and she will finally be able to live with her daughter. “At four, they get used to a person quickly, don’t you think?”
        </p>
        <p>
          If you have a deck of cards, play two or three hands with the players. Give this encounter all the time it needs, because the choice in area 3 depends on the party’s attachment to Livia.
        </p>

        <BookHeading>The Giant Passes</BookHeading>
        <p>
          A jolt from the ground interrupts the game. Glasses slide across the table, and all the customers rush outside, Livia and the characters among them. Read or paraphrase the following text.
        </p>
        <ALire>
          <p>
            The rain has stopped. Mist covers the river, and a family is crossing the bridge toward you, pushing a handcart. Another jolt shakes the bank and lifts the wheels off the paving stones.
          </p>
          <p>
            Beside the bridge, the water is boiling around a metal foot as big as the inn. Far above you, the mist tears open to reveal a knee the size of a bell tower.
          </p>
          <p>
            The knee begins to bend. To the west, the clouds draw back from a crescent of red moon, and the giant stops moving. All you can hear is water streaming down the metal. Then a cloud covers the moon, and the grinding starts again.
          </p>
        </ALire>
        <Plan id="act-iii/the-rumor-of-walk-brass" cle="pont" />
        <p>
          It was the light of Masser that brought the Numidium to a halt. This clue will matter in area 7, but don’t draw the players’ attention to it. Ask each of them what their character does.
        </p>
        <p>
          If a character runs toward the family, Livia dashes after them. If no one moves, she goes alone. No roll is needed. The mist closes in, and what happens next is described in area 2.
        </p>
        <p>
          A character who approaches the giant must succeed on a DC 15 Composure roll each round. On a success, they reach the foot, whose metal is so cold that their sleeve sticks to it and the water around it freezes. Then the mist returns, and their hand meets nothing but air. On a failure, they find themselves alone on a riverbank where neither the bridge nor the inn exists, in another version of the night. They return as soon as a companion shouts their name.
        </p>
        <p>
          There is no point in attacking. Arrows and spells pass through nothing but mist, because the giant has already reappeared farther away. In any case, no weapon can wound it, so it has neither Health nor Guard. Characters who stayed outside the inn hear screams, breaking stone, then one last footstep, much more distant than the others.
        </p>
      </BookSection>

      <BookSection title="2. The Two Nights">
        <p>
          Stop the scene on that last footstep, because this is where the night splits in two. Divide the players into two halves. Take the first half aside and play out the night of the river with them, while the second half carries on with the card game at the table. After about five minutes, switch the two halves and play out the night of the cards with the second.
        </p>
        <p>
          Before you begin, tell each half: “This is what happens to you tonight. Don’t talk about it with the others until breakfast.” If a player asks where the other characters are, answer that they went up to bed after the giant passed. This is true in both nights.
        </p>
        <p>
          The following table sets the two versions side by side. In the middle of the night, the sounds of each one can be heard in the other.
        </p>
        <div className="table-wrap">
          <table className="stat-table">
            <thead>
              <tr>
                <th>Moment</th>
                <th>The Night of the River</th>
                <th>The Night of the Cards</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>The bridge collapses</strong></td>
                <td>Livia brings the family back to the inn’s side of the river, then falls with the bridge.</td>
                <td>The family backs away in time and stays on the far bank. Livia returns to the inn.</td>
              </tr>
              <tr>
                <td><strong>The letter</strong></td>
                <td>Livia has entrusted it to a character.</td>
                <td>It fell out of her open satchel on the riverbank. Livia doesn’t notice.</td>
              </tr>
              <tr>
                <td><strong>Middle of the night</strong></td>
                <td>From outside, the characters hear laughter and card playing in the inn. The room is empty.</td>
                <td>From inside the inn, the characters hear people calling for Livia by the river. The bank is deserted.</td>
              </tr>
              <tr>
                <td><strong>Dawn</strong></td>
                <td>The characters find one of Livia’s boots.</td>
                <td>Livia goes up to bed after losing four septims.</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          A character who ran toward the bridge in area 1 has a part to play whichever half they are in. In the night of the river, they carry one of the two children to the bank themselves, and Livia takes only the other. Adjust the read-aloud text accordingly. In the night of the cards, it is their shout that makes the family turn back.
        </p>

        <BookHeading>The Night of the River</BookHeading>
        <p>Read or paraphrase the following text to the first half of the players.</p>
        <ALire>
          <p>
            The bridge cracks, and the family is trapped in the middle. Livia holds out a letter to one of you. “Keep it dry. I’ll be back for it.” She returns with a child under each arm, goes back for their mother, and pushes her to the bank. Then the stones give way beneath her feet, and the river carries her off.
          </p>
        </ALire>
        <p>
          Choose the character who received the letter and ask the player to write it on their character sheet. The mother and her children are taken to a room at the inn. The characters spend the rest of the night searching for Livia along the river by lantern light. Ask each of them how they go about it.
        </p>
        <p>
          In the middle of the night, the windows of the inn light up behind them. They hear laughter, and cards being slapped down on a table. If they push the door open, the room is empty, the fire has been out for a long time, and their companions are asleep upstairs. At dawn, they find one of the courier’s boots in the reeds.
        </p>

        <BookHeading>The Night of the Cards</BookHeading>
        <p>Read or paraphrase the following text to the second half of the players.</p>
        <ALire>
          <p>
            The bridge goes down all at once, but the family has had time to back away. A lantern waves on the far bank to let you know that everyone is safe. Livia, who had run to the water’s edge, comes back soaked, her satchel hanging open. She orders mulled wine and deals the cards again.
          </p>
        </ALire>
        <p>
          In the middle of the night, voices call out to Livia from the river. She opens the window and answers, but the voices go on calling as if they couldn’t hear her, and there is no light to be seen outside. The voices then move away along the bank. The characters recognize them as those of their companions, whom they believe to be in bed upstairs. If one of them goes up to check, they find them asleep.
        </p>
        <p>
          Ask the players which of their characters won the most, and what Livia told them about her daughter. She keeps losing until dawn, then goes up to bed owing them four septims, the gold coins of the Empire.
        </p>
      </BookSection>

      <BookSection title="3. Breakfast">
        <p>
          Bring all the players back together. Their characters meet in the common room of the inn in the morning, and each knows only the night they lived through. Some are certain that Livia drowned. The others have just spent the night playing cards with her. Ask them what they talk about, and let them find out for themselves that their memories conflict, without telling anyone that they are right.
        </p>
        <p>
          If they look for evidence, they find it for both versions. The mother and her children are asleep in a room upstairs, while the same family can be seen from the window, repairing its handcart on the far bank. Only the traces of the giant are common to both nights: its foot has left a hole the size of a pond in the riverbank, and one arch of the collapsed bridge is locked in a block of ice.
        </p>

        <BookHeading>Livia Returns</BookHeading>
        <p>
          When the discussion runs down, ask the character who received the letter to check their pocket. The paper is there, still damp. At the same moment, Livia comes down the stairs, very much alive, with her empty satchel in her hand. “I can’t find my letter. Did one of you take it?”
        </p>
        <p>
          Each character makes a DC 13 Composure roll. On a failure, they start shaking and take a -2 penalty on all their rolls until a companion calms them by bringing up a shared memory, such as the escape from Fort Breakstone. Ask for the same roll at each new warp, in this scenario and the ones that follow.
        </p>
        <p>
          Livia comes from the night of the cards, and the letter from the night of the river. They can’t go on existing together. When Livia reaches for the paper, the ink fades. When she steps back, the words return. If a character reads the text aloud, she is the one who fades, until the banister can be seen through her shoulder.
        </p>
        <p>
          As she listens to the characters, Livia realizes that she may have drowned. All she remembers is the card game, and she begs them to tell her that hers is the right night.
        </p>

        <BookHeading>What the Letter Says</BookHeading>
        <p>
          The letter is a report from an Imperial scout. A Thalmor army has landed in Cyrodiil and is searching for the characters’ ship. The scout recorded the roads this army is going to search, then died in Livia’s arms after handing her the paper. No one else knows these roads. Livia hadn’t read the report and learns what it says at the same time as the party. Introduce the bastion clock to the players now, so that they can judge what the document is worth.
        </p>

        <BookHeading>Choosing a Night</BookHeading>
        <p>
          Explain the rule clearly to the players, for example in these words: “Both nights took place. The world will keep the one you all tell the same way. The other will disappear, and either Livia or the letter will go with it.”
        </p>
        <p>
          If they ask Livia what she thinks, she answers that she wants to see her daughter that evening. Then she thinks back to the roads listed in the letter and asks them how many people live in their hideout.
        </p>
        <p>
          <strong>The party tells the night of the river.</strong> Livia disappears, and the innkeeper remembers searching for her all night with the characters. The letter remains legible. It allows the party to lay false trails in the army’s path, and the clock now has nine segments instead of eight.
        </p>
        <p>
          <strong>The party tells the night of the cards.</strong> The letter becomes a blank sheet of paper. Livia survives, pays her four septims, and leaves to join Junia. With nothing left to deliver, she loses the post she was promised, and she will come to work at the bastion in scenario 11. Her presence gives the party courage: once per scenario, one character can reroll a failed Composure roll against a warp.
        </p>
        <p>
          <strong>The party can’t agree.</strong> At noon, the world decides for them. The letter fades away, and you roll a die for Livia. On an even result, she disappears, and all the witnesses remember her drowning. On an odd result, she survives, but keeps the memory of going under. She goes home to Skingrad without saying goodbye to the characters and won’t join them at the bastion. In both cases, the party gains neither the ninth segment nor the reroll.
        </p>
        <p>
          Whatever the outcome, each character remembers the night they lived through, even if it has just been erased. The innkeeper and the other witnesses now know only the night that was kept, and only one of the two families still exists.
        </p>
        <p>
          The players will probably try to keep both Livia and the letter. A copy fades at the same time as the original, and roads learned by heart grow confused in everyone’s memory as soon as the color returns to Livia’s face. A third night, invented to make everything come out right, has no effect, because no one lived through it. Let them try two or three solutions before you insist on a decision.
        </p>
        <p>
          If Livia is dead and the characters visit her family in Skingrad, Junia opens the door to them. Her grandmother has set the table for three and asks whether they passed her daughter on the road.
        </p>

        <RuleBox title="Where the Visions Come From" label="Strange event">
          <p>
            The visions in earlier scenarios have the same cause as this double night. Each time the Thalmor tested the Numidium, another version of the world became visible for a moment. This explains Fort Breakstone standing intact in the middle of the fire, the boot print, the story promised to Joss, the flour on the barber’s coins, and the bowl with the blue fish. If a player makes the connection, let them explain it to the others, then confirm it.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="4. The Skingrad Road">
        <p>
          Skingrad is a day’s travel from the inn, among hills covered with vineyards. Two wines have competed for the town’s customers for two centuries, that of the Surilie Brothers and that of Tamika, and the families who serve one refuse to serve the other. The bastion is four days’ travel beyond the town.
        </p>
        <p>
          The <Pnj slug="agent-vaelor">spy Vaelor</Pnj>, a young High Elf of impeccable manners, has been tracking the party for the Thalmor since act II. He has paid a peddler, a nun, and a stable boy to take turns following the wagon to the bastion’s door. If Vaelor died in act II, a successor has taken over his name, his notes, and his manners. Play him the same way until the end of the campaign.
        </p>
        <p>
          Ask the characters for a DC 13 Perception roll, with a +2 bonus if the spy Silene is their ally, since she knows Vaelor’s methods. On a success, they notice that the same nun is passing them for the third time without a speck of dust on her robe, and then they spot her two accomplices. On a failure, the spies follow the wagon to its destination. Vaelor then knows where the bastion is, and the party marks 1 segment. In that case, go to area 6.
        </p>

        <BookHeading>Getting Rid of the Spies</BookHeading>
        <p>
          The characters can lose their pursuers in the vineyards without a roll. A winegrower hides their wagon in his press house and sets his dogs on the three strangers. The party gets away safely, but doesn’t find out who was employing them.
        </p>
        <p>
          The party can also lead them to a false hideout, such as a ruined fort where one of the characters gives orders to imaginary carpenters. A DC 13 Speech or Illusion roll is enough to fool them. The army will go and search the ruins, and the party clears 1 segment. On a failure, the nun sees through the ruse. Losing the spies then takes a two-day detour, which costs 1 segment.
        </p>
        <p>
          If the characters go after the peddler, his accomplices run away. The man is deep in debt and soon confesses that he is supposed to leave a note that evening, giving the party’s position, in the offering box of a chapel in Skingrad (area 5). His employer will come for it during the night. If the peddler is killed, the characters find the note and the name of the chapel on his body.
        </p>
      </BookSection>

      <BookSection title="5. The Chapel of Zenithar">
        <p>
          This small chapel is dedicated to Zenithar, the god of work and commerce. It has a single door, two rows of benches, and columns wide enough to hide the whole party. Near the altar is an offering box where the winegrowers leave a coin before each harvest to protect themselves from hail.
        </p>
        <Plan id="act-iii/the-rumor-of-walk-brass" cle="chapelle" />
        <p>
          The characters can replace the peddler’s note with a false one and leave at once. Vaelor will spend several weeks looking for their trail in the north, with no effect on the clock. They can also wait for the spy in the dark, behind the columns.
        </p>

        <BookHeading>Vaelor’s Bargain</BookHeading>
        <p>
          Vaelor arrives after midnight, leaves two soldiers in the street, and comes in alone to open the offering box. When he sees the characters, he puts the winegrowers’ coins back in place, sits down on a bench, and offers them a trade. If they tell him where their ship is, he will reveal the two roads the army is closing this month, one of which is used by their lumber wagons.
        </p>
        <p>
          The characters may be surprised that he would betray his own side. “The generals want to burn your ship. My master just wants to know where it is.”
        </p>
        <p>
          <strong>Accept.</strong> If the characters reveal the location of the bastion, Vaelor gives them the two roads. The information is accurate, and the wagons will go another way. The party clears 1 segment, but Vaelor now knows where the bastion is.
        </p>
        <p>
          <strong>Lie.</strong> Giving a false location requires a DC 15 Speech roll. On a success, Vaelor hands over his two roads and will take several weeks to discover the deception. The party clears 1 segment. On a failure, he compliments the characters on their lie and leaves without revealing anything.
        </p>
        <p>
          <strong>Refuse.</strong> Vaelor wishes them a safe journey and leaves the chapel.
        </p>
        <p>
          <strong>Attack.</strong> Taking Vaelor by surprise requires a DC 14 Stealth roll. On a failure, he has heard the characters, and his two soldiers are already blocking the street when the fight begins. In either case, he flees the first time he is hit, abandoning his satchel. If the characters block the door, he fights to the end. Whether he is killed or handed over to the Skingrad guards, he admits nothing, and the Thalmor will replace him with another spy of the same name who is just as well informed.
        </p>

        <BookHeading>Treasure</BookHeading>
        <p>
          Vaelor’s satchel contains an unsigned note in handwriting that slants to the left: “I have been hired. I leave for the work site this week in a covered wagon, and I won’t see the road.” The characters therefore know that an accomplice of Vaelor’s is about to get inside the bastion. This note gives them a +2 bonus on their first roll against the sabotage in scenario 11.
        </p>

        <RuleBox title="Vaelor’s Orders" label="Secret">
          <p>
            Write down whether Vaelor knows the location of the bastion, either through his spies or from the characters themselves. Area 10 depends on it.
          </p>
          <p>
            Even if he does know, he passes only vague directions on to the generals, on the orders of Archmage Vaelion. The characters have the small crystal that controls the machine on Masser. Vaelion prefers to let them carry it to the moon and seize it there. All he asks is that their ship be badly repaired, so that they can’t come back.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="6. Arrival at the Bastion">
        <p>
          The characters reach the bastion after four days on the road. The courtyard was deserted when they left. It now holds a working forge and a crowd of workers, who greet them by name. Remind the players of the name of their fortress and the details they invented in scenario 8, then show them the map.
        </p>
        <Plan id="act-iii/the-rumor-of-walk-brass" cle="bastion" />
        <p>
          <Pnj slug="aide-caeso-vibius">Caeso Vibius</Pnj>, Legate Serena’s secretary, went on ahead in his own wagon to hire the workers. He is usually shy and quick to apologize, but this time he can’t keep still. “Sorry, I know you’ve only just arrived. But you really have to see this.” The artificers have measured the Dwemer wreck from Lake Rumare twice, and it is indeed the ship described in the party’s documents. It was brought by night, in pieces, to the cellar of the bastion. Caeso takes the characters there at once, down the stairs from the common room.
        </p>
        <p>
          If Tomas and Linneve, the mercenary Cassian’s protégés, were invited to the bastion, they arrived with Caeso. The characters see them in the courtyard, trying to get a mule to move. If only one of the two survived, that one is in the stable.
        </p>

        <BookHeading>The Ship</BookHeading>
        <p>
          The workers call this cellar the dry dock. The Dwemer hull hangs there on chains, full of holes and caked with dried mud. Everyone stops work to hear what the owners think. Ask each player what their character examines first.
        </p>
        <p>
          The party’s two blue stones are then put somewhere safe. Remind the players of the difference between them. The large one, brought back from Anvil, will be placed at the center of the ship to make it fly. The small one, found in the ruin in scenario 6, is called <strong>the shard</strong>. It opens something on Masser, but no one knows what yet. Caeso locks it in a lead casket at the back of the dry dock and keeps the key.
        </p>

        <BookHeading>Irius Quill</BookHeading>
        <p>
          <Pnj slug="mananaut-savant-irius-quill">Irius Quill</Pnj>, a thin, absentminded scholar, has been in charge of the work for a few days. He studies the Mananauts, the Empire’s lunar explorers of old, and has put up with his colleagues’ mockery for twenty years. He receives the characters in his office above the common room and takes the story of their double night seriously.
        </p>
        <p>
          When they have finished, he shows them two ledgers kept by a merchant of Sentinel two centuries ago, both covering the same month. In one, the man is ruined and sells his furniture. In the other, he is rich and marries off his daughter. The handwriting, the ink, and the wine stain on the cover are identical. According to Irius, the merchant lived through both months at once, a phenomenon that priests call a Dragon Break. At the time, a metal giant was walking through the region. It was called the Numidium, and it is what the characters saw.
        </p>
        <p>
          Help the players connect this revelation to scenario 1. The dossier that the Thalmor came to Fort Breakstone to recover, massacring the garrison in the process, contained a list of hundreds of Dwemer parts delivered to Alinor. Those parts were used to rebuild the giant.
        </p>
      </BookSection>

      <BookSection title="7. The Three Witnesses">
        <p>
          Irius thinks he understands what stops the Numidium, but he refuses to talk about it until his idea has been confirmed. Caeso’s wagons have picked up refugees on the roads, and three of them saw the giant up close. Irius asks the characters to question them in his place, for fear of influencing their answers.
        </p>
        <p>
          The solution is the light of Masser. The giant stops moving as soon as the red moon shines on it, and starts again as soon as the moon sets or is hidden. Each witness has seen this happen without understanding it.
        </p>
        <Plan id="act-iii/the-rumor-of-walk-brass" cle="salle" />
        <p>
          A lookout and a soldier are waiting in two small adjoining rooms, separated by a partition so thin that everything said in one can be heard in the other. The third witness is by the fireplace in the common room. Gaining the trust of the lookout or the soldier requires a DC 12 Speech or Restoration roll, made separately for each. On a failure, the witness breaks down and tells only the first part of their story. The other accounts are then enough to find the solution.
        </p>

        <BookHeading>The Lookout</BookHeading>
        <p>
          This old man manned a tower on the coast for forty years. He saw the giant standing in the sea on the same evening and at the same hour as the characters did, several days’ walk from the inn. Every step knocked his dishes to the floor, and he worked out that ten more would be enough to crush his tower.
        </p>
        <p>
          <strong>If the roll succeeds,</strong> he adds that the water suddenly turned red, and that he could see his hands and the buttons on his jacket as if it were broad daylight. He closed his eyes and waited for the next step, which never came.
        </p>

        <BookHeading>The Soldier</BookHeading>
        <p>
          This twenty-two-year-old legionary has a bandaged hand and sits facing the door. Her patrol met the giant under an overcast sky. After a flash of light, she thought she was freezing to death, while her comrade Rufio, right beside her, screamed that he was burning. She came to the following evening, between the feet of the Numidium.
        </p>
        <p>
          <strong>If the roll succeeds,</strong> she explains that the clouds had cleared by then and that the moon lit the ground well. It took her an hour to crawl away, and in all that time the giant didn’t move.
        </p>
        <p>
          Before the characters leave, she admits that she never went back to her regiment. The Legion hangs deserters, and Caeso has written down her name. “Tell him he heard it wrong, that I’m called something else. Please.” If the characters agree to cover for her, she takes a false name and works in the bastion’s kitchen, but Legate Serena will eventually find out, in scenario 15. If they report her to Caeso, two legionaries take her away. The lookout, who has heard everything through the partition, also left his post without orders. If he hasn’t talked yet, he now refuses to.
        </p>

        <BookHeading>Ra’zzir</BookHeading>
        <p>
          <Pnj slug="caravan-master-razzir">Ra’zzir</Pnj> is the Khajiit merchant the characters met at Leanwell in act I. He lost a wagon in his flight and is happy to tell his story, with no roll needed. The Khajiit, the cat-folk, worship the two moons, which determine the size and shape of their children. A century ago, the moons disappeared for two years, and Ra’zzir’s family went on praying to them every evening. The family still keeps a rule from that time: a prayer that has been started must be finished.
        </p>
        <p>
          Ra’zzir was praying to Masser, kneeling in the grass, when he saw the giant right next to him. Frightened as he was, he finished his long prayer, and the giant stayed still to the very end. “And then Masser went down behind the mountain, and the giant put its foot back down. Ra’zzir has never run so fast.” If Ra’zzir is dead or on bad terms with the party, his niece Zahrasha witnessed the same scene and tells the story in his place.
        </p>

        <BookHeading>Finding the Solution</BookHeading>
        <p>
          The players have the witnesses’ accounts and their own memory to work with. If they ask, read them the text of the giant’s passage again (area 1). Confirm their answer when one of them mentions the moon. If they don’t find it, Irius shares his theory, but he spends two days checking it before he will risk any lives, which costs 1 segment.
        </p>
      </BookSection>

      <BookSection title="8. Irius’s Office">
        <p>
          Irius gathers the characters in his office to explain the effect of the moon. He ties a string around his inkwell and gives the other end to the character who found the answer. The inkwell represents the world, and the character represents the moon, which holds it to a single history. The Numidium drags several histories along at once. When Masser shines on it, the moon holds it just as the string holds the inkwell, and it can no longer move forward. When Masser disappears, the giant is free to set off again.
        </p>
        <p>
          Checking his almanac, Irius discovers what this means. In three weeks, at the new moon, Masser will be invisible for three days. Ask the players what will happen then: the giant will walk without stopping, and nothing will stand in the way of its warps.
        </p>
        <p>
          A player may point out that the moons have already disappeared once, for two years, a period that Elder Scrolls fans know as the Void Nights. Irius replies that the Numidium was in pieces at the time, and that nothing was threatening the history of the world.
        </p>

        <BookHeading>The Machine on Masser</BookHeading>
        <p>
          Irius locks the door and takes out the journal of a Mananaut who came back from Masser. In it, the explorer describes a machine buried under the ash, older than the Dwemer, that controls the moons. While it sleeps, the moons hold the world by their own strength. If it were awakened, it would stop the giant on any night at all, and might even break it.
        </p>
        <p>
          The journal contains a life-size drawing of the key to this machine. Let the players recognize the shard. If a character asks Caeso to open the casket and brings back the crystal, it fits the drawing exactly. The journal calls the machine itself “the Lattice Key.” During play, simply call it “the machine,” so that the players don’t confuse it with the shard.
        </p>
        <p>
          Irius insists on raising one last point before the characters commit themselves. A page of the journal was torn out recently, just after the words “as for the price.” Using the machine therefore has a cost, and he doesn’t know what it is. He has also noticed that a stranger keeps borrowing the books he needs from the archives, always a week ahead of him. This is the work of spies serving Archmage Vaelion, but no one at the bastion can prove it. The party will learn the price only on the moon.
        </p>

        <BookHeading>Calculating the Route</BookHeading>
        <p>
          The journal makes it possible to locate the machine, but Irius has done the calculation three times and come up with three different craters. He is looking for a volunteer to check everything with him overnight, using the route engraved on the Dwemer tablet from scenario 6, or on a copy.
        </p>
        <p>
          The character makes a DC 14 Lore roll. The DC rises to 16 if the tablet is chipped or if the party no longer has it. If Councilor Daro is an ally, his old maps give a +2 bonus. Roll the die yourself and keep the result hidden, because a mistake will come to light only on arrival at Masser.
        </p>
        <p>
          If the roll succeeds, the right crater is identified, and the pilot will have a +2 bonus on their first roll in scenario 12. If the roll misses, even by a single point, the calculation is wrong. Tell the players that it looks right all the same. The ship will land too far from the machine, and the party will start scenario 13 with 5 air instead of 6.
        </p>
        <p>
          If no one volunteers, Irius picks one of the three craters at random. Apply the effects of a missed roll.
        </p>
      </BookSection>

      <BookSection title="9. The Council">
        <p>
          The following evening, the party’s allies gather for dinner around the big table in the common room. Only those with whom the characters made an agreement in scenario 8 are present. They have paid for the lumber and the workers, and they want to know who is being trusted with the ship. If the party turned down every agreement, the ally the players liked best, who has been helping them in secret, comes alone. This ally asks the Legate’s questions and demands the same guarantees.
        </p>
        <p>
          <Pnj slug="legate-serena-aquilios">Legate Serena Aquilios</Pnj>, a general of the Legion, leads the discussion. If she isn’t the party’s ally, she has sent a list of questions, which Caeso reads on her behalf. <Pnj slug="councilor-vicentius-daro">Councilor Daro</Pnj> hasn’t come. He has written to ask that the giant’s existence be kept from the people.
        </p>

        <BookHeading>Serena’s Questions</BookHeading>
        <p>
          The characters have all the answers. Ask the questions one at a time and let them speak. If they hesitate, Irius gives them a hint.
        </p>
        <ul className="mb-4 list-disc space-y-2 pl-6">
          <li><strong>Could the fleet destroy the work site at Alinor?</strong> It would serve no purpose, because the giant has already left.</li>
          <li><strong>Why not wait for the moon to return?</strong> The giant will walk for three days and three nights. It will multiply the night at the inn by a thousand, and the moon will no longer know which history to hold on to. If someone objects that Masser was also absent during the battle of Anvil, Irius replies that the Numidium had only just been completed and was still doing no more than appearing and disappearing.</li>
          <li><strong>When does the ship have to leave?</strong> According to the Dwemer engineers’ journal, the route to Masser opens on only one evening a month, when the small white moon passes in front of the large one. Irius has checked the date: it will be two days before the new moon, a little under three weeks from now.</li>
        </ul>

        <BookHeading>Command of the Ship</BookHeading>
        <p>
          Serena acknowledges the courage the characters showed at Anvil, but she intends to give the ship to one of her officers. The whole Empire depends on this voyage, and she wants people who obey orders. “I have good officers. Why would I give this ship to escaped prisoners?” Let each player present their character’s reason, then ask for a DC 14 Speech roll.
        </p>
        <p>
          On a success, Serena, or Caeso on her behalf, shakes the characters’ hands. All the allies stay, and the ship is theirs. On a failure, the party keeps command, but the most worried ally threatens to call back their workers. This ally gives in if the characters promise the outcome they want for the machine (see “The Future of the Machine”). Otherwise, the ally leaves, and the party marks 1 segment.
        </p>
        <p>
          If the ally who leaves is the owner of the bastion, they let the party keep the building and take only their workers. In that case, don’t mark the segment until the start of scenario 11.
        </p>

        <BookHeading>Sending the Fleet Against Alinor</BookHeading>
        <p>
          The characters can ask Serena to launch her fleet against the High Elves’ capital. If she isn’t there, a rider takes their request to her. This attack won’t stop the giant, but the army searching for the bastion will go home to defend Alinor, and no one will shoot at the ship when it takes off, even if the clock is full. Warn the players before they decide: several hundred sailors will die in it.
        </p>
        <p>
          The preparations take time. Mark segments until the clock stands at 2. If it already stood at 2, craftspeople from the bastion sail with the fleet, and the ship will begin scenario 11 with a fault.
        </p>

        <BookHeading>If the Characters Refuse the Voyage</BookHeading>
        <p>
          Serena sends her legions against the giant. Two days later, a rider reports that the soldiers spent a whole morning striking at mist, and that half the survivors remember being dead. The party marks 1 segment, and the discussion resumes. If the characters refuse a second time, warn the players that this decision ends the campaign. If they stand by it, go to the ending titled “Dawn Without an Answer” in scenario 15.
        </p>

        <BookHeading>The Future of the Machine</BookHeading>
        <p>
          Irius points out that the characters chose between two nights at the inn, and that the machine would allow the same choice to be made for the entire world. Each ally present immediately asks them for a promise.
        </p>
        <RuleBox title="What the Allies Want" label="Rule">
          <p>
            <strong>Serena</strong> wants the machine destroyed. She wouldn’t trust anyone with it, not even the emperor. Caeso can speak on her behalf.
          </p>
          <p>
            <strong><Pnj slug="magister-calara-vorian">Calara Vorian</Pnj></strong>, a Magister of the Synod, a school of mages, wants it kept intact so that she can study it.
          </p>
          <p>
            <strong><Pnj slug="whisper-agent-silene-noct">Silene Noct</Pnj></strong>, a spy for the College of Whispers, the rival school, wants it destroyed and its plans burned, especially any that Calara would like to bring back.
          </p>
          <p>
            <strong><Pnj slug="redoran-envoy-vedran-relas">Vedran Relas</Pnj></strong>, the envoy of the Dark Elves of Morrowind, has no interest in the machine. He claims the remains of the giant, which was forged under the mountains of his homeland.
          </p>
        </RuleBox>
        <p>
          The characters can commit to a single ally, make promises to all of them, or hold back their answer. Write down their exact words, because the allies will remind them of what they said in scenario 15.
        </p>

        <BookHeading>The Truce Between Calara and Silene</BookHeading>
        <p>
          In scenario 8, Calara threatened to leave if a mage from the College of Whispers joined the alliance. Livia’s story has changed her mind, and she offers Silene a truce for the duration of the voyage. The two women still refuse to speak to each other, and each asks the character sitting between them to pass her answers on to the other. If one of them is absent, the exchange takes place by letter, with a character reading aloud. Both will work at the bastion from scenario 11 on.
        </p>

        <BookHeading>The Promises from Scenario 8</BookHeading>
        <p>
          Before the meal is over, the allies remind the characters of their commitments. Use only those that were made at your table.
        </p>
        <p>
          <strong>The weekly report.</strong> If the party promised Serena a report every week, Caeso asks for the first one. A player dictates it in three sentences. Write down any lie or refusal, because the Legate will demand an explanation in scenario 15.
        </p>
        <p>
          <strong>The incomplete journal.</strong> If Vedran was given an incomplete copy of the Dwemer journal, he has numbered the pages and asks in front of everyone where the others are. He is satisfied if he gets them. If he doesn’t, he breaks the agreement and leaves with his scholars, and the party marks 1 segment.
        </p>
        <p>
          <strong>The extra condition.</strong> If an ally added a condition to their agreement, they now insist on it. For example, they force their nephew on the work crew, or demand an hour alone with the shard. If the characters refuse, the ally leaves the bastion, and the party marks 1 segment.
        </p>
      </BookSection>

      <BookSection title="10. The Threatening Letter">
        <p>
          At the end of the meal, Irius brings in a letter addressed to the characters: “Your next voyage will end sooner than you expect. Vaelor.” The spy, or whoever has taken over his name, hopes to frighten them enough that the repairs will be rushed. Where this letter was found depends on what he knows.
        </p>

        <BookHeading>If Vaelor Knows Where the Bastion Is</BookHeading>
        <p>
          The letter was lying on top of Irius’s calculations, in his locked office, and the lock hasn’t been tampered with. Caeso finds that a duplicate key is missing from his drawer. Thirty workers arrived this week, and any of them could have taken it. The characters will have a chance to unmask the culprit in scenario 11.
        </p>
        <p>
          Vaelor’s lookouts are also watching the courtyard from the hills. The characters can have the most valuable parts moved by night to a nearby barn. This costs 1 segment, and the lookouts are left watching a courtyard that is almost empty. If the characters do nothing, the lookouts take note of every departure, and two soldiers will follow the party to Black Marsh in scenario 11.
        </p>

        <BookHeading>If Vaelor Is Still Looking for the Bastion</BookHeading>
        <p>
          The letter was sent to the capital, then forwarded to the bastion with Caeso’s mail. It is addressed to the false name the party uses when traveling. Vaelor therefore knows this identity, but not where the characters are. Ask the players to whom they have given that name recently.
        </p>

        <BookHeading>The New Workers</BookHeading>
        <p>
          As the characters cross the courtyard, describe three workers hired this week, without dwelling on any one of them. A carpenter with powerful arms walks barefoot through the wood shavings, singing off-key. An apprentice is counting nails, loses track, and starts over. A man with neatly combed hair corrects a mistake on the label of a crate, then holds the door for them.
        </p>
        <RuleBox title="The Man with the Neat Hair" label="Secret">
          <p>
            <Pnj slug="saboteur-lucan-meroval">Lucan Meroval</Pnj> inspects the ship’s parts for Caeso and sabotages the repairs for Vaelor. He arrived in a covered wagon, so he can’t tell his master how to reach the bastion. If the letter was in Irius’s office, he is the one who left it there.
          </p>
          <p>
            In scenario 8, the man buying information from Tullus, the palace clerk, also corrected mistakes. A player may make the connection and be wary of Lucan from this point on. His papers are in order, however, his handwriting is upright, and Caeso refuses to lock up such a careful employee without proof.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="11. The Dry Dock">
        <p>
          Late that night, Irius can’t sleep and invites the characters to come and see the ship with him. Allow about twenty minutes for this last scene. When they reach the dry dock, read or paraphrase the following text.
        </p>
        <ALire>
          <p>
            A single lamp is burning at the foot of the scaffolding. The hull fills the whole cellar above you. Someone has scraped the mud from a small patch of it, and the metal showing underneath is the color of honey.
          </p>
          <p>
            A panel in the ceiling stands open to the sky. Half of a red moon has come into view at the edge of the opening, lighting the side of the ship. On the far wall, a moon has been drawn in chalk, followed by a row of marks.
          </p>
        </ALire>
        <Plan id="act-iii/the-rumor-of-walk-brass" cle="cale" />
        <p>
          The marks count the nights left before departure. Irius asks the characters to tell him the whole story from the beginning, as if he were a fishmonger who had never heard a word of it. Let the players take turns and, speaking as Irius, ask the questions that help them fill in the gaps. Make sure they have retained the following four points.
        </p>
        <RuleBox title="What the Players Should Know" label="Advice">
          <ul className="mb-4 list-disc space-y-2 pl-6">
            <li>The Thalmor are sending the Numidium to crush the Imperial City, and the giant’s passage makes several nights exist at once.</li>
            <li>The light of Masser stops it, except when the moon is hidden or has set.</li>
            <li>A machine on Masser can stop it for good, and the shard is the key to that machine.</li>
            <li>The ship will leave two days before the new moon, on the only evening possible.</li>
          </ul>
        </RuleBox>
        <p>
          Irius then shares one last piece of information from the journal. To awaken the machine, a person must keep a single world in mind while all the others try to force their way in. He has practiced this without success, whereas the characters managed it over breakfast. If the world decided for them at the inn, he points out that they are at least the only ones here who have tried.
        </p>
        <p>
          Finally, the ship is still missing three parts, which are in three dangerous places. Caeso is writing this very night to the warden of the first, an Imperial vault. Since the threatening letter, Irius has been wary of eavesdroppers, and he won’t name the other two until scenario 11.
        </p>
      </BookSection>

      <Adversaires
        liste={[
          { nom: 'The Spy Vaelor', nombre: 'area 5', sante: 22, garde: 14, attaque: 14, degats: '1d8', note: 'Two attacks per round. Flees the first time he is hit if the door is clear.' },
          { nom: 'Spy on the Road', nombre: '3, area 4', sante: 8, garde: 11, attaque: 11, degats: '1d6', note: 'The peddler, the nun, and the stable boy. They flee at half Health.' },
          { nom: 'Thalmor Soldier', nombre: '2, area 5', sante: 12, garde: 12, attaque: 13, degats: '1d8', note: 'Posted in the street. If Vaelor was taken by surprise, they arrive only on the third round, and only if the fight is noisy.' }
        ]}
      />

      <BookSection title="Conclusion">
        <p>At the end of the conversation with Irius, read or paraphrase the following text.</p>
        <ALire>
          <p>
            The moon sinks behind the courtyard wall. Its red light climbs slowly up the hull, passes over the chains, reaches the edge of the panel, and is gone. Only Irius’s lamp remains.
          </p>
        </ALire>
        <p>
          Masser has set, and the Numidium has just started walking again. Give the players time to realize this before you end the session. Scenario 11 begins four days later.
        </p>

        <BookHeading>Advancement</BookHeading>
        <p>
          Each character gains +1 in a skill they used during this scenario.
        </p>

        <BookHeading>Consequences</BookHeading>
        <p>
          Write down the number of segments marked on the bastion clock, along with the events that took place during the game. The following table shows how they affect the rest of the campaign.
        </p>
        <Bilan
          lignes={[
            { fait: 'The party told the night of the river.', change: 'Livia drowned. Her letter makes it possible to mislead the army, and the clock has nine segments.', quand: 'Scenario 11' },
            { fait: 'The party told the night of the cards.', change: 'Livia joins the bastion when the party returns from its first expedition. Once per scenario, one character can reroll a failed Composure roll against a warp.', quand: 'Scenarios 11 to 15' },
            { fait: 'Vaelor knows where the bastion is and the parts were not moved.', change: 'Two soldiers follow the party to Black Marsh.', quand: 'Scenario 11' },
            { fait: 'The party has Vaelor’s satchel.', change: 'The note reveals the traitor’s slanted handwriting and gives a +2 bonus on the first roll against the sabotage.', quand: 'Scenario 11' },
            { fait: 'The clock would have gone above 2 segments.', change: 'The exhausted workers keep a poor watch on the ship. The first roll against the sabotage takes a -2 penalty.', quand: 'Scenario 11' },
            { fait: 'The route was calculated correctly.', change: 'The pilot has a +2 bonus on their first roll.', quand: 'Scenario 12' },
            { fait: 'The calculation is wrong or was never checked.', change: 'The ship lands too far from the machine. The party starts with 5 air instead of 6.', quand: 'Scenario 13' },
            { fait: 'Serena’s fleet is attacking Alinor.', change: 'The Thalmor army goes home to defend its capital. Even if the clock is full, no one shoots at the ship when it takes off.', quand: 'Scenarios 11 and 12' },
            { fait: 'Craftspeople from the bastion left with the fleet.', change: 'The clock already stood at 2 segments. The ship has one more fault.', quand: 'Scenario 11' },
            { fait: 'The party protected the deserter.', change: 'Serena finds out and comes to talk to the characters about it.', quand: 'Scenario 15' },
            { fait: 'The party made a promise about the future of the machine.', change: 'The allies remind the characters of their exact words.', quand: 'Scenario 15' },
            { fait: 'The report to Serena was false or was refused.', change: 'Caeso has put it on record, and the Legate demands an explanation.', quand: 'Scenario 15' },
            { fait: 'An ally left the bastion.', change: 'They have called back their workers. If it was the owner of the bastion, mark 1 segment at the start of scenario 11. If it was Vedran, he won’t come aboard.', quand: 'Scenarios 11 and 12' }
          ]}
        />
      </BookSection>
    </ScenarioPage>
  )
}
