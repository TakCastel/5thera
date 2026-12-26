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

export const metadata: Metadata = { title: 'Hunted Through the Hills' }

export default function Page() {
  return (
    <ScenarioPage id="act-i/the-pursuit">
      <BookSection title="Introduction">
        <p>
          The characters have just escaped from Fort Breakstone, and Thalmor soldiers are hunting them through the mountains by night. They must cross the border into Hammerfell, then hold on to their lead until sunrise. By then, Leanwell, the first village on the other side, will be only a short walk away.
        </p>
        <p>
          Dawn is four hours off. Along the way, the characters come across Fenn, a young wounded soldier, and must decide whether they can spare the time to help him. Capture does not end the campaign: the characters lose their documents, then attempt to escape in the early morning.
        </p>

        <BookHeading>Background</BookHeading>
        <p>
          Justiciar <Pnj slug="justiciar-larethil">Larethil</Pnj>, who led the attack on the fort, is commanding the pursuit in person. She had come to take back the dossier, the three documents stolen by the bookkeeper <Pnj slug="ammar-al-rihad">Ammar al-Rihad</Pnj>, which prove that the Thalmor are secretly buying ancient machines. Depending on how scenario 1 ended, the dossier is either in her hands or in the characters’.
        </p>
        <p>
          In both cases, her orders have changed. Before she eliminates the witnesses, she wants to know what they have read and whom they have told about it. Her soldiers are therefore trying to capture the characters alive.
        </p>
        <p>
          Hammerfell is the land of the Redguards. When the Empire signed its peace with the High Elves some sixty years ago, the Redguards rejected the treaty and fought on alone for five years, until they had driven the invader back. Their hatred has not faded, and an elven troop caught on their land in broad daylight would risk being massacred. Larethil is willing to cross the border under cover of darkness, but she will have to withdraw before dawn.
        </p>
      </BookSection>

      <BookSection title="Running the Adventure">
        <p>
          Go back to your notes from scenario 1. You need to know how the party left the fort, who is traveling with them, who holds the dossier, and whether <Pnj slug="captain-rorik-varo">Captain Varo</Pnj>, who commanded the fort, believes the characters are innocent.
        </p>
        <p>
          The party is heading west. It takes them two hours to reach the border (area 2), then one hour to cross a field of tall grass (areas 3 and 4). At the far end of the field rises a cliff, and the only way through it on foot is a tight passage called the narrows (area 5). On the other side, a hollow sheltered from the wind provides a place to wait for daylight (area 6).
        </p>
        <Plan id="act-i/the-pursuit" cle="collines" />

        <RuleBox title="Distance" label="Rule">
          <p>
            Distance measures the party’s lead over its pursuers, from 0 to 5. Write it on a sheet that everyone can see and adjust it over the course of the game. Since the soldiers communicate by whistle, you can convey each change by describing signals that sound closer or farther away.
          </p>
          <ul className="mb-4 list-disc space-y-2 pl-6">
            <li><strong>Starting value.</strong> If the party left by way of the ramparts, Distance is 2. If they left through the sewer or the north door, it is 3. If Varo believes the characters are innocent, add 1, because his men are leading the elves down a false trail.</li>
            <li><strong>Maximum.</strong> Before the narrows (area 5), Distance cannot exceed 4. Any point gained beyond that is lost, but restores 1d6 Health to each character. From the narrows onward, Distance can reach 5.</li>
            <li><strong>Distance 0.</strong> The pursuers catch up with the party at once. Go to “If the Soldiers Catch the Party,” a section you should read before the game.</li>
          </ul>
        </RuleBox>
        <RuleBox title="Successes and Failures" label="Rule">
          <p>
            Unless otherwise noted, a single player rolls on behalf of the whole party. A roll is a failure if it falls short of the DC by 5 or more. If it falls short by 1 to 4, the action succeeds, but Distance does not increase and the party suffers a minor complication, such as losing a boot in the mud. The details are in <Link href="/regles">the rules</Link>.
          </p>
        </RuleBox>
        <RuleBox title="Advantages and Hindrances" label="Rule">
          <p>
            If S’rifa is traveling with the characters, she can give them a +2 bonus on one roll, only once during the night and at their request. The map of the hills stolen from Varo gives a +2 bonus on the first roll of the scenario (area 1). These two bonuses do not stack.
          </p>
          <p>
            As long as any character is wearing shackles or the party is supporting Ammar, all Athletics rolls take a -2 penalty. It stays at -2 even if both are true at once. S’rifa knows how to pick the locks on the shackles, but she needs ten minutes per person, a luxury the party cannot afford before dawn.
          </p>
        </RuleBox>

        <BookHeading>The Party’s Companions</BookHeading>
        <p>
          <Pnj slug="srifa">S’rifa</Pnj>, the Khajiit smuggler from the dungeon, is present if she escaped with the characters. She has often crossed these hills at night with her goods, and she has only one thing on her mind: reaching Leanwell as fast as possible.
        </p>
        <p>
          Ammar is present if the party freed him. With two broken ribs, he can walk only by leaning on someone. He refuses to be carried and apologizes constantly for slowing everyone down.
        </p>
        <p>
          Quintus, the young soldier from the infirmary, and <Pnj slug="warden-brolin">Brolin</Pnj>, the dungeon’s jailer, leave the party as soon as the night begins. Quintus wants to join his parents in the valley, on the Imperial side of the border. Brolin offers to escort him, only too happy to get away from S’rifa, whom he informed on. If Brolin is alone, he heads the same way. The elves do not search the valley, and both men arrive safe and sound.
        </p>
      </BookSection>

      <BookSection title="1. The Descent">
        <p>
          The scenario begins where the previous one ended, behind the rocks near the fort. Read or paraphrase the following text.
        </p>
        <ALire>
          <p>
            The burning fort stains the clouds orange. The rain has stopped. On the slope, a column of torches is coming your way. A whistle sounds, a second one answers it, and the column splits into three groups.
          </p>
          <p>
            Three routes lead down into the darkness. To the left stretches a rocky ridge, completely exposed. In the center, a gully vanishes beneath the brambles. To the right, the pale, sandy bed of a dried-up river winds away in wide curves.
          </p>
        </ALire>
        <Plan id="act-i/the-pursuit" cle="chemins" />
        <p>
          Remind the players of their goal: to cross into Hammerfell and keep their lead until sunrise, which will force the elves to withdraw. All three routes lead to the border (area 2), and the party must choose one of them.
        </p>
        <p>
          If S’rifa is present, she describes the advantages and dangers of each route, and recommends the gully if anyone asks her opinion. In her absence, provide this information yourself.
        </p>

        <BookHeading>The Ridge</BookHeading>
        <p>
          The ridge is the fastest route and by far the most exposed. Following it requires a DC 12 Athletics roll. On a success, Distance increases by 2. On a failure, an arrow deals 1d8 damage to the character bringing up the rear, and Distance decreases by 1.
        </p>
        <p>
          Whatever the result, the soldiers have spotted the party’s silhouettes and know where to concentrate their search. The DC of the roll to hide in the tall grass (area 3) rises from 12 to 13.
        </p>

        <BookHeading>The Gully</BookHeading>
        <p>
          The gully hides the characters, but the thorns hamper their progress. Getting through it unnoticed requires a DC 12 Stealth roll. On a success, Distance increases by 1, and halfway along the party overhears Larethil, deep in discussion with her spy on a rock overhead. Go to “Larethil’s Conversation” (area 3).
        </p>
        <p>
          On a failure, a bank of earth gives way and one of the party’s bags is left snagged in the brambles, where the soldiers find it. Distance decreases by 1.
        </p>

        <BookHeading>The Dry Riverbed</BookHeading>
        <p>
          Along the riverbed, the ground is flat and the sand muffles the sound of footsteps, but it is a long detour. Following it requires a DC 10 Survival roll. On a success, Distance increases by 1. On a failure, the party turns into a dead-end branch and has to double back. Distance decreases by 1.
        </p>
        <p>
          Whether the roll succeeds or not, this detour costs time. Until dawn, the characters can no longer take the ten-minute rest that normally follows a fight.
        </p>
      </BookSection>

      <BookSection title="2. The Red Stones">
        <p>
          A long row of stones painted red marks the border between the Empire and Hammerfell. Each one bears the name of a Redguard killed in the war against the High Elves. Families from the nearby villages repaint them every spring, and among them it is said that the dead keep watch over the mountain.
        </p>
        <p>
          Someone catches up with the party shortly before it reaches the stones. If Varo believes the characters are guilty, or if they never met him, his soldiers confront them: play “Varo’s Soldiers.” If he believes they are innocent, play “The Thalmor Scouts.”
        </p>

        <BookHeading>Varo’s Soldiers</BookHeading>
        <p>
          Four exhausted Imperial soldiers come running down the slope behind the party. Their leader, Corporal Decius, found the body of his friend Marcus on the dungeon stairs, near the open cells. Convinced that the escapees killed him, Decius demands that they follow him back to the fort. “You killed Marcus! He brought you your meals. What did he ever do to you?”
        </p>
        <p>
          The real culprit is the elven battlemage, as the bluish burn on Marcus’s chest proves. Decius saw the burn without realizing that it came from a spell. Give the players time to remember this detail before you remind them of it.
        </p>
        <p>
          A character can convince Decius by succeeding on a DC 12 Speech roll. If a player mentions the burn, no roll is needed. The corporal then turns back with his men to attack the elves, and this fight increases Distance by 1.
        </p>
        <p>
          On a failure, Decius’s shouting attracts the elves. Distance decreases by 1, and the party has to take refuge in Hammerfell.
        </p>
        <p>
          The characters can also run for the stones, without a roll and without changing Distance. Imperial soldiers are not allowed to enter Hammerfell. Decius stops at the border and swears that he will find them again.
        </p>
        <p>
          If the characters choose to fight, the noise reaches the elves and Distance decreases by 1. The four soldiers surrender as soon as one of them is defeated.
        </p>

        <BookHeading>The Thalmor Scouts</BookHeading>
        <p>
          Varo’s men are leading the elves down a false trail, but two scouts had already gone ahead of their troop to look for the fugitives’ tracks. They are approaching and have not yet seen the characters, and the border will not stop them. Warn the players that making a run for it would raise the alarm and decrease Distance by 1.
        </p>
        <p>
          A stone thrown into the distance, a false trail, or a magical sound can draw the scouts off in another direction. Depending on the method used, this requires a DC 10 Athletics, Stealth, or Illusion roll. On a success, Distance increases by 1. On a failure, one of the scouts discovers the party’s hiding place and blows his whistle. Distance decreases by 1.
        </p>
        <p>
          The party can also ambush them. The fight takes time and decreases Distance by 1, but one of the scouts is wearing a very valuable elven cloak, which the blacksmith in Leanwell will accept in exchange for weapons. If Distance is 1, warn the players that the rest of the troop will appear right after the fight.
        </p>
      </BookSection>

      <BookSection title="3. The Tall Grass">
        <p>
          The party is now in Hammerfell, and two hours remain before dawn. Larethil has deployed her soldiers in two lines, on either side of a large field. The lines are marching toward each other, searching the grass as they go.
        </p>
        <ALire>
          <p>
            You are in the middle of a field of drenched grass that comes up to your waists. All at once, the crickets fall silent. To your left, five torches flare up at the edge of the field. To your right, five more face them.
          </p>
          <p>
            The two lines advance slowly. Now and then a torch dips toward the ground, then rises again. The rustle of grass being parted with sword points draws closer on both sides.
          </p>
        </ALire>
        <Plan id="act-i/the-pursuit" cle="herbes" />
        <p>
          The characters are surrounded and can no longer escape by running. Tell the players plainly that taking on ten soldiers and Larethil would be suicide.
        </p>

        <BookHeading>Hiding</BookHeading>
        <p>
          Ask each player where their character hides, then call for a DC 12 group roll using Stealth or Survival, or DC 13 if the party came by the ridge. A character who draws the soldiers’ attention elsewhere, with a pebble or a spell for example, gives a +2 bonus to a companion of their choice.
        </p>
        <p>
          Each player rolls. If at least half the characters succeed, the soldiers pass by without seeing them and Distance increases by 1.
        </p>
        <p>
          Otherwise, also count as successes any rolls that fell short by 1 to 4. If this brings the total up to half, no one is discovered, but Distance does not change.
        </p>
        <p>
          If fewer than half of the characters succeed even then, a scout steps on a character’s hand. The party has two rounds to knock him out. After that, the scout raises the alarm and Distance decreases by 1.
        </p>

        <BookHeading>Following Larethil</BookHeading>
        <p>
          Larethil crosses the field without hurrying, her spy at her side. The characters can crawl behind the two of them to listen in, which replaces the group roll and requires no roll at all. This detour decreases Distance by 1. If it is already 1, warn the players that the soldiers will catch up with them immediately afterward.
        </p>

        <BookHeading>Larethil’s Conversation</BookHeading>
        <p>
          The characters can overhear this conversation in the gully (area 1) or in the tall grass. Larethil is giving instructions to <Pnj slug="operative-elyndor">Elyndor</Pnj>, the spy who was searching the property room, a former actor who loves disguises. If he died in scenario 1, an officer takes his place.
        </p>
        <p>
          A rider will leave before dawn to put up wanted posters in the nearby villages. He is a Breton in the pay of the Thalmor, whom no one in Hammerfell will suspect. Larethil forbids any mention of the Thalmor on the posters, because the Redguards would tear them down.
        </p>
        <p>
          If no one turns in the fugitives, Elyndor will go and capture them with two men, all three disguised as merchants. He is already looking forward to the role and rather fancies himself as a cloth merchant, a detail to omit if an officer has replaced him. Larethil reminds him that she wants to question the witnesses before they die.
        </p>
        <p>
          What follows depends on scenario 1. If Larethil recovered the dossier, she has noticed that the seal had been glued back on. She concludes that a copy exists and orders that it be found. S’rifa, who made it, pulls her jacket tighter if she is present, but admits nothing.
        </p>
        <p>
          If the dossier still eludes her, Larethil insists that it be brought to her unread.
        </p>
        <p>
          If Elyndor met the characters at the fort, he describes their faces with a precision that surprises Larethil. He claims that he only observed them from a distance. If he negotiated with them, he takes care not to mention it, and the characters will be able to use this lie in scenario 3.
        </p>
        <p>
          The end of the exchange can be heard only in the tall grass. Elyndor asks who will tell the archmage that witnesses are on the run. Larethil replies that she will see to it, and her voice betrays her fear. “Vaelion Sul never raises his voice. That is exactly what worries me.” Archmage Vaelion Sul is the main villain of the campaign.
        </p>
        <p>
          If the party already overheard the conversation in the gully, do not repeat it. Larethil simply passes within three feet of the hidden characters. If they follow her anyway, they hear only the exchange about Vaelion Sul.
        </p>
      </BookSection>

      <BookSection title="4. The Thornbush">
        <p>
          The two lines of soldiers pass each other, then move away toward the edges of the field. When the party sets out again, read or paraphrase the following text.
        </p>
        <ALire>
          <p>
            A dense thornbush stands in the middle of the grass. The sound of rapid breathing comes from inside it. Hiding among the branches is a skinny boy, his face covered in scratches, dressed in an Imperial soldier’s tunic that is far too big for him.
          </p>
          <p>
            His left foot is bent at an unnatural angle. He stifles his moans against his fist and curls up as you approach. A small key gleams in his other hand.
          </p>
        </ALire>
        <p>
          Fenn is seventeen and comes from Leanwell. He enlisted in the Imperial army in the spring for the pay, and was assigned to the garrison at Fort Breakstone. There he befriended a prisoner, the man with the mutilated ear whom the characters saw in the dungeon.
        </p>
        <p>
          During the attack, Fenn tried to free him, but he took the wrong key and came away with only a spare for the shackles. At the top of the stairs, he panicked and ran.
        </p>
        <p>
          Fenn recognizes the characters by the marks on their wrists. “You were in the dungeon! What about the big man, the one with the ruined ear? Did he get out?” They can tell him the truth or lie to him. Fenn relaxes if he believes that his friend is free. If he learns that the characters left his friend behind, he lowers his eyes and admits that he did no better.
        </p>
        <p>
          A whistle then sounds two hundred paces away, and one of the lines of torches turns back toward the bush. Tell the players what lies ahead. Treating Fenn’s ankle will take several minutes and may make him cry out. Leaving at once with his key will increase Distance by 1. Let them debate it, and bring the torches closer if they take too long.
        </p>

        <BookHeading>Helping Fenn</BookHeading>
        <p>
          Setting the ankle requires a DC 10 Restoration or Survival roll. On a failure, Fenn lets out a scream that attracts the soldiers, and Distance decreases by 1. In either case, he can walk again. He unlocks the shackles of all the characters, then guides them to the narrows (area 5). Leanwell will show its gratitude to those who bring him home.
        </p>

        <BookHeading>Abandoning Fenn</BookHeading>
        <p>
          If the characters take the key and leave despite his pleas, they remove their shackles as they walk and Distance increases by 1. If they leave him the key, Distance does not change.
        </p>
        <p>
          In both cases, the returning line of soldiers searches every bush this time, and Fenn is discovered. Terrified, he describes the characters, whose portraits on the wanted posters will be good likenesses.
        </p>
        <p>
          The characters can also use Fenn as bait. Never suggest this possibility to the players. If they make him cry out, all the soldiers converge on him and Distance increases by 2. Fenn is captured and describes the characters, with the same consequences for their portraits. S’rifa, who was once handed over to soldiers herself, leaves the party without a word and will not forgive them.
        </p>
      </BookSection>

      <BookSection title="5. The Narrows">
        <p>
          The party reaches the cliff an hour before dawn. Two large rocks leaning toward each other frame the entrance to the narrows, a passage twenty paces long that can only be crossed in single file. Above the opening, a boulder the size of a cart is precariously balanced. Right beside it, a ruined watchtower offers a clear view of the field and of the torches coming up it.
        </p>
        <Plan id="act-i/the-pursuit" cle="goulet" />
        <p>
          A road skirts the cliff to the north. A rider at full gallop can cover it in two hours, but it takes a troop on foot an entire morning. If the characters delay the elves here, the sun will therefore rise before their pursuers can reach the other side. If S’rifa is present, she points out the boulder, which she has been running under for ten years.
        </p>

        <BookHeading>Delaying the Pursuers</BookHeading>
        <p>
          The party chooses a single plan and makes a single DC 12 roll. On a success, Distance increases by 2. On a failure, it decreases by 1, and the character carrying out the plan takes 1d6 damage. The three plans below are the most obvious, but any other good idea follows the same rules.
        </p>
        <p>
          <strong>Bringing down the boulder (Athletics).</strong> While their companions enter the passage, one character climbs the rocks, pushes the boulder, and jumps down into the opening. The entrance is blocked behind them. On a failure, the boulder comes loose too soon, knocks the character down, and rolls to the bottom of the slope.
        </p>
        <p>
          <strong>Leaving a false trail (Survival).</strong> A character leaves tracks along the cliff, then comes back by walking on the stones. The soldiers follow the trail north. On a failure, the character slips on loose stones, and the noise of the fall gives away their position.
        </p>
        <p>
          <strong>Creating false fugitives (Illusion).</strong> Magical silhouettes flee along a nearby ridge and draw the soldiers after them. On a failure, the illusion fades too quickly, and an archer wounds the caster.
        </p>

        <BookHeading>Defending the Entrance</BookHeading>
        <p>
          A Thalmor Veteran has pulled ahead of his troop. A volunteer can fight him one on one in front of the entrance while the others prepare their plan. If the volunteer holds out for three rounds, the roll for the plan gains a +2 bonus. If the volunteer drops to 0 Health, their companions drag them to safety: they survive, but take a Wound.
        </p>

        <BookHeading>Leaving the Narrows</BookHeading>
        <p>
          Whatever the outcome of the plan, the party has time to get through the passage. If Distance is at least 1, the pursuit ends and the characters reach the sheltered hollow (area 6). If it is 0, play the following section.
        </p>
      </BookSection>

      <BookSection title="If the Soldiers Catch the Party">
        <p>
          This encounter takes place as soon as Distance drops to 0, wherever the characters are. A Thalmor Veteran attacks them with two scouts, or three if the party has five players. He whistles for reinforcements in the very first round, and two more scouts arrive in the fourth.
        </p>
        <p>
          The attackers carry ropes and try to restrain their opponents without killing them. Describe this clearly, so that the players understand that Larethil wants them alive.
        </p>
        <p>
          To win, the characters must defeat their opponents within three rounds, before the reinforcements arrive. They can then take an elven cloak, which the blacksmith in Leanwell will trade for weapons.
        </p>
        <p>
          They can also escape by succeeding on a DC 13 group roll using Athletics or Stealth. On a failure, the fight resumes, and they can try again the following round.
        </p>
        <p>
          After a victory or an escape, Distance becomes 2. Return to the interrupted scene without calling for the failed roll again. If the characters are defeated or surrender, go to “If the Party Is Captured.”
        </p>
      </BookSection>

      <BookSection title="If the Party Is Captured">
        <p>
          This section replaces the rest of the night if the characters were defeated or surrendered. All of them are alive. The elves take them back to the Imperial side of the red stones and put them in chains. S’rifa and Fenn, if they were with the characters, hid in the grass at the first alarm.
        </p>
        <p>
          Larethil searches the bags herself. She confiscates the dossier, along with the letter in which Councilor Daro ordered Captain Varo to hide Ammar. These documents are permanently lost.
        </p>
        <p>
          If Ammar is with the party, two soldiers take him away to a ship waiting on the coast. As he passes the characters, he drops half of a small bone stick near them. The other half belongs to a friend of his in the city. If the party already had this item from scenario 1, the soldier who searches them lets them keep it, convinced that it is worthless.
        </p>

        <BookHeading>The Interrogation</BookHeading>
        <p>
          Larethil knows that someone opened the dossier at the fort, and she asks the characters, who shared the dungeon with the other prisoners, to give her a name. In return, she promises that no one will touch them before dawn. If they refuse, she gives them the same amount of time to think it over.
        </p>
        <p>
          Larethil always keeps her word, but only to the letter. If a player asks her what will happen afterward, she merely compliments them on their attention to detail.
        </p>
        <p>
          The culprit is S’rifa. If she was traveling with the party, she is listening to the scene, crouched in the grass ten paces away. Before you let the players answer, tell them that they can see the tip of a gray ear. If they give her up, she flees and will not come to their aid. If they stay silent or lie, she will remember that too.
        </p>
        <p>
          Larethil has decided to have the prisoners executed at daybreak. Certain that they will never speak to anyone again, she gives her orders in front of them. A Breton rider in the pay of the Thalmor will post their portraits in the villages, with a reward. Soldiers disguised as merchants will then arrest anyone who comes to claim it, because Larethil will take that person for an accomplice of the characters.
        </p>

        <BookHeading>The Escape</BookHeading>
        <p>
          Shortly before dawn, the elves break camp and go to wait farther up the slope, within whistling distance. A single guard stays with the prisoners, under orders to kill them at sunrise and hide their bodies.
        </p>
        <p>
          If the party helped Fenn, he comes crawling back with his key. Failing that, S’rifa comes to pick the locks on the shackles, provided that she was traveling with the characters and that they did not give her up. A character who is still free can also do it.
        </p>
        <p>
          The lock squeaks. Ask each player how their character covers the noise or keeps the guard busy, for example by coughing or starting an argument. No roll is needed, and any reasonable idea succeeds.
        </p>
        <p>
          Once free, the characters can knock out the guard, recover their bags, and flee. Make it clear to the players that the dossier and the letter are out of reach, because Larethil is keeping them with her, surrounded by her soldiers.
        </p>
        <p>
          If no one comes to their aid, a character can open the shackles with a long thorn by succeeding on a DC 12 Lockpicking roll while the others keep the guard busy. On a failure, the lock opens, but the guard turns around and must be knocked out before he can whistle. If he raises the alarm, each character takes 1d6 damage from arrows and must abandon their weapons and bag.
        </p>

        <BookHeading>Development</BookHeading>
        <p>
          From up the slope, the elves spot the fugitives and chase them as far as the red stones, where Larethil orders her soldiers to stop. The sun is already shining on the field, and a shepherd is watching the troop from the other side of the border. Larethil has had plenty of time to memorize the characters’ faces, and their portraits will be good likenesses.
        </p>
        <p>
          The party then crosses the field and the narrows unhindered. If it had not yet met Fenn, it finds him now: play area 4 without soldiers and without changing Distance. Treating him no longer carries any risk. The characters reach the sheltered hollow (area 6) in broad daylight, and you do not need to read its introductory text.
        </p>
      </BookSection>

      <BookSection title="6. The Sheltered Hollow">
        <p>
          Behind the cliff, a hollow protected from the wind gives the characters their first moment of respite. Read or paraphrase the following text.
        </p>
        <ALire>
          <p>
            A whistle echoes behind the cliff. The answer comes from very far away. No other signal follows, and birdsong rises from the rocks.
          </p>
          <p>
            Dawn slowly whitens the sky, then tints it pink. Between the clouds, the two moons are fading, one large and red, the other small and white. The light reveals your muddy clothes and scratched faces.
          </p>
        </ALire>
        <p>
          The characters can rest and talk. Ask the players who keeps watch and who falls asleep, then invite each of them to ask a question of their neighbor’s character. S’rifa takes advantage of the stop to pick the locks on any remaining shackles. In her absence, the shackles will have to be hidden under sleeves until the party reaches the village forge.
        </p>

        <BookHeading>Examining the Dossier</BookHeading>
        <p>
          If the party still has the dossier, it can finally study it. The case contains the list of machines bought at great expense and delivered near Alinor, the capital of the High Elves, along with the map of a ruin called the Hollow Brass, covered in indecipherable annotations. The third document is an order from Vaelion Sul, which condemns to death anyone who has read the other two.
        </p>
        <p>
          The characters now understand why they are being hunted, though the purpose of these machines remains a mystery to them. The machines are intended for the Numidium, a metal giant capable of leveling a city. Say nothing about this to the players, who will discover it in scenario 10. If Ammar is present, he is having too much trouble breathing to talk for long, and he promises to explain everything in the village once he has been treated.
        </p>

        <BookHeading>S’rifa’s Copy</BookHeading>
        <p>
          Play this scene if the party does not have the dossier and S’rifa is still with them. She carries a copy of the map, sewn into the lining of her jacket. She would like to show it to the characters, but fears being betrayed once again. A character who succeeds on a DC 12 Perception roll notices that she keeps touching the same seam.
        </p>
        <p>
          With a little prompting, S’rifa takes out the copy and tells her story. Three weeks earlier, before her arrest, she opened the case at the fort and copied the map, convinced that it led to a treasure. Then she glued the seal back on. She also summarizes the other two documents: the list of machines and the execution order signed by Vaelion Sul.
        </p>
        <p>
          She hands the map over to the characters if they promise, out loud, to do her a favor later. She does not yet know what it will be. Write down this promise, which S’rifa will remind them of in scenario 8. If they refuse or notice nothing, they can obtain the copy at the inn in scenario 3.
        </p>

        <RuleBox title="The Moons of the Khajiit" label="Legend">
          <p>
            If S’rifa is present, she can tell this legend of her people as she watches the moons fade. Otherwise, save it for another occasion.
          </p>
          <p>
            The Khajiit call the large moon Jode and the small one Jone. At birth, all their children look alike and fit in two hands, but the position of the moons has already decided their adult form. Some grow larger than a horse. S’rifa’s sister stayed the size of a cat, and used to sleep in one of their father’s boots without anyone daring to turn her out.
          </p>
        </RuleBox>
      </BookSection>

      <Adversaires
        liste={[
          { nom: 'Thalmor Veteran', nombre: '1', sante: 12, garde: 12, attaque: 13, degats: '1d8', note: 'Whistles in the first round. Two scouts join him in the fourth.' },
          { nom: 'Thalmor Scout', nombre: '2, or 3 with five players', sante: 8, garde: 11, attaque: 11, degats: '1d6', note: 'Tries to capture opponents. Flees at half Health.' },
          { nom: 'Imperial Soldier', nombre: '4, unless Varo is an ally', sante: 8, garde: 11, attaque: 11, degats: '1d6', note: 'Does not cross the border. Surrenders as soon as one of the four is defeated. Decius uses the same profile.' }
        ]}
      />

      <BookSection title="Conclusion">
        <p>
          Hunger and thirst eventually drive the characters back onto the road. Read or paraphrase the following text.
        </p>
        <ALire>
          <p>
            The sun clears the cliff and warms the stones. A path runs down among yellow hills, under the gaze of a goat perched on a rock. On the horizon, a pale band heralds the desert.
          </p>
          <p>
            Farther down, the path curves around a knoll. A thin thread of smoke rises behind it, straight up into the still air.
          </p>
        </ALire>
        <p>
          The smoke comes from Leanwell. If S’rifa is present, she goes ahead to make sure that no one is waiting for the party there. She advises the characters to give her a bit of a head start, to ask for the Leaky Bucket inn, and to make up names for themselves, because the villagers question every newcomer.
        </p>
        <p>
          In her absence, Fenn tells them about the village and the inn, and Ammar recommends that they hide their identities. If the characters are alone, point out the smoke and ask each player what name their character will give.
        </p>
        <p>
          If the party did not overhear Larethil’s conversation and someone asks S’rifa what the elves are going to do, she supposes that they will send someone out of armor. She knows nothing more. Only characters who heard Larethil’s orders can prepare for the arrival of the false merchants. Otherwise, say nothing about it to the players.
        </p>
        <p>
          The scenario ends when each player has chosen a false name. The next one begins a little less than an hour later, at the entrance to the village, in front of a watchman armed with a spear.
        </p>

        <RuleBox title="A Boot Print" label="Strange event">
          <p>
            A character of your choice notices an old boot print on the path, hardened in the earth. It matches the sole of their own boot exactly, down to the missing nail in the heel. Yet they have never been here before.
          </p>
          <p>
            Like the vision of the fort in scenario 1, this phenomenon is caused by the Numidium, which offers a glimpse of the world as it might have been each time it is activated. In that world, the character has already walked this path. Do not explain this to the players, who will learn the reason in scenario 10.
          </p>
        </RuleBox>

        <BookHeading>Advancement</BookHeading>
        <p>
          Each character gains +1 in one skill they used during this scenario.
        </p>

        <BookHeading>Consequences</BookHeading>
        <p>
          Write down the final Distance. In scenario 3, it determines how much time the party has before the false merchants arrive, measured in half-hour segments. The following table shows how the other events affect the rest of the campaign.
        </p>
        <Bilan
          lignes={[
            { fait: 'The final Distance is 5.', change: 'The soldiers have lost track of the party, which has six segments in the village.', quand: 'Scenario 3' },
            { fait: 'The final Distance is 3 or 4.', change: 'The scouts know which direction the party took. It has five segments in the village.', quand: 'Scenario 3' },
            { fait: 'The final Distance is 1 or 2, or the party was captured.', change: 'The High Elves know where the party is going. It has four segments in the village.', quand: 'Scenario 3' },
            { fait: 'Fenn is with the party.', change: 'Keld, the village watchman, has known him since childhood and lets the characters in. Their first Speech roll in Leanwell gains a +2 bonus.', quand: 'Scenario 3' },
            { fait: 'Fenn was abandoned to the High Elves, or the party was captured.', change: 'The portraits on the wanted posters are good likenesses, and the Thalmor recognize the characters more easily in the city.', quand: 'Scenarios 3 and 4' },
            { fait: 'The party has an elven cloak.', change: 'The blacksmith Hadring trades it for one weapon and one suit of light armor per character.', quand: 'Scenario 3' },
            { fait: 'The party kept the dossier.', change: 'It has the map of the ruin and proof of the Thalmor’s secret purchases.', quand: 'Scenarios 3 and 4' },
            { fait: 'S’rifa gave her copy to the party.', change: 'It has the map, without proof of the purchases, and owes S’rifa a favor.', quand: 'Act II and scenario 8' },
            { fait: 'Fenn was used as bait, or S’rifa was given up to Larethil.', change: 'S’rifa falls out with the party. She goes to the village alone and sells her copy of the map to Riven Sloane, a forger.', quand: 'Scenario 3' },
            { fait: 'The party has neither the dossier nor the copy.', change: 'It can obtain the copy of the map at the inn.', quand: 'Scenario 3' },
            { fait: 'Ammar is with the party at dawn.', change: 'Once treated, he tells them the whole story and gives the names of two people who can read the map.', quand: 'Scenario 3' },
            { fait: 'Ammar was recaptured during the night.', change: 'The party has half of a small bone stick, which a friend of Ammar’s will recognize in the city.', quand: 'Scenarios 3 and 4' },
            { fait: 'Larethil confiscated Varo’s letter.', change: 'The party loses the +2 bonus the letter gave when dealing with Councilor Daro or Legate Serena.', quand: 'Scenario 8' }
          ]}
        />
      </BookSection>
    </ScenarioPage>
  )
}
