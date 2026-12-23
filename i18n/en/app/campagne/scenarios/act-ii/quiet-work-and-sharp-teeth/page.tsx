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

export const metadata: Metadata = { title: 'Shadows over the Dark Lantern' }

export default function Page() {
  return (
    <ScenarioPage id="act-ii/quiet-work-and-sharp-teeth">
      <BookSection title="In short">
        <p>
          Every night, gray-faced men loot a hamlet at the foot of the mountain. In the city, an innkeeper locks his doors each evening, and each morning another guest finds their purse empty. Higher up, shepherds have blocked a pass because three of their own have gone missing. All of them asked the guard for help, and the guard never came. This morning, their letters land on your players’ table.
        </p>
        <p>
          The characters are in a hurry themselves. Their map leads to the Hollow Brass, a ruin buried under the mountain by the Dwemer, a people of engineers who vanished thousands of years ago. The Thalmor, the faction that rules the High Elves, will soon strip it bare. But the route starts at Milestone Seven, an old stone the city has lost track of, and only the people who wrote the three letters can lead them there.
        </p>
        <p>
          Any one of these jobs leads to the milestone. Taking a second one earns the party money, a useful item, or friends, and costs them days of their lead on the enemy. They can’t help everyone, and before they leave, they will come face to face with the people they turned down.
        </p>
      </BookSection>

      <BookSection title="What the players don’t know">
        <p>
          The Thalmor are behind all three letters. They are secretly buying up parts from Dwemer machines, and since their crates were setting tongues wagging in the city, they now have them dropped at Milestone Seven by night. Once a week, a wagon hauls them to the coast, and from there they go to Alinor, the High Elves’ capital. The locals call the milestone “the goat stone.” Moss has grown over the number, and they tether their animals to it with no idea what it is.
        </p>
        <p>
          The looters in the hamlet are hunting for a lockbox of these parts on the Thalmor’s behalf. The thief at the inn searches travelers’ bags on their orders, to pay off her father’s debts. As for the three shepherds, the Thalmor paid them to go down into the Hollow Brass first and find out whether it was dangerous. That was about ten days ago.
        </p>
        <p>
          What they want most lies at the bottom of the ruin: a metal tablet with the plans for an “aethernautic vessel,” a flying ship that can leave the world. Your players will keep running into those two words throughout the chapter, and they’ll learn what they mean the night before they set out.
        </p>
      </BookSection>

      <BookSection title="Three letters on the table">
        <p>
          In scenario 4, the characters found an ally who could read their map. In Wayrest, the great city of the Bretons, it’s the archivist <Pnj slug="archivist-celinne-fairmont">Celinne Fairmont</Pnj>. In Sentinel, the Redguards’ great port, it’s the merchant <Pnj slug="factor-salim-jarin">Salim Jarin</Pnj>. This page calls that person “the contact.” The contact has asked them to come at dawn to the Dark Lantern, the inn on the market square.
        </p>
        <ALire>
          <p>
            The inn hasn’t opened its shutters yet. The landlord is sluicing down the floor between the upturned benches. A single iron lantern burns above your table, and the back of the room is black. You can just make out a small table there, with a glass of wine on it, still full.
          </p>
          <p>
            Your contact is waiting for you, red-eyed. Three letters are laid out on the table, each one pinned under a bowl. The first is written on wrapping paper, the second smells of stew, and rain has made the ink run on the last.
          </p>
          <p>“All these people wrote to the guard. The guard said they’d look into it.” Your contact lifts the bowls away. “Read.”</p>
        </ALire>
        <p>
          Hand the letters to three players and have them read aloud. The first is from Mira Tilsen, the elder of a hamlet.
        </p>
        <ALire titre="The letter on wrapping paper">
          <p>
            “Dead men come to our village at night. They have gray faces, and they killed the Orsels in their bed. But they left the grain and took the pulleys from the barn. I am seventy-three years old and I have never seen a dead man steal a pulley. They haven’t many houses left to go through. Mira Tilsen, Sheafdale.”
          </p>
        </ALire>
        <p>The second is from Bren Kastor, the landlord, who has been scrubbing the same tile for a while now so he can listen in.</p>
        <ALire titre="The letter that smells of stew">
          <p>
            “Someone is robbing my guests in their sleep. I lock the back door myself, and in the morning it’s open. Their purses get taken and their mail gets read. Half of them have left already. Don’t send soldiers, or the other half will go too. Bren Kastor.”
          </p>
        </ALire>
        <p>
          The last is from Ra’zzir, a merchant they met in scenario 3. He is a Khajiit, one of the cat-folk, and he says “Ra’zzir” instead of “I.”
        </p>
        <ALire titre="The rain-soaked letter">
          <p>
            “Ra’zzir has three wagons stuck below a pass. Shepherds are blocking the road. They say some very polite strangers took three men from their village, and nobody has seen them since. Ra’zzir is polite too, and now people are pointing bows at him. He will pay whoever gets him through.”
          </p>
        </ALire>
        <p>
          The contact’s voice drops. “Pulleys, opened mail, very polite strangers. If you ask me, it’s the Thalmor every time. Their crates are going somewhere up in the mountains, and I’d bet they pass your milestone on the way. One of these people must have seen it.”
        </p>
        <p>
          Asked where to begin, the contact spreads both hands. “I’ve been up all night wondering. If you don’t go, I don’t know anyone else I can send.”
        </p>
        <p>
          Now tell your players what each job will cost and let them talk it over. Allow an hour or two of play per job. If anyone takes an interest in the glass of wine, Bren remembers serving it last night, but he has forgotten who it was for. It was for his thief.
        </p>
        <RuleBox title="Days ahead of the Thalmor" label="Rule">
          <p>
            The Thalmor’s scouts leave for the ruin in four days, and the main expedition in eight. Head Start counts the days left before the scouts set out. Write a 4 in the middle of the table, or a 3 if the party didn’t overhear the departure date in scenario 4, because the contact spent a day finding it out.
          </p>
          <ul>
            <li><strong>The hamlet:</strong> 2 points, return trip included.</li>
            <li><strong>The inn:</strong> 1 point.</li>
            <li><strong>The pass:</strong> 2 points, return trip included.</li>
            <li><strong>A day’s rest or a detour:</strong> 1 point.</li>
          </ul>
          <p>
            If the party splits up, only the longest job counts. Warn them that they may have to face five armed men at the hamlet, or five archers at the pass. Mercenaries will be waiting for them when they come out of the ruin, and the lower their Head Start, the more of them there will be.
          </p>
        </RuleBox>
        <Autrement titre="If the players turn down all three jobs">
          <p>
            The contact combs through old mining maps and eventually finds the milestone on one of them. The search costs 2 points of Head Start. Go to “The last evening in the city.”
          </p>
        </Autrement>
        <Autrement titre="If the contact was arrested in scenario 4">
          <p>
            The bookseller <Pnj slug="bookseller-nahla-bint-sahir">Nahla bint-Sahir</Pnj>, who set up their first meeting, fills the role until scenario 8. She is risking prison, and she wants twenty septims for it, septims being the gold coins of the Empire. A party with no money can pay her after the first job.
          </p>
        </Autrement>
      </BookSection>

      <BookSection title="The hamlet looted by night">
        <p>
          In Sheafdale, the harvest is rotting in the fields. For a week now, the eleven families have locked themselves in at nightfall and listened to footsteps outside. They think it’s draugr, the walking dead of the old tombs. Many of the villagers are Redguards, and to their people, striking the dead is sacrilege, so nobody has raised a hand against the visitors. On the fourth night, a couple named Orsel were strangled in their bed.
        </p>
        <p>
          The dead men are five looters with ash smeared on their faces. Last year, a Thalmor buyer came to the hamlet asking for Dwarf scrap, and a child showed him a pretty Dwemer cog. The buyer never learned which house it came from, so the looters are searching them all.
        </p>
        <p>
          The lockbox is in the hands of Odran Sel, a farmer. The Orsels were his neighbors. He has worked out that they died in his place, he has told no one, and his house is the last on the list. The looters will come tonight.
        </p>

        <BookHeading>Mira empties her purse onto the table</BookHeading>
        <p>
          When the party arrives, in the middle of the afternoon, the square is empty and the shutters are closed. A bucket lies tipped over by the well. Behind a window, a child asks if that’s them, the soldiers, and somebody shushes him.
        </p>
        <Plan id="act-ii/quiet-work-and-sharp-teeth" cle="hameau" />
        <p>
          <Pnj slug="elder-mira-tilsen">Mira Tilsen</Pnj> brings them into her kitchen. It’s cluttered with blankets, because those who no longer dare stay in their own homes sleep here. She clears a corner of the table and empties out a purse of thirty septims, nearly all of it in small coins.
        </p>
        <p>
          “Everybody gave something. Count it if you like, I’ve counted it twice. Have you eaten?” She looks around for bowls. “I’m the one who married the Orsels, and I’m the one who found them. The priest of Arkay won’t come up here while this is going on. So they’re waiting, and it isn’t right, keeping the dead waiting.”
        </p>
        <p>
          Arkay is the god of the dead, known to the Redguards as Tu’whacca. A body buried with his blessing will never rise again, or so people say. The Orsels haven’t had it, and for three days their neighbors have been hurrying past their door.
        </p>

        <BookHeading>Dead men who steal pulleys</BookHeading>
        <p>
          The party has a few hours before nightfall. Give them these clues without a roll as they look around, and let your players draw the conclusion.
        </p>
        <ul>
          <li><strong>In the barn,</strong> the padlock has been neatly picked. The grain is untouched, but a rope, some oil, and two pulleys are missing.</li>
          <li><strong>At the Orsels’ house,</strong> the floorboards have been torn up. The neighbors heard them cracking the night after the murder.</li>
          <li><strong>On the bedpost,</strong> a hand has left a smear of ash.</li>
        </ul>
        <p>
          The conclusion is theirs to reach: living men in disguise are looking for something hidden, and they are getting ready to climb down a deep hole. That hole is the shaft of the Hollow Brass.
        </p>
        <Choix
          options={[
            {
              quoi: 'Read the tracks in the fields',
              test: 'Survival or Perception DC 11',
              suite: 'Five pairs of boots, coming from the little wood. They have been through the houses in order, and Odran’s is the only one left.',
              rate: 'there’s no telling where they’ll strike next. That night, the looters surprise the party before they can set up an ambush.'
            },
            {
              quoi: 'Get Odran to talk',
              test: 'Speech DC 12',
              suite: 'He confesses, shows them the lockbox, and tells them about a ravine behind the little wood. If the party hides there, they have +2 to Stealth tonight.',
              rate: 'he retreats into his house. In the middle of the night he panics and crosses the yard to hide the lockbox somewhere else, in full view of the party and the looters.'
            },
            {
              quoi: 'Prepare the ground',
              suite: 'Near Wayrest, the rain-soaked wheat is tall enough to hide a man. Near Sentinel, the barley is too short, but a sluice gate can flood the field with water from the canal. The looters then get bogged down in the mud, and the party acts before them for the whole fight.'
            }
          ]}
        />

        <BookHeading>Odran heard something</BookHeading>
        <p>
          <Pnj slug="farmer-hadrin-sel">Odran Sel</Pnj>, a tall, thin Redguard, lives with his wife and children. He picked up some Dwemer cogs in the ravine, and his little ones spin them like tops. After the first raid, he hid the lockbox under the manger in his stable. The stable is across a small yard, and a ladder leads up to the flat roof of the house.
        </p>
        <Plan id="act-ii/quiet-work-and-sharp-teeth" cle="odran" />
        <p>
          On the night of the murder, he heard everything through the wall. He has been avoiding Mira ever since, and the secret is choking him. He starts by talking about the weather.
        </p>
        <p>
          “Looks like rain, I think. Well, maybe not.” He studies his boots. “I’ve got it. What they’re looking for. The Orsels, I heard them, that night. I told myself, that’s their dog. And I went back to sleep. Well, no. I didn’t go back to sleep. They don’t have a dog.”
        </p>
        <p>
          If they ask why he didn’t just hand the lockbox over, he did think about it. “And put it where? On my doorstep? Mira would see it before they did. You take it. Tomorrow, once they’re gone. But don’t tell her.”
        </p>
        <p>
          He keeps his word in the morning, even if he hadn’t confessed the day before, as long as the looters didn’t get the lockbox. Inside, the party finds a brass rod, a Dwemer tool that will give +2 to a single roll involving a mechanism in scenario 6.
        </p>

        <BookHeading>The looters cross the field</BookHeading>
        <p>
          In the middle of the night, five gray figures leave the little wood and head for Odran’s house. <Pnj slug="bandit-captain-ronvek">Ronvek</Pnj>, their leader, was thrown out of the Legion, the army of the Empire, for selling off his fort’s grain. He came up with the draugr so that the villagers would stay indoors and nobody would get hurt. But Skerr, one of his men, strangled the Orsels, and Ronvek is now as afraid of him as the hamlet is.
        </p>
        <p>Characters hiding near the field can hear them whispering.</p>
        <p>“Nobody gets touched tonight. Skerr, are you listening?”</p>
        <p>“I’m listening, chief.”</p>
        <p>“You were listening the other night, too.”</p>
        <Choix
          options={[
            {
              quoi: 'Set an ambush',
              test: 'Stealth DC 12, group roll',
              suite: 'Everyone’s first attack deals an extra 1d6 damage. A trap, or the lockbox set out as bait, gives +2 to the roll. Ronvek calls the retreat when the second looter goes down, and he surrenders if his way out is blocked.',
              rate: 'a looter spots the party. The fight starts without the extra damage.'
            },
            {
              quoi: 'Call out to Ronvek',
              test: 'Speech DC 13',
              suite: 'He raises a hand and his men stop. The party has +2 if they accuse Skerr by name.',
              rate: 'Skerr lunges at the nearest character, and the fight begins.'
            },
            {
              quoi: 'Let them get on with it, then follow them',
              test: 'Stealth DC 12',
              suite: 'First get Odran and his family safely to Mira’s, and tell your players this has to be done. Only one character rolls. The looters carry the lockbox off toward the mountain: play “Following the looters to the milestone.”',
              rate: 'halfway there, they turn around. The party has to fight or negotiate.'
            }
          ]}
        />
        <Autrement titre="If the party loses the fight">
          <p>
            Ronvek stops his men from finishing off the wounded and leaves with the lockbox. Mira stitches everyone up on her kitchen table. In the morning, a set of fresh footprints leads to the milestone.
          </p>
        </Autrement>

        <BookHeading>What to do with Ronvek and Skerr</BookHeading>
        <p>
          If Ronvek has surrendered or is negotiating, he wipes his face on his sleeve. Under the ash is an exhausted man of fifty, who has stopped looking at the characters and is staring at Skerr.
        </p>
        <p>“I said nobody gets touched.”</p>
        <p>
          “She was awake. She was going to scream, and the whole village would’ve come out. You were outside, chief. You asked me if it was taken care of, and I said yes.”
        </p>
        <p>
          If your players ask Ronvek why he kept him on, he answers without lowering his voice. “Because I sleep next to him.” He offers them a deal: they keep Skerr, and he walks away.
        </p>
        <Choix
          options={[
            {
              quoi: 'Take the deal',
              suite: 'He hands over Skerr and his employer’s note, then disappears with his other three men. Without the lockbox, he doesn’t dare show his face at the milestone, and he leaves the region.'
            },
            {
              quoi: 'Insist on arresting them all',
              suite: 'The guard would hang him right beside Skerr, and he knows it. He would rather fight.'
            }
          ]}
        />
        <p>
          The villagers tie Skerr to the well. Half the hamlet is calling for a rope, the other half wants to hand him over to the guard, and the shoving has started. Mira asks the party to decide, in front of everyone. “If it’s up to me, I hang him. And then I have to go on living here with the ones who didn’t want to.” Everyone will abide by what the characters say.
        </p>

        <BookHeading>Following the looters to the milestone</BookHeading>
        <p>
          After an hour’s walk in the dark, the looters stop at a standing stone beside a track. A man in gray steps out from behind it. He is a messenger for Vaelor, the young Thalmor spy who has been set on the characters’ trail. He counts the cogs one by one and pays Ronvek.
        </p>
        <p>
          “All we’re missing now is the vessel’s tablet. That one’s at the bottom of the great shaft.”
        </p>
        <p>“A vessel?” says Ronvek. “Up here?”</p>
        <p>
          The man in gray shuts the lockbox and heads back toward the city alone. The characters have just found Milestone Seven without drawing a sword. They can also get the lockbox back, brass rod included, if they dare to stop the messenger.
        </p>
        <Autrement titre="If the party attacks the man in gray">
          <p>
            He is a Thalmor soldier in plain clothes, and the five looters help him if they’re still around. The party recovers the lockbox. But Vaelor’s messenger never comes back, and Suspicion, which measures how hard the Thalmor are looking for the party, goes up by 1.
          </p>
        </Autrement>

        <BookHeading>The Orsels’ burial</BookHeading>
        <p>
          At dawn, the looters’ tracks can simply be followed back to the goat stone. Under the moss, a seven is carved. There are no crates left to steal: the Thalmor wagon came through the day before, and only packing wool and wheel ruts remain. The man in gray waited for the lockbox until the night was almost over, then left. If Ronvek talked early enough for the party to go and catch him there, use the box above.
        </p>
        <p>
          Ronvek, dead or alive, was carrying his employer’s note. The seal shows three feathers around an eye, like the one on the dossier, the papers stolen from the Thalmor that have made the characters hunted. A line links the milestone to a “great shaft” by way of the mine road. On the back, Ronvek has scrawled: “Tablet. Aethernautic vessel.”
        </p>
        <p>
          In the hamlet, the shutters are open, and the priest of Arkay has come up at last. Odran insisted on digging the grave himself. Mira thanks the party, then asks, “Why them? They didn’t have anything in that house.” Behind her, the shovel stops.
        </p>
        <p>If your players know the truth, say nothing and let them look at each other.</p>
        <Choix
          options={[
            {
              quoi: 'Keep Odran’s secret',
              suite: 'Mira nods and goes back to the others. Odran starts digging again, and he won’t look up for the rest of the day.'
            },
            {
              quoi: 'Tell Mira the truth',
              suite: 'The neighbors back away from Odran. He has to leave the hamlet with his family before evening, and he asks the party to escort them to the city. The contact will find him a job in a stable.'
            }
          ]}
        />
        <RuleBox title="One bowl too many" label="Something is off">
          <p>
            After the burial, Mira feeds everyone. When they are all seated, she stays on her feet with a bowl in her hand and counts the people around the table again.
          </p>
          <p>
            “That’s funny,” she says. “I got out my son’s.” She frowns. “I never had a son.” The bowl is small, with a blue fish painted in the bottom, and its rim is worn from years of use. She puts it away at the very top of the dresser, behind the others. If anyone brings it up again, she asks what bowl.
          </p>
          <p>
            <strong>For your eyes only:</strong> in another history of the world, Mira has a son, and that history has just brushed through ours. Your players will understand in scenario 10. There is nothing more to find here.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="The thief at the inn">
        <p>
          <Pnj slug="innkeeper-bren-kastor">Bren Kastor</Pnj>, an old soldier, put all his army pay into the Dark Lantern, and now he is watching it empty out. He promises fifty septims, a room, and meals to whoever unmasks the thief. He won’t have the guard involved, and he has one more condition, which he brings up while wiping a table that is already clean.
        </p>
        <p>
          “When you find out who it is, you tell me first. I’ve got my regulars. Some of them I’ve been feeding for years.” He goes on wiping. “Have some stew. It’s good tonight.”
        </p>
        <RuleBox title="The thief eats Bren’s soup" label="For the GM">
          <p>
            <Pnj slug="thief-kesta-rook">Kesta Rook</Pnj>, twenty-two, sleeps in a secret cubbyhole under the stairs. Her magic brooch wipes her face from people’s memories the moment they look away. Every evening, Bren saves some soup for a shy young girl, and he couldn’t describe her if he tried.
          </p>
          <p>
            She is going through people’s luggage for the three sheets of the dossier. The purses she takes are there to make it look like the work of an ordinary thief. The party’s bags are next.
          </p>
        </RuleBox>
        <RuleBox title="The Thalmor’s Suspicion" label="Rule">
          <p>
            Suspicion runs from 0 to 6 and measures how hard the Thalmor are looking for the party. It keeps the value it had at the end of scenario 4.
          </p>
          <p>
            In the city, a failed roll raises it by 1. If the roll missed by less than 5, the character succeeds anyway, but someone noticed. Outside the city, failed rolls don’t count.
          </p>
          <p>
            At 6, three soldiers attack the following night, as in “The night before departure,” and then Suspicion drops back to 3.
          </p>
        </RuleBox>

        <BookHeading>An evening in the common room</BookHeading>
        <p>
          That evening, about ten guests are left, and every one of them eats with a foot on their bag. A ribbon seller has tied hers to her ankle. Bren serves, counts the empty tables, and carries a glass of wine to the small table at the back, up against the back door, under the stairs to the bedrooms. Nobody seems to be sitting there.
        </p>
        <Plan id="act-ii/quiet-work-and-sharp-teeth" cle="auberge" />
        <p>
          Let your players go from table to table. Pip, the thirteen-year-old errand boy, introduces them to the victims: all new arrivals, all with their mail unsealed. Three of them ran into the thief. The first describes a big man with a beard, the second an old lady. The last begins a sentence and realizes the memory is gone.
        </p>
        <Choix
          options={[
            {
              quoi: 'Watch the room',
              test: 'Perception DC 13',
              suite: 'The guests all walk around the small table without looking at it. A young woman in a hood is sitting there, drinking her soup.',
              rate: 'the character only notices her once she already has a hand in a bag. An item or a sheet of the dossier has been stolen from the party.'
            },
            {
              quoi: 'Examine the back door',
              test: 'Perception or Lockpicking DC 12',
              suite: 'A latch hidden in the frame swings a panel open. The cubbyhole holds a blanket that’s too short and a soup bowl. Kesta will come back here to sleep, and the party only has to wait for her, with no further roll.',
              rate: 'wet footprints stop dead at a wooden wall, and the party can make nothing of them.'
            },
            {
              quoi: 'Set a trap for the thief',
              prix: 'Suspicion +1',
              suite: 'A letter pokes out of a bag, and someone says the name of Ammar, the man who stole the dossier, a little too loudly. Kesta comes closer, which gives +2 to spot her when watching the room. A talkative guest will repeat the name around the city.'
            }
          ]}
        />
        <p>
          The list of payments from scenario 4, if the party read it, includes the dates of three of the thefts. It gives +2 to every roll in the investigation.
        </p>
        <Autrement titre="If nobody finds the thief">
          <p>
            A floorboard creaks in the party’s room in the dead of night. One of the characters opens their eyes: Kesta is standing at the foot of the bed with a boot in her hand.
          </p>
        </Autrement>

        <BookHeading>Kesta tells them everything</BookHeading>
        <p>
          Kesta’s eyes search for a way out. If anyone reaches for her, she’s off across the rooftops, and it takes an Athletics roll, DC 14, to catch her. If they speak gently and stay clear of the door, she stays.
        </p>
        <p>
          “I don’t know anything. I didn’t take anything. Well, I did, but I don’t have it anymore.” She sits down on a step. “Does he know it’s me? Bren? ’Cause he puts bread with the soup now. I never asked him for bread. What are you going to tell him?”
        </p>
        <p>
          Let your players answer. When they ask her why she steals, the words come tumbling out.
        </p>
        <p>
          “My dad owed money. He died, and a High Elf bought up the debt. Syllandil, he’s called. He’s really nice, he always asks me if I’ve eaten. When I bring him something, he crosses out a line in his notebook. I looked, once. He adds new ones at the bottom.”
        </p>
        <p>
          Syllandil is the white-haired inquisitor who led the meeting in scenario 4. Ask your players whether their characters recognize him from this, and what they say about it in front of her. If they want to know what he’s after, she looks them over one by one.
        </p>
        <p>
          “Some people who read a dossier. That’s you, right? I was under the stairs the other morning, when you got the letters. I didn’t tell him anything. The day he finds you, he doesn’t need me anymore.”
        </p>
        <p>
          She gives them back their things, along with a page she stole from Syllandil and kept as protection. It’s the list of items the Thalmor are after, and one line is circled: “Tablet, known as the aethernautic vessel tablet. Great shaft, north of Milestone Seven, by the old mine road.” The name of that road is all the contact needs to locate the milestone.
        </p>
        <Autrement titre="If Kesta got away">
          <p>
            In the morning, Bren finds the cubbyhole open. The page and the party’s stolen belongings are still under the blanket. Kesta is running from Syllandil as much as from the characters, and she won’t talk to anyone. The thefts stop without Bren ever learning why, and he pays only twenty-five septims.
          </p>
        </Autrement>

        <BookHeading>What to do about Kesta</BookHeading>
        <p>
          Kesta wants to disappear, but she has no money and nowhere to go. If the party suggests lying to Syllandil, she turns pale. “If he figures it out, he won’t yell. He’ll ask me if I’ve eaten, and he’ll close the door.” Your players should make this decision knowing what she is risking.
        </p>
        <Choix
          options={[
            {
              quoi: 'Hide her',
              prix: 'Suspicion +1',
              suite: (
                <>
                  <Pnj slug="healer-maren-dusk">Maren Dusk</Pnj>, the neighborhood healer, takes her in at her infirmary for free. She’s safe there, with her brooch at her collar, and she promises the party a favor. Syllandil has lost his spy and starts a search.
                </>
              )
            },
            {
              quoi: 'Convince her to lie to Syllandil',
              test: 'Speech DC 13',
              suite: 'She keeps her cubbyhole, gives up stealing, and invents imaginary travelers for Syllandil. Suspicion drops by 2, or by 1 if the roll missed by 1 to 4. From now on, the danger is hers.',
              rate: 'fear wins out and she runs. Just this once, Suspicion doesn’t change.'
            },
            {
              quoi: 'Hand her over to the guard',
              prix: 'Suspicion +2',
              suite: 'From her cell, she tells them everything she knows about the characters. Bren, furious at having had soldiers in his inn, pays them twenty-five septims and throws them out.'
            }
          ]}
        />
        <p>
          If she is hidden or lying to Syllandil, Bren counts out the fifty septims and asks for the thief’s name. When he hears it, he stirs his pot for a long time. “She could’ve told me about it. The debt.” Then he fills a bowl, cuts some bread, and asks where he should take it.
        </p>
        <Autrement titre="If Maren is already hiding someone">
          <p>
            Maren has only one bed. If it’s taken by Sera Linne, the apprentice rescued in scenario 4, the bookseller Nahla puts Kesta up in the back of her shop for twenty septims.
          </p>
        </Autrement>
      </BookSection>

      <BookSection title="The shepherds blocking the road">
        <p>
          <Pnj slug="caravan-master-razzir">Ra’zzir</Pnj> is waiting in the inn yard, in an embroidered jacket, covered in dust. The party met him in Leanwell, where he was looking for his mule, and if you are playing in Sentinel, he traveled here with them. In Wayrest, a new client has brought him to the city. He asks how everyone slept and whether they’ve had breakfast, and then he talks money.
        </p>
        <p>
          “Thirty septims this morning and thirty on the other side. Ra’zzir thinks this is fair. In Leanwell, he saw a wanted poster with faces on it, and he told nobody. So you, my friends, will not ask Ra’zzir why he is in a hurry.”
        </p>
        <p>
          A client has paid him very well to deliver a crate in the mountains without opening it. It’s riding in the third wagon, under sacks of pepper, and it belongs to the Thalmor.
        </p>
        <Autrement titre="If Ra’zzir is dead or has fallen out with the party">
          <p>
            His niece Zahrasha wrote the letter and leads the wagons. She offers the same deal and takes his place throughout this job.
          </p>
        </Autrement>

        <BookHeading>The crate hidden under the pepper</BookHeading>
        <p>
          The climb takes a morning, at the pace of the mules. The wheel on the second wagon squeals with every turn. At the last halt, a jolt shifts the sacks in the third, and a smell of oil mixes with the pepper. Ask your players who goes to look.
        </p>
        <p>
          There’s a crate, sealed with the Thalmor stamp, three feathers around an eye. It’s full of Dwemer parts packed in wool. A label is nailed inside the lid: “Leave at Milestone Seven, old mine road, past the pass. To be completed with the tablet of the aethernautic vessel, at the great shaft. Then Alinor.”
        </p>
        <p>
          “Ra’zzir smelled the oil, yes. He was well paid not to look, so he did not look.” If they reproach him for keeping quiet, he seems honestly surprised. “You would have asked for more money.”
        </p>
        <p>
          The characters now know where the milestone is, just beyond the pass. They still have to get past the shepherds with this crate on their hands.
        </p>
        <Choix
          titre="During the halt"
          options={[
            {
              quoi: 'Examine the Dwemer parts',
              test: 'Lore (Dwemer) DC 13',
              suite: 'Knees and elbows. Put together, they would make a metal man as tall as a tower.',
              rate: 'one of the parts starts to hum and the mules panic. The noise carries all the way to the pass, and the shepherds’ leader will go straight to the third wagon.'
            }
          ]}
        />

        <BookHeading>A pile of rocks across the road</BookHeading>
        <ALire>
          <p>
            The road makes one last bend between two steep slopes and runs into a rockfall taller than a man. The stone is scarred with fresh pickax marks. Behind you, the drivers curse and haul on their brakes.
          </p>
          <p>
            “That’s far enough!” The voice is hoarse. On the slope to your right, five people huddle in blankets around a dead fire. A woman gets to her feet, bow in hand, her lips chapped by the cold. “Tell your merchant to get down. And you, let me see your faces.”
          </p>
        </ALire>
        <Plan id="act-ii/quiet-work-and-sharp-teeth" cle="col" />
        <p>
          The shepherds’ leader wants to know where the three men from her village are. Some well-dressed strangers hired them as guides to the Hollow Brass, and there’s been no word since. She brought half a hillside down onto the road, and she’s waiting for those strangers to come back through. Her name is Ysolde near Wayrest, among the heather and the fog, and Hajar near Sentinel, where the dry wind carries voices a long way.
        </p>
        <p>She calls to Ra’zzir without leaving her slope. “Are you with the ones who took our men?”</p>
        <p>“Ra’zzir is with nobody. Ra’zzir is carrying pepper.”</p>
        <p>“With them it was saffron. Open the wagons.”</p>
        <p>
          Ra’zzir gives the characters a pleading look. The stamp on the crate was also on the strangers’ papers, and if the leader finds it on her own, she’ll take the party for their accomplices. Ask your players what they say to her.
        </p>
        <Choix
          options={[
            {
              quoi: 'Give the leader the crate',
              prix: 'Suspicion +1',
              suite: 'She clears the road and leads the party to the milestone herself. The Thalmor will want to know who took their crate. Ra’zzir has lost a big client, and he keeps the last thirty septims.'
            },
            {
              quoi: 'Promise to look for her three men',
              test: 'Speech DC 13',
              suite: 'She holds on to the crate until they return and lets the wagons through. Ra’zzir pays in full. If the roll missed by 1 to 4, she still agrees, but the party has to clear the rocks without help, and it takes all night.',
              rate: 'she seizes the third wagon and everything in it. When they arrive, Ra’zzir pays only fifteen septims.'
            },
            {
              quoi: 'Turn back and take the trail',
              test: 'Survival DC 12, group roll',
              suite: 'All the leader wants is for nobody to get through, and wagons going back down suit her fine. The party returns by night: play “Taking the goat trail.”'
            },
            {
              quoi: 'Force their way through',
              suite: 'Five archers shoot from behind boulders, ten meters up. It takes a round of climbing to reach melee range. At the first death, on either side, the shepherds stop fighting.'
            }
          ]}
        />
        <p>
          If the party mentions the Hollow Brass, the leader lowers her bow. “So you’re going down there. Me, I went as far as the edge of the shaft. I called out, and I went home.” She puts her arrow away. “Come back and tell me what happened to them. Even if they’re dead. I’ve got three mothers asking me every morning.” If your players make that promise, write it down.
        </p>

        <BookHeading>Taking the goat trail</BookHeading>
        <p>
          The trail leaves the road on the left, below the rocks, and runs along a ravine. The wagons have to be pushed along it by hand, without a light, while the shepherds cough just overhead. Call for the group roll at that point. If it fails, the squealing wheel gives way and the second wagon tips over the edge. The party gets through, but Ra’zzir cuts his final payment to fifteen septims.
        </p>
        <p>
          At the milestone, a man in gray takes delivery of the crate and assumes the characters are ordinary bodyguards. Suspicion drops by 1, and the Dwemer parts will be shipped to Alinor. If they would rather take the crate back from him, he is a Thalmor soldier in plain clothes. In that case Suspicion rises by 1 instead of dropping, and Ra’zzir pays nothing more.
        </p>
        <Autrement titre="If a shepherd dies">
          <p>
            The others carry the body away without a word and leave the road open. The crate is delivered just as it would be by the trail. In scenarios 6 and 7, the people of the pass will refuse to help the party in any way.
          </p>
        </Autrement>
        <Autrement titre="If the shepherds win the fight">
          <p>
            The leader seizes the crate, has the wounded bandaged, and shows them the way back. If the characters hadn’t read the label, Ra’zzir tore it off in time and gives it to them. He keeps his last thirty septims.
          </p>
        </Autrement>
        <Autrement titre="If nobody opened the crate">
          <p>
            As he parts from the party, Ra’zzir slips them the label, which says where the milestone is. The last thing he wants is for someone to find it in his pockets.
          </p>
        </Autrement>
      </BookSection>

      <Adversaires
        liste={[
          { nom: 'Ronvek', sante: 12, garde: 12, attaque: 13, degats: '1d8', note: 'Leader of the looters at the hamlet. Surrenders if his way out is cut off.' },
          { nom: 'Looter', nombre: '4, including Skerr', sante: 8, garde: 11, attaque: 11, degats: '1d6', note: 'At the hamlet. Flees at half Health, except Skerr, who fights to the end.' },
          { nom: 'Shepherd of the pass', nombre: '4', sante: 8, garde: 11, attaque: 11, degats: '1d6', note: 'Shoots from cover behind a rock, above the road.' },
          { nom: 'The shepherds’ leader', sante: 12, garde: 12, attaque: 13, degats: '1d8', note: 'Fights with a bow, from the same place.' },
          { nom: 'Thalmor soldier in plain clothes', nombre: '3', sante: 12, garde: 12, attaque: 13, degats: '1d8', note: 'Three at the inn if Suspicion reaches 6, and they leave as soon as they have the papers. The man in gray at the milestone has the same numbers, but he is alone.' }
        ]}
      />

      <BookSection title="The last evening in the city">
        <p>
          The characters know where the milestone is. Their contact is waiting at the Dark Lantern to get them ready for the journey, or at Nahla’s bookshop if Bren threw them out.
        </p>
        <Autrement titre="If the party heads for the ruin without going back to the city">
          <p>
            The milestone is very close to both the hamlet and the pass. Remind your players that the contact is putting together some equipment for them. If they go anyway, they regain 1 point of Head Start and you skip this evening, along with its gift and Riven’s visit.
          </p>
          <p>
            Mira or the shepherds’ leader introduces them to Yara, the guide, and sends word to the contact. Yara knows about the way in through the shaft, since the main door is sealed. The meaning of “aethernautic vessel” will have to wait for the bottom of the ruin. If Salim was holding the dossier, he’ll bring it back at the end of scenario 7.
          </p>
        </Autrement>

        <BookHeading>The people the party turned down</BookHeading>
        <p>
          Before the contact arrives, bring in one person for each job the party refused. They don’t ask for anything, and your players can talk to them or offer them food or money. It’s too late to take the job after all.
        </p>
        <ul>
          <li>
            <strong>The hamlet.</strong> Mira has walked all day to sell the Orsels’ dishes and pay for their burial. The looters found the lockbox and broke Odran’s arm when he tried to stop them. They won’t be back. “It was at his place all along. He told me yesterday. I don’t know yet if I’m speaking to him.”
          </li>
          <li>
            <strong>The inn.</strong> Bren sets a bowl of soup and some bread on the small table at the back, and later takes them away, cold. The shy young girl never came. Syllandil has sent Kesta to another inn, and the thefts here have stopped. “Did she ever talk to you? She was eating well, though.”
          </li>
          <li>
            <strong>The pass.</strong> Ra’zzir took the trail by night and lost a wagon in the ravine. He delivered his crate. He orders drinks for everyone, all smiles. “The shepherds are still up there. They have no more wood. Ra’zzir left them a little, and he does not know why he is telling you this.”
          </li>
        </ul>

        <BookHeading>The contact knows the term</BookHeading>
        <ALire>
          <p>
            The last guests have gone up to bed. Under the iron lantern, the letters have given way to a big map covered in pencil lines, with a tea stain in the middle of the sea. Your contact traces an almost vanished road with one finger and sets a pebble at the foot of the mountains.
          </p>
          <p>
            “There’s your milestone, less than a day from here. I turned the city archives upside down, and people have been tying their goats to it.” The lamp slides across the table toward you. “Show me what else you found.”
          </p>
        </ALire>
        <p>
          Let your players bring out Kesta’s page, Ronvek’s note, or the label from the crate, and read the words “aethernautic vessel” for themselves. If they didn’t bring anything back, the contact found the words in the margin of an old map. The contact reads the line twice before looking up.
        </p>
        <p>
          “It’s a flying ship. It crosses the Void, the great dark between our world and the others.”
        </p>
        <p>
          Wait for your players’ questions, and answer with what the contact knows.
        </p>
        <ul>
          <li><strong>Is that real?</strong> “The Empire had some, once. They cost so much magic that it gave them up.”</li>
          <li><strong>What do the Thalmor want with one?</strong> “I have no idea. But they’ve already had people killed over that tablet, and I’d much rather you got there first.”</li>
          <li><strong>How do we get there?</strong> “Two days on foot, past the milestone, then due north along the mine road. The main door is sealed, so you’ll have to go down the shaft. I’ve found you a guide, Yara. Don’t expect much conversation.”</li>
          <li><strong>And the parts in Ra’zzir’s crate?</strong> “Knees and elbows, on a ship? No. They’d make more sense for that big construction site of theirs, near Alinor.” That’s a good guess, since the Thalmor are rebuilding a metal giant there, but don’t say any more than this.</li>
        </ul>

        <BookHeading>The contact’s gift</BookHeading>
        <p>
          <strong>In Wayrest,</strong> Celinne hands them a Dwemer manual she has translated over several sleepless nights. It gives +2 to a single Lore roll in the ruin. “If there are inscriptions on the walls, copy them down, even the small ones. Especially the small ones.” She blushes. “And come back, of course. I should have started with that.”
        </p>
        <p>
          <strong>In Sentinel,</strong> two mules loaded with rope and provisions are waiting in Salim’s courtyard, and the journey won’t require any rolls. If Salim was holding the dossier, he has slipped it under a sack of dates. “Eat the dates first, they don’t do well in the mountains. Neither do I, my friends, or I’d be coming with you.”
        </p>
        <Autrement titre="If Nahla is replacing the contact">
          <p>
            Nahla lends them her annotated mine survey, which also gives +2 to a single Lore roll in the ruin. If Salim had buried the dossier in a cargo of salt, she got it out before the Thalmor searched the place, and she returns it to the party.
          </p>
        </Autrement>

        <BookHeading>Riven Sloane comes to collect</BookHeading>
        <p>
          The forger <Pnj slug="riven-sloane">Riven Sloane</Pnj> made a fake wanted poster for the party in scenario 3. If he is still owed a favor for it, he pulls up a chair and joins them at the table. Otherwise, skip this scene.
        </p>
        <p>
          “You owe me a favor. I don’t want money, I want a name. Last winter I delivered some crates marked with three feathers, and my partner opened one. They killed him for it.” He smooths a crease in the tablecloth. “Tobin was… well, he worked with me. Which one of those people pays the others?”
        </p>
        <p>
          It’s Syllandil. If they ask Riven what he’ll do with the name, he says he promised it to Tobin’s wife, and as for what comes after that, he doesn’t know yet. He can smell a false name right away. Treat that lie as a refusal.
        </p>
        <Choix
          options={[
            {
              quoi: 'Give him Syllandil’s name',
              prix: 'Suspicion +1',
              suite: 'The debt is paid. Riven questions half the city without any caution at all, and the Thalmor start wondering who tipped him off.'
            },
            {
              quoi: 'Refuse',
              prix: 'Head Start -1',
              suite: 'He gets the name from one of the spy Vaelor’s men, in exchange for the hour of the party’s departure. The mercenaries move up their own departure. The debt is settled all the same.'
            }
          ]}
        />
        <p>
          S’rifa, the smuggler who escaped with them in scenario 1, will wait until scenario 8 to call in her own favor.
        </p>

        <BookHeading>Kesta returns the favor</BookHeading>
        <p>
          If the party hid Kesta, one of the players reaches for the bread and finds her standing right at the table. She has just stolen, off Syllandil’s own desk, the descriptions of each character he wrote up for his soldiers. Let your players ask what he put about them, and make up a line for each one. “For you he put ‘looks tired.’ I mean, he’s not wrong.” Suspicion drops by 1.
        </p>

        <BookHeading>The night before departure</BookHeading>
        <p>The party goes up to bed. What happens next depends on Suspicion.</p>
        <p>
          <strong>At 2 or less,</strong> Pip comes to say goodbye and turns down the coin they offer him. “I’ve already been paid. A gentleman wanted to know which gate you were leaving by. I said the north one. So go out the south and walk around.” Nobody sees the party leave the city.
        </p>
        <p>
          <strong>At 3 to 5,</strong> a man they already passed that morning is waiting under the window. He looks up, strolls off, and goes to describe the characters to Vaelor. In scenario 7, the mercenary captain will recognize them at first glance.
        </p>
        <p>
          <strong>At 6,</strong> three Thalmor soldiers in plain clothes break down the door of their room in the middle of the night. They have come for the sheets of the dossier or, if they already have those, for the copy of the map. If the party is staying with Nahla, the attack happens in the back of her shop.
        </p>
        <Plan id="act-ii/quiet-work-and-sharp-teeth" cle="chambre" />
        <p>
          If Celinne had a copy of the dossier, another patrol seizes it from her home at the same hour.
        </p>
        <Choix
          titre="How the attack ends"
          options={[
            {
              quoi: 'The party fights off the soldiers',
              suite: 'The papers are safe, and it would be wise to leave before dawn.'
            },
            {
              quoi: 'The party loses the fight',
              prix: 'Head Start -1',
              suite: 'The papers are gone. The day of departure was noted in a margin, and Vaelor hurries his men along. If the party had no papers at all, one character is taken away, questioned by Syllandil, and released the next day with a spy on their heels.'
            }
          ]}
        />
        <Autrement titre="If Suspicion reaches 6 before the last evening">
          <p>
            The attack comes that same night. In that case, losing doesn’t cost any Head Start, because the departure date isn’t written down anywhere yet. The contact redraws the map from memory if it was stolen.
          </p>
        </Autrement>

        <BookHeading>Setting out</BookHeading>
        <ALire>
          <p>
            It’s still night, and the streets are empty. Outside the walls, a small, wiry woman is waiting for you with a blue rope slung across her shoulder. To your left, Masser, the great red moon, is almost touching the horizon. Ahead of you, the mountain is solid black.
          </p>
          <p>
            The woman counts you off with a fingertip. Then she looks down at your feet, and she goes on looking for quite some time. “Those are the only shoes you’ve got?”
          </p>
        </ALire>
        <p>
          Let your players answer <Pnj slug="guide-yara-stonepath">Yara Stonepath</Pnj>, their guide. She sets off without checking that they’re following, and the session ends there. Scenario 6 picks up that evening, around a campfire.
        </p>
      </BookSection>

      <BookSection title="What to write down for later">
        <p>
          Each character gains +1 in a skill they used during this chapter.
        </p>
        <p>
          Also write down the final Head Start, with a minimum of 0, then check off what happened at your table.
        </p>
        <Bilan
          lignes={[
            { fait: 'At least 2 points of Head Start are left.', change: 'Three mercenaries will be watching for the party outside the ruin.', quand: 'Scenarios 6 and 7' },
            { fait: '1 point of Head Start is left.', change: 'There will be four mercenaries.', quand: 'Scenarios 6 and 7' },
            { fait: 'No Head Start is left.', change: 'There will be five mercenaries, and their scouts will spy on the descent into the shaft.', quand: 'Scenarios 6 and 7' },
            { fait: 'Suspicion is 3 or more at departure.', change: 'The mercenary captain will recognize the characters.', quand: 'Scenario 7' },
            { fait: 'Odran gave up his lockbox.', change: 'The brass rod gives +2 to a single roll involving a mechanism.', quand: 'Scenario 6' },
            { fait: 'Mira knows why the Orsels died.', change: 'If the party told her, Odran lives in the city with his family and works in a stable.' },
            { fait: 'The party rid the hamlet of the looters.', change: 'The harvest is saved. Legate Serena, a general of the Empire, will hear about it and be more willing to listen to the party.', quand: 'Scenario 8' },
            { fait: 'Kesta is hidden, or she is lying to Syllandil.', change: 'The spy Silene Noct, whom the party hasn’t met yet, will find it easier to trust them.', quand: 'Scenario 8' },
            { fait: 'No shepherd died at the pass.', change: 'A shepherd will come for news outside the ruin, promise or no promise. If they tell him the truth, his people will help the party against the mercenaries.', quand: 'Scenarios 6 and 7' },
            { fait: 'A shepherd died because of the party.', change: 'No shepherd will come for news. If the party escapes by the scree slope near the ruin, stones will be thrown at them.', quand: 'Scenarios 6 and 7' },
            { fait: 'The party let Ra’zzir’s crate or Odran’s lockbox go.', change: 'Vedran Relas, the envoy from Morrowind, saw that delivery go by and will demand an explanation. A job they refused doesn’t count.', quand: 'Scenario 8' },
            { fait: 'The party received the gift from the contact or Nahla.', change: 'The manual and the survey give +2 to a single Lore roll. Salim’s mules mean no rolls during the journey.', quand: 'Scenario 6' },
            { fait: 'The Thalmor soldiers took the papers.', change: 'The party remembers the way, but has no proof left against the Thalmor.', quand: 'Scenario 8' }
          ]}
        />
      </BookSection>
    </ScenarioPage>
  )
}
