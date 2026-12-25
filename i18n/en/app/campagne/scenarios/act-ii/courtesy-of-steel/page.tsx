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

export const metadata: Metadata = { title: 'Ambush Below the Cliff' }

export default function Page() {
  return (
    <ScenarioPage id="act-ii/courtesy-of-steel">
      <BookSection title="Introduction">
        <p>
          This scenario begins where the previous one ends. The characters have explored the Hollow Brass, an underground ruin left by the Dwemer, a people of engineers who disappeared thousands of years ago. There they discovered the plans of a flying ship designed to reach the moon, and they must now bring them to their contact in the city.
        </p>
        <p>
          A troop of mercenaries in the pay of the Thalmor, the faction that rules the High Elves, holds the only path to the valley. Its captain must hand over the party’s discoveries to a courier before dawn, but he would rather make a deal than fight. The characters can negotiate with him, deceive him, turn his companions against him, fight him, or run. If he takes something from them, they have one night to get it back from a mountain inn. The scenario ends the following evening with the characters’ contact and concludes Act II.
        </p>

        <BookHeading>Background</BookHeading>
        <p>
          <Pnj slug="mercenary-captain-cassian-vel">Cassian Vel</Pnj> is a veteran of the Legion, the Imperial army, which he left when it stopped paying its soldiers. The characters may have seen him in scenario 4, during the secret meeting of the Thalmor, where he was promised command of a large expedition to the ruin. Then the spy Vaelor discovered that the party had left first. Cassian set out the same day, with only a few companions.
        </p>
        <p>
          He has been told to bring back two objects. The first is <strong>the tablet</strong>, a metal plate engraved with the plans of the ship and the route to Masser, the great red moon. The second is <strong>the shard</strong>, a blue crystal the size of a thumb. It is made of aetherium, an extremely rare stone that the Dwemer cities went to war over, and it serves as the key to a machine lying dormant on Masser. The Thalmor courier is waiting for these objects at the way station at the pass, an inn two hours’ walk away, where he is to pay Cassian.
        </p>
        <p>
          The party also has the engineers’ journal, a book with metal pages. The Thalmor do not know it exists, and nobody tries to take it from the characters. They keep it however the scenario turns out.
        </p>
        <p>
          Cassian’s written orders also call for the death of the witnesses. He has decided to disobey, but he has not had the courage to tell his companions, who know nothing about this instruction. He keeps the letter in his jacket pocket, because the courier will ask to see it. It bears the initials of Archmage Vaelion Sul, the main villain of the campaign. Vaelion already has a ship, and all it lacks is the route and the key. Do not reveal the existence of this ship to the players.
        </p>
      </BookSection>

      <BookSection title="Running the Adventure">
        <p>
          Have your notes from scenarios 5 and 6 at hand, because they determine who is waiting for the characters outside. You need Head Start, which measures the time gained on the Thalmor, and Suspicion, which shows how hard the Thalmor are looking for the party.
        </p>
        <p>
          Characters who have not rested since their last combat can take shelter for ten minutes before the scenario begins. Each of them regains 1d6 Health and 2 Magicka.
        </p>

        <BookHeading>The Mercenaries</BookHeading>
        <p>
          Cassian is accompanied by <Pnj slug="mercenary-archer-tomas-rell">Tomas Rell</Pnj>, a Nord hunter who has served him for six years and complains about everything, and <Pnj slug="mercenary-mage-linneve">Linneve</Pnj>, a young Breton mage who gave up her studies for lack of money and hates hurting people. The number of hired hands who complete the troop depends on how much Head Start the party has when it leaves the ruin.
        </p>
        <ul className="mb-4 list-disc space-y-2 pl-6">
          <li><strong>Head Start 2 or more.</strong> No hired hands.</li>
          <li><strong>Head Start 1.</strong> One hired hand.</li>
          <li><strong>Head Start 0.</strong> Two hired hands.</li>
        </ul>
        <p>
          For two or three players, remove one hired hand. If there are none, remove Linneve, along with her smoke and her sensitivity to aetherium, and give her lines to Tomas. If Suspicion reached 3 or more in the city, Vaelor has supplied a description of the characters, and Cassian recognizes them at first glance.
        </p>

        <BookHeading>Yara and the Shepherd</BookHeading>
        <p>
          The guide <Pnj slug="guide-yara-stonepath">Yara</Pnj> is present only if the party paid her to keep watch in scenario 6. In that case, she cut her blue rope to warn the characters, who found it at the bottom of the shaft. If Head Start was at least 1 when the party arrived at the shaft, Yara is hiding at the top of the scree and joins the party once the danger has passed. If Head Start was 0, the mercenaries have captured her and are holding her near their mules. If she was not paid, she has gone home and her rope is still hanging in the shaft. Let the players interpret this clue.
        </p>
        <p>
          At the end of scenario 6, the characters may have met a shepherd in a wool cap who was looking for his brother, killed in the ruin. If they told him the truth, he follows them from the heights and helps them once when they call on him. He helps them twice if they saved the third shepherd, referred to here as the survivor. If the party lied to him, or if a shepherd died at the pass because of the characters, a hostile shepherd lies in wait above the scree with a supply of stones.
        </p>

        <RuleBox title="Successes and Failures" label="Rule">
          <p>
            In this scenario, a roll is a failure only if it misses the DC by 5 or more. If it misses by 1 to 4, the action still succeeds, but with a minor complication. Choose one yourself when the text does not specify it. The details are in <Link href="/regles">the rules</Link>.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="1. The Plateau">
        <p>
          A plateau of bare stone stretches from the shaft of the ruin to the path, at the foot of a cliff. Near Wayrest, banks of fog hide the way from time to time. Near Sentinel, the setting sun dazzles travelers. To the west, the path enters the narrows (area 2), the only way through to the valley.
        </p>
        <Plan id="act-ii/courtesy-of-steel" cle="dehors" />
        <p>
          If the characters came out through the shaft, they cross this plateau toward the narrows. If they chose another way out or stayed in the ruin, see the corresponding sections below.
        </p>

        <BookHeading>Spotting the Ambush</BookHeading>
        <p>
          The characters can examine the surroundings before they move on. Only one of them makes each of the following rolls. If they take no precautions, go straight to area 2.
        </p>
        <p>
          A character can study the tracks around the shaft with a DC 12 Perception roll. On a success, recent footprints in the crushed lichen reveal the exact number of mercenaries. On a failure, they cannot be told apart from those of the shepherds, the mules, and the party itself.
        </p>
        <p>
          A character who watches the narrows from a distance and succeeds on a DC 15 Perception roll makes out a reddish feather at the edge of the ledge, then the archer lying behind it. The DC drops to 12 if the rope, the shepherd, or the tracks have already made the party suspicious. If a combat then breaks out in the narrows, the characters act first, without a roll. On a failure, they notice nothing, and the mercenaries act first.
        </p>
        <p>
          At the entrance to the narrows, a character who examines the ground finds, without a roll, a brass token engraved with three feathers, wedged under a stone. Tomas put it there as a marker to gauge his shots. If the token is moved, his first arrow automatically misses.
        </p>

        <BookHeading>Leaving by the Gate in the Cliff</BookHeading>
        <p>
          Hidden stairs connect the ruin to a large gate set into the cliff, above the ledge that overlooks the narrows. The survivor knows about this way out. Without him, it takes an hour to find it. Cassian believes the gate is sealed and has not posted anyone there. If the shepherd in the wool cap has not yet spoken to the characters, he sees them open the gate and quietly joins them on the ramp that leads down behind Tomas.
        </p>
        <p>
          The party can sneak up on the archer with a successful DC 12 Stealth group roll. It can then either attack him by surprise, which adds 1d6 to the damage, or take him hostage. As long as Tomas is held, the characters have a +2 bonus on all their Speech rolls against Cassian. On a failure, Tomas raises the alarm and the mercenaries draw their weapons. Cassian first has to calm his own people down before he can talk.
        </p>
        <p>
          If the characters simply call out to Tomas, he raises his hands with a curse, and Cassian orders everyone to stay where they are. The party gains no advantage from this and provokes no hostility. Whenever the two sides start talking, play area 2 with the captain at the bottom of the narrows and the characters above him.
        </p>

        <BookHeading>Waiting in the Ruin</BookHeading>
        <p>
          Cassian is wary of the traps, but the time of his meeting is drawing near. After waiting for an hour, he reluctantly comes down the shaft with his whole troop. The corridors are so narrow that only one mercenary can attack at a time.
        </p>
        <p>
          If the machines of the ruin were not shut down in scenario 6, the characters can turn its traps against the troop. Each trap puts one hired hand out of action or deals 1d8 damage to Cassian, Linneve, or Tomas. As soon as the first trap goes off, Cassian asks to negotiate. Play the discussion from area 2 in the darkness of the corridors.
        </p>
        <p>
          The characters can also let the troop go past and slip out behind it with a successful DC 12 Stealth roll. They walk through the deserted narrows, free Yara if she is a prisoner, and reach the valley with all their discoveries. They do not meet Cassian and learn nothing about his letter. Go to area 5. On a failure, one of them bumps into Cassian at a turn in the corridor, and the captain immediately realizes who they are. The discussion from area 2 takes place on the spot.
        </p>

        <BookHeading>Spending the Night in the Ruin</BookHeading>
        <p>
          If the party slept in the ruin, the mercenaries arrived at nightfall and camped on the path. Their meeting is not until the following night, and nothing forced them to brave the traps. The encounter plays out in the same way, but in the morning and with no setting sun.
        </p>
      </BookSection>

      <BookSection title="2. The Narrows">
        <p>
          This rocky corridor is twenty paces long and two wide. Halfway along, the left-hand wall has collapsed into a slope of scree that runs all the way down to the valley. Opposite it, a ledge overlooks the passage from a height of six meters. Tomas is hiding there with his bow. Cassian and Linneve are waiting at the other end with the mules, any hired hands, and Yara if she is a prisoner. When the characters enter the narrows, read or paraphrase the following text.
        </p>
        <ALire>
          <p>
            The rock walls close in until there is room for only two people side by side. The ground is covered with fresh droppings, and a mule is snorting somewhere up ahead.
          </p>
          <p>
            A man of about forty steps into the middle of the path, his arms spread and his hands empty. He has a short beard and a scarf gray with dust. A young woman in mage’s clothing stands behind him, staring at one of your packs. The man counts you, then nods to someone at the top of the cliff.
          </p>
          <p>
            “Everybody all right? Anyone hurt?”
          </p>
        </ALire>
        <Plan id="act-ii/courtesy-of-steel" cle="goulet" />

        <BookHeading>Cassian Vel</BookHeading>
        <p>
          Cassian’s question is sincere, and he offers a clean bandage if a character is wounded. He then introduces himself, asks for the tablet and the shard, promises to let the party go, and openly mentions that an archer is covering him. He answers every question patiently, because a long discussion suits him better than a fight.
        </p>
        <p>
          If asked why he did not enter the ruin, he explains that three shepherds went down before him and that his employers dodged the question when he tried to find out what had become of them. If the characters refuse to hand anything over, he replies that he is expected at the way station at the pass before dawn, and that he will have to answer for it if he turns up empty-handed. Make sure that he mentions the way station during the conversation, because the party may need to go there (area 4).
        </p>
        <p>
          When asked about his orders or about what will happen to the party, he says that nobody will be killed, then asks anxiously if the characters have heard otherwise. As he speaks, his hand goes to his jacket pocket. Describe this gesture without asking for a roll, and repeat it whenever his orders or the witnesses come up.
        </p>
        <p>
          Cassian also wears a heavy ring set with three eagle feathers. The same emblem appears on the seal of the dossier, the documents stolen from the Thalmor by Ammar, the bookkeeper from scenario 1. The Thalmor lent Cassian this ring to give him authority. If a character says the name of the Thalmor in front of him, he blushes and hides his hand. The party has a +2 bonus on its first Speech roll against him.
        </p>
        <p>
          If Yara is a prisoner, Cassian announces that she has been fed and that she will be leaving with the characters. They may hear this as a threat, but Cassian means what he says and frees her even after a combat.
        </p>

        <BookHeading>Negotiating</BookHeading>
        <p>
          Cassian first asks for both objects, then settles for less if the characters suggest it. The following deals do not require a roll. Before the players decide, remind them that anything they give up will be handed over to the Thalmor.
        </p>
        <p>
          <strong>The tablet and the shard.</strong> Cassian puts them in a satchel and lets the party through. The way station at the pass (area 4) is the only opportunity to recover both objects.
        </p>
        <p>
          <strong>The shard alone.</strong> Cassian will claim that the tablet was in pieces. The Thalmor obtain the key to the machine, but the characters can take it back that same night at the way station, or later in the port of Anvil, in scenario 9.
        </p>
        <p>
          <strong>A copy of the tablet.</strong> Cassian accepts this solution if the players think of it themselves. With a sheet of paper, a stick of charcoal, and half an hour, the characters can make a rubbing of the engraving, and the party keeps both objects. Warn the players that this copy will show the Thalmor where to land on Masser. If the tablet lost a corner in scenario 6, the route is incomplete and the copy is worthless, but Cassian does not notice.
        </p>
        <p>
          If the party left the shard in the ruin, all it has to do is say so. Linneve can sense aetherium and confirms that there is none in their packs. The shard alone will be enough to earn Cassian his pay. He asks for a description of the traps, lets the characters go, and heads down with Linneve, while Tomas minds the mules at the other end of the narrows, out of sight of the shaft. Cassian comes back up two hours later. If the characters have stayed to wait for him at the edge of the shaft, they catch him on the rungs and have a +2 bonus on their Speech rolls against him. Otherwise, he takes the shard to the way station at the pass.
        </p>

        <BookHeading>Deceiving the Mercenaries</BookHeading>
        <p>
          Cassian knows nothing about the Dwemer, but within ten paces Linneve can hear aetherium giving off a very low note. When she was a child, people thought she was mad because of it. If a character is carrying the shard, she has been watching their pack since the beginning of the encounter, and she eventually asks them about the sound in a low voice, while Cassian is talking with the others. If the character believes her and slips her the crystal for a moment, she listens to it, gives it back, and takes their side. She says nothing to Cassian.
        </p>
        <p>
          The characters can give the captain fake objects, such as a blue pebble and a scrap of brass, with a successful DC 14 Speech roll. Cassian leaves satisfied and the party keeps everything. If the roll misses by 1 to 4, he accepts the pebble but has doubts about the piece of brass, and he demands a copy of the real tablet. On a failure, he hands the pebble back while Linneve begins to spread her smoke, and combat begins (area 3). This trick fails automatically if the real shard is within ten paces of Linneve, unless she is on the party’s side.
        </p>
        <p>
          They can also claim that they found nothing, provided that they have already hidden the objects, for example deep in the ruin. This lie requires a DC 14 Speech roll. Cassian searches the packs, examines the metal journal, and gives it back, since nobody told him about a book. At the way station, he will swear that the ruin was empty. If the roll misses by 1 to 4, he posts Tomas near the shaft until morning, and the party must wait for him to leave before it can recover the objects.
        </p>
        <p>
          On a failure, Cassian guesses that the objects are still down below. He lets the characters go, then takes Linneve into the ruin, where the song of the crystal leads her to the hiding place in two hours. The party can still intercept him as he comes out of the shaft, with a +2 bonus on Speech rolls against him.
        </p>

        <BookHeading>Revealing What Happened to the Shepherds</BookHeading>
        <p>
          The Thalmor had hired the three shepherds to set off the traps in the ruin, without warning them of the danger. The characters followed their trail in scenario 6. If one of them tells this story, Cassian interrupts. “They got half up front, and the rest was supposed to come later?” He looks at his two companions. “That’s what they promised us too.”
        </p>
        <p>
          A successful DC 14 Speech roll convinces him that his troop is headed for the same end. He breaks his contract, lets the party through without taking anything, and shows it his letter. He then keeps the letter as evidence against the Thalmor. If the roll misses by 1 to 4, he lets the characters through but still asks for a copy of the tablet. On a failure, he thinks the story is a lie and demands the objects one last time.
        </p>
        <p>
          The survivor saw his friend in the green jacket die in the corridor of blades, and his testimony gives a +2 bonus on this roll. Characters who do not know what happened to the shepherds can attempt the same roll if they show Cassian the order from Vaelion Sul in Ammar’s dossier, which condemns everyone who has read his accounts.
        </p>

        <BookHeading>The Letter</BookHeading>
        <p>
          A player who is curious about Cassian’s gesture can make a DC 13 Perception roll. On a success, their character notices a folded paper sticking out of the pocket and a seal with three feathers.
        </p>
        <RuleBox title="Cassian’s Letter" label="Handout">
          <p>
            “Recover the tablet. Preserve the aetherium. Leave no witness able to speak. The sky does not wait for empires. V. S.”
          </p>
          <p>
            The last sentence before the initials is Vaelion Sul’s motto, which he will speak in scenario 9. Read it distinctly so that the players can recognize it. If asked about the initials, Cassian readily gives the name of the archmage, whom he has never met.
          </p>
        </RuleBox>
        <p>
          Stealing the letter requires a DC 14 Pickpocket roll and is possible only when Cassian is within arm’s reach, for example when he bends over a pack. If the roll misses by 1 to 4, the paper tears, and the thief gets only the last sentence, the initials, and the seal. On a failure, Cassian grabs the thief’s wrist and asks them not to read this document. He keeps his voice low so that his companions will not hear.
        </p>
        <p>
          The characters can turn Tomas or Linneve against their captain with a successful DC 13 Speech roll, even during a combat. The mercenary puts down their weapon and leaves. No roll is needed if the characters show them the complete letter. On a failure, the mercenary hesitates for one round, then sides with Cassian, who has heard everything.
        </p>
        <p>
          If a character reads the complete letter aloud, Tomas lowers his bow and demands an explanation from his captain. Cassian admits that he did not intend to obey and that he was planning to bring it up after they were paid. Tomas now understands why he was told to aim for the legs. Linneve points out that the mercenaries have seen the ruin too, and that whoever wrote the letter will count them as witnesses. Cassian does not know what to say and turns to the characters. Let the players step in. After this, none of the mercenaries are willing to fight, and the captain lets the party through without asking for anything.
        </p>
      </BookSection>

      <BookSection title="3. Combat in the Narrows">
        <p>
          Combat breaks out if a character draws a weapon, if a deception is discovered, or if the party gives Cassian a final refusal. Immediately ask the players which character is carrying the tablet and which is carrying the shard. The two objects must have different carriers.
        </p>
        <p>
          The mercenaries want to seize the packs and avoid killing. In the first round, Linneve fills the narrows with smoke. Tomas shoots at the legs of the character carrying the tablet, then Cassian comes through the smoke and charges that same character. If a carrier tries to run away, Tomas stops holding back.
        </p>
        <RuleBox title="Fighting in the Narrows" label="Rule">
          <p>
            <strong>Smoke.</strong> All ranged attacks take a -2 penalty, on both sides. The DC to dodge Tomas’s arrows therefore drops from 13 to 11, and the DC to dodge Linneve’s lightning from 14 to 12.
          </p>
          <p>
            <strong>Narrow passage.</strong> No more than two combatants can stand side by side.
          </p>
          <p>
            <strong>Snatching a pack.</strong> When Cassian hits a carrier, he deals no damage. Instead, the character must succeed on a DC 14 Athletics roll to hold on to their pack. If the roll misses by 1 to 4, they keep it but take the damage from the attack.
          </p>
          <p>
            <strong>Retreat.</strong> As soon as Cassian has a pack, he whistles and his troop runs for the mules. The party has one round to stop him.
          </p>
        </RuleBox>

        <BookHeading>The Ledge</BookHeading>
        <p>
          Across from the scree, rocks fallen from the wall provide a way up to Tomas. The climb takes 1 round and requires a DC 12 Athletics roll. On a failure, a stone tips over and the character slides back to the bottom, but they can try again in the next round. Tomas does not know how to fight in close combat and surrenders as soon as an opponent reaches him.
        </p>
        <p>
          A character who has reached the ledge can push a large boulder into the narrows. This can be done only once and deals 1d8 damage to two mercenaries. If the shepherd in the wool cap is the party’s ally, the characters can also spend one of his offers of help to have him send stones down from the opposite wall, with the same effect.
        </p>

        <BookHeading>Cassian’s Surrender</BookHeading>
        <p>
          Cassian puts down his sword when his Health drops to 11 or when both of his companions are out of action. He asks for permission to take his wounded with him. His jacket was torn off during the fight and lies on the ground with the letter in its pocket, where the characters can pick it up. What they do with Cassian determines which side he is on in scenario 9.
        </p>
        <p>
          If they let him leave with his wounded, he thanks them and stays away from the way station, since he has nothing left to deliver. The Thalmor will hunt him for having spared witnesses, and he will remember the characters’ mercy. The characters can also keep his weapons and mules. In that case, Cassian leaves on foot with a wounded companion on his back. Nobody will hire an unarmed mercenary, and he will end up going back to work for the Thalmor. Note that the party humiliated him.
        </p>
        <p>
          If he is captured or killed, the characters also take the three-feather ring from his finger. It allows its wearer to pass for an envoy of the Thalmor with one of their spies, for the length of one conversation. As a prisoner, Cassian begs the party to free his companions. Warn the players that the Thalmor are watching the city gates and that a captive like this will draw attention to the characters. If they release him along the way, treat him as having been spared.
        </p>
        <p>
          Cassian and his companions can play an important role in scenario 9. If the combat is turning into a massacre, have them retreat sooner.
        </p>

        <BookHeading>Escaping down the Scree</BookHeading>
        <p>
          The characters can escape down the scree at any time, before or during the combat. Tell them the risks beforehand. If Tomas is still on the ledge, he shoots one arrow at each carrier, and this time he makes no effort to spare his target.
        </p>
        <p>
          Each character makes a DC 12 Athletics or Survival roll. The DC rises to 14 if a hostile shepherd is throwing stones at them. If Yara is hiding at the top of the slope, she points out the stable rocks and gives the whole party a +2 bonus. On a failure, the player chooses between taking 1d6 damage and losing their pack, which catches on a rock where the mercenaries retrieve it.
        </p>
        <p>
          All the characters reach the valley, as does the survivor, whom one of them carries on their back, and the mercenaries give up the chase. Any lost objects go with Cassian to the way station at the pass (area 4). If Yara was a prisoner, Cassian lets her go, and she joins the party an hour later, unharmed.
        </p>

        <BookHeading>If the Characters Are Defeated</BookHeading>
        <p>
          If the characters are defeated, Cassian takes the tablet and the shard, has the wounded treated, and orders the party tied up. Before he leaves, he sticks a knife in the ground a few meters away from them, because the night will be freezing cold. Tomas protests that the prisoners know where the troop is going and will follow it. Cassian admits that they might, and sets off. The characters reach the knife and free themselves in ten minutes. They can then head for the way station at the pass. If Yara was a prisoner, Cassian releases her farther along the path, and she finds them again an hour later.
        </p>
      </BookSection>

      <BookSection title="4. The Way Station at the Pass">
        <p>
          Play this part if Cassian left with the tablet, the shard, or a copy, and if the characters decide to take them back. His mules give him too much of a lead to be caught before he reaches the way station.
        </p>
        <p>
          This large, isolated inn is two hours’ walk away. A deaf old watchman keeps the fire going all night for lost travelers. The main entrance, on the south side, opens into the common room, which has a window looking out on the yard to the east. The adjoining stable has an outside door to the north and a small door that connects to the common room.
        </p>
        <p>
          The shepherd in the wool cap knows a shortcut to the back of the stable. Taking the party there uses up one of his offers of help and gives a +2 bonus on the roll to go through the stable. When the characters reach the yard, read or paraphrase the following text.
        </p>
        <ALire>
          <p>
            Your fingers are numb with cold. The inn is dark, except for one window that throws its light onto the frozen mud. In the stable, a mule stamps its hoof.
          </p>
          <p>
            At the back of the room, Cassian is sitting across from a very young High Elf in muddy boots, who is writing with great care. There is a satchel on the table. Near the entrance, two travelers sit with straight backs and have not touched their beer. They are wearing identical boots.
          </p>
        </ALire>
        <Plan id="act-ii/courtesy-of-steel" cle="relais" />
        <p>
          The young elf is the Thalmor courier. He got lost in the mountains and has only just arrived. This is his first important assignment, and the fear of making a mistake has made him extremely fussy. The two travelers are soldiers charged with protecting him. The satchel contains whatever Cassian took from the party. If the characters do not have Cassian’s letter, it lies unfolded beside the satchel.
        </p>
        <p>
          The conversation can be heard from the window. The courier has to record the death of the witnesses in his report and asks Cassian to confirm it. Cassian dodges the question and wants his money first. Give the players time to realize that these witnesses are their characters and that Cassian is protecting them.
        </p>

        <BookHeading>Stealing the Satchel</BookHeading>
        <p>
          A character can cross the stable without waking the mules, then reach the table through the small door with a successful DC 13 Stealth roll. On a failure, a mule starts to bray, and the soldiers are on their feet before the character gets to the satchel.
        </p>
        <p>
          A character can also walk in through the main door, claiming to be a traveler. The watchman invites them to warm themselves by the fire. Cassian recognizes them and says nothing. A successful DC 14 Pickpocket roll allows the character to grab the satchel as they pass the table. On a failure, a soldier stops them with a hand on their shoulder.
        </p>
        <p>
          Finally, the characters can spend one of the shepherd’s offers of help to have him let the mules loose in the yard. Everyone inside rushes to the window, and the party takes the satchel without a roll. In all three cases, the thief also takes the letter if it is on the table.
        </p>
        <p>
          If one of these rolls misses by 1 to 4, the character takes the satchel, but in full view of the soldiers. If a combat breaks out, these two men are the only ones who fight the party. The courier hides under the table. Cassian has delivered his goods and does not get involved. Tomas and Linneve, who have rooms upstairs, open their door a crack, then close it again when they see that their captain is still sitting down.
        </p>

        <BookHeading>Talking to Cassian</BookHeading>
        <p>
          If a character discreetly catches Cassian’s eye through the window, he claims that he has to check on his mules and comes out to the yard alone. If he had the party tied up earlier, he is glad that the prisoners found the knife. He no longer wants to work for the Thalmor, but he has two companions to feed and asks for something in return for leaving.
        </p>
        <p>
          He accepts 100 septims or the promise of a favor. In the second case, note that the party owes him a debt, which he will call in during scenario 9. Once the deal is made, he wakes Tomas and Linneve, gives the courier some excuse, and disappears with them. His departure throws the young elf into a panic, and the party has a +2 bonus on its next roll to take the satchel.
        </p>

        <BookHeading>If the Courier Keeps the Satchel</BookHeading>
        <p>
          In the morning, the courier meets up on the road with four soldiers and a convoy of crates that is too well guarded to attack. If the characters follow him for a while, they learn from a cart driver that he is going to Anvil, a port of the Empire far to the south.
        </p>
        <p>
          In Anvil, the customs office has seized an enormous aetherium stone that belongs to the Thalmor. The stone is now lost among hundreds of crates. Two pieces of aetherium vibrate when they are brought close together, and the Thalmor plan to use the shard to find it. Do not reveal this reason to the players. The party can recover the shard in Anvil, in scenario 9. The tablet is shipped to Alinor, the capital of the High Elves, and is lost for good.
        </p>
      </BookSection>

      <BookSection title="5. Milestone Seven">
        <p>
          This scene takes place regardless of how the previous ones turned out. If the survivor is with the party, begin with his departure. His family is waiting for him in front of a sheepfold at the bottom of the pass. Before he goes to them, he turns to the character who carried him and promises the party a place at their table.
        </p>
        <p>
          The following evening, the characters reach Milestone Seven, the old stone that marks the beginning of the road to the ruin. Their contact from scenario 4 is waiting for them there. Near Wayrest, this is the archivist <Pnj slug="archivist-celinne-fairmont">Celinne Fairmont</Pnj>. Near Sentinel, it is the merchant <Pnj slug="factor-salim-jarin">Salim Jarin</Pnj>. If this contact was arrested, the bookseller <Pnj slug="bookseller-nahla-bint-sahir">Nahla bint-Sahir</Pnj> is there instead.
        </p>
        <ALire>
          <p>
            The smell of soup drifts over the road. Near the old milestone, a fire is burning beside a small cart. A figure stands up, holds a lantern to each of your faces in turn, and lets out a long sigh. There are bread and blankets ready for everyone.
          </p>
          <p>
            In the clear sky, Masser is rising behind the mountain. The moon is so large that you can make out dark patches on its surface, and its red light falls on the milestone and the valley.
          </p>
        </ALire>
        <p>
          The text below uses Celinne as an example. All three contacts provide the same information, but Celinne speaks slowly and precisely, Salim ladles out the soup while pacing around the fire, and Nahla talks very fast. The contact explains that they worked out how long the journey would take in order to meet the party here, because the Thalmor are watching the city gates.
        </p>

        <BookHeading>The Engineers’ Journal</BookHeading>
        <p>
          Ask the players to describe their expedition and show what they found. Celinne examines the journal and translates three sentences. The departure must take place when the two moons are one. The small crystal is the key to an old machine located “up there,” meaning on Masser. Finally, a much larger crystal, called the heart, is needed to lift the hull of the ship.
        </p>
        <p>
          Let the players draw their own conclusions, then make sure that they have understood the following points.
        </p>
        <ul className="mb-4 list-disc space-y-2 pl-6">
          <li>The Dwemer wanted to reach Masser, and the Thalmor have the same goal.</li>
          <li>The shard starts a machine on that moon, about which the journal says nothing more.</li>
          <li>No ship can take off without an enormous aetherium stone. Celinne does not know where to find one.</li>
          <li>The machine that the Thalmor are assembling near Alinor is a separate matter.</li>
        </ul>

        <BookHeading>Celinne’s Proposal</BookHeading>
        <p>
          Celinne wants the characters to reach the moon before the Thalmor, but she is ashamed to ask them to make such a voyage. She says only that she can still write to the authorities to denounce the machine at Alinor, and that no letter will keep the Thalmor from landing on Masser. Let one of the players come up with the idea of the voyage.
        </p>
        <p>
          To build a ship, she recommends going to the Imperial City, home to two schools of mages, the Synod and the College of Whispers, as well as to the representatives of the Empire. A player may point out that the Empire imprisoned Ammar al-Rihad. Celinne replies that Ammar was alone and had only three sheets of paper, while the characters have a book that every scholar will want to study. She advises them to listen to the offers, to feel free to refuse them, and to sign nothing on the first day.
        </p>
        <p>
          If the party has the letter found in scenario 1, which ordered that Ammar be hidden, remind the players that the man who signed it, the powerful Councilor Daro, lives in the capital. Then ask them if their characters agree to go, and which of them will carry the plans.
        </p>
        <p>
          If the characters went to the ruin without going back through the city and had hidden Ammar’s dossier with Salim, the merchant or Nahla returns it to them. The contact also tells them that Riven Sloane, the forger from Leanwell, came by to collect what he was owed. Riven wanted a name, got it somewhere else, and considers their debt settled.
        </p>

        <BookHeading>Lost Items and Missing Information</BookHeading>
        <p>
          Celinne helps the party make up for its losses. If the tablet is gone, she points out that the journal describes the same ship and will be enough to obtain an audience. The route can be looked for in the imperial archives. If the Thalmor have a copy of the route, she warns the characters that time is running short. If the shard was lost, she suggests that they question the customs officers of the Imperial City, because a stone that sings does not go unnoticed in a port.
        </p>
        <p>
          If nobody has read Cassian’s letter, the contact shows the party a similar order that the Thalmor sent them, closed with the three-feather seal. Read the end of it, “The sky does not wait for empires. V. S.,” and give the name of Archmage Vaelion Sul. The players must know this phrase before Act III.
        </p>

        <BookHeading>The Legend of Lorkhan</BookHeading>
        <p>
          Later that evening, Celinne gazes at Masser and tells a legend she heard from her grandmother. The god Lorkhan had the idea of the world, and he persuaded the other gods to help him create it. It cost them almost all their power. When they realized that they would never get it back, they killed Lorkhan, and his body broke in two in the sky. The two halves are Masser and Secunda, the small white moon. Humans thank Lorkhan for giving them the world, but the High Elves have never forgiven him.
        </p>
      </BookSection>

      <Adversaires
        liste={[
          { nom: 'Cassian Vel', sante: 22, garde: 14, attaque: 14, degats: '1d8', note: 'Two attacks per round. Goes for the carrier’s pack and surrenders at 11 Health.' },
          { nom: 'Linneve', sante: 12, garde: 13, attaque: 14, degats: '1d10', note: 'Creates smoke in the first round, then casts lightning. Surrenders in close combat.' },
          { nom: 'Tomas Rell', sante: 12, garde: 12, attaque: 13, degats: '1d8', note: 'Has +2 Guard against ranged attacks while on the ledge. Surrenders in close combat.' },
          { nom: 'Hired hand', nombre: '0 to 2, depending on Head Start', sante: 8, garde: 11, attaque: 11, degats: '1d6', note: 'Flees at half Health.' },
          { nom: 'Thalmor soldier', nombre: '2, at the way station', sante: 12, garde: 12, attaque: 13, degats: '1d8', note: 'Refuses to negotiate.' }
        ]}
      />

      <BookSection title="Conclusion">
        <p>
          Celinne will return to the city in the morning with some merchants. She leaves the party the cart, the blankets, and some provisions, and promises to write to both schools of mages to announce its arrival. The imperial palace will intercept these letters, and the whole city will be expecting the characters in scenario 8. Do not reveal this to the players.
        </p>
        <p>
          Yara tells the characters about the east road, which goes around the city, and estimates that the journey will take three weeks, or a little less if there is no snow. If she is not there, Celinne provides this information. Finally, ask each player what their character looks at last before falling asleep. Scenario 8 begins on the bridge to the Imperial City.
        </p>

        <BookHeading>Ending the Campaign Here</BookHeading>
        <p>
          The end of Act II can also serve as the conclusion of the campaign. In that case, the characters entrust the plans to their contact, who sees to it that they are hidden. The Thalmor are no longer the only ones who know the secret of the Dwemer, and the story ends around the fire.
        </p>
        <p>
          Play area 5 up to the legend of Lorkhan, leaving out Celinne’s proposal and the preparations for the journey. Then replace the last question with this one: where will each character be the next time Masser is full? The players’ answers serve as an epilogue, and the table of consequences is no longer needed.
        </p>

        <BookHeading>Advancement</BookHeading>
        <p>
          Each character gains +1 in a skill they used during this scenario, and an additional +1 for completing Act II.
        </p>

        <BookHeading>Consequences</BookHeading>
        <p>
          Write down the events that took place during the game. The following table shows how they affect the rest of the campaign.
        </p>
        <Bilan
          lignes={[
            { fait: 'The party kept the tablet and the shard.', change: 'It has the route to Masser and the key to the machine. These objects give a +2 bonus to convince those who covet them in the Imperial City.', quand: 'Scenario 8' },
            { fait: 'The Thalmor have the tablet, or a copy that includes the route.', change: 'Vaelion Sul knows the landing point on Masser and will act first there. Ignore this line if the party recovered the satchel at the way station.', quand: 'Scenario 14' },
            { fait: 'The tablet is lost.', change: 'The journal wins the party the same support in the Imperial City, but the DC of the roll to verify the route to Masser rises from 14 to 16.', quand: 'Scenarios 8 and 10' },
            { fait: 'The shard left with the convoy.', change: 'The party can recover it in Anvil, where the large stone capable of lifting a ship is also located.', quand: 'Scenario 9' },
            { fait: 'The party has the letter signed V. S., whole or torn.', change: 'It proves that the Thalmor have witnesses murdered. It gives a +2 bonus with Serena, a Legate in the Imperial army, and with Silene, a spy for the College of Whispers.', quand: 'Scenario 8' },
            { fait: 'Cassian and the party parted on good terms, after a deal, a discussion, or a defeat without humiliation, and at least one of his companions is alive.', change: 'The Thalmor learn that he spared witnesses and hunt him. In Anvil, he asks for shelter for his surviving companions and fights alongside the party if he gets it. This help also settles any debt.', quand: 'Scenario 9' },
            { fait: 'The party took the weapons and mules of the defeated Cassian, or killed one of his companions who was surrendering. The other is alive.', change: 'Cassian goes back to work for the Thalmor, who threaten him with the noose. In Anvil, he leads the thieves who are after the large stone.', quand: 'Scenario 9' },
            { fait: 'Cassian is dead, lost both of his companions, never met the party, or left it as an enemy without being humiliated.', change: 'He does not appear again. In Anvil, the thieves take their orders from Syllandil, the Thalmor inquisitor who was at the meeting in scenario 4, or from another officer.', quand: 'Scenario 9' },
            { fait: 'The party told the shepherd in the wool cap the truth.', change: 'The people of the pass keep quiet about its visit. If the characters made a promise to the shepherds’ leader, it is kept.' },
            { fait: 'The survivor made it home alive.', change: 'The pass is open to the party permanently and free of charge. This story also moves Councilor Daro and gives a +2 bonus to reach an agreement with him.', quand: 'Scenario 8' },
            { fait: 'The party lied to the shepherd in the wool cap, or a shepherd died at the pass because of the characters.', change: 'The shepherds go and get their dead themselves, and from now on they bar the party from the pass.' }
          ]}
        />
      </BookSection>
    </ScenarioPage>
  )
}
