import type { Metadata } from 'next'
import { Adversaires } from '@/components/Adversaires'
import { ALire } from '@/components/ALire'
import { Bilan } from '@/components/Bilan'
import { BookHeading } from '@/components/BookHeading'
import { BookSection } from '@/components/BookSection'
import { Plan } from '@/components/Plan'
import { Pnj } from '@/components/Pnj'
import { RuleBox } from '@/components/RuleBox'
import { ScenarioPage } from '@/components/ScenarioPage'

export const metadata: Metadata = { title: 'Shadows over the Dark Lantern' }

export default function Page() {
  return (
    <ScenarioPage id="act-ii/quiet-work-and-sharp-teeth">
      <BookSection title="Introduction">
        <p>
          The characters have a map that leads to the Hollow Brass, an underground ruin built by the Dwemer, a people of engineers who vanished thousands of years ago. The path starts at Milestone Seven, an old road marker whose location no one in the city remembers. In this scenario, the party must find the milestone before the Thalmor, the faction that rules the High Elves, send their mercenaries to empty the ruin.
        </p>
        <p>
          Three letters asking for help can lead them there. A hamlet is raided every night, the guests of an inn are robbed in their sleep, and shepherds are blocking a mountain pass. Any one of these jobs is enough to locate the milestone. Completing a second brings money, allies, or a useful item, but gives the Thalmor time to catch up. The characters will not be able to help everyone, and those they leave to fend for themselves will cross their path before they set out.
        </p>

        <BookHeading>Background</BookHeading>
        <p>
          The Thalmor are behind all three problems. They are secretly buying parts from Dwemer machines and having them dropped off by night at Milestone Seven, away from prying eyes. Once a week, a wagon collects them and carries them to the coast, where they are shipped to Alinor, the High Elf capital. The local people often walk past the milestone without recognizing it. Moss has grown over the number, and they call it “the goat stone” because they tether their animals to it.
        </p>
        <p>
          At the hamlet, raiders are searching for a lockbox full of these parts on behalf of the Thalmor. At the inn, a thief goes through travelers’ belongings on the orders of Inquisitor <Pnj slug="inquisitor-syllandil">Syllandil</Pnj>, who presided over the secret meeting in scenario 4. He bought up her father’s debts and uses them to control her. At the pass, finally, the shepherds want three of their own back. About ten days ago, the Thalmor paid these men to be the first to go down into the Hollow Brass and test its dangers. They have not returned.
        </p>
        <p>
          What the Thalmor want most from the depths of the ruin is <strong>the tablet</strong>, a metal plate engraved with the plans for an “aethernautic vessel,” a flying ship capable of leaving the world. The characters come across this term in each of the jobs, but learn what it means only on the eve of their departure (scene 5).
        </p>
      </BookSection>

      <BookSection title="Running the Adventure">
        <p>
          The scenario opens at the Dark Lantern inn (scene 1). Scenes 2, 3, and 4 correspond to the three jobs and are played in whatever order the players choose. Allow one to two hours of play for each. Scene 5 brings all the threads together on the eve of departure.
        </p>
        <p>
          The city depends on the choice made at the end of Act I. It is either Wayrest, the great city of the Bretons, or Sentinel, the port of the Redguards. The text points out where the two differ. The scholar who deciphered the map in scenario 4 is referred to as <strong>the contact</strong>. This is the archivist <Pnj slug="archivist-celinne-fairmont">Celinne Fairmont</Pnj> in Wayrest, and the merchant <Pnj slug="factor-salim-jarin">Salim Jarin</Pnj> in Sentinel.
        </p>
        <p>
          If the contact was arrested in scenario 4, the bookseller <Pnj slug="bookseller-nahla-bint-sahir">Nahla bint-Sahir</Pnj>, who arranged their first meeting, fills the role until scenario 8. Since she is risking prison, she asks for twenty septims, the Empire’s gold coins. A party with no money can pay her after the first job.
        </p>

        <RuleBox title="Head Start" label="Rule">
          <p>
            The Thalmor’s scouts leave for the ruin in four days, and the rest of the expedition in eight. Head Start represents the number of days left before the scouts depart. It begins at 4, or at 3 if the party did not overhear the departure date in scenario 4, because the contact lost a day finding it out. Keep track of it where everyone can see it.
          </p>
          <ul className="mb-4 list-disc space-y-2 pl-6">
            <li><strong>The hamlet (scene 2).</strong> 2 points, including the return trip.</li>
            <li><strong>The inn (scene 3).</strong> 1 point.</li>
            <li><strong>The pass (scene 4).</strong> 2 points, including the return trip.</li>
            <li><strong>A day of rest or a detour.</strong> 1 point.</li>
          </ul>
          <p>
            If the party splits up to handle several jobs at once, only the longest one is counted. The lower Head Start is at the end of the scenario, the more mercenaries will be waiting outside the ruin.
          </p>
        </RuleBox>
        <RuleBox title="Suspicion" label="Rule">
          <p>
            Suspicion, from 0 to 6, measures how actively the Thalmor are hunting the party. It keeps the value it had at the end of scenario 4.
          </p>
          <p>
            In the city, any missed roll raises it by 1, even when the action succeeds with a complication, because the character has drawn attention. Missed rolls outside the city do not raise it.
          </p>
          <p>
            When it reaches 6, three Thalmor soldiers attack the party the following night (see “The Night Before Departure,” scene 5). Suspicion then drops to 3.
          </p>
        </RuleBox>
        <RuleBox title="Successes and Failures" label="Rule">
          <p>
            As in the previous scenarios, a roll is a failure only if it falls short of the DC by 5 points or more. If it falls short by 1 to 4 points, the action succeeds with a complication. In the city, that complication is the rise in Suspicion.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="1. Three Letters">
        <p>
          The contact has asked the characters to come at dawn to the Dark Lantern, an inn on the market square. Read or paraphrase the following text.
        </p>
        <ALire>
          <p>
            The inn’s shutters are still closed. The innkeeper is mopping between the upturned benches, and a single iron lantern lights your table. The back of the room remains in shadow. You can just make out a small table where someone has left a full glass of wine.
          </p>
          <p>
            Your contact’s eyes are red from a sleepless night. Three letters are spread out on the table, each held flat by a bowl. “The guard received all three of these,” your contact says, pushing them toward you. “They sent no one.”
          </p>
        </ALire>
        <p>
          Hand the letters to three different players and ask them to read them aloud. The first is from Mira Tilsen, the elder of the hamlet of Sheafdale. The second is from Bren Kastor, the owner of the Dark Lantern, who is listening to the conversation while he washes the floor. The third was sent by Ra’zzir, a Khajiit merchant the characters met in scenario 3. Like many Khajiit, he speaks of himself in the third person.
        </p>
        <ALire titre="Letter from Mira Tilsen, on wrapping paper">
          <p>
            “Dead men with gray faces come into our houses every night. They killed the Orsels in their bed. They left the grain alone, but they took the pulleys from the barn, and in seventy-three years I had never heard of dead men who steal pulleys. They have been in almost every house. Come quickly. Mira Tilsen, Sheafdale.”
          </p>
        </ALire>
        <ALire titre="Letter from Bren Kastor, stained with stew">
          <p>
            “A thief is robbing my guests at night. He takes their purses and opens their mail. I lock the back door every evening and find it open every morning. Half my rooms are empty. Send me someone discreet. If soldiers in uniform settle into my common room, the rest of my guests will leave. Bren Kastor.”
          </p>
        </ALire>
        <ALire titre="Letter from Ra’zzir, washed out by the rain">
          <p>
            “Ra’zzir’s three wagons are stopped at the foot of a pass. Shepherds are blocking the road. They say that very polite strangers took three men from their village, and that the men never came home. Since then, they threaten every merchant who comes along with their bows. Ra’zzir will pay whoever gets him through.”
          </p>
        </ALire>
        <p>
          The contact recognizes the methods of the Thalmor in all three accounts. Crates are known to go up toward the mountains regularly, and the contact assumes that they pass by Milestone Seven, so at least one of the three writers has probably seen it. The contact does not know which one, has no one else to send, and leaves the choice to the characters.
        </p>
        <p>
          At this point, tell the players how much Head Start each job costs. If the party is thinking of splitting up, warn them of the risks as well: they may face five opponents at the hamlet and five archers at the pass.
        </p>
        <p>
          If the characters take an interest in the glass of wine, Bren remembers serving it the night before, but not the guest who ordered it. The lapse makes him uneasy. The glass was for the thief (scene 3).
        </p>

        <BookHeading>If the Characters Refuse All Three Jobs</BookHeading>
        <p>
          The contact combs through old mining maps and eventually finds the milestone on one of them. This costs the party 2 points of Head Start. Go directly to scene 5.
        </p>
      </BookSection>

      <BookSection title="2. Sheafdale">
        <p>
          This hamlet of eleven families lives off its fields at the foot of the mountains. For the past week, its people have been locking themselves in at nightfall and leaving the harvest to rot where it stands. They believe they are under attack by draugr, the undead of the ancient tombs. Many of them are Redguards, whose people consider it sacrilege to strike the dead, so no one has fought back. On the fourth night, the Orsels, a farming couple, were strangled in their bed.
        </p>
        <p>
          The supposed dead are five raiders with ash smeared on their faces. Last year, a buyer working for the Thalmor came to the hamlet looking for Dwemer objects, and a child showed him a cogwheel. The buyer never learned which house it came from, so the raiders are searching them one after another. The lockbox they want belongs to Odran Sel, the Orsels’ neighbor. His house is the only one they have not yet visited, and they will come tonight.
        </p>

        <BookHeading>Arrival</BookHeading>
        <p>
          The characters reach the hamlet in the middle of the afternoon. The square is deserted, the shutters are closed, and an overturned bucket lies near the well. Behind a window, a child asks whether it is the soldiers, and someone hushes them.
        </p>
        <Plan id="act-ii/quiet-work-and-sharp-teeth" cle="hameau" />
        <p>
          <Pnj slug="elder-mira-tilsen">Mira Tilsen</Pnj>, the elder, receives them in her kitchen, where the villagers who no longer dare to stay at home are sleeping. She offers them food and a reward of thirty septims, collected coin by coin from every family. She is the one who found the bodies of the Orsels, whose wedding she once performed.
        </p>
        <p>
          More than anything, she wants to bury them. The priest of Arkay, the god of the dead, whom the Redguards call Tu’whacca, refuses to come up to the hamlet as long as the attacks continue. People believe that only a body buried with his blessing is certain never to rise again. The Orsels have been waiting for theirs for three days, and their neighbors avoid walking past their door.
        </p>

        <BookHeading>The Investigation</BookHeading>
        <p>
          The party has a few hours before nightfall. Give the following clues, with no roll, to characters who visit these places.
        </p>
        <ul className="mb-4 list-disc space-y-2 pl-6">
          <li><strong>The barn.</strong> The padlock was carefully picked. The grain is untouched, but a rope, some oil, and two pulleys are missing.</li>
          <li><strong>The Orsels’ house.</strong> The floor has been torn up. The neighbors heard the boards cracking on the night after the murder.</li>
          <li><strong>The Orsels’ bed.</strong> Someone’s hand left a print in ash on the bedpost.</li>
        </ul>
        <p>
          These clues show that the attackers are living people in disguise, that they are looking for a hidden object, and that they are preparing to climb down into a deep hole. That hole is the great shaft of the Hollow Brass. Let the players reach these conclusions on their own.
        </p>
        <p>
          A character who succeeds on a DC 11 Survival or Perception roll finds the tracks of five pairs of boots in the fields, coming from the nearby grove. They go from house to house, and only Odran’s has been spared. On a failure, the party cannot predict the next target, and the raiders surprise them during the night before they can prepare an ambush.
        </p>
        <p>
          The characters can also prepare the ground. Near Wayrest, the wheat is tall enough to hide a person. Near Sentinel, the barley is too short, but a sluice gate can be opened to flood the field with water from the canal. The raiders get bogged down in it, and the party acts before them for the entire fight.
        </p>

        <BookHeading>Odran Sel</BookHeading>
        <p>
          <Pnj slug="farmer-hadrin-sel">Odran Sel</Pnj>, a tall, thin Redguard farmer, lives with his wife and children. He found the Dwemer cogwheels in a ravine, and his children used them as spinning tops. After the first raid, he hid the lockbox under the manger in his stable, on the far side of a small yard. A ladder leads up to the flat roof of his house.
        </p>
        <Plan id="act-ii/quiet-work-and-sharp-teeth" cle="odran" />
        <p>
          On the night of the murder, Odran heard everything through the wall and did nothing. He has since understood that the Orsels died in his place. Consumed by shame, he avoids Mira, and as soon as anyone questions him, he talks about the rain or the harvest.
        </p>
        <p>
          A successful DC 12 Speech roll brings him to confess. “I told myself it was their dog, all that noise. They don’t have a dog, the Orsels.” He then shows the characters the lockbox and tells them about a ravine behind the grove. If they hide there, they have a +2 bonus to Stealth for the night.
        </p>
        <p>
          On a failure, Odran locks himself in his house. In the middle of the night, he panics and crosses the yard to move the lockbox, in full view of the party and the raiders.
        </p>
        <p>
          Odran would gladly have let the raiders have the lockbox, but the whole hamlet would then have known what they were after. He asks the characters to say nothing to Mira. In return, he lets them use the lockbox as bait tonight and promises to give it to them the next day, once the raiders are gone.
        </p>

        <BookHeading>Treasure</BookHeading>
        <p>
          In the morning, Odran gives the lockbox to the party, even if he confessed nothing the day before, provided the raiders have not taken it. Among the cogwheels is a brass rod, a Dwemer tool that gives a +2 bonus to a single roll involving a mechanism in scenario 6.
        </p>

        <BookHeading>The Raiders</BookHeading>
        <p>
          In the middle of the night, five gray figures emerge from the grove and cross the field toward Odran’s house. Their leader, <Pnj slug="bandit-captain-ronvek">Ronvek</Pnj>, was thrown out of the Legion, the Empire’s army, for selling his fort’s grain. The draugr were his idea: the villagers would stay indoors, and no one would be hurt. One of his men, Skerr, strangled the Orsels all the same, and Ronvek is now as afraid of him as the villagers are. Characters hiding near the field hear him whisper to Skerr not to touch anyone this time.
        </p>
        <p>
          Setting an ambush requires a DC 12 group Stealth roll, with a +2 bonus if the characters have laid a trap or put out the lockbox as bait. On a success, each character’s first attack deals an extra 1d6 damage. On a failure, one of the raiders spots them and the fight begins without this advantage. Ronvek orders a retreat when two raiders are down, and he surrenders if his escape is cut off.
        </p>
        <p>
          A character can also call out to Ronvek and attempt a DC 13 Speech roll, with a +2 bonus if they accuse Skerr by name. On a success, Ronvek stops his men and agrees to negotiate. On a failure, Skerr throws himself at the nearest character, and the fight begins.
        </p>
        <p>
          Finally, the party can let the raiders take the lockbox and follow them. Odran and his family could then meet the same fate as the Orsels, and they must first be brought to safety at Mira’s house. Make this clear to the players. A single character then makes a DC 12 Stealth roll for the whole party. On a success, go to “Milestone Seven.” On a failure, the raiders turn around halfway there, and the characters must fight or negotiate.
        </p>

        <BookHeading>Negotiating with Ronvek</BookHeading>
        <p>
          Ronvek, an exhausted man of about fifty, blames Skerr for the deaths of the Orsels. Skerr replies without remorse that the woman was going to scream and that his leader, who had stayed outside, knew perfectly well what was happening. If the characters ask Ronvek why he has kept this man with him, he admits in front of the whole gang that he did not dare send him away. The two of them sleep side by side every night, and he is afraid of him.
        </p>
        <p>
          He offers to hand over Skerr in exchange for his own freedom. If the characters accept, he also gives them his employer’s note, then leaves with his three other men. Without the lockbox, he does not dare show himself at the milestone, and he leaves the region. If the characters want to arrest the whole gang, Ronvek chooses to fight, because he knows the guard would hang him alongside Skerr.
        </p>
        <p>
          The villagers tie Skerr to the well. Half of them want to hang him, and the other half want to turn him over to the guard. Mira is afraid of dividing the hamlet if she makes the choice herself, and she asks the characters to decide in front of everyone. The villagers respect their decision, whatever it is.
        </p>

        <BookHeading>If the Characters Are Defeated</BookHeading>
        <p>
          Ronvek stops his men from finishing off the wounded and leaves with the lockbox. Mira tends to the characters in her kitchen. In the morning, fresh footprints lead them to the milestone.
        </p>

        <BookHeading>Milestone Seven</BookHeading>
        <p>
          If they are followed, the raiders walk for an hour in the dark and stop at a stone standing beside a path. A man dressed in gray is waiting for them there. He is a messenger for Vaelor, the young Thalmor spy tasked with finding the characters. He counts the cogwheels, pays Ronvek, and tells him that the only thing still missing is the vessel’s tablet, at the bottom of the great shaft.
        </p>
        <p>
          The messenger then sets off alone for the city with the lockbox. The party has found the milestone without a fight and can still recover the lockbox and its brass rod by stopping him.
        </p>
        <p>
          The man in gray is a Thalmor soldier in plain clothes. If the raiders are still there, they fight at his side. If the characters win, they take back the lockbox, but Vaelor notices that his messenger is missing, and Suspicion rises by 1.
        </p>
        <p>
          If the characters did not follow the raiders, they discover the milestone at dawn by backtracking along their trail. A seven is carved under the moss. The Thalmor’s wagon came by the day before and left nothing but packing wool and wheel tracks. The man in gray waited for the lockbox until the end of the night before setting off again. If Ronvek talked early enough, the party can still surprise him there.
        </p>

        <RuleBox title="Ronvek’s Note" label="Handout">
          <p>
            Ronvek carries this note on him, whether he is alive or dead. The seal shows three eagle feathers, like the one on the dossier, the documents stolen from the Thalmor that have made the characters wanted. A sketch shows the milestone and the mine road, which connects it to a “great shaft.” On the back, Ronvek has written: “Tablet. Aethernautic vessel.”
          </p>
        </RuleBox>

        <BookHeading>Development</BookHeading>
        <p>
          Once the raiders are gone, the priest of Arkay finally comes up to the hamlet to bury the Orsels. Odran has insisted on digging the grave. Mira thanks the characters, then asks them why the raiders went after a couple who owned nothing. A few steps away, Odran stops digging and waits for their answer.
        </p>
        <p>
          If the characters keep the secret, Mira does not press them, and Odran goes back to digging without daring to look up. If they reveal the truth, his neighbors turn away from him. He must leave the hamlet with his family before evening and asks the party to escort him to the city, where the contact finds him a job in a stable.
        </p>

        <RuleBox title="One Bowl Too Many" label="Strange event">
          <p>
            After the burial, Mira serves a meal to the characters and the villagers. Once everyone is seated, she is left holding a small bowl, worn from long use and decorated with a blue fish. She says that she took out her son’s, then stops in surprise, because she has never had a son. She puts the bowl away at the back of the cupboard. If anyone mentions it later, she remembers nothing.
          </p>
          <p>
            In another history of the world, Mira had a son, and that history has just surfaced in ours. There is nothing more to discover here. The origin of these visions is explained in scenario 10.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="3. The Dark Lantern">
        <p>
          <Pnj slug="innkeeper-bren-kastor">Bren Kastor</Pnj>, a former soldier, put all of his army pay into this inn, and the thefts are ruining it. He offers fifty septims, a room, and meals to whoever unmasks the thief. He sets two conditions: the guard must be kept out of it, and he must be the first to hear the culprit’s name, because he fears it is one of his regulars.
        </p>
        <p>
          The culprit is <Pnj slug="thief-kesta-rook">Kesta Rook</Pnj>, a young woman of twenty-two who sleeps in a secret cubbyhole under the stairs. She wears a magical brooch that wipes her face from people’s memories as soon as they look away. Every evening, Bren sets aside a bowl of soup for a shy girl whose features he can never quite recall.
        </p>
        <p>
          Kesta is searching the guests’ bags for the three sheets of the dossier, and she steals purses so that she will be taken for an ordinary thief. She plans to go through the characters’ belongings next.
        </p>

        <BookHeading>The Investigation</BookHeading>
        <p>
          In the evening, only about ten guests remain, and they eat without taking their eyes off their bags. Bren carries a glass of wine to a small table in the back, near the back door, beneath the stairs to the bedrooms. No one appears to be sitting there.
        </p>
        <Plan id="act-ii/quiet-work-and-sharp-teeth" cle="auberge" />
        <p>
          <Pnj slug="tavern-runner-pip">Pip</Pnj>, the thirteen-year-old errand boy, introduces the characters to the victims. All of them had just arrived in the city, and their mail was unsealed. Three of them caught a glimpse of the thief. The first describes a big bearded man, the second an old lady, and the third realizes while speaking that they have no memory of the thief at all.
        </p>
        <p>
          If the party read the list of payments in scenario 4, they find that it matches the dates of three thefts, and they have a +2 bonus to all rolls in the investigation.
        </p>
        <p>
          A character who watches the room and succeeds on a DC 13 Perception roll notices that all of the guests walk around the small table without looking at it. A young woman in a hood is sitting there, eating her soup. On a failure, the character spots her only when she already has her hand in a bag, and the party has lost an item or a sheet of the dossier to her.
        </p>
        <p>
          Examining the back door requires a DC 12 Perception or Lockpicking roll. On a success, the character finds a latch in the frame that makes a wooden panel swing open beneath the stairs. The cubbyhole behind it contains a blanket that is too short and a soup bowl. Kesta comes back to sleep there, and the characters only have to wait for her, with no further roll. On a failure, the character follows wet footprints that stop in front of a partition, without understanding where they lead.
        </p>
        <p>
          The characters can also set a trap for her by leaving a letter sticking out of a bag and saying the name of Ammar, the man who stole the dossier, loudly enough to be heard. Suspicion rises by 1, because a talkative guest repeats the name around the city. Kesta comes closer, which gives a +2 bonus to the Perception roll to notice her in the common room.
        </p>
        <p>
          If no one finds her, a floorboard creaks in the party’s room in the middle of the night. One character wakes up and sees Kesta at the foot of their bed, holding a boot.
        </p>

        <BookHeading>Kesta</BookHeading>
        <p>
          If the characters speak to Kesta gently and leave the way to the door clear, she stays and answers their questions. The first thing she wants to know is whether Bren has guessed. “He gives me bread with the soup now. I never asked for any. Do you think he knows it’s me?”
        </p>
        <p>
          If a character tries to grab her, Kesta flees over the rooftops. Catching her requires a DC 14 Athletics roll. On a success, she stops struggling and answers the characters’ questions as well. On a failure, go to “If Kesta Escapes.”
        </p>
        <p>
          Her father died in debt, and Syllandil bought up what he owed. The inquisitor treats Kesta kindly and crosses out a line in his notebook for every piece of information she brings him. Even so, she has seen him adding new ones at the bottom of the page. Ask the players whether their characters recognize the white-haired elf from scenario 4.
        </p>
        <p>
          Syllandil is looking for the people who read the dossier. Kesta was hiding under the stairs when the contact showed the letters, and she realized that the characters were the ones he wants. She has not told Syllandil, because she is convinced that he will get rid of her on the day he finds them.
        </p>
        <p>
          She gives the party back its belongings, along with a page she stole from Syllandil to protect herself.
        </p>
        <RuleBox title="Syllandil’s Page" label="Handout">
          <p>
            This is a list of the objects the Thalmor are looking for. One line is circled: “The tablet of the aethernautic vessel. Located in the great shaft. Follow the old mine road north from Milestone Seven.” The name of the road allows the contact to locate the milestone.
          </p>
        </RuleBox>

        <BookHeading>If Kesta Escapes</BookHeading>
        <p>
          In the morning, Bren finds the cubbyhole open. Under the blanket, Kesta has left Syllandil’s page and whatever she stole from the party. She is running from the inquisitor as much as from the characters, and she speaks to no one. The thefts stop, but Bren still does not know who was behind them, and he pays only twenty-five septims.
        </p>

        <BookHeading>Kesta’s Fate</BookHeading>
        <p>
          Kesta would like to disappear, but she has no money and nowhere to go. The characters can hide her with <Pnj slug="healer-maren-dusk">Maren Dusk</Pnj>, the neighborhood healer, who takes her in at her infirmary free of charge. Protected by her brooch, she is safe there and promises the party a favor. Syllandil has people searching for his spy, and Suspicion rises by 1. If Sera Linne, the apprentice rescued in scenario 4, is already using Maren’s only bed, Nahla lodges Kesta in her back room for twenty septims.
        </p>
        <p>
          They can also persuade her to lie to Syllandil, with a DC 13 Speech roll. The idea terrifies her, and she warns the characters that the inquisitor will lock her up if he finds out. Make sure the players understand this danger before they roll. On a success, she keeps her cubbyhole, stops stealing, and describes imaginary travelers to Syllandil. Suspicion drops by 2, or by only 1 if the roll fell short by 1 to 4 points. On a failure, she takes fright and runs away. As an exception, Suspicion does not change.
        </p>
        <p>
          If the characters turn her over to the guard, she reveals everything she knows about them, and Suspicion rises by 2. Bren, furious at having soldiers in his inn, pays them twenty-five septims and throws them out.
        </p>

        <BookHeading>Reward</BookHeading>
        <p>
          If Kesta is hidden or is lying to Syllandil, Bren pays the fifty septims he promised and asks for the thief’s name. When he hears it, he is sorry that she never told him about her debt. He then fills a bowl, adds some bread, and asks where he should take it.
        </p>
      </BookSection>

      <BookSection title="4. The Pass">
        <p>
          <Pnj slug="caravan-master-razzir">Ra’zzir</Pnj> is waiting for the characters in the inn’s courtyard, wearing an embroidered jacket and covered in dust. He has left his wagons and drivers at the foot of the pass. The characters met him in Leanwell, where he was looking for his mule. In Sentinel, he traveled with them from the village. In Wayrest, he has come for a new client.
        </p>
        <p>
          He offers thirty septims up front and another thirty once they are through the pass. He also reminds them politely that he has seen their faces on a wanted poster and has mentioned it to no one. He hopes for the same discretion in return and would rather not say why he is in such a hurry.
        </p>
        <p>
          A client has paid him generously to transport a crate he is not supposed to open. A man in gray will take delivery of it on the road, just beyond the pass. It is hidden in the third wagon, under sacks of pepper, and it belongs to the Thalmor.
        </p>
        <p>
          If Ra’zzir is dead or on bad terms with the party, his niece Zahrasha wrote the letter and is driving the wagons. She offers the same deal and takes his place throughout this scene.
        </p>

        <BookHeading>The Crate</BookHeading>
        <p>
          The climb takes a morning at the mules’ pace, and a wheel on the second wagon squeaks at every turn. Shortly before the last stop, a jolt shifts the sacks in the third wagon, and a smell of oil mingles with that of the pepper. Ask the players whether anyone goes to look.
        </p>
        <p>
          The crate bears the Thalmor’s seal, three eagle feathers, and holds Dwemer parts packed in wool. A label is nailed under the lid for whoever takes over the shipment: “Deliver to Milestone Seven, beyond the pass, on the old mine road. Include the tablet of the aethernautic vessel as soon as it has been brought up from the great shaft. Final destination: Alinor.” The characters now know that the milestone is just beyond the pass.
        </p>
        <p>
          Ra’zzir admits that he smelled the oil and looked no further, since he was being paid not to ask questions. If the characters reproach him for not warning them, he answers frankly that they would have asked for more money.
        </p>
        <p>
          A character can examine the parts with a DC 13 Lore (Dwemer) roll. On a success, they recognize knees and elbows that, put together, would form a metal man as tall as a tower. On a failure, one of the parts starts to hum and panics the mules. The noise carries all the way to the pass, and the shepherds’ leader will go straight to the third wagon.
        </p>

        <BookHeading>The Roadblock</BookHeading>
        <ALire>
          <p>
            After one last bend, the road runs between two steep slopes and ends at a rockslide taller than a man. The stone is scarred with fresh pickaxe marks. The drivers set their brakes.
          </p>
          <p>
            On the right-hand slope, five people wrapped in blankets are gathered around a dead fire. A woman with lips chapped by the cold stands up, a bow in her hand. “Stop right there! You, the merchant, get down from your wagon. And the rest of you, take off those hoods so I can see your faces.”
          </p>
        </ALire>
        <Plan id="act-ii/quiet-work-and-sharp-teeth" cle="col" />
        <p>
          This woman leads the shepherds of the neighboring village. She is called Ysolde near Wayrest, where the pass is covered in heather and fog, and Hajar near Sentinel, where a dry wind carries voices a long way. Well-dressed strangers hired three men from her village and sent them into the Hollow Brass, and the men disappeared. She started the rockslide and is waiting for those strangers to come back this way.
        </p>
        <p>
          She asks Ra’zzir whether he is working with them and demands that he open the wagons. The merchant swears that he is carrying nothing but pepper and looks to the characters for help. However, the strangers’ papers bore the same seal as the crate. If the leader discovers it for herself, she will take the party for their accomplices.
        </p>
        <p>
          <strong>Handing over the crate.</strong> The leader clears the road and guides the characters to the milestone herself. The Thalmor try to find out who took their property, and Suspicion rises by 1. Ra’zzir has just lost a rich client and keeps the last thirty septims.
        </p>
        <p>
          <strong>Promising to look for the missing men.</strong> A successful DC 13 Speech roll convinces the leader to let the wagons through. She keeps the crate as a pledge until the party returns, and Ra’zzir, who hopes to get it back, pays in full. If the roll fell short by 1 to 4 points, she also agrees, but the characters must clear the rocks by themselves, and it takes them all night. On a failure, she confiscates the third wagon and its cargo before letting the other two through, and Ra’zzir pays only fifteen septims on arrival.
        </p>
        <p>
          <strong>Going around the roadblock.</strong> The leader has no objection to the wagons turning back, since all she wants is for no one to get through. The party can return at night by the goat trail, described below.
        </p>
        <p>
          <strong>Forcing a way through.</strong> The five shepherds shoot their bows from behind large boulders, ten meters above the road. It takes one round of climbing to reach them for melee combat. They stop fighting at the first death on either side.
        </p>
        <p>
          If the characters mention the Hollow Brass, the leader lowers her bow. She went as far as the edge of the shaft and called out to her men, but did not dare climb down. She asks the party to come back and tell her what became of them, even if they are dead. “Their mothers come to see me every morning, and I have nothing to tell them.” If the characters make this promise, write it down.
        </p>

        <BookHeading>The Goat Trail</BookHeading>
        <p>
          This trail leaves the road on the left, below the rockslide, and runs along a ravine. The wagons must be pushed along it by hand, without light, within earshot of the shepherds. The crossing requires a DC 12 group Survival roll. If the roll is missed, the squeaky wheel gives way and the second wagon falls into the ravine. The party gets through all the same, but Ra’zzir cuts his final payment to fifteen septims.
        </p>
        <p>
          A man in gray is waiting at the roadside, near a mossy stone that is none other than the milestone, and takes delivery of the crate. He believes he is dealing with ordinary bodyguards, and Suspicion drops by 1. The parts are sent on to Alinor. If the characters would rather take the crate back from him, they face one Thalmor soldier in plain clothes. In that case, Suspicion rises by 1 instead of dropping, and Ra’zzir pays them nothing more.
        </p>

        <BookHeading>If a Shepherd Dies</BookHeading>
        <p>
          The other shepherds carry off the body and abandon the road, which the party can then clear. The crate is delivered to the man in gray, just as it is after the goat trail. In scenarios 6 and 7, the people of the pass refuse to help the party.
        </p>

        <BookHeading>If the Characters Are Defeated</BookHeading>
        <p>
          The leader opens the crate and confiscates it, has the wounded treated, and shows them the way back. If the characters have not read the label, Ra’zzir had time to tear it off and gives it to them. He keeps his last thirty septims.
        </p>

        <BookHeading>If No One Opened the Crate</BookHeading>
        <p>
          When the shepherds’ leader or the man in gray lifts the lid to check the contents, Ra’zzir tears off the label and slips it into his sleeve. As he takes his leave, he hands it to the characters, because he does not want it found on him. It tells them where the milestone is.
        </p>
      </BookSection>

      <BookSection title="5. The Last Evening in the City">
        <p>
          This scene begins when the characters know where the milestone is and decide to leave. The contact has arranged to meet them that evening at the Dark Lantern, or at Nahla’s if Bren has thrown them out.
        </p>

        <BookHeading>If the Party Leaves Without Returning to the City</BookHeading>
        <p>
          The hamlet and the pass are both close to the milestone, and the characters may want to go there immediately. Let the players know that the contact is gathering equipment for them. If they stand by their choice, they regain 1 point of Head Start, and you go directly to the conclusion. They give up the contact’s gift and do not receive a visit from Riven.
        </p>
        <p>
          In that case, Mira or the shepherds’ leader introduces them to their guide, Yara, and sends word to the contact. Yara knows that the main gate of the ruin is sealed and that the way in is through the shaft. At the start of scenario 6, she will tell them that the Thalmor want the plans for a ship, but they will not discover the meaning of “aethernautic vessel” until they reach the depths of the Hollow Brass. If Salim was keeping the dossier, he will bring it to them at the end of scenario 7.
        </p>

        <BookHeading>The Jobs They Turned Down</BookHeading>
        <p>
          Before the contact arrives, one person comes to see the party for each job it did not take on. They ask for nothing, and it is too late to help them. The characters can talk to them, buy them a meal, or give them money.
        </p>
        <ul className="mb-4 list-disc space-y-2 pl-6">
          <li><strong>The hamlet.</strong> Mira has come on foot to sell the Orsels’ dishes and pay for their burial. The raiders found the lockbox and broke Odran’s arm when he tried to stop them. They will not be back. Odran confessed everything to Mira the night before, and she does not know whether she will ever speak to him again.</li>
          <li>
            <strong>The inn.</strong> Bren sets soup and bread on the small table in the back, then takes them away cold. Syllandil has sent Kesta to another establishment, and the thefts have stopped. Bren asks the characters whether the shy girl ever spoke to them.
          </li>
          <li><strong>The pass.</strong> Ra’zzir took the trail by night and lost a wagon in the ravine, but he delivered his crate. He buys drinks for the whole room. He says that the shepherds up there had run out of wood for their fire and that he left them a little of his.</li>
        </ul>

        <BookHeading>The Aethernautic Vessel</BookHeading>
        <ALire>
          <p>
            The last guests have gone up to bed. An iron lantern lights a large map covered in pencil lines, with a tea stain in the middle of the sea. Your contact sets a pebble at the foot of the mountains, on a road that has almost faded away.
          </p>
          <p>
            “The milestone is here, less than a day’s walk away.” Your contact pulls the lantern closer. “Show me what you’ve brought back.”
          </p>
        </ALire>
        <p>
          Let the players present Syllandil’s page, Ronvek’s note, or the label from the crate. If they have none of these documents, the contact has come across the words “aethernautic vessel” in the margin of an old map. The contact explains to the characters that this is a flying ship designed to cross the Void, the black expanse that separates the world from the others, and then answers their questions.
        </p>
        <ul className="mb-4 list-disc space-y-2 pl-6">
          <li><strong>Whether such ships exist.</strong> The Empire once had some, then gave them up because they consumed too much magic.</li>
          <li><strong>What the Thalmor intend.</strong> The contact does not know. All the contact can say is that the Thalmor have already killed for this tablet, and that the party should find it first.</li>
          <li><strong>The route.</strong> The ruin is two days’ walk due north, by way of the milestone and then the mine road. Since the main gate is sealed, the only way in is down the shaft. The contact has hired a guide of few words, Yara.</li>
          <li><strong>The parts in Ra’zzir’s crate.</strong> Knees and elbows have no place on a ship. The contact believes they are meant for the Thalmor’s great construction site near Alinor. This is correct, since the Thalmor are rebuilding a metal giant there, but do not confirm anything to the players.</li>
        </ul>

        <BookHeading>Treasure</BookHeading>
        <p>
          In Wayrest, Celinne gives the party a Dwemer manual she has translated, which gives a +2 bonus to a single Lore roll in the ruin. She asks the characters to copy down every inscription they see.
        </p>
        <p>
          In Sentinel, Salim provides two mules loaded with rope and provisions, which spare the party any rolls during the journey. If he was keeping the dossier, he has hidden it under a sack of dates and returns it to them.
        </p>
        <p>
          If Nahla is filling in for the contact, she lends them her annotated mine survey, which also gives a +2 bonus to a single Lore roll in the ruin. If Salim had hidden the dossier in a shipment of salt, she took it back before the Thalmor searched the cargo, and she returns it to the party.
        </p>

        <BookHeading>Riven Sloane’s Debt</BookHeading>
        <p>
          Play this passage only if the characters still owe a favor to the forger <Pnj slug="riven-sloane">Riven Sloane</Pnj>, who made a fake wanted poster for them in scenario 3. He sits down at their table and asks for a name. Last winter, he delivered crates marked with three feathers. His partner, Tobin, opened one and was killed for it. Riven promised Tobin’s wife that he would find out who was running those deliveries. He does not yet know what he will do with the answer.
        </p>
        <p>
          The answer is Syllandil. If the characters give it to him, their debt is paid. Riven is careless in pursuing the matter, however, and Suspicion rises by 1 because the Thalmor wonder who informed him.
        </p>
        <p>
          If they refuse, Riven gets a name from one of Vaelor’s men by telling him what time the party is leaving. The mercenaries move up their own departure, and the party loses 1 point of Head Start. The debt is settled all the same. Riven recognizes a false name immediately, and a lie has the same effects as a refusal.
        </p>
        <p>
          S’rifa, the smuggler who escaped with the characters in scenario 1, does not call in the favor they owe her until scenario 8.
        </p>

        <BookHeading>Kesta’s Favor</BookHeading>
        <p>
          If the party hid Kesta, they suddenly notice her standing beside the table. From Syllandil’s desk she has stolen the descriptions of the characters he wrote for his soldiers, and Suspicion drops by 1. If the players ask what the inquisitor wrote, make up a line for each character.
        </p>

        <BookHeading>The Night Before Departure</BookHeading>
        <p>
          The characters go up to bed. What happens next depends on their Suspicion.
        </p>
        <p>
          <strong>2 or lower.</strong> Pip comes to say goodbye. A man paid him to find out which gate they would leave by, and he answered the north gate. He therefore advises them to go out by the south. No one sees them leave the city.
        </p>
        <p>
          <strong>3 to 5.</strong> A man they already passed that morning watches their window, then walks off to describe the characters to Vaelor. In scenario 7, the mercenary captain will recognize them on sight.
        </p>
        <p>
          <strong>6.</strong> Three Thalmor soldiers in plain clothes break down the door of the room in the middle of the night. They have come for the sheets of the dossier or, if the Thalmor already have those, for the copy of the map, and they withdraw as soon as they have them. If the party is staying with Nahla, the attack takes place in the back room. At the same hour, another patrol seizes the copy of the dossier from Celinne’s home, if she had one.
        </p>
        <Plan id="act-ii/quiet-work-and-sharp-teeth" cle="chambre" />
        <p>
          If the characters drive off the soldiers, they keep their papers and would do well to leave before dawn. If they are defeated, the papers are lost. The day of departure was noted in a margin, and Vaelor hurries his men, which costs 1 point of Head Start. If the party had no papers, the soldiers take one of the characters away. Syllandil interrogates them and releases them the next day, with a spy following.
        </p>
        <p>
          If Suspicion reaches 6 before this last evening, the attack takes place that same night. A defeat then costs no Head Start, because the departure date has not yet been written down. If the map is stolen, the contact redraws it from memory.
        </p>
      </BookSection>

      <Adversaires
        liste={[
          { nom: 'Ronvek', sante: 12, garde: 12, attaque: 13, degats: '1d8', note: 'Leader of the raiders (scene 2). Surrenders if his escape is cut off.' },
          { nom: 'Raider', nombre: '4, including Skerr', sante: 8, garde: 11, attaque: 11, degats: '1d6', note: 'Scene 2. Flees at half Health, except Skerr, who fights to the death.' },
          { nom: 'Shepherd of the pass', nombre: '4', sante: 8, garde: 11, attaque: 11, degats: '1d6', note: 'Scene 4. Shoots a bow from cover behind a rock above the road.' },
          { nom: 'Shepherds’ leader', sante: 12, garde: 12, attaque: 13, degats: '1d8', note: 'Scene 4. Shoots a bow from the same position.' },
          { nom: 'Thalmor soldier in plain clothes', nombre: '3', sante: 12, garde: 12, attaque: 13, degats: '1d8', note: 'They attack together if Suspicion reaches 6 and withdraw as soon as they have the papers. The man in gray at the milestone uses the same profile, but he is alone.' }
        ]}
      />

      <BookSection title="Conclusion">
        <p>When the characters set out, read or paraphrase the following text. If they are leaving from the hamlet or the pass, adapt the setting.</p>
        <ALire>
          <p>
            It is still dark. Outside the ramparts, a small, wiry woman is waiting for you with a blue rope slung across her shoulder. To your left, Masser, the great red moon, is sinking toward the horizon. Ahead of you rises the mountain, completely black.
          </p>
          <p>
            The woman counts you off with one finger, then takes a long look at your feet. “Those are the only shoes you’ve got?”
          </p>
        </ALire>
        <p>
          This woman is <Pnj slug="guide-yara-stonepath">Yara Stonepath</Pnj>, the party’s guide. Let the players answer her. She then sets off without checking that anyone is following, and the scenario ends. Scenario 6 begins that evening, around a campfire.
        </p>

        <BookHeading>Advancement</BookHeading>
        <p>
          Each character gains +1 in one skill they used during this scenario.
        </p>

        <BookHeading>Consequences</BookHeading>
        <p>
          Write down the final Head Start, which cannot go below 0, and the events that occurred during play. The following table shows how they affect the rest of the campaign.
        </p>
        <Bilan
          lignes={[
            { fait: 'Head Start is 2 or higher.', change: 'Three mercenaries are waiting for the party outside the ruin.', quand: 'Scenarios 6 and 7' },
            { fait: 'Head Start is 1.', change: 'There are four mercenaries.', quand: 'Scenarios 6 and 7' },
            { fait: 'Head Start is 0.', change: 'There are five mercenaries, and their scouts are watching the descent into the shaft.', quand: 'Scenarios 6 and 7' },
            { fait: 'Suspicion is 3 or higher at departure.', change: 'The mercenary captain recognizes the characters.', quand: 'Scenario 7' },
            { fait: 'The party has Odran’s lockbox.', change: 'The brass rod gives a +2 bonus to a single roll involving a mechanism.', quand: 'Scenario 6' },
            { fait: 'The party told Mira why the Orsels died.', change: 'Odran lives in the city with his family and works in a stable.' },
            { fait: 'The party rid the hamlet of the raiders.', change: 'The harvest is saved. Legate Serena, a general of the Empire, hears of it and is more attentive to the party.', quand: 'Scenario 8' },
            { fait: 'Kesta is hidden, or she is lying to Syllandil.', change: 'The spy Silene Noct, whom the party has not yet met, is quicker to trust them.', quand: 'Scenario 8' },
            { fait: 'No shepherd died at the pass.', change: 'A shepherd comes for news outside the ruin, whether or not the party made a promise. If they tell the truth, the shepherds help the party against the mercenaries.', quand: 'Scenarios 6 and 7' },
            { fait: 'A shepherd died because of the party.', change: 'No shepherd comes for news. If the party escapes down the scree slope near the ruin, they are pelted with stones.', quand: 'Scenarios 6 and 7' },
            { fait: 'The party let Ra’zzir’s crate or Odran’s lockbox go.', change: 'Vedran Relas, the envoy from Morrowind, saw the delivery pass through and asks the party to account for it. This does not apply to a job they turned down.', quand: 'Scenario 8' },
            { fait: 'The party received the gift from the contact or from Nahla.', change: 'The manual or the survey gives a +2 bonus to a single Lore roll. Salim’s mules spare the party any rolls during the journey.', quand: 'Scenario 6' },
            { fait: 'The Thalmor soldiers took the papers.', change: 'The party remembers the way but no longer has any evidence against the Thalmor.', quand: 'Scenario 8' }
          ]}
        />
      </BookSection>
    </ScenarioPage>
  )
}
