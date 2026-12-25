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

export const metadata: Metadata = { title: 'Whispers in the Great City' }

export default function Page() {
  return (
    <ScenarioPage id="act-ii/city-of-paper-and-quiet-knives">
      <BookSection title="Introduction">
        <p>
          This scenario opens Act II. The characters arrive in a great city on the Iliac Bay with a map of a mountain ruin, the Hollow Brass, and no way to decipher the notes written on it. A friend of Ammar’s, the bookkeeper who stole the map, could read them, but that friend has been in hiding for several weeks.
        </p>
        <p>
          The party has three days to find this person, secure their help, and then spy on a secret meeting of the Thalmor, the faction that rules the High Elves. In the meantime, a spy is questioning the townsfolk about the characters. Every careless act brings him closer and may lead to their arrest.
        </p>

        <BookHeading>Background</BookHeading>
        <p>
          Justiciar Larethil let the characters slip away in Act I, and the Thalmor have handed the search to <Pnj slug="agent-vaelor">the spy Vaelor</Pnj>, a young High Elf with charming manners. Vaelor’s orders are to recover the documents stolen by the bookkeeper <Pnj slug="ammar-al-rihad">Ammar al-Rihad</Pnj>, seize any copies, and identify everyone who has read them. He is certain that the fugitives will look for a scholar, and he is waiting for them in the city.
        </p>
        <p>
          Vaelor poses as an antiquarian who has been robbed and promises a reward to anyone who helps him. This cover story gives him access to the gate register and an excuse to question the healers. In Wayrest, the guards know what he really does and have orders to assist him.
        </p>
        <p>
          The documents prove that the Thalmor are secretly buying machines made by the Dwemer, a people of engineers who vanished thousands of years ago. The parts are being used to rebuild the Numidium, a giant made of metal. No one in the city knows that name, not even Vaelor. Do not reveal it to the players.
        </p>
      </BookSection>

      <BookSection title="Running the Adventure">
        <BookHeading>Two Possible Cities</BookHeading>
        <p>
          The scenario takes place in Wayrest or in Sentinel, depending on the destination chosen at the end of scenario 3. Both cities share the same map, inhabitants, and events, and the following table summarizes the differences. Passages that apply to only one city always name it. Everything else applies to both. Ammar’s friend is referred to as <strong>the contact</strong>.
        </p>
        <div className="table-wrap">
          <table className="stat-table">
            <thead>
              <tr>
                <th></th>
                <th>Wayrest</th>
                <th>Sentinel</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Thalmor</strong></td>
                <td>Permitted to investigate, with the guard’s help</td>
                <td>Banned, present under false identities</td>
              </tr>
              <tr>
                <td><strong>Advantage</strong></td>
                <td>Forged papers give +2 to Speech</td>
                <td>A bribe gives +2 to Speech</td>
              </tr>
              <tr>
                <td><strong>Contact</strong></td>
                <td>Celinne Fairmont, archivist</td>
                <td>Salim Jarin, merchant</td>
              </tr>
              <tr>
                <td><strong>Meeting place</strong></td>
                <td>Theodric Marelle’s apartment</td>
                <td>The Three Jars warehouse</td>
              </tr>
              <tr>
                <td><strong>Place of detention</strong></td>
                <td>An office next to the archives</td>
                <td>The hold of a ship</td>
              </tr>
            </tbody>
          </table>
        </div>

        <BookHeading>Sequence of Events</BookHeading>
        <p>
          On the first day, the characters pass through the gate (area 1), find lodging, and can explore the city as they please (areas 2 to 4). On the second day, they search for the contact with the help of a bookseller (areas 5 and 6) and meet them that evening (scene 7). On the third evening, they spy on the Thalmor meeting (scenes 8 and 9). The arrest (scene 10) can happen at any time.
        </p>
        <Plan id="act-ii/city-of-paper-and-quiet-knives" cle="ville" />
        <p>
          No two locations are more than a twenty-minute walk apart. Wherever the characters ask questions, mention a young elf in a brown coat at the end of the street, taking his leave of a passerby. This is Vaelor.
        </p>

        <BookHeading>What the Party Is Carrying</BookHeading>
        <p>
          Before you begin, check what the characters have with them. They hold either the dossier Ammar stole or the copy of the map made by the smuggler S’rifa. They also have half of a small bone stick, and the contact keeps the other half. Their shared purse contains about twenty septims, the Empire’s gold coins, or nothing if they left everything at the fort. For comparison, a good weapon is worth thirty septims.
        </p>

        <RuleBox title="Suspicion" label="Rule">
          <p>
            Suspicion measures how much the Thalmor know about the party, on a scale from 0 to 6. Keep track of it where everyone can see it, and explain the rule to the players while their characters are waiting at the city gate. It is also used in scenario 5.
          </p>
          <p>
            The party begins with 0 points. Add 1 point if the Thalmor already know the characters’ faces (see the end of scenario 3), and 1 point if they carry weapons openly in the city or wear a uniform of the Legion, the Empire’s army.
          </p>
          <p>
            Any missed roll in the city, including a group roll, raises Suspicion by 1. Combat and interrogation rolls are exceptions. When the text gives a different change in Suspicion on a failure, it replaces this point instead of adding to it.
          </p>
          <ul className="mb-4 list-disc space-y-2 pl-6">
            <li><strong>3 points.</strong> Vaelor obtains a description of the characters and passes it around the inns. The innkeeper Bren warns them and advises them to stay at the infirmary (area 4). The contact now agrees to meet them only in the cellar of the bookshop (area 5).</li>
            <li><strong>6 points.</strong> The characters are arrested. Go to scene 10, after which Suspicion drops to 3.</li>
          </ul>
          <p>
            There are three ways to lower Suspicion by 1 point, and each works only once: changing both clothes and inns, paying to have a register or a description altered, or staying hidden for a full day.
          </p>
        </RuleBox>
        <RuleBox title="Successes and Failures" label="Rule">
          <p>
            As in the previous scenarios, a roll is a failure only if it falls short of the DC by 5 points or more. If it falls short by 1 to 4 points, the action still succeeds, and the point of Suspicion the party gains is the complication. See <Link href="/regles">the rules</Link> for details.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="1. The South Gate">
        <p>
          The road ends at the south gate, where a line of travelers is waiting to be entered in the register. Read or paraphrase the text for the city you have chosen.
        </p>

        <BookHeading>In Wayrest</BookHeading>
        <ALire>
          <p>
            Dozens of bells are ringing at once behind a high rampart, each keeping its own time. Above the walls, houses with slate roofs climb the side of a hill. The wind carries a smell of wet wool and warm beer.
          </p>
          <p>
            Dried herbs are nailed to the doors outside the walls, and an old woman is selling bunches of them to travelers to keep werewolves away. Many people are buying. Under the archway, two High Elves in black and gold robes watch the line. The city guards stand one step behind them.
          </p>
        </ALire>
        <p>
          Wayrest is the city of the Bretons, a people descended from both humans and elves, and magic runs in many of their families. The province belongs to the Empire, and the peace treaty allows the Thalmor to conduct investigations there. Any official business requires the proper document. A forged one gives a +2 bonus to Speech rolls, but on a failure the fraud is discovered and Suspicion rises by 2 instead of 1.
        </p>
        <p>
          In the line, the scribe <Pnj slug="scribe-pellan-wyr">Pellan Wyr</Pnj> is complaining to anyone who will listen. The Thalmor have reserved nine shelves in the archives where he works, all on the Dwemer and the moons. “Dwemer machines, fine. But the moons! What could they possibly want with the moons?” The Thalmor are in fact preparing a voyage to Masser, the great red moon, as the characters will discover in scenario 6.
        </p>

        <BookHeading>In Sentinel</BookHeading>
        <ALire>
          <p>
            The road runs down to the sea between rows of horses for sale. Below lies a city of white walls. The clang of its forges reaches you along with the smells of cumin, tar, and manure.
          </p>
          <p>
            At the foot of the rampart, some thirty children are drilling with wooden swords under the eye of an old woman with a cane. A merchant walks past them, pointed ears showing at the edge of his hood. The drill stops. Every child watches him until he bares his head and shows the face of a Wood Elf. The drill resumes.
          </p>
        </ALire>
        <p>
          Sentinel is the great port of the Redguards, who have honored the sword since the days of Yokuda, the sunken continent their ancestors came from. When the Empire ceded the south of their homeland, Hammerfell, to the High Elves, they rejected the treaty and won back their land alone. The Thalmor are banned from the city. A bribe of one coin gives a +2 bonus to Speech rolls, but on a failure the person keeps the money and reports the party, which raises Suspicion by 2 instead of 1.
        </p>
        <p>
          A rumor has been going around the harbor since summer. Foreigners are paying the price of silver for Dwemer scrap, and a junk dealer who refused to sell them his had his shop burned down.
        </p>

        <BookHeading>The Clerk</BookHeading>
        <p>
          <Pnj slug="gate-clerk-oren-hale">Oren Hale</Pnj> has kept the gate register for eleven years. He does not much mind being lied to as long as he never has to cross anything out. “Name, trade, reason for your visit. One of you speaks for everybody.” He looks up only when one answer contradicts another.
        </p>
        <p>
          The characters face him on their own. In Wayrest, the forger <Pnj slug="riven-sloane">Riven Sloane</Pnj>, their guide since Leanwell, left them before they reached the gates, after giving them forged papers. In Sentinel, the merchant <Pnj slug="caravan-master-razzir">Ra’zzir</Pnj>, whose caravan they traveled with, has gone in through a separate entrance reserved for wagons. Give the players two minutes to agree on a story.
        </p>
        <p>
          Registering under false identities requires a DC 11 Speech roll, with a +2 bonus for Riven’s papers. On a failure, the party is let in anyway, but Oren writes “check again” next to their names. Suspicion rises by 1, or by 2 if the characters presented forged papers.
        </p>
        <p>
          If the characters give their real names, Vaelor recognizes them that very evening from his list of the fort’s prisoners, and Suspicion rises by 1. He does not have them arrested, because he is counting on them to lead him to their scholar. Suspicion does not change if Sergeant Dalia, who commanded the night watch at the fort, reported them dead in scenario 1.
        </p>
        <p>
          The party can also slip past the desk with a successful DC 12 group Stealth roll, for example by hiding under the tarp of a wagon or turning a horse loose as a distraction. In that case the register holds no trace of them. On a failure, a guard brings the characters back to Oren, who enters them with the note “check again,” and Suspicion rises by 1.
        </p>
        <p>
          If asked about his register, Oren shows them several names underlined by an antiquarian. This pleasant gentleman comes to consult it every evening, in the hope of finding the people who robbed him.
        </p>

        <BookHeading>The Second Page</BookHeading>
        <p>
          For twenty septims, Oren writes down whatever the characters dictate, with no questions asked. He also records their true description on a second page, however, and fully intends to make money from it. It takes him until the third evening to settle on a price with Vaelor. He then sells him the page, and Suspicion rises by 1.
        </p>
        <p>
          Pip, the errand boy at the inn (area 5), knows about this practice and warns the characters if they treat him well. Oren agrees to give up the page for forty septims or a good weapon, provided they come for it before the meeting on the third evening.
        </p>
      </BookSection>

      <BookSection title="2. The Dark Lantern">
        <p>
          Most travelers stay at this inn on the market square. Its owner, <Pnj slug="innkeeper-bren-kastor">Bren Kastor</Pnj>, is a former soldier who never asks his guests any questions.
        </p>

        <BookHeading>The Antiquarian</BookHeading>
        <p>
          On the first evening, if Suspicion is 2 or lower, Vaelor is dining alone in the common room. The wanted poster put up along the border has not reached him yet, and unless he has read their real names in the register, he takes the characters for ordinary travelers. He invites them to his table and buys them drinks. “Some old papers were stolen from me, and the thief won’t be able to read a word of them. If you hear of anyone asking for a translator, let me know. I’ll make it worth your while.”
        </p>
        <p>
          As they talk, Vaelor tries to learn their names, their trades, and the road they took. Play out this conversation without rolls and compare the players’ answers with what they told Oren (area 1). At the first contradiction, Vaelor smiles and writes something in his notebook, and Suspicion rises by 1.
        </p>
        <p>
          If the characters decline his invitation, Vaelor apologizes and does not press them. If they ask about the stolen papers, he mentions family letters and takes his leave. At no point does he give his name. The characters will recognize him at the meeting (scene 8).
        </p>

        <BookHeading>Exposing a Spy</BookHeading>
        <p>
          The characters may publicly accuse the antiquarian, or another of the Thalmor’s men, of being a spy. In Wayrest, the guard arrests the accuser, and the rest of the party must apologize and pay to secure their release.
        </p>
        <p>
          In Sentinel, the crowd drives the spy out of the city, but the whole neighborhood has seen the characters and Suspicion rises by 2. The following night, two Thalmor soldiers in plain clothes attack them in retaliation. If the spy was Vaelor, he returns by sea before the meeting, wearing a different coat.
        </p>

        <BookHeading>The Footprints</BookHeading>
        <p>
          In the morning, Bren is mopping up wet footprints. They start at the back door, even though he locked it, and stop at the foot of the stairs. If the characters catch him at it, he hurries to wipe away the last of them. “It’s nothing. Roof’s leaking.”
        </p>
        <p>
          The footprints belong to Kesta Rook, a thief who hides in a cubbyhole under the steps. Every night she searches the guests’ bags on behalf of the Thalmor, and a magical brooch wipes her face from the memory of anyone who sees her. If a character keeps watch, she stays in her hiding place and the floor is dry in the morning. Bren notices, and this is what will convince him to ask for the party’s help. The characters will meet Kesta in scenario 5.
        </p>

        <RuleBox title="The Baker on Main Street" label="Strange event">
          <p>
            On the first day, the characters walk past a bakery on the corner of Main Street and can buy warm bread there. The next day, the shop belongs to a barber. He says he inherited it from his father, who was also a barber, and all the neighbors confirm it. The coins he gives as change are covered in flour.
          </p>
          <p>
            The Numidium is responsible for this change. Each time it is tested, a fragment of another history of the world shows through, one in which this bakery exists. Give the players no explanation before scenario 10.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="3. Lysa’s Shop">
        <p>
          West of the market, <Pnj slug="fence-lysa-venn">Lysa Venn</Pnj>, a small red-haired Breton with rings on every finger, sells crockery as a front for her business as a fence. For one coin, she lets customers who are being chased escape through a door hidden behind a curtain.
        </p>
        <p>
          Lysa buys any item at half its value and does not ask where it came from. A good weapon therefore brings fifteen septims. “I’ll give you half, sweetheart, and I never saw a thing.” An honest merchant pays full price but requires a signature on a receipt. Vaelor checks these receipts, and Suspicion rises by 1.
        </p>

        <BookHeading>Lysa’s Descriptions</BookHeading>
        <p>
          Lysa never forgets a face, and she sells descriptions to Vaelor. When Suspicion reaches 3, she is the one who has told the spy about the party. The bookseller Nahla (area 5) knows about this arrangement and sells the secret for twenty septims.
        </p>
        <p>
          Once they know, the characters can pay Lysa ten septims to give Vaelor a false description. The spy frightens her, and she gladly agrees to deceive him. Suspicion drops by 1, which counts as having a register or a description altered.
        </p>
      </BookSection>

      <BookSection title="4. The Infirmary of Mara">
        <p>
          This infirmary, built against the rampart, is dedicated to Mara, the goddess of compassion. <Pnj slug="healer-maren-dusk">Maren Dusk</Pnj>, who runs it, heals one Wound per night, with no roll. She gives a bed to anyone who carries water and changes the sheets, and does not ask their name. She can also hide a person who is being hunted, but only one, for lack of space. If asked why she takes the risk, she speaks of her mother, who treated the wounded of both sides during the war.
        </p>
        <p>
          From the second day on, Maren takes aside a character who comes to the infirmary and warns them. “A High Elf came by, an antiquarian. He wanted to know if I’d treated any burns lately. What’s that to an antiquarian?” Vaelor is in fact looking for survivors of the fire at the fort. Maren gave him the names of three patients who died last winter, but sooner or later he will find their graves.
        </p>
      </BookSection>

      <BookSection title="5. Nahla’s Bookshop">
        <p>
          The characters know the contact’s name, but the contact is refusing visitors. Ammar’s letters stopped without warning, and the contact fears that he gave them away, although Ammar named no one. The contact hardly ever leaves their rooms above their place of work and handles all business by letter. At the archives in Wayrest and at the trading office in Sentinel alike, visitors are told that the contact is traveling and that no one knows for how long. Yet a curtain moves on the floor above.
        </p>
        <p>
          If the characters begin their search on the first day, Pip approaches them that evening and Nahla receives them the next morning.
        </p>

        <BookHeading>Pip</BookHeading>
        <p>
          <Pnj slug="tavern-runner-pip">Pip</Pnj>, thirteen, is the errand boy at the Dark Lantern. He has heard the party questioning people and knows that the contact never left the city. “Traveling? I took a meat pie up there only yesterday.” He suggests that they speak to the bookseller Nahla and offers to carry a message to her for two septims, or three if it is urgent.
        </p>
        <p>
          Pip reads every letter he is given, the party’s included, and readily admits it if asked. Strangers are also paying him to watch the inn’s guests, but so far he has told them nothing but lies.
        </p>

        <BookHeading>Approaching the Contact in the Street</BookHeading>
        <p>
          The characters can also watch the contact’s place of work until the contact steps out for some air, then show their half of the bone stick. The contact recognizes it and quickly covers it with a hand. “Not here. Tomorrow night, at Nahla’s, the bookseller.” Then the contact hurries away. If the characters do this on the second day, the meeting is set for that same evening. The party then no longer needs Pip, and the contact will keep the appointment (scene 7).
        </p>

        <BookHeading>Nahla’s Bargain</BookHeading>
        <p>
          <Pnj slug="bookseller-nahla-bint-sahir">Nahla bint-Sahir</Pnj> keeps a tiny bookshop northwest of the market and arranges discreet meetings in her back room. She offers to bring the contact there that same evening in exchange for a favor.
        </p>
        <p>
          She lent an old mine survey to <Pnj slug="apprentice-sera-linne">Sera Linne</Pnj>, a translator’s apprentice, and would like the party to bring it back. “The Thalmor came asking for it yesterday. I swore I’d never owned it, and my name is written on the first page.” She cannot go herself, because a man is watching the young woman and everyone in the neighborhood knows the bookseller.
        </p>
        <p>
          The characters can pay twenty septims instead of doing the favor. Nahla then sends a porter to fetch the book, and Sera, left without protection, is abducted the following night (see area 6).
        </p>
      </BookSection>

      <BookSection title="6. Sera’s Street">
        <p>
          Sera is standing at the corner of her street, a little north of the market, too frightened to go any farther. She is twenty years old and lives twenty paces away in the home of her master, Theodric Marelle, one of the last translators of the Dwemer language. The Thalmor are forcing the old man to work for them, and they are having his apprentice followed to keep him obedient.
        </p>
        <p>
          The man watching Sera, a Thalmor soldier in plain clothes, is standing thirty paces from her, at the fishmonger’s stall. He has been examining the same fish for half an hour.
        </p>
        <Plan id="act-ii/city-of-paper-and-quiet-knives" cle="sera" />
        <p>
          Sera takes the book out of her bag and hands it to the characters willingly. “Don’t turn around. The man by the fishmonger’s, he’s been following me since this morning. You wouldn’t know of somewhere I could sleep tonight?” Maren (area 4) can take her in. Without help, Sera is abducted before dawn and held hostage to control her master.
        </p>

        <BookHeading>Protecting Sera</BookHeading>
        <p>
          Bringing Sera to the infirmary without being followed requires a DC 12 group Stealth roll, with a +2 bonus if the characters come up with a good trick to delay the watcher. On a failure, the young woman is safe, but the man can describe the people who helped her and Suspicion rises by 1.
        </p>
        <p>
          The characters can also lure the watcher into the nearby alley and overpower him. He fights alone. Once defeated, he admits that Vaelor is paying him to follow Sera, and he knows nothing more. The way to the infirmary is clear, but the man’s disappearance is noticed that evening and Suspicion rises by 1.
        </p>
        <p>
          Once she is safe, Sera reveals the contents of a note the Thalmor sent to her master. The next evening, Marelle must translate a text in front of several High Elves, at his home in Wayrest or at the Three Jars warehouse in Sentinel. She knows the place and draws a plan of it, which gives a +2 bonus to the party’s first roll during the meeting (scene 8).
        </p>

        <BookHeading>Abandoning Sera</BookHeading>
        <p>
          If the characters leave with the book without helping the young woman, Nahla keeps her promise. The next morning, Pip comes to tell them that Sera has been taken, and he asks for no payment. The characters will have a chance to free her after the meeting (scene 9).
        </p>
      </BookSection>

      <BookSection title="7. The Rendezvous">
        <p>
          On the second evening, Nahla closes her shop and takes the party into the back room, or down to the cellar if Suspicion is 3 or higher. The contact is sitting near the way out and has not taken off their coat. “Who sent you?” If no one thinks to show the bone stick, the contact eventually asks whether their friend gave them anything to pass on. The contact then joins the two halves, which fit together perfectly.
        </p>
        <p>
          The contact’s first concern is what has become of Ammar. Depending on the outcome of the previous scenarios, the characters can offer reassurance or break the news that their friend is a prisoner. The contact then notices the three-feather seal, the secret emblem of the Thalmor, on the dossier, S’rifa’s copy, or the wanted poster, and gets up to lock the door. If Ammar advised the characters in scenario 3, this tells them that the contact is not being watched and can speak freely.
        </p>

        <BookHeading>In Wayrest: Celinne Fairmont</BookHeading>
        <p>
          <Pnj slug="archivist-celinne-fairmont">Celinne Fairmont</Pnj> is a white-haired archivist, composed and exacting, with a habit of correcting other people’s grammar. She signed the order that reserved nine shelves of books for the Thalmor, and she is ashamed of it. She is afraid of losing her position, but she wants to understand why her books are being taken from her.
        </p>

        <BookHeading>In Sentinel: Salim Jarin</BookHeading>
        <p>
          <Pnj slug="factor-salim-jarin">Salim Jarin</Pnj> is a harbor merchant, stout and warm, and the father of three daughters. He rents his Three Jars warehouse to a trading house whose seal bears three feathers. He has known for months that this trading house does not exist, but he still collects the rent. On the purchase list, he recognizes deliveries that came through his dock. “Cauldrons! They swore to me they were cauldrons!” He signed for those machine parts himself, and he is afraid he will hang for it.
        </p>

        <BookHeading>Earning the Contact’s Trust</BookHeading>
        <p>
          A character can put the contact at ease with a successful DC 13 Speech or Lore roll, with a +2 bonus for Ammar’s bone stick. The contact then shares everything they understand. On a failure, they give the same explanations but demand a fine weapon or a sheet of the dossier as a pledge, to be returned after the meeting.
        </p>

        <RuleBox title="What the Contact Explains" label="Handout">
          <p>
            <strong>The purchase list.</strong> It mentions ball joints, copper pipes, and seals the size of a wagon wheel. The contact concludes that the Thalmor are assembling a gigantic machine near Alinor, the High Elf capital, but does not know what it is.
          </p>
          <p>
            <strong>The map.</strong> The Hollow Brass lies in the mountains, two days’ walk away. The trail to it starts at Milestone Seven, an old road marker whose location no one remembers. If Nahla has recovered her mine survey, she unfolds it on the table. It shows dozens of milestones, but no numbers.
          </p>
          <p>
            <strong>The order.</strong> It commands that everyone who has read the accounts be silenced, and it bears the signature of Vaelion Sul, a High Elf archmage who is the main villain of the campaign. The contact has just read them too and realizes what this means. “How many people know about this?”
          </p>
          <p>
            If some of the documents are missing, the contact draws on their own knowledge and on what S’rifa or Ammar remembers, passed on by the characters. This is enough to find the ruin. Only the originals, however, will count as evidence before a court or a councilor of the Empire.
          </p>
        </RuleBox>

        <BookHeading>News of the Meeting</BookHeading>
        <p>
          Finally, the contact reveals that a Thalmor meeting is to be held the next evening, one hour after sunset. The news came in the form of an order, delivered with the contact’s mail. In Wayrest, Celinne must have three books on the Dwemer and four chairs sent to Marelle’s home. In Sentinel, Salim must light the lamps at the Three Jars and send his watchman home, and his note also asks for four chairs. Four people are therefore expected.
        </p>
        <p>
          The contact is too well known to the Thalmor to go in person and hopes that the characters will volunteer. If they do not, Nahla asks them to name their price. If they object that they are wanted too, the contact has an answer ready. “They’re looking for you in the inns. They won’t think to search the place where they’re meeting.”
        </p>

        <BookHeading>Putting the Dossier in Safe Hands</BookHeading>
        <p>
          Before they part, the contact offers to keep the documents safe in case the characters are searched. If they accept, they gain an ally who will come to their aid if they are arrested (scene 10). If they refuse, the contact is offended and continues to give them information, but will not step in on their behalf.
        </p>
        <p>
          In Wayrest, Celinne copies the dossier. The party keeps the sheets, and the archivist keeps the copy at her home, where the Thalmor could find it. In Sentinel, Salim hides the dossier in a shipment of salt until the party leaves for the ruin.
        </p>
      </BookSection>

      <BookSection title="8. The Secret Meeting">
        <p>
          The characters have all of the third day to prepare. They can look over the location without a roll, buy rope, or borrow porters’ aprons. Show the players their version of the map. A soldier accompanies Marelle at all times, and no one can speak to him before the meeting without raising the alarm.
        </p>
        <p>
          When evening comes, two soldiers in plain clothes guard the street door and watch no other way in. Ask each player where their character takes up position. Reaching a hiding place requires no roll, and each one allows a character to see and hear what happens in the room. If several characters share the same opening, decide who is watching and who is listening.
        </p>

        <BookHeading>In Wayrest: Marelle’s Apartment</BookHeading>
        <p>
          The translator lives on the third floor of a house on Bookbinders’ Row. A service staircase, whose sixth step creaks, climbs to his landing, and the keyhole of his door is large enough to put an eye to. Across the street, a balcony faces the window, which has been left ajar. The attic, reached over the rooftops, offers a third hiding place: beside the chimney, a loose floorboard lets light and voices through.
        </p>
        <p>
          The bedroom next door is empty and connects to the main room. Its door to the landing is locked.
        </p>
        <Plan id="act-ii/city-of-paper-and-quiet-knives" cle="marelle" />

        <BookHeading>In Sentinel: The Three Jars Warehouse</BookHeading>
        <p>
          The meeting is held in the office at the back of the warehouse, on the dock side. Porters are finishing their day’s work in the main hall. A character disguised as one of them can walk in alongside them unchallenged and pass the half-open office door several times. In the same hall, a cargo hatch leads to the basement, where it is possible to crawl beneath the gapped floorboards of the office. On the roof, a wind tower that ventilates the building opens almost directly above the table.
        </p>
        <p>
          The storeroom next door is empty and connects to the office. Its doors to the dock and to the main hall are locked.
        </p>
        <Plan id="act-ii/city-of-paper-and-quiet-knives" cle="jarres" />

        <BookHeading>The Participants</BookHeading>
        <p>When the characters are in position, read or paraphrase the following text.</p>
        <ALire>
          <p>
            A lamp lights a table with four chairs around it. A tall, white-haired High Elf is gathering papers into a perfectly straight stack. Across from him, an old man bends over an open book, sweating, a full glass of water near his hand. In the next chair, a bearded soldier with a scarf knotted around his neck is turning a large new ring on his finger.
          </p>
          <p>
            The fourth chair is empty. A young elf in a long brown coat stands near the door, holding a notebook. “You have been looking for them for two weeks, Vaelor,” says the white-haired elf without looking up.
          </p>
        </ALire>
        <p>
          Characters who met the antiquarian at the inn recognize him and learn his name if they did not already know it. The white-haired elf is <Pnj slug="inquisitor-syllandil">Inquisitor Syllandil</Pnj>, who presides over the meeting and supplies the construction site near Alinor with parts and scholars. The old man is Marelle. The soldier is <Pnj slug="mercenary-captain-cassian-vel">Captain Cassian Vel</Pnj>, a mercenary the characters will meet again in scenario 7. Take care to describe his scarf and his ring, which bears the three feathers.
        </p>

        <BookHeading>The Conversation</BookHeading>
        <p>
          The following exchanges can be heard without a roll. Between them, let the characters confer, change hiding places, or leave.
        </p>
        <p>
          <strong>Vaelor and the fugitives.</strong> Vaelor is not worried. The thieves are already in the city or soon will be, since they cannot read the documents. “And who is going to read them for them?” asks Syllandil. “I don’t know yet. They are going to show me.” The party has therefore put the contact in danger.
        </p>
        <p>
          <strong>Marelle and Sera.</strong> Syllandil remarks to the translator that he has not touched his glass. Marelle is not listening. “Have your men seen my apprentice? She hasn’t come home.” If the characters have hidden Sera, Syllandil does not know where she is and promises to make inquiries, with a glance at Vaelor. Otherwise, he stands and lays a hand on the old man’s shoulder. “You will see her again when the translation is finished.”
        </p>
        <p>
          <strong>Cassian and the expedition.</strong> Cassian wants to know what his men are supposed to bring back from the Hollow Brass. “Dwemer objects,” Syllandil replies. “You will have the list on the day you leave.” He adds that three shepherds from the pass were sent ahead as scouts a week ago, and that the mercenaries will follow their tracks. “And what did they find, these shepherds of yours?” asks Cassian. Vaelor admits that nothing has been heard from them.
        </p>

        <BookHeading>Three Additional Pieces of Information</BookHeading>
        <p>
          Tell the players that their characters now know the essential point: mercenaries are going to loot the Hollow Brass. If they choose to stay, three more pieces of information are within reach. Each character can make only one attempt. After each attempt, announce the current Suspicion and ask the party whether they wish to continue. If it reaches 6, the meeting ends and you go to scene 9.
        </p>
        <p>
          <strong>The departure date.</strong> Cassian asks for it in a low voice, and a character must move closer to hear it, with a successful DC 12 Stealth roll. The expedition leaves in eight days, and its scouts in four. On a failure, Vaelor turns his head and the character must back away. The contact will find out the date through other channels, but it will take a day, which reduces the party’s Head Start in scenario 5.
        </p>
        <p>
          <strong>Marelle’s translation.</strong> A character who succeeds on a DC 12 Perception roll follows the old man’s reading. The text describes the ruin, whose main gate is sealed, and states that the way in is through “the great shaft.” The party will be able to bring rope and will have a +2 bonus to the descent in scenario 6. On a failure, the character catches only the word “shaft” and gains no bonus.
        </p>
        <p>
          <strong>The sheet beside the lamp.</strong> A character can pick the lock of the adjoining room, with a DC 13 Lockpicking roll, and read the sheet through the gap of the door that connects to the meeting. They can also draw everyone’s eyes elsewhere with a spell, with a DC 15 Illusion roll, long enough to get close to the table. It is a list of payments that mentions the Dark Lantern, a sum, and three dates. Someone at the inn is therefore informing the Thalmor, and the party will have a +2 bonus to its investigation in scenario 5. On a failure, a noise alerts the four participants, and the character withdraws without having read anything.
        </p>

        <BookHeading>Interrupting the Meeting</BookHeading>
        <p>
          If the characters are considering an attack, warn the players that the noise will alert the whole street. The two soldiers come running at the first shout. Vaelor fights until he first loses Health, at which point Syllandil fills the room with smoke and escapes with him. Cassian, who has not been paid to fight, leaves. Marelle, who has taken shelter under the table, gives the party the three additional pieces of information. Suspicion rises by 2.
        </p>
        <p>
          In Sentinel, the characters can also rouse the crowd against the Thalmor. The four participants flee along the dock before they have revealed anything useful, and Suspicion rises by 2. The crowd burns down the Three Jars. Salim, ruined, takes refuge in Nahla’s cellar.
        </p>

        <BookHeading>If the Characters Do Not Come</BookHeading>
        <p>
          The contact learns of the expedition from a porter, then spends an extra day finding out when it leaves. The other two pieces of information are lost.
        </p>

        <BookHeading>Syllandil’s Secret</BookHeading>
        <p>
          The players may wonder why the Thalmor are meeting in secret in Wayrest, where the law protects them. Part of the Thalmor does not know about the machine Vaelion Sul is building, and Syllandil distrusts the city’s Justiciars, the faction’s official representatives, as much as he does the characters.
        </p>
      </BookSection>

      <BookSection title="9. After the Meeting">
        <p>
          Vaelor is the first to leave, and he meets Oren at the corner of the street. If the clerk still has a second page on the characters (area 1), he sells it to him and Suspicion rises by 1. The current Suspicion then determines what awaits the party.
        </p>
        <ul className="mb-4 list-disc space-y-2 pl-6">
          <li><strong>2 points or fewer.</strong> The participants leave one by one, and the characters slip away undisturbed.</li>
          <li><strong>3 to 5 points.</strong> Vaelor has a description of the party and has posted a man in a doorway. The lookout lets the characters come out, then raises his lantern and blows a whistle to sound the alarm.</li>
          <li><strong>6 points.</strong> An entire squad is waiting for the characters. Go to scene 10.</li>
        </ul>

        <BookHeading>The Chase</BookHeading>
        <p>
          Characters who have been spotted can lose their pursuers in the alleys with a successful DC 12 group Athletics or Stealth roll, and they then disappear into the market. On a failure, Vaelor himself catches up with them. If they throw a bag in his path, they slow him down enough to escape and Suspicion does not change. If they refuse to give up any of their belongings, they barely get away, but Vaelor has had a clear look at one of their faces and Suspicion rises by 1. If they turn and wound him, he flees at once.
        </p>
        <p>
          At the last crossroads, Vaelor calls off his men. A character hidden nearby hears him give his orders. “Tomorrow, find me their inn. And above all, find me their friends.”
        </p>

        <BookHeading>Following a Participant</BookHeading>
        <p>
          Following one of the participants requires a DC 13 Stealth roll. Syllandil stops at the room where he interrogates his prisoners, described under “Freeing Sera,” leaves his papers there, and goes home to bed. Vaelor circles the market three times and vanishes, and Cassian goes for a beer before turning in.
        </p>

        <BookHeading>Talking to Marelle</BookHeading>
        <p>
          Once Syllandil has left with his soldiers, Marelle is alone, in his apartment in Wayrest or on the dock in Sentinel. At first he takes the characters for envoys of the Thalmor. “I’ve translated all of it, I swear! Where is Sera?”
        </p>
        <p>
          If the characters have brought Sera to safety, Marelle bursts into tears. “No, don’t tell me where she is. They’d get it out of me in the end.” To thank them, he tells them about the entrance through the great shaft, which gives the same +2 bonus to the descent. If they already have this information, he gives them one that they missed during the meeting.
        </p>
        <p>
          Marelle refuses to go into hiding himself, because the Thalmor would hurt other people to find him. He will continue his work and make it take as long as he can.
        </p>

        <BookHeading>Freeing Sera</BookHeading>
        <p>
          If Sera was abducted, Marelle recognized her shawl over the arm of one of the soldiers at the end of the meeting and followed the man at a distance. He leads the characters to Syllandil’s interrogation room, an office next to the archives in Wayrest or the hold of a ship in Sentinel. The inquisitor has already left, and the young woman is locked inside.
        </p>
        <p>
          Two soldiers in plain clothes guard the entrance. The characters can get past them with a successful DC 12 group Stealth roll, or fight them, which raises Suspicion by 1. Once free, Sera takes refuge with Maren, and Marelle tells the party about the entrance through the great shaft.
        </p>
        <p>
          If the characters refuse to intervene, Syllandil holds Sera until the expedition leaves, then sends her back to her master. Neither of them will speak to the party again.
        </p>
      </BookSection>

      <BookSection title="10. The Arrest">
        <p>
          Play this scene as soon as Suspicion reaches 6. In Wayrest, a captain of the guard presents the characters with an official summons and asks them to accompany him to an office next to the archives. In Sentinel, men pull sacks over their heads and take them to the hold of a ship. In both cases, their weapons and bags are taken from them.
        </p>
        <p>
          Characters who resist face four city guards in Wayrest, or four Thalmor soldiers in plain clothes in Sentinel. If they win or escape, they spend the night in Nahla’s cellar, where Pip leads them if they do not know her yet, and Suspicion drops to 4 instead of 3. If they are defeated, they regain consciousness in front of Syllandil.
        </p>
        <ALire>
          <p>
            A tall, white-haired High Elf is writing by lamplight. He gestures for you to sit down, then finishes his sentence. Your weapons are lined up against the wall in order of size. The register from the south gate lies at his right hand.
          </p>
          <p>
            He corrects a spelling mistake in the guard’s report, blots the ink, and looks up. “A dossier was stolen from us. I know that you have read it, and I do not hold it against you. Who else has read it?”
          </p>
        </ALire>

        <BookHeading>The Interrogation</BookHeading>
        <p>
          <Pnj slug="inquisitor-syllandil">Syllandil</Pnj> has been charged with silencing everyone who has read the dossier, and he first needs a complete list of them. He therefore intends to release the characters so that they can be followed to their accomplices. Tell the players that their characters will leave this scene alive, but do not tell them why.
        </p>
        <p>
          The inquisitor calmly repeats his question. If no one answers, he announces that he will question the person who gave the party lodging and sends for Bren, or for Maren if the characters were sleeping at the infirmary. Before long, they hear Syllandil asking their host the same question on the other side of the partition. Ask the players how their characters react.
        </p>
        <p>
          If the characters ask about the machine near Alinor, Syllandil puts down his pen. “I advise you not to ask that question. I no longer ask it myself.” He does not know what the machine is for, and he is afraid to find out.
        </p>
        <p>
          Syllandil confiscates any sheets found on the characters. He does not think to search Salim’s shipment of salt. Losing the map does not prevent the campaign from continuing, because the party studied it during ten days of travel and remembers where the ruin is.
        </p>

        <BookHeading>Answering Syllandil</BookHeading>
        <p>
          <strong>Lying.</strong> A character can make up a story, or give the name of an enemy or of someone dead, with a successful DC 15 Speech roll. Syllandil releases the party and sends Vaelor off on a false trail. On a failure, he also releases the characters, but he has not believed them and orders Vaelor to follow them.
        </p>
        <p>
          <strong>Trading a sheet.</strong> Syllandil agrees to release the party in exchange for a sheet hidden elsewhere. He sends for it and keeps his word. If it was in Salim’s salt, the merchant is compromised and takes refuge with Nahla.
        </p>
        <p>
          <strong>Betraying a friend.</strong> The characters are released immediately, and soldiers set out that same night to arrest the person they named. See “Warning the Betrayed Friend.”
        </p>
        <p>
          <strong>Keeping silent.</strong> If the party agreed to put the dossier in safe hands (scene 7), the contact gets the guard drunk and has the door opened before dawn, for the characters and their host alike. Otherwise, the party must defeat the two soldiers in the corridor or wait for morning. If they wait, they are released along with their host, who has been beaten but has confessed nothing, and Vaelor follows them.
        </p>

        <BookHeading>The Release</BookHeading>
        <p>
          The characters get their weapons back on the way out, and Suspicion drops to 3. If Vaelor is following them, he works alone and takes his time. Losing him requires a DC 14 Stealth roll. On a failure, he takes note of the first door they knock on and Suspicion goes back up to 4.
        </p>
        <p>
          If the arrest takes place before the meeting, release the party by the afternoon of the third day at the latest. If they have not yet met the contact, Pip is waiting for them outside and takes them straight to Nahla’s, where scene 7 is played without waiting for evening.
        </p>

        <BookHeading>Warning the Betrayed Friend</BookHeading>
        <p>
          The person betrayed is usually the contact, who lives above their place of work, in the north of the city. The characters can get there ahead of the soldiers with a successful DC 12 group Athletics roll. The contact then takes refuge in Nahla’s cellar and continues to help them. The contact does not know who gave the name, unless the characters confess.
        </p>
        <p>
          On a failure, or if the party does nothing, the contact is arrested and Celinne’s copy of the dossier is seized. Any sheets entrusted to Salim are safe, because Nahla removed them from the salt in time. The bookseller takes the contact’s place until scenario 8.
        </p>
        <p>
          If the characters betrayed Nahla or another of the townsfolk, Pip has warned that person and the soldiers find the house empty.
        </p>
      </BookSection>

      <Adversaires
        liste={[
          { nom: 'City guard', nombre: '4', sante: 8, garde: 11, attaque: 11, degats: '1d6', note: 'In Wayrest, during the arrest. Flees at half Health.' },
          { nom: 'Thalmor soldier in plain clothes', nombre: '1 to 4 depending on the scene', sante: 12, garde: 12, attaque: 13, degats: '1d8', note: 'Targets whoever is carrying the dossier.' },
          { nom: 'The spy Vaelor', sante: 22, garde: 14, attaque: 14, degats: '1d8', note: 'Two attacks per round. Flees the first time he loses Health.' }
        ]}
      />

      <BookSection title="Conclusion">
        <p>
          The scenario ends at Nahla’s after the meeting, or the following evening if the characters spent the night in custody. The bookseller receives them in the back room, or in the cellar if Suspicion is 3 or higher. If the contact was arrested, leave out the sentence about them in the following text.
        </p>
        <ALire>
          <p>
            Nahla opens the door before you can knock, checks the street, and locks up behind you. The room is warm, and a pot of onion soup is steaming on the stove. Pip is asleep between two stacks of old papers, wrapped in his coat.
          </p>
          <p>
            At the back of the room, a candle lights a map of the mountains, torn along its folds, and three letters tucked under a glass. Your contact, who is standing, counts you at a glance and sits back down. Nahla fills the bowls. “So, what did you find out?”
          </p>
        </ALire>
        <p>
          Let the players recount the evening and pool their information. The contact tells them Syllandil’s name if they do not know it and returns any pledge taken from them. If the contact learns that Vaelor is counting on the characters to find them, they take precautions: Celinne decides to sleep at Nahla’s, and Salim to send his daughters to their aunt’s the next morning.
        </p>
        <p>
          The contact then sums up the situation. The Thalmor are assembling a machine near Alinor, and the Hollow Brass contains something it still lacks. Their mercenaries leave in eight days, a detail the contact gives only if the party overheard the date. The characters can reach the ruin in two days, but first they must locate Milestone Seven.
        </p>
        <p>
          There is no longer a list of the milestones in the city. The one in Wayrest was shipped to Alinor last month, on an order signed by Celinne herself. In Sentinel, the caravans stopped using the milestones in the days of Salim’s grandfather, and the list has disappeared.
        </p>

        <BookHeading>The Three Letters</BookHeading>
        <p>
          The contact then shows them the three letters, which are calls for help that the guard has ignored. Two come from the foot of the mountains, very close to the ruin. The third is from Bren, whose guests are being robbed and having their mail opened. The contact is convinced that one of the writers has crossed paths with the Thalmor’s men and arranges to meet the party at dawn the next day, before the Dark Lantern opens.
        </p>
        <p>
          Scenario 5 begins with that appointment, or one day later if the contact must first find out when the expedition leaves.
        </p>

        <BookHeading>If the Contact Was Arrested</BookHeading>
        <p>
          Nahla takes the contact’s place, sums up the situation herself, and presents the letters. If the characters confess to her that they betrayed the contact, she hears them out. “And when do you plan to put this right?”
        </p>

        <RuleBox title="The Disappearance of the Dwemer" label="Legend">
          <p>
            If a player asks what became of the Dwemer, the contact tells them what is known. They vanished at the same instant in all of their cities, in the middle of whatever they were doing, and left only empty clothes, still buttoned. No battlefield or graveyard was ever found. The contact’s old teacher blamed a failed experiment, but the contact is more afraid that the experiment succeeded.
          </p>
        </RuleBox>

        <BookHeading>Advancement</BookHeading>
        <p>
          Each character gains +1 in one skill they used during this scenario.
        </p>

        <BookHeading>Consequences</BookHeading>
        <p>
          Write down the current Suspicion and the events that occurred during play. The following table shows how they affect the rest of the campaign. <strong>Head Start</strong> counts the days left before the enemy scouts depart. The rule is explained at the beginning of scenario 5.
        </p>
        <Bilan
          lignes={[
            { fait: 'Suspicion is 1 or higher.', change: 'The party keeps this value at the start of the next scenario.', quand: 'Scenario 5' },
            { fait: 'The party knows the departure date.', change: 'They begin with 4 points of Head Start.', quand: 'Scenario 5' },
            { fait: 'The party does not know the departure date.', change: 'The contact spends a day finding it out. The party begins with 3 points of Head Start.', quand: 'Scenario 5' },
            { fait: 'The party knows about the entrance through the great shaft.', change: 'They bring rope and have a +2 bonus to the descent.', quand: 'Scenario 6' },
            { fait: 'The party read the list of payments.', change: 'They have a +2 bonus to the investigation of the thefts at the inn.', quand: 'Scenario 5' },
            { fait: 'Celinne copied the dossier.', change: 'Her copy will carry the same weight as the originals with the leaders of the Empire. If Suspicion reaches 6 before the party leaves, the Thalmor find it at her home.', quand: 'Scenarios 5 and 8' },
            { fait: 'Salim hid the dossier in the salt.', change: 'The Thalmor cannot find it. It is returned to the party on departure by Salim, or by Nahla if he was arrested.', quand: 'Scenario 5' },
            { fait: 'Syllandil seized sheets from the dossier.', change: 'The party will have less evidence to present in the capital of the Empire.', quand: 'Scenario 8' },
            { fait: 'The contact was arrested.', change: 'Nahla takes the contact’s place and charges for it.', quand: 'Scenarios 5 to 8' },
            { fait: 'Sera is hidden with Maren.', change: 'The infirmary cannot hide anyone else.', quand: 'Scenario 5' },
            { fait: 'Sera remained a prisoner.', change: 'She returns to her master when the expedition leaves, and both of them refuse to speak to the party. Maren can still hide one person.', quand: 'Scenario 5' }
          ]}
        />
      </BookSection>
    </ScenarioPage>
  )
}
