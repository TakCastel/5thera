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

export const metadata: Metadata = { title: 'First Steps on the Red Moon' }

export default function Page() {
  return (
    <ScenarioPage id="act-iv/ash-under-a-blue-world">
      <BookSection title="In short">
        <p>
          Your players are about to walk on the moon. Their flying ship has just touched down, in total silence, on Masser, the great red moon of Tamriel. Centuries ago the Empire sent its own explorers here. Then one day the ships stopped coming home.
        </p>
        <p>
          Somewhere under the ash sleeps the Aetherius Pylon, a machine older than any kingdom. The party has to wake it before tomorrow, because nothing else can stop the Numidium, the metal giant the High Elves have unleashed on the capital of the Empire. The way down is a shaft, and the shaft opens at the back of an abandoned observatory.
        </p>
        <p>
          In the observatory, an old pilot is mending children’s hammocks while she waits for her ship to return. Her name is Jazhira, and she has been dead for centuries. She knows what the machine costs, and once they have heard her out, your players will start wondering which of them is going to stay on the moon.
        </p>
        <p>
          Masser has no air. A magic lantern lets the party breathe, but every room they visit drains it, so the players will have to choose their route. By the time the shaft is open, their enemy is already in sight in the sky. They can go down at once, tired and hurt, or sleep for a few hours and have him right behind them.
        </p>
      </BookSection>

      <BookSection title="What the players don’t know">
        <BookHeading>A village under the ash</BookHeading>
        <p>
          Nobody remembers which mages built the Pylon and the observatory. Thousands of years after them, some forty people settled here with their children. Some were Mananauts, the Empire’s sky explorers. Others were Khajiit, the cat-folk. The shape of the two moons on the night a Khajiit is born decides whether the child will grow into a house cat, a cat who walks upright or a battle tiger, and all Khajiit pray to them. For these villagers, living on Masser meant living in the house of their gods.
        </p>
        <p>
          The Pylon gave them air, as long as someone kept sitting in a stone seat at its foot. One day half the village left to fetch grain aboard their old ship, taking with them the blue crystal that made it possible to change sitters. Without it, the machine falls asleep the moment the sitter stands up, and it can’t be woken again. Jazhira, the pilot, sat down for two months. The ship never came back, and she spent the rest of her life there. Her ghost is still waiting, and hasn’t really understood that she is dead. She will tell the players the details herself, in the dormitory.
        </p>

        <BookHeading>The archmage arrives tonight</BookHeading>
        <p>
          <Pnj slug="archmage-vaelion-sul">Vaelion Sul</Pnj>, the High Elf archmage, is the great enemy of the campaign. He had the Numidium rebuilt, and now he wants to use the Pylon to give the world a different history, one without an Empire. To wake the machine he needs a blue crystal like the one the village had. The characters have been carrying one since scenario 6, when they found it in the ruin of the Hollow Brass. The whole campaign calls it “the shard.” Vaelion is coming to take it from them.
        </p>
        <p>
          His ship took off a few hours after the party’s. With no crystal to lift it, he is carrying it by his own magic alone. That makes him slow, and it leaves the characters about ten hours. He will land this evening, and the players will meet him in scenario 14.
        </p>
        <RuleBox title="What comes from the games" label="Campaign invention">
          <p>
            The Mananauts come from the Elder Scrolls games, and so does the bond between the Khajiit and the moons. The observatory, its village and Jazhira are invented.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Before you begin the session">
        <p>
          The session opens in the morning, aboard the Hope of Cyrodiil, the party’s ship. Go back to your notes and check its Hull, the number that has tracked how sound the ship is since scenario 11. With 2 points or more, it can make the trip home. With 0 or 1, it is lying on its side and will need repairs. Tell the players, because it is their only way back.
        </p>
        <p>
          Then ask who is carrying the shard. It travels in a lead casket, and being this close to the Pylon makes it hum. A careful player may want to hide it on board. If so, an ally points out that the machine won’t wake without it. The other crystal, the big stone from Anvil, makes the ship fly and doesn’t fit the machine. The notch is the size of a thumb, and the stone would explode if anyone tried to cut it.
        </p>
      </BookSection>

      <BookSection title="The first steps outside">
        <p>
          <Pnj slug="mananaut-savant-irius-quill">Irius Quill</Pnj>, the old scholar who started all this, has dreamed of this moment for twenty years, and he is first out the door. If he died in scenario 11, give his part to Aude, one of the ship’s young mages, for the whole session.
        </p>
        <ALire>
          <p>
            The gangway touches the ground without a sound. Irius pushes past you, runs down three steps and jumps. He goes up, and keeps going up, much higher than the ship, waving his arms. Then he comes down as slowly as a feather and lands crooked in the red ash. “Ow,” he says. “It’s wonderful.”
          </p>
          <p>
            Around him the plain runs out to a long ridge of rock, under a black sky full of stars. And behind the ship there is Nirn, your world, huge and blue, with clouds coiled over the sea. From here you could cover the whole Empire with your thumb.
          </p>
        </ALire>
        <Plan id="act-iv/ash-under-a-blue-world" cle="dehors" />
        <p>
          Ask each player what their character does first, now that they weigh next to nothing, and let them have fun with it.
        </p>
        <RuleBox title="Jumping on the moon" label="Rule">
          <p>
            A character jumps three times as high as at home and lands softly, with no roll.
          </p>
          <p>
            A risky jump calls for an Athletics roll, DC 13. On a failure, the character goes too far and leaves the lantern’s bubble of air. They lose 1d6 Health, unless a rope is holding them.
          </p>
        </RuleBox>
        <p>
          Irius has sprained his ankle. They settle him on a stool at the ship’s entrance with the three young mages of the crew, Aude, Corvus and Tiberius, and he checks every strap three times. “Look at everything, all right? All of it. Even the pebbles. I want to hear about the pebbles.”
        </p>
        <p>
          If a player offers to carry him, he turns to the lantern, counts heads under his breath and shakes his own. “No. I breathe a lot when I’m happy.”
        </p>

        <BookHeading>Who goes with the party</BookHeading>
        <p>
          Four allies ask to come along, provided they made the voyage and are still alive.
        </p>
        <p>
          <strong><Pnj slug="magister-calara-vorian">Calara Vorian</Pnj></strong>, the magister, has studied the blue crystals for forty years. She keeps an eye on the casket and corrects whoever is carrying it. “Straighter. Thank you.”
        </p>
        <p>
          <strong><Pnj slug="master-artificer-helvion-sarn">Helvion Sarn</Pnj></strong>, the craftsman who built the ship, is terrified of going outside, and his boots are already laced. He expects a disaster and would rather be there to fix it.
        </p>
        <p>
          <strong><Pnj slug="whisper-agent-silene-noct">Silene Noct</Pnj></strong>, an Imperial spy, thinks the machine is too dangerous. She is coming to make sure nobody copies its plans, starting with Calara.
        </p>
        <p>
          <strong><Pnj slug="redoran-envoy-vedran-relas">Vedran Relas</Pnj></strong>, the envoy of a great Dark Elf family, is a very dignified man. He promised his daughter he would walk on the moon in the name of their people.
        </p>
        <p>
          Each ally who comes will help the party once in scenario 14, during the battle against Vaelion. But four more people empty the lantern faster. Explain the air rule to the players, then ask them who they are taking.
        </p>
        <RuleBox title="How much air is left in the lantern" label="Rule">
          <p>
            The lantern makes a bubble of air that reaches ten paces in every direction from whoever carries it. Draw 6 boxes on a sheet of paper in the middle of the table. Each box is one segment of air, and you cross it off when the party spends it. Always announce the price of an action before the players decide.
          </p>
          <p>
            <strong>At the start,</strong> cross off 1 segment for each of these that applies:
          </p>
          <ul className="mb-4 list-disc space-y-2 pl-6">
            <li>all four allies are coming along;</li>
            <li>the ship landed far from the crater in scenario 12, which makes for a longer walk;</li>
            <li>the party didn’t bring back any panes of enchanted glass in scenario 11. The lantern was built with greenhouse windows, and it leaks.</li>
          </ul>
          <p>
            <strong>At the end of each scene,</strong> cross off 1 segment. Five scenes count: the walk outside, the buried door and its corridor, the great hall, the dormitory and the greenhouse.
          </p>
          <p>
            <strong>When the lantern is empty,</strong> each character loses 1d6 Health at the end of every scene.
          </p>
          <p>
            <strong>Going back to the ship,</strong> which the party can do only once, refills the lantern. The trip takes hours, and the party loses its lead on Vaelion. They can use the time to sleep, but they won’t get a second rest before scenario 14.
          </p>
        </RuleBox>
        <Autrement titre="If the whole party collapses">
          <p>
            The crew keeps a second lantern on board and comes to the rescue. The characters wake up in the ship with one Wound each, full Health, full Magicka and a full lantern. While they slept, Vaelion made up the time.
          </p>
        </Autrement>

        <BookHeading>Footprints in the ash</BookHeading>
        <p>
          According to Irius, the entrance to the observatory is somewhere over by the ridge. On the way, a character comes across footprints, very old and perfectly preserved, since no wind ever blows here. Children once held a contest here to see who could jump the farthest. Next to their tracks are the big prints of the grown-up who stood still and held the lantern for them. A player may want to beat their record. Have them roll a die, just for fun.
        </p>
        <p>
          The tracks then head for the ridge and climb all the way to the top. The villagers went up there every day to watch the sky, hoping to see their ship come back. The party will also be able to see the whole plain from up there, so they have a good reason to follow.
        </p>

        <BookHeading>Vedran floats away over the crater</BookHeading>
        <p>
          On the far side of the summit, the ground drops straight into an immense crater. Vedran has made the entire climb at a ceremonial pace, without a single hop. On the last stone, his foot slips. A companion holds out a hand, and he pushes it away. “Thank you, I am still capable of…”
        </p>
        <p>
          That small push is enough to lift him off the ground. He drifts backward over the drop with nothing to hold on to, and the bubble of air ends ten paces out. Vedran knows it. He doesn’t call for help. He looks at the characters. Ask the players what they do, right now.
        </p>
        <Choix
          options={[
            {
              quoi: 'Throw him a rope',
              test: 'Athletics or Survival DC 13',
              suite: 'The rope wraps around his wrist and the party hauls him back, offended and alive.',
              rate: 'the rope misses. Vedran catches hold of a rock, outside the bubble of air. A character can go and get him, at the cost of 1d6 Health. If nobody does, he eventually lets go.'
            },
            {
              quoi: 'Jump after him with the lantern',
              prix: '2 segments',
              suite: 'The rescue works, no roll needed. At the edge of the drop, the others hold their breath until the light comes back.'
            },
            {
              quoi: 'Let him go',
              suite: 'Vedran pulls off his signet ring, the one with his family’s arms, and throws it toward the party as hard as he can. “For my daughter!” Somebody catches it. When the characters look up again, Vedran is just a dot above the crater.'
            }
          ]}
        />
        <p>
          If the party refuses to climb, have them make the roll to find the door from the plain. Vedran then asks for one minute at the top to see the crater. If the party refuses him that too, skip this scene: he is neither saved nor lost.
        </p>
        <p>
          If the party had roped themselves together, they pull him in without a roll, and that counts as a rescue too.
        </p>
        <p>
          Once saved, Vedran sits down and watches his hands shake. He will say thank you later, quietly, to whoever is walking next to him. Write it down, because from now on he believes he owes the characters his life. In scenario 15, if they ask him, he will agree to sit in the machine’s seat in their place.
        </p>
        <Autrement titre="If Vedran isn’t here">
          <p>
            Helvion slips instead. If nobody saves him, he throws the party his repair notebook.
          </p>
          <p>
            If Helvion isn’t here either, use Corvus, the youngest of the mages. He begged Irius to let him carry the ropes. If nobody saves him, he shouts for someone to tell his mother.
          </p>
        </Autrement>
      </BookSection>

      <BookSection title="A door buried at the foot of the ridge">
        <p>
          The summit overlooks the whole plain. Ask for a Perception or Lore (sky and stars) roll, DC 13. On a success, a character spots a perfectly straight line at the foot of the ridge, too clean to be rock. On a failure, the party has to climb back down and search the rubble, and finding the door costs them 1 segment of air.
        </p>
        <p>
          The line is the lintel of a stone door, almost completely buried. The two moons are carved on it, and as the shard comes near, a faint glow lights up deep in the lines. The players will quickly work out that their crystal can serve as a key.
        </p>
        <Choix
          titre="How to open the door"
          options={[
            {
              quoi: 'Hold the shard up to it',
              suite: 'Warn the players that a light like this will be seen from very far away. If they go ahead, the two moons blaze, the door swings open and a beam shoots straight up into the sky. Vaelion now knows where to land. In scenario 14, he and his guards will act first.'
            },
            {
              quoi: 'Dig the door out by hand',
              prix: '1 segment',
              suite: 'The party clears away the ash, then a character traces the two moons with a finger, in the order they rise. The door swings open without any light, and Vaelion notices nothing.'
            }
          ]}
        />

        <BookHeading>Two dead men stand guard</BookHeading>
        <p>
          A corridor three meters wide runs down under the ridge, into the dark. Three pits cut across its full width. A small hop is enough to clear each one, with no roll, as long as you duck your head for the ceiling.
        </p>
        <Plan id="act-iv/ash-under-a-blue-world" cle="couloir" />
        <p>
          Two figures in armor pace back and forth between the first pit and the second, in front of a heavy chain set into the wall. The light reaches them, and they turn toward the party together. There is nothing behind the glass of their helmets.
        </p>
        <p>
          Dravi, the captain of the missing ship, had asked these two men to let him in when he got back. Death has not released them from their post. They block the way and demand something in a very old language, so the characters have to ask them to repeat it. “The watchword?”
        </p>
        <p>
          They answer no questions. By raising the lantern, the characters can read a half-worn order on their breastplates: “Leave your post only when relieved.” The word they are waiting for is “Relieved,” and any sentence telling them their watch is over works too. A wrong answer costs nothing. They ask again, just as patiently. If your players are stuck, point out the inscription and move on.
        </p>
        <Choix
          options={[
            {
              quoi: 'Say “Relieved”',
              suite: 'The two guards slowly take off their helmets and sit down side by side against the wall, for good. One of the helmets still holds a little air. Whoever takes it can use it once to avoid losing Health from lack of air.'
            },
            {
              quoi: 'Slip past behind their backs',
              test: 'Stealth DC 14, then Athletics DC 13',
              suite: 'The party covers the lantern, waits for the guards to turn around and jumps the next pit in the dark. They get through if half the players succeed on both rolls.',
              rate: 'the guards come back and ask for the word again.'
            },
            {
              quoi: 'Fight',
              suite: 'At the first blow, one guard pulls the chain and sounds the alarm. A rumble rises from the depths: in the Pylon’s shaft, great stone blades have started spinning to keep out thieves. The party will have to get through them in scenario 14. The guards don’t chase anyone who runs.'
            }
          ]}
        />
      </BookSection>

      <Adversaires
        titre="If the party fights the guards"
        liste={[
          { nom: 'Dead corridor guard', nombre: 'two', sante: 14, garde: 12, attaque: 14, degats: '1d8', note: 'A Restoration spell deals 1d6 extra damage to him. He stops at the word “Relieved.”' }
        ]}
      />

      <BookSection title="The great hall of the observatory">
        <p>
          At the end of the corridor, the lantern lights up a round hall twenty meters wide, under a dome. A colossal instrument fills the center, all nested rings of brass and stone, with long arms hanging motionless overhead. Behind the little low door on the left, someone is humming.
        </p>
        <Plan id="act-iv/ash-under-a-blue-world" cle="salle" />
        <p>
          That door leads to Jazhira’s dormitory. Across from it, on the right, an archway lined with glittering crystals opens into the greenhouse. Steps lead down beneath the instrument to a round stone door, the entrance to the shaft. Show the players how many segments they have left, remind them that each room costs 1 segment, and let them talk it over. They can even go straight to the shaft.
        </p>

        <BookHeading>Getting the instrument running again</BookHeading>
        <p>
          The villagers came here to look at Nirn, where their families lived. The instrument stopped when Jazhira died, along with the Pylon. It starts again as soon as its arms are lined up with the two moons.
        </p>
        <Choix
          options={[
            {
              quoi: 'Line up the arms of the instrument',
              test: 'Lore (sky and stars) or Alteration DC 15',
              suite: 'The instrument lights up, and you read the text below. The players also choose which character was watching most closely. In scenario 14, that character will have +2 to tune the shard, meaning to adjust the crystal inside the machine.',
              rate: 'the instrument lights up anyway and you read the text, but nobody gets the bonus. The character is dazzled and has -2 to Perception until their next rest.'
            },
            {
              quoi: 'Read the inscriptions on the base',
              suite: 'No roll is needed. The same signs appear on the star chart that guided the ship, and the whole party had it in front of them during the voyage. They explain what the Pylon is for: tell the players what is in the box “What the moons are for,” a little further down.'
            }
          ]}
        />
        <ALire>
          <p>
            The rings start to move without a sound, and Nirn appears under the dome, as wide as the hall. Clouds drift through your knees. South of the Imperial City, a speck of brass is crossing the fields. Around it, every village turns double, standing and burning at the same time. Then one of the two images fades. Sometimes only the flames are left.
          </p>
          <p>
            Another light shines above the clouds, small and golden. It has left Nirn, and it is already more than halfway to you.
          </p>
        </ALire>
        <p>
          The speck of brass is the Numidium, and the golden light is Vaelion’s ship. The players may know about this ship from the papers of Lucan, the saboteur in scenario 11. If they don’t, an ally recognizes a Sunbird, an ancient High Elf vessel. Only one living mage still knows how to fly one, the archmage Vaelion. At that speed, he will be here tonight.
        </p>
        <RuleBox title="What the moons are for" label="Tell the players">
          <p>
            Think of the world as a boat tied up at a dock. It could drift toward several stories, one where a village is standing, another where it burned down. The two moons are the boat’s mooring rope, and thanks to them there is only one story.
          </p>
          <p>
            The Numidium rocks the boat. It mixes up the stories around it, and it can only walk inside that mixture. When Masser shines right above its head, the rope tightens and it stops.
          </p>
          <p>
            The Pylon controls the moons. It can pull the rope as tight as it will go and freeze the giant in place.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Jazhira is waiting for her people">
        <p>
          Take your time, because this is the most important scene of the session. Jazhira is a chatty grandmother, a bit of a scold, and delighted to have company. She wants news of the ship, and the players want to know about the machine.
        </p>
        <ALire>
          <p>
            The door is so low that you have to stoop. Behind it, some forty hammocks hang along the walls, and several of them are tiny. On a wooden post, someone has marked the children’s heights, with their names. The last two are Nisha and Zaira.
          </p>
          <p>
            At the far end, below a fresco of cats of every size walking toward two moons, a Khajiit woman with a white muzzle sits on the floor, a blue shawl around her shoulders. She is mending a little hammock and humming a lullaby. The needle goes in and out, in and out, and the hole stays open. Through her shoulder, you can see the fresco.
          </p>
        </ALire>
        <Plan id="act-iv/ash-under-a-blue-world" cle="dortoir" />
        <p>
          “Shut the door, you’re letting in a draft,” she says without looking up. “Nisha tore her hammock again, right before they left. Jazhira has told her a hundred times not to climb in there with her boots on.”
        </p>
        <p>
          She is Jazhira. Many Khajiit say their own name instead of “I.” Nisha and Zaira, the blacksmith’s two daughters, left with the ship. At last she raises her head, and her face lights up.
        </p>
        <p>
          “Oh, but you’re new! You come from Nirn? Then you’ve seen our people. Dravi, the little ones, everybody. They were going for grain, two months, no more.” She lays her sewing in her lap. “Did they get there all right?”
        </p>

        <BookHeading>What to tell Jazhira</BookHeading>
        <p>
          Remind the players of the story Irius told during the voyage. One day, ships simply stopped coming back from Masser, and in twenty years of searching he never found a single trace of them. Then say nothing more and let them look at each other.
        </p>
        <p>
          A Khajiit character has +2 on the roll, because she is happy to meet one of her own people. A character with a real needle can also mend the little hammock, and that gives them +2 as well. Jazhira watches the hole close at last, and asks them to keep going.
        </p>
        <Choix
          titre="What the players can tell her"
          options={[
            {
              quoi: 'Tell her the truth',
              test: 'Speech DC 13',
              suite: 'She grieves, and she thanks them for being honest. She will answer all their questions. She also teaches them what she does when she is frightened: touch your thumb to each finger in turn, and for each finger say the name of someone you love. Thanks to this, one character will be able to reroll a Composure roll in scenario 14.',
              rate: 'the news comes too bluntly and Jazhira cries. She still explains the seat, then picks up her hammock again and goes quiet.'
            },
            {
              quoi: 'Let her believe everyone arrived',
              test: 'Speech DC 14',
              suite: 'She is overjoyed and wants every detail. Was the weather nice? Did the little ones eat? Did Dravi apologize for being late? The player makes up the answers on the spot. Then she explains the seat, and answers only one other question.',
              rate: 'she sees through the lie. “You’re kind,” she says. She explains the seat, then asks to be left alone.'
            },
            {
              quoi: 'Not dare to answer',
              suite: 'Their silence tells her enough: the ship never arrived. She explains the seat, then asks to be left alone.'
            }
          ]}
        />

        <BookHeading>Jazhira should have been at the helm</BookHeading>
        <p>
          This scene is only for a party that told her the truth and succeeded on the roll. “Centuries,” she repeats. Her eyes travel around the hammocks. “Jazhira is the pilot. It was her job to take the helm. But she was down below, in the seat, so Dravi took it for her.”
        </p>
        <p>
          “There was a flaw in the port sail. She told him to wait until it was fixed. He said the little ones were hungry. And he was right too.” She turns to the nearest character. “With Jazhira at the helm, they would have made it, do you think?”
        </p>
        <p>
          There is no right answer, and you don’t know it either. Let the player speak. Then Jazhira tries to take the character’s hand, and her fingers pass through it. She tries again, more slowly. “So Jazhira is dead too.”
        </p>

        <BookHeading>Jazhira explains the seat</BookHeading>
        <p>
          Every party gets this explanation, whatever they told her. Jazhira can hear the shard humming, and she guesses what they are planning: to wake the Pylon, which she calls “the pillar.” She won’t let them go down without knowing what it costs.
        </p>
        <p>
          “A stone like yours wakes the pillar. It gives air everywhere and keeps the moons nice and straight. But leave the stone in there a whole night, and it’s empty for a year. We never did that. Somebody took the seat, and the pillar ran all by itself.”
        </p>
        <p>
          The players will ask whether you can get up. “Every evening! We put the stone in, we switched places, we took the stone out again. It hardly used it at all. And then Dravi needed it to make the ship fly.”
        </p>
        <p>
          They will also ask why nobody took her place afterward, just for ten seconds. “Because the pillar falls asleep the moment you get up, and without a stone, you never wake it again. There would have been a few days of air left, with children in these hammocks. Jazhira’s children were grown. She said she didn’t mind. Two months, that’s not so long.”
        </p>
        <p>
          If they ask how she managed, she shrugs. “The pillar feeds you, and you can close your eyes a little. At first everybody came down to tell her who was angry with who. And then people got old. The last one was very deaf, you had to tell him everything twice. After him, Jazhira sang.”
        </p>
        <p>
          That leaves the end of the story, which depends on Jazhira. If she knows she is dead, she says, “One evening she died in the seat and the pillar stopped. She tried to start it again, but her hands go right through.” In every other case, she says, “One evening she fell asleep and the pillar stopped. Since then, her hands slide off it. She must be tired.” Don’t add any explanation. The players will decide whether to tell her.
        </p>
        <p>
          Her skeleton is still sitting down there, in the same blue shawl, and the party will find it in scenario 14.
        </p>
        <RuleBox title="What the machine costs" label="Don’t miss this">
          <p>
            Make sure the whole table has understood these four points, because the end of the campaign depends on them.
          </p>
          <p>
            <strong>For one night,</strong> the shard is enough. The giant stays frozen until morning, then the crystal is empty for a year.
          </p>
          <p>
            <strong>Forever,</strong> someone has to spend their life in the seat, here, on the moon. If they stand up, the Numidium starts walking again.
          </p>
          <p>
            <strong>Changing places</strong> takes a full crystal, and that means another voyage, a year from now.
          </p>
          <p>
            <strong>Destroying the machine</strong> is also possible. Jazhira doesn’t know what would happen, and the players will find out in scenario 15.
          </p>
        </RuleBox>

        <BookHeading>The favor Jazhira asks</BookHeading>
        <p>
          She calls the characters back as they reach the door, even if she had asked to be left alone. She would like them to look for her people when they get home. In Elsweyr, the land of the Khajiit, somebody may remember Nisha, Zaira or Dravi. If she believes they arrived safely, she only gives them a message: “Tell the little ones the hammock is ready.”
        </p>
        <p>
          Then the lullaby starts up again. Write down what the players promise, and the fact that they have heard this tune. For your eyes only: the two girls survived and had families of their own. In the epilogues of scenario 15, one of their descendants, a very old lady, will sing the rest of it.
        </p>
        <Autrement titre="If nobody goes into the dormitory">
          <p>
            Let the players hear the lullaby again when they are about to open the shaft. If the party goes down anyway, Jazhira will come and explain the seat to them in scenario 15.
          </p>
        </Autrement>
      </BookSection>

      <BookSection title="The greenhouse of sugar crystals">
        <p>
          Beyond the archway, thousands of crystals throw back the light of the lantern. This is where the village grew its vegetables, in beds that still stand in rows, with a name on every little board. The greenhouse fed twenty people and there were forty mouths, which is why Dravi went for grain. At the far end stand some twenty small stones, each with a first name. These are the graves of the last villagers, and Jazhira’s son is among them.
        </p>
        <p>
          The Khajiit had also planted moon sugar cane. They believe this sugar is moonlight that fell to earth, and it gives visions. Over the centuries it has crystallized on the walls, trapping a little air inside. One warm breath is enough to melt it. So the party can refill the lantern here, as long as they are willing to breathe in the sugar along with the air. Warn the players of the risk.
        </p>
        <Plan id="act-iv/ash-under-a-blue-world" cle="serre" />
        <Choix
          options={[
            {
              quoi: 'Breathe on the crystals',
              test: 'Composure DC 13 for each character',
              suite: 'The lantern regains 2 segments in all, up to the level it started at. The character is left with a sweet taste on their tongue and sees a few colors dance.',
              rate: 'the lantern still regains its 2 segments, but the character has a vision. They see their life as it would have been without the prison.'
            }
          ]}
        />
        <p>
          Now hand over to that character’s player for two or three sentences. What house do they live in? Who is at the dinner table? It is a happy life, and none of their companions are in it, because they never met. A friend takes them by the arm, and the vision goes out.
        </p>
        <p>
          Write down the player’s exact words. In scenario 14, Vaelion will offer the character this life, for real. If there were several visions, keep the most tempting.
        </p>
        <Autrement titre="If a character has a Composure bonus from scenario 11">
          <p>
            For telling the truth to the ghost in the library, a character has +2 to a single Composure roll. If they spend it here, they won’t have it in front of the Pylon. Remind the player before they roll.
          </p>
        </Autrement>
      </BookSection>

      <BookSection title="Opening the door to the shaft">
        <p>
          At the bottom of the steps, the round door stands like a millstone. It rolled into place when the Pylon stopped, and it has held in all the air of the shaft ever since. Its lock is a set of rings carved with moons. They have to be turned to today’s moon, a crescent so thin you can barely see it, because the new moon is tomorrow.
        </p>
        <p>
          Vaelion will have to come this way too. Every obstacle the party leaves behind them earns them a one-round lead at the machine, in scenario 14.
        </p>
        <Choix
          options={[
            {
              quoi: 'Line up the rings',
              test: 'Lore (sky and stars) or Lockpicking DC 14',
              suite: 'The door opens, and the party will be able to close it behind them. Vaelion will have to force it. The party gains 1 round of lead.',
              rate: 'a ring bends. An hour goes by, the door opens, and it will never close again. The party gains nothing.'
            },
            {
              quoi: 'Force it with a crowbar',
              suite: 'The lock gives way quickly, with no roll, but the door will stay wide open for Vaelion.'
            },
            {
              quoi: 'Set up a barricade as well',
              suite: 'For this, the party must have taken the saboteur Lucan alive in scenario 11. He told them Vaelion was coming, so they packed cables. Once the door is open, a player describes how their character lashes big rocks across the shaft. The party gains 1 round of lead, on top of the one for the door.'
            }
          ]}
        />
      </BookSection>

      <BookSection title="Go down now or sleep first">
        <p>
          Keep twenty minutes for this scene, the last of the session.
        </p>
        <ALire>
          <p>
            The round door rolls aside, and a blast of cold hits you in the face. It is wind, the first you have felt since Nirn. It whistles between the arms of the instrument and rushes up the corridor to the door with the two moons, which slams somewhere far off. The lantern’s flame lies flat, then stands up again. There is air everywhere.
          </p>
          <p>
            At your feet opens an immense shaft, with stone landings clinging to its wall. At the very bottom, a pale light swells and fades, slowly. In its casket, your crystal is beating in time with it.
          </p>
        </ALire>
        <p>
          Put away the sheet with the air boxes. The shaft has filled the observatory with enough air for several days, and the lantern too. The outer door opens again with a push, so the way back to the ship is safe. The players can also return to a room they skipped, without spending any air. But on their second visit, they lose the round of lead they would get for going down immediately.
        </p>

        <BookHeading>Irius’s voice comes out of the casket</BookHeading>
        <p>
          The casket starts to crackle, then to talk. Ever since the shaft opened, the shard and the ship’s big stone have been humming together, and they carry the voice of Irius, who is still on his stool, staring up at the sky.
        </p>
        <p>
          “The archmage is coming! Sorry, I’m starting at the end. Can you hear me? There’s a golden light up there, it’s getting bigger, and it’s headed straight for us. He wants your crystal.”
        </p>
        <p>
          “Tomorrow there’s no moon, and nothing left to hold the giant back. The machine has to be woken tonight. If you go now, you’ll get there before him. If you’re too banged up, sleep a few hours, there’ll be just enough night left. But you’ll have him at your backs. So? What are you going to do?”
        </p>
        <p>
          The ship is in no danger, since Vaelion only cares about the casket. Irius will put out the lamps all the same. If the players tell him about the seat and Jazhira, the casket is silent for a moment. “Was she alone for a long time?”
        </p>
        <Choix
          titre="What the party decides"
          options={[
            {
              quoi: 'Go down right away',
              prix: 'no rest',
              suite: 'The characters keep their injuries and whatever Magicka they have left. The party gains 1 round of lead for scenario 14, on top of those for the door and the barricade.'
            },
            {
              quoi: 'Go back to the ship to sleep',
              prix: 'no extra round of lead',
              suite: 'A few hours of sleep restore everyone’s full Health and Magicka. If Helvion is alive, he uses the time for repairs, and the Hull gains 1 point.'
            },
            {
              quoi: 'Sleep in the dormitory hammocks',
              prix: 'no extra round of lead',
              suite: 'Everyone recovers full Health and Magicka here too, but nobody repairs the ship. If the party has met Jazhira, she hums and watches over them while they sleep. Footsteps in the corridor wake them, because Vaelion has just come in. The characters have just enough time to run to the shaft and jump, hearing him walk behind them.'
            }
          ]}
        />
        <Autrement titre="If the party has already gone back to the ship">
          <p>
            They have already lost this round of lead and had their rest. There is no choice left to make. They have to go down.
          </p>
        </Autrement>

        <BookHeading>Jazhira’s blanket</BookHeading>
        <p>
          As they are about to go down, the characters hear the lullaby stop. Jazhira has come out of the dormitory and is standing at the top of the steps, with a folded blanket at her feet.
        </p>
        <p>
          “It’s cold down there. The day Jazhira sat down, she hadn’t brought a blanket. Take it.”
        </p>
        <p>
          Ask the players which of their characters picks it up, and wait for an answer, however long it takes. Then ask who jumps first. That character leaps for the first landing, and the session ends there. Scenario 14 picks up in the shaft.
        </p>
        <Autrement titre="If the party never met Jazhira or is running from Vaelion">
          <p>
            Skip this scene. The party only hears the lullaby, very faint, behind the little low door. Ask who jumps first and stop there.
          </p>
        </Autrement>
      </BookSection>

      <BookSection title="What to write down for later">
        <p>
          Each character gains +1 in a skill they used during the session. Then check off what happened in your game.
        </p>
        <Bilan
          lignes={[
            { fait: 'The party opened the buried door with the shard.', change: 'Vaelion saw the light. He and his guards will act first in the fight.', quand: 'Scenario 14' },
            { fait: 'The party fought the two dead guards.', change: 'Stone blades are spinning in the shaft, and the party will have to get through them.', quand: 'Scenario 14' },
            { fait: 'The party lined up the arms of the instrument.', change: 'The character chosen by the players has +2 to tune the shard to the Pylon.', quand: 'Scenario 14' },
            { fait: 'The party told Jazhira the truth and succeeded on the roll.', change: 'Her trick against fear lets one character reroll a Composure roll.', quand: 'Scenario 14' },
            { fait: 'Jazhira knows she is dead.', change: 'She will be company for the keeper, if someone stays on Masser.', quand: 'Scenario 15' },
            { fait: 'The party didn’t meet Jazhira.', change: 'She will come and explain the seat herself.', quand: 'Scenario 15' },
            { fait: 'A character promised Jazhira to look for the ship’s passengers.', change: 'They will go to Elsweyr, where the lullaby is still sung.', quand: 'Epilogues of scenario 15' },
            { fait: 'A character had a vision in the greenhouse.', change: 'Vaelion will offer them that life. Keep the player’s exact words.', quand: 'Scenario 14' },
            { fait: 'The party caught Vedran.', change: 'Vedran believes he owes them his life. If they ask him, he will agree to sit in the seat.', quand: 'Scenario 15' },
            { fait: 'Vedran disappeared over the crater.', change: 'He will be missed in the battle. Someone will have to take his ring back to his daughter, in Morrowind.', quand: 'Scenarios 14 and 15' },
            { fait: 'Helvion or Corvus disappeared in Vedran’s place.', change: 'He is dead. Give his lines to Calara or Silene.', quand: 'Scenarios 14 and 15' },
            { fait: 'The party lined up the rings of the round door.', change: 'They can close it behind them. They have 1 round of lead.', quand: 'Scenario 14' },
            { fait: 'The party built a barricade at the top of the shaft.', change: 'Vaelion will have to clear it. The party has 1 round of lead.', quand: 'Scenario 14' },
            { fait: 'The party went down without resting.', change: 'They keep their injuries and gain 1 round of lead, unless they went back to the ship to refill the lantern or visited two rooms after the shaft was opened.', quand: 'Scenario 14' }
          ]}
        />
      </BookSection>
    </ScenarioPage>
  )
}
