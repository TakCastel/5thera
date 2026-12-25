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
          This scenario covers the characters’ flight after their escape from Fort Breakstone. Pursued through the night by Thalmor soldiers, they must cross the border into Hammerfell, then hold on to their lead until sunrise. Leanwell, the first village in the province, is a short walk beyond.
        </p>
        <p>
          Dawn is four hours away. Along the way, the party finds Fenn, a young wounded soldier, and must decide whether to take the time to help him. Being captured does not end the campaign: the characters lose their documents and attempt to escape in the early morning.
        </p>

        <BookHeading>Background</BookHeading>
        <p>
          Justiciar <Pnj slug="justiciar-larethil">Larethil</Pnj>, who led the attack on the fort, is conducting the pursuit in person. She came to recover the dossier, the three documents stolen by the bookkeeper <Pnj slug="ammar-al-rihad">Ammar al-Rihad</Pnj>, which prove that the Thalmor are secretly buying ancient machines. Depending on the outcome of scenario 1, the dossier is either in her possession or in the characters’.
        </p>
        <p>
          In both cases, Larethil has changed her orders. Before eliminating the witnesses, she wants to learn what they have read and whom they have told. Her soldiers are therefore trying to take the characters alive.
        </p>
        <p>
          Hammerfell is the province of the Redguards. When the Empire made peace with the High Elves some sixty years ago, the Redguards rejected the treaty and fought on alone for five years, until they drove the invaders out. Their hatred still runs deep, and an elven troop seen on their land in daylight would risk being slaughtered. Larethil is willing to cross the border in the dark, but she will have to withdraw before dawn.
        </p>
      </BookSection>

      <BookSection title="Running the Adventure">
        <p>
          Refer to your notes from scenario 1. You need to know which way the party left the fort, who is traveling with them, who has the dossier, and whether <Pnj slug="captain-rorik-varo">Captain Varo</Pnj>, the commander of the fort, believes the characters are innocent.
        </p>
        <p>
          The route leads west. It takes two hours to reach the border (area 2), then one hour to cross a field of tall grass (areas 3 and 4). Beyond the field stands a cliff that can be crossed on foot only through a tight passage, the narrows (area 5). On the other side, a hollow sheltered from the wind offers a place to wait for daylight (area 6).
        </p>
        <Plan id="act-i/the-pursuit" cle="collines" />

        <RuleBox title="Distance" label="Rule">
          <p>
            Distance measures the party’s lead over its pursuers, from 0 to 5. Write its value on a sheet that everyone can see and adjust it as you play. The soldiers communicate by whistle, and you can signal changes in Distance by describing whistles that sound closer or farther away.
          </p>
          <ul className="mb-4 list-disc space-y-2 pl-6">
            <li><strong>Starting value.</strong> Distance is 2 if the party left by the ramparts, or 3 if it used the sewer or the north door. Add 1 if Varo believes the characters are innocent, because he has sent his men down a false trail.</li>
            <li><strong>Maximum.</strong> Distance cannot exceed 4 before the narrows (area 5), where it can reach 5. Until then, each point gained above 4 is lost, but restores 1d6 Health to each character.</li>
            <li><strong>Distance 0.</strong> The pursuers catch up with the party immediately. Go to “If the Soldiers Catch the Party,” a section you should read before the game.</li>
          </ul>
        </RuleBox>
        <RuleBox title="Successes and Failures" label="Rule">
          <p>
            Unless otherwise noted, a single player makes each roll on behalf of the party. A roll is a failure only if it misses the DC by 5 or more. If it misses by 1 to 4, the action succeeds, but Distance does not increase and the party suffers a minor complication, such as a boot lost in the mud. See <Link href="/regles">the rules</Link> for details.
          </p>
        </RuleBox>
        <RuleBox title="Advantages and Hindrances" label="Rule">
          <p>
            If S’rifa is with the characters, she can give them a +2 bonus on one roll, once during the night and at their request. The map of the hills stolen from Varo gives a +2 bonus on the first roll of the scenario (area 1). These two bonuses do not stack.
          </p>
          <p>
            The party takes a -2 penalty on Athletics rolls as long as any of its members is wearing shackles or supporting Ammar. This penalty never exceeds -2 in total. S’rifa can pick the locks on the shackles, but she needs ten minutes per person, time the party does not have before dawn.
          </p>
        </RuleBox>

        <BookHeading>The Party’s Companions</BookHeading>
        <p>
          <Pnj slug="srifa">S’rifa</Pnj>, the Khajiit smuggler from the dungeon, is present if she escaped with the characters. She has often crossed these hills at night with her goods and wants to reach Leanwell as quickly as possible.
        </p>
        <p>
          Ammar is present if the party freed him. With two broken ribs, he has to lean on someone to walk. He refuses to be carried and apologizes for slowing everyone down.
        </p>
        <p>
          Quintus, the young wounded soldier, and <Pnj slug="warden-brolin">Brolin</Pnj>, the jailer, leave the party at the start of the night. Quintus wants to join his parents in the valley, on the Imperial side of the border. Brolin offers to escort him in order to get away from S’rifa, whom he reported, and heads in the same direction if he is alone. The High Elves do not search the valley, and both men arrive safe and sound.
        </p>
      </BookSection>

      <BookSection title="1. The Descent">
        <p>
          The scenario begins where the previous one ended, behind the rocks near the fort. Read or paraphrase the following text.
        </p>
        <ALire>
          <p>
            The burning fort turns the clouds orange. The rain has stopped. On the slope, a column of torches is moving in your direction. A whistle sounds, a second one answers, and the column splits into three groups.
          </p>
          <p>
            Three routes lead down into the darkness. To the left runs a rocky ridge, completely exposed. In the center, a gully disappears beneath the brambles. To the right, the pale sand of a dry riverbed winds away in broad curves.
          </p>
        </ALire>
        <Plan id="act-i/the-pursuit" cle="chemins" />
        <p>
          Remind the players of their goal: to cross into Hammerfell and stay ahead until sunrise, which will force the High Elves to withdraw. All three routes lead to the border (area 2), and the party must choose one. S’rifa describes the advantages and dangers of each, and recommends the gully if asked for her opinion. If she is absent, provide this information yourself.
        </p>

        <BookHeading>The Ridge</BookHeading>
        <p>
          The ridge is the fastest route and the most exposed. Following it requires a DC 12 Athletics roll. On a success, Distance increases by 2. On a failure, an arrow deals 1d8 damage to the character at the rear and Distance decreases by 1. Whatever the result, the soldiers glimpse the party’s silhouettes and know where to concentrate their search: the DC to hide in the tall grass (area 3) rises from 12 to 13.
        </p>

        <BookHeading>The Gully</BookHeading>
        <p>
          The gully conceals the characters, but its thorns slow them down. Getting through it unnoticed requires a DC 12 Stealth roll. On a success, Distance increases by 1, and halfway along the party hears Larethil talking with her spy on a rock overhead. Go to “Larethil’s Conversation” (area 3). On a failure, a bank of earth gives way and one of the characters’ bags is left hanging in the brambles, where the soldiers find it. Distance decreases by 1.
        </p>

        <BookHeading>The Dry Riverbed</BookHeading>
        <p>
          The ground here is flat and the sand muffles footsteps, but it is a long detour. Following the riverbed requires a DC 10 Survival roll. On a success, Distance increases by 1. On a failure, the party turns into a dead-end branch and has to retrace its steps, which decreases Distance by 1. In either case, the time spent on this route deprives the characters of the ten-minute rest that normally follows a fight, and this lasts until dawn.
        </p>
      </BookSection>

      <BookSection title="2. The Red Stones">
        <p>
          A long row of stones painted red marks the border between the Empire and Hammerfell. Each bears the name of a Redguard killed in the war against the High Elves. Families from the nearby villages repaint them every spring and say that their dead keep watch over the mountain.
        </p>
        <p>
          Someone catches up with the party shortly before it reaches the stones. If Varo believes the characters are guilty or never met them, they are confronted by his soldiers: play “Varo’s Soldiers.” If he believes they are innocent, play “The Thalmor Scouts.”
        </p>

        <BookHeading>Varo’s Soldiers</BookHeading>
        <p>
          Four exhausted Imperial soldiers come running down the slope behind the party. Their leader, Corporal Decius, found the body of his friend Marcus on the dungeon stairs, near the open cells. He accuses the escapees of killing him and demands that they follow him back to the fort. “You killed Marcus! He brought you your meals. What did he ever do to you?”
        </p>
        <p>
          Marcus was killed by the elven battlemage, and the bluish burn on his chest is the proof. Decius saw it without understanding what had caused it. Give the players time to remember this detail before you remind them of it.
        </p>
        <p>
          A character can convince Decius by succeeding on a DC 12 Speech roll. No roll is required if a player mentions the burn. The corporal then turns back with his men to attack the High Elves, and the resulting fight increases Distance by 1. On a failure, his shouting attracts the pursuers. Distance decreases by 1 and the party has to take refuge in Hammerfell.
        </p>
        <p>
          The characters can also run for the stones, without a roll and without changing Distance. Imperial soldiers are not permitted to enter Hammerfell, and Decius stops at the border, vowing to find them again.
        </p>
        <p>
          If they choose to fight, the noise reaches the High Elves and Distance decreases by 1. The four men surrender as soon as one of them is defeated.
        </p>

        <BookHeading>The Thalmor Scouts</BookHeading>
        <p>
          Varo has kept his men away, but two elven scouts have moved ahead of their troop to look for the fugitives’ tracks. They are approaching and have not yet seen the characters, and the border will not stop them. Warn the players that if they make a run for it, the scouts will raise the alarm, which will decrease Distance by 1.
        </p>
        <p>
          Drawing them off in another direction requires a DC 10 Athletics, Stealth, or Illusion roll, depending on the method used: a stone thrown into the distance, a false trail, or a magical sound. On a success, Distance increases by 1. On a failure, one of the scouts discovers the hiding place and blows his whistle, and Distance decreases by 1.
        </p>
        <p>
          The party can also ambush them. The time spent fighting decreases Distance by 1, but one of the scouts wears a valuable elven cloak, which the blacksmith in Leanwell will accept in exchange for weapons. If Distance is 1, warn the players that the rest of the troop will catch up with them right after the fight.
        </p>
      </BookSection>

      <BookSection title="3. The Tall Grass">
        <p>
          The party is now in Hammerfell, and dawn is two hours away. Larethil has divided her soldiers into two lines, which are searching the field as they walk toward each other.
        </p>
        <ALire>
          <p>
            A field of wet, waist-high grass stretches out before you. All at once, the crickets fall silent. To your left, five torches flare up at the edge of the field. To your right, five more light up opposite them.
          </p>
          <p>
            The two lines advance slowly. Now and then a torch dips toward the ground, then rises again. The rustle of grass being parted with sword points draws nearer on both sides.
          </p>
        </ALire>
        <Plan id="act-i/the-pursuit" cle="herbes" />
        <p>
          The characters are surrounded and can no longer outrun their pursuers. Make it clear to the players that ten soldiers accompanied by Larethil are more than they can handle.
        </p>

        <BookHeading>Hiding</BookHeading>
        <p>
          Ask each player where their character hides, then call for a DC 12 group roll using Stealth or Survival, or DC 13 if the party came by the ridge. A character who distracts the soldiers, with a pebble or a spell for example, gives a +2 bonus to a companion of their choice.
        </p>
        <p>
          Each player rolls. If at least half the characters succeed, the soldiers pass by without seeing them and Distance increases by 1. Otherwise, also count as successes any rolls that missed by 1 to 4. If this brings the total to half the party, no one is discovered, but Distance does not change.
        </p>
        <p>
          If the group roll still fails, a scout steps on a character’s hand. The party has two rounds to knock him out. After that, the scout raises the alarm and Distance decreases by 1.
        </p>

        <BookHeading>Following Larethil</BookHeading>
        <p>
          Larethil crosses the field at an unhurried pace, accompanied by her spy. The characters can crawl behind her to listen to their conversation, which replaces the group roll and requires no roll of its own. This detour decreases Distance by 1. If it is already 1, warn the players that the soldiers will catch up with them immediately afterward.
        </p>

        <BookHeading>Larethil’s Conversation</BookHeading>
        <p>
          The characters can overhear this conversation in the gully (area 1) or in the tall grass. Larethil is giving instructions to <Pnj slug="operative-elyndor">Elyndor</Pnj>, the Thalmor spy from the fort, a former actor who enjoys disguises. If he died in scenario 1, an officer takes his place.
        </p>
        <p>
          A rider will leave before dawn to put up wanted posters in the nearby villages. He is a Breton in the pay of the Thalmor, whose presence will not worry anyone in Hammerfell. Larethil forbids any mention of the Thalmor on the posters, because the Redguards would tear them down. If no one turns in the fugitives, Elyndor will go and capture them with two men, all three disguised as merchants. He is delighted with the role and has already decided to pass himself off as a cloth merchant, a detail to omit if an officer has replaced him. Larethil reminds him that she wants to question the witnesses before they die.
        </p>
        <p>
          What follows depends on the events of scenario 1. If Larethil recovered the dossier, she has noticed that its seal was broken and glued back on, and she orders Elyndor to find the copy that was made of it. S’rifa is the one who made it: if she is present, she pulls her jacket tighter but admits nothing. If Larethil still does not have the dossier, she insists that it be brought to her unread.
        </p>
        <p>
          If Elyndor met the characters at the fort, he describes their faces so precisely that Larethil is surprised. He claims to have observed them from a distance. If he negotiated with them, he does not tell her. In that case, the characters can use this lie against him in scenario 3.
        </p>
        <p>
          In the tall grass only, Elyndor finally asks who will tell the archmage that witnesses have escaped. Larethil replies that she will do it herself, and her fear shows. “Vaelion Sul never raises his voice. That is exactly what worries me.” Archmage Vaelion Sul is the main villain of the campaign.
        </p>
        <p>
          If the party already heard the conversation in the gully, do not repeat it. Larethil simply passes within three feet of the hidden characters. If they decide to follow her anyway, they hear only the exchange about Vaelion Sul.
        </p>
      </BookSection>

      <BookSection title="4. The Thornbush">
        <p>
          The two lines of soldiers pass each other, then move off toward the edges of the field. When the party sets out again, read or paraphrase the following text.
        </p>
        <ALire>
          <p>
            A dense thornbush rises from the middle of the grass. Rapid breathing comes from inside it. Among the branches hides a skinny boy, his face covered in scratches, wearing an Imperial soldier’s tunic that is far too big for him.
          </p>
          <p>
            His left foot is bent at an unnatural angle. He stifles his moans against his fist and curls up as you approach. A small key gleams in his other hand.
          </p>
        </ALire>
        <p>
          Fenn, who is seventeen, comes from Leanwell. He enlisted in the Imperial army in the spring for the pay and was assigned to the garrison at Fort Breakstone. There he befriended a prisoner, the man with the mutilated ear whom the characters saw in the dungeon. During the attack, he tried to free him, but took the spare key to the shackles by mistake. At the top of the stairs, he lost his nerve and ran.
        </p>
        <p>
          When he notices the shackle marks on the characters’ wrists, Fenn recognizes them. “You were in the dungeon! What about the big man, the one with the ruined ear? Did he get out?” They can tell him the truth or lie. He relaxes if he learns that his friend is free. If he learns that his friend was left behind, he admits with shame that he did no better.
        </p>
        <p>
          A whistle then sounds two hundred paces away, and one of the lines of torches turns back toward the bush. Tell the players what their choice will entail: treating Fenn’s ankle will take several minutes and may make him cry out, while leaving at once with his key will increase Distance by 1. Let them discuss it, and bring the torches closer if they take too long.
        </p>

        <BookHeading>Helping Fenn</BookHeading>
        <p>
          Setting the ankle requires a DC 10 Restoration or Survival roll. On a failure, Fenn lets out a scream that attracts the soldiers, and Distance decreases by 1. In either case, he can walk again. He unlocks the shackles of all the characters, then guides them to the narrows (area 5). The people of Leanwell will be grateful to those who bring him home.
        </p>

        <BookHeading>Abandoning Fenn</BookHeading>
        <p>
          If the characters take the key and leave despite his pleas, they remove their shackles as they walk and Distance increases by 1. If they let him keep the key, Distance does not change. However well hidden he is, Fenn is found, because this time the returning line of soldiers searches every bush. Terrified, he describes the characters to them, and the portraits on the wanted posters will be good likenesses.
        </p>
        <p>
          The characters can also use Fenn as bait. Do not suggest this possibility to the players. If they make him cry out, all the soldiers converge on him and Distance increases by 2. Fenn then describes the characters, with the same consequences for their portraits. S’rifa, who was once handed over to soldiers herself, leaves the party without a word and holds a grudge.
        </p>
      </BookSection>

      <BookSection title="5. The Narrows">
        <p>
          The party reaches the cliff an hour before dawn. Two large rocks leaning toward each other frame the entrance to the narrows, a passage twenty paces long that can only be crossed in single file. A boulder the size of a cart is balanced precariously above the opening. Next to it, a ruined watchtower offers a clear view of the field and of the torches coming up it.
        </p>
        <Plan id="act-i/the-pursuit" cle="goulet" />
        <p>
          A road goes around the cliff to the north. A rider can cover it in two hours at a gallop, but it takes a troop on foot all morning. If the characters delay the High Elves here, the sun will rise before their pursuers can reach the other side. If S’rifa is present, she points out the boulder, which she has been running under for ten years.
        </p>

        <BookHeading>Delaying the Pursuers</BookHeading>
        <p>
          The party chooses a single plan and makes a single DC 12 roll. On a success, Distance increases by 2. On a failure, it decreases by 1 and the character carrying out the plan takes 1d6 damage. The following three plans are the most obvious. Use the same DC and the same effects for any other good idea the players have.
        </p>
        <p>
          <strong>Bringing down the boulder (Athletics).</strong> While the others enter the passage, one character climbs the rocks and pushes the boulder, which blocks the entrance behind them. On a failure, the boulder comes loose too soon, knocks the character down, and rolls to the bottom of the slope.
        </p>
        <p>
          <strong>Leaving a false trail (Survival).</strong> A character leaves tracks along the foot of the cliff, then walks back on the stones. The soldiers follow the tracks north. On a failure, the character slips on the loose rock and the noise of the fall gives away their position.
        </p>
        <p>
          <strong>Creating false fugitives (Illusion).</strong> Magical silhouettes flee along a nearby ridge and lead the soldiers after them. On a failure, the illusion fades too quickly and an archer wounds the caster.
        </p>

        <BookHeading>Defending the Entrance</BookHeading>
        <p>
          A Thalmor Veteran has gotten ahead of his troop. A volunteer can fight him one on one at the entrance while the others prepare their plan. If the volunteer holds out for three rounds, the roll for the plan gains a +2 bonus. If they drop to 0 Health, their companions drag them to safety: they survive, but take a Wound.
        </p>

        <BookHeading>Leaving the Narrows</BookHeading>
        <p>
          Whatever the outcome of the plan, the party has time to get through the passage. If Distance is at least 1, the pursuit is over and the characters reach the sheltered hollow (area 6). If it is 0, play the following section.
        </p>
      </BookSection>

      <BookSection title="If the Soldiers Catch the Party">
        <p>
          This encounter takes place as soon as Distance drops to 0, wherever the characters are. A Thalmor Veteran attacks them with two scouts, or three if there are five players. He whistles for reinforcements in the first round, and two more scouts arrive in the fourth round.
        </p>
        <p>
          The attackers carry ropes and try to restrain their opponents without killing them. Describe this clearly, so that the players understand that Larethil wants them alive.
        </p>
        <p>
          To win, the characters must defeat their opponents within three rounds, before the reinforcements arrive. They can then take an elven cloak, which the blacksmith in Leanwell will trade for weapons. They can also escape by succeeding on a DC 13 group roll using Athletics or Stealth. On a failure, the fight resumes, and they can try again the following round.
        </p>
        <p>
          After a victory or an escape, Distance becomes 2. Return to the scene that was interrupted without having the players repeat the failed roll. If the characters are defeated or surrender, go to “If the Party Is Captured.”
        </p>
      </BookSection>

      <BookSection title="If the Party Is Captured">
        <p>
          This section replaces the rest of the night if the characters were defeated or surrendered. All of them survive. The High Elves take them back to the Imperial side of the red stones and put them in chains. S’rifa and Fenn, if they were with the party, hid in the grass at the first sign of trouble.
        </p>
        <p>
          Larethil searches their bags herself. She confiscates the dossier, along with the letter in which Councilor Daro ordered Varo to hide Ammar. These documents are permanently lost.
        </p>
        <p>
          If Ammar is captured, two soldiers take him away to a ship waiting on the coast. As he passes the characters, he drops half of a small bone stick near them. A friend of his in the city has the other half. If the party already had this item from scenario 1, the soldier who searches them lets them keep it, thinking it worthless.
        </p>

        <BookHeading>The Interrogation</BookHeading>
        <p>
          Larethil knows that someone looked through the dossier at the fort, and she wants to know who. Since the characters shared the dungeon with the other prisoners, she asks them to give her a name. In return, she promises that no one will touch them before dawn. If they refuse, she gives them until then to think it over. She always keeps her word to the letter, and if a player asks what will happen after that, she merely compliments them on their attention to detail.
        </p>
        <p>
          The culprit is S’rifa. If she was traveling with the party, she is listening, crouched in the grass ten paces away. Tell the players that they can see the tip of a gray ear before you let them answer. If they give her up, she flees and will not come to their aid. If they stay silent or lie, she will remember that too.
        </p>
        <p>
          Larethil has decided to have the prisoners executed at sunrise. Convinced that they will never speak to anyone, she gives her orders in front of them. A Breton rider in the pay of the Thalmor will post their portraits in the villages, with a reward. Soldiers disguised as merchants will then arrest anyone who comes to claim it, because she suspects that these people will be accomplices.
        </p>

        <BookHeading>The Escape</BookHeading>
        <p>
          Shortly before dawn, the High Elves break camp and go to wait farther up the slope, within whistling distance. A single guard stays with the prisoners, under orders to kill them at sunrise and hide their bodies. If the party helped Fenn, he now crawls back with his key. Otherwise, S’rifa comes to pick the locks on the shackles, provided that she was traveling with the characters and they did not give her up. A character who avoided capture can also do it.
        </p>
        <p>
          The lock squeaks. Ask each player how their character covers the noise or keeps the guard busy, for example by coughing or starting an argument. No roll is required, and any reasonable idea succeeds. Once free, the characters can knock out the guard, recover their bags, and flee. Make it clear to the players that the dossier and the letter are out of reach, because Larethil is keeping them with her among her soldiers.
        </p>
        <p>
          If no one comes to help them, a character can open the shackles with a long thorn by succeeding on a DC 12 Lockpicking roll while the others occupy the guard in the same way. On a failure, the lock opens, but the guard turns around and must be knocked out before he can whistle. If he raises the alarm, each character takes 1d6 damage from arrows and must abandon their weapons and bag.
        </p>

        <BookHeading>Development</BookHeading>
        <p>
          From up the slope, the High Elves spot the fugitives and chase them as far as the red stones, where Larethil orders them to stop. Sunlight has already reached the field, and a shepherd is watching the troop from the other side of the border. Larethil has had time to memorize the characters’ faces, and their portraits will be good likenesses.
        </p>
        <p>
          The party then crosses the field and the narrows unhindered. If it had not yet met Fenn, it finds him now: play area 4 without soldiers and without changing Distance. Treating him no longer carries any risk. The characters reach the sheltered hollow (area 6) in broad daylight, so do not read its introductory text.
        </p>
      </BookSection>

      <BookSection title="6. The Sheltered Hollow">
        <p>
          Behind the cliff, a hollow protected from the wind gives the characters their first moment of respite. Read or paraphrase the following text.
        </p>
        <ALire>
          <p>
            A whistle echoes behind the cliff. The answer comes from very far away. No other signal follows, and a bird begins to sing among the rocks.
          </p>
          <p>
            Dawn slowly whitens the sky, then tints it pink. Between the clouds, the two moons are fading, one large and red, the other small and white. The light reveals muddy clothes and scratched faces.
          </p>
        </ALire>
        <p>
          The characters can rest and talk. Ask the players who keeps watch and who falls asleep, then invite each of them to ask a question of the character of the player beside them. S’rifa uses the stop to pick the locks on any remaining shackles. If she is absent, the characters must hide them under their sleeves until they reach the village forge.
        </p>

        <BookHeading>Examining the Dossier</BookHeading>
        <p>
          If the party still has the dossier, it can study it. The case contains the list of machines bought at great expense and delivered near Alinor, the capital of the High Elves; the map of a ruin called the Hollow Brass, covered in annotations that the characters cannot decipher; and an order from Vaelion Sul condemning to death anyone who has read these documents.
        </p>
        <p>
          The characters now understand why they are being hunted. They do not yet know that the machines are being used to rebuild the Numidium, a metal giant capable of leveling a city. Do not reveal this to them, as they will discover it in scenario 10. If Ammar is present, he is having too much trouble breathing to talk for long, and he promises to explain everything in the village once he has been treated.
        </p>

        <BookHeading>S’rifa’s Copy</BookHeading>
        <p>
          Play this scene if the party does not have the dossier and S’rifa is still with them. She carries a copy of the map in the lining of her jacket. She would like to show it to the characters, but fears being betrayed. A character who succeeds on a DC 12 Perception roll notices that she keeps touching the same seam.
        </p>
        <p>
          When pressed a little, S’rifa takes out the copy and tells her story. Three weeks ago, before her arrest, she opened the case at the fort, copied the map in the hope that it led to a treasure, then glued the seal back on. She also summarizes the other two documents: the list of machines and the execution order signed by Vaelion Sul.
        </p>
        <p>
          She gives the characters the map if they promise aloud to do her a favor later. She does not yet know what it will be. Write down this promise, which S’rifa will remind them of in scenario 8. If they refuse or notice nothing, they can obtain the copy at the inn in scenario 3.
        </p>

        <RuleBox title="The Moons of the Khajiit" label="Legend">
          <p>
            If S’rifa is present, she can tell this legend of her people as she watches the moons fade. Otherwise, save it for another occasion.
          </p>
          <p>
            The Khajiit call the large moon Jode and the small one Jone. At birth, all their children look alike and fit in two cupped hands, but the position of the moons has already decided what form they will take as adults. Some grow larger than a horse. S’rifa’s sister stayed the size of a cat, and used to sleep in one of their father’s boots, where no one dared disturb her.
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
        <p>Hunger and thirst soon push the characters to move on. Read or paraphrase the following text.</p>
        <ALire>
          <p>
            The sun clears the cliff and warms the stones. A path runs down among yellow hills, under the gaze of a goat perched on a rock. On the horizon, a pale band marks the edge of the desert.
          </p>
          <p>
            Farther down, the path curves around a knoll. Behind it, a thin thread of smoke rises straight up into the still air.
          </p>
        </ALire>
        <p>
          The smoke comes from Leanwell. If S’rifa is present, she goes ahead to make sure that no one is waiting for the party there. She advises the characters to give her a head start, to ask for the Leaky Bucket inn, and to make up names for themselves, because the villagers question every newcomer. If she is absent, Fenn tells them about the village and the inn, and Ammar recommends that they hide their identities. If they are alone, point out the smoke and ask the players what names their characters will give.
        </p>
        <p>
          If the party did not overhear Larethil’s conversation and asks S’rifa about the High Elves, she thinks that they will send someone out of armor, but she knows nothing more. Only characters who heard Larethil’s orders can prepare for the arrival of the false merchants. Otherwise, say nothing about it to the players.
        </p>
        <p>
          The scenario ends when each player has chosen a false name. Scenario 3 begins a little less than an hour later, at the entrance to the village, in front of a watchman armed with a spear.
        </p>

        <RuleBox title="A Boot Print" label="Strange event">
          <p>
            A character of your choice notices an old footprint on the path, hardened in the dry earth. It matches the sole of their own boot exactly, down to the missing nail in the heel. Yet they have never been to this region.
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
