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

export const metadata: Metadata = { title: 'Refuge at the Leaky Bucket' }

export default function Page() {
  return (
    <ScenarioPage id="act-i/the-refuge">
      <BookSection title="In short">
        <p>
          Your players have been running all night, and they stagger half starved into Leanwell, a village on the edge of the desert. The inn is called the Leaky Bucket. There they’ll find a meal, healing, weapons, and people worth knowing.
        </p>
        <p>
          Three Thalmor men disguised as merchants will catch up with them in two or three hours. Every stop the party makes brings that arrival closer, and the villagers are risking their lives by hiding fugitives. Give your players time to grow fond of them, then let them hear the horses.
        </p>
        <p>
          Before they move on, the party must have two things: the map stolen from the Thalmor, and the name of someone who can read it. They’ll be given two names, in two different cities. They’ll pick one, and Act I ends as they set out.
        </p>
      </BookSection>

      <BookSection title="What the players don’t know">
        <p>
          The Thalmor, the faction that rules the High Elves, burned the prison at Fort Breakstone to recover a bookkeeper, <Pnj slug="ammar-al-rihad">Ammar al-Rihad</Pnj>, and the three sheets he had stolen from them. Those sheets are kept in a leather case, “the dossier.” They are a list of machine parts bought at enormous prices, the map of a ruin called the Hollow Brass, and an order to kill everyone who has read the other two. The order is signed by Vaelion Sul, a High Elf mage and the great enemy of the campaign.
        </p>
        <p>
          So the characters are marked for death, with or without the dossier. <Pnj slug="justiciar-larethil">Justiciar Larethil</Pnj> chased them all the way into Hammerfell, but she can’t stay there in daylight, when the first shepherd to spot her would raise the alarm. She sent a rider to post a bounty in the villages, then three men out of uniform to pick up the party.
        </p>
        <p>
          The people of Hammerfell, the Redguards, were abandoned by the Empire sixty years ago, when it gave the High Elves part of their country in exchange for peace. They drove out the invader on their own. Every family in the village lost someone, and each spring they climb up to repaint the red stones on the border, where the names of the dead are carved. They’ll gladly help enemies of the Thalmor, and they’ll be afraid for their children.
        </p>
      </BookSection>

      <BookSection title="Keld guards the way in">
        <p>
          Leanwell has sixty inhabitants and a single sloping street. It starts at a big rock at the top, runs past the forge, and ends in the square with the well, in front of the inn.
        </p>
        <Plan id="act-i/the-refuge" cle="village" />
        <ALire>
          <p>
            You can smell bread. The path curves around a rock as tall as a house, and behind it a dirt street runs down between yellow walls to a well. There is a blue eye painted above every door.
          </p>
          <p>
            A little girl sitting on a doorstep waves at you with her mouth full. Her mother comes out, lifts her by the collar and carries her inside, and you hear a bar drop behind the door. Then a man gets up from his bench, takes his spear, and plants himself in the middle of the street. He studies your wrists, then the path behind you.
          </p>
        </ALire>
        <p>
          <Pnj slug="watchman-keld-orrin">Keld Orrin</Pnj> is the lookout, as his father was before him, and the alarm bell hangs next to his bench. The marks left by the shackles have told him everything. He doesn’t care what the party did. He wants to know who’s coming after them.
        </p>
        <p>
          “You’re from the fort.” He says nothing for a long while. “We saw it burn. My sister thought it was the forge, she got me out of bed with a bucket. So the ones who set the fire, are they far off?”
        </p>
        <p>
          If the players ask whether he’s going to turn them away, he shakes his head. “This is the only well for a day’s walk. Nobody gets turned away from the well. I just want to know when to call the kids in.”
        </p>
        <p>
          He also asks their names, and false ones get by without trouble. Make a note of anyone who gives a real one, because it may be posted in the square. If a player wonders about the blue eyes, Keld answers with a straight face that the desert is nosy, and that it doesn’t dare come in when someone’s watching.
        </p>
        <Choix
          options={[
            {
              quoi: 'Tell the truth',
              suite: 'Keld winces, asks how many are coming, and steps aside. He’ll come and warn the party if strangers show up, and the players will have +2 when they ask him to ring the bell.'
            },
            {
              quoi: 'Deny there’s any danger',
              suite: 'With those wrists and that fire, no lie can work, and you can say so to the party’s smooth talker. Keld lets them go and drink, but he keeps an eye on them.'
            },
            {
              quoi: 'Take the north path to avoid him',
              suite: 'It skirts the houses and comes out behind the inn. An hour later, Keld runs into these strangers and starts watching them.'
            }
          ]}
        />
        <p>
          As long as Keld is watching the party, add 2 to the DC, the number to reach, of their Stealth rolls in the village. It’s always 2, even if he has several reasons to be wary.
        </p>

        <BookHeading>Fenn comes home to his mother</BookHeading>
        <p>
          Fenn is the seventeen-year-old soldier the party found hurt in the thorns in scenario 2. He was born here, and Keld had advised him not to enlist. If he’s with them, the lookout recognizes him from a distance and lowers his spear.
        </p>
        <p>“Your mother’s still up on the roof. She’s been watching the smoke since last night.”</p>
        <p>“I lost my boots,” says Fenn. “She’s going to kill me.”</p>
        <p>
          “Yep.” Keld gets an arm under his shoulder. “We’ll go the long way around, so you can wash your face first.”
        </p>
        <p>
          The party walks in with no more questions asked. The news runs from door to door, and their first Speech roll in the village has +2. This bonus doesn’t stack with the one for telling the truth: if Keld is the first person they try to persuade, count +2 in all.
        </p>
        <Autrement titre="If the party left Fenn on the mountain">
          <p>
            Keld holds them back a moment longer. “We had a boy from here, up at the fort. Fenn. Did you see him?”
          </p>
          <p>
            If they own up, he leans his spear against the wall and heads for the mother’s house without a word. The village will still give them food and drink, but they lose the +2 for telling the truth. If they lie, the mother works her way down the street door by door, and an hour later they’re the ones she asks whether anyone has seen her son.
          </p>
        </Autrement>
      </BookSection>

      <BookSection title="Two hundred septims to find them">
        <p>
          The street opens onto the square, and the party walks past the notice board. Between a goat for sale and a lost key, a rider nailed up a sheet this morning, still crisp and white. It promises two hundred septims, the gold coins of Tamriel, for the “thieves and arsonists” of Fort Breakstone. Nobody here has ever held that much money.
        </p>
        <p>
          Ask for a Perception roll, DC 10. On a success, the characters see the notice first. On a failure, a child is reading it out loud, very proud of himself, and a passing muleteer has stopped to listen.
        </p>
        <p>
          To claim the bounty, you leave a message at the inn for some “traveling merchants.” The innkeeper knows nothing about it. Larethil left out the name of the Thalmor, since people would have torn the sheet down. All she added was a wax seal, three feathers around an eye, so that her men would recognize the notice. It’s the same seal as on the dossier’s case. Describe it carefully, because it proves where the bounty comes from.
        </p>
        <p>
          The portraits are good likenesses if any of these things happened in your game.
        </p>
        <ul className="mb-4 list-disc space-y-2 pl-6">
          <li>At the fort, the spy Elyndor saw their faces in the property room.</li>
          <li>They took the jailer Brolin’s keys and left him behind.</li>
          <li>Fenn fell into the hands of the elves.</li>
          <li>The party was captured during the night. In that case, Larethil posted the portraits to draw out their accomplices.</li>
        </ul>
        <p>
          Otherwise, the notice describes a bunch of ordinary drifters. It also gives their real names, unless Sergeant Dalia listed them among the dead in scenario 1.
        </p>
        <Choix
          options={[
            {
              quoi: 'Tear down the notice',
              suite: 'The party keeps the sheet and its seal. It will convince Keld that the false merchants come from the Thalmor, and it will come in handy again in the city, in scenario 4. A child saw the whole thing, and the village will know before noon.'
            },
            {
              quoi: 'Leave it where it is',
              suite: 'Nobody notices the characters, but the muleteer will get around to reading it.'
            },
            {
              quoi: 'Swap it for a fake',
              test: 'Pickpocket DC 12',
              suite: 'First they need to talk to Riven Sloane, a forger staying at the inn. He writes a second notice, with different faces, last seen on the south trail. The roll is for switching the sheets without being noticed. The party keeps the real one, and owes Riven a favor.',
              rate: 'the switch is made, but a villager wants ten septims to say nothing to the merchants.'
            }
          ]}
        />
        <RuleBox title="The village clock" label="Rule">
          <p>
            As soon as the players have seen the notice, or when they enter the inn at the latest, draw a circle divided into segments of half an hour each. Tell them someone will be coming to the inn to collect any messages. If they spied on Larethil in scenario 2, they even know it will be false merchants. When the circle is full, play “Three merchants with nothing to sell.”
          </p>
          <p>
            The number of segments depends on Distance, the lead the party had at the end of scenario 2.
          </p>
          <p><strong>Distance 5:</strong> six segments.</p>
          <p><strong>Distance 3 or 4:</strong> five segments.</p>
          <p><strong>Distance 1 or 2, or captured:</strong> four segments.</p>
          <p>
            A meal at the inn, a healing, a visit to the forge, or the search for a lost mule costs 1 segment. Announce the price up front. The party can split up and do everything at once, but the meal and the weapons only go to those who are there, and three wounded to heal cost three segments.
          </p>
          <p>
            The party has about twenty septims in all if they got their belongings back at the fort. Otherwise, they pay by working. Ignore small expenses.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="A meal at the Leaky Bucket">
        <p>
          The main room has five tables and a bar. One door leads to the back room, which is more private, and another to the courtyard, where the wagons stand.
        </p>
        <Plan id="act-i/the-refuge" cle="auberge" />
        <p>
          <Pnj slug="mara-lys">Mara-Lys</Pnj>, who runs the place, is a sturdy Breton of forty, the widow of a caravan driver. She is raising her son Joss alone, and Joss repeats everything he sees. She would feed anyone who was hungry, but these customers smell of smoke, and she’s afraid for the boy.
        </p>
        <p>
          “Sit down. Not on that one, I just washed it.” She counts them with her finger. “The fort, was that you?”
        </p>
        <p>“Mama, the big one’s bleeding on the chair.”</p>
        <p>
          “Joss, go get some water.” She waits for the door to slam. “The soup’s from yesterday, and you’ll get some whatever you tell me. But he sleeps up there, right over your heads. So tell me who’s looking for you.”
        </p>
        <p>
          If they ask why she’s helping them, she goes on slicing her bread. “When my husband got sick, the whole street brought him food. And we weren’t even from here.”
        </p>
        <Choix
          options={[
            {
              quoi: 'Share a meal',
              prix: '1 segment',
              suite: 'Everyone at the table regains 1d6 Health and 2 Magicka.'
            },
            {
              quoi: 'Reassure Mara-Lys',
              test: 'Speech DC 10',
              suite: 'She settles them in the back room and lifts a rug. Under it, a trapdoor leads down to the cellar, and a passage comes out in the bushes behind the corral. “If you hear me talking loud, that’s your way out.” No roll is needed if the party saved Quintus, the young soldier in the infirmary, in scenario 1.',
              rate: 'she serves them at the window table, in full view of the square, and sends Joss to fetch Keld, who keeps an eye on them.'
            },
            {
              quoi: 'Pay in advance',
              suite: 'She opens the back room for them, but she doesn’t mention the trapdoor. They’ll have to earn her trust.'
            }
          ]}
        />
        <p>
          Three customers matter for what comes next. The Khajiit with the sand-colored fur, a cat-man with a ring on every finger, is <Pnj slug="caravan-master-razzir">Ra’zzir</Pnj>, the caravan master. The Breton at the corner table, reading a letter without ever turning the page, is <Pnj slug="riven-sloane">Riven Sloane</Pnj>, a forger. And the Khajiit woman asleep on a bench is <Pnj slug="srifa">S’rifa</Pnj>, the smuggler who escaped with the characters in scenario 1. One of her ears swivels toward each person who speaks.
        </p>
        <Autrement titre="If S’rifa is angry with the party">
          <p>
            She’s angry if the characters left her at the fort, gave her up to Larethil, or made Fenn scream as bait. The bench is empty: she sold her copy of the map to Riven for two septims, and she’s gone.
          </p>
        </Autrement>

        <BookHeading>The muleteer recognizes someone</BookHeading>
        <p>
          At the bar, the muleteer is telling the story of the fire to pay for his drinks. He got it from some Imperial soldiers he met on the road last night. If the party went into the burning infirmary in scenario 1, the story features them and Quintus, the boy trapped under the beam.
        </p>
        <p>
          <strong>Quintus saved:</strong> people shove over to make room for the characters, and someone buys them a drink.
        </p>
        <p>
          <strong>Quintus abandoned:</strong> the village won’t turn them in, but every favor costs them a few coins, or a chore and 1 extra segment.
        </p>
        <p>
          The man is up to his neck in debt, and the bounty would wipe it all out. He recognizes the party at the first segment if the portrait is a good likeness, or if someone has spoken a real name that’s on the notice. With a vague notice, it takes him three. When it happens, show him following the characters outside and tightening the strap on his mule. A hundred paces farther on he’s there again, with the same mule and the same strap.
        </p>
        <Choix
          options={[
            {
              quoi: 'Buy his silence',
              prix: '10 septims',
              suite: 'He pockets the coins without meeting their eyes and goes back to his drink.'
            },
            {
              quoi: 'Tell him the bounty comes from the Thalmor',
              suite: 'He lets go of the strap. His grandfather’s name is on one of the red stones. He’ll keep quiet, and he’ll go spit on the notice.'
            },
            {
              quoi: 'Threaten him or lock him up',
              suite: 'Threatened, he swears to keep quiet and talks the first chance he gets. Locked up, he pounds on the door until someone lets him out, and Keld starts watching the party.'
            },
            {
              quoi: 'Let him be',
              suite: 'He works out where they’re hiding, and he’ll lead the false merchants there.'
            }
          ]}
        />
        <RuleBox title="Joss wants his story" label="Something is off">
          <p>
            Joss tugs on a character’s sleeve. “You promised me a story.” If they ask when, he points at a stool by the fire. “Yesterday. You were sitting right there.”
          </p>
          <p>
            Yesterday, that character was in prison, and yet Joss is telling the truth. Every time the Thalmor test their metal giant, another history of the world slips into ours for a moment, and in that one, the character promised. Let the players wonder until scenario 10, and write down the character’s name, because Joss will come to collect in scenario 15.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Three villagers who can help">
        <p>
          Let the players split up the errands, with the clock in front of them.
        </p>
        <p>
          A cautious party may want to leave right away. Explain what’s keeping them: Ra’zzir’s caravan can’t roll until his stable hands can stand up, and Riven, the other possible guide, is waiting for it to leave so he can slip away without being followed. If they go anyway, let them wait under the palm trees on the way out of the village.
        </p>

        <BookHeading>Sister Anara heals everyone</BookHeading>
        <p>
          The shrine is carved into the big rock at the entrance to the village. It’s cool inside, and two of the four straw pallets are taken by Ra’zzir’s stable hands, who are burning up with fever.
        </p>
        <Plan id="act-i/the-refuge" cle="sanctuaire" />
        <p>
          <Pnj slug="sister-anara">Sister Anara</Pnj>, a short, very round woman in her sixties, is a priestess of Mara, the goddess of compassion. She heals thieves and saints alike, as long as they leave their weapons at the door. She chatters to take her patients’ minds off the needle.
        </p>
        <p>
          “Look at the wall instead. See the lady with four arms? That’s Morwha, she’s the goddess around here. They say she needs all four to grab more husbands. My goddess only has two, they feel a bit sorry for her.” She snips the thread. “There. And you, now that you’re out, what are you going to do? I don’t mean tonight.”
        </p>
        <p>
          Give each of them time to answer. This is often where players find out who their own character is.
        </p>
        <Choix
          options={[
            {
              quoi: 'Get healed',
              prix: '1 segment per patient',
              suite: 'Anara restores all of one character’s Health, or heals one of their Wounds. Her fee is two buckets of water, which her bad hip no longer lets her carry up from the well.'
            },
            {
              quoi: 'Give her question an honest answer',
              suite: '“I have no idea” suits her fine, if it’s sincere. She pushes aside the altar slab and uncovers a hiding place for six, at a squeeze. “I’ve stitched up people the Thalmor had questioned. If you hear horses, you come here.”'
            }
          ]}
        />

        <BookHeading>Hadring hides spears under his coal</BookHeading>
        <p>
          <Pnj slug="hadring">Hadring</Pnj>, the blacksmith, is a huge blond Nord with burn scars all over his arms. Back home in Skyrim, his little brother prayed to Talos, a god the Thalmor have outlawed. Elven soldiers took him away one morning, and he never came back. Hadring keeps twelve spears under his coal heap for the day they come this far. He says nothing about his brother, but if he learns who’s after the party, he puts down his hammer and asks what they need.
        </p>
        <Choix
          options={[
            {
              quoi: 'Ask for weapons',
              prix: '1 segment',
              suite: 'Each character present gets a weapon and a suit of light armor, for a few coins, or for 1 extra segment working the bellows. Hadring cuts off any remaining shackles for free.'
            },
            {
              quoi: 'Give him a Thalmor cloak or blade',
              suite: 'Hadring nails it up over his door and takes three steps back to admire it. He equips the whole party, even those who aren’t there.'
            },
            {
              quoi: 'Read him the shopping list from the dossier',
              suite: 'He keeps hammering as he listens, and stops at the rings. “No, the big ones. Read me the big ones again.” He counts on his fingers, loses track, and starts over. “That there’s a joint. A knee, say. Ten years I worked the mines and I never saw a machine with a knee like that. It’d stand taller than your fort.”'
            }
          ]}
        />
        <p>
          Hadring is right. The Thalmor are rebuilding the Numidium, a metal giant that can crush a city by walking over it. Keep that name to yourself and let your players picture the knee. They’ll see the rest in scenario 10.
        </p>

        <BookHeading>Ra’zzir has lost his mule</BookHeading>
        <p>
          During the storm, Pearl, Ra’zzir’s gray mule, got loose and slid into a ravine a quarter of an hour’s walk away. He truly adores her. He’s slower to admit that she was carrying his notebooks. Ra’zzir smuggles fugitives across the border under his rugs, and he has written down all their names.
        </p>
        <p>
          So he approaches the party with great courtesy. Like S’rifa, he calls himself by name instead of saying “I.”
        </p>
        <p>
          “Ra’zzir noticed your boots. Climbers’ boots. There is a young lady at the bottom of a ravine, her name is Pearl, and Ra’zzir would give a great deal to see her again.” He turns his cup around. “And her saddlebags too, while we are at it.”
        </p>
        <p>
          If they ask why he doesn’t go himself, he lays a hand on his little potbelly. “Ra’zzir tried this morning. He went down four steps, and it took a rope and two children to get him back up.” As for the saddlebags, he says they hold accounts, and that it’s all very boring.
        </p>
        <Choix
          options={[
            {
              quoi: 'Go and get Pearl',
              test: 'Survival or Athletics DC 10',
              prix: '1 segment',
              suite: 'Pearl is stuck on a ledge halfway down, and she bites her rescuers. To thank them, Ra’zzir will take them to Sentinel for free. If they prefer the other city, he gives them water and provisions.',
              rate: 'Pearl is saved, but one notebook is still at the bottom, open to a page of names. Getting it back costs 1 extra segment.'
            },
            {
              quoi: 'Show him the drawing of the three feathers',
              suite: 'If he has his mule back, he lowers his voice: he has seen that seal on crates in the port of Sentinel. So the Thalmor are moving their purchases through a city that hates them.'
            }
          ]}
        />
      </BookSection>

      <BookSection title="Someone knows two names">
        <p>
          Play this scene at the first quiet moment, without coloring in a segment. The party learns who can read the map: Celinne Fairmont, an archivist in Wayrest, and Salim Jarin, a merchant in Sentinel. Only one person tells them.
        </p>
        <p><strong>Ammar is here:</strong> he does.</p>
        <p><strong>Ammar isn’t here:</strong> S’rifa does.</p>
        <p><strong>S’rifa is angry, absent, or refused her price:</strong> Riven does.</p>
        <p>
          If the false merchants arrive too soon, save this scene for the farewells.
        </p>

        <BookHeading>Ammar wanted to be thanked</BookHeading>
        <p>
          The bookkeeper has bandaged ribs and an hour of sleep behind him. He was keeping the books for a merchant in Sentinel when he saw High Elves paying the price of gold for scrap metal. He took the proof to the Empire, which locked him up for fear of a new war.
        </p>
        <p>
          “I’d put on my good jacket. I thought they were going to thank me. Sorry, let me take this in order. You want Celinne, at the Wayrest archives, or else Salim, on the docks in Sentinel. Either one, they read those signs the way I read a column of figures. We’ve been writing to each other for years. I don’t even know if they’re tall.”
        </p>
        <p>
          If they ask how they can be sure of these two, he has an answer ready, because he thought about it in prison. “Show them the three feathers. If they say they’ve never seen them before, leave, they’re being watched. If they go and lock the door, sit down.”
        </p>

        <BookHeading>S’rifa has something to sell</BookHeading>
        <p>
          S’rifa stops pretending to be asleep and comes to sit at their table. She once carried crates marked with three feathers, and last night she figured out who they belonged to. She has waited to bring it up, because she usually charges for this kind of information.
        </p>
        <p>
          “There were curious people, back then. A lady from the archives in Wayrest, Celinne Fairmont. And Salim Jarin, a fat gentleman from the port of Sentinel, who smelled nice. They wanted to know about the crates. Your map, they will know.” She holds out her hand, palm up. “S’rifa did you a favor. You owe her one. Say yes, out loud.”
        </p>
        <p>
          If they ask what favor, she takes a sudden interest in the bottom of a bowl. “S’rifa does not know yet. Are you going to finish your bread?”
        </p>
        <p>
          Write the promise down, because she’ll call it in during scenario 8. A single promise covers everything she gives them, including in scenario 2. If the players refuse, she goes off to sulk by the well, and Riven gets up.
        </p>

        <BookHeading>Riven wants justice for his friend</BookHeading>
        <p>
          Riven Sloane folds his letter and sits down with them. “Last winter I got paid to deliver six crates to Sentinel. Three feathers on the lid, no opening them. Tobin, my partner, opened one.” He smooths the crease in the letter. “I’m the one who told his wife.”
        </p>
        <p>
          He’s been looking for whoever hired him ever since. Celinne and Salim were asking about the same crates, and he gives their names for nothing, in the hope that someone will make the killers pay for Tobin. If they ask why he doesn’t go himself, he takes a moment to answer. “Everybody knows Tobin was with me. When I walk in somewhere, people stop talking. You, nobody knows yet.”
        </p>

        <BookHeading>S’rifa’s map</BookHeading>
        <p>
          The map is in the dossier. If the party doesn’t have it, they need the copy S’rifa made three weeks before the attack, thinking it led to treasure. She keeps it sewn into her jacket, and she’ll hand it over for the same promise of a favor. She has read the other two sheets. What she remembers best from the list is “rings wider than wagon wheels, who would buy that?” and where they were to be delivered, near Alinor, the capital of the High Elves.
        </p>
        <p>
          If the players refuse to promise, Riven crosses the room, puts two septims down in front of S’rifa, and slides the copy over to them. “It’s a gift. Don’t lose it.” If S’rifa is angry or absent, he has already bought it, and gives it to them the same way.
        </p>
        <p>
          Warn the players: this copy will get them to the ruin, but only the original sheets will prove their story.
        </p>

        <BookHeading>Wayrest or Sentinel</BookHeading>
        <p>
          Both roads lead to the same story. Present the two cities, then let the players argue it out.
        </p>
        <p>
          <strong>Wayrest</strong>, to the north, belongs to the Empire. The Thalmor come and go as they please there, and the city guard obeys them. <Pnj slug="archivist-celinne-fairmont">Celinne</Pnj> sees everyone who comes asking about ancient machines. Riven would be their guide.
        </p>
        <p>
          <strong>Sentinel</strong>, to the west, is a Hammerfell port. The Thalmor are banned there, so they send spies, and any buyer could be one. <Pnj slug="factor-salim-jarin">Salim</Pnj> will be able to pick up the trail of the crates. Ra’zzir is taking his caravan there.
        </p>
      </BookSection>

      <BookSection title="Three merchants with nothing to sell">
        <p>
          The clock is full. Ask each player where their character is, then read out what can be seen of the square, through a window or a gap in the shutters. If the party is already waiting under the palm trees, all they see is three riders in the distance, and you go straight to the farewells.
        </p>
        <ALire>
          <p>
            Three horses come down the street at a walk. In front of the well, a woman is sweeping away your muddy tracks with great strokes of her broom, never looking up. An old man lays his hand on the blue eye over his door, then goes inside.
          </p>
          <p>
            The riders dismount in front of the inn. Their merchants’ coats still have the creases from the trunk. The first, a High Elf with a friendly smile, apologizes to the woman for the dust. The other two say nothing. One counts the windows. The other walks toward the notice board.
          </p>
        </ALire>
        <Plan id="act-i/the-refuge" cle="place" />
        <p>
          Their leader is <Pnj slug="operative-elyndor">the spy Elyndor</Pnj>, a former actor who loves a disguise. He’s the one who was searching the property room in scenario 1, and if the party saw him there, they recognize each other at first glance. Two scouts are with him, daggers under their coats. They’re after the dossier, or the copy of the map if Larethil has already recovered the case and noticed that the seal had been stuck back on.
        </p>
        <p>
          Elyndor told Keld he had fled the Thalmor, like other High Elves who have settled in Hammerfell. If the party told Keld the truth, he doesn’t believe a word of Elyndor’s story. He goes around by the courtyard and reaches the characters out of breath. “Three merchants. The one doing the talking’s a High Elf. You know him?” Let them answer before you go on.
        </p>
        <p>
          Meanwhile, Elyndor leans on the bar, and the back room hears everything.
        </p>
        <p>
          “I’m looking for some friends of mine, madam. They were sleeping near the fort the night of the fire, and I’m worried sick. They wouldn’t have left a message?”
        </p>
        <p>“No! Merchants, are you? And what do you sell?” asks Mara-Lys, much too loudly.</p>
        <p>“Cloth.”</p>
        <p>“Perfect, I need curtains. Let’s have a look.”</p>
        <p>
          Elyndor forgot to bring any cloth. He launches into a long story about bandits and bales of silk. Ask the players what they do while he talks.
        </p>
        <p>
          If nobody steps in, the three men read the board. Riven’s fake notice sends them galloping south at once, and the characters only have to stay hidden. Without it, they search the houses one by one, apologizing as they go, and the muleteer leads them straight to the hiding place if he was left to his own devices. They won’t strike first in the middle of sixty Redguards.
        </p>
        <Choix
          options={[
            {
              quoi: 'Escape through the inn’s cellar',
              suite: 'Possible if Mara-Lys has shown them the trapdoor. The party comes out behind the corral without a roll, and the muleteer doesn’t know about this passage.'
            },
            {
              quoi: 'Hide under Sister Anara’s altar',
              suite: 'Possible if she has shown them the slab. A scout walks in, Anara hands him a sick man’s basin, and he walks out again very fast. If the muleteer followed the party, warn the players that he’s on his way with the elves: they have to get out and slip away between the houses.'
            },
            {
              quoi: 'Slip away between the houses',
              test: 'Stealth DC 12, the whole party',
              suite: 'Everyone rolls. If at least half succeed, they all leave the village unseen.',
              rate: 'a scout spots them behind the corral and whistles. They can fight, or run and get away, but the Thalmor will know their faces.'
            },
            {
              quoi: 'Ask Keld to ring the bell',
              test: 'Speech DC 12',
              suite: 'He needs proof that these men are Thalmor. The notice and its seal are enough, with no roll. Without them, he has to be persuaded. Play “Keld rings the bell.”',
              rate: 'he won’t risk his neighbors’ lives on a hunch. He keeps the merchants busy for five minutes while the party disappears.'
            },
            {
              quoi: 'Threaten to tell Larethil everything about Elyndor',
              test: 'Speech DC 12',
              suite: 'Possible if he struck a deal with them at the fort, because he kept it from his commander. His smile goes, he tells his men the trail leads south, and he takes them away. He won’t describe anyone.',
              rate: 'he signals to his scouts. Play “A fight around the well.”'
            },
            {
              quoi: 'Attack them',
              suite: 'Play “A fight around the well.”'
            }
          ]}
        />
        <Autrement titre="If the players have set up an ambush with Keld">
          <p>
            Congratulate them. Settle the question of proof ahead of time, then let the three men come all the way down to the well before the bell rings. Ask each player where they’re waiting.
          </p>
        </Autrement>
        <Autrement titre="If Elyndor died at the fort">
          <p>
            An old Thalmor veteran takes his place, with the same numbers. He has learned his lines by heart and recites them staring at his boots.
          </p>
        </Autrement>
        <Autrement titre="If the party is at the window table">
          <p>
            They see the riders coming, and have just enough time to duck out through the courtyard. From there, they can slip away between the houses or join Keld.
          </p>
        </Autrement>

        <BookHeading>Keld rings the bell</BookHeading>
        <p>
          Twenty villagers come out with pitchforks and surround the horses. Hadring comes running, black with coal, and hands out his twelve spears. Elyndor raises his hands, smiling with all his teeth, and everyone turns to the characters, because it’s up to them to say what happens to these men.
        </p>
        <p>“We keep them,” says Hadring. “I’ve got a cellar and I’ve got questions.”</p>
        <p>“We send them back,” says Keld. “Three men don’t come home, and thirty come looking for them.” He looks at the party. “You know them better than we do. Well?”</p>
        <Choix
          options={[
            {
              quoi: 'Send them back',
              suite: 'They’re marched to the border on foot, and their horses stay in the village. They’ll describe the characters to their superiors.'
            },
            {
              quoi: 'Question them first',
              suite: 'Elyndor would rather talk than meet Hadring in a cellar. Read “If the party catches one of the three men,” below, then Keld sends them back.'
            },
            {
              quoi: 'Keep them prisoner',
              suite: 'Keld agrees to hold them until evening, to give the party a day’s lead. After that he lets them go, and they’ll report what they saw.'
            },
            {
              quoi: 'Kill them',
              suite: 'Keld steps in front of them with his spear. “Not next to the well.” If the players insist, the characters have to do it alone, in combat. The dead won’t describe anyone, but no door in Leanwell will ever open to the party again.'
            }
          ]}
        />
        <p>
          Whatever they choose, the Thalmor will learn that the village protected the party, and they’ll want revenge. Keld sets up a watch starting tonight. Tell the players, and let them give him a piece of advice.
        </p>

        <BookHeading>A fight around the well</BookHeading>
        <p>
          The women carry off their buckets, and the party is left facing the three men. Each of them flees as soon as he has lost half his Health, and the Thalmor will know the party’s faces if even one gets away. If a player thinks to untie their horses before striking, the men have to run for it on foot and are easily caught.
        </p>
        <Autrement titre="If the party catches one of the three men">
          <p>
            He bargains for his life, and he hasn’t much to sell. Larethil sent them to recover some papers and the people who read them. She takes her own orders from Vaelion Sul, a mage whose name he says very quietly. All he knows about the machines is that a lot of them are being bought. If the party lets him go, he’ll describe them to his superiors.
          </p>
        </Autrement>
        <Autrement titre="If the party loses the fight">
          <p>
            Keld needs no more proof: someone is beating people on the ground next to his well. He rings, the village comes out, and the elves bolt, taking the dossier if a character was carrying it. S’rifa’s copy fits inside a lining, and they don’t find it.
          </p>
          <p>
            Anara picks up the wounded. A character who dropped to 0 Health keeps a Wound, under the usual rule. If the party has no map left, don’t worry, they’ll be given one at the farewells.
          </p>
        </Autrement>
      </BookSection>

      <Adversaires
        titre="The three false merchants"
        liste={[
          { nom: 'The spy Elyndor', sante: 12, garde: 12, attaque: 13, degats: '1d8', note: 'Flees over the rooftops at half Health.' },
          { nom: 'Scout in disguise', nombre: '2', sante: 8, garde: 11, attaque: 11, degats: '1d6', note: 'Dagger under the coat. Flees at half Health.' }
        ]}
      />

      <BookSection title="Farewells under the palm trees">
        <p>
          The party meets Ra’zzir’s caravan on the way out of the village, under three palm trees, where the road to Wayrest splits from the one to Sentinel. Pearl is in harness. If the players didn’t rescue her, a neighbor went.
        </p>
        <p>
          If the party hid or ran, Mara-Lys finally “confessed” to the merchants, wringing her hands, that the fugitives were headed south. They’re still galloping that way.
        </p>
        <p>
          Allow a quarter of an hour. This is the end of Act I, and the players need to leave with both names, a map, and a city chosen.
        </p>
        <ALire>
          <p>
            It’s already hot. Two stable hands, still pale, are tightening the straps on the wagons, and a gray mule refuses to budge. At the top of the street, the man with the spear is back on his bench. Behind him, above the mountains, smoke is still rising from the fort.
          </p>
          <p>
            The road forks in front of you. To the right, it climbs toward gray hills. To the left, it runs straight out into the sand, and the air shimmers above it. A Khajiit merchant climbs onto his seat, adjusts his rings, and shouts that Ra’zzir has never waited for anybody.
          </p>
        </ALire>

        <BookHeading>Nobody leaves without the map</BookHeading>
        <p>
          Ask the players to show you their map. If they don’t have one, or if it has just been taken from them, S’rifa’s copy turns up now. If she’s still their friend, she unpicks the seam of her jacket and asks for her promise of a favor. If they refuse, if she’s angry, or if she isn’t there, Riven pulls the copy from his cloak and gives it to them for nothing.
        </p>
        <p>
          There are no exceptions to this rule. Even a party that left without saying goodbye hears a horse behind them an hour down the road, and it’s Riven, with the map and the two names.
        </p>

        <BookHeading>Why not just hide</BookHeading>
        <p>
          Whoever gave them the two names sums things up, in their own way of speaking: the Thalmor burned down a fort for three sheets, they’re having machines delivered near Alinor, they’re interested in the Hollow Brass, and Vaelion Sul wants the witnesses dead. Let the players fill in the rest, and you’ll see what they remember.
        </p>
        <p>
          Someone is bound to suggest disappearing. “And how will you sleep? As long as you’re the only ones who know, all they have to do is kill you. Once everybody knows, there’s no point anymore.”
        </p>
        <p>
          Someone else will want to warn the Redguards. “About what? Somebody buying scrap metal? Go see what’s in that ruin first.”
        </p>

        <BookHeading>Ammar gives them half of a small bone stick</BookHeading>
        <p>
          Too many spies know Ammar for him to get through a city gate. He’ll leave under Ra’zzir’s rugs and get off along the way, with some cousins who run caravans. He tries to think of something to say, can’t, and holds out half of a small bone stick, split lengthwise, to the nearest character.
        </p>
        <p>
          “I sent the other one with my first letter. It’s what caravan people do, to recognize friends of friends. If the two halves fit together, you come from me.” He settles down under a rug, then sticks his head back out. “And thank you. For the fort. I forgot to say.”
        </p>
        <p>
          If he isn’t there, he already gave the party this object in scenario 1 or 2, and S’rifa or Riven explains what it’s for. In the city, the person they’ve chosen has the other half, and this piece will give +2 to the first Speech roll with them.
        </p>

        <BookHeading>S’rifa says goodbye</BookHeading>
        <p>
          If she isn’t angry, S’rifa comes to see them off before going back to her own business. “You have water? Take more. No, more than that.” Then she hugs them all, one after the other, which she has never done before.
        </p>
        <p>
          She takes the opportunity to steal a small object from one of them. Choose which one, write it down, and keep it secret. She’ll bring it back in scenario 15.
        </p>

        <BookHeading>Ten days to Sentinel</BookHeading>
        <p>
          The caravan rolls at night because of the heat, and everyone sleeps under the wagons by day. In the evening, the Khajiit put honey in the soup. Ra’zzir shows the characters the Serpent, the only constellation that wanders around the sky, and refuses to pitch camp beneath it. Ask each player which constellation their character was born under, and whether they believe in it.
        </p>
        <p>
          The trip is free if the party rescued Pearl. If not, they stand watch and unload rugs.
        </p>

        <BookHeading>Ten days to Wayrest</BookHeading>
        <p>
          Riven takes them over a pass where it freezes at night, then across a moor scattered with standing stones older than any kingdom. He always goes around them on the left, and no longer remembers who taught him to. Every evening he forges a document and dries the ink over a candle. He needs a trade for each of them: let the players choose their own.
        </p>
        <p>
          These papers will give +2 to Speech with the people of the city. Riven turns back before the gates.
        </p>

        <BookHeading>A letter from Sergeant Dalia</BookHeading>
        <p>
          On the seventh day, if the party helped Dalia in scenario 1, a rider catches up with them. Keld showed him the road.
        </p>
        <p>
          “My register still has you dead. Stay that way. I’ve been ordered to write that the fire started by itself. A man from the Elder Council came to read the list of prisoners, twice, and left angry because there was a name missing. I don’t know which. Burn this note. Dalia.”
        </p>
        <p>
          He was looking for Ammar. Councilor Daro, a member of the Council that governs alongside the emperor, had him locked up in secret and now fears a scandal. A party that has read Captain Varo’s letter will make the connection. The others will at least know that the Empire is hiding something, and they’ll meet Daro in scenario 8.
        </p>
        <p>
          In any case, the journey clears away fatigue and Wounds: Health and Magicka are back to maximum. On the tenth day, city walls appear at the end of the road, with a long line of people waiting at the gate, and scenario 4 begins.
        </p>
      </BookSection>

      <BookSection title="What to write down for later">
        <p>
          Ask the players what they plan to do when they arrive. If they don’t say they’re looking for someone to read the map of the Hollow Brass, remind them.
        </p>
        <p>
          Everyone adds +1 to a skill they used today, and another +1 for the end of Act I. Then check off the lines that apply to your game. Suspicion is a counter used in scenario 4: it measures how close the Thalmor are on the party’s trail.
        </p>
        <Bilan
          lignes={[
            { fait: 'The party sets out for Wayrest.', change: 'Their contact is the archivist Celinne Fairmont. Riven’s forged papers give +2 to Speech with the people of the city.', quand: 'Scenario 4' },
            { fait: 'The party sets out for Sentinel.', change: 'Their contact is the merchant Salim Jarin. Ra’zzir may already have told them about the crates with the three feathers.', quand: 'Scenario 4' },
            { fait: 'The party has the three sheets of the dossier.', change: 'They have proof, and the Thalmor want it back.', quand: 'Act II' },
            { fait: 'The party only has the copy of the map.', change: 'They can find the ruin, but they can’t prove anything. The Thalmor are still hunting everyone who read the sheets.', quand: 'Act II' },
            { fait: 'The party kept the wanted poster.', change: 'The seal with the three feathers will help convince Celinne or Salim.', quand: 'Scenario 4' },
            { fait: 'The portrait was a good likeness, or a false merchant was able to describe the party.', change: 'The Thalmor know their faces: start with 1 point of Suspicion, even if both are true.', quand: 'Scenario 4' },
            { fait: 'The notice was vague and nobody was able to describe them.', change: 'Start with 0 points of Suspicion.', quand: 'Scenario 4' },
            { fait: 'Riven wrote the fake notice.', change: 'The party owes him a favor. He’ll want the name of whoever ordered the crates, to avenge Tobin.', quand: 'End of scenario 5' },
            { fait: 'The party promised S’rifa a favor.', change: 'She’ll ask them to make a warrant for her arrest disappear.', quand: 'Scenario 8' },
            { fait: 'Ammar left with Ra’zzir.', change: 'He’s safe, and the party may see him again.', quand: 'Scenario 15' },
            { fait: 'Keld rang the bell, or there was a fight in the square.', change: 'The Thalmor will come to take revenge on the village. The watch and Hadring’s spears will save it.', quand: 'Scenario 15' }
          ]}
        />
      </BookSection>
    </ScenarioPage>
  )
}
