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

export const metadata: Metadata = { title: 'The Forge of the Stars' }

export default function Page() {
  return (
    <ScenarioPage id="act-iii/dawn-of-cyrodiil">
      <BookSection title="Introduction">
        <p>
          In the cellar of the bastion, the characters’ fortress in Cyrodiil, forty workers are restoring a flying ship built by the Dwemer. In a little over two weeks, this ship is due to carry the party to Masser, the great red moon, and to a machine capable of stopping the Numidium. This metal giant, unleashed on the Empire by the High Elves, comes to a halt whenever Masser lights the sky. But the new moon is approaching, and once Masser has disappeared from the sky, nothing will hold the giant back.
        </p>
        <p>
          The ship is missing three parts. The characters must retrieve them from an elven ruin, an abandoned library, and a marsh that the enemy is already searching. They choose the order of these expeditions. Each time they are away, a saboteur damages the ship, and they must unmask the culprit before departure.
        </p>
        <p>
          Meanwhile, an army sent by the Thalmor, the faction that rules the High Elves, is looking for the bastion. Every day spent investigating or rescuing innocent people brings it closer. Whatever happens, the ship will take off at the start of scenario 12. The party’s decisions determine what condition it is in.
        </p>

        <BookHeading>Background</BookHeading>
        <p>
          The saboteur is <Pnj slug="saboteur-lucan-meroval">Lucan Meroval</Pnj>, the parts inspector, hired a week before the scenario begins. His parents saw the High Elves burn the Imperial City during the Great War, some sixty years ago, and told him about that night throughout his childhood. He is convinced that the Empire will lose again and that a quick surrender will save thousands of lives.
        </p>
        <p>
          Lucan answers to <Pnj slug="agent-vaelor">Vaelor</Pnj>, the Thalmor spy who has been following the characters since scenario 4. If Vaelor is dead, a successor has taken over his name. The work site’s mail comes in with the deliveries, which Lucan receives. He opens the letters, copies them for the spy, and reseals them before taking them to the people they are addressed to. He offered to burn the ship, but Vaelor forbade it without telling him why.
        </p>
        <p>
          That order comes from Archmage <Pnj slug="archmage-vaelion-sul">Vaelion Sul</Pnj>, the main villain of the campaign, who also covets the machine on the moon. To use it, he needs the shard, the small crystal in the party’s possession. He therefore wants the characters to bring it to him on Masser, aboard a ship too badly damaged to make the return trip. The Thalmor generals know nothing of this plan and intend to destroy the ship, so Vaelor also has orders to delay their army. To avoid any confusion between the two names, always refer to them as “the spy” and “the archmage” when you talk to the players.
        </p>
        <p>
          Lucan is left-handed and hides it, because the notes he sends to Vaelor are written with his left hand and could be seized. In front of witnesses, he writes with his right hand, in perfectly upright script. When he is alone, he goes back to his left, and his letters slant to that side. Most of the clues in the scenario rest on this detail.
        </p>
      </BookSection>

      <BookSection title="Running the Adventure">
        <p>
          The party sets out from the bastion (scene 1), carries out its three expeditions in the order of its choice (scenes 2 to 4), and returns to the bastion after each one (scene 5). The saboteur can be accused at any time (scene 6). The ship’s final test (scene 7) and the eve of departure (scene 8) are played once all three parts have been collected.
        </p>

        <RuleBox title="The Army Clock" label="Rule">
          <p>
            Take the clock from scenario 10, a circle of eight segments that measures the approach of the enemy army, and keep the segments that are already marked. It has nine if the party kept the letter carried by the courier Livia, which made it possible to mislead the enemy. Each segment represents about two days. Always announce the cost of an action before the players decide.
          </p>
          <p>
            At the start of the scenario, clear 1 segment if the party still has at least two allies from scenario 8, and mark 1 if it has fallen out with the owner of the bastion.
          </p>
          <ul className="mb-4 list-disc space-y-2 pl-6">
            <li>The expedition to Vilverin costs 1 segment.</li>
            <li>The expedition to the library costs 1 segment.</li>
            <li>The expedition to Black Marsh costs 3 segments.</li>
            <li>Two days of rest, or a complete search of the work site, costs 1 segment.</li>
          </ul>
          <p>
            When the last segment is marked, the army surrounds the bastion. The ship immediately takes a fault, and it will have to take off under a hail of arrows. The spy Silene Noct has discovered a secret passage, through which the party can slip out at night and continue its expeditions. Don’t mark any more segments.
          </p>
          <p>
            If the Imperial fleet left to attack Alinor, the High Elves’ capital, in scenario 10, the enemy army has gone home to defend it. In that case, a full clock has no effect.
          </p>
        </RuleBox>

        <RuleBox title="The Ship’s Hull" label="Rule">
          <p>
            Hull measures how sound the ship is. It starts at 6, and each fault removes 1 point. It can’t drop below 2 before takeoff. The crossing in scenario 12 will damage the ship further, and it will need 2 points left on arrival to land without breaking up.
          </p>
          <p>
            Before you begin, remove 1 point for each of the following: the party won no allies in scenario 8, the stone from Anvil has been cracked since scenario 9, or workers left with the fleet in scenario 10.
          </p>
          <p>
            An act of sabotage that no one discovers causes a <strong>hidden fault</strong>. Record it without telling the players, who will learn of it only at takeoff.
          </p>
        </RuleBox>

        <RuleBox title="The Sabotage" label="Rule">
          <p>
            On each return to the bastion, one character can inspect the ship. Make their Perception roll in secret, against the DC given in scene 5. On a success, they discover the sabotage and a clue, and the workers repair the damage. If the roll misses, even by a single point, record a hidden fault. If it misses by 1 to 4, the character senses that something is wrong without being able to say what. If it misses by 5 or more, everything looks normal to them.
          </p>
          <p>
            Remind the players of this option, because the sabotage goes unnoticed if no one inspects the ship. The party can also spend 1 segment to search the whole work site, which reveals the sabotage and its clue without a roll. A character can give up an expedition to keep watch over the dry dock. One person can’t keep an eye on forty workers day and night, and the sabotage takes place in spite of them, but they gain a +2 bonus on the next inspection roll.
          </p>
          <p>
            The first inspection roll has a +2 bonus if the party took Vaelor’s satchel in scenario 10, because it contains a note written by the saboteur. It takes a -2 penalty if you had to forgo marking a third segment during that scenario, which means that the workers are exhausted.
          </p>
          <p>
            The sabotage ends as soon as Lucan has been captured, has died, or has fled.
          </p>
        </RuleBox>

        <RuleBox title="Successes and Failures" label="Rule">
          <p>
            Except for inspections, a roll is a failure only if it misses the DC by 5 or more. If it misses by 1 to 4, the action succeeds, but with a minor complication of your choice.
          </p>
        </RuleBox>

        <BookHeading>The Clues</BookHeading>
        <p>
          The following table lists every clue that points to Lucan. The players don’t need to find them all in order to accuse him.
        </p>
        <div className="table-wrap">
          <table className="stat-table">
            <thead>
              <tr>
                <th>Where</th>
                <th>Clue</th>
                <th>What It Reveals</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Vaelor’s satchel (scenario 10)</td>
                <td>An unsigned note, in letters that slant to the left, says that its author has been hired at the work site.</td>
                <td>The spy’s accomplice works at the bastion.</td>
              </tr>
              <tr>
                <td>The dry dock (scene 1)</td>
                <td>Lucan catches a falling hammer with his left hand.</td>
                <td>He is left-handed.</td>
              </tr>
              <tr>
                <td>The dry dock (scene 1)</td>
                <td>No one works in the dry dock without having been hired by Caeso.</td>
                <td>The saboteur is one of the workers.</td>
              </tr>
              <tr>
                <td>Vilverin (scene 2)</td>
                <td>The forged letter is written in a hand that slants to the left.</td>
                <td>Its author is left-handed and knew where the party was going.</td>
              </tr>
              <tr>
                <td>Black Marsh (scene 4)</td>
                <td>The tree speaks of a smiling man who holds his quill in the wrong hand.</td>
                <td>The traitor is friendly and left-handed.</td>
              </tr>
              <tr>
                <td>Conversation (scene 5)</td>
                <td>Lucan is the only one who asks where the party is going next.</td>
                <td>He is trying to learn its movements.</td>
              </tr>
              <tr>
                <td>First sabotage (scene 5)</td>
                <td>The file has been hung up the opposite way from the other tools.</td>
                <td>A left-handed person used it.</td>
              </tr>
              <tr>
                <td>Second sabotage (scene 5)</td>
                <td>The last line of the entry register is smeared to the point of being illegible.</td>
                <td>A left-handed person dragged their hand across the wet ink.</td>
              </tr>
              <tr>
                <td>Third sabotage (scene 5)</td>
                <td>The brushstroke starts from the right.</td>
                <td>A left-handed person painted the sign.</td>
              </tr>
              <tr>
                <td>Third return (scene 5)</td>
                <td>Lucan catches a rope with his left hand.</td>
                <td>He is left-handed.</td>
              </tr>
              <tr>
                <td>Helvion or Silene (scene 6)</td>
                <td>Tools have been put away backward for about ten days, and Caeso’s mail is opened before it reaches him.</td>
                <td>The traitor arrived recently. Lucan receives the mail with the deliveries.</td>
              </tr>
              <tr>
                <td>Crate labels (scene 6)</td>
                <td>Some of Lucan’s corrections slant to the left.</td>
                <td>The handwriting matches the forged letter.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </BookSection>

      <BookSection title="1. The Dry Dock">
        <p>
          The scenario begins four days after the council in scenario 10. The scholar Irius Quill sends for the characters from the vast cellar where the ship is being repaired, which everyone calls the dry dock. A single staircase leads down to it. As the characters descend, read or paraphrase the following text.
        </p>
        <ALire>
          <p>
            A smell of hot oil and burnt soup drifts up the stairs. Below, a ship hangs from heavy chains between two scaffolds. Cleaned of its mud, the hull has taken on the color of honey. Dozens of workers are hammering at it and calling to one another in three languages.
          </p>
          <p>
            A blue glow escapes from an open hatch in the middle of the deck, and the air around it smells of snow. On the far wall, someone has painted two moons. Below them, chalk marks count the days. The first four have been wiped away.
          </p>
        </ALire>
        <Plan id="act-iii/dawn-of-cyrodiil" cle="cale" />
        <p>
          The chalk marks show the days left before departure. The name Hope of Cyrodiil has just been painted on the hull. It was chosen by <Pnj slug="aide-caeso-vibius">Caeso Vibius</Pnj>, Legate Serena’s secretary, who had to enter one on a form. Caeso hires the workers, orders the provisions, and writes the work site’s letters. If the characters ask for guards, he has already posted two at the foot of the stairs, day and night. He assures them that no one works here without having been hired by him personally.
        </p>

        <BookHeading>The Three Parts</BookHeading>
        <p>
          <Pnj slug="mananaut-savant-irius-quill">Irius Quill</Pnj> is in charge of the work. He has spent twenty years studying the Mananauts, the lunar explorers of the old Empire, and the workers adore him because he thanks them for every nail they drive. Since the threatening letter in scenario 10, he has been afraid of spies. He therefore leads the characters below deck and closes the hatch before describing the three missing parts. He hands his plans to the nearest character.
        </p>
        <p>
          <strong>The clamp.</strong> This Dwemer ring closes around the heart of the ship and keeps it from heating up until it catches fire. The Empire has one in storage at Vilverin, and Caeso has written to the warden to announce the party’s visit.
        </p>
        <p>
          <strong>The star chart.</strong> The ship can’t find its way without it in the Void, the black expanse between the world and the moons. One still exists in an old library beneath the Imperial City.
        </p>
        <p>
          <strong>The ward glass.</strong> Six panes of this enchanted glass will hold the air in around the deck. The Synod, one of the Empire’s two great schools of magic, hid some in Black Marsh, three days’ travel away. Irius has mentioned this destination to no one but the characters.
        </p>
        <p>
          Lucan, who has read Caeso’s letter, therefore knows about Vilverin but nothing about Black Marsh. If the characters ask why the Empire doesn’t send its soldiers, Irius replies that they have all gone to block the Numidium’s path, and that he has only carpenters left.
        </p>

        <BookHeading>The Heart and the Shard</BookHeading>
        <p>
          The blue light comes from the heart, the large aetherium stone brought back from Anvil, which will make the ship fly. <Pnj slug="magister-calara-vorian">Magister Calara Vorian</Pnj>, a mage of the Synod, is keeping watch beside it. On her person, in a lead casket, she carries the shard, which the party found in scenario 6 and which is meant to awaken the machine on the moon. She no longer trusts locks, and sleeps with the casket.
        </p>
        <p>
          Calara lifts the lid to show the characters that the shard is intact. At once the heart gives out a very low note, the shard answers with a very high one, and Irius’s plans begin to tremble. Calara closes the casket, then goes to raise the hatch and make sure that no one is listening on deck. Describe this song in detail, because the characters will hear it again on Masser.
        </p>
        <p>
          If the characters ask for the casket, Calara hands it over, but she takes it back before each expedition. The shard doesn’t leave the bastion until departure.
        </p>

        <BookHeading>The Suspects</BookHeading>
        <p>
          Before the first expedition, let the characters look around the dry dock. They meet three people whose behavior may arouse suspicion.
        </p>
        <p>
          <Pnj slug="master-artificer-helvion-sarn">Helvion Sarn</Pnj>, the Synod’s artificer, is putting the ship’s machinery back together. This burly, gruff man comes down alone at night to take apart pieces that were installed during the day, and he refuses to say why. He is innocent, and right-handed. Show him signing a receipt with his right hand.
        </p>
        <p>
          <Pnj slug="whisper-agent-silene-noct">Silene Noct</Pnj> is a spy for the College of Whispers, the Synod’s rival school. She prowls the dry dock at night and never signs the entry register. She, too, is innocent. She has guessed that there is a traitor and is searching for them in secret, without ruling out the characters. She and Calara are keeping their truce, but now speak to each other only through Helvion.
        </p>
        <p>
          Lucan Meroval, the culprit, comes over to greet the party himself. He is a man in his forties, well groomed and smiling, who knows every worker’s first name. He has had clean sheets put out for the characters, and he offers to inspect the parts they bring back personally. “They go through me first,” Helvion retorts without looking up.
        </p>
        <p>
          During this conversation, a worker drops a hammer from the top of the scaffolding. Lucan catches it in midair with his left hand and gives it back to him. Mention this gesture only once, without dwelling on it.
        </p>

        <BookHeading>Choosing an Expedition</BookHeading>
        <p>
          Put the clock in front of the players, tell them what each expedition costs, and let them choose the first one.
        </p>
        <p>
          Vilverin and the library are both close to the capital. If the party splits up, it can visit both places for only 1 segment, at the risk of being outnumbered in a fight. Play the two expeditions one after the other, then place the first sabotage on the evening of the return and the second on the following morning. For Black Marsh, advise the players clearly against splitting up.
        </p>
        <p>
          If the characters give up on a part, Caeso sends someone to fetch it in their place. The expedition costs the same number of segments, but the part comes back damaged and the ship takes a fault.
        </p>
      </BookSection>

      <BookSection title="2. Vilverin">
        <p>
          This expedition costs 1 segment and yields the clamp. Vilverin stands on the shore of Lake Rumare, which surrounds the capital. The ruin was built thousands of years ago by the Ayleids, elves who enslaved humans and trapped the light of the stars in crystals. A revolt drove them out, but their crystals still shine. The Empire uses the place to store its dangerous objects.
        </p>
        <p>
          A staircase leads down to the guard post. A gate separates it from the storeroom, a chamber cluttered with crates, with a well in one corner. At the far end, an arch opens onto the white room, the oldest part of the ruin, where the clamp is kept.
        </p>
        <Plan id="act-iii/dawn-of-cyrodiil" cle="vilverin" />

        <BookHeading>The Warden</BookHeading>
        <p>
          <Pnj slug="vault-warden-hestor-valens">Hestor Valens</Pnj>, a conscientious man of sixty, has guarded the vault for nineteen years with the help of two young recruits. He has received two official letters whose seals look identical to him. The first, sent by Caeso, orders him to hand the clamp over to the characters. The second orders him to take down their names and send them away. It is a forgery by Lucan, who wants to cost the party time so that the workers will have to rush afterward.
        </p>
        <p>
          Hestor is afraid of losing his post if he makes a mistake. The regulations don’t cover anything like this, so he lays both letters on the table and sincerely asks the characters for advice. “I am ordered to give you the clamp, and I am ordered to send you away. In my place, which one would you follow?”
        </p>
        <p>
          A character can persuade him with a successful DC 14 Speech roll. The order signed by <Pnj slug="captain-olvar-reet">Captain Olvar</Pnj> in scenario 9 gives a +2 bonus, as does Legate Serena’s signature if she is the party’s ally. Hestor then opens the gate and gives the forged letter to the characters. On a failure, he still gives in, but insists on being present when the clamp is removed. He accompanies the party into the white room, although he doesn’t know how to fight, and hands over the forged letter only on the way back.
        </p>
        <p>
          The characters can also prove that the second letter is a forgery with a DC 13 Lore (politics) or Perception roll. Here too, Olvar’s order gives a +2 bonus, since it bears a genuine seal against which to compare the other two. Hestor opens the gate and gives the forgery to the party. On a failure, he sends a recruit to make inquiries in the Imperial City, which costs 1 segment. When the recruit returns with the answer, Hestor apologizes, opens the gate, and hands over the forged letter.
        </p>
        <p>
          The characters can do without his consent. A flooded tunnel links the lake to the well in the storeroom, and they can swim through it without a roll. Hestor later finds the wet footprints and files a complaint. Caeso loses two days settling the matter, which costs 1 segment, and the party never sees the forged letter.
        </p>
        <p>
          If the characters take the keys by force, Hestor and his recruits surrender without a fight. Both letters are still on the table in the guard post, and the party can take them. However, Hestor’s complaint reaches the bastion before the party does and also costs 1 segment.
        </p>

        <BookHeading>The Forged Letter</BookHeading>
        <p>
          At the work site, people know only the script Lucan writes with his right hand. He therefore wrote this letter with his left, convinced that no one would make the connection. A character who examines it closely notices that all the letters slant to the left. As he puts away his keys, Hestor asks the party who at the bastion had been told of its visit.
        </p>

        <BookHeading>The White Room</BookHeading>
        <p>When the characters pass through the arch, read or paraphrase the following text.</p>
        <ALire>
          <p>
            Bluish crystals light a long room of white stone as softly as moonlight. Between them, niches have been cut into the walls. In each one lies a corpse, arms at its sides, that time has not turned to dust.
          </p>
          <p>
            At the other end of the room, a copper box rests on a pedestal. Wires run out from it across the flagstones to the crystals. A pebble rolls against one of them, and the light dims. In the nearest niche, a hand closes, then opens again when the brightness returns.
          </p>
        </ALire>
        <Plan id="act-iii/dawn-of-cyrodiil" cle="salle-blanche" />
        <p>
          The clamp is in the box, which the wires keep locked. The dead, one per character, guard the room and remain asleep as long as it is lit. They never cross the arch. Make it clear to the players that one wrong move will put out the crystals and wake the dead.
        </p>
        <p>
          Disconnecting the wires in the right order requires a DC 14 Lore (Ayleids or Dwemer) or Alteration roll. On a success, the crystals stay lit and the party takes the clamp without a fight. On a failure, the room is plunged into darkness, and the dead rise and attack, blocking the way to the arch.
        </p>
        <p>
          A character can also spend 3 points of Magicka to cast a light spell. It takes the place of the crystals for ten minutes, long enough to carry off the box.
        </p>
        <p>
          The flame of a torch keeps the nearest corpse asleep. However, this takes a torchbearer in front of every niche and one more person at the box. The party is therefore one torchbearer short, and one of the dead wakes up. The characters must defeat it or outrun it to the arch.
        </p>
        <p>
          Finally, the characters can tear the box loose and run. The dead rise in the dark between them and the exit, and each character must make a DC 12 Athletics roll. On a failure, the character still gets through, but a blade deals them 1d8 damage.
        </p>

        <BookHeading>If the Characters Are Defeated</BookHeading>
        <p>
          If the dead win, the crystals light up again and the dead return to their niches. Hestor and his recruits, alerted by the noise, carry the wounded out of the room. Hestor finds the clamp in the hand of one of them and records it as removed from the vault. The party’s recovery costs 1 segment.
        </p>
      </BookSection>

      <BookSection title="3. The Library">
        <p>
          This expedition costs 1 segment and yields the star chart. The Imperial City is known for its Moth Priests, monks who go blind from reading the future in the Elder Scrolls. Another library, an older one, extends beneath their cellars. The archivists have abandoned it and avoid mentioning it. Irius discovered the door years ago, but never dared go down the stairs.
        </p>
        <ALire>
          <p>
            A long spiral staircase descends into a smell of old paper. It ends at a wooden counter, on which an inkwell and an open register have been set out. Beyond it, shelves as tall as houses line an aisle that fades into the darkness. At the very back, the glass front of a cabinet reflects the glow of your lamp.
          </p>
          <p>
            In the silence, a quill rises and dips itself in the ink. Little by little, a small gray man in a buttoned collar appears behind the counter. The shelves can be seen through his body. He smiles.
          </p>
        </ALire>
        <Plan id="act-iii/dawn-of-cyrodiil" cle="bibliotheque" />

        <BookHeading>The Clerk</BookHeading>
        <p>
          This ghost was the library’s clerk. No one replaced him when he died, centuries ago, and he continues to do his job. It has been so long since his last visitors that he tries to draw out the meeting. Before he lets anyone in, he must fill in the three lines of his register: the visitor’s name, their occupation, and what they would like to mend in their life. If asked what that last line is for, he answers that he didn’t choose the questions, but that he has never left one unanswered.
        </p>
        <p>
          Question the players one after another and write down their answers, which will be used in the epilogue of scenario 15. A character who tells the truth gains a +2 bonus on one Composure roll of their choice on Masser.
        </p>
        <p>
          Lying requires a DC 14 Speech roll. On a success, the clerk records the answer without noticing anything. On a failure, he records the lie and confiscates the liar’s voice, leaving them mute until the next day. A character who refuses to answer isn’t admitted beyond the counter and must wait for the others at the top of the stairs.
        </p>
        <p>
          Once the visitors have been registered, the clerk opens the glass cabinet with a small key and gives the chart to the party.
        </p>

        <BookHeading>Forcing the Cabinet</BookHeading>
        <p>
          If no one agrees to answer, or if a character goes in regardless, the only option left is to break the lock on the cabinet. The dead, one per character, then emerge from the shelves to defend the books. The chart is torn during the fight, which will make the ship harder to steer in scenario 12. The dead don’t go past the counter.
        </p>
        <p>
          If the party is defeated, the clerk pushes the wounded up the stairs with the pieces of the chart and asks them to come back when they have calmed down.
        </p>

        <BookHeading>The Star Chart</BookHeading>
        <p>
          The chart shows Masser and gives a name to each of its craters. Only one is circled in gold, with the words “the Aetherius Pylon.” This is the machine the party is looking for, called “the Lattice Key” in the Mananaut’s journal that Irius owns. Tell the players that both names refer to the same machine, and call it the Pylon from now on, because the key that awakens it is in fact the shard.
        </p>
        <p>
          Thanks to this drawing, the characters will recognize the crater when they fly over it. For the journey itself, the ship will follow the calculations made in scenario 10, whether they are right or wrong.
        </p>
      </BookSection>

      <BookSection title="4. Black Marsh">
        <p>
          This expedition costs 3 segments and yields the ward glass. Black Marsh is the land of the Argonians, a lizard-like people able to breathe underwater. Its fevers kill outsiders, and the Empire has never controlled more than its edges. The characters go down the river by boat, then follow on foot an Argonian fisherman who is returning to his village.
        </p>
        <p>
          Their guide is friendly and patient. On the first night, he greets the green lights that float among the trees. He doesn’t know what they are, but he sees them every evening and would think it rude to ignore them.
        </p>
        <p>
          Long ago, the mages of the Synod hid the panes in a stone shelter very close to this village, without telling the people who lived there. As the party approaches, read or paraphrase the following text.
        </p>
        <ALire>
          <p>
            You have been knee-deep in water since yesterday. Your guide stops humming and signals you to crouch behind the reeds. Ahead, houses on stilts stand above the marsh. It is mealtime, but no smoke is rising from the roofs.
          </p>
          <p>
            Farther on, Argonians sunk deep in the peat are clearing the mud from a stone shelter, basket after basket. Soldiers in golden armor watch them from a walkway. An old fisherman slips and disappears below the surface. A soldier throws a pebble at him to make him come up faster. Beside you, the guide whispers a name.
          </p>
        </ALire>
        <Plan id="act-iii/dawn-of-cyrodiil" cle="marais" />
        <p>
          The name is his father’s. Three Thalmor soldiers and their officer are looking for the same panes and are forcing the villagers to dig. Two panes are already lying on the walkway, and the other four are still in the shelter. The walkway is the only dry route between the shelter and the village, and the soldiers have to use it to leave.
        </p>
        <p>
          The glass is meant for the Sunbird, the archmage’s flying ship. If he receives any, this ship will hold out longer above Masser and will fire twice during the battle in scenario 14. The characters don’t know this at this stage.
        </p>

        <BookHeading>Larethil</BookHeading>
        <p>
          The officer wears a copper mask to protect her from insects, but the characters recognize her very calm voice. <Pnj slug="justiciar-larethil">Justiciar Larethil</Pnj> commanded the assault on Fort Breakstone in scenario 1. She was supposed to eliminate every witness, and her failure got her sent to this marsh. She is exhausted, she doubts her orders, and she is no longer willing to die for her superiors. If she died in an earlier scenario, another officer fills her role, with the same statistics and the same offer.
        </p>
        <p>
          As soon as she sees the characters, Larethil halts her soldiers, sends the fishermen home, and proposes a split. “There are six panes. Take three, leave me three, and nobody dies in this mud.” Her offer is sincere. She can’t go back empty-handed, because her two sisters live on her pay in Alinor, but her men haven’t slept in days and she would rather avoid a fight. Rain is threatening, and she wants an answer before it comes.
        </p>
        <p>
          The characters can also act before they are seen. An enchanted wire is strung through the reeds and raises the alarm if one of them catches on it.
        </p>
        <p>
          Two additional soldiers come out of the reeds on the second round of any fight in either of the following cases: Vaelor has known the location of the bastion since scenario 10 and the ship’s parts were not moved, or someone mentioned Black Marsh to Lucan. If the clerk Tullus sold false names on the party’s behalf in scenario 8, some of the soldiers have been sent elsewhere. Larethil then has only two with her, and only one can arrive as reinforcement.
        </p>

        <BookHeading>Accepting the Split</BookHeading>
        <p>
          Larethil keeps her word, and the party leaves with three panes without a roll. The other three will be fitted to the archmage’s ship.
        </p>

        <BookHeading>Attacking</BookHeading>
        <p>
          Refusing the offer starts the fight. Larethil orders a retreat as soon as she has lost half her Health. Any of her soldiers still able to move carry off the two panes from the walkway, unless a character blocks their way. The other four remain in the shelter, where the party can take them.
        </p>

        <BookHeading>Setting an Ambush</BookHeading>
        <p>
          With a successful DC 14 Stealth roll, the characters can stay hidden until the soldiers are crossing the walkway with all six panes, and take them by surprise. Divide the panes among the soldiers. Those carried by a soldier who goes down will shatter, unless a character beside that soldier gives up their turn to catch them.
        </p>
        <p>
          On a failure, a character catches on the wire, and clouds of insects rise from the reeds. Everyone takes a -2 penalty on Archery, and Larethil proposes her split.
        </p>

        <BookHeading>Freeing the Fishermen</BookHeading>
        <p>
          Approaching the villagers without being seen requires a DC 14 Stealth roll. On a success, Wuleen, the village elder, understands at once what the characters intend. The fishermen pass the six panes to one another underwater, including the ones from the walkway, then all dive together. They rejoin the party farther on, in their canoes, with the glass intact. Larethil gives up and calls back her men. On a failure, a character catches on the wire, with the same consequences as a failed ambush.
        </p>

        <BookHeading>Larethil’s Fate</BookHeading>
        <p>
          If she goes free, Larethil joins the archmage’s guard, and the party will meet her again on Masser. If she is captured, she is locked up in one of Legate Serena’s cells.
        </p>

        <BookHeading>If the Characters Are Defeated</BookHeading>
        <p>
          If the characters are defeated, Larethil doesn’t finish them off. The rain is starting, and she leaves with four panes without waiting for the last two. The fishermen pull the wounded out of the water, then dive to retrieve those two panes for them.
        </p>

        <BookHeading>The Village Tree</BookHeading>
        <p>
          Once the soldiers have gone, the guide insists on introducing the characters to the village tree. It is a Hist, a very ancient tree whose sap Argonians lick when they hatch, and which speaks to them from that day on. The guide lays his hand on the bark and recites the characters’ true names, which no one had told him. The tree feels sorry for them, he adds, because there are no trees where they are going.
        </p>
        <p>
          The party can ask it a single question. Whatever the question, the tree answers, through the guide, that a smiling man holds his quill in the wrong hand, in the place where the ship is being built. If Lucan has already been unmasked, it asks only that the characters come back and tell it about the moon.
        </p>

        <BookHeading>Protecting the Village</BookHeading>
        <p>
          If Larethil left without any glass or after a fight, Wuleen fears that the High Elves will come back and take revenge on the villagers, and she asks the characters for help.
        </p>
        <p>
          Moving the village costs 1 segment. The houses are taken down, then rebuilt farther into the marsh. Ask each player what their character carries. Wuleen then lends her canoes, which transport the glass without a roll. If the party leaves immediately, the High Elves burn the village, and the guide comes to bring the news on the eve of departure (scene 8).
        </p>

        <BookHeading>Transporting the Glass</BookHeading>
        <p>
          The glass travels safely if the party accepted the split or has the use of the canoes. Otherwise, the characters carry it on their backs through the mud to the boat. Each of them makes a DC 14 Survival or Athletics roll, and at least half the party must succeed. If the Dark Elf envoy Vedran Relas is an ally, he lends the party ferrymen who give a +2 bonus. If the party fails, a pane cracks.
        </p>
        <RuleBox title="The Panes Brought Back" label="Rule">
          <ul className="mb-4 list-disc space-y-2 pl-6">
            <li><strong>Six intact panes.</strong> The ship takes no fault.</li>
            <li><strong>Fewer than six panes, or a cracked pane.</strong> The ship takes one fault, and only one in total.</li>
            <li><strong>No panes.</strong> Calara melts down the windows of her greenhouse to replace them. In addition to the fault, the air lantern in scenario 13 starts with one segment fewer.</li>
            <li><strong>At least one pane taken by the Thalmor.</strong> The archmage’s ship will fire twice in scenario 14, instead of once.</li>
          </ul>
        </RuleBox>
      </BookSection>

      <BookSection title="5. Returning to the Bastion">
        <p>
          Play this scene after each expedition. The workers install the part that was brought back, and Caeso gives news of the Numidium. Once the part is in place, the characters can inspect the ship and question the suspects.
        </p>

        <BookHeading>First Return</BookHeading>
        <p>
          The Numidium is walking toward the Imperial City, and Caeso is keeping the list of victims. For one small town on the Gold Coast, he no longer knows in which column to enter the people. “I’m sorry. They’re asking me for coffins and, in the same mail, for spring seed. What do I write?”
        </p>
        <RuleBox title="The Town with Two Stories" label="Strange event">
          <p>
            The Numidium passed through this town. Half the townspeople write that it was razed, and the other half, who still sleep in their own houses, have no idea what anyone is talking about. The same names appear among the dead and among the living. In the giant’s path, several histories of the world run together, and the survivors no longer share the same memories.
          </p>
        </RuleBox>
        <p>
          If the courier Livia survived scenario 10, she arrives at the bastion that evening. The characters find her in the courtyard, losing at cards to three carpenters despite her cheating.
        </p>
        <p>
          <strong>The sabotage (Perception DC 12).</strong> Lucan waited for Helvion to finish his nightly rounds, then filed through part of one of the brackets that hold the heart in place. It looks solid, but it will give way in mid-flight if no one replaces it. A character who succeeds on the inspection finds the cut, then notices the tool rack: all the handles point the same way except that of the file, which was hung back up by someone left-handed.
        </p>

        <BookHeading>Second Return</BookHeading>
        <p>
          The dry dock is almost silent. Caeso is reading the workers the letters that report the destruction of Kvatch, a large city in the west where many of them have family. A carpenter asks him whether he has any news of Tanners’ Row, and he has none. Give the characters time to respond before work resumes.
        </p>
        <p>
          <strong>The sabotage (Perception DC 13).</strong> The star chart is mounted near the helm, lined up with marks engraved in the metal. Lucan took advantage of a moment alone on board to shift it slightly, so that the ship will fly askew and its hull will suffer for it. He has also rewritten the last line of the entry register, which showed his name and the time he left. A character who succeeds on the inspection sees that one star is no longer lined up with its mark. They also notice that the last line of the register is smeared to the point of being illegible, as happens when a left-handed person drags their hand across wet ink.
        </p>
        <p>
          If the party hasn’t brought back the chart yet, keep the news from Kvatch, but replace this sabotage with the one from the third return. The sabotage of the chart will take place the next time.
        </p>

        <BookHeading>Third Return</BookHeading>
        <p>
          All the parts have been collected. As the new moon approaches, the Numidium’s halts grow shorter every night. Caeso takes the characters to the top of the courtyard wall and shows them a glow on the horizon that wasn’t visible the week before.
        </p>
        <p>
          <strong>The sabotage (Perception DC 14).</strong> Lucan has repainted backward one of the magical signs that protect the hull from the cold of the Void. He has also watered down the tonic that is supposed to keep the mages awake during the crossing. If Calara is an ally, her students help check the signs and give a +2 bonus. A character who succeeds on the inspection discovers both misdeeds and sees that the brushstroke starts from the right, as a left-handed person’s would. If the inspection misses, these two acts of sabotage count as only one hidden fault.
        </p>
        <p>
          If the players are still looking for the culprit, give them one last clue. Lucan comes to help them unload their wagon, and a worker throws him a rope, which he catches with his left hand.
        </p>

        <BookHeading>Questioning the Suspects</BookHeading>
        <p>
          On each return, while the inspection is under way, each of the other characters can talk to one suspect.
        </p>
        <p>
          <strong>Helvion</strong> is taking apart a piece that was installed that afternoon. “It was crooked. Not by much, but crooked.” He is telling the truth, but he ends the conversation if asked why he works alone at night.
        </p>
        <p>
          <strong>Silene</strong> is sitting in the dark behind a stack of planks. She barely answers, and is mostly trying to find out what the character did all day. If she is criticized for not signing the register, she holds out her hand for the quill. “I’ll sign right now, if it matters that much to you. What name do you want?”
        </p>
        <p>
          <strong>Lucan</strong> pretends to be worried about Helvion, who comes down every night, and swears he hasn’t told anyone. As long as there is an expedition left to undertake, he then asks where the party is going. “Which way are you headed this time? It’s so I can get the provisions ready.” If he learns about Black Marsh, two Thalmor soldiers will follow the characters there (scene 4).
        </p>
      </BookSection>

      <BookSection title="6. Unmasking the Saboteur">
        <p>
          Play this scene as soon as the players think they know who the culprit is. If they accuse no one, skip it: Helvion will discover the truth at takeoff, in scenario 12.
        </p>

        <BookHeading>Setting a Trap</BookHeading>
        <p>
          The characters can take turns hiding near the ship at night, without telling anyone at the work site. Lucan eventually comes to it after Helvion’s rounds, and they catch him with a pot of paint in his left hand.
        </p>
        <p>
          If they have all the workers write something, Lucan writes carefully with his right hand, and no sheet matches the forged letter. However, he has a habit, known to everyone at the work site, of correcting mistakes on the crate labels. When he is alone, he does it with his left hand without thinking. These corrections slant to the left and look nothing like the sheet he has just handed in.
        </p>
        <p>
          The clerk Tullus, who was selling lists of names in scenario 8, can also recognize him. Lucan was the unknown buyer who returned those lists with the mistakes corrected. If the party has Tullus brought to the bastion, the clerk points Lucan out at once.
        </p>

        <BookHeading>Accusing Helvion</BookHeading>
        <p>
          The artificer is furious and lays down his tools, and the halt in the work costs 1 segment. He eventually admits that he approved a mine pump without checking it, twelve years ago, and that it killed two men. Ever since, he has checked everything, and he does it at night because he is ashamed.
        </p>
        <p>
          If the characters apologize to him, he tells them that his tools have been put away backward for about ten days. Adjust this figure to the moment of the accusation, because it goes back to Lucan’s arrival, a week before the scenario begins.
        </p>

        <BookHeading>Accusing Silene</BookHeading>
        <p>
          Silene bursts out laughing, then grows angry, because the whole dry dock now knows that someone is hunting for a traitor. This accusation costs 1 segment. In exchange for an apology, she shares what she has discovered: the letters addressed to Caeso are being opened and resealed, and Lucan is the one who receives them with the deliveries.
        </p>

        <BookHeading>Accusing Lucan</BookHeading>
        <p>
          As soon as he is accused, Lucan either surrenders or tries to flee (see “Lucan’s Escape”). Play the following scene once he can no longer get away. If the characters have no evidence, Caeso insists on searching Lucan’s belongings before condemning him. Lucan’s drawer still contains the wax he uses to reseal the letters.
        </p>
        <p>
          Faced with the evidence, Lucan denies nothing. Caeso, who had written to Skingrad twice to check his references, learns that Lucan intercepted his letters and wrote the replies himself. Lucan then explains his reasons to the characters and hopes that one of them will agree with him. “If we surrender tomorrow, they’ll change the flag on the tower, and the day after that people will go to market.”
        </p>
        <p>
          Let the players answer him. Caeso then sets down in front of him the list from the town on the Gold Coast, whose people were asleep and had put up no resistance. The Numidium also crushes the towns that surrender. Vaelor knew this and never said a word of it to Lucan. Shaken, Lucan reads the list again and asks permission to sit down.
        </p>
        <p>
          If Lucan is unmasked before the first return, this list doesn’t exist yet. Caeso instead shows him two letters that have just arrived from the town. One asks for coffins, the other for spring seed, and both bear the same signatures.
        </p>

        <BookHeading>Lucan’s Escape</BookHeading>
        <p>
          If Caeso is warned before the confrontation, he has the dry dock sealed. Lucan surrenders if the stairs are guarded and the characters talk to him before they strike. In all other cases, he flees across the scaffolding and reaches the stairs in three rounds, unless the characters catch him, fight him, or cut him off. If no one has warned the guards, it doesn’t occur to them to stop a colleague they greet every morning. If Lucan drops to 0 Health, the player whose character struck the last blow decides whether he is dead or knocked out.
        </p>
        <p>
          Warn any spellcasters among the characters that the heart is very close. A spell that misses Lucan pierces a copper pipe, and the scalding steam deals 1d6 damage to everyone nearby.
        </p>

        <BookHeading>Interrogating Lucan</BookHeading>
        <p>
          If Lucan is taken alive, a DC 15 Speech roll gets him to talk. He describes the archmage’s ship and reveals that it will leave on the same evening as the Hope, a few hours later. On a failure, he only recites the motto that the archmage writes at the bottom of his orders: “The sky does not wait for empires.”
        </p>
        <p>
          In either case, he finally confesses what is troubling him. He would have liked to burn the ship on a night when there was no one aboard, but Vaelor forbade it. The spy is determined that the characters should reach Masser and never come back. Lucan doesn’t know why. If he is dead, the characters find Vaelor’s order among his papers: “Burn nothing. They must arrive. They must not return.”
        </p>
        <p>
          When he learns of this order, Irius wonders whether the archmage covets the machine as well. He is right, but nothing will confirm it before the arrival on Masser.
        </p>

        <RuleBox title="What Becomes of Lucan" label="For the GM">
          <p>
            <strong>Prisoner.</strong> He is held in a room next to the common room. He shows Helvion what he sabotaged, and Helvion repairs one fault of the party’s choice. His papers reveal the existence of the Sunbird and the archmage’s coming departure. The characters therefore bring cables to block his way, which gives them a one-round lead in scenario 14.
          </p>
          <p>
            <strong>Dead.</strong> The papers found in his room also reveal the existence of the archmage’s ship. However, what he sabotaged remains unknown: no fault is repaired, and the party doesn’t gain the one-round lead.
          </p>
          <p>
            <strong>Escaped.</strong> He stopped in his room to burn his papers before leaving the bastion, and the party learns nothing. He reappears in the epilogue under a false name, behind the counter of a government office.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="7. The Final Test">
        <p>
          Once the three parts have been installed, the heart must be pushed to full power while repairs are still possible. Everyone at the work site comes to watch the test. Ask the players where their characters are standing, and whether one of them would like to join Irius in pulling down the lever that controls the heart.
        </p>
        <p>
          The ship rises gently on its chains, to applause. After a minute, a pipe bursts above the clamp. The ring is forced open, and a scorching white light pours out. Irius, who is closest, grabs the ring with his bare hands and holds it shut with all his strength until it can lock. If he lets go, the whole dry dock will catch fire. He shouts at the characters to stay where they are.
        </p>
        <p>
          Present the following options to the players, along with their cost. The party can try only one. Give them ten seconds to decide, counted out loud.
        </p>
        <p>
          <strong>Take Irius’s place.</strong> A character can push him aside and hold the clamp in his place with a successful DC 14 Athletics roll. In that case no one is hurt, and the ship is intact. If the roll misses by 1 to 4, the character steps in too late to prevent all injury: Irius survives, but his hands are burned and will shake every time the ship is jolted. If it misses by 5 or more, the heat drives the character back. Irius holds on alone until the clamp locks, and dies of it.
        </p>
        <p>
          <strong>Shield him.</strong> A character stands between Irius and the light until the clamp locks. They take 2d6 damage, with no roll, and Irius is unharmed.
        </p>
        <p>
          <strong>Push the lever back up.</strong> The heart goes out, and the ship drops back onto its chains with its full weight. It takes a fault, and Irius is unharmed.
        </p>
        <p>
          <strong>Do nothing.</strong> Irius holds on until the clamp locks, and dies of it.
        </p>
        <p>
          For any other idea, such as a cold spell or a chain passed around the clamp, apply the rules under “Take Irius’s place” with the appropriate skill.
        </p>

        <BookHeading>If the Party Deceived Calara</BookHeading>
        <p>
          In scenario 8, the characters may have skewed Calara’s test to make her believe that the shard was weak. If so, she has planned for too little protection, and the roll to take Irius’s place becomes DC 16. That evening, Calara realizes where the error came from. She redoes her calculations without asking for an explanation, but she will remember it in the epilogue.
        </p>

        <BookHeading>If Irius Dies</BookHeading>
        <p>
          A wake is held in the dry dock. The workers file past Irius one by one, and each thanks him for something, as he used to do with them. Ask the players whether their characters wish to join in. Calara then collects his notebooks and becomes the party’s scholar.
        </p>
      </BookSection>

      <BookSection title="8. The Eve of Departure">
        <p>
          Tomorrow evening, the small moon will pass in front of Masser and open the ship’s route. This last scene involves no danger and allows the characters to say their goodbyes. Allow about half an hour.
        </p>
        <ALire>
          <p>
            The hammers have fallen silent. Sitting on the scaffolding with their legs dangling, the workers pass a bottle around. The Hope floats a foot above the ground, freed from its chains, and its blue light ripples over the walls.
          </p>
          <p>
            Beneath the two painted moons, only one chalk mark is left. Footsteps echo on the stairs, and the guards jump to their feet. A gray-haired woman in a traveling cloak enters the dry dock.
          </p>
        </ALire>
        <p>
          <Pnj slug="legate-serena-aquilios">Legate Serena Aquilios</Pnj>, who commands the Imperial army in the region, has come to give the order to depart in person. She is present even if the characters refused her help in scenario 8, because this ship is the Empire’s last hope. Her troops have failed to damage the Numidium, which is marching on the Imperial City. In three days, Masser will no longer appear in the sky and nothing will stop the giant.
        </p>
        <p>
          Serena orders the party to awaken the machine and come back. If Calara brings up the possibility that the Thalmor may be on the moon, the legate replies that they will have to get there first. She isn’t used to showing affection, and she searches for a moment for something to add. “Do you have enough blankets?”
        </p>
        <p>
          If the clock is full, the enemy army’s campfires surround the bastion, and Serena came in through the secret passage. Ignore these fires if the fleet left to attack Alinor.
        </p>

        <BookHeading>The Roll Call</BookHeading>
        <p>
          Caeso calls the roll. He begins with the characters, and each player answers as they like. Helvion and Silene come aboard in all cases. Silene has forbidden Caeso to write down her name, and he announces her only as “the lady.” Calara is accompanied by her three students, Aude, Corvus, and Tiberius, who will take turns keeping the heart under control with their magic. <Pnj slug="redoran-envoy-vedran-relas">Vedran Relas</Pnj>, the envoy of the Dark Elves, makes the voyage if he is still an ally.
        </p>
        <p>
          Irius is last on the list. Caeso reads his name even if he died during the test, and in that case it is Helvion who answers “present.”
        </p>

        <BookHeading>The Goodbyes</BookHeading>
        <p>
          Each player chooses someone for their character to say goodbye to, such as the bastion’s cook or a distant relative to whom they write a letter. If Livia is at the bastion, she offers to deliver all the letters herself. If the party gave shelter to the former mercenaries Tomas and Linneve, they, or whichever of them survived, bring a sack of apples for the voyage.
        </p>
        <p>
          If the village in Black Marsh was left unprotected, the Argonian guide arrives during the goodbyes. He announces that the soldiers have burned all the houses. He then asks to see the glass. “Was it any use to you, at least?”
        </p>
        <p>
          <Pnj slug="sergeant-dalia-cassia">Sergeant Dalia Cassia</Pnj>, whom the characters met at Fort Breakstone and who is now in charge of guarding the bastion, comes last. She holds out a sheet of paper and a quill to the character she knows best and asks for the name of the person to notify if they don’t come back. “I won’t send anything until I’m sure.” If Dalia is dead, Corporal Tarn, who has filled her place since the battle of Anvil, asks the same question. Keep the player’s answer, which will be used up to scenario 15.
        </p>
      </BookSection>

      <Adversaires
        liste={[
          { nom: 'Tomb Guardian', nombre: 'one per character', sante: 14, garde: 12, attaque: 14, degats: '1d8', note: 'In Vilverin and in the library. A Restoration spell deals it an additional 1d6 damage. Crosses neither the arch in Vilverin nor the counter in the library.' },
          { nom: 'Thalmor Soldier', nombre: '3 in Black Marsh, sometimes 2 more on the second round', sante: 12, garde: 12, attaque: 13, degats: '1d8', note: 'Targets whoever is carrying the panes. If Tullus sold false names in scenario 8, there are 2 at the start, and only 1 arrives as reinforcement.' },
          { nom: 'Justiciar Larethil', sante: 22, garde: 14, attaque: 14, degats: '1d8', note: 'In Black Marsh. Two attacks per round. Withdraws when she has 11 Health left.' },
          { nom: 'Lucan Meroval', sante: 10, garde: 12, attaque: 12, degats: '1d6', note: 'In the dry dock. Tries to reach the stairs rather than fight.' }
        ]}
      />

      <BookSection title="Conclusion">
        <p>
          The scenario ends when the player has given Dalia or Tarn a name. Scenario 12 begins late the following afternoon, as the courtyard panels above the ship are being opened and the storm enters the dry dock.
        </p>

        <BookHeading>Advancement</BookHeading>
        <p>
          Each character gains +1 in a skill they used during this scenario.
        </p>

        <BookHeading>Consequences</BookHeading>
        <p>
          Write down the ship’s Hull and the number of hidden faults, which will be used from the very start of scenario 12. The following table shows how the events of the game affect the rest of the campaign.
        </p>
        <Bilan
          lignes={[
            { fait: 'The clock is full and the fleet did not attack Alinor.', change: 'The enemy army besieges the bastion and shoots at the ship when it takes off. The deck roll becomes DC 15.', quand: 'Scenario 12' },
            { fait: 'Some of the sabotage went unnoticed.', change: 'Each hidden fault removes 1 point of Hull when the heart is started.', quand: 'Scenario 12' },
            { fait: 'Lucan is a prisoner.', change: 'One fault is repaired. The party expects to meet the archmage on Masser, and its cables give it a one-round lead.', quand: 'Scenarios 13 and 14' },
            { fait: 'Lucan is dead.', change: 'His papers reveal the existence of the archmage’s ship, but the party doesn’t have the one-round lead.', quand: 'Scenario 14' },
            { fait: 'Lucan escaped.', change: 'The party doesn’t know that the archmage has a ship. Lucan starts a new life under a false name.', quand: 'Scenarios 14 and 15' },
            { fait: 'The saboteur was never unmasked.', change: 'At takeoff, Helvion realizes that Lucan inspected every one of the damaged parts, too late to repair them.', quand: 'Scenario 12' },
            { fait: 'A character told the truth to the library clerk.', change: 'They gain a +2 bonus on one Composure roll of their choice, one time only. Keep all the answers, even the lies, for the epilogue.', quand: 'Scenarios 13 to 15' },
            { fait: 'The star chart is torn.', change: 'The roll to hold the helm in the middle of the crossing goes from DC 14 to DC 16.', quand: 'Scenario 12' },
            { fait: 'The Thalmor took some of the ward glass.', change: 'The archmage’s ship fires twice instead of once.', quand: 'Scenario 14' },
            { fait: 'The party brought back no panes.', change: 'Its air lantern starts with one segment fewer.', quand: 'Scenario 13' },
            { fait: 'The village in Black Marsh was left unprotected.', change: 'The High Elves burned it, and the guide comes to the bastion with the news.', quand: 'Eve of departure' },
            { fait: 'Larethil is alive and free.', change: 'She is part of the archmage’s guard on Masser, and the party can try to win her over.', quand: 'Scenario 14' },
            { fait: 'Irius is alive.', change: 'He guides the ship and helps the characters understand the price of the machine. Write down whether his hands are burned.', quand: 'Scenarios 12 to 15' },
            { fait: 'Irius is dead.', change: 'Calara reads his notebooks and takes over his role as scholar.', quand: 'Scenarios 12 to 15' }
          ]}
        />
      </BookSection>
    </ScenarioPage>
  )
}
