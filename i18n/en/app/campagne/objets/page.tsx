import Link from 'next/link'
import { BookHeading } from '@/components/BookHeading'
import { BookPage } from '@/components/BookPage'
import { BookSection } from '@/components/BookSection'
import { Hero } from '@/components/Hero'
import { Pnj } from '@/components/Pnj'
import { RuleBox } from '@/components/RuleBox'
import { scenarioHref } from '@/lib/scenarios'

export const metadata = { title: 'Items and Artifacts' }

export default function Page() {
  return (
    <BookPage>
      <Hero
        art="objets"
        eyebrow="For the game master only"
        title="Items and Artifacts"
        subtitle="The documents, treasures, and machines of the campaign, with their properties, where they are found, and the part they play in the story."
      />

      <BookSection title="Introduction">
        <p>
          This chapter presents the important items of the campaign in the order in which the characters discover them. Each entry explains what the item is, where it is found, and what it is for, then what happens if the party loses it or has it stolen.
        </p>
        <p>
          Most of these items are the work of the Dwemer, a people of engineers who lived beneath the mountains and vanished in an instant thousands of years ago. Many of their machines still work. The Thalmor, the faction that rules the High Elves, are secretly buying the parts. They are using them to rebuild the Numidium, a metal giant that no army can stop.
        </p>
        <p>
          The giant does have a weakness: it stops moving in the light of Masser, the great red moon. On that moon stands an ancient machine, the Aetherius Pylon, which can stop it for good. Archmage <Pnj slug="archmage-vaelion-sul">Vaelion Sul</Pnj>, who rebuilt the Numidium, also wants to reach the Pylon. He plans to use it to erase the Empire from the history of the world.
        </p>
      </BookSection>

      <BookSection title="The Documents of Fort Breakstone">
        <p>
          The following four items appear in scenario 1, <Link href={scenarioHref('act-i/prison-escape')}>The Night Breakstone Burned</Link>, in which the characters escape from an Imperial prison that the Thalmor have just stormed.
        </p>

        <BookHeading>The Dossier</BookHeading>
        <p>
          The dossier is a flat leather case containing three documents stolen from the Thalmor by <Pnj slug="ammar-al-rihad">Ammar al-Rihad</Pnj>, a merchant’s bookkeeper. Ammar turned them over to the Empire, hoping for a scandal. Fearing a war, the Empire covered up the matter and locked him in Fort Breakstone along with his evidence.
        </p>
        <p>
          The case is closed with a wax seal showing three eagle feathers, the secret emblem of the Thalmor. Draw this symbol for the players the first time it appears, because they will see it again on a wanted poster, on crates, and on a ring.
        </p>
        <ul className="mb-4 list-disc space-y-2 pl-6">
          <li><strong>The purchase list</strong> records hundreds of Dwemer parts delivered near Alinor, the High Elves’ capital.</li>
          <li><strong>The map</strong> leads to the Hollow Brass, the ruin in scenario 6. It is covered in figures that only a scholar can interpret.</li>
          <li><strong>The order</strong>, signed by Vaelion Sul, commands that everyone who has read the other two documents be silenced.</li>
        </ul>
        <p>
          The dossier is in the property room, on the upper floor of the fort. The spy <Pnj slug="operative-elyndor">Elyndor</Pnj> has just gotten his hands on it and, if no one stops him, he flees with the case when the clock reaches 4 segments at the latest.
        </p>
        <p>
          Later in the campaign, a character who shows the dossier to someone troubled by the matter gains a +2 bonus to their Speech roll.
        </p>

        <BookHeading>The Copy of the Map</BookHeading>
        <p>
          Three weeks before the attack, the smuggler <Pnj slug="srifa">S’rifa</Pnj>, who had not yet been arrested, was crossing the fort in the middle of the night with her goods when she came across the dossier. She opened the case and thought she had found a treasure map. She therefore copied the map and the symbol of the three feathers, glued the seal back on, and sewed her copy into the lining of her jacket.
        </p>
        <p>
          This copy makes it possible to continue the campaign if the party does not have the dossier. S’rifa hands it over in scenario 2 or 3, in return for the promise of a favor that she will call in at the capital. If the characters abandoned her, fell out with her, or refuse to make this promise, the copy ends up with <Pnj slug="riven-sloane">Riven Sloane</Pnj>, a forger in Leanwell, who gives it to them in scenario 3. It leads to the ruin but has no value as evidence.
        </p>
        <p>
          If the Thalmor recover the dossier, they notice that the seal has been glued back on. They conclude that a copy exists and begin searching for it.
        </p>

        <BookHeading>Councilor Daro’s Letter</BookHeading>
        <p>
          This letter is signed by <Pnj slug="councilor-vicentius-daro">Vicentius Daro</Pnj>, one of the most powerful men in the capital. In it, he orders that Ammar be hidden and that nothing be said about him, which proves that the Empire knew about the matter.
        </p>
        <p>
          The letter is in the office of <Pnj slug="captain-rorik-varo">Captain Varo</Pnj>, the commander of the fort, who is burning all his other records. Varo entrusts it to the characters if they convince him of their innocence. They can also steal it from him, but in either case they must act before the tower that houses the office collapses, at 4 segments.
        </p>
        <p>
          In scenario 8, Daro is so eager to get his letter back that he signs a deal in exchange for it, with no roll required. Shown to <Pnj slug="legate-serena-aquilios">Legate Serena Aquilios</Pnj>, a general from whom the councilor concealed the matter, it grants a +2 bonus.
        </p>

        <BookHeading>Half of a Small Bone Stick</BookHeading>
        <p>
          Caravanners use this token to recognize one another. Two people who trust each other split a bone stick lengthwise, and each keeps one half. Anyone who later presents one of the halves to the holder of the other is welcomed as a friend.
        </p>
        <p>
          Ammar hides his half in his sleeve. If the characters have brought him safely to the village, he gives it to them in scenario 3. Otherwise, they obtain it earlier, in scenario 1 or 2: Ammar hands it to them before he dies, or leaves it within their reach when they flee without him or the soldiers take him away.
        </p>
        <p>
          The other half belongs to the contact the characters meet in the city in scenario 4, either the archivist <Pnj slug="archivist-celinne-fairmont">Celinne Fairmont</Pnj> or the merchant <Pnj slug="factor-salim-jarin">Salim Jarin</Pnj>. Presenting the stick grants a +2 bonus to the first Speech roll made to win this contact over.
        </p>
        <p>
          If Ammar survives the campaign, he brings the two halves back together in scenario 15.
        </p>
      </BookSection>

      <BookSection title="The Treasures of the Hollow Brass">
        <p>
          In scenario 6, the party explores the Hollow Brass, a Dwemer ruin whose workshop had been fitted out for a voyage to the moon. The first three items in this section are found there. The mercenary <Pnj slug="mercenary-captain-cassian-vel">Cassian Vel</Pnj>, who is in the pay of the Thalmor, is waiting for the party outside the ruin and tries to seize the tablet and the shard in scenario 7.
        </p>

        <BookHeading>The Tablet</BookHeading>
        <p>
          This heavy metal plate bears the plans for a flying ship and the route to Masser. A character carrying it on their back takes a -2 penalty to Athletics and Stealth rolls. A sheet of paper, a stick of charcoal, and half an hour are enough to copy it, with no roll required.
        </p>
        <p>
          If the tablet is wrenched crookedly from its frame, a corner breaks off and part of the route is lost. In scenario 10, the scholar <Pnj slug="mananaut-savant-irius-quill">Irius Quill</Pnj> has to calculate this route, and the DC of the roll then becomes 16. The same applies if the party no longer has a tablet. The campaign can continue all the same, because the engineers’ journal is enough to build the ship.
        </p>
        <p>
          If Vaelion obtains the tablet or a copy of the route, he knows where to land on the moon. He and his guards then act first in the battle of scenario 14.
        </p>

        <BookHeading>The Engineers’ Journal</BookHeading>
        <p>
          Several Dwemer shipbuilders in succession kept this notebook, whose metal pages are bound by a ring. In it, they explain that the ship flies by means of aetherium, a blue crystal. Ordinary magic fades with distance from the world, whereas the power of aetherium remains constant.
        </p>
        <p>
          One note recommends setting out on the evening when the two moons become one. This happens once a month, when the small moon passes in front of the large one, and it determines the date of departure in Act III.
        </p>
        <p>
          A character who spends an evening studying the journal gains a +2 bonus to one roll involving the ship or the Void, the black expanse between the world and its moons. This benefit is available once per scenario. Cassian does not know the journal exists, and nothing in the campaign can take it from the party.
        </p>

        <BookHeading>The Shard</BookHeading>
        <p>
          The shard is a sliver of blue aetherium the size of a thumb. It is ice-cold to the touch and gives off a very low note, felt first in the teeth. It once powered the entire ruin, but above all it is the key to the Aetherius Pylon, which no one can wake without it.
        </p>
        <p>
          The shard cannot make the characters’ ship fly. It is strong enough to power machines that rest on the ground, but it takes a far larger stone to lift a vessel and its fifteen passengers. Make this clear to the players if they consider using it that way.
        </p>
        <p>
          Near a working Dwemer machine, the shard’s note rises in pitch. Its bearer therefore gains a +2 bonus to Perception rolls made to detect such machines. The machines hear the shard as well and attack its bearer first.
        </p>
        <p>
          <Pnj slug="mercenary-mage-linneve">Linneve</Pnj>, the mage in Cassian’s service, can sense the shard from less than ten paces away. Once the party has moved into the bastion, its fortress, the shard is kept in a lead casket.
        </p>
        <p>
          If the shard is stolen in scenario 7, the characters can take it back that same night. If they fail to do so, the Thalmor bring it to Anvil, an Imperial port, where they use it to locate another aetherium stone. The party automatically recovers it there in scenario 9.
        </p>

        <BookHeading>Captain Cassian’s Orders</BookHeading>
        <p>
          Cassian carries his patron’s letter on him, and the characters can steal it or take it after a fight. It demands the tablet, the shard, and the death of the witnesses. Cassian has decided to disobey this last instruction.
        </p>
        <p>
          The letter is signed V. S. and ends with the sentence “The sky does not wait for empires.” Read it clearly to the players, because Vaelion will speak these words before the entire city of Anvil in scenario 9. In the capital, the letter grants a +2 bonus with Legate Serena or the spy <Pnj slug="whisper-agent-silene-noct">Silene Noct</Pnj>.
        </p>
      </BookSection>

      <BookSection title="The Ship and Its Parts">
        <p>
          In Act III, the characters have a ship built that can reach the moon. They have the plans, but they still lack a stone powerful enough to lift it and three rare parts.
        </p>

        <BookHeading>The Large Aetherium Stone</BookHeading>
        <p>
          This block of aetherium is as big as a head and so heavy that it takes two people to carry it. Installed at the center of the ship, it allows the vessel to fly, and the workers call it “the heart.” Vaelion had bought it for his own ship, but customs officers in Anvil confiscated the crate by chance.
        </p>
        <p>
          The characters come to collect the stone in scenario 9, <Link href={scenarioHref('act-iii/storm-over-cyrodiil')}>Storm over Cyrodiil</Link>, just as the High Elf fleet attacks the city to seize it. They leave with it in all cases, but its condition depends on the outcome of the battle.
        </p>
        <p>
          The stone is intact if the characters stop the thieves on the dock or sink their longboat in time. If the longboat gets away, the storm capsizes it, and fishermen recover a cracked stone. The ship then starts with a fault.
        </p>

        <BookHeading>The Three Ship Parts</BookHeading>
        <p>
          In scenario 11, <Link href={scenarioHref('act-iii/dawn-of-cyrodiil')}>The Hope of Cyrodiil</Link>, the characters set out to find the following parts in the order of their choice. Meanwhile, a saboteur paid by the Thalmor targets the ship.
        </p>
        <div className="table-wrap">
          <table className="stat-table">
            <thead>
              <tr>
                <th>Part</th>
                <th>Location</th>
                <th>Function</th>
                <th>Risk</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Aetherium clamp</strong></td>
                <td>Vilverin, an elven ruin near the capital, converted into an Imperial depot</td>
                <td>This Dwemer ring grips the large stone and keeps it from overheating.</td>
                <td>None if the party goes to get it in person.</td>
              </tr>
              <tr>
                <td><strong>Star chart</strong></td>
                <td>A haunted library beneath the capital</td>
                <td>It is used to navigate the Void during the crossing.</td>
                <td>If it is torn during a fight, the ship is harder to pilot in scenario 12.</td>
              </tr>
              <tr>
                <td><strong>Ward glass panes</strong></td>
                <td>A shelter in Black Marsh that Thalmor soldiers are in the process of emptying</td>
                <td>These six panes of magical glass hold the air in around the deck.</td>
                <td>If any are missing or even one is cracked, the ship takes a fault.</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          If the characters give up on one of these journeys, someone else makes it and brings back a damaged part, which counts as a fault. If the Thalmor get away with even a single pane of ward glass, they install it on Vaelion’s ship, which can then fire twice in scenario 14.
        </p>

        <BookHeading>The Hope of Cyrodiil</BookHeading>
        <p>
          For two centuries, the Empire had kept a Dwemer hull in a shed on Lake Rumare without knowing what it was. The plans from the Hollow Brass made it possible to identify it. The hull was taken apart, transported to the bastion, and repaired with old brass and new wood to become the characters’ ship.
        </p>
        <p>
          The deck is narrow and shudders with every burst of speed. The ship can carry about fifteen people and little baggage. It owes its name to the secretary <Pnj slug="aide-caeso-vibius">Caeso</Pnj>, who had a form to fill out.
        </p>
        <p>
          The ship’s sturdiness is measured in points of Hull. It has 6 and loses 1 per fault. Undetected sabotage counts as well, and the faults it causes take effect at the moment of takeoff.
        </p>
        <p>
          Always tell the players how many points remain, and remind them that the ship needs 2 to return. The rules for protecting these points during the crossing are found in scenario 12, <Link href={scenarioHref('act-iii/course-to-the-stars')}>Course for the Stars</Link>.
        </p>
      </BookSection>

      <BookSection title="The Machines of Masser">
        <BookHeading>The Aetherius Pylon</BookHeading>
        <p>
          The Pylon is a column of crystal and metal that stands at the center of a round chamber beneath the ash of Masser. Its builders have been forgotten for thousands of years. The Mananauts, the Empire’s sky explorers of old, mention it in their notebooks as the Lattice Key.
        </p>
        <p>
          The moons keep the world in a single history, the way a mooring line holds a boat to its dock. Without them, several histories would exist at the same time. The Pylon controls the moons. It can strengthen this bond or fasten the world to another history, and Vaelion has chosen one in which the Empire never existed.
        </p>
        <p>
          The Numidium exists only where several histories mingle. As soon as only one remains, it can no longer move. A legend explains this connection to the moons: the giant was to be powered by the heart of Lorkhan, a dead god whose body is said to have become the two moons, one from each half.
        </p>
        <p>
          The characters wake the Pylon with the shard in scenario 14, <Link href={scenarioHref('act-iv/the-aetherius-pylon')}>The Light of the Pylon</Link>, but the crystal is drained in one night. In scenario 15, <Link href={scenarioHref('act-iv/resolution-activation-or-failure')}>The Price of Dawn</Link>, they must therefore choose between the following two solutions before sunrise. Explain the consequences of each one clearly.
        </p>
        <ul className="mb-4 list-disc space-y-2 pl-6">
          <li><strong>Destroy the Pylon.</strong> The Numidium and the shard are destroyed with it. The moons are thrown out of balance, the sea swallows ports, and magic weakens throughout the world for years.</li>
          <li><strong>Change its setting.</strong> The Pylon takes the Numidium apart without causing any damage to the world. The shard remains in the column, and a volunteer must occupy the stone seat for the rest of their life. A Khajiit pilot named Jazhira once did so, and her body is still there.</li>
        </ul>

        <BookHeading>Vaelion’s Ship</BookHeading>
        <p>
          Thousands of years ago, the elves built flying ships to leave the world, the Sunbirds. Vaelion discovered one in a ruin and repaired it, but beneath the gilding, the wood is rotten.
        </p>
        <p>
          Without the large stone from Anvil, this ship cannot fly on its own. Vaelion has to carry it with his own magic and reaches the moon exhausted, which gives the party a chance to defeat him.
        </p>
        <p>
          During the battle in scenario 14, the ship fires on the Pylon chamber once, or twice if it is fitted with ward glass. The Hope of Cyrodiil can place itself in the line of fire, in which case it loses 2 points of Hull per shot.
        </p>
        <RuleBox label="Canon" title="The Sunbirds">
          <p>
            The Sunbirds and the Mananauts belong to the world of the Elder Scrolls games. The existence of one last Sunbird that can still fly is an invention of this campaign.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="The Numidium">
        <p>
          The Numidium, also called Walk-Brass or the Brass God, is a metal giant designed by the Dwemer, who disappeared before they could use it. Tiber Septim, the founder of the current Empire, powered it with a stone of great energy, the Mantella, and conquered the High Elves’ capital in less than an hour. Today, the High Elves are rebuilding it in their turn to use against the Empire.
        </p>
        <p>
          When the giant was destroyed, more than two centuries ago, several versions of the world blended together, and a piece of it was left in each of them. Vaelion has gathered these pieces and replaced the missing parts with Dwemer machinery. His work is completed in scenario 9, during the battle of Anvil, and the Numidium immediately begins to walk.
        </p>

        <BookHeading>Properties</BookHeading>
        <p>
          Because its components come from different worlds, the Numidium constantly vanishes and reappears as it walks. Two witnesses to the same passage may give accounts that contradict each other and are nevertheless accurate.
        </p>
        <p>
          The Numidium has neither Health nor Guard, because no attack can affect it. A character who approaches it must succeed on a DC 15 Composure roll each round. A character who discovers that they have lived through two versions of the same night must succeed on a DC 13 Composure roll. The complete rules are found in scenario 10.
        </p>
        <p>
          The giant stops moving when Masser shines and starts walking again when the moon sets. Do not reveal this weakness to the players, who are meant to discover it in scenario 10.
        </p>

        <RuleBox label="Optional, campaign invention" title="Akulakhan">
          <p>
            The game Morrowind features another metal giant, Akulakhan, an unfinished copy of the Numidium hidden beneath a volcano, Red Mountain. The Nerevarine, the hero of the game, destroys this copy in the year 427 of the Third Era. An unofficial text nevertheless imagines the Nerevarine at the giant’s controls.
          </p>
          <p>
            If your players are fond of that game, you can have Akulakhan and the Nerevarine appear during the battle in scenario 14. Their presence is explained by a Dragon Break, a moment when several histories coexist. Akulakhan crashes into the Sunbird, which does not fire, and the Hope of Cyrodiil keeps its points of Hull. The characters must still face Vaelion and deal with the Pylon themselves.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Minor Items">
        <p>
          The following table lists items of lesser importance. You can place the first nine anywhere the characters decide to search. The last five come from specific scenes, and their effects are repeated here for reference.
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
                <td>Potion of healing</td>
                <td>Restores 1d6 points of Health. Drinking it takes an action.</td>
              </tr>
              <tr>
                <td>Potion of magicka</td>
                <td>Restores 3 points of Magicka. Drinking it takes an action.</td>
              </tr>
              <tr>
                <td>Bandage kit (3 uses)</td>
                <td>Grants a +2 bonus to a Survival roll made to stabilize a wounded person.</td>
              </tr>
              <tr>
                <td>Good lockpicks</td>
                <td>A failed Lockpicking roll costs time but does not break the tool.</td>
              </tr>
              <tr>
                <td>Vial of Dwemer oil</td>
                <td>Grants a +2 bonus to one roll involving a mechanism. If spilled on the ground and lit, the oil burns for one round and deals 1d6 damage.</td>
              </tr>
              <tr>
                <td>Dwemer brass rod</td>
                <td>Grants a +2 bonus to one roll involving a Dwemer mechanism, once only. The farmer Odran’s lockbox contains one in scenario 5.</td>
              </tr>
              <tr>
                <td>Welkynd Stone</td>
                <td>This very rare crystal from elven ruins restores all points of Magicka, then goes dark.</td>
              </tr>
              <tr>
                <td>Imperial safe-conduct</td>
                <td>Grants a +2 bonus to Speech rolls when dealing with a guard, as long as the name written on the document remains believable. Legate Serena gives one to her allies in scenario 8.</td>
              </tr>
              <tr>
                <td>Three-feather ring</td>
                <td>Allows its wearer to pass for an envoy of the Thalmor when dealing with one of their members, for the length of one conversation. Cassian wears one in scenario 7.</td>
              </tr>
              <tr>
                <td>Wanted poster</td>
                <td>Obtained in scenario 3. Its seal proves that the false merchants serve the Thalmor. It is useful again in scenario 4.</td>
              </tr>
              <tr>
                <td>Celinne’s Dwemer manual or Nahla’s mine survey</td>
                <td>Grants a +2 bonus to one Lore roll in the Hollow Brass.</td>
              </tr>
              <tr>
                <td>Sleeves of Vaelion’s guards</td>
                <td>Sewn into the cloth of each is a piece of the drawing that explains how to wake the Pylon.</td>
              </tr>
              <tr>
                <td>Vaelion’s notebook</td>
                <td>Reveals in scenario 15 what it costs to occupy the Pylon’s seat, if no one else can explain it.</td>
              </tr>
              <tr>
                <td>Order signed by Olvar</td>
                <td>Signed by the commander of Anvil, it grants a +2 bonus with the keeper of the Vilverin depot in scenario 11.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </BookSection>
    </BookPage>
  )
}
