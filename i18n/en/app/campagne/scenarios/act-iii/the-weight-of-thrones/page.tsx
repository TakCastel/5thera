import type { Metadata } from 'next'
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

export const metadata: Metadata = { title: 'Intrigue in the White-Gold Tower' }

export default function Page() {
  return (
    <ScenarioPage id="act-iii/the-weight-of-thrones">
      <BookSection title="In short">
        <p>
          Centuries ago, the empire of men sent flying ships to Masser, the great red moon. The ships devoured so much magic that they were finally abandoned. Tonight, your players enter the capital with the plans of a ship that can make the journey again, and their enemies mean to leave before they do.
        </p>
        <p>
          They need workers, gold and somewhere to hide. Five powerful people are ready to give them all of it, each in return for a promise, and the promises contradict one another. In three days, the Elder Council, the assembly that governs alongside the emperor, will vote to confiscate the plans. That gives the party two days to find a protector strong enough to make the Council back down.
        </p>
        <p>
          This is a long session. To play it over two evenings, break off during the night between the two days of visits, right after the visit that made your players angriest. To shorten it, skip S’rifa’s favor and the hunt for the traitor.
        </p>
      </BookSection>

      <BookSection title="What the players don’t know">
        <p>
          The Thalmor, the faction that rules the High Elves, have a traitor in the palace. Tullus Adrio, a minor clerk, sells them the name of every visitor. They also have a spy at the city gate, who can be recognized by her very fine gloves. She works for <Pnj slug="agent-vaelor">Vaelor</Pnj>, the spy who has been on the characters’ trail since Act II.
        </p>
        <p>
          In scenario 7, the Thalmor were still paying mercenaries to kill them. Archmage Vaelion Sul, the great enemy of the campaign, has changed his mind since that failure. He intends to awaken a very ancient machine on Masser, the Pylon, and to do that he needs the party’s small crystal. He would rather let them build their ship and bring the crystal up there for him. All Vaelor has to do is find out where the ship is being built, so he can slip an accomplice in. If the Thalmor have already stolen the crystal, the surveillance goes on, and the party can take it back in scenario 9.
        </p>
        <p>
          The giant machine in Alinor, the High Elves’ capital, is the Numidium, a metal colossus built by the Dwemer, the people of engineers who vanished thousands of years ago. The players will see it in scenario 10. Until then, nobody in the palace can confirm its name for them.
        </p>
      </BookSection>

      <BookSection title="The evidence in their packs">
        <p>
          Ask the players what they still have, and write it down. Each of these objects can convince someone.
        </p>
        <ul>
          <li><strong>The tablet</strong>: an engraved Dwemer plate, with the plans of the ship and the route to Masser.</li>
          <li><strong>The journal</strong>: its engineers’ notes, on sheets of metal. The party always has this.</li>
          <li><strong>The shard</strong>: a blue crystal the size of a thumb, made of aetherium, an extremely rare stone.</li>
          <li><strong>Ammar’s dossier</strong>: three sheets stolen from the Thalmor by Ammar, the bookkeeper locked up with them in Fort Breakstone, their prison in scenario 1.</li>
          <li><strong>Councilor Daro’s letter</strong>: the order to hide Ammar, addressed to Varo, the captain of that prison.</li>
          <li><strong>The order signed V. S.</strong>: Vaelion Sul’s order to the mercenary Cassian, in scenario 7. It calls for the tablet and the death of the witnesses.</li>
        </ul>
        <Autrement titre="If the tablet or the shard is missing">
          <p>
            The journal describes the same ship and opens the same doors. As for the shard, a customs officer passing through the palace saw a Thalmor convoy near Anvil, a port in the west, carrying a small blue crystal. The party will find it there in scenario 9.
          </p>
        </Autrement>
      </BookSection>

      <BookSection title="Expected at the gate">
        <p>
          The Imperial City stands on an island in the middle of Lake Rumare. One autumn morning, after three weeks on the road, the characters start across its great bridge.
        </p>
        <ALire>
          <p>
            Since yesterday, a white tower has been rising above the horizon, so tall that the clouds pass behind it. A whole city is packed in around it, on an island, and the bridge is thick with people. You’re moving at a crawl, stuck behind a cartload of cabbages.
          </p>
          <p>
            Above the gate, nine niches are carved into the stone. Eight of them hold a statue. The ninth is empty, and on the ground right below it, there are fresh flowers.
          </p>
          <p>
            The guard digs around under the cabbages, then turns to you. He pulls a sheet of paper from his sleeve, reads it, looks at your faces and waves you through without asking your names. Behind him, a man in a gray uniform is counting you under his breath.
          </p>
        </ALire>
        <Plan id="act-iii/the-weight-of-thrones" cle="ville" />
        <p>
          The empty niche belonged to Talos, the founder of the Empire, whose people made him a god. After the last war, the High Elves had his worship banned and his statue taken down. Every night, someone unknown leaves fresh flowers.
        </p>
        <p>
          The tower is much older. Elves raised it in the days when humans were their slaves. Alessia, a slave, led her people in revolt, took the tower and founded the first empire. In the streets, they still say that the sky will hold as long as the tower stands.
        </p>
        <p>
          The man in gray is <Pnj slug="aide-caeso-vibius">Caeso Vibius</Pnj>, secretary to Legate Serena, a general of the Legion, the Empire’s army. He has to put everything in writing, and whatever people tell him becomes a problem of wording.
        </p>
        <p>
          “You are the people with the ship? I didn’t ask you anything, and you didn’t answer.” He holds out an envelope. “This is a summons, one hour from now, for possession of illegal relics. I had to put down some sort of reason.”
        </p>
        <p>
          If the players ask how he knows about them, he looks at his shoes. “They open the mages’ mail. I requested that they stop, in writing. They opened my request.” If the characters don’t show up, he comes to fetch them at the inn with two guards and a second summons.
        </p>
        <p>
          The guard also hands them a note from their friend from Act II, the archivist <Pnj slug="archivist-celinne-fairmont">Celinne Fairmont</Pnj> or the merchant <Pnj slug="factor-salim-jarin">Salim Jarin</Pnj>. The bookseller <Pnj slug="bookseller-nahla-bint-sahir">Nahla</Pnj> wrote it if that friend was arrested. “I told the mages you were coming, and the palace read my letter. I’m angry with myself. They’re going to offer you fortunes and put a pen in your hand. See all of them before you sign.”
        </p>
        <Autrement titre="If Celinne had copied Ammar’s dossier">
          <p>
            Her copy is enclosed with the letter, unless the Thalmor seized it from her home in Act II. It is just as convincing as the original.
          </p>
        </Autrement>
        <p>
          Meanwhile, the spy in the fine gloves is picking over the apples at the stall across the way, without buying a single one. Describe her only if a character looks back.
        </p>
        <Choix
          titre="An hour to spare"
          options={[
            {
              quoi: 'Follow Caeso right away',
              suite: 'He isn’t used to being trusted, and it touches him. The party gets +2 on their first roll with him.'
            },
            {
              quoi: 'Hide the plans and everything else',
              suite: 'The whole city recommends the same place: the Waterfront, the district by the docks, where cellars are rented by the week by owners who don’t ask many questions.'
            },
            {
              quoi: 'Check whether they’re being followed',
              test: 'Perception DC 13',
              suite: 'They spot the woman in the fine gloves. If they lose her, she won’t search their belongings. If they tail her instead, they see her that evening outside the palace: a junior clerk slips her an envelope and hurries off, almost at a run.',
              rate: 'the street seems quiet to them.'
            }
          ]}
        />
        <Autrement titre="If they catch the clerk or the woman">
          <p>
            The clerk is Tullus. If the characters drag him to Caeso, play “Tullus confesses in front of his friend”. The woman belongs to the High Elf delegation, and she is released within the hour. Now that they know her face, she gives up on the search.
          </p>
        </Autrement>
        <RuleBox title="The spy’s search" label="For the GM">
          <p>
            If they neither lost her nor caught her, the spy visits their cellar or their room during the night between the two days of visits. She copies whatever she finds and puts everything back. Someone standing watch, or plans kept under a shirt, are enough to send her away with nothing.
          </p>
          <p>
            If she gets her hands on the tablet, the Thalmor know the route to Masser. Write it down for scenario 14.
          </p>
        </RuleBox>

        <BookHeading>S’rifa collects what she’s owed</BookHeading>
        <p>
          Play this scene only if the party owes a favor to <Pnj slug="srifa">S’rifa</Pnj>, the smuggler from Fort Breakstone, because she gave them her copy of a map in Act I. She is a Khajiit, one of the cat-folk, and she says “S’rifa” instead of “I”.
        </p>
        <p>
          She is waiting for them on the Waterfront. A staircase leads down to it, outside the city walls, to the docks, the cellars for rent and a cookshop that smells of fried fish. S’rifa has settled on a crate and saved them a spot.
        </p>
        <Plan id="act-iii/the-weight-of-thrones" cle="quais" />
        <p>
          “There is a paper, in the palace, that says to put S’rifa back in a cage. S’rifa paid a guard to find out where it sleeps, this paper. It sleeps with the gentleman in gray. You find it, you burn it, and you owe S’rifa nothing more.”
        </p>
        <p>
          If someone asks why she doesn’t go herself, she holds out both wrists, pressed together. “S’rifa walks through the palace door, and there you have it. You, they invite. They will even offer you a drink.”
        </p>
        <Autrement titre="If the party doesn’t go by the docks">
          <p>
            S’rifa finds them that evening outside the inn. Going back to Caeso’s office the next day doesn’t cost a box.
          </p>
        </Autrement>
        <Autrement titre="If they refuse to help her">
          <p>
            S’rifa gets paid another way. A lady in fine gloves is buying information about the party, and S’rifa sells her the address of their hiding place without guessing what she does for a living. The search will therefore take place, even if they had lost the spy.
          </p>
        </Autrement>

        <BookHeading>Caeso doesn’t know what to write</BookHeading>
        <p>
          The palace surrounds the foot of the White-Gold Tower. Caeso receives them on the ground floor, in a tiny office. In the next room, a clerk looks up from his copying and says hello. This is Tullus, and later the players will be glad to have met him.
        </p>
        <Plan id="act-iii/the-weight-of-thrones" cle="palais" />
        <p>
          He questions the characters separately. You can play this without anyone leaving the table: ask the questions in turn, to a different player each time, and don’t let the others correct the answers. Where do these objects come from? Who has seen them? Who is following you?
        </p>
        <p>
          The list of prisoners from Fort Breakstone is open on his desk. The characters’ names are on it, marked “escaped”, or “died in the fire” if Sergeant Dalia reported them dead in scenario 1. He recognized them the moment he saw them.
        </p>
        <p>
          “The Legate reads all my notes.” He dips his pen and holds it in the air above the page. “Next to your names, what do I write?”
        </p>
        <p>
          Let the players dictate the sentence to him, and write it down. Serena will read it.
        </p>
        <Choix
          options={[
            {
              quoi: 'Dictate the truth',
              suite: 'Caeso writes it all down, then trusts them in return. That evening, he comes to the inn and admits why he can’t sleep anymore: someone is selling the secrets of these offices to the Thalmor, and he doesn’t have a name.'
            },
            {
              quoi: 'All tell the same lie',
              test: 'Speech DC 12, group roll',
              suite: 'Caeso copies out their version and takes them to the Legate.',
              rate: 'their stories contradict each other. Caeso crosses out his sentence and warns Serena. She is now suspicious, and they take -2 on their first roll to reach an agreement with her.'
            },
            {
              quoi: 'Steal S’rifa’s paper',
              test: 'Pickpocket DC 13',
              suite: 'The paper goes up a sleeve, and once it’s burned, the debt is gone too. If the party told the truth, they only have to ask Caeso for it.',
              rate: 'Caeso catches the thief’s hand and blushes on their behalf. He still gives up the paper if they tell him about S’rifa, but the party takes -2 on their next roll with him.'
            }
          ]}
        />
      </BookSection>

      <BookSection title="The Legate and the Councilor argue">
        <p>
          Beneath the tower, a round, windowless room houses the Empire’s wax seals. This is the Hall of Seals. From the stairs, the characters can already hear two voices arguing about them.
        </p>
        <p>
          <Pnj slug="legate-serena-aquilios">Legate Serena Aquilios</Pnj>, fifty years old, her gray hair cropped short, has stayed on her feet, in her breastplate. <Pnj slug="councilor-vicentius-daro">Councilor Vicentius Daro</Pnj>, a round old man with pink cheeks, has taken the only good chair. He called for the plans to be confiscated, and she won a delay until the Council votes.
        </p>
        <p>“The people chasing you,” Serena asks. “How many days behind are they?”</p>
        <p>
          “Let them sit down,” says Daro. “Personally, I’d like to know who they’ve shown these plans to. I do hate finding copies at the market.”
        </p>
        <p>
          “They’re still their plans, Councilor.” She turns to the party. “For two days. On the third morning, the Council votes. Find yourselves a protector by then, and it’ll back down.”
        </p>
        <p>
          Let the players answer. If they want to plead their case before the Council, Serena warns them that it meets behind closed doors, and that nobody gets in unless a councilor invites them. She looks at Daro. “I’d gladly invite you,” he says, “but you would talk.”
        </p>
        <p>
          Until now, the palace knew there was a flying ship. Nobody had said where it was going. When the players say the word “Masser”, or when Serena finds it on the plans, the argument stops dead. She and Daro knew that the Thalmor were building an enormous machine in Alinor, and now they learn that the Thalmor are after the moon as well.
        </p>
        <p>“They’ve killed to keep this route secret,” says Serena. “When do you leave?”</p>
        <Autrement titre="If the party shows Ammar’s purchase list">
          <p>
            On it, the Thalmor are ordering brass joints as wide as wagon wheels, which would be no use on a ship. So they are building a machine too. Daro recognizes Ammar’s paper and looks away. Tell the players.
          </p>
        </Autrement>

        <BookHeading>The ship needs a stone to fly</BookHeading>
        <p>
          Serena asks how a ship like that gets off the ground. Give the answer to the player whose character is carrying the journal, and let them explain. It takes two aetherium crystals.
        </p>
        <p>
          <strong>The key</strong> is the small one, the party’s shard. It awakens a machine hidden on Masser. The journal says nothing more about it.
        </p>
        <p>
          <strong>The heart</strong> is the big one. Set in the center of the hull, it makes the ship fly. The party doesn’t have one, and nobody here has ever seen one.
        </p>
        <p>
          “Customs officers write everything down,” says Caeso from the back of the room. “I can go through their registers. All of them, if I have to.” He already looks tired.
        </p>
      </BookSection>

      <BookSection title="Two days to meet five people">
        <p>
          When the characters wake up at the inn, three invitations are waiting under their door. With Serena and Daro, that makes five appointments. Introduce each one in a sentence, then ask the players where they want to start.
        </p>
        <ul>
          <li><strong>Serena</strong>, the Legate, in the palace stable yard.</li>
          <li><strong>Daro</strong>, the Councilor, on the upper floor of the palace.</li>
          <li><strong>Calara Vorian</strong>, a scholar of the Synod, one of the great schools of mages, at her workshop in the east district.</li>
          <li><strong>Vedran Relas</strong>, an envoy from Morrowind, the land of the Dark Elves, in the delegations’ district.</li>
          <li><strong>An anonymous invitation</strong>, to the cookshop on the Waterfront. It comes from Silene Noct, a spy working against the Thalmor, but keep her name to yourself.</li>
        </ul>
        <RuleBox title="How visits work" label="Rule">
          <p>
            <strong>Time.</strong> Draw four boxes: two mornings, two afternoons. Each visit checks one. The party can split up to make two visits at once, but they’ll have to split the evidence too.
          </p>
          <p>
            <strong>The roll.</strong> If the party likes the offer, one character closes the deal with a Speech roll, DC 13. They must have found, carried or lived through the evidence they present, and a different character does it on each visit.
          </p>
          <p>
            <strong>The bonus.</strong> Each piece of evidence or favor listed under an ally’s agreement gives +2, up to +4.
          </p>
          <p>
            <strong>Missing by less than 5.</strong> The agreement goes through with one more condition: a supervisor at the shipyard, a deadline or a favor. Write it down for scenario 10. If the party refuses it when the day comes, they lose this ally’s help.
          </p>
          <p>
            <strong>Missing by 5 or more.</strong> Nobody signs today. The party can come back with a better argument, at the cost of another box.
          </p>
          <p>
            <strong>Breaking point.</strong> Every ally has a limit. Crossing it ends the agreement.
          </p>
        </RuleBox>

        <BookHeading>Serena lends a fort in the mountains</BookHeading>
        <p>
          The Legate tightens her horses’ girths as she talks, because her patrol leaves in an hour. Her father was defending the walls of this supposedly impregnable city when the High Elves took it, during the Great War, sixty years ago. She is certain they’ll be back.
        </p>
        <p>
          “I have an empty fort in the Jerall Mountains. Good walls, no roof left. It’s yours in exchange for one report a week.”
        </p>
        <p>
          “What if nothing happens?” a player will ask sooner or later. “You write that. If I don’t hear from you, I send a patrol to count the bodies.”
        </p>
        <p>
          If someone asks why the army doesn’t build the ship itself, she jerks her chin at the palace. “To order one nail, I sign three papers. Everybody reads them.”
        </p>
        <p>
          Last of all, she gives them a warning. “Vedran Relas will want a copy of your journal. He’ll be very polite about it. If it crosses the border, I’ll come and arrest you, and I’ll be less polite.”
        </p>
        <RuleBox title="The agreement with Serena" label="Closing the deal">
          <p>
            <strong>She asks for</strong> a weekly report, delivered to Caeso.
          </p>
          <p>
            <strong>She offers</strong> the fort in the Jerall Mountains, an escort and a safe-conduct valid throughout the Empire.
          </p>
          <p>
            <strong>Breaking point:</strong> a copy of the plans or the journal leaves the country.
          </p>
          <p>
            <strong>+2 for</strong> a sheet from Ammar, the order signed V. S., Daro’s letter, or saving the hamlet from the raiders in scenario 5.
          </p>
        </RuleBox>
        <Choix
          titre="What the players can tell her"
          options={[
            {
              quoi: 'Describe the attack on Fort Breakstone',
              suite: 'Serena had been told it was just a fire, and Captain Varo is in prison for losing his fort. She lets go of the girth and listens to the end. That same evening, Varo is free.'
            },
            {
              quoi: 'Show her Daro’s letter',
              suite: 'She reads it twice. “He was sitting right next to me the other night. And he didn’t say a word.” She saddles her horse herself and gallops off. It’s Daro she’s angry with, and an agreement is still possible.'
            }
          ]}
        />

        <BookHeading>Daro offers to settle everything in secret</BookHeading>
        <p>
          The Councilor’s office looks out over the rooftops. Daro fills everyone’s plate with pears before any discussion, and keeps changing the subject until they’ve all had a taste.
        </p>
        <p>
          “They’re from my sister’s place. Now then, this vote. I can have it canceled. I’ll throw in some gold, and an old arsenal up against the north wall.”
        </p>
        <p>
          Let the players ask about the price; he’s waiting for the question. “The tablet. The original, in my safe. You keep a copy, naturally. And your silence. The day this story gets told at the market, I’ll say you made it up, and I’ll be believed.”
        </p>
        <p>
          If someone asks what he’s afraid of, he gets up and closes the window. As a child, at the end of the Great War, he watched a mob burn down a neighborhood, right below here. He can still recognize the smell of the beams, some winter evenings, when the city lights its fires.
        </p>
        <RuleBox title="The agreement with Daro" label="Closing the deal">
          <p>
            <strong>He asks for</strong> the real tablet or, failing that, the real journal.
          </p>
          <p>
            <strong>He offers</strong> the cancellation of the vote, gold, access to the Council’s archives and the arsenal.
          </p>
          <p>
            <strong>Breaking point:</strong> the affair becomes public before takeoff.
          </p>
          <p>
            <strong>+2 for</strong> the tablet, his letter to Captain Varo, or the shepherd brought back alive from the Hollow Brass, the ruin in scenario 6. He loves that story and has them tell it over and over.
          </p>
        </RuleBox>
        <Choix
          titre="What makes Daro uncomfortable"
          options={[
            {
              quoi: 'Show him his letter in private',
              suite: 'He puts his hand on it and leaves it there. In exchange for the letter, he signs without a roll. If they threaten him with it, he signs too, with one more condition. If it is ever read out in public, the agreement is off.'
            },
            {
              quoi: 'Bring up Ammar',
              suite: 'He doesn’t lie. “It was one man in prison or a war. I chose prison. Is he alive?” The story about the fire came from him. He also had the fort’s prisoners described to him, and the paper the guard was holding at the gate came from his office.'
            },
            {
              quoi: 'Give him a fake tablet',
              suite: 'An old palace engraver comes up, scratches the metal with a fingernail and shakes his head. “You were quite right to try,” says Daro. “The other one, now.” The party takes -2 to close the deal with him.'
            }
          ]}
        />

        <BookHeading>Calara has waited forty years for this crystal</BookHeading>
        <p>
          <Pnj slug="magister-calara-vorian">Magister Calara Vorian</Pnj> opens the door before they’ve finished knocking. She is a thin Breton woman with a crooked cap and forearms speckled with burns. She has studied aetherium for forty years and has never owned more than a grain of it.
        </p>
        <p>
          “What did you carry it in? A bag? A canvas bag? Sit down there. No, not there, it’s wet.” She moves the stool. “One test in my tank. Just one. Then I’ll lend you my artificers.”
        </p>
        <p>
          Her artificers are smiths who work magic, the best workers anyone could want for this ship. They come with whole pages of safety instructions, mandatory for the entire shipyard. And the College of Whispers, the rival school of mages, must stay well away from it. “They steal our work, and they don’t warn you when it’s going to explode.”
        </p>
        <p>
          “Could the crystal break?” a cautious player will ask. “The crystal? Never. The tank, yes. Put these gloves on.”
        </p>
        <RuleBox title="The agreement with Calara" label="Closing the deal">
          <p>
            <strong>She asks for</strong> an immediate test on the shard, and for her instructions to be followed.
          </p>
          <p>
            <strong>She offers</strong> her artificers and an old tower on Lake Rumare.
          </p>
          <p>
            <strong>Breaking point:</strong> a member of the College of Whispers, such as Silene, comes near her workshop or her workers.
          </p>
          <p>
            <strong>+2 for</strong> the shard, or an explanation from a character who understood the plans in scenario 6.
          </p>
        </RuleBox>

        <BookHeading>The crystal begins to sing</BookHeading>
        <p>
          The test is part of the visit. Calara lays the shard at the bottom of a large glass tank, between copper rods, in front of two lamps. She checks her young apprentice’s gloves, then checks them again. Her last two students died in an accident. She only talks about it if someone asks, while putting away a tool that has already been put away.
        </p>
        <ALire>
          <p>
            For a moment, nothing happens. Then the glass starts to vibrate, on a note so low that you can feel it in your teeth. The note rises. On the shelves, the tools are shaking along with it, and a pair of tongs falls to the floor.
          </p>
          <p>
            The apprentice bends down to pick them up, then backs away, staring at the ground. The two lamps are burning behind the tank, and your shadows ought to stretch out at your backs, toward the door. They’re going the other way. Every shadow in the room is pointing at the stone.
          </p>
        </ALire>
        <Plan id="act-iii/the-weight-of-thrones" cle="atelier" />
        <p>
          The glass is going to shatter unless a voice holds the crystal’s exact note, by magic or by sheer composure. Calara is already singing, and her voice is giving out. “Somebody sing with me. Quickly, please!”
        </p>
        <Choix
          options={[
            {
              quoi: 'Hold the note with her',
              test: 'Alteration or Composure DC 14',
              suite: 'Calara writes down all her measurements and congratulates the singer in front of the entire workshop. She is ready to negotiate.',
              rate: 'the tank shatters and everyone takes 1d6 damage. Calara picks up the crystal with a smile, delighted with her measurements, and negotiates anyway.'
            },
            {
              quoi: 'Muffle the note without saying so',
              test: 'Alteration or Composure DC 14',
              suite: 'Calara thinks the crystal is very weak, and negotiates. But the protections she designs for the ship will be too light, and it will show at the final test, in scenario 11.',
              rate: 'the tank shatters and everyone takes 1d6 damage. Calara has measured the crystal’s true strength, and she negotiates.'
            },
            {
              quoi: 'Refuse the test',
              suite: 'She politely shows them out. Without a test, she won’t sign anything.'
            }
          ]}
        />
        <Autrement titre="If the party no longer has the shard">
          <p>
            Calara takes her own grain of aetherium from a double-locked box, and the scene plays out the same way.
          </p>
        </Autrement>

        <BookHeading>Silene is looking for the palace traitor</BookHeading>
        <p>
          At the back of the cookshop, a small fishwife with chapped hands has ordered for everyone. <Pnj slug="whisper-agent-silene-noct">Silene Noct</Pnj> spies for the College of Whispers, the school Calara hates, and her own superiors swear she doesn’t exist. The map of the district is in S’rifa’s scene.
        </p>
        <p>
          “Eat, we’re being watched. The Legate’s visitors are disappearing, one by one. The Thalmor have their names before they’re even out of the city.” She pulls a piece of paper from under her plate. “A fake meeting. I need somebody to plant it in Caeso’s office. If the Thalmor turn up, somebody’s reading his mail.”
        </p>
        <p>
          “Why not just tell Caeso?” a player will say. “And if it’s him?” She spears a bit of fish from the next plate over. “Another thing. My name, you never write it down. Somebody thanked me in a letter once. The Thalmor opened it. I had time to clear out. The friend who was putting me up didn’t.”
        </p>
        <RuleBox title="The agreement with Silene" label="Closing the deal">
          <p>
            <strong>She asks for</strong> an accomplice to leave her fake meeting on Caeso’s desk.
          </p>
          <p>
            <strong>She offers</strong> forged papers, hiding places and a former prison cut into the cliff above the lake, damp and forgotten.
          </p>
          <p>
            <strong>Breaking point:</strong> her name appears in writing, even in a report to Serena.
          </p>
          <p>
            <strong>+2 for</strong> a sheet from Ammar, the order signed V. S., or the help given to Kesta Rook, the thief from scenario 5 who was forced to serve the Thalmor. The party must have hidden her or turned her against them.
          </p>
        </RuleBox>
        <Choix
          options={[
            {
              quoi: 'Plant the paper in secret',
              suite: 'Any excuse will do, with no roll and no box. While someone slides the paper into a pile, Caeso pours them tea and asks if their lodgings are comfortable. What follows is played that same evening, in “The palace traitor”.'
            },
            {
              quoi: 'Let Caeso in on the secret',
              suite: 'Caeso puts the paper out himself, in plain sight, and the trap works just as well. Silene sulks a little, annoyed that they decided without her.'
            },
            {
              quoi: 'Refuse',
              suite: 'There’s no agreement. Silene wishes them luck with her mouth full.'
            }
          ]}
        />
        <Autrement titre="If the party has already unmasked the traitor">
          <p>
            The trap is no longer needed. Silene, stung at coming in second, signs without a roll.
          </p>
        </Autrement>
        <Autrement titre="If the Thalmor spy knows their hiding place">
          <p>
            Silene has heard a lady in fine gloves asking questions about them. On the first day, the party can still move before the search, at the cost of 1 box.
          </p>
        </Autrement>

        <BookHeading>Vedran has heard about a giant</BookHeading>
        <p>
          “Before anything else, tell me if you think I’m mad.” <Pnj slug="redoran-envoy-vedran-relas">Vedran Relas</Pnj>, a tall Dark Elf with a burned cheek, hasn’t even offered them a seat. “In Rimmen, on the southern border, soldiers saw a metal arm come out of the mist. Taller than a bell tower. At dawn, they looked for its tracks. The grass was standing straight.”
        </p>
        <p>
          He was told about it yesterday, and ever since, he’s been going to the window every time a cart goes by. Ask the players what they tell him. If they bring out Ammar’s purchase list, he traces the drawings with his finger. “At home, we find these parts on old Dwemer machines, only smaller. They’re knees and elbows.”
        </p>
        <p>
          Then he remembers his manners and offers tea, without taking off his coat. He comes from a land of volcanoes, and the capital feels freezing to him. He speaks for House Redoran, one of the great families of Morrowind. The Dwemer lived under the same mountains as his ancestors, and he claims a share of the inheritance for his people: a copy of the journal. “I’ve asked the Empire twice. They offered me wine.”
        </p>
        <RuleBox title="If a player exclaims that it’s the Numidium" label="For the GM">
          <p>
            They’re right, and Vedran is thinking it too. He makes sure the door is closed. “I had the same word in mind. If I write it to my elders and I’m wrong, I’m finished. Do you have proof?” Nobody has any before scenario 10. If no player works it out, Vedran keeps the idea to himself.
          </p>
        </RuleBox>
        <Autrement titre="If the Thalmor received the Dwemer parts from scenario 5">
          <p>
            The crate or the box lost that day appears on a list of deliveries copied by his smugglers. Vedran lays it in front of the party and calmly asks who they let have all that.
          </p>
        </Autrement>
        <RuleBox title="The agreement with Vedran" label="Closing the deal">
          <p>
            <strong>He asks for</strong> a complete copy of the journal for his elders. If he fails, he loses his post, and he admits it to anyone who asks.
          </p>
          <p>
            <strong>He offers</strong> experts on the Dwemer, smugglers and a fortified trading post near Cheydinhal, in the east.
          </p>
          <p>
            <strong>Breaking point:</strong> a page is missing. The elders count everything.
          </p>
          <p>
            <strong>+2 for</strong> the real journal, open on the table.
          </p>
        </RuleBox>
        <Choix
          options={[
            {
              quoi: 'Give him the complete copy',
              suite: 'He takes it in both hands and thanks each of them by name. But Serena has forbidden the journal to leave the country, and her customs officers search luggage. If she hasn’t agreed to it, she’ll find out.'
            },
            {
              quoi: 'Remove a few pages without saying so',
              test: 'Lore (Dwemer) or Illusion DC 15',
              suite: 'He signs without noticing anything. He’ll discover the deception in scenario 10.',
              rate: 'he turns the pages, stops and asks for the rest. The agreement is lost, unless the party admits why they did it.'
            }
          ]}
        />

        <BookHeading>When two allies can’t stand each other</BookHeading>
        <p>
          Serena and Vedran want opposite things, and so do Calara and Silene. The players will work that out without your help. They can give up on one of the two, or try to keep everybody.
        </p>
        <Choix
          options={[
            {
              quoi: 'Say yes to both and keep quiet',
              suite: 'Both agreements hold until the lie is discovered. The list at the end of the chapter tells you when.'
            },
            {
              quoi: 'Bring the two rivals together',
              test: 'Speech DC 13',
              prix: '1 box',
              suite: 'Play out the argument, then ask the players for their compromise. Vedran could read the journal at the shipyard, with Caeso looking on. Silene could watch the surroundings, far from Calara’s workers. This roll replaces the other two, with +2 for a piece of evidence that works on either rival. On a success, they both sign.',
              rate: 'the rivals storm out. If one had already signed, that agreement stands, and the other is lost.'
            }
          ]}
        />
      </BookSection>

      <BookSection title="The palace traitor">
        <p>
          This investigation is optional. It begins once Caeso or Silene has mentioned it, and three leads point to Tullus. Any one of them is enough.
        </p>
        <p>
          <strong>The fake meeting.</strong> That same evening, three thugs paid by the Thalmor are waiting at the end of a dock. So the traitor did read the paper. “My office locks,” says Caeso. “I’m the only one with a key. Me and…” He doesn’t finish the sentence. Let the players finish it. Caeso suspected his friend but didn’t want to believe it.
        </p>
        <Autrement titre="If the players want to catch these three men">
          <p>
            Each thug has 8 Health, 11 Guard and 11 Attack, and deals 1d6 damage. When the first man goes down, the others bolt. A prisoner says that a very proper gentleman gave him everything in writing, without a single mistake.
          </p>
        </Autrement>
        <p>
          <strong>The woman in the fine gloves.</strong> If the party tailed her on the first evening, they recognize the clerk from the office next door: he’s the one with the envelope.
        </p>
        <p>
          <strong>The handwriting.</strong> Caeso has kept some messages stolen from the Thalmor. Comparing them with the palace papers takes 1 box of work and shows that they’re in Tullus’s hand.
        </p>

        <BookHeading>Tullus confesses in front of his friend</BookHeading>
        <p>
          Caeso has lunch with Tullus every week. He knows that Tullus’s little boy has bad lungs. He didn’t know what the medicine cost. When he comes in with the party, holding the papers, Tullus pushes his inkwell away and sits down.
        </p>
        <p>“They were only names. They never asked me for anything else.”</p>
        <p>“Who’s they?” asks Caeso.</p>
        <p>
          “A man from here, very proper. Or a lady with gloves. He used to give me back my pages with the mistakes corrected. I told myself a man that careful couldn’t be a bad person.”
        </p>
        <p>
          He doesn’t know what came of it. This summer, he sold Ammar’s name, then the order to send him to Fort Breakstone, and the Thalmor knew which fort to attack. Have him list everything he sold, with that fort in among the rest, and let the players react. They’re the only ones who can tell him about that night. If they do, he looks at Caeso, then at the door.
        </p>
        <p>
          “The whole garrison?” It takes him a moment to find his words. “And my boy, if you take me away? He doesn’t know how to make up his medicine.”
        </p>
        <Choix
          titre="What to do with Tullus"
          options={[
            {
              quoi: 'Hand him over to Serena',
              suite: 'The party gets +2 to close the deal with her. Tullus stays in a cell until the end of the campaign, and his son is left on his own.'
            },
            {
              quoi: 'Have him sell false names',
              suite: 'He agrees at once, in exchange for his son’s protection and the price of the medicine. Thanks to him, in scenario 11, the spy Vaelor will send soldiers to the wrong place.'
            }
          ]}
        />
        <p>
          Write down word for word any promise made about the child, because he comes back at the end of the campaign.
        </p>
        <RuleBox title="The man who corrects mistakes" label="For the GM">
          <p>
            The buyer, Lucan Meroval, is an accomplice of Vaelor’s and is already far from the city. He will get himself hired at the characters’ shipyard to sabotage the ship. Dwell a little on his habit of correcting things, because it may give him away in scenario 11.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Choosing an ally before the vote">
        <p>
          On the eve of the vote, all four boxes are checked and the party is at the inn. Read all their promises back to them out loud, then let the players debate. From among those who signed, they name a main ally, whose building will house the shipyard. The other agreements still stand.
        </p>
        <Autrement titre="If they choose Serena or Daro without having gone to see them">
          <p>
            Caeso passes on their request during the night. The Speech roll, DC 13, is made without a bonus. If they miss by 5 or more, they need someone else who has signed or, if there’s nobody, the case below.
          </p>
        </Autrement>
        <Autrement titre="If they turn everyone down or have no agreement">
          <p>
            Have them name their favorite of the five. In the middle of the night, that person knocks at their door: the confiscation will be voted through at dawn. They lead the party out by the Waterfront, with their belongings, to an old, half-flooded mine a day’s walk away. It will become their shipyard.
          </p>
          <p>
            This secret ally is acting behind the backs of their own side and asks for nothing. They don’t bring the advantage the final list gives them, either. The Legion has orders to arrest the characters, and its patrols, who are in no rush, often look the other way. Since the tools are poor, write down that the ship has a fault, a defect that will matter in scenario 11.
          </p>
        </Autrement>

        <BookHeading>The Council calls off the vote</BookHeading>
        <p>
          If the party has an ally, the vote doesn’t happen. Daro has it canceled, and nobody dares ask why. For Serena, Calara or Vedran, the Council postpones it, so as not to anger the army, the mages or Morrowind. If it’s Silene, the papers have vanished, and twenty councilors in robes are on their hands and knees looking for them under the tables.
        </p>
      </BookSection>

      <BookSection title="The forgotten ship of Lake Rumare">
        <p>
          That morning, Caeso leads the party to an army storehouse on the lakeshore. He’s walking fast, he has a register under his arm, and for once, he isn’t writing anything down.
        </p>
        <p>
          “It’s filed under ‘Dwemer scrap, miscellaneous’. It has been for two hundred years. We pay someone to change the tarp.” He pulls on it. A long metal hull appears, full of holes, caked in dried mud.
        </p>
        <p>
          Ask the players to take out their plans and compare. The same curve, the same rivets, the same hollow in the middle, wide enough to hold a stone. The artificers will have to confirm it, but half of the ship may already be here.
        </p>
        <p>
          Then Caeso opens his register. “As for the stone, customs in Anvil seized a crate last month. A blue stone, as big as a head. The nails in the office were vibrating, so the customs officer locked it up in Warehouse 7.”
        </p>
        <p>
          Let them celebrate, then give them the bad news. The crate belongs to the Thalmor, and Tullus sold them this page last week. So the enemy knows where to look, and Anvil is eight days away by road. Caeso has written to the harbor captain, telling him to hold the crate and hand it over only on an order from the Legate, which Caeso will bring in person.
        </p>
        <p>
          That’s why one of Silene’s forgeries won’t be enough. Serena’s safe-conduct won’t do either, because it doesn’t mention the crate, and the Legate left at dawn to inspect the forts in the west. Caeso will go after her as soon as he has settled the party in at the shipyard, then he’ll join them in Anvil.
        </p>
        <Autrement titre="If the party didn’t unmask Tullus">
          <p>
            The page lay around the offices for several days, and Caeso is afraid someone copied it for the Thalmor.
          </p>
        </Autrement>
        <Autrement titre="If the party turned everyone down">
          <p>
            Their secret ally brings this news to the mine, with a drawing of the hull. Caeso is no longer allowed to speak to them, and nobody is asking Serena for an order on their behalf.
          </p>
        </Autrement>

        <BookHeading>Vaelor is concerned about their sleep</BookHeading>
        <p>
          For their last night at the inn, ask who takes which bed and who locks the door. In spite of their precautions, an envelope is waiting on a pillow. If the party is fleeing to the mine, they find it while gathering their things.
        </p>
        <p>
          “The lock on your room does not close properly. You should mention it to the innkeeper. Do let me know what day you are leaving. The roads are bad at this time of year, and I would worry. Vaelor.”
        </p>
        <p>
          He hopes to see them run straight to their shipyard, with his men behind them. Ask the players how they leave the city. Any trick works, and they get to see the result: from the top of the bridge, they watch a rider very earnestly following the wrong cart. If they haven’t planned anything, that rider is a hundred paces behind them, and they have to improvise with the crowd and the stalls on the bridge.
        </p>
        <Autrement titre="If the spy Vaelor died in Act II">
          <p>
            His replacement has taken over his name, and his good manners.
          </p>
        </Autrement>
      </BookSection>

      <BookSection title="First night at the bastion">
        <p>
          On the way to Anvil, the party drops off a copy of the plans at the shipyard their ally has lent them. The rest of the campaign calls it “the bastion”. Don’t count the days of travel.
        </p>
        <ALire>
          <p>
            Night is falling when the wagon stops in front of a big wooden gate. It sticks, then gives all at once under your shoulders. Behind it there’s an empty yard, grass between the planks, closed shutters. There’s a light in just one window, the kitchen’s, and someone has brought in dry wood.
          </p>
          <p>
            At the back of the great hall, a staircase goes down into the earth. At the bottom, the light of your lamp fades out before it reaches the far wall. Water is dripping somewhere, and the echo takes a long time to come back. A whole ship would fit in here.
          </p>
        </ALire>
        <p>
          This cellar under the yard is called the dry dock. On the day of departure, the floor of the yard will be opened, and the ship will fly out that way. Use the same map for every ally.
        </p>
        <Plan id="act-iii/the-weight-of-thrones" cle="bastion" />
        <Autrement titre="If their bastion is the arsenal or the mine">
          <p>
            At Daro’s arsenal, right in the city, the city wall takes the place of the cliff. At the mine, the largest gallery serves as the dock, once the water has been drained.
          </p>
        </Autrement>
        <p>
          Since the start of the campaign, the characters have slept in prison, at inns and by the roadside. This time, the house is theirs. Ask the players to name it, then have each of them make up a detail, a smell in the kitchen or a step that’s too high. Write it all down. They’ll be living here during Act III.
        </p>
        <p>
          Their main ally, or Caeso on behalf of Serena or Daro, is waiting for them by the kitchen fire. The characters are given a pass for Anvil: Serena’s safe-conduct, a sealed order from Daro, a requisition from Calara, a complaint from Vedran in the name of Morrowind, or a very fine forgery from Silene. Write down which one, because they’ll be asked for it there. A party without an official ally has no pass and will travel under a false name.
        </p>
        <p>
          “We’ll see to the roof,” says their host, holding both hands out to the fire. “You bring back the stone. Without it, we’ll have the finest ship in the world at the bottom of a hole, and I’m the one who’ll have to explain it.”
        </p>
        <p>
          Let the players know they’ll be spending a few days in Anvil, watching the warehouse while they wait for Serena’s order. End the session on their last conversation by the fire. Keep it to yourself that the High Elves’ fleet has put to sea and is sailing for Anvil too.
        </p>
      </BookSection>

      <BookSection title="What to write down for later">
        <p>
          Each character gains +1 in a skill they used tonight. Copy out all the party’s promises and the conditions attached, because they count until scenario 15.
        </p>
        <p>
          Then check the lines that are true at your table. The “clock” is a circle divided into boxes, explained in scenario 10. It measures how close the enemy army is, and every box you check off brings the danger nearer.
        </p>
        <Bilan
          lignes={[
            { fait: 'Serena is their ally.', change: 'She expects a report every week. Her signature will give +2 to convince Hestor Valens, the keeper of a Legion vault.', quand: 'Scenarios 10 and 11' },
            { fait: 'Daro is their ally.', change: 'He keeps the real tablet or the real journal, and the party works from a copy. The Council’s archives will give +2 to check the route to Masser.', quand: 'Scenario 10' },
            { fait: 'Calara is their ally.', change: 'Her mages reread the signs engraved on the hull: +2 on the third roll to find the saboteur. She leaves if a mage from the College of Whispers comes near her workers.', quand: 'Scenario 11' },
            { fait: 'Silene is their ally.', change: 'She has described Vaelor’s men to them: +2 to spot them on the way back, as long as her name isn’t written down anywhere.', quand: 'Scenario 10' },
            { fait: 'Vedran is their ally.', change: 'His smugglers will give +2 to transport the ship’s glass plates. If the agreement still holds at departure, he comes along to the moon.', quand: 'Scenarios 11 to 13' },
            { fait: 'Vedran received an incomplete copy.', change: 'He demands the missing pages in front of everyone.', quand: 'Scenario 10' },
            { fait: 'Vedran has his copy and Serena didn’t agree to it.', change: 'Customs officers find the copy. Serena is no longer their ally and arrives in Anvil with an arrest warrant.', quand: 'Scenario 9' },
            { fait: 'The party has at least two allies.', change: 'Rivals will have to sit down at the same table. If two agreements still hold at the start of scenario 11, erase one check mark from the clock.', quand: 'Scenarios 10 and 11' },
            { fait: 'The party broke the agreement with their main ally.', change: 'They keep the bastion and lose that ally’s workers. Check off one box on the clock, only one per ally lost.', quand: 'Start of scenario 11' },
            { fait: 'The party turned everyone down.', change: 'The Legion is looking for them, and Serena has an arrest warrant. The warehouse in Anvil stays closed to them, and the ship will set out with a fault. A secret ally is helping them.', quand: 'Scenarios 9 to 11' },
            { fait: 'The spy in the fine gloves copied the tablet.', change: 'Vaelion Sul knows the route to Masser. In the final confrontation, he will act first.', quand: 'Scenario 14' },
            { fait: 'The party muffled the note during Calara’s test.', change: 'The ship’s protections are too light. The roll for the final test goes up to DC 16, and Calara understands why.', quand: 'Scenario 11' },
            { fait: 'Tullus is selling false names for the party.', change: 'During the journey to Black Marsh, Vaelor will send some of his soldiers to the wrong place.', quand: 'Scenario 11' },
            { fait: 'The party promised to look after Tullus’s son.', change: 'The child needs his medicine and a guardian. Ask the players from time to time who is taking care of him.', quand: 'Scenario 15' },
            { fait: 'S’rifa’s paper was burned.', change: 'The soldiers are no longer looking for her, and the debt is settled. It’s also settled if the party refused, since S’rifa got paid another way.' },
            { fait: 'Serena knows the truth about Fort Breakstone.', change: 'Captain Varo is free, and the Legate knows that the Council lied to her.' }
          ]}
        />
      </BookSection>
    </ScenarioPage>
  )
}
