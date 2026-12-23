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

export const metadata: Metadata = { title: 'The Brass Colossus Walks' }

export default function Page() {
  return (
    <ScenarioPage id="act-iii/the-rumor-of-walk-brass">
      <BookSection title="In short">
        <p>
          A metal giant is walking through the west of the Empire, and tonight your players will look up and see its knee in the mist.
        </p>
        <p>
          The characters are on their way back from Anvil, the port they defended against the High Elves, with a magic stone the size of a head. It will lift the ship being built for them in secret, the one that is to carry them to Masser, the great red moon. Before they get the stone home to their fortress, the bastion, they spend a night at an inn beside a river. The next morning, half the party has seen a woman drown, and the other half has played cards with her until dawn. Nobody is mistaken. The world is wavering between the two nights, and the players will choose which one it keeps.
        </p>
        <p>
          Back at the bastion, three survivors then help them discover the giant’s weak point: it freezes whenever Masser shines on it. But the moon will soon disappear for three days, and the ship has to leave before then. The evening ends at the foot of the ship, once the characters have agreed to make the voyage.
        </p>
      </BookSection>

      <BookSection title="What the players don’t know">
        <p>
          This giant is the Numidium, a weapon thousands of years old, built by the Dwemer, a people of engineers who mysteriously vanished. Long after them, Tiber Septim, who already held nearly the whole continent, raised it again to conquer his last opponent, the homeland of the High Elves. Alinor, their capital, fell in less than an hour. Tiber Septim founded the Empire, and after his death his people made him a god, Talos.
        </p>
        <p>
          The Thalmor, the faction that rules the High Elves, now forbid anyone to worship that god. Yet they have just rebuilt his weapon, piece by piece, outside the very city it once defeated. Archmage Vaelion Sul, the main villain of the campaign, directed the work. The last piece was fitted three days ago, during the battle of Anvil, and the Numidium is now walking by itself toward the Imperial City, the capital of the Empire. It moves forward, vanishes, reappears somewhere else, and will take weeks to arrive.
        </p>
        <p>
          Wherever it goes, a single day can happen in several ways at once. This is called a warp. The last one was two centuries ago: the giant awoke near the Iliac Bay, in the west, and several enemy kingdoms all won the same war. The giant came out of it in pieces, each in a different version of history. The Thalmor gathered them up, and the warps came back with them.
        </p>
        <p>
          Vaelion is counting on this disorder to replace our history with another one, without an Empire. For that he will also need a very old machine hidden on Masser. The players will learn that it exists tonight, and will learn the whole plan in scenario 13.
        </p>
      </BookSection>

      <BookSection title="An evening at the inn by the bridge">
        <p>
          The characters left Anvil three days ago with the big blue stone under a tarp. Whole families are fleeing the coast, their chickens tied on top of the mattresses. By the roadside, a woman is crying over her barn, trampled by a giant along with both cows. Her husband is comforting her, a pail of warm milk in his hand. He has just finished milking them.
        </p>
        <p>
          Let your players question the couple, or laugh at them, before night falls. Then the wagon crosses an old stone bridge over a river swollen with rain, and stops at the inn on the far bank.
        </p>

        <BookHeading>A game of cards with Livia</BookHeading>
        <p>
          A tall redhead, muddy to the knees, invites herself to their table before they have finished their soup. Livia Cento, twenty-eight, is a courier for the Legion, the Empire’s army. She sleeps at a different inn every night, so she makes friends very fast, and she always has a deck of cards in her satchel. She deals without asking if anyone wants to play.
        </p>
        <p>“Do you have kids, any of you?”</p>
        <p>“You took five cards,” remarks a wool merchant sitting next to her.</p>
        <p>
          “Did I? Sorry.” She gives one back, her worst. “Mine’s called Junia. She’s four. She lives with my mother, in Skingrad. Last time I visited, she hid behind the sideboard and asked who the lady was.”
        </p>
        <p>
          She pats her satchel. “I’m delivering a letter there tomorrow night. If I make it on time, they’ll give me a desk in the city, and I’ll get to go home and sleep in my own bed every night.” She turns to one of the characters. “When you’re four, do you think you get used to people fast?”
        </p>
        <p>
          Let the player answer. If you have a deck of cards, get it out and really play two or three hands. Livia cheats badly, demands a rematch and wants to know where everyone comes from. Take all the time you need, because what follows only works if your players like her.
        </p>
        <p>
          In the middle of a hand, a great thud comes up through the ground. The glasses all slide to the same side of the table, and the whole room rushes outside.
        </p>
        <ALire>
          <p>
            The rain has stopped. Thick mist covers the river, and on the bridge a family is pushing its cart toward you. A second thud shakes the bank. The wheels jump off the cobbles.
          </p>
          <p>
            Right beside the bridge, the current is breaking against a mass of metal as big as the inn. It has toes. You look up, and very high above you, through a tear in the mist, there is a knee the size of a bell tower.
          </p>
          <p>
            The knee bends. In the west, the clouds open on a crescent of red moon, and everything stops. All you can hear is water falling from up there. A cloud passes in front of the moon. The metal starts to creak again.
          </p>
        </ALire>
        <Plan id="act-iii/the-rumor-of-walk-brass" cle="pont" />
        <p>
          The moon has just stopped the giant in front of your players’ eyes. Don’t draw attention to it. They will need this clue at the bastion. Ask each of them how they react.
        </p>
        <Choix
          options={[
            {
              quoi: 'Run to the family',
              suite: 'Livia takes off running too. Don’t ask for any rolls. The mist swallows the runners, and you cut the scene there.'
            },
            {
              quoi: 'Approach the giant',
              test: 'Composure DC 15 each round',
              suite: 'The character touches the foot. The metal is so cold that their sleeve sticks to it, and a sheet of ice is already spreading over the water. Then the mist returns, and there is nothing under their hand.',
              rate: 'they find themselves alone on a riverbank with no bridge and no inn, in another version of the night. They come back as soon as a companion shouts their name.'
            },
            {
              quoi: 'Attack it',
              suite: 'The arrow or spell passes through the mist and is lost on the other side. The giant has already reappeared farther off. No weapon can hurt it, so it has no combat numbers.'
            },
            {
              quoi: 'Stay outside the inn',
              suite: 'The mist closes in. They hear screams, stones splitting, and one last footstep, much farther away than the one before.'
            }
          ]}
        />

        <BookHeading>Two groups and two nights</BookHeading>
        <p>
          Cut here and split your players in two. While you take the first half into another room, the second half goes on with the card game at your table, for real. After five minutes, swap the groups. Just ask everyone to keep their evening to themselves until breakfast.
        </p>
        <p>
          Tell the first group about the night of the river.
        </p>
        <ALire>
          <p>
            The bridge cracks, and the family is trapped in the middle. Livia shoves a letter into one of your hands. “Keep it dry, okay? I’ll be back.” She returns with a child under each arm, goes out again, pushes the mother toward the bank, and the bridge collapses under her.
          </p>
          <p>
            You follow the water with lanterns, shouting her name. In the middle of the night, behind you, the windows of the inn light up. Someone laughs, someone slaps a card down on a table. You push the door open. The room is empty, and the fire has been out for a long time.
          </p>
        </ALire>
        <p>
          Choose which character was given the letter, and have the player write it on their sheet. Ask the others how they carried on the search. At dawn, they find a boot in the reeds.
        </p>
        <p>
          Tell the second group about the night of the cards.
        </p>
        <ALire>
          <p>
            The bridge collapses all at once, but the family has backed away in time. On the far bank, someone swings a lantern to let you know they’re safe. Livia had run right to the edge. She comes back soaked, her satchel hanging open, orders mulled wine and deals another hand.
          </p>
          <p>
            In the middle of the night, voices rise from the river. They are calling Livia. She opens the window. “I’m here!” Nobody answers, and no light moves outside. The voices fade away along the water. They belong to your companions, who are asleep upstairs.
          </p>
        </ALire>
        <p>
          If anyone goes up to check, the companions are snoring in their beds. Ask these players who won the most, and one thing Livia told them about her daughter. She loses until dawn, then goes to bed owing them four septims, the gold coins of the Empire.
        </p>
        <p>
          A character who ran for the bridge has a place in both stories. On the night of the river, they carried one of the children. On the night of the cards, their shout made the family back away.
        </p>
      </BookSection>

      <BookSection title="The breakfast when Livia comes back">
        <p>
          Bring the whole table together again. It is morning, the innkeeper is serving porridge, and the characters meet up. Ask them what they talk about, then say nothing more. One of them will feel sorry for poor Livia, another will answer that she’s still asleep, and sooner or later somebody will mention the voices outside or the laughter in the empty room.
        </p>
        <p>
          Let them argue. If they look for proof, each side finds its own. The mother and children are asleep in the upstairs bedroom, and through the window they can also be seen mending their cart on the far bank. The only thing everyone agrees on is the giant. Its foot has left a hole in the bank as big as a pond, where the water is still swirling, and one arch of the bridge is locked in a block of ice.
        </p>
        <p>
          Now ask the character with the letter to check their pocket. The paper is there, damp. At that moment the stairs creak, and Livia comes down, yawning.
        </p>
        <p>
          “Which one of you took my letter? It’s not funny, I have to be in Skingrad tonight.”
        </p>
        <p>
          Each character makes a Composure DC 13 roll. Any who fail start shaking and take -2 to all their rolls until a companion calms them with a memory they share, such as the escape from Breakstone. This roll will come up again with every new warp.
        </p>
        <p>
          Livia reaches for the letter, and the ink fades. She pulls back, and the words return. If a character reads the text aloud, Livia is the one who fades, until the banister shows through her shoulder. She looks at her fingers, then at the faces of the ones who searched for her all night.
        </p>
        <p>
          “Was that me you were calling?” She sits down. “I answered, though. I fell in the water, is that it? What I remember is the cards. Tell me it was the cards.”
        </p>

        <BookHeading>Choosing the real night</BookHeading>
        <p>
          Now give your players the rule. Both nights happened, and the world will keep the one that the whole party tells with a single voice. In one, the river took Livia, and a character saved her letter. In the other, Livia is alive, and the letter slipped out of her open satchel as she ran along the bank.
        </p>
        <p>
          Tell them what the letter says, too. Livia is finding out along with them. A Thalmor army has landed in Cyrodiil, the province where the bastion is hidden, and it is looking for their ship. A scout noted down the roads it is going to search. He gave the paper to Livia and died in her arms, and nobody else knows those roads.
        </p>
        <p>
          Then draw the clock below in front of your players, so that they can see what the paper is worth. If they ask Livia what she thinks, she answers at once. “I want to see my daughter tonight.” Then she rereads the list of roads over their shoulder. “Are there a lot of you, in this hideout of yours?”
        </p>
        <RuleBox title="The army looking for the bastion" label="Rule">
          <p>
            Draw a circle divided into eight boxes and leave it on the table. Every delay and every trail left for the enemy costs one box, which you check off. At the eighth, the army finds the bastion, and the ship will take off under a hail of arrows.
          </p>
          <p>
            A good trick clears one box. If the clock is empty, it will cancel the next one instead.
          </p>
          <p>
            Check off two boxes at most in this scenario, because the next one calls for at least five. When a third comes due, leave the clock alone and write down “exhausted workers.” The characters will take -2 to their first roll against the sabotage, in scenario 11. This penalty doesn’t stack with itself.
          </p>
        </RuleBox>
        <Choix
          titre="Which night do they tell?"
          options={[
            {
              quoi: 'Tell the night of the river',
              prix: 'Livia disappears',
              suite: 'The chair is empty. The innkeeper clears away one bowl too many and sighs. Poor little courier, he was out looking for her with them until morning, and his legs still ache from it. Thanks to the letter, the characters will lay false trails in the army’s path. Add a ninth box to the clock.'
            },
            {
              quoi: 'Tell the night of the cards',
              prix: 'The letter fades away',
              suite: 'All that’s left is a blank sheet of paper. Livia laughs and cries at the same time, and pays her four septims. She has lost her desk in the city, but she’s off to hug Junia, and she will come to work at the bastion in scenario 11. Having her around gives people courage: once per scenario, one character can reroll a failed Composure roll against a warp.'
            }
          ]}
        />
        <Autrement titre="If the players want to keep both Livia and the letter">
          <p>
            A copy fades along with the original, and roads learned by heart get muddled as soon as Livia’s color comes back. An invented third night, where everything works out, won’t take hold either, since nobody lived through it. Let them try two or three ideas before you press them for a choice.
          </p>
        </Autrement>
        <Autrement titre="If the players can’t agree">
          <p>
            At noon, the world decides without them. The letter fades, and you roll a die for Livia. On an even number, she disappears in the middle of a sentence, and everyone remembers her drowning. On an odd number, she survives, with the memory of water in her throat. She goes home to Skingrad without saying goodbye and won’t come to the bastion. The characters gain neither the box nor the reroll.
          </p>
        </Autrement>
        <Autrement titre="If Livia is dead and the characters go to see Junia">
          <p>
            The little girl opens the door herself. Behind her, her grandmother has set three places at the table, and asks the characters if they passed a tall redhead on the road.
          </p>
        </Autrement>
        <RuleBox title="The little things that were off" label="For your eyes only">
          <p>
            You may have been scattering oddities since the first scenario: Breakstone standing intact in the middle of the fire, a boot print, the story Joss was promised, the flour on the barber’s coins, a bowl with a blue fish. Each time the giant was tested, another history of the world passed through ours. If a player makes the connection, let them explain it to the others, and confirm it only with a smile.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Three spies on the road to Skingrad">
        <p>
          The road climbs toward Skingrad, a day from the inn, between hills covered in vineyards. People there drink either the Surilie Brothers’ wine or Tamika’s, and for two centuries, families who chose one have refused to serve the other. The bastion is four days farther on.
        </p>
        <p>
          The characters aren’t alone on this road. <Pnj slug="agent-vaelor">The spy Vaelor</Pnj>, a very polite young High Elf, has been hunting them for the Thalmor since act II. This time he has paid a peddler, a nun and a stable boy, who have been taking turns behind the wagon since morning. If nobody notices them, they will follow it all the way to the bastion’s door.
        </p>
        <Autrement titre="If Vaelor died in act II">
          <p>
            A colleague has inherited his name, his notebook and his good manners. Play him the same way until the end of the campaign.
          </p>
        </Autrement>
        <Choix
          titre="Do the characters notice them?"
          options={[
            {
              quoi: 'Watch the road',
              test: 'Perception DC 13',
              suite: 'This is the third time the same nun has overtaken them, and there still isn’t any dust on her robe. By keeping an eye on her, they spot the other two. An alliance with the spy Silene gives +2, because she knows Vaelor’s habits.',
              rate: 'the spies follow the wagon all the way. Vaelor now knows where the bastion is. Check off 1 box, and pick up the story at the arrival at the bastion.'
            }
          ]}
        />
        <Choix
          titre="What to do about the three spies?"
          options={[
            {
              quoi: 'Lose them in the vineyards',
              suite: 'No roll. A winegrower hides the wagon in his press house and sets his dogs on the three strangers. The characters are left in peace, but they don’t know who was paying them, and Vaelor is still free to go where he likes.'
            },
            {
              quoi: 'Lead them to a fake hideout',
              test: 'Speech or Illusion DC 13',
              suite: 'In a ruined fort, one character bawls out imaginary carpenters. The spies write it all down, and the army will come and search the nettles. Clear one box.',
              rate: 'the nun bursts out laughing. It takes a two-day detour to lose them. Check off 1 box.'
            },
            {
              quoi: 'Catch the peddler',
              suite: 'His accomplices run away. He is only doing this to pay his debts, and he soon confesses. Tonight he is supposed to leave a note giving the characters’ position in the offering box of a chapel in Skingrad, and his employer will come for it during the night. If he died in the scuffle, they find the note and the name of the chapel on him.'
            }
          ]}
        />
        <p>
          Players who know about the chapel have a fine opportunity. A false note in the offering box will send Vaelor searching up north for weeks, with no effect on the clock. They can also wait for him in the dark.
        </p>

        <BookHeading>A bargain in the chapel</BookHeading>
        <p>
          The little chapel of Zenithar, the god of work and trade, smells of wax and crushed grapes. Before every harvest, the winegrowers slip a coin into the offering box near the altar to keep the hail away. There is a single door, two rows of benches, and columns wide enough to hide the whole party.
        </p>
        <Plan id="act-iii/the-rumor-of-walk-brass" cle="chapelle" />
        <p>
          After midnight, Vaelor comes in alone and opens the offering box to get his note. Then he sees the characters, and takes the time to put the winegrowers’ coins back where they were. He sits down on a bench, his hands on his knees.
        </p>
        <p>
          “Good evening. I thought you were still two days away. I’d like to propose an exchange. You tell me where your ship sleeps. I tell you which roads the army is closing this month. There are two of them, and your timber wagons use one.”
        </p>
        <p>
          Your players will ask him why he would betray his own side. “The generals want to burn your ship. My own master has only asked me where it is. I assure you, that isn’t the same thing.”
        </p>
        <Choix
          options={[
            {
              quoi: 'Tell him where the bastion is',
              prix: 'Vaelor knows where the bastion is',
              suite: 'He writes down the location, thanks them and gives them the two roads. It’s all accurate, and the wagons will go another way. Clear one box.'
            },
            {
              quoi: 'Give him a false location',
              test: 'Speech DC 15',
              suite: 'He gives his two roads in return, and it will take him weeks to find out. Clear one box.',
              rate: 'he puts his notebook away without having written anything. “You do lie better than most, you know.” He leaves, and takes his information with him.'
            },
            {
              quoi: 'Refuse',
              suite: 'He buttons his coat, wishes them a safe journey and goes.'
            },
            {
              quoi: 'Ambush him',
              test: 'Stealth DC 14',
              suite: 'The first time he is hit, he runs, leaving his satchel behind. In it is an unsigned note, in handwriting that slants to the left: “I got the job. They’re taking me to the site this week, in a covered wagon. I won’t see the road.” So the characters know that an accomplice of Vaelor’s is on the way to the bastion, and they will have +2 to their first roll against the sabotage, in scenario 11.',
              rate: 'he has heard them breathing, and his two soldiers are already blocking the street. The fight begins. Here too, Vaelor runs the first time he is hit and leaves his satchel behind.'
            }
          ]}
        />
        <Autrement titre="If the players block the door">
          <p>
            With no way out, Vaelor fights to the end. Whether he is killed or handed over to the Skingrad guards, he keeps his secrets, but the characters get his satchel. The Thalmor will replace him with another spy of the same name, who knows everything he knew.
          </p>
        </Autrement>
        <RuleBox title="The spy is deceiving his own army" label="For your eyes only">
          <p>
            Make a note if Vaelor knows where the bastion is, whether from his three spies or from the characters themselves. It will change the end of this scenario.
          </p>
          <p>
            Even when he knows, he sends the generals nothing but vague directions, on the orders of Archmage Vaelion. The characters are carrying the small crystal that controls the machine on Masser. The archmage would rather let it travel to the moon with them and take it from them up there. All he wants is a badly built ship that can’t make it back.
          </p>
        </RuleBox>
      </BookSection>

      <Adversaires
        titre="If it comes to a fight with Vaelor and his people"
        liste={[
          { nom: 'The Spy Vaelor', nombre: 'at the chapel', sante: 22, garde: 14, attaque: 14, degats: '1d8', note: 'Two attacks per round. He runs the first time he is hit, if the door is clear.' },
          { nom: 'The Three Spies on the Road', nombre: '3', sante: 8, garde: 11, attaque: 11, degats: '1d6', note: 'The peddler, the nun and the stable boy. They run at half Health.' },
          { nom: 'Thalmor Soldier', nombre: '2', sante: 12, garde: 12, attaque: 13, degats: '1d8', note: 'Posted in the street. After a successful ambush, they don’t arrive until the third round, and only if the fight is noisy.' }
        ]}
      />

      <BookSection title="Arriving at the bastion">
        <p>
          Four days later, the characters come home. They left an empty courtyard and closed shutters. Today the forge is smoking, a mule is refusing to move, and strangers covered in sawdust greet them by name. Remind your players of the name they gave the fortress and the details they made up in scenario 8, then show them on the map what has changed.
        </p>
        <Plan id="act-iii/the-rumor-of-walk-brass" cle="bastion" />
        <p>
          <Pnj slug="aide-caeso-vibius">Caeso Vibius</Pnj>, Legate Serena’s secretary, came on ahead of the characters to hire the workers. As a rule he starts every sentence with an apology. This time he grabs the first character by the sleeve and pulls them to the back of the common room, toward the cellar stairs.
        </p>
        <p>
          “You remember the scrap metal from Lake Rumare? The artificers have measured everything, twice. It’s her. It’s your ship! We brought her down in pieces, at night, I counted every rivet. Careful, the third step’s rotten, sorry.”
        </p>
        <p>
          The cellar is known as the dry dock. The old Dwemer hull hangs there on its chains, full of holes, under a crust of silt. The workers have put down their tools and are waiting to hear what the owners think. Ask each player what their character touches first.
        </p>
        <p>
          Next, the characters’ two blue stones are brought down, the ones everybody mixes up. The big one, from Anvil, will go in the center of the ship and make it fly. The small crystal, found in the ruin in scenario 6, opens something on Masser, and nobody knows what yet. It is called the shard. Caeso puts it away in a lead box and locks the niche at the back himself.
        </p>
        <Autrement titre="If Tomas and Linneve were invited to the bastion">
          <p>
            The mercenary Cassian’s two companions came with Caeso. Tomas is talking to the mule, Linneve is pushing it. If only one of them survived, show that one in the stable with the mule.
          </p>
        </Autrement>

        <BookHeading>A scholar who believes them</BookHeading>
        <p>
          Above the common room, a tall, thin, unshaven man is emptying crates of books. <Pnj slug="mananaut-savant-irius-quill">Irius Quill</Pnj> has been in charge of the project for a few days. He studies the Mananauts, the Empire’s old lunar explorers, and his colleagues have been laughing at him for twenty years. So he listens to unbelievable stories right to the end.
        </p>
        <p>
          Let your players tell him about their night. When they have finished, he puts two open ledgers in front of them.
        </p>
        <p>
          “Compare these. A merchant in Sentinel, two centuries ago, the same month.”
        </p>
        <p>
          In the first, the man is ruined and is selling his bed. In the second, he is rich and marrying off his daughter. Both are in his own handwriting, with the same ink and the same wine stain on the cover.
        </p>
        <p>
          “The priests call it a Dragon Break. I say this merchant lived two months in one. That year, a metal giant called the Numidium was walking through his part of the world. You’ve just seen its knee.” Irius takes off his glasses to wipe them. “You’re not crazy. I should have started with that, sorry.”
        </p>
        <p>
          Now help your players connect that night with the very first one. At Fort Breakstone, the Thalmor had slaughtered a garrison to get back a dossier, with a list of Dwemer parts delivered to Alinor by the hundreds. Those were the pieces of the giant.
        </p>
      </BookSection>

      <BookSection title="Three witnesses who saw the giant">
        <p>
          The giant is real, and nothing can hurt it. Yet Irius thinks he has worked out how to stop it. He refuses to say how, for fear of influencing the others. Over the last few days, Caeso’s wagons have been picking up fugitives on the roads, and three of them have seen the Numidium up close. “You question them. I’d be feeding them my answers.”
        </p>
        <p>
          The solution is the great red moon. The giant freezes whenever Masser shines on it, and starts up again whenever the moon sets or is hidden. Each witness holds a piece of this without knowing it. A lookout and a soldier are waiting in two small rooms side by side, with a partition between them so thin that everything said in one can be heard in the other. The third is warming himself at the fireplace in the common room.
        </p>
        <Plan id="act-iii/the-rumor-of-walk-brass" cle="salle" />
        <Choix
          titre="With the lookout and with the soldier"
          options={[
            {
              quoi: 'Put them at ease',
              test: 'Speech or Restoration DC 12, one roll per witness',
              suite: 'The witness tells the story to the end.',
              rate: 'the witness breaks down before the end. Stop at the slash “/” in their speech. The other witnesses and the memory of the inn are enough to find the answer.'
            }
          ]}
        />

        <BookHeading>The old lookout</BookHeading>
        <p>
          He kept watch in a tower on the coast for forty years, and he is kneading his cap like bread dough. He saw the giant standing in the sea, on the same evening and at the same hour as the characters, several days’ walk from the inn.
        </p>
        <p>
          “The sea was smoking all round it. Every step it took, my dishes fell off the shelf. I counted, it had ten to go before my tower. / All of a sudden the water went red. I could see my hands, I could see my buttons. I shut my eyes for the next step. I’m still waiting for it.”
        </p>

        <BookHeading>The soldier who ran away</BookHeading>
        <p>
          She is twenty-two, with one hand bandaged, and she has sat down with her back to the wall, facing the door. Her patrol ran into the giant under a cloudy sky.
        </p>
        <p>
          “There was a light. I was freezing. Rufio, right next to me, was screaming that he was on fire. I woke up the next evening, between its feet. / The clouds were gone, the moon was nice and bright, so I crawled. It took me an hour. It could have crushed me a hundred times.”
        </p>
        <p>
          Then she lowers her voice. She never went back to her regiment, and the Legion hangs deserters. “The gentleman in gray asked me my name, and he wrote it down. Could you tell him I lied?”
        </p>
        <Choix
          options={[
            {
              quoi: 'Keep her secret',
              suite: 'She takes a false name and a job in the kitchen, facing a mountain of turnips. Legate Serena will find out in the end, in scenario 15.'
            },
            {
              quoi: 'Report her to Caeso',
              suite: 'Two legionaries take her away. The lookout has heard everything through the partition, and he left his post without orders too. If he hadn’t talked yet, he won’t now.'
            }
          ]}
        />

        <BookHeading>Ra’zzir and his prayer</BookHeading>
        <p>
          The third witness is an old friend. <Pnj slug="caravan-master-razzir">Ra’zzir</Pnj>, the Khajiit merchant they met in Leanwell in act I, has lost a wagon and found his audience again. The Khajiit, the cat-folk, worship the two moons, which even decide what size and shape their children will be. A century ago the moons vanished from the sky for two years, and Ra’zzir’s family went on praying in the dark every evening. He always tells that part before he begins.
        </p>
        <p>
          “You understand, in Ra’zzir’s family, when you start a prayer, you finish it. So Ra’zzir is on his knees in the grass. He opens one eye, and there is this giant, right there. Ra’zzir would very much like to run. But his mother used to pull his ears for less than that. So he prays to Masser, a long, long time, and the giant does not move. Then Masser goes down behind the mountain.” He finishes his cup. “And the giant puts down its foot.”
        </p>
        <Autrement titre="If Ra’zzir is dead or angry with them">
          <p>
            His niece Zahrasha was there for the same prayer, and tells the same story with more jokes about the ears.
          </p>
        </Autrement>

        <BookHeading>Let the players work it out</BookHeading>
        <p>
          Your players now have three accounts and their own memory. If they ask, read them the text from the bridge again. Let them grope around for as long as they are having fun, and confirm the answer only when one of them mentions the moon.
        </p>
        <Autrement titre="If nobody works it out">
          <p>
            Irius shares his idea, then spends two days checking it before he will risk lives on it. Check off one box.
          </p>
        </Autrement>
      </BookSection>

      <BookSection title="A string between the world and the moon">
        <p>
          In his study, Irius has the player who found the answer say it again, for the pleasure of hearing it from someone else. Then he ties a string around his inkwell and holds out the other end to that character.
        </p>
        <p>
          “You’re the moon. The inkwell is the world. You’ve got hold of it, and it’s only allowed one story. Your giant drags several around with it. Pull, let’s see.” The inkwell scrapes across the table. “That’s what the moon does to it, every time she sees it. Now let go.”
        </p>
        <p>
          He looks up the next moonlit nights in his almanac, quite happy, and his finger stops halfway down a page. In three weeks, at the new moon, Masser will be invisible for three days. Ask your players what will happen during those three days.
        </p>
        <Autrement titre="If a player brings up the two years without moons">
          <p>
            Ra’zzir mentioned them, and Elder Scrolls fans know them as the Void Nights. Why didn’t the world lose its story back then? “Because the giant was in pieces,” says Irius. “Nobody was pulling from the other side.”
          </p>
        </Autrement>

        <BookHeading>The machine asleep on Masser</BookHeading>
        <p>
          Irius locks the door and pulls a moldy notebook out of a boot: the journal of a Mananaut who came back from Masser. In it the explorer describes a machine buried under the ash, older than the Dwemer. It controls the moons. While it sleeps, it leaves them to hold the string by themselves. If it were awakened, it would freeze the giant on any night at all, and might even break it.
        </p>
        <p>
          He turns the page toward the players. The explorer has drawn the key to his machine, life-size. Let them recognize their small crystal, the shard, and send someone to fetch it from the cellar. It covers the drawing exactly.
        </p>
        <p>
          The notebook calls this machine the Lattice Key. At your table, say “the machine,” so that nobody confuses two keys.
        </p>
        <p>
          Last of all, Irius shows them the edge of a torn-out page. “The page before it ends with ‘as for the price,’ and the rest is gone. So using it isn’t free. The tear is quite fresh, and somebody at the archives keeps borrowing my books a week before I do. I’d rather you knew that before you say yes.”
        </p>
        <p>
          The thief is Archmage Vaelion, working through his spies. Nobody at the bastion can prove it, and the characters won’t learn the price until they are on the moon.
        </p>

        <BookHeading>Three calculations and three craters</BookHeading>
        <p>
          The notebook makes it possible to locate the machine. Irius has done the calculation three times and found three craters, one of them in the middle of a sea. He is looking for a volunteer to go through it all again with him until morning, using the route engraved on the Dwemer tablet from scenario 6. A copy will do. With a chipped tablet, or none at all, the DC goes up to 16.
        </p>
        <p>
          Roll the die yourself and keep the result hidden, because a mistake won’t show until they arrive.
        </p>
        <Choix
          options={[
            {
              quoi: 'Spend the night checking with him',
              test: 'Lore DC 14',
              suite: 'At last they land on the same crater twice. In scenario 12, the pilot will have +2 to their first roll. If Councilor Daro is an ally, his old charts give +2 to this Lore roll.',
              rate: 'even by a single point, a mistake creeps into the tens column. Announce that everything looks right, and make a note for yourself. The ship will land too far away, and the characters will start scenario 13 with 5 air instead of 6.'
            },
            {
              quoi: 'Trust Irius',
              suite: 'He picks the second crater, because it’s the prettiest. Apply the failure above.'
            }
          ]}
        />
      </BookSection>

      <BookSection title="The council in the common room">
        <p>
          The following evening, the characters’ allies take their seats around the big table, over the bastion’s stew. Get out the list of agreements made in scenario 8. Only those allies are present, and they have paid for the timber, the nails and the workers. Now they want to know who they are trusting with the ship.
        </p>
        <Autrement titre="If the characters had turned everyone down">
          <p>
            The players’ favorite ally, the one who is helping them in secret, has come alone. That ally asks the legate’s questions and wants the same guarantees.
          </p>
        </Autrement>
        <p>
          <Pnj slug="legate-serena-aquilios">Legate Serena Aquilios</Pnj>, a general of the Legion, has taken the end of the table. If she isn’t the characters’ ally, she has sent a list of questions, and Caeso reads them out, blushing. <Pnj slug="councilor-vicentius-daro">Councilor Daro</Pnj> has only written, to ask that the giant’s existence be kept from the people. A carpenter has already put his mug down on the letter.
        </p>

        <BookHeading>Serena questions the characters</BookHeading>
        <p>
          Serena addresses the characters, one question at a time, and waits for their answers. They discovered all of this themselves, so let them shine. If they hesitate, Irius whispers a word to them from behind his spoon.
        </p>
        <p>
          <strong>“What if my fleet burns the construction yard at Alinor?”</strong> It’s empty. The giant has left.
        </p>
        <p>
          <strong>“The moon always comes back. Why not wait?”</strong> In three days and three nights of walking, the giant will multiply the night at the inn by a thousand, and the moon won’t know which story to hold on to anymore. If someone points out that the moon was also missing on the day of Anvil, Irius answers himself. “The giant had only just been born, ma’am. Those nights, it kept appearing and disappearing. Now it’s steady on its feet.”
        </p>
        <p>
          <strong>“When do you leave?”</strong> The Dwemer engineers’ journal gives the answer, and Irius has checked the date. The way to Masser opens on just one evening a month, when the small white moon passes in front of the great one. This month that falls two days before the new moon, in a little under three weeks.
        </p>
        <p>
          Serena pushes her plate away. “Good. I’ll put one of my officers at the helm. You have courage, my soldiers at Anvil told me so. But if this ship is lost, I lose the Empire with it, so I need people aboard who follow orders. Give me a reason to choose escaped prisoners instead.”
        </p>
        <p>
          Go around the table, and let each player give their character’s reason. Only then roll the dice.
        </p>
        <Choix
          options={[
            {
              quoi: 'Keep command of the ship',
              test: 'Speech DC 14',
              suite: 'Serena stands and offers them her hand, or Caeso does it for her. All the allies stay, and from now on the ship belongs to the characters.',
              rate: 'the most worried ally threatens to call back their workers. That ally gives in if the characters promise to deal with the machine the way that ally wants, as set out a little further down. Otherwise the ally leaves, and you check off 1 box.'
            },
            {
              quoi: 'Send Serena’s fleet to attack Alinor',
              prix: 'Hundreds of sailors',
              suite: 'Warn your players before they decide: these sailors won’t be coming home. In exchange, the enemy army will go back to defend its capital, and nobody will shoot at the ship during takeoff. If Serena is absent, a rider takes the request to her. The preparations take time, so check off boxes on the clock until two are checked. If two were checked already, craftspeople from the bastion sail with the fleet, and the ship will start scenario 11 with a fault.'
            }
          ]}
        />
        <Autrement titre="If the ally who leaves is the owner of the bastion">
          <p>
            That ally leaves the building to the characters and takes the workers away. Wait until the start of scenario 11 to check off the box.
          </p>
        </Autrement>
        <Autrement titre="If the players refuse to go to the moon">
          <p>
            Serena throws her legions at the giant. Two days later, a rider comes back in a daze. The soldiers spent a whole morning striking at mist, and half the survivors remember being killed. Check off one box and reopen the discussion.
          </p>
          <p>
            If they refuse a second time, warn your players that the campaign ends here, and respect their decision. The ending “Dawn Without an Answer,” in scenario 15, is written for them.
          </p>
        </Autrement>

        <BookHeading>What to do with the machine after victory</BookHeading>
        <p>
          Irius has gone on thinking, with his mouth full. “At the inn, you chose between two nights. With this machine, you’d be choosing for the whole world.” He notices that all the spoons have stopped.
        </p>
        <p>
          At once, every ally in the room turns to the characters to get a promise out of them. Have them all talk at the same time.
        </p>
        <RuleBox title="What each ally wants" label="For your eyes only">
          <p>
            <strong>Serena</strong> insists that the machine be destroyed. She wouldn’t trust anyone with it, not even the emperor. Caeso can speak in her name.
          </p>
          <p>
            <strong><Pnj slug="magister-calara-vorian">Calara Vorian</Pnj></strong>, the scholar from the Synod, a school of mages, wants it intact. She has forty years’ worth of questions to ask it.
          </p>
          <p>
            <strong><Pnj slug="whisper-agent-silene-noct">Silene Noct</Pnj></strong>, the spy from the College of Whispers, the rival school, wants to see it in pieces and the plans in the fire, especially any that Calara would like to bring home.
          </p>
          <p>
            <strong><Pnj slug="redoran-envoy-vedran-relas">Vedran Relas</Pnj></strong>, the envoy of the Dark Elves of Morrowind, leaves the machine to the others. He asks for the remains of the giant, which was forged long ago under the mountains of his homeland.
          </p>
        </RuleBox>
        <p>
          The players can commit to one ally, promise everything to everyone, or hold back their answer. Copy down exactly what they say, because it will be quoted back to them in the last scenario.
        </p>

        <BookHeading>Calara and Silene agree on a truce</BookHeading>
        <p>
          In scenario 8, Calara swore she would walk out as soon as she saw a mage from the Whispers. This evening, she listened to Livia’s story without touching her bread. She speaks to the character sitting between her and Silene.
        </p>
        <p>“Tell that woman I propose a truce, for the duration of the voyage.”</p>
        <p>“Tell her I accept,” Silene replies. “And that her cap’s on inside out.”</p>
        <p>
          If either of them is absent tonight, the exchange takes place by letter, and the character reads the letters aloud. The two women will work together at the bastion from scenario 11 on.
        </p>

        <BookHeading>Old debts from scenario 8</BookHeading>
        <p>
          Before dessert, the creditors speak up. Go back to your notes and play only the promises that were made at your table.
        </p>
        <Autrement titre="If Serena expects a weekly report">
          <p>
            Caeso takes out his pen and asks for the first one. A player dictates it to him in three sentences. Write down any lie and any refusal, because the legate will remember it in scenario 15.
          </p>
        </Autrement>
        <Autrement titre="If Vedran was given an incomplete journal">
          <p>
            Vedran has numbered the pages of his copy of the Dwemer journal. He asks politely, in front of the whole table, where the others have gone. If he gets them, the matter is closed. If not, he breaks the agreement and leaves with his scholars. Check off one box.
          </p>
        </Autrement>
        <Autrement titre="If an ally had added a condition">
          <p>
            Tonight that ally brings it up: a nephew who must be given a job on the ship, for example, or an hour alone with the shard. If the characters refuse, the ally leaves the bastion, and you check off one box.
          </p>
        </Autrement>
      </BookSection>

      <BookSection title="A threatening letter">
        <p>
          The bowls are being stacked when Irius comes back, very pale, with an envelope in his hand. “Your next voyage will be shorter than you hope. Vaelor.” The spy is counting on fear to make them rush the work. Where his letter was found depends on what he knows.
        </p>

        <BookHeading>If Vaelor knows where the bastion is</BookHeading>
        <p>
          The envelope was lying on Irius’s calculations, in his locked study. The lock is undamaged. Caeso runs to check the drawer with the spare keys and comes back counting on his fingers, because one is missing. Thirty workers arrived this week, and any of them could have walked past that drawer. The players will unmask the traitor in scenario 11.
        </p>
        <Choix
          options={[
            {
              quoi: 'Move part of the work elsewhere',
              prix: '1 box',
              suite: 'The most precious parts are carried by night to a nearby barn. Vaelor’s lookouts, posted in the hills, are now watching a courtyard that is almost empty.'
            },
            {
              quoi: 'Change nothing',
              suite: 'The lookouts note every departure. In scenario 11, two soldiers will follow the characters all the way to Black Marsh.'
            }
          ]}
        />

        <BookHeading>If Vaelor is still looking for the bastion</BookHeading>
        <p>
          The letter was delivered to the capital, then came here with Caeso’s mail. On the envelope, Vaelor has written the false name the characters travel under. So he knows their disguise, and he still doesn’t know where they live. Ask your players who they have given that name to lately.
        </p>

        <BookHeading>Three new faces in the courtyard</BookHeading>
        <p>
          Your players will be staring at everyone as they cross the courtyard. Show them three workers, one after the other and in the same tone of voice. A woman carpenter with a wrestler’s arms walks barefoot over the wood shavings, singing out of tune. An apprentice is counting nails, gets muddled and starts again. A man with neatly combed hair corrects a mistake on the label of a crate, then holds the door for them. All three were hired this week.
        </p>
        <RuleBox title="The man with the neatly combed hair" label="For your eyes only">
          <p>
            Lucan Meroval inspects the ship’s parts for Caeso, and sabotages the work for Vaelor. He made the trip under a tarp, so he can’t tell his master the way. If the letter was in the study, he is the one who put it there.
          </p>
          <p>
            In scenario 8, the man who was buying from Tullus, the palace clerk, also corrected people’s mistakes. An attentive player may make the connection and be on their guard from now on. But Lucan’s papers are in order, his handwriting is perfectly upright, and Caeso refuses to lock up such a meticulous employee without proof.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="A late night in the dry dock">
        <p>
          Set aside twenty minutes for this last scene. Late at night, Irius knocks on the characters’ door in his socks. He can’t sleep, and he would like some company while he goes to look at the ship.
        </p>
        <ALire>
          <p>
            Downstairs, only one lamp is still burning, at the foot of the scaffolding. Above you, the hull fills the whole cellar. Someone scraped away a square of silt before going to bed, and underneath, the metal is the color of honey.
          </p>
          <p>
            A panel in the ceiling has been left open to the sky. A red half-moon is passing the edge of the hole, and its light slides along the ship. On the far wall, Irius has drawn a moon in chalk. Beside it he adds a line for each night before departure, and he counts them again.
          </p>
        </ALire>
        <Plan id="act-iii/the-rumor-of-walk-brass" cle="cale" />
        <p>
          “Tell me the whole thing from the beginning,” he asks. “As if I sold fish. If it makes sense to a fishmonger, I might be able to sleep.”
        </p>
        <p>
          One player starts, the others correct them. Irius plays the fishmonger and asks whatever questions are missing. Make sure they have remembered four things.
        </p>
        <RuleBox title="What everyone should know when they leave" label="Advice">
          <ul>
            <li>The Thalmor are sending the Numidium to crush the capital, and this giant makes people live through several nights at once.</li>
            <li>Masser freezes it, except when the moon is hidden or has set.</li>
            <li>A machine on the moon will stop it for good, and the characters’ small crystal is the key to it.</li>
            <li>The ship will leave two days before the new moon, the only evening possible.</li>
          </ul>
        </RuleBox>
        <p>
          At last Irius puts down his chalk. “There’s something else in the notebook. To wake the machine, you have to keep a single world in your head while all the others try to get in. I’ve been practicing, you know. I can’t even stick to a single book. You did it over breakfast.”
        </p>
        <Autrement titre="If the world decided without them at the inn">
          <p>
            Irius finishes differently. “You’ve already tried. Nobody else here can say that.”
          </p>
        </Autrement>
        <p>
          The ship is also missing three parts, in three dangerous places. Tonight Caeso is writing to the keeper of the first, an Imperial vault. Irius will keep the other two to himself until scenario 11, because he has been talking more quietly since the letter.
        </p>
        <p>
          During the conversation, the moon goes down behind the courtyard wall. The red light climbs the hull, crosses the chains and disappears. Describe it slowly, then leave a silence, long enough for a player to realize that the giant has just started walking again.
        </p>
        <p>
          End the session on that image. Scenario 11 begins four days later.
        </p>
      </BookSection>

      <BookSection title="What to write down for later">
        <p>
          Each character gains +1 in a skill they used tonight. Note how many boxes are checked off on the clock, then the lines that are true at your table.
        </p>
        <Bilan
          lignes={[
            { fait: 'The characters told the night of the river.', change: 'Livia drowned. Her letter leads the army astray, and the clock has nine boxes.', quand: 'Scenario 11' },
            { fait: 'The characters told the night of the cards.', change: 'Livia joins the bastion when they return from their first journey. Once per scenario, a failed Composure roll against a warp can be rerolled.', quand: 'Scenarios 11 to 15' },
            { fait: 'Vaelor knows where the bastion is and the work hasn’t been moved.', change: 'Two soldiers will follow the characters all the way to Black Marsh.', quand: 'Scenario 11' },
            { fait: 'The characters have Vaelor’s satchel.', change: 'The traitor’s note shows his slanted handwriting. +2 to the first roll against the sabotage.', quand: 'Scenario 11' },
            { fait: 'You held off checking a third box.', change: 'The exhausted workers keep a poor watch. -2 to the first roll against the sabotage.', quand: 'Scenario 11' },
            { fait: 'The calculations were checked and are right.', change: 'The pilot has +2 to their first roll.', quand: 'Scenario 12' },
            { fait: 'The calculations are wrong or weren’t checked.', change: 'The ship lands too far away. The characters start with 5 air instead of 6.', quand: 'Scenario 13' },
            { fait: 'Serena’s fleet attacks Alinor.', change: 'The army goes home. Even with a full clock, nobody shoots during takeoff.', quand: 'Scenarios 11 and 12' },
            { fait: 'The fleet left with craftspeople from the bastion.', change: 'The clock already had two boxes checked, and the ship has one more fault.', quand: 'Scenario 11' },
            { fait: 'The characters protected the deserter.', change: 'Serena finds out and comes to talk to them about it.', quand: 'Scenario 15' },
            { fait: 'The characters made a promise about the fate of the machine.', change: 'The allies will quote their exact words.', quand: 'Scenario 15' },
            { fait: 'The report to Serena was false or missing.', change: 'Caeso has put it on record, and the legate will want an explanation.', quand: 'Scenario 15' },
            { fait: 'An ally left angry.', change: 'The project loses that ally’s workers. For the owner of the bastion, check off one box at the start of scenario 11. If it’s Vedran, he won’t come aboard.', quand: 'Scenarios 11 and 12' }
          ]}
        />
      </BookSection>
    </ScenarioPage>
  )
}
