import Link from 'next/link'
import { BookHeading } from '@/components/BookHeading'
import { BookPage } from '@/components/BookPage'
import { BookSection } from '@/components/BookSection'
import { Hero } from '@/components/Hero'
import { Pnj } from '@/components/Pnj'
import { RuleBox } from '@/components/RuleBox'
import { scenarioHref } from '@/lib/scenarios'

export const metadata = { title: 'Items and artifacts' }

export default function Page() {
  return (
    <BookPage>
      <Hero
        art="objets"
        eyebrow="For the game master only"
        title="Items and artifacts"
        subtitle="At the bottom of a forgotten ruin, a blue crystal sings in the dark. It is the key to a machine hidden on the great red moon, and two sides are going to fight over who carries it there."
      />

      <BookSection title="In short">
        <p>
          A stolen map leads the characters to a ruin. They come back with the plans for a flying ship and a crystal, the key to a machine that stands on the moon. This page follows the items of the campaign in the order they are found, with what each one does, who might steal it, and how to keep the story going if the party loses it.
        </p>
        <p>
          Almost all of them were made by the Dwemer, a people of engineers who lived under the mountains. They vanished in an instant thousands of years ago, and their machines are still running without them. The Thalmor, the faction that rules the High Elves, are secretly buying those machines up to rebuild the Numidium, a metal giant that no army can stop.
        </p>
        <p>
          Only one thing freezes it: the sight of Masser, the great red moon. Up there, a very old machine, the Aetherius Pylon, can stop it forever. <Pnj slug="archmage-vaelion-sul">Vaelion Sul</Pnj>, the archmage who rebuilt the giant, wants to go there too. He means to use the Pylon to erase the Empire from the history of the world.
        </p>
      </BookSection>

      <BookSection title="The prison papers">
        <p>
          In scenario 1, <Link href={scenarioHref('act-i/prison-escape')}>The Night Breakstone Burned</Link>, the characters escape from an Imperial prison under attack by the Thalmor. The next four items come from that night.
        </p>

        <BookHeading>Ammar’s dossier</BookHeading>
        <p>
          It is a flat leather case, easy to hide under a shirt, with three sheets inside. <Pnj slug="ammar-al-rihad">Ammar al-Rihad</Pnj>, a merchant’s bookkeeper, had stolen them from the Thalmor and brought them to the Empire. The Empire took fright and locked him up in Fort Breakstone along with his evidence.
        </p>
        <p>
          The wax seal shows three feathers around an eye, the secret mark of the site where the giant is being built. Draw it the first time it appears. Your players will come across it again on a wanted poster, on crates, and on a ring.
        </p>
        <p>
          <strong>The purchase list.</strong> Hundreds of Dwemer parts, delivered near Alinor, the capital of the High Elves.
        </p>
        <p>
          <strong>The map.</strong> It leads to the Hollow Brass, the ruin of scenario 6, but it is covered in ciphers, and it will take a scholar to read it.
        </p>
        <p>
          <strong>The order.</strong> In it, Vaelion Sul commands that everyone who has read the other two sheets be silenced.
        </p>
        <p>
          At the fort, the case is kept upstairs, in the property room. The spy <Pnj slug="operative-elyndor">Elyndor</Pnj> has just found it, and he escapes with it on the fourth segment of the clock if no one stops him. Later on, the dossier gives +2 on Speech with anyone who is worried by the affair.
        </p>

        <BookHeading>The copy of the map</BookHeading>
        <p>
          Three weeks before the attack, and before her own arrest, the smuggler <Pnj slug="srifa">S’rifa</Pnj> was going through the prisoners’ belongings at night. She opened the case, thought she had found a treasure map, and hurriedly copied the whole thing, including the drawing of the three feathers. She stuck the wax back down and sewed her copy into the lining of her jacket.
        </p>
        <p>
          So a party without the dossier isn’t lost. S’rifa gives them her copy in scenario 2 or 3, in return for a favor she will call in at the capital. If they abandoned her or made her angry, she has sold it to the forger <Pnj slug="riven-sloane">Riven Sloane</Pnj>, in Leanwell, and he is the one who gives it to them in scenario 3. This copy is enough to find the ruin, but it proves nothing to anyone.
        </p>
        <p>
          If the Thalmor get the case back, the reglued wax puts them on the trail of the copy.
        </p>

        <BookHeading>Councilor Daro’s letter</BookHeading>
        <p>
          In this letter, <Pnj slug="councilor-vicentius-daro">Vicentius Daro</Pnj>, one of the most powerful men in the capital, gives the order to hide Ammar and say nothing. It is proof that the Empire knew. <Pnj slug="captain-rorik-varo">Captain Varo</Pnj>, the commander of the fort, burns all his papers except this one. He entrusts it to the characters if they convince him they are innocent. They can also steal it, before his tower collapses.
        </p>
        <p>
          In scenario 8, Daro signs an agreement without a roll to get his letter back. Shown to <Pnj slug="legate-serena-aquilios">Legate Serena Aquilios</Pnj>, a general who was kept in the dark, it gives +2.
        </p>

        <BookHeading>Half of a small bone stick</BookHeading>
        <p>
          When two caravanners trust each other, they split a small bone stick lengthwise and each keep one half. Years later, a stranger knocks at the door with one of the halves, and if the pieces fit together, he is welcomed as a friend.
        </p>
        <p>
          Ammar hides his up his sleeve. He gives it to the party in scenario 3, or drops it at their feet if the soldiers take him away. The other half belongs to the friend your players will go to see in the city in scenario 4, either the archivist <Pnj slug="archivist-celinne-fairmont">Celinne Fairmont</Pnj> or the merchant <Pnj slug="factor-salim-jarin">Salim Jarin</Pnj>. It is worth +2 on the first Speech roll with that friend.
        </p>
        <p>
          Ammar will come to join the two halves in the very last scenario, if he has survived.
        </p>
      </BookSection>

      <BookSection title="The treasures of the Hollow Brass">
        <p>
          Deep in the Hollow Brass, in scenario 6, a Dwemer workshop has been waiting for thousands of years for the day of a departure to the moon. The party finds three items there. On the way out, in scenario 7, the mercenary <Pnj slug="mercenary-captain-cassian-vel">Cassian Vel</Pnj> has been paid by the Thalmor to take two of them, the tablet and the crystal.
        </p>

        <BookHeading>The tablet with the plans for the ship</BookHeading>
        <p>
          This heavy metal plate bears the plans for the ship and the route to Masser. It has to be carried on someone’s back, with -2 on Athletics and Stealth. A sheet of paper and a stick of charcoal are enough to copy it in half an hour, without a roll.
        </p>
        <p>
          If it is wrenched out of its frame at an angle, it loses a corner, and a piece of the route with it. For the scholar <Pnj slug="mananaut-savant-irius-quill">Irius Quill</Pnj>, the calculation in scenario 10 then goes up to a DC of 16. The same is true if the party no longer has the tablet at all. The journal is enough to build the ship, so the campaign goes on.
        </p>
        <p>
          There is a more serious danger. With the tablet, or a copy of the route, Vaelion knows where to land on the moon. He and his guards will act first in the battle of scenario 14.
        </p>

        <BookHeading>The engineers’ journal</BookHeading>
        <p>
          Its metal pages are held together by a ring. Several Dwemer builders took turns writing in it, in different hands and with the same worries. It explains that the ship flies thanks to aetherium, a blue crystal whose power stays constant, while ordinary magic weakens far from the world.
        </p>
        <p>
          One note recommends leaving on the evening when the two moons are one. The small moon passes in front of the large one once a month, and that sentence will set the date of departure in Act III.
        </p>
        <p>
          A character who spends an evening with it gets +2 on one roll about the ship or about the Void, the black space between the world and the moons, once per scenario. Cassian doesn’t know it exists, and nothing can make the party lose it.
        </p>

        <BookHeading>The little blue crystal</BookHeading>
        <p>
          Throughout the campaign it is called “the shard.” This thumb-sized splinter of aetherium is ice-cold, and it sings a note so low that you feel it first in your teeth. It is the key to the Pylon, and no one will wake the machine without it.
        </p>
        <p>
          It used to power the entire ruin, and your players will want to try it on their ship. Tell them that it runs machines that sit on the ground, but that it takes a much bigger stone to lift one into the air with fifteen people aboard.
        </p>
        <p>
          Near a Dwemer machine that is awake, its note rises. Whoever carries it has +2 on Perception to spot them. The machines hear it too, and attack its bearer first. <Pnj slug="mercenary-mage-linneve">Linneve</Pnj>, Cassian’s mage, senses it from less than ten paces away. At the bastion, the party’s fortress, it is kept shut in a lead casket.
        </p>
        <p>
          If it is stolen in scenario 7, it can be taken back that same night. Otherwise, the Thalmor carry it to Anvil, a port of the Empire, to track down another aetherium stone, and the party is certain to recover it there in scenario 9.
        </p>

        <BookHeading>Captain Cassian’s orders</BookHeading>
        <p>
          In his pocket, Cassian has a letter he would rather nobody read. It calls for the tablet, the crystal, and the death of the witnesses, and he has decided to disobey on that last point. It can be stolen from him or picked up after a fight.
        </p>
        <p>
          It is signed V. S. and ends with “The sky does not wait for empires.” Read that sentence slowly, because Vaelion will say it in front of the whole town of Anvil in scenario 9. In the capital, the letter gives +2 with Legate Serena or with the spy <Pnj slug="whisper-agent-silene-noct">Silene Noct</Pnj>.
        </p>
      </BookSection>

      <BookSection title="What it takes to build the ship">
        <p>
          Act III revolves around a shipyard. The characters have the plans, but they still need a stone powerful enough to lift the ship, and then three parts that can’t be found on any market.
        </p>

        <BookHeading>The big stone of Anvil</BookHeading>
        <p>
          This block of aetherium is the size of a head and so heavy that it takes two people to carry it. Installed in the middle of the ship, it makes it fly, and the workers have nicknamed it “the heart.” Vaelion had bought it for his own vessel, but customs at Anvil seized the crate by chance.
        </p>
        <p>
          The party comes for it in scenario 9, <Link href={scenarioHref('act-iii/storm-over-cyrodiil')}>Storm over Cyrodiil</Link>, and the High Elves’ fleet attacks the town for the same reason. The characters leave with it whatever happens. It is intact if they stop the thieves on the dock or sink their boat in time. If the boat gets away, the storm capsizes it, and some fishermen bring back a cracked stone. The ship then starts out with a fault.
        </p>

        <BookHeading>The three parts to bring back to the shipyard</BookHeading>
        <p>
          In scenario 11, <Link href={scenarioHref('act-iii/dawn-of-cyrodiil')}>The Hope of Cyrodiil</Link>, your players choose the order of these trips. While the characters are away, a saboteur paid by the Thalmor is busy with the ship.
        </p>
        <div className="table-wrap">
          <table className="stat-table">
            <thead>
              <tr>
                <th>Part</th>
                <th>Where to find it</th>
                <th>What it does</th>
                <th>What can happen to it</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Aetherium clamp</strong></td>
                <td>In Vilverin, an elven ruin near the capital that has been turned into an Imperial vault</td>
                <td>This Dwemer ring closes around the big stone and keeps it from overheating</td>
                <td>Nothing, if the party goes to get it in person</td>
              </tr>
              <tr>
                <td><strong>Star chart</strong></td>
                <td>In a haunted library under the capital</td>
                <td>It lets the crew find their way through the Void during the crossing</td>
                <td>If it is torn in a fight, the ship is harder to steer in scenario 12</td>
              </tr>
              <tr>
                <td><strong>Ward glass panes</strong></td>
                <td>In a shelter in Black Marsh that Thalmor soldiers are emptying right now</td>
                <td>Six panes of this magical glass hold the air in around the deck</td>
                <td>If any are missing, or if even one is cracked, the ship takes a fault</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          If the characters turn down a trip, someone else goes in their place and brings back a damaged part, which counts as a fault.
        </p>
        <p>
          If the Thalmor carry off even one pane, it ends up on Vaelion’s ship, which will then fire twice in scenario 14.
        </p>

        <BookHeading>The Hope of Cyrodiil</BookHeading>
        <p>
          For two centuries the Empire had been keeping a strange wreck in a hangar on Lake Rumare without knowing what it was. The plans from the Hollow Brass gave the answer. It is a Dwemer hull, which has since been taken apart, moved to the bastion, and repaired with old brass and new wood that smells of resin.
        </p>
        <p>
          The deck is narrow, everything shakes when the ship picks up speed, and there is room for about fifteen people with little baggage. Its name comes from <Pnj slug="aide-caeso-vibius">Caeso</Pnj>, the secretary, who was in a hurry to fill in a box on a form.
        </p>
        <p>
          How much it can take is measured in points of Hull. It has 6 to begin with and loses 1 for each fault. At takeoff, you add any sabotage that has gone unnoticed. Always tell your players the total, with this reminder: it takes 2 to get home. Scenario 12, <Link href={scenarioHref('act-iii/course-to-the-stars')}>Course for the Stars</Link>, explains how to protect those points during the crossing.
        </p>
      </BookSection>

      <BookSection title="What awaits them on the moon">

        <BookHeading>The Aetherius Pylon</BookHeading>
        <p>
          Beneath the ash of Masser, a column of crystal and metal stands in the center of a round hall. Its builders have been forgotten for thousands of years. The Mananauts, the Empire’s old explorers of the sky, called it the Lattice Key in their notebooks.
        </p>
        <p>
          Picture the world as a boat, and the moons as the rope that ties it to the dock. Without them, it would have several histories at once. The Pylon controls the moons, so it can tighten the rope or tie it somewhere else, to a different history. Vaelion has chosen one in which the Empire was never born.
        </p>
        <p>
          The Numidium exists only where histories are mixed together. As soon as there is just one left, it can no longer move. A legend explains the connection. The giant was meant to run on the heart of a dead god, Lorkhan, and the moons are said to be the two halves of his body.
        </p>
        <p>
          In scenario 14, <Link href={scenarioHref('act-iv/the-aetherius-pylon')}>The Light of the Pylon</Link>, the characters wake the machine with the shard. The crystal burns out in one night. So before dawn, in scenario 15, <Link href={scenarioHref('act-iv/resolution-activation-or-failure')}>The Price of Dawn</Link>, they have to choose between two solutions, and you will tell them the price of both.
        </p>
        <p>
          <strong>Destroying the Pylon.</strong> The giant and the shard shatter with it. The moons go out of step, the sea drowns several ports, and magic is weakened everywhere for years.
        </p>
        <p>
          <strong>Changing its setting.</strong> The machine takes the giant apart without doing any harm down below. The shard stays in the column, and a volunteer sits down in the stone seat for the rest of their life. A Khajiit pilot, Jazhira, did it before them, and her body is still there.
        </p>

        <BookHeading>Vaelion’s ship</BookHeading>
        <p>
          Thousands of years ago, the elves built flying ships, the Sunbirds, to travel out of the world. Vaelion found one in a ruin and repaired it. It is covered in gilding, and the wood underneath is rotten.
        </p>
        <p>
          Without the big stone from Anvil, this ship can no longer fly on its own. The archmage carries it with his own magic and arrives exhausted, which gives the party a chance.
        </p>
        <p>
          During the battle in scenario 14, it fires on the Pylon chamber, once, or twice if it has ward glass. The Hope of Cyrodiil can put itself in the way, at a cost of 2 points of Hull per shot.
        </p>
        <RuleBox label="Canon" title="The real Sunbirds">
          <p>
            The Sunbirds and the Mananauts come from the Elder Scrolls games. The last one still able to fly is an invention of this campaign.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="The metal giant">

        <BookHeading>The Numidium</BookHeading>
        <p>
          People call it Walk-Brass, or the Brass God. The Dwemer designed this giant and vanished before they could use it. Tiber Septim, the founder of the present Empire, woke it with a stone full of energy, the Mantella, and the capital of the High Elves fell in less than an hour. Now the Thalmor are rebuilding it to use against the Empire.
        </p>
        <p>
          When it was destroyed, more than two centuries ago, several versions of the world were mixed together, and a piece of the giant was left in each of them. Vaelion has gathered the pieces and filled the gaps with Dwemer machines. The work is finished during the battle of Anvil, in scenario 9, and the giant sets out at once.
        </p>
        <p>
          Its pieces come from different worlds, so it flickers as it walks. Two neighbors who saw it go by describe two different nights, and both are telling the truth.
        </p>
        <p>
          It has neither Health nor Guard, because no blow can touch it. Getting near it takes a DC 15 Composure roll every round. Finding out that you have lived through two versions of the same night takes one at DC 13. The details are in scenario 10.
        </p>
        <p>
          It stops when Masser is shining, and starts again when the moon sets. Let your players find this weakness for themselves in scenario 10.
        </p>

        <RuleBox label="Optional, campaign invention" title="A second giant for Morrowind fans">
          <p>
            The game Morrowind has a metal giant of its own, Akulakhan, an unfinished copy of the Numidium hidden under a volcano, Red Mountain. The hero of the game, the Nerevarine, destroys it in the year 427 of the Third Era. One unofficial text, though, imagines the Nerevarine at the controls.
          </p>
          <p>
            If your table loves that game, have the two of them appear together during the battle in scenario 14. A Dragon Break, a moment when several histories exist at once, is all the explanation you need. Akulakhan crashes into the Sunbird, which doesn’t fire, and the Hope keeps its Hull. Vaelion and the Pylon are still up to the characters.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Small items to find along the way">
        <p>
          Sooner or later a player will search a cupboard you hadn’t planned for. Put one of the first nine items in it. The last five come from specific scenes, and you can look them up here when a player brings theirs out again.
        </p>
        <div className="table-wrap">
          <table className="stat-table">
            <thead>
              <tr>
                <th>Item</th>
                <th>Effect</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Healing potion</td>
                <td>Restores 1d6 Health. Drinking it takes one action.</td>
              </tr>
              <tr>
                <td>Magicka potion</td>
                <td>Restores 3 points of Magicka. Drinking it takes one action.</td>
              </tr>
              <tr>
                <td>Bandage kit (3 uses)</td>
                <td>+2 on Survival to stabilize a wounded person.</td>
              </tr>
              <tr>
                <td>Good lockpicks</td>
                <td>A failure on Lockpicking costs time but doesn’t break the tool.</td>
              </tr>
              <tr>
                <td>Vial of Dwemer oil</td>
                <td>+2 on a mechanism. Spilled on the ground and lit, it burns for one round and deals 1d6 damage.</td>
              </tr>
              <tr>
                <td>Dwemer brass rod</td>
                <td>+2 on one roll involving a Dwemer mechanism, once only. There is one in scenario 5, in the lockbox belonging to Odran, the farmer.</td>
              </tr>
              <tr>
                <td>Welkynd Stone</td>
                <td>This crystal from the elven ruins restores all Magicka, then goes dark. Very rare.</td>
              </tr>
              <tr>
                <td>Imperial safe-conduct</td>
                <td>This official pass gives +2 on Speech with a guard, as long as the name written on it is still believable. Legate Serena gives one to her allies in scenario 8.</td>
              </tr>
              <tr>
                <td>Three-feather ring</td>
                <td>Someone from the Thalmor will take the wearer for a colleague for the length of a conversation. Cassian wears one in scenario 7.</td>
              </tr>
              <tr>
                <td>Wanted poster</td>
                <td>Torn down in scenario 3, it bears a seal that proves the false merchants serve the Thalmor. It is useful again in scenario 4.</td>
              </tr>
              <tr>
                <td>Celinne’s manual, or Nahla’s mine survey</td>
                <td>+2 on one Lore roll in the Hollow Brass.</td>
              </tr>
              <tr>
                <td>Sleeves of Vaelion’s guards</td>
                <td>Each guard has sewn into theirs a piece of the drawing that explains how to wake the Pylon.</td>
              </tr>
              <tr>
                <td>Vaelion’s notebook</td>
                <td>It reveals the price of the seat in scenario 15, if no one else can explain it.</td>
              </tr>
              <tr>
                <td>Olvar’s paper</td>
                <td>Signed by the commander of Anvil, it gives +2 with the warden of Vilverin in scenario 11.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </BookSection>
    </BookPage>
  )
}
