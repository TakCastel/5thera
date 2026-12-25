import type { Metadata } from 'next'
import { ALire } from '@/components/ALire'
import { Bilan } from '@/components/Bilan'
import { BookHeading } from '@/components/BookHeading'
import { BookSection } from '@/components/BookSection'
import { Plan } from '@/components/Plan'
import { Pnj } from '@/components/Pnj'
import { RuleBox } from '@/components/RuleBox'
import { ScenarioPage } from '@/components/ScenarioPage'

export const metadata: Metadata = { title: 'The Price of Dawn' }

export default function Page() {
  return (
    <ScenarioPage id="act-iv/resolution-activation-or-failure">
      <BookSection title="Introduction">
        <p>
          This scenario concludes the campaign. The Numidium, the metal giant of the archmage Vaelion Sul, stands frozen above a village in Cyrodiil, the central province of the Empire. The characters stopped it from Masser, the great red moon, by awakening the Pylon, an ancient machine buried beneath the ash. The Pylon can hold the giant only until sunrise, however.
        </p>
        <p>
          The party has one night to put a permanent end to this threat, and two solutions are available. The characters can destroy the Pylon, which breaks the giant but disrupts the moons and weakens magic throughout the world. They can also set the machine to take the giant apart without causing harm, provided that a volunteer remains seated at its foot until death. If the characters do nothing, or leave without choosing, the giant resumes its march at dawn and their world disappears.
        </p>
        <p>
          The session involves very few rolls and no combat. The characters rest, consult their allies and former enemies, make their decision, then return home. An epilogue set one year later shows what has become of each of them.
        </p>

        <BookHeading>Background</BookHeading>
        <p>
          The Pylon draws its power from the shard, the small blue crystal discovered in scenario 6. This crystal drains over the course of the night and will go dark at dawn. Normally, the giant also stops when Masser shines in the sky, but the new moon begins the following night and will hide Masser for three days. Nothing will hold the Numidium back then.
        </p>
        <p>
          <Pnj slug="archmage-vaelion-sul">Vaelion</Pnj>, a very old High Elf, once taught magic. He sent sixty students to the war against the Empire, and only four came back. He wanted to use the Pylon to give the world a different history, without the Empire and without the war, in which the others would have survived. The four who returned became his guards. Those who survived the battle have laid down their arms and wish to go home with the party.
        </p>
        <p>
          Several centuries ago, explorers from the Empire and Khajiit, the cat-folk, lived with their children in the observatory built above the Pylon. The machine supplied them with air as long as someone occupied the seat at its foot. Jazhira, the pilot of their ship, sat down in it for two months and was never able to get up again. Her skeleton is still there, and her ghost haunts the dormitory.
        </p>
      </BookSection>

      <BookSection title="Running the Adventure">
        <p>
          Reread the notes you took during the campaign and gather the following information.
        </p>
        <ul className="mb-4 list-disc space-y-2 pl-6">
          <li><strong>The Hull of the Hope of Cyrodiil.</strong> The party’s flying ship must have at least 2 points of Hull to leave Masser.</li>
          <li><strong>Each character’s anchor.</strong> This is the place or loved one the character looked for during the takeoff in scenario 12. The Pylon can make them forget it.</li>
          <li><strong>The party’s commitments.</strong> The promises made to the capital’s powerful figures in scenario 8 come into play during the epilogue. The opinions given on the future of the machine, in scenarios 10 and 12, are brought up again when the time comes to choose (part 3), then during the epilogue.</li>
          <li><strong>The players’ answers.</strong> Find what each character wanted to put right in their life (scenario 11) and how they answered when Vaelion offered them another life (scenario 14).</li>
        </ul>
        <p>
          If the shard was destroyed or lost in scenario 14, or if the party refused the voyage twice in scenario 10, the giant was never stopped and there is no decision left to make. Go directly to “Dawn Without an Answer” in part 4.
        </p>

        <RuleBox title="The Night Clock" label="Rule">
          <p>
            The time remaining before dawn is represented by a clock with six segments. It has only four if all the characters fell during the battle in scenario 14. Draw it where the players can see it, and announce the cost of an action before they commit to it.
          </p>
          <p>
            Repairing the ship, tending wounds, burying the dead, or having a long conversation costs 1 segment. If the characters split up, all the scenes that take place at the same time cost only 1 segment in total. Discussions about the future of the machine cost nothing.
          </p>
          <p>
            When the last segment is marked, dawn breaks. Let the players finish their discussion, then ask them to act.
          </p>
        </RuleBox>
        <RuleBox title="Successes and Failures" label="Rule">
          <p>
            As in previous scenarios, a roll is a failure only if it falls short of the DC by 5 points or more. If it falls short by 1 to 4 points, the action succeeds with a minor complication. The rolls in the final act (part 4) follow a stricter rule, which is explained there.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="1. The Last Night">
        <p>
          The scenario begins in the Pylon chamber, a few minutes after the battle. Read or paraphrase the following text.
        </p>
        <ALire>
          <p>
            Silence has returned to the chamber, and golden beams still fall from the column. At its foot are a stone seat, occupied by a skeleton in a blue shawl, and a metal vise with open jaws.
          </p>
          <p>
            Above you floats the image of Nirn, your world. A speck of brass gleams in the middle of a dark plain: the giant, its foot raised above the rooftops. Tiny lanterns are leaving the village in single file. Far to the east, a bright line edges the sea.
          </p>
        </ALire>
        <Plan id="act-iv/resolution-activation-or-failure" cle="colonne" />
        <p>
          The lanterns belong to the fleeing villagers. Tell the players that these people have the whole night to get away and will be out of danger by morning. The bright line heralds the day, and it moves closer to the plain with each segment.
        </p>
        <p>
          The seat is the keeper’s seat, and the skeleton is Jazhira’s. The vise rose out of the floor when the Pylon awoke. The builders of the machine provided it in case the Pylon was ever misused: crushing the shard in it is enough to destroy the machine. Finally, the beams grow pale whenever someone lies in the chamber. Remind the players of this, since it lets their characters test the sincerity of Vaelion, their allies, and the future keeper.
        </p>

        <BookHeading>Moving Around the Observatory</BookHeading>
        <Plan id="act-iv/resolution-activation-or-failure" cle="chemin" />
        <p>
          Now that it is awake, the Pylon fills the shaft and the observatory, a large round hall directly above it, with air. The characters can move around there without a magic lantern. The observatory leads to a dormitory, a greenhouse, and the corridor to the ship. Play the following encounters in whatever order the characters visit these places. To open the evening, you can choose two characters who are close and ask their players what the two have never told each other.
        </p>
        <p>
          The great stone blades that protect the shaft may still be spinning from scenario 14. Irius stops them on his way down, using the wheel on the first landing. If he is dead, the first person to go back up must reach this wheel by succeeding on a DC 14 Athletics roll. On a failure, they still reach it, but a blade deals 1d10 damage to them.
        </p>
        <p>
          <Pnj slug="mananaut-savant-irius-quill">Irius Quill</Pnj>, the old scholar behind the voyage, joins the party in the chamber if he is alive, despite his sprained ankle. He has filled his pockets with moon rocks for his sister and entrusts them to the characters in case he does not make it home.
        </p>

        <BookHeading>Repairing the Hope of Cyrodiil</BookHeading>
        <p>
          A repair costs 1 segment and restores 1 point of Hull to the ship. It requires a DC 14 Lore (Dwemer) roll. On a failure, the point is regained, but the work costs 1 additional segment. No roll is needed if Helvion, the ship’s builder, is alive.
        </p>

        <BookHeading>Studying the Machine</BookHeading>
        <p>
          A character can devote 1 segment to studying the Pylon, with a DC 15 Lore (sky and stars) or Alteration roll. On a success, the player asks a question about one of the two solutions, which you answer truthfully, and the entire party gains a +2 bonus on the rolls of the final act (part 4).
        </p>
        <p>
          On a failure, you answer the question, but the party does not gain the bonus. The character also glimpses their anchor as it would be one year later, following the decision they dread most. Describe this image to them.
        </p>

        <BookHeading>Vaelion</BookHeading>
        <p>
          If he is alive, Vaelion is sitting against the wall of the chamber. He will not fight again, answers every question in a low voice, and does not lie. He waits until the characters have talked among themselves before making them a proposal, which is described in part 3.
        </p>
        <p>
          When the characters approach, one of his guards is reproaching him. Every morning, Vaelion recited the names of the sixty students in front of the four survivors, without ever asking how they were. The archmage does not know what to say. The guard then begs the characters to take his master back to Nirn, because he fears that Vaelion will go on calling the roll if he is left here alone.
        </p>
        <p>
          If Vaelion is dead, a search turns up a notebook in his sleeve. In it he copied a page torn from one of Irius’s books, which sets out the price of the two solutions (part 2). He therefore knew this price before the battle.
        </p>

        <BookHeading>Larethil</BookHeading>
        <p>
          Justiciar <Pnj slug="justiciar-larethil">Larethil</Pnj> commanded the attack on Fort Breakstone, the prison where the campaign began. Skip this encounter if she did not come to Masser or if she is dead.
        </p>
        <p>
          If the party turned her against Vaelion, she is waiting in the observatory, her sword laid at her feet. The archmage’s ship is beyond use, and she asks for a place aboard the Hope. She wants to return to her two sisters, who have no one else, in Alinor, the capital of the High Elves. In exchange, she promises to testify before a court about the massacre at Fort Breakstone. If she is made to repeat this promise in the Pylon chamber, the beams do not grow pale. She also agrees to be taken back as a prisoner.
        </p>
        <p>
          If she fought at Vaelion’s side to the end, she is hiding in the wreck of their ship, an hour’s walk away. Going to fetch her costs 1 segment. She offers no resistance and asks only whether her master is alive.
        </p>
        <p>
          The few mages who served aboard Vaelion’s ship also surrender and make their way to the Hope before it leaves. There is enough room aboard for everyone.
        </p>

        <BookHeading>Jazhira</BookHeading>
        <p>
          Jazhira’s ghost is mending children’s hammocks in the dormitory. Like many Khajiit, she speaks of herself in the third person. She alone can describe what a keeper’s life is like. She says that she often regretted her choice, especially when she could hear the children playing and they did not come down to see her, and that visits from those who came to tell her about their day helped her endure. She then looks at the characters one by one. “And which of you is staying down there?”
        </p>
        <p>
          If the party never met her, she appears near the seat when the price of the two solutions is revealed (part 2), wearing the same blue shawl as the skeleton. She introduces herself and recounts her years as keeper. In this case, she does not know that she is dead: she remembers falling asleep one evening, then the machine stopping, and does not understand why her hands pass through stone. Even so, she avoids looking at the seat. The characters decide whether to tell her the truth.
        </p>

        <BookHeading>Burying Jazhira</BookHeading>
        <p>
          The skeleton must be moved before anyone else can occupy the seat. There is one space left at the back of the greenhouse, among the graves of the former inhabitants. The burial costs 1 segment, and the ghost watches from the entrance.
        </p>
        <p>
          If Jazhira knows that she is dead, she asks to be laid to rest beside her son. Otherwise, she recognizes her shawl, reads the names carved on the stones, and finally understands what happened to her. Make a note that she now knows the truth, because she will be able to keep the new keeper company.
        </p>
      </BookSection>

      <BookSection title="2. The Price of the Two Solutions">
        <p>
          Play this scene as soon as a character asks a question about the machine or approaches the seat or the vise, and no later than when 2 segments remain before dawn. It costs no segments.
        </p>
        <p>
          Three lines of lettering light up one after another on the column. Have a different player read each of them. If a character has been hearing the Pylon’s thoughts since the party’s defeat in scenario 14, they know each sentence before it lights up.
        </p>
        <ul className="mb-4 list-disc space-y-2 pl-6">
          <li>“I hold the giant. I hold the moons.”</li>
          <li>“Break me, and all that I hold takes the blow.”</li>
          <li>“Spare me, and someone must stay to keep me.”</li>
        </ul>
        <p>
          Let the players interpret these sentences. Irius confirms or corrects their theories with the help of Magister <Pnj slug="magister-calara-vorian">Calara Vorian</Pnj>, a great scholar of magic and an expert on blue crystals. Calara realizes that damaged moons would weaken magic. And in the hospice of the Imperial City, six hundred patients are kept alive only by spells. Irius’s sister works at this hospice. The old scholar has redone his calculations three times, and he asks Calara to check them in the hope that he is wrong.
        </p>
        <p>
          If one of the two is absent, the other gives all the explanations. If neither is there, Vaelion hands his notebook to the characters, or they find it on his body.
        </p>
        <p>
          Then share the entire table below with the players, even if they ask no questions. They must know all the consequences before they choose.
        </p>
        <div className="table-wrap">
          <table className="stat-table">
            <thead>
              <tr>
                <th></th>
                <th>Destroy the Pylon</th>
                <th>Appoint a keeper</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Method</strong></td>
                <td>A character crushes the shard in the vise.</td>
                <td>A volunteer, either a character or an ally, sits in the seat.</td>
              </tr>
              <tr>
                <td><strong>The Numidium</strong></td>
                <td>It is broken forever.</td>
                <td>It comes apart piece by piece. It reassembles itself if the keeper stands up or dies without a replacement.</td>
              </tr>
              <tr>
                <td><strong>The village</strong></td>
                <td>The giant collapses on it. The inhabitants are safe but lose their homes.</td>
                <td>It is intact.</td>
              </tr>
              <tr>
                <td><strong>The moons and the sea</strong></td>
                <td>The moons are thrown off course, and the sea with them. Entire ports are drowned without warning.</td>
                <td>Nothing changes.</td>
              </tr>
              <tr>
                <td><strong>The Khajiit</strong></td>
                <td>The shape of the moons at birth determines the body of a Khajiit, who may grow larger than a horse or stay as small as a cat. Parents will no longer be able to predict it.</td>
                <td>Nothing changes.</td>
              </tr>
              <tr>
                <td><strong>Magic</strong></td>
                <td>It grows weaker for years. Patients kept alive by spells will die.</td>
                <td>Nothing changes.</td>
              </tr>
              <tr>
                <td><strong>The party</strong></td>
                <td>Everyone can go home.</td>
                <td>The keeper spends their life on Masser. The machine feeds them, but they grow old. They can see Nirn from afar and receive visitors.</td>
              </tr>
              <tr>
                <td><strong>The risk</strong></td>
                <td>None afterward. The giant will not return.</td>
                <td>The giant obeys the keeper, who can reassemble it and make it walk. The keeper must therefore be someone the party trusts.</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          A keeper can be replaced, but the exchange requires a full crystal, which keeps the machine awake between one keeper’s departure and the next one’s arrival. The shard will be empty at dawn and will take a year to refill.
        </p>

        <BookHeading>The Players’ Questions</BookHeading>
        <p>
          <strong>Can the stone that makes the ship fly replace the shard?</strong> No. It is the size of a head, the notch is only the size of a thumb, and the stone would explode if anyone tried to cut it.
        </p>
        <p>
          <strong>Can Jazhira take her place again?</strong> No. The seat requires a living person.
        </p>
        <p>
          <strong>Can a prisoner be forced to do it?</strong> No. The seat accepts only a genuine volunteer. Larethil and Vaelion’s guards refuse, because they have loved ones waiting for them on Nirn.
        </p>
        <p>
          <strong>Can the machine be destroyed later?</strong> Yes, as long as the seat is occupied. The vise works even if the shard is empty. Without a keeper, the Pylon releases the giant at dawn, and destroying it after that would harm only the moons.
        </p>
        <p>
          <strong>How long can the party wait before destroying it?</strong> Three days. After that, the keeper and the machine are bound forever, and destroying the Pylon would kill the keeper, even if they had given up their place in the meantime.
        </p>
        <p>
          <strong>Can the pieces of the dismantled giant be melted down?</strong> It would do no good. The Numidium is made of pieces from several histories of the world. A piece melted down in this one still exists in another and reappears as soon as the seat is empty.
        </p>
        <p>
          <strong>Can the party choose a history of the world without the Numidium?</strong> Yes, and that was Vaelion’s intention. Irius explains that they would have to accept that history as a whole, with different inhabitants. Neither his sister nor the characters might exist in it. If the players settle on this idea, warn them that it ends the campaign, then go to “A Rock in the Rain” in part 8.
        </p>
      </BookSection>

      <BookSection title="3. The Decision">
        <p>
          This discussion is the culmination of the campaign and is played without rolls. Each ally gives their opinion once, then leaves the characters to talk. Step in only to remind the players of a fact they have forgotten.
        </p>
        <p>
          The party can settle on one of the following decisions. The last column shows which part to play next.
        </p>
        <div className="table-wrap">
          <table className="stat-table">
            <thead>
              <tr>
                <th>Decision</th>
                <th>Outcome</th>
                <th>Next</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Destroy the Pylon</td>
                <td>The giant is broken, the moons and magic are damaged, and the whole party goes home.</td>
                <td>Part 4, “Destroying the Pylon”</td>
              </tr>
              <tr>
                <td>Appoint a keeper</td>
                <td>The giant is dismantled, Nirn is spared, and a character or an ally stays on Masser.</td>
                <td>Part 4, “Appointing a Keeper”</td>
              </tr>
              <tr>
                <td>Appoint a keeper and promise to relieve them</td>
                <td>As above, with the hope of a replacement after one year.</td>
                <td>Part 4, “Appointing a Keeper”</td>
              </tr>
              <tr>
                <td>Evacuate some ports, then destroy the Pylon</td>
                <td>A keeper holds the machine for three days, then it is destroyed. Fewer people die, but the keeper loses a part of themselves.</td>
                <td>“Evacuating the Ports,” below</td>
              </tr>
              <tr>
                <td>Entrust the seat to Vaelion or choose another history of the world</td>
                <td>The characters’ world disappears.</td>
                <td>Part 8, “A Rock in the Rain”</td>
              </tr>
              <tr>
                <td>Decide nothing before dawn, or leave Masser without acting</td>
                <td>The giant resumes its march, and the characters’ world disappears within three days.</td>
                <td>Part 4, “Dawn Without an Answer”</td>
              </tr>
            </tbody>
          </table>
        </div>

        <BookHeading>Allies Who Can Become Keepers</BookHeading>
        <p>
          Irius, Calara, Vedran, and Helvion can take the seat if they are alive. None of them volunteers: a character must ask them directly. When this happens, tell the player what the party would lose along with that ally.
        </p>
        <p>
          <strong>Irius</strong> accepts at once, because he has dreamed of living on Masser for twenty years. He claims that he will miss no one, but the beams grow pale, and he admits that he will think of his sister. He is the only one who can calculate a crossing. If he stays, another scholar will have to be trained before anyone can return.
        </p>
        <p>
          <strong>Calara</strong> accepts if the characters promise to look after her students, who stayed on the ship: Aude, Tiberius, and young Corvus, if he is still alive. She makes the characters repeat each name. Without her, the hospice loses its best mage.
        </p>
        <p>
          <strong><Pnj slug="redoran-envoy-vedran-relas">Vedran Relas</Pnj></strong>, the envoy of a Great House of the Dark Elves, accepts in order to repay a debt if the party caught him above a crater in scenario 13. He asks the characters to speak his name before the elders of his House, then to explain to his daughter why he did not come home. If the accident never happened, he owes them nothing and refuses, because his daughter is waiting for him in Morrowind.
        </p>
        <p>
          <strong><Pnj slug="master-artificer-helvion-sarn">Helvion Sarn</Pnj></strong>, the ship’s artificer, admits that he is afraid. He accepts if the characters swear to come and replace him, and he watches the beams while they answer. If the beams grow pale, he refuses. If he stays, the party will have to find another builder in order to come back for him.
        </p>

        <BookHeading>Silene’s Opinion</BookHeading>
        <p>
          <Pnj slug="whisper-agent-silene-noct">Silene Noct</Pnj>, the spy traveling with the party, argues for destroying the Pylon. She has spent her life getting into places that were thought impregnable, and she knows that this one will eventually be taken, however many people defend it. If anyone offers her the seat, she bursts out laughing. “Me, in that thing? Give me six months and I’d open the door to the first person who knocked.” If she died in scenario 14, present her argument to the players yourself, so that each solution has its advocate.
        </p>

        <BookHeading>Vaelion’s Proposal</BookHeading>
        <p>
          If he is alive, Vaelion speaks last. He offers to become the keeper so that no member of the party has to grow old on Masser. He points out that he knows the machine better than anyone and that no one is waiting for him on Nirn. The beams do not grow pale, because all of this is true.
        </p>
        <p>
          However, he fails to mention that the keeper commands the giant. If a character asks him what he would do with this power, he answers frankly: he would complete his work and make the Empire disappear so that his students could live. If no one asks, an ally remarks on his silence about the matter. The players can accept the proposal, but they must know what it entails.
        </p>
        <p>
          If Vaelion takes the seat, he keeps his word and lets the party leave, opening a portal to Nirn if necessary. He then sets the giant walking again, and a world without the Empire replaces that of the characters. Go to “A Rock in the Rain” in part 8.
        </p>

        <BookHeading>Relieving the Keeper</BookHeading>
        <p>
          The party can swear to the keeper that someone will come to replace them in a year, when the crystal is full again. This will require a ship, a builder, and a scholar, all of which the Empire will try to claim for itself. In the meantime, Jazhira keeps the keeper company if she knows that she is dead. Otherwise, she goes on watching for her people’s return from the dormitory and does not come down.
        </p>

        <BookHeading>Evacuating the Ports</BookHeading>
        <p>
          This solution requires the Hope to have at least 2 points of Hull. A keeper takes the seat for three days, with one other person for company, and the rest of the party returns to Nirn. Each player whose character has gone home chooses a port, which that character has time to evacuate. On the third day, the keeper opens a portal to Nirn, their companion crushes the shard in the vise, and both of them go through the portal.
        </p>
        <p>
          The other ports are drowned, and the moons and magic suffer the full effects of the destruction. Only the village at the giant’s feet is spared, since the giant has already been dismantled. In addition, the keeper is still bound to the machine at the moment of the shock. A player character loses their anchor, and an ally loses their entire memory. Tell the players about this loss before the ship departs. Then play “Appointing a Keeper” (part 4), followed by the return, and in the epilogue describe the world in which the Pylon is destroyed.
        </p>
        <p>
          The players may come up with other plans. Accept them if they carry a comparable price.
        </p>

        <BookHeading>If the Party Cannot Agree</BookHeading>
        <p>
          Ask each player to place a token on the side of the seat or the side of the vise. This vote is not binding, but it shows where the debate stands. Then invite two players who share the same opinion to explain their reasons, which are often different.
        </p>
        <p>
          If a character tries to act alone, interrupt the action at the moment they touch the vise or the seat, and reopen the discussion. Resort to the dice only if the whole table agrees to settle the matter this way. The character and the one trying to hold them back then each make a single Speech or Athletics roll. The higher result wins, and a tie goes to the one holding the other back. If the character wins, their action decides for the whole party. If they lose, they are stopped in time and the debate resumes.
        </p>

        <BookHeading>Vaelion’s Fate</BookHeading>
        <p>
          If the archmage is alive, the party must also decide what happens to him. If he is taken back to Nirn, he agrees to stand trial. If he is left in the chamber while the Pylon is destroyed, he does not try to flee and dies beneath the rubble.
        </p>
        <p>
          The characters can also leave him on Masser with the keeper, but warn them of the danger: no one can tear a keeper from the seat, but a keeper can be killed and their place taken. If the characters accept this risk, Vaelion comes every day to sit across from the keeper. During the epilogue, ask the keeper’s player how the two of them spend their evenings.
        </p>
      </BookSection>

      <BookSection title="4. The Final Act">
        <p>
          The characters’ plan succeeds no matter what happens. Tell the players this before they roll the dice: the rolls determine only what this success costs them.
        </p>
        <p>
          Each player, except the future keeper’s, describes how their character takes part and makes a single DC 15 roll. They use the skill of their choice, the one that best represents who their character has become, and explain why. The +2 bonus gained by studying the machine applies to these rolls.
        </p>
        <p>
          <strong>If the party destroys the Pylon,</strong> the machine hurls lightning toward Nirn as it breaks, and each character tries to deflect one of the bolts. The player names the place or people their character is protecting, such as a port or a hospice. On a success, it is spared the shock. If the roll falls short by 1 to 4 points, the place is saved, but the Pylon takes something from the character. If it falls short by 5 points or more, the place is lost, and the Pylon still takes something from the character.
        </p>
        <p>
          <strong>If a keeper takes the seat,</strong> the other characters put their shoulders to the stone rings around the column and push them back into place. On a success, the character also has time to give the keeper a gift, such as a book, a plant, or a song. If the roll is below the DC, even by a single point, the ring locks into place, but the Pylon takes something from the character.
        </p>
        <RuleBox title="What the Pylon Takes" label="Rule">
          <p>
            For each roll below the DC, the player chooses one of the following losses. The party cannot suffer the same loss more than twice.
          </p>
          <ul className="mb-4 list-disc space-y-2 pl-6">
            <li><strong>The ship is damaged.</strong> The Hope loses 1 point of Hull. This loss cannot be chosen if its Hull is already at 0, or if it would drop the Hull below 2 points while the party still has ports to evacuate.</li>
            <li><strong>An ally is injured.</strong> The ally steps in front of a lightning bolt or gets a hand caught under a ring, and survives with a lasting injury, which the player describes.</li>
            <li><strong>The character forgets their anchor.</strong> Cross it off the character sheet. The character’s companions still remember it.</li>
          </ul>
        </RuleBox>

        <BookHeading>Destroying the Pylon</BookHeading>
        <p>
          Ask the players which character tightens the vise, then read or paraphrase the following text.
        </p>
        <ALire>
          <p>
            The crystal shatters between the metal jaws, and blue dust spills across the floor. A piercing sound fills the chamber. In the image of Nirn, the giant breaks in two and collapses onto the village.
          </p>
          <p>
            The image vanishes, and the sound cuts off. A crack opens beneath the seat, and blue light pours out of it and climbs to the vault. The first blocks of stone break loose.
          </p>
        </ALire>
        <p>
          The chamber is collapsing. Ask each player what their character takes with them or whom they help to get out, Vaelion included, then describe the escape without calling for a roll. Warn any character who wishes to stay that they will die there.
        </p>
        <p>
          At the top of the shaft, the heavy round door is closing. Jazhira is holding it back with the little strength that the Pylon’s awakening returned to her, and she urges the characters to hurry through. If one of them suggests that she come with them, she refuses, because this is her home. Give the party time to answer her. The door closes behind the last character, and the lullaby she was singing breaks off.
        </p>
        <p>The Pylon and the Numidium are no more. Continue with part 5.</p>

        <BookHeading>Appointing a Keeper</BookHeading>
        <p>
          If Jazhira’s bones still occupy the seat, the characters wrap them in her shawl and lay them to one side. The keeper must then accept the charge aloud beneath the beams, which grow pale if they are not sincere. Ask the keeper’s player how the character takes the seat, then read or paraphrase the following text.
        </p>
        <ALire>
          <p>
            The beams leave the walls and gather around the seat. Little by little, the column’s song sinks to a low and steady note.
          </p>
          <p>
            In the image of Nirn, a brass plate comes away from the giant, then hundreds more, settling without a sound in the fields. Soon nothing is left above the village, where every roof is intact. On the road, the lanterns turn back.
          </p>
        </ALire>
        <p>
          From now on, the keeper has only to think of a place on Nirn to see it from above. Ask the player which place the keeper looks at first. If the keeper is an ally, Irius looks for his sister’s window at the hospice, and Vedran for his daughter’s house.
        </p>
        <p>
          Then let the characters say their goodbyes. If they hesitate, ask the keeper which object they would like to hold on to and who should be told of their absence. Continue with part 5.
        </p>

        <BookHeading>Dawn Without an Answer</BookHeading>
        <p>
          If the party does not destroy the Pylon and cannot find a volunteer, warn the players that dawn is breaking and that this is the worst outcome of all. Give them the same warning if the characters want to leave Masser without having decided anything. If they stand by their position, describe what follows. The characters witness it in the image of Nirn or from their ship, or with their own eyes if they never left their world.
        </p>
        <p>
          At daybreak, the giant completes its step and crushes the village. If it was never stopped, it simply continues on its way. It is still walking the following night, under a moonless sky. Behind it, cities change their names and their streets, and people find a family of strangers in their own home. On the third day, the characters’ world has ceased to exist.
        </p>
        <p>
          End with “A Rock in the Rain” in part 8. If the party is still on Masser, you can also continue the campaign with the last survivors of this world, who have a greenhouse full of air and their ship, in need of repair if it can no longer fly. Texts written on the margins of the Elder Scrolls games describe a similar catastrophe, called <em>Landfall</em>.
        </p>
      </BookSection>

      <BookSection title="5. The Return">
        <p>
          How the characters leave Masser depends on the Hope’s Hull and on the decision they made. Play only one of the following scenes.
        </p>

        <BookHeading>The Ship Can Fly</BookHeading>
        <p>
          With at least 2 points of Hull, the Hope takes off. The outbound voyage required the two moons to be aligned, but on the way back Nirn draws the ship toward it, and the crew only has to let it descend.
        </p>
        <p>
          If a keeper occupies the seat, the crossing takes one night and passes without incident. The characters watch the blue light of the Pylon shrink at the foot of the crater, and the ship later sets down in a meadow.
        </p>
        <p>
          If the Pylon is destroyed, the stone that carries the ship has lost some of its power and gives out as the ground draws near. All the characters must work together to glide the Hope down, and they make a DC 14 Athletics or Survival group roll, which at least half of them must pass. On a success, the ship sets down on a lake and slides to the shore. On a failure, it crashes in a field and will never fly again. Each character then takes 2d6 damage, which cannot kill them.
        </p>

        <BookHeading>The Ship Is Disabled and a Keeper Occupies the Seat</BookHeading>
        <p>
          With 0 or 1 point of Hull, the Hope cannot take off. The keeper can open a portal to Nirn, once only. The characters pass through it one by one and arrive in a meadow, while the keeper holds it open. Tell the players that the keeper could still stand up and follow them, but that the giant would reassemble itself at once. Once the last character has gone through, give the keeper’s player time to react.
        </p>
        <p>
          The Hope is lost. Another ship will have to be built if anyone is ever to return.
        </p>

        <BookHeading>The Ship Is Disabled and the Pylon Is Destroyed</BookHeading>
        <p>
          With 0 or 1 point of Hull and no keeper, the party is stranded on Masser. The wreck of Vaelion’s ship, an hour’s walk to the west, provides the wood, metal, and sails needed to repair the Hope, which takes several months. The weakened stone is strong enough for the takeoff, and the ship glides back down.
        </p>
        <p>
          During these months, the survivors live in the greenhouse, the only room that still has air. They can go outside only with a magic lantern, and because there are so few of them, everyone argues over whose turn it is. Ask each player what helped their character hold on and whom they fell out with.
        </p>
      </BookSection>

      <BookSection title="6. Arrival at the Bastion">
        <p>
          The characters finish their journey on foot and one morning reach the bastion, the fortress where the Hope was built.
        </p>
        <ALire>
          <p>
            The air smells of wet grass. After the lightness of the moon, every step feels heavy. A rooster crows somewhere in the countryside, and the sky is beginning to pale.
          </p>
          <p>
            The bastion stands at the end of the road. A lantern burns above the gate, and someone is asleep against it, wrapped in a blanket. At the sound of a rolling stone, the figure rises and reaches for a sword. Then she recognizes you and begins to count you.
          </p>
        </ALire>
        <p>
          <Pnj slug="sergeant-dalia-cassia">Sergeant Dalia Cassia</Pnj>, who kept the prisoners’ register at Fort Breakstone, had promised to guard this gate until the party returned. If she is dead, Corporal Tarn, a fisherman from Anvil who fought alongside the characters, keeps watch in her place and plays her part throughout the scene. Dalia asks who is missing and lets the players answer. She then has to write a report for Legate Serena, the general in charge of the expedition, and asks the characters to dictate it to her.
        </p>
        <p>
          <strong>If the Pylon is destroyed,</strong> she tells them that since the day before, the bastion’s healers have been failing every other spell and the sea has flooded the streets of a port. She asks whether they knew of these consequences before they acted, and she writes down their answer word for word.
        </p>
        <p>
          <strong>If a keeper occupies the seat,</strong> she records their name and looks up at the place where Masser should be. The new moon makes it invisible, and its light will not appear for another three nights. Dalia adds to the report that the keeper will have to be relieved, so that no one can claim not to know it, and asks who wants to sign with her.
        </p>
        <p>
          If the army of the High Elves was besieging the bastion when the party left, its tents are empty. The soldiers fled in the night when they learned that the giant was lost. If the party remained on Masser for several months, everyone believed them dead except Dalia, who continued to keep watch every night. In that case, the misfortunes she reports have been going on for months.
        </p>
        <p>
          Take a break after this scene and use it to choose the visitors for the epilogue.
        </p>
      </BookSection>

      <BookSection title="7. One Year Later">
        <p>
          The epilogue lasts about an hour. Spend a few minutes describing the state of the world, then play a short scene with each character. Finish with the visit to the keeper, if there is one.
        </p>

        <BookHeading>The World If the Pylon Is Destroyed</BookHeading>
        <p>
          A long blue scar runs across Masser. Deprived of their giant and of most of their magic, the High Elves are no longer in a position to wage war. The tides are unpredictable, and fishermen sleep in their boats for fear of losing them. Healers are relearning how to treat the sick with herbs. If you play other adventures in this world, all spells cost double for years.
        </p>
        <p>
          The characters are welcomed as heroes in most inns. In a drowned port, which you name, an innkeeper instead asks them whether they knew what their actions would lead to. Also show the places they protected during the final act, those they could not save, and the ports they evacuated.
        </p>

        <BookHeading>The World If a Keeper Occupies the Seat</BookHeading>
        <p>
          A blue point of light shines on Masser on clear nights, and children call it by the keeper’s name. The farmers of Cyrodiil find gears in their fields. The High Elves have signed a truce, but their army is intact.
        </p>
        <p>
          Legate <Pnj slug="legate-serena-aquilios">Serena</Pnj> wants to send soldiers to Masser so that the Empire alone controls the giant. Her secretary, <Pnj slug="aide-caeso-vibius">Caeso</Pnj>, would prefer to hush the matter up. Both have written to the characters to ask for their support. Ask the players whether they consulted the keeper before replying.
        </p>

        <BookHeading>Individual Scenes</BookHeading>
        <p>
          Play these scenes one after another. One evening, the character looks up at Masser. Ask the player where the character is and what their life looks like now. Remind the player of what the character wanted to put right in scenario 11, and ask whether they managed it. If Vaelion offered the character another life in scenario 14, read back the answer they gave and ask whether they still think about it.
        </p>
        <p>
          Then there is a knock at the door. Play the visit of an old acquaintance for five to ten minutes, then move on to the next player. Plan on one visitor per player, two at most. Make sure that the visitor has met the party and is alive, free, and back from Masser.
        </p>
        <p>
          The following table helps you choose. For each character, use the first line that applies. Keep Nilo’s visit for the end of these scenes, with all the players together.
        </p>
        <div className="table-wrap">
          <table className="stat-table">
            <thead>
              <tr>
                <th>The character…</th>
                <th>Visitor</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>gave their name to the captain of the demons</td><td>The Kynreeve</td></tr>
              <tr><td>promised Jazhira to look for her people</td><td>“Jazhira’s Song”</td></tr>
              <tr><td>promised Vedran to write the account of the voyage</td><td>Vedran’s daughter</td></tr>
              <tr><td>owed Joss a story in scenario 3</td><td>Joss</td></tr>
              <tr><td>was robbed by S’rifa in scenario 3</td><td>S’rifa</td></tr>
              <tr><td>negotiated with a powerful figure in the capital</td><td>That figure</td></tr>
              <tr><td>spared an enemy or still bears them a grudge</td><td>That enemy</td></tr>
              <tr><td>does not match any of these lines</td><td>Dalia, Livia, or Ammar</td></tr>
            </tbody>
          </table>
        </div>

        <BookHeading>Friends of the Party</BookHeading>
        <p>
          <strong>Dalia</strong> returns the sheet of paper that she had the character fill in before the departure, with the name of the person to notify if they did not come back, and asks whether they have been to see that person. She has also brought the Breakstone register, open to the page listing the character’s crime, and holds out a quill so that they can correct it. If she is dead, Tarn brings the sheet and the register.
        </p>
        <p>
          <strong><Pnj slug="srifa">S’rifa</Pnj></strong>, the Khajiit smuggler who escaped with the party, brings back the item she stole from the character in scenario 3. “S’rifa kept it safe for you. A thief might have taken it.” She hopes to be forgiven and invited to dinner, but mentions only the dinner.
        </p>
        <p>
          <strong><Pnj slug="ammar-al-rihad">Ammar</Pnj></strong>, the bookkeeper whose documents set everything in motion, puts the two halves of his small bone stick together on the table. He wants to know whether his theft accomplished anything. If the High Elves had captured him, he has just been released, and he never gave up the name of his contact. If he is dead, that contact, Celinne or Salim, brings the other half and asks the question for him.
        </p>
        <p>
          <strong>Livia</strong>, the courier from scenario 10, comes with her five-year-old daughter Junia, who now recognizes her mother from a distance. She suggests a game of cards and is looking for a traveling companion for her next delivery. If Livia drowned in the river, Junia’s grandmother brings the child, who would like to learn to play cards like her mother.
        </p>
        <p>
          <strong>Joss</strong>, the son of the innkeeper in Leanwell, demands the story that a character supposedly promised him the day before they met. This promise was made in another history of the world, and the child still remembers it. Let the player begin the story. If the village rang the bell or if there was fighting in the square in scenario 3, Joss also says that the High Elves came back for revenge during the winter. The watchtowers gave the alarm in time, and the villagers drove them off with spears made by Hadring, the blacksmith.
        </p>
        <p>
          <strong>Nilo</strong>, the boy from Anvil who counted the enemy sails in scenario 9, can now count to a thousand and is determined to prove it. His grandmother Odalie comes with him. If she died in the attack, he comes with Dalia, who took him in, or with a neighbor if Dalia is dead too. If the sea has drowned Anvil, Nilo explains that he lives on the hill now. He had fallen asleep during the story of the escape from Breakstone and wants to know how it ends. The players tell it together, and the child asks them about every person they leave out.
        </p>

        <BookHeading>Traveling Companions</BookHeading>
        <p>
          <strong>Irius</strong> helps his sister at the hospice, where he carries the trays. If there is a keeper, he has already calculated the date of the next crossing. He is looking for a careful person to check his figures and to persuade his sister to let him go.
        </p>
        <p>
          <strong>Helvion</strong> unrolls the plans for a new ship on the table. He asks the character to find a real flaw in them, then to volunteer for the test flight.
        </p>
        <p>
          <strong>Vedran’s daughter</strong> comes for the account of the voyage promised to her father, complete with the mistakes and the deaths. She compares it to the version told by the elders of her House, notices a passage they removed, and asks the character to come and read it in front of them.
        </p>

        <BookHeading>The Powerful of the Capital</BookHeading>
        <p>
          Use only the allies won over in scenario 8. Serena and Silene wanted the Pylon destroyed, Calara wanted it preserved, and Vedran wanted the giant’s remains. A visitor disappointed by the party’s decision says so openly. If the characters had been honest with them, the argument soon dies down. If the characters had lied, the visitor refuses to sit down and demands an explanation.
        </p>
        <p>
          <strong>Serena</strong> had required one report per week. Caeso arrives on her behalf with a list of the missing reports, a list of the lies, and some blank paper. If the party hid a young deserter in scenario 10, the Legate comes in person. She knows everything but talks about other things while she waits for the character to confess.
        </p>
        <p>
          <strong><Pnj slug="councilor-vicentius-daro">Daro</Pnj></strong>, the councilor who had Ammar locked up, returns to the character the item he had received in payment for his help, either the tablet or the Dwemer journal. In exchange, he asks that his name never be mentioned. If the characters have already spoken about him in public, he does not come, and he tells anyone who asks that he has never met them.
        </p>
        <p>
          <strong>Calara</strong> sends her students Aude, Corvus, and Tiberius, or those who survived. They bring her rulebook, with a bookmark for each violation committed by the party, and they hope to get a place on the next ship. If the characters rigged the test of the shard in scenario 8, she sends no one.
        </p>
        <p>
          <strong>Silene</strong> is waiting in the kitchen, even though its door was locked. She had forbidden anyone to write down her name. If it appears in a document, she asks for an explanation before burning it. Otherwise, she asks what there is to eat. If she is dead, a stranger wishes to pay their respects at her grave.
        </p>
        <p>
          <strong>Vedran</strong> invites the character to the test of a machine built from his copy of the Dwemer journal. If the party had removed pages from it, the machine runs backward, and one of the elders demands the missing pages.
        </p>
        <p>
          <strong>Tullus</strong>, the clerk unmasked in scenario 8, sold names to the High Elves to pay for his son’s medical care. In this case, it is the character who visits him. If Tullus was arrested, he has just been released. If the party protected the child, the boy has recovered and runs to open the door. Otherwise, Tullus is alone in a silent apartment and waits for the character to speak first.
        </p>

        <BookHeading>Former Enemies</BookHeading>
        <p>
          <strong><Pnj slug="mercenary-captain-cassian-vel">Cassian</Pnj></strong>, the mercenary from scenario 7, runs an inn with Tomas and Linneve, with whichever of them survived, or alone. He refuses to let the character pay, waits for the last customers to leave, and asks whether the character still holds a grudge against him.
        </p>
        <p>
          <strong>Larethil</strong> arrives on foot with her two sisters. She is on her way to testify before a court, at Vaelion’s trial if he is alive, and risks being convicted herself. She asks the character to come with her and tell the court what they saw.
        </p>
        <p>
          <strong><Pnj slug="agent-vaelor">Vaelor</Pnj></strong>, the spy who hunted the party, sends the character an address with no signature. He no longer has a master and is looking for work. By way of a reference, he presents his surveillance notebook, whose margins contain several portraits of the character.
        </p>
        <p>
          <strong><Pnj slug="saboteur-lucan-meroval">Lucan</Pnj></strong>, the ship’s saboteur, works in an office in the city under a false name. The character recognizes his voice while he is helping an old woman correct a letter. Lucan asks only to be allowed to finish it.
        </p>
        <p>
          <strong><Pnj slug="inquisitor-syllandil">Syllandil</Pnj></strong>, the inquisitor, is writing a history of the war. He shows the character the chapter devoted to the party, which contains one error per page, always in his own favor. He is prepared to pay a high price for a signature at the bottom of the text.
        </p>
        <p>
          <strong><Pnj slug="operative-elyndor">Elyndor</Pnj></strong>, the spy from the property room at Breakstone, has become an actor. During a performance, he spots the character in the audience and forgets his lines. His eyes beg the character to whisper the next one to him.
        </p>

        <BookHeading>The Kynreeve</BookHeading>
        <p>
          The Kynreeve is the officer of the Daedra, the demons who boarded the ship during the crossing. Among his kind, giving one’s name amounts to promising a favor. He appears at the home of the character who gave him theirs and claims what he is owed. The player invents this favor and decides whether the character grants it. If the demon carved his mark on the Hope instead, no one erased it, and the ship made it home, the mark begins to glow one night in the empty hangar.
        </p>

        <BookHeading>Jazhira’s Song</BookHeading>
        <p>
          This scene concerns the character who promised Jazhira to look for any trace of her people, who left to fetch grain on Nirn several centuries ago. Two little girls, Nisha and Zaira, were aboard their ship, which never returned.
        </p>
        <p>
          The character travels through Elsweyr, the land of the Khajiit, with Jazhira’s lullaby as their only clue. In one village, a very old woman interrupts them because they have forgotten the ending. In the version she knows, an aunt stayed behind on the moon, and two little girls come down from the sky with their pockets full of grain. Her grandmother learned this song from her own grandmother, and it goes back to someone named Nisha. The two children therefore arrived alive.
        </p>
        <p>
          The old woman asks the character where they learned this tune. Let the player answer her. If a keeper occupies the seat, the Pylon has let them hear the song, and they pass its ending on to Jazhira. If the Pylon is destroyed, the character can still sing it while looking at the moon.
        </p>

        <BookHeading>The Dead and the Forgotten</BookHeading>
        <p>
          <strong>If a character has died,</strong> their player takes the role of one of the character’s loved ones, to whom a companion comes to break the news. Begin the scene outside the door, before the companion knocks.
        </p>
        <p>
          <strong>If a character has forgotten their anchor,</strong> give another player the role of the forgotten person, or that of a neighbor if the anchor was a place. This person meets the character in the street and asks where they have been. Then ask whether one of the character’s companions comes to remind them of the name they lost.
        </p>
        <p>
          <strong>If Vedran was lost above the crater</strong> in scenario 13, a character takes his ring back to his daughter in Morrowind, the land of the Dark Elves. She recognizes it and asks whether her father was afraid. The player chooses how to answer.
        </p>

        <BookHeading>The Visit to the Keeper</BookHeading>
        <p>
          Play this scene after all the others, including Nilo’s. For a year, the keeper has been carving one scratch per day after Jazhira’s and watching their companions from Masser. Ask the keeper’s player what they would like to say to them and what has become of their gifts. If the keeper is an ally, play the role yourself.
        </p>
        <p>
          Then footsteps echo in the shaft. The Hope, or a smaller ship, has made the crossing again, and the crystal is once more full. Ask the players which of their characters is coming down, and whether they have come to visit or to take over. Let them play out the meeting.
        </p>
      </BookSection>

      <BookSection title="8. The Last Scene">
        <p>
          The campaign ends where it began. Read the first text, then the one that matches the party’s decision, and finally “The End.” If the characters’ world has disappeared, go directly to “A Rock in the Rain.”
        </p>
        <p>
          Many years have passed, and Fort Breakstone is a prison once more. Replace the words in brackets with the characters’ names. If the party saved Quintus, the young soldier trapped under a beam in scenario 1, he is the old jailer, and his leg never healed properly. In that case, use his name in the text.
        </p>
        <ALire>
          <p>
            It is raining on Fort Breakstone. The walls have been rebuilt, but the stones of the dungeon still bear traces of soot. A young woman is spending her first night there as a prisoner.
          </p>
          <p>
            An old jailer limps down the stairs, a torch in one hand and some bread in the other. “This was [name]’s cell,” he says. “[Name] slept across the way. One night they escaped, and they went all the way to the moon.”
          </p>
        </ALire>

        <BookHeading>If the Pylon Is Destroyed</BookHeading>
        <ALire>
          <p>
            “So they’re the ones who cracked it?” asks the prisoner.
          </p>
          <p>
            “Yes. The giant had to be stopped. My brother lived in a port, and he never forgave them for it.” The old man passes her the bread through the bars. “I lived in the giant’s path.”
          </p>
        </ALire>

        <BookHeading>If a Keeper Occupies the Seat</BookHeading>
        <ALire>
          <p>
            “So there’s really someone up there, where the blue light shines?” asks the prisoner.
          </p>
          <p>
            “Always. [Keeper’s name] was the first. They say you can see us from up there.” He passes her the bread through the bars. There is no window in the dungeon, but the young woman looks up at the ceiling and waves.
          </p>
        </ALire>

        <BookHeading>The End</BookHeading>
        <p>Then read this final text, whatever the party decided.</p>
        <ALire>
          <p>
            The jailer hangs his torch on the corridor wall and leaves it burning when he goes. His footsteps fade up the stairs, until the only sound is the rain.
          </p>
          <p>
            In the cell across the way, which had seemed empty, someone stirs. Two hands close around the bars. The prisoner breaks her bread and holds out half of it between the bars. “What’s your name?”
          </p>
        </ALire>
        <p>The campaign is over.</p>

        <BookHeading>A Rock in the Rain</BookHeading>
        <p>
          This ending replaces parts 5 through 7 and the preceding texts if the characters’ world has disappeared, that is, if dawn broke without a decision, if Vaelion took the seat, or if the party chose another history.
        </p>
        <p>
          In this new world, Fort Breakstone was never built, and the characters do not know each other. Only one of them retains a vague memory of the old world. Choose which one without telling the players.
        </p>
        <ALire>
          <p>
            Rain is falling on a mountain pass where nothing has ever been built. Someone is sheltering under a rock. They remember a corridor, a torch, and two hands on the bars of the cell across from theirs. In the village, no one believed them.
          </p>
          <p>
            Footsteps approach along the trail. Someone slips in the mud and swears. Under the rock, the other one recognizes that voice and stands up.
          </p>
        </ALire>
        <p>
          If the players ask who was sheltering under the rock, tell them. If one of them says that their character was the one climbing the trail, they are right. The campaign ends on this image.
        </p>
      </BookSection>

      <BookSection title="Conclusion">
        <p>
          Ask the players whether they would like to return to this world someday, and what they would like to see there.
        </p>
        <RuleBox title="The Age of the Void" label="For another campaign">
          <p>
            All of Tamriel now knows that it is possible to leave Nirn. The Empire and the High Elves are digging out the plans of their old ships, and some Khajiit want to go and pray on their moons. In Black Marsh, the Argonians, the lizard-folk, are growing a tree in the shape of a hull.
          </p>
          <p>
            A new campaign can begin in this era, on the day the keeper must be replaced or the moon repaired.
          </p>
        </RuleBox>

        <BookHeading>Advancement</BookHeading>
        <p>
          If you plan to play these characters again, each of them gains +1 in a skill they used during this scenario, then another +1 for the end of the act.
        </p>

        <BookHeading>Consequences</BookHeading>
        <p>
          The following table summarizes the possible endings and indicates where to find their epilogues.
        </p>
        <Bilan
          titre="The Endings of the Campaign"
          lignes={[
            { fait: 'The Pylon is destroyed.', change: 'The giant will never return. The moons are thrown off course, ports are drowned, and spells cost double for years.', quand: 'Part 7' },
            { fait: 'A keeper occupies the seat.', change: 'The giant remains dismantled as long as the seat is occupied. The keeper will have to be replaced before they die and protected from those who covet their place.', quand: 'Part 7' },
            { fait: 'The party promised to relieve the keeper.', change: 'This requires a ship that can fly and a full crystal. The keeper waits and watches the preparations from Masser.', quand: 'Part 7, “The Visit to the Keeper”' },
            { fait: 'The party evacuated ports before destroying the Pylon.', change: 'These ports were empty when the sea came in, and the others are drowned. The keeper of the three days has lost their anchor, or their entire memory in the case of an ally.', quand: 'Part 7' },
            { fait: 'Vaelion took the seat, the party chose another history, or dawn broke without a decision.', change: 'The characters’ world has disappeared. The epilogue set one year later is not played.', quand: 'Part 8, “A Rock in the Rain”' }
          ]}
        />
      </BookSection>
    </ScenarioPage>
  )
}
