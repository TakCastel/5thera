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

export const metadata: Metadata = { title: 'Whispers in the Great City' }

export default function Page() {
  return (
    <ScenarioPage id="act-ii/city-of-paper-and-quiet-knives">
      <BookSection title="In short">
        <p>
          Your players enter a great port on the Iliac Bay with a map stolen from the Thalmor, the faction in power among the High Elves. It leads to a mountain ruin, the Hollow Brass, but it’s written in numbers and miners’ signs. A friend from prison gave them the name of someone who can decipher it. For weeks now, that person has been in hiding.
        </p>
        <p>
          They have three days to find them, win their trust, and spy on a secret Thalmor meeting. Meanwhile, a charming young elf is asking about them in every inn in town. Let your players enjoy lying, changing names, and spotting a face in the street that they saw the day before. Any bit of small talk can help them or give them away.
        </p>
      </BookSection>

      <BookSection title="What the players don’t know">
        <p>
          The charming elf is <Pnj slug="agent-vaelor">the spy Vaelor</Pnj>. His superiors put him in charge of hunting the escapees after Justiciar Larethil failed. She had attacked Fort Breakstone to recover three sheets stolen by the bookkeeper <Pnj slug="ammar-al-rihad">Ammar al-Rihad</Pnj>. Vaelor doesn’t go chasing down roads. The thieves will need a scholar to read those sheets, so he waits for them where the scholars live. He wants the papers, the copy if there is one, and the name of everyone who has read them.
        </p>
        <p>
          In both cities, he passes himself off as an antiques buyer who has been robbed, and he promises a reward. That’s his excuse for looking through the gate register and questioning the healers. In Wayrest, the guards know his real job and have orders to help him.
        </p>
        <p>
          The three sheets prove that the Thalmor are buying up Dwemer machines everywhere they can, the work of a people of engineers who vanished thousands of years ago. They’re using them to rebuild a metal giant, the Numidium. Nobody in the city knows that name, not even Vaelor, and your players mustn’t hear it yet.
        </p>
      </BookSection>

      <BookSection title="In the characters’ bags">
        <p>
          Have everyone empty their bags before you start. The party has either Ammar’s dossier, a leather case sealed with three feathers around an eye, or the copy of the map, drawn in prison by the smuggler S’rifa. They also have half of a small bone stick. Ammar’s friend keeps the other half, and the two pieces fitted together will serve as a password.
        </p>
        <p>
          The common purse holds about twenty septims, the gold coins of the Empire, or nothing if everything was left at the fort. A good weapon is worth thirty.
        </p>
      </BookSection>

      <BookSection title="The city at the end of the road">
        <p>
          Open with the city chosen at the end of scenario 3. The story is the same on both sides of the bay, but people lie differently in each. We’ll use “the contact” for Ammar’s friend, who is Celinne in Wayrest and Salim in Sentinel.
        </p>

        <BookHeading>Wayrest and its bells</BookHeading>
        <ALire>
          <p>
            You hear Wayrest before you see it. Every guild has its own bell, no two of them agree on the time, and everybody shouts to be heard over the din. Behind the city wall, slate roofs climb a hill. The air smells of wet wool and warm beer.
          </p>
          <p>
            Bunches of dried herbs hang on the doors outside the walls. An old woman is selling them along the line. “Keeps off werewolves! Two for a septim!” Nobody laughs, and plenty of people buy. Farther on, under the arch, two High Elves in black and gold robes watch the travelers go by. The city guards are standing behind them.
          </p>
        </ALire>
        <p>
          Wayrest belongs to the Bretons of High Rock, a people descended from both humans and elves, with magic in many of their families. The province has stayed in the Empire, and the peace treaty allows the Thalmor to conduct investigations there. You need a document for everything here. A forged one gives +2 to Speech, but on a roll that falls short by 5 or more, the fraud is discovered and Suspicion, explained below, goes up by 2 instead of 1.
        </p>
        <p>
          In the line, <Pnj slug="scribe-pellan-wyr">Pellan Wyr</Pnj>, a scribe at the archives, is telling his troubles to anyone who’ll listen. The Thalmor have reserved nine shelves in his library, all of them on the Dwemer and the moons. “The Dwemer, all right, that I can understand. But the moons? Who’s scared of a book about the moons?” He doesn’t have the answer. The Thalmor are preparing a voyage to Masser, the great red moon, and the party will find that out in scenario 6.
        </p>

        <BookHeading>Sentinel and its wooden swords</BookHeading>
        <ALire>
          <p>
            The road runs down to the sea between two rows of horses for sale. Sentinel is white from end to end, and so noisy that you can’t tell the blacksmiths’ hammers from the hoofbeats. It smells of cumin, tar, and horse dung.
          </p>
          <p>
            Against the city wall, some thirty children are practicing the same move over and over with wooden swords. Their old swordmistress corrects an elbow with the tip of her cane. A merchant with pointed ears crosses the street. The cane stops, so do the children, and thirty pairs of eyes follow him until he lowers his hood. He’s a Wood Elf. The lesson starts again.
          </p>
        </ALire>
        <p>
          The Redguards have revered the sword since Yokuda, the continent of their ancestors, which the sea swallowed. When the Empire gave up southern Hammerfell to the High Elves, they rejected the treaty, went on fighting alone, and took back their land. The Thalmor are banned from the city. A coin slipped into the right hand, though, gives +2 to Speech. On a roll that falls short by 5 or more, its new owner keeps the coin and reports the party, and Suspicion goes up by 2 instead of 1.
        </p>
        <p>
          On the docks, a rumor has been going around since summer. Strangers are paying the price of silver for Dwemer scrap, and the junk dealer who refused to sell found his shop burned down.
        </p>
      </BookSection>

      <BookSection title="The clerk at the south gate">
        <p>
          The line moves toward a small table and a big register. Explain the following rule to the players while they wait their turn, because it starts here.
        </p>
        <RuleBox title="What the Thalmor know about the party" label="Rule">
          <p>
            Write “Suspicion” on a sheet of paper everyone can see, with a number from 0 to 6. You’ll need it in scenario 5 too.
          </p>
          <p>
            <strong>At the start.</strong> 0 points. Add 1 if the Thalmor already know their faces (end of scenario 3), and 1 if they bring weapons or a uniform of the Legion, the army of the Empire, into the city.
          </p>
          <p>
            <strong>Failed roll in the city.</strong> +1 point, even for a group roll. If the roll fell short by 1 to 4 points, the character succeeds anyway, and this point is their minor complication. If it fell short by 5 or more, read “On a failure.” When a failure mentions Suspicion, that replaces this point and isn’t added to it. Fights and interrogations don’t count.
          </p>
          <p>
            <strong>At 3,</strong> Vaelor has their description. Bren, the innkeeper, warns them and recommends Maren’s infirmary. From now on, the contact will only meet them in the cellar of the bookshop.
          </p>
          <p>
            <strong>At 6,</strong> the party is arrested (“If the party gets arrested”), then the number drops back to 3.
          </p>
          <p>
            <strong>To lower it by 1,</strong> there are three ways, each usable once: change clothes and inns, pay to have a register or a description altered, or spend a whole day in hiding.
          </p>
        </RuleBox>
        <p>
          <Pnj slug="gate-clerk-oren-hale">Oren Hale</Pnj>, the clerk, has kept this register for eleven years. He doesn’t mind lies, as long as his page stays tidy. In Wayrest, the forger <Pnj slug="riven-sloane">Riven Sloane</Pnj> left the party with false papers before turning back. In Sentinel, the merchant <Pnj slug="caravan-master-razzir">Ra’zzir</Pnj> has gone in by the caravan gate. Either way, the characters are on their own, and they need a name, a trade, and a reason to be here. Give them two minutes to agree on it in whispers. The traveler ahead of them has just gotten his own village wrong, and two guards are walking toward him.
        </p>
        <p>
          “Next. Name, trade, purpose of visit. One person talking, please.” Oren dips his pen. He only looks up at the first hesitation. “You were a draper a minute ago, back there in the line.”
        </p>
        <p>
          If a player asks him about the register, he points to a column of underlined names. “There’s an antiques buyer who comes to look at it in the evening. He was robbed, he’s after the thieves. He’s underlined some very respectable people.”
        </p>
        <Choix
          options={[
            {
              quoi: 'Make up a story',
              test: 'Speech DC 11',
              suite: 'The false names go in the register, next please. Riven’s papers give +2.',
              rate: 'the party gets in, with the words “check again” next to their names. Suspicion +1, or +2 if they showed false papers.'
            },
            {
              quoi: 'Give their real names',
              prix: 'Suspicion +1',
              suite: 'Vaelor has the list of the fort’s prisoners and spots them that same evening. Suspicion doesn’t change if Sergeant Dalia declared them dead in scenario 1.'
            },
            {
              quoi: 'Buy a line in the register',
              prix: '20 septims',
              suite: 'Oren writes whatever they dictate. He also puts down their real description on a second page, which he’ll sell to Vaelor on the third evening. Suspicion will then go up by 1.'
            },
            {
              quoi: 'Sneak past behind his back',
              test: 'Stealth DC 12, group roll',
              suite: 'A wagon tarp will do, or a horse untied at the right moment. The register holds no trace of them.',
              rate: 'a guard drags them back to the table by the collar. Oren writes “check again.” Suspicion +1.'
            }
          ]}
        />
        <Autrement titre="If the party wants to get Oren’s second page back">
          <p>
            Pip, the errand boy at the inn, knows about the racket and tells anyone who treats him well. Oren will give up his page for forty septims or a good weapon, provided they come before the meeting on the third evening.
          </p>
        </Autrement>
      </BookSection>

      <BookSection title="A bed and a little money">
        <Plan id="act-ii/city-of-paper-and-quiet-knives" cle="ville" />
        <p>
          Everything is within a twenty-minute walk. For this first day, let the players wander around, sell what they can, and choose where to sleep. They’ll meet the bookseller and the contact on the second day, and spy on the Thalmor on the third evening. Wherever they ask a question, show them a young elf in a brown coat at the end of the street, already thanking someone.
        </p>

        <BookHeading>The elf at the Dark Lantern</BookHeading>
        <p>
          The Dark Lantern, on the market square, is the travelers’ inn. <Pnj slug="innkeeper-bren-kastor">Bren Kastor</Pnj>, the owner, an old soldier, serves a thick stew and never asks his guests where they’re from. On the first evening, if Suspicion is 2 or less, the elf in the brown coat is having dinner there alone. Even if their portrait is going around at the border, he hasn’t received it yet. All he sees is a group of tired strangers, and he pulls up a chair for them.
        </p>
        <p>
          “Take this one, it doesn’t wobble. You’ve come a long way. Ten days? Forgive me, it’s your boots, I’m an antiquarian, I put a date on everything I see.” He orders a round. “Some old papers of mine were stolen. Worthless, except to me. If anyone were to ask you for a translator, would you think to let me know?”
        </p>
        <p>
          He wants to know their names, their trade, and which road they took. Play the conversation without a roll and compare their answers with Oren’s register. At the first contradiction, he smiles and writes a line in his notebook, and Suspicion goes up by 1. If the players turn down the drink, he apologizes for bothering them. If they ask about the papers, he talks of old family letters, then pays and holds the door for them. The players will see him again at the meeting, and then they’ll know who they were drinking with.
        </p>
        <Autrement titre="If the party exposes Vaelor or another spy in the street">
          <p>
            In Wayrest, the guard arrests the accuser. Their friends have to apologize and pay to get them back. In Sentinel, the crowd throws the spy out of the city, but the whole neighborhood has seen the characters and Suspicion goes up by 2. The following night, two Thalmor soldiers in plain clothes come for revenge. If the spy was Vaelor, he gets back in by sea before the meeting, in a different coat.
          </p>
        </Autrement>

        <BookHeading>Wet footprints in the morning</BookHeading>
        <p>
          In the morning, Bren is on his hands and knees scrubbing the floor. Wet footprints lead from the back door, which he locked himself, to the foot of the stairs. There they simply stop. “A leak,” he says when they catch him at it.
        </p>
        <RuleBox title="The thief under the stairs" label="For the GM">
          <p>
            Kesta Rook lives in a cubbyhole hidden under the steps. At night she searches the luggage for the Thalmor, and her magic brooch wipes her face from everyone’s memory. The party will meet her in scenario 5. If a character keeps watch, she stays in her hiding place and the floor is dry in the morning. Bren notices, and that’s what will give him the idea of hiring the party.
          </p>
        </RuleBox>

        <BookHeading>Lysa the fence</BookHeading>
        <p>
          West of the market, <Pnj slug="fence-lysa-venn">Lysa Venn</Pnj>, a small red-haired Breton covered in rings, sells crockery by day and stolen goods at any hour. There’s a door behind her curtain. For a coin, she lets customers in a hurry slip out that way.
        </p>
        <p>
          “Oh, sweetheart, that’s pretty. Is it yours? No, don’t answer that. Half price, and I never saw you.”
        </p>
        <p>
          In fact she never forgets a face, and Vaelor buys descriptions from her. When Suspicion reaches 3, it’s because she has talked about the party. Nahla, the bookseller they’ll meet on the second day, knows this and sells the secret for twenty septims.
        </p>
        <Choix
          options={[
            {
              quoi: 'Sell to Lysa',
              suite: 'Half price, cash in hand, no questions asked. A good weapon brings in fifteen septims.'
            },
            {
              quoi: 'Sell to an honest merchant',
              prix: 'Suspicion +1',
              suite: 'The fair price, in exchange for a signature on a receipt. Vaelor reads receipts too.'
            },
            {
              quoi: 'Pay Lysa to mislead Vaelor',
              prix: '10 septims, Suspicion -1',
              suite: 'Only possible if the party knows about her little sideline. Vaelor scares her, and she’s delighted to send him looking for two nuns and a giant. This counts as an altered description.'
            }
          ]}
        />

        <BookHeading>Maren and the man asking about burns</BookHeading>
        <p>
          To the east, against the city wall, <Pnj slug="healer-maren-dusk">Maren Dusk</Pnj> runs the infirmary of Mara, the goddess of compassion. She heals one Wound per night, with no roll. She’ll also put up people who’d rather not give a name, if they carry water and change the sheets. From the second day on, she drops a wrung-out sheet into a character’s arms and steers them aside.
        </p>
        <p>
          “Hold this for me. An antiquarian came by, a High Elf, charming. He wanted to know if I’d treated any burns. Funny question for an antiquarian. I gave him three names, three people who died last winter. Sooner or later he’ll go and look at the graves.”
        </p>
        <p>
          Vaelor is looking for survivors of the fire at the fort. If a player asks Maren why she takes the risk, she answers that her mother nursed the wounded of both sides during the war. “She didn’t ask them their names. Take the other end, would you?”
        </p>

        <RuleBox title="The baker on Main Street" label="Something is off">
          <p>
            On the first day, have the characters buy hot bread on the corner of Main Street. The next day, a barber runs the same shop. His father was already shaving customers there before him, and the whole street will vouch for it. When he gives them their change, there’s flour on the coins.
          </p>
          <p>
            Offer no explanation at the table. Each test of the Numidium lets through a piece of another history of the world, and this is one of them. The players will understand in scenario 10.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="The contact is away traveling">
        <p>
          At the archives in Wayrest and at the trading house in Sentinel, visitors get the same answer: “Away traveling, we don’t know when they’ll be back.” While they’re being told this, a curtain moves on the second floor. Ammar’s letters stopped all at once, and the contact is afraid of having been given up. In fact Ammar hasn’t betrayed anyone.
        </p>
        <p>
          The trail runs through Pip and Nahla. If the players start on the first day, Pip approaches them that evening and Nahla sees them in the morning.
        </p>
        <Autrement titre="If the players show the bone stick or watch for the contact in the street">
          <p>
            They save time. The contact recognizes Ammar’s stick, covers it with one hand, and looks around. “Not here! At Nahla’s, the bookseller.” They hurry off almost at a run, and they’ll come to the meeting. The party no longer needs Pip.
          </p>
        </Autrement>

        <BookHeading>Pip sells a shortcut</BookHeading>
        <p>
          <Pnj slug="tavern-runner-pip">Pip</Pnj>, thirteen, is the errand boy at the Dark Lantern. He has listened to the party question half the neighborhood, and he sits down at their table in a coat three sizes too big.
        </p>
        <p>
          “You just go around asking that out loud? Traveling, my foot, your friend ordered a meat pie yesterday. You gotta go through Madam Nahla, the bookseller. I’ll take her a note, that’s two septims. Three if it’s urgent. Is it urgent?”
        </p>
        <p>
          Pip reads all the mail he carries, the party’s included, and admits it without a blush if they ask. So far, he has lied to the strangers who pay him to watch the guests.
        </p>

        <BookHeading>Nahla’s book</BookHeading>
        <p>
          <Pnj slug="bookseller-nahla-bint-sahir">Nahla bint-Sahir</Pnj> keeps a tiny bookshop northwest of the market, and arranges discreet meetings in her back room. A rag muffles the bell over the door. She examines her visitors’ shoes, then their hands, and pours them tea. She can bring them the contact tonight, in return for a favor.
        </p>
        <p>
          “Yesterday the Thalmor asked me for a mine survey. I swore I’d never had it. It’s with young <Pnj slug="apprentice-sera-linne">Sera Linne</Pnj>, the translator’s apprentice, with my name on the first page. You bring it back to me, and tonight you see your friend.”
        </p>
        <p>
          Why doesn’t she go herself? “There’s a man watching the girl, and the whole neighborhood knows me. You only got here yesterday. A little more tea?”
        </p>

        <BookHeading>The man with the fish</BookHeading>
        <p>
          Sera, twenty, is standing frozen at the corner of her street, a little north of the market, hugging her bag. She lives twenty paces away with Theodric Marelle, one of the last translators of Dwemer. The Thalmor are forcing the old man to work, and have his apprentice followed to keep him in line. The man assigned to her has been planted in front of the fishmonger’s for half an hour. He has already put the same fish back four times, and the fishmonger is starting to take it personally.
        </p>
        <Plan id="act-ii/city-of-paper-and-quiet-knives" cle="sera" />
        <p>
          “The book? Yes, sorry, it’s in my bag. Don’t turn around! I mean, you can, but not all of you. The man with the fish, he was there when I got the bread, he was there when I got the ink. If I go home, he’ll know where I live. He already knows, doesn’t he? Sorry.”
        </p>
        <p>
          The book changes hands in a second, and nothing forces the party to stay. But Sera asks if they know of somewhere she could sleep tonight. Maren can hide one person. Without help, the young woman will be taken before morning, to force her master to obey.
        </p>
        <Choix
          options={[
            {
              quoi: 'Get her to Maren’s without being noticed',
              test: 'Stealth DC 12, group roll',
              suite: 'The market crowd swallows them all up. At the infirmary, Sera is handed an apron and a bucket. A good trick to delay the man gives +2.',
              rate: 'she’s safe, but he’ll be able to describe the people who helped her. Suspicion +1.'
            },
            {
              quoi: 'Knock out the man with the fish',
              prix: 'Suspicion +1',
              suite: 'Lured into the alley next door, this Thalmor soldier in plain clothes fights alone. He admits that Vaelor pays him to follow Sera, and that’s all he knows. The way to the infirmary is clear, but by evening he’ll be missed.'
            },
            {
              quoi: 'Leave with the book',
              suite: 'Nahla keeps her promise. In the morning, Pip brings the news that Sera has been taken, and he doesn’t ask for money.'
            },
            {
              quoi: 'Pay Nahla instead of doing the favor',
              prix: '20 septims',
              suite: 'A porter goes to fetch the book. Sera is taken the following night.'
            }
          ]}
        />
        <p>
          Once she’s safe, Sera has something to offer. On the way she read a note from the Thalmor meant for her master. He is to translate a text tomorrow evening in front of several High Elves, at his home in Wayrest, or at the Three Jars warehouse in Sentinel. She knows the place and draws it for them, which gives +2 to the party’s first roll during the meeting.
        </p>
      </BookSection>

      <BookSection title="The meeting on the second evening">
        <p>
          Nahla lowers the bookshop’s blind and leads the party to the back room, or to the cellar if Suspicion has reached 3. The contact has kept their coat on and taken the chair nearest the way out. They haven’t touched their tea. “Who sent you?”
        </p>
        <p>
          Give the players time to think of the bone stick. If they forget, the contact presses them: “Didn’t our friend give you anything for me?” They take out their own half and bring it up to the party’s, and the stick is whole again. Their first question is about Ammar. Is he alive? Depending on scenario 3, the characters can reassure them, or tell them he’s been taken prisoner.
        </p>
        <p>
          Then the contact sees the three feathers, on the dossier’s seal, on S’rifa’s copy, or on the wanted poster. They get up and go bolt the door. If Ammar gave them his advice in scenario 3, the players will recognize the sign they were waiting for: they can stay.
        </p>

        <BookHeading>Celinne in Wayrest</BookHeading>
        <p>
          <Pnj slug="archivist-celinne-fairmont">Celinne Fairmont</Pnj>, an archivist with a white bun and glasses on a cord, speaks slowly and corrects other people’s mistakes. She personally signed the order reserving the nine shelves for the Thalmor, and she’s ashamed of it.
        </p>
        <p>
          “I’ll be frank, I very nearly didn’t come. I have a position to lose, and I’m attached to it. But they are taking my books from me one by one, and I want to know why. Put that on the table. Not on the tea, if you please.”
        </p>

        <BookHeading>Salim in Sentinel</BookHeading>
        <p>
          <Pnj slug="factor-salim-jarin">Salim Jarin</Pnj>, a big merchant on the waterfront, kisses people on both cheeks before he knows their names. He rents out his warehouse, the Three Jars, to a trading house whose seal is three feathers. He has known for months that it doesn’t exist, and he collects the rent all the same.
        </p>
        <p>
          “Drink, drink first. Show me.” He holds the sheet at arm’s length and squints. “Ah. Oh no. These crates, that’s my dock, and that’s my signature. They told me it was cauldrons. Cauldrons! They’re going to hang me. I have three daughters!”
        </p>

        <Choix
          options={[
            {
              quoi: 'Win their trust',
              test: 'Speech or Lore DC 13',
              suite: 'Ammar’s stick gives +2. Reassured, the contact shares everything they can work out.',
              rate: 'they explain it all the same, but they demand something as security, a fine weapon or a sheet from the dossier. They’ll give it back after the meeting.'
            }
          ]}
        />

        <BookHeading>The three sheets explained</BookHeading>
        <p>
          <strong>The list of purchases.</strong> Ball joints, copper pipes, rings as wide as wagon wheels. “Ball joints,” the contact repeats. “For knees of what size?” They work out that it’s an enormous machine, being assembled near Alinor, the capital of the High Elves, and that’s as far as they get.
        </p>
        <p>
          <strong>The map.</strong> The Hollow Brass is two days’ walk away, in the mountains. The path starts at a milestone, number seven, and all of those stones were forgotten long ago. Nahla’s mine survey shows dozens of them, without a single number.
        </p>
        <p>
          <strong>The order.</strong> “Complete the purchases before winter. Silence everyone who has read these accounts.” It’s signed by Vaelion Sul, a High Elf archmage and the great enemy of the campaign. The contact realizes that they have just read them too, and turns the sheet face down on the table. “How many people know about this?” Let the players count.
        </p>
        <Autrement titre="If some sheets are missing">
          <p>
            The characters pass on what S’rifa or Ammar remembered, and the contact fills in the rest from memory. That’s enough to find the ruin. In front of a court or an Imperial councilor, though, they’ll need the originals.
          </p>
        </Autrement>

        <BookHeading>Three books and four chairs</BookHeading>
        <p>
          The contact has saved the worst for last. Celinne has to have three books on the Dwemer and four chairs delivered to Marelle’s tomorrow, an hour after sunset. Salim has been told to light the lamps at the Three Jars at that same hour and send his watchman home.
        </p>
        <p>
          “Four chairs, so four people. I’d have gone myself, but they know my face.”
        </p>
        <p>
          The contact is waiting for the characters to offer. If nobody does, Nahla asks how much they’d charge to listen at a door. If they object that the Thalmor are looking for them too, the contact grants the point, then adds that they’re being looked for in the inns, and surely not in an attic.
        </p>

        <BookHeading>A hiding place for the papers</BookHeading>
        <p>
          As everyone is leaving, the contact worries about a search and offers to put the dossier somewhere safe. Accepting makes them an ally: they’ll come and get the party out of jail if they’re arrested.
        </p>
        <Choix
          options={[
            {
              quoi: 'Let Celinne copy the dossier (Wayrest)',
              suite: 'The party keeps their sheets, and the archivist holds on to a duplicate at home. The Thalmor could get their hands on it.'
            },
            {
              quoi: 'Let Salim hide the dossier (Sentinel)',
              suite: 'He buries it in a shipment of salt until they leave for the ruin.'
            },
            {
              quoi: 'Refuse',
              suite: 'The contact is hurt but remains friendly and useful. They won’t step in if the party is arrested.'
            }
          ]}
        />
      </BookSection>

      <BookSection title="The secret meeting">
        <p>
          The third day belongs to the players. They can scout the place without a roll, with the map in front of them, buy ropes, or borrow porters’ aprons. Marelle can’t be reached, because a soldier goes everywhere with him. In the evening, two soldiers in plain clothes guard the street door and pay no attention to the rest.
        </p>
        <p>
          Ask each player for their hiding place. Getting there takes no roll, and every hiding place gives a view of the room to anyone who puts an eye to the gap. If several characters share the same crack, ask who’s watching and who’s listening.
        </p>

        <BookHeading>At Marelle’s in Wayrest</BookHeading>
        <p>
          The translator lives on the fourth floor, on Bookbinders’ Row. On the landing of the back stairs, the keyhole is wide and there’s no key in it. Warn anyone going up that the sixth step creaks. The balcony across the way looks onto the lit window. In the attic, which can be reached over the rooftops, a loose floorboard by the chimney lets the light through, and the voices with it.
        </p>
        <p>
          The bedroom next door is empty. It opens into the main room, and its door onto the landing is locked.
        </p>
        <Plan id="act-ii/city-of-paper-and-quiet-knives" cle="marelle" />

        <BookHeading>At the Three Jars in Sentinel</BookHeading>
        <p>
          The office is at the back of the warehouse, on the dock side. In the main hall, porters are finishing their day, and a fake porter can walk past the half-open door as many times as he has crates to carry. A cargo hatch leads down to the basement, and from there you can crawl to the loose planks under the office. On the roof, the wind tower, a ventilation shaft, looks straight down on the table.
        </p>
        <p>
          The storeroom next door is empty. It opens into the office, and its doors onto the dock and the main hall are locked.
        </p>
        <Plan id="act-ii/city-of-paper-and-quiet-knives" cle="jarres" />

        <BookHeading>Four people around a lamp</BookHeading>
        <ALire>
          <p>
            A lamp, a table, four chairs. A tall High Elf with white hair is gathering up the others’ papers and squaring them into a neat pile. An old man is sweating over an open book, next to a full glass of water. A bearded soldier with a scarf around his neck keeps turning a big ring on his finger, a ring that looks too new.
          </p>
          <p>
            The fourth chair is empty. The man it was meant for is still standing by the door, a notebook in his hand. He’s wearing a long brown coat. The white-haired elf lines up the last sheet of paper, and without looking up, he says, “Two weeks, Vaelor.”
          </p>
        </ALire>
        <p>
          If the party had a drink with Vaelor, they recognize him now, and learn his name. The old man is Marelle. The white-haired elf is <Pnj slug="inquisitor-syllandil">Inquisitor Syllandil</Pnj>, who is in charge of this meeting and supplies the construction site near Alinor. The soldier is <Pnj slug="mercenary-captain-cassian-vel">Cassian Vel</Pnj>, a mercenary captain the players will meet again in scenario 7. Draw attention to his scarf and his ring with the three feathers.
        </p>
        <p>
          They can hear the conversation without a roll. It plays out in three parts. Between them, let the characters whisper, change places, or leave.
        </p>
        <p>
          “They’ll come,” Vaelor answers. “They have our papers and they can’t read them.”
        </p>
        <p>“And the person who reads them for them?”</p>
        <p>“I’m counting on them to introduce us.”</p>
        <p>
          So the contact is in danger, and it’s the characters’ fault. Once the table has reacted, Syllandil slides the glass toward the translator.
        </p>
        <p>“You haven’t drunk anything, master.”</p>
        <p>
          “Yes, yes. In a moment.” Marelle turns a page, then turns it back. “It’s my little Sera. She didn’t come home. Your men wouldn’t have seen her?”
        </p>
        <p>
          If the party has hidden Sera, Syllandil knows nothing about it and glances at Vaelor. “We’ll make inquiries. Take your time, this is a difficult passage.” If he has her, he lays a hand on the old man’s shoulder. “She’s having dinner. You’ll join her when the translation is finished.”
        </p>
        <p>Cassian waits for the end of the paragraph, then clears his throat.</p>
        <p>
          “Sorry, but I’ve got people to feed. What is it we’re going to get, in this Hollow Brass of yours?”
        </p>
        <p>
          “Dwemer objects, Captain. You’ll have the list when you leave. Three shepherds from the pass went ahead to scout a week ago. You’ll follow their tracks.”
        </p>
        <p>“And what do they say, these shepherds?”</p>
        <p>
          Syllandil straightens his pile. “Nothing, for the moment,” says Vaelor. Cassian stops turning his ring.
        </p>

        <BookHeading>Are you staying?</BookHeading>
        <p>
          Tell the players they already have the essentials: mercenaries are going to loot the Hollow Brass, and the shepherds sent in first haven’t been heard from. They can leave. If they stay, there are three more things to learn, with only one attempt per character. After each attempt, show them the Suspicion number and ask the question again. At 6, go to the end of the meeting.
        </p>
        <Choix
          titre="Three things to learn"
          options={[
            {
              quoi: 'Hear the departure date',
              test: 'Stealth DC 12',
              suite: 'Cassian asks for it in a low voice, so they have to get closer. The expedition leaves in eight days, and its scouts in four.',
              rate: 'Vaelor turns his head, and the character pulls back too soon. The contact will find out the date, but will lose a day doing it, which comes out of the party’s lead.'
            },
            {
              quoi: 'Follow Marelle’s translation',
              test: 'Perception DC 12',
              suite: 'The old text describes the ruin. The main door is sealed, and the way in is through “the great shaft.” The party will bring ropes and have +2 on the climb down, in scenario 6.',
              rate: 'only the word “shaft” reaches them. No bonus.'
            },
            {
              quoi: 'Read the sheet lying next to the lamp',
              test: 'Lockpicking DC 13 or Illusion DC 15',
              suite: 'By way of the room next door, once the lock is picked, or with a spell that turns eyes away. It’s a list of payments: the Dark Lantern, an amount, three dates. So someone at the inn is informing for the Thalmor. The party will have +2 on their investigation in scenario 5.',
              rate: 'a noise, and four heads come up. The character slips away without having read a thing.'
            }
          ]}
        />

        <Autrement titre="If the party attacks the meeting">
          <p>
            Warn the players that the racket will bring the whole street running. The two soldiers come up at the first shout, and Vaelor fights until he takes his first wound. Then Syllandil fills the room with smoke and takes Vaelor away with him. Cassian picks up his coat. “Sorry. Nobody paid me for this.”
          </p>
          <p>
            Marelle, who has taken shelter under the table, gives the party all three pieces of information. Suspicion goes up by 2.
          </p>
        </Autrement>
        <Autrement titre="If the party rouses the crowd in Sentinel">
          <p>
            All four people at the meeting get away along the dock before they’ve said anything useful. Suspicion goes up by 2. The crowd burns down the Three Jars, and Salim, ruined, takes refuge in Nahla’s cellar.
          </p>
        </Autrement>
        <Autrement titre="If the party doesn’t go to the meeting">
          <p>
            A talkative porter tells the contact about the expedition. The contact needs one more day to get the date. The other two pieces of information are lost.
          </p>
        </Autrement>
        <Autrement titre="If a player is surprised that the Thalmor are hiding in Wayrest">
          <p>
            They’re right, the law is on the Thalmor’s side. But Vaelion Sul is building his machine behind the backs of some of the Thalmor, and Syllandil is avoiding the city’s Justiciars as much as the characters.
          </p>
        </Autrement>
      </BookSection>

      <BookSection title="One man too many in the street">
        <p>
          Vaelor is the first to leave, and he meets Oren on the corner. If the clerk had a second page to sell, add 1 point. The Suspicion number decides what happens next.
        </p>
        <p>
          <strong>At 2 or less,</strong> the four chairs empty one by one and the street goes quiet again.
        </p>
        <p>
          <strong>From 3 to 5,</strong> Vaelor has a description of the party, and he has posted a third man in a doorway. The man lets the characters come out, raises his lantern, and whistles.
        </p>
        <p>
          <strong>At 6,</strong> a whole squad is waiting for them. Go to “If the party gets arrested.”
        </p>
        <Choix
          titre="When the man whistles"
          options={[
            {
              quoi: 'Lose him in the alleys',
              test: 'Athletics or Stealth DC 12, group roll',
              suite: 'Three corners, a courtyard, an overturned stall, and the market hides them.',
              rate: 'Vaelor himself is on their heels. A bag thrown at his legs is enough to hold him up, and Suspicion doesn’t rise. If they’d rather keep their bags, he gets a look at a face in full light. Suspicion +1.'
            }
          ]}
        />
        <p>
          At the last crossroads, Vaelor calls his men back. A character crouching behind a barrel hears him. “Leave them. One doesn’t run after guests. Tomorrow, find me their inn, and above all their friends.”
        </p>
        <Autrement titre="If the party follows someone after the meeting">
          <p>
            Stealth DC 13. Syllandil goes back to his interrogation room, described in “If Sera was taken.” Vaelor circles the market three times and vanishes. Cassian drinks a beer, leaves a tip, and goes to bed.
          </p>
        </Autrement>

        <BookHeading>Marelle and the glass of water</BookHeading>
        <p>
          The old translator is alone now, at home in Wayrest, or on his way back along the docks in Sentinel. When he sees strangers coming, he raises his hands. “I translated everything, I swear. Where is she?”
        </p>
        <p>
          If the party saved Sera, he sits down on the ground and weeps. He won’t let them tell him the address, for fear that he’ll confess it one day. To thank the characters, he tells them about the way in through the great shaft, with the same +2 for the climb down. If they already have that, he gives them one piece of information they missed during the meeting.
        </p>
        <p>
          A player will probably suggest hiding him too. “And who will they go after tomorrow, if I disappear?” He’ll go on translating, as slowly as he can.
        </p>
        <Autrement titre="If Sera was taken">
          <p>
            Marelle recognized his apprentice’s shawl over a guard’s arm, and followed him. He leads the party to Syllandil’s interrogation room, an office near the archives in Wayrest, the hold of a ship in Sentinel. A lamp is burning inside, and they can hear Sera apologizing.
          </p>
          <p>
            Two soldiers in plain clothes are holding the door. The party can get around them (Stealth DC 12, group roll) or fight, which costs 1 point of Suspicion. Afterward Sera runs to Maren’s, and her master tells them about the way in through the great shaft.
          </p>
          <p>
            If the characters refuse to go, Marelle watches them walk away. Syllandil will keep the young woman until the expedition leaves, then send her home. Neither she nor her master will ever speak to them again.
          </p>
        </Autrement>
      </BookSection>

      <BookSection title="If the party gets arrested">
        <p>
          This scene can happen at any time, as soon as Suspicion hits 6. In Wayrest, a captain of the guard presents a stamped summons and asks them to come with him, a little embarrassed. In Sentinel, sacks come down over their heads, and they wake up in the hold of a ship. Either way, they no longer have their weapons or their bags.
        </p>
        <Autrement titre="If the players resist">
          <p>
            They face four guards in Wayrest, or four soldiers in plain clothes in Sentinel. If they win or escape, they spend the night in Nahla’s cellar and Suspicion drops to 4 instead of 3. If they lose, they wake up in front of Syllandil.
          </p>
        </Autrement>
        <ALire>
          <p>
            A tall High Elf with white hair is writing under a lamp. He motions for you to sit and finishes his line. Your weapons are arranged against the wall, from longest to shortest. At his right hand lies a big register, the one from the south gate.
          </p>
          <p>
            “Forgive me, the guard has written ‘interogation,’ with one r.” He corrects it, blots the ink, and looks up at last. “A dossier was stolen from us. You read it, that’s no great matter. Who else?”
          </p>
        </ALire>
        <p>
          Inquisitor <Pnj slug="inquisitor-syllandil">Syllandil</Pnj> has the job of silencing everyone who has read the dossier, and he needs their names. He plans to release the characters, then have them followed. Tell the players only that they’ll get out alive, and keep the reason to yourself.
        </p>
        <p>
          He repeats his question as many times as it takes, without raising his voice. If the players say nothing, he opens the register and runs a finger along a line. “Then I’ll ask the person who gave you a bed.” He sends for Bren, or for Maren if they were sleeping at her place. Before long, they hear footsteps they know in the next room, then the same question, asked just as gently. Ask them what they do.
        </p>
        <p>
          If they question him about the machine at Alinor, he stops writing. “I asked that myself. I don’t recommend it.” He truly knows nothing about it, and he’s afraid to find out.
        </p>
        <p>
          Any sheet found on them is lost. Salim’s salt shipment isn’t searched. Even without a map, the party will be able to find the ruin: they studied it every evening for ten days on the road.
        </p>
        <Choix
          titre="Four ways to answer"
          options={[
            {
              quoi: 'Lie, or give the name of an enemy or someone dead',
              test: 'Speech DC 15',
              suite: 'Syllandil writes it all down and lets them go. Vaelor sets off on a false trail.',
              rate: 'he lets them go with the same smile. He didn’t believe any of it, and Vaelor follows them. Open “If Vaelor is following the party.”'
            },
            {
              quoi: 'Trade a hidden sheet for their freedom',
              suite: 'Syllandil sends for it and keeps his word. If it was sitting in Salim’s salt, the merchant is compromised and takes refuge at Nahla’s.'
            },
            {
              quoi: 'Give up a friend',
              suite: 'The door opens at once. Soldiers leave that very night to arrest the person. Open “If the party wants to warn the friend they gave up.”'
            },
            {
              quoi: 'Stay silent to the end',
              suite: 'If the contact put their papers somewhere safe, the contact gets the guard drunk, and the door is open before dawn. Otherwise, they have to beat the two soldiers in the corridor, or wait for morning. In that last case, their host comes out when they do, with a split lip, having said nothing, and Vaelor follows them.'
            }
          ]}
        />
        <p>
          They get their weapons back on the way out, and Suspicion drops to 3.
        </p>
        <Autrement titre="If Vaelor is following the party">
          <p>
            He’s alone and very patient. Losing him takes a Stealth roll, DC 14. Otherwise, he writes down the first door they knock on in his notebook, and Suspicion goes back up to 4.
          </p>
        </Autrement>
        <Autrement titre="If the party wants to warn the friend they gave up">
          <p>
            It’s probably the contact, who lives above their workplace, in the north of the city. An Athletics group roll, DC 12, gets the party there ahead of the soldiers. The contact flees to Nahla’s cellar in a nightshirt and goes on helping the characters, without knowing who talked, unless they confess.
          </p>
          <p>
            On a failure, they find the door broken in and the lamp still warm. The contact has been arrested, and Celinne’s duplicate seized. The sheets Salim hid are safe, because Nahla got them out of the salt in time. She’ll stand in for the contact until scenario 8.
          </p>
          <p>
            If the name they gave is Nahla’s or another local’s, Pip has warned that person and the soldiers find the house empty.
          </p>
        </Autrement>
        <Autrement titre="If the arrest comes before the meeting">
          <p>
            Release the party by the afternoon of the third day at the latest. If they haven’t met the contact yet, Pip is waiting outside the door and takes them straight to Nahla’s.
          </p>
        </Autrement>
      </BookSection>

      <Adversaires
        liste={[
          { nom: 'City guard', nombre: '4', sante: 8, garde: 11, attaque: 11, degats: '1d6', note: 'In Wayrest, for the arrest. Flees at half Health.' },
          { nom: 'Thalmor soldier in plain clothes', nombre: '1 to 4 depending on the scene', sante: 12, garde: 12, attaque: 13, degats: '1d8', note: 'Goes for whoever is carrying the dossier.' },
          { nom: 'The spy Vaelor', sante: 22, garde: 14, attaque: 14, degats: '1d8', note: 'Two attacks per turn. Runs the first time he loses Health.' }
        ]}
      />

      <BookSection title="Soup at the bookseller’s">
        <p>
          The evening ends at Nahla’s, in the cellar if Suspicion is 3 or more. Take ten minutes to put the story back in order with the players.
        </p>
        <ALire>
          <p>
            The door opens before you’ve knocked. Nahla checks the street, bolts the door, and pushes you toward the warmth and the smell of onions. Between two stacks of old papers, Pip is asleep in his coat.
          </p>
          <p>
            At the back, a candle burned almost to the end lights a map of the mountains, torn along the folds, and three letters pinned under a glass. Your contact is on their feet. They count you with their eyes, and when everyone is accounted for, they sit back down. Nahla fills the bowls. “Well?”
          </p>
        </ALire>
        <p>
          Let the players tell the whole story. The contact gives them Syllandil’s name if they don’t have it, and returns whatever was taken as security. On learning that Vaelor is counting on the characters to lead him to the contact, Celinne and Salim react differently.
        </p>
        <p>
          “Introduce us,” Celinne repeats, very calm. “He expresses himself well, at least. Nahla, I shall be sleeping here.”
        </p>
        <p>
          “My daughters are going to their aunt’s tomorrow,” says Salim. “Tomorrow morning.” He refills everyone’s bowl, including the ones that aren’t empty.
        </p>
        <p>
          Then the contact puts a finger on the map and sums up. They only mention the eight days if the party heard the date.
        </p>
        <p>
          “Near Alinor, they’re putting together a machine, and there’s something in your ruin that they’re missing. Their mercenaries leave in eight days. You can be there in two. All we need is Milestone Seven.”
        </p>
        <p>
          “That’s all,” says Nahla, picking up the bowls.
        </p>
        <p>
          The players will ask if there’s a list of the milestones. In Wayrest, it left by ship for Alinor last month, and Celinne is the one who signed the order. In Sentinel, the caravans stopped using those stones back in Salim’s grandfather’s day, and the list went with them.
        </p>
        <p>
          That leaves the three letters, three calls for help that the guard has turned down. Two come from the foot of the mountains, very close to the ruin. The last is from Bren, whose guests are being robbed and having their mail read. The contact is sure that one of these poor people must have crossed paths with the Thalmor’s men. “Tomorrow morning, at the Dark Lantern. Tonight, you’re asleep on your feet.”
        </p>
        <p>
          Stop there. Scenario 5 picks up at the inn the next day, or one day later if the contact has to find out the departure date. After a night in jail, play this soup scene the following evening.
        </p>
        <Autrement titre="If the contact has been arrested">
          <p>
            Their chair is empty in the text you read aloud. Nahla sits down in it, sums things up herself, and shows the letters. If the characters admit to her that they gave the contact up, she asks when they plan to put it right.
          </p>
        </Autrement>
        <RuleBox title="The disappearance of the Dwemer" label="A legend to tell">
          <p>
            If a player asks what became of the Dwemer, the contact answers.
          </p>
          <p>
            “Nobody knows. No battlefield was ever found, and no graveyard. One day they were at the table, in the workshop, in their baths. The next moment, in all their cities at once, there was nothing left but empty clothes, still buttoned. My teacher used to say they’d gotten something wrong. I’ve always been afraid they got it right.”
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="What to write down for later">
        <p>
          Each character gains +1 in a skill used during these three days. Then copy the Suspicion number onto your sheet and check off the lines that apply to your table. Head Start, which appears here, counts the days left before the enemy scouts set out. Its rule opens scenario 5.
        </p>
        <Bilan
          lignes={[
            { fait: 'The party has at least 1 point of Suspicion.', change: 'They keep that number at the start of the next scenario.', quand: 'Scenario 5' },
            { fait: 'They know the departure date.', change: 'They start with 4 points of Head Start.', quand: 'Scenario 5' },
            { fait: 'They don’t know it.', change: 'They start with 3 points of Head Start, because the contact loses a day finding it out.', quand: 'Scenario 5' },
            { fait: 'They know about the way in through the great shaft.', change: 'They bring ropes and have +2 on the climb down.', quand: 'Scenario 6' },
            { fait: 'They read the list of payments.', change: '+2 on the investigation into the thefts at the inn.', quand: 'Scenario 5' },
            { fait: 'Celinne copied the dossier.', change: 'Her duplicate will be as good as the originals in front of the powerful people of the Empire. If Suspicion reaches 6 before they leave, the Thalmor find it at her home.', quand: 'Scenarios 5 and 8' },
            { fait: 'Salim hid the dossier in the salt.', change: 'It can’t be found. Salim gives it back when they leave, or Nahla does if he’s been arrested.', quand: 'Scenario 5' },
            { fait: 'The Thalmor seized some sheets during the interrogation.', change: 'The party will have less proof to show in the capital of the Empire.', quand: 'Scenario 8' },
            { fait: 'The contact has been arrested.', change: 'Nahla takes over, and she charges for it.', quand: 'Scenarios 5 to 8' },
            { fait: 'Sera is hidden at Maren’s.', change: 'The infirmary has no room to hide anyone else.', quand: 'Scenario 5' },
            { fait: 'Sera was left a prisoner.', change: 'She goes home to her master when the expedition leaves, and they both refuse to speak to the party. Maren still has a place free.', quand: 'Scenario 5' }
          ]}
        />
      </BookSection>
    </ScenarioPage>
  )
}
