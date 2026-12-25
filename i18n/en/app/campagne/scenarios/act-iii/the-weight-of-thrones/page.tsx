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

export const metadata: Metadata = { title: 'Intrigue in the White-Gold Tower' }

export default function Page() {
  return (
    <ScenarioPage id="act-iii/the-weight-of-thrones">
      <BookSection title="Introduction">
        <p>
          This scenario opens Act III. The characters arrive in the Imperial City carrying the plans of a ship capable of reaching Masser, the great red moon. To build it before their enemies can make the journey, they need workers, gold, and a construction site safe from prying eyes.
        </p>
        <p>
          Five influential figures can provide that help. Each wants a commitment in return, and those commitments conflict with one another. The party has two days to choose its allies. On the morning of the third, the Elder Council, the assembly that governs alongside the emperor, will vote to confiscate the plans, and only a powerful protector can dissuade it.
        </p>

        <BookHeading>Background</BookHeading>
        <p>
          Several centuries ago, the Empire was already sending flying ships to Masser. The voyages consumed so much magic that they were abandoned.
        </p>
        <p>
          Archmage Vaelion Sul, the main villain of the campaign, wants to awaken the Pylon, a very ancient machine hidden on Masser. To do so, he needs the small crystal in the party’s possession. In scenario 7, the Thalmor, the faction that rules the High Elves, were still paying mercenaries to kill the characters. Since that attempt failed, Vaelion has preferred to let the party build its ship and bring the crystal to him on the moon. He has ordered <Pnj slug="agent-vaelor">Vaelor</Pnj>, the spy who has been following the characters since Act II, to find out where the ship is being built and plant an accomplice there. If the Thalmor have already seized the crystal, the surveillance continues all the same, and the party will be able to recover the crystal in scenario 9.
        </p>
        <p>
          Vaelor has two informants in the capital. Tullus Adrio, a palace clerk, sells him the names of visitors. A High Elf spy, recognizable by her very fine gloves, watches the city gate.
        </p>
        <p>
          In Alinor, the High Elves’ capital, the Thalmor are also building a giant machine. The palace knows that it exists and nothing more. It is the Numidium, a metal colossus designed by the Dwemer, a people of engineers who vanished thousands of years ago. No one can confirm its name to the characters before scenario 10.
        </p>
      </BookSection>

      <BookSection title="Running the Adventure">
        <p>
          This is a long scenario. You can play it over two sessions, with a break during the night between the two days of visits. To shorten it, leave out the favor S’rifa asks for (area 2) and the investigation into the traitor (section 10).
        </p>

        <BookHeading>The Party’s Evidence</BookHeading>
        <p>
          Before you begin, work out with the players which of the following items they still have. These will serve as arguments during the negotiations.
        </p>
        <ul className="mb-4 list-disc space-y-2 pl-6">
          <li><strong>The tablet.</strong> This Dwemer plate bears the plans of the ship and the route to Masser.</li>
          <li><strong>The journal.</strong> These metal sheets contain the notes of the Dwemer engineers. The party always has it.</li>
          <li><strong>The shard.</strong> This blue crystal, the size of a thumb, is made of aetherium, an extremely rare stone.</li>
          <li><strong>The dossier.</strong> It holds the three documents stolen from the Thalmor by Ammar, the bookkeeper imprisoned at Fort Breakstone in scenario 1.</li>
          <li><strong>Councilor Daro’s letter.</strong> It orders Varo, the captain of Fort Breakstone, to hide Ammar.</li>
          <li><strong>The order signed V. S.</strong> In it, Vaelion Sul demands the tablet and the death of all witnesses from Cassian, the mercenary in scenario 7.</li>
        </ul>
        <p>
          If the tablet has been lost, the journal describes the same ship and takes its place in every negotiation. If the shard has been stolen, a customs officer visiting the palace reports having seen a small blue crystal in a Thalmor convoy near Anvil, a port to the west. The party will find it there in scenario 9.
        </p>

        <RuleBox title="Visits" label="Rule">
          <p>
            The characters have four half-days: two mornings and two afternoons. Each visit takes up one of them. The party can split up to make two visits at once, provided that it divides its evidence between the two groups.
          </p>
          <p>
            When an offer suits the party, a character seals the agreement with a DC 13 Speech roll. A different character must do so at each visit, and that character must have found, carried, or experienced the evidence they present. Each piece of evidence or favor mentioned in the section on the person they are meeting grants a +2 bonus, up to a maximum of +4.
          </p>
          <p>
            If the roll falls short by 1 to 4 points, the agreement is reached with an additional condition: an overseer at the construction site, a deadline, or a favor owed. Write it down. The ally will bring it up in scenario 10, and the party will lose their help if it then refuses to comply. On a failure, nothing is signed. The characters can return with a better argument, which takes another half-day.
          </p>
          <p>
            Finally, each ally sets a limit. If the party crosses it, the agreement is broken.
          </p>
        </RuleBox>
        <RuleBox title="Successes and Failures" label="Rule">
          <p>
            A roll is a failure only if it falls short of the DC by 5 points or more. If it falls short by 1 to 4, the action succeeds but causes a minor complication.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="1. The City Gate">
        <p>
          The Imperial City occupies an island in the middle of Lake Rumare. One autumn morning, after three weeks on the road, the characters set out across the bridge that leads to it. Read or paraphrase the following text.
        </p>
        <ALire>
          <p>
            A white tower rises before you, so tall that clouds hide its top. At its foot, an entire city covers the island as far as the walls. On the bridge, the crowd moves slowly between the vegetable carts.
          </p>
          <p>
            Nine niches are set above the gate. Statues stand in the first eight. The last is empty, and fresh flowers have been laid on the ground directly beneath it.
          </p>
          <p>
            A guard pulls a sheet of paper from his sleeve, compares it to your faces, and waves you through without asking your names. Behind him, a man in a gray uniform is counting you under his breath.
          </p>
        </ALire>
        <Plan id="act-iii/the-weight-of-thrones" cle="ville" />
        <p>
          The empty niche once held Talos, the founder of the Empire, whom his people worship as a god. After the last war, the High Elves had his worship banned and his statue removed, but someone still brings flowers every night. The White-Gold Tower is far older. Elves built it in the days when they kept humans as slaves, before a slave named Alessia captured it and founded the first empire. According to a belief widespread in the city, the sky will hold as long as the tower stands.
        </p>

        <BookHeading>The Summons</BookHeading>
        <p>
          The man in gray is <Pnj slug="aide-caeso-vibius">Caeso Vibius</Pnj>, secretary to Legate Serena, a general in the Legion, the imperial army. He is scrupulous and ill at ease, and his duties require him to write down everything he hears. He hands the characters a summons to the palace, one hour from now, for possession of illegal relics. “I had to put down some sort of reason,” he says apologetically.
        </p>
        <p>
          If questioned, he admits that the palace opens the mages’ mail, which is how it learned that the party was coming. If the characters miss the appointment, he comes to fetch them at the inn with two guards and a second summons.
        </p>
        <p>
          The guard also hands them a letter that arrived ahead of them. It is from their contact in Act II, either the archivist <Pnj slug="archivist-celinne-fairmont">Celinne Fairmont</Pnj> or the merchant <Pnj slug="factor-salim-jarin">Salim Jarin</Pnj>. If that contact was arrested, the bookseller <Pnj slug="bookseller-nahla-bint-sahir">Nahla</Pnj> has written instead. The writer apologizes for having announced the party’s visit to the mages, having since learned that the palace opens their mail. The letter predicts that the characters will be offered a great deal of money for their signatures and advises them to meet everyone before committing to anything.
        </p>
        <p>
          If Celinne had copied the dossier, her copy is enclosed with the letter, unless the Thalmor seized it at her home. It is worth as much as the original.
        </p>

        <BookHeading>The Hour Before the Meeting</BookHeading>
        <p>
          The characters are free to spend this hour as they please. If they go with Caeso immediately, this show of trust grants them a +2 bonus on their first roll with him. If they look for a place to hide their belongings, everyone they ask recommends the cellars on the Waterfront (area 2), which are rented by the week by owners who ask few questions.
        </p>
        <p>
          Meanwhile, the spy in the fine gloves is watching them from an apple seller’s stall. Describe her only if a character is keeping an eye on their surroundings. In that case, a DC 13 Perception roll allows them to spot her. On a failure, the street seems quiet. If the characters lose her, she will be unable to search their belongings. If they follow her in turn, she leads them that evening to the front of the palace, where a short clerk slips her an envelope before hurrying away.
        </p>
        <p>
          The clerk is Tullus. If the characters capture him and take him to Caeso, see “Tullus’s Confession” (section 10). The spy belongs to the High Elf delegation, and if she is arrested, the authorities release her within the hour. Knowing that she has been spotted, however, she gives up on the search.
        </p>
        <RuleBox title="The Spy’s Search" label="For the GM">
          <p>
            If the characters have neither lost nor captured her, the spy breaks into the party’s cellar or room during the night between the two days of visits. She copies any documents she finds and puts everything back in its place. Keeping watch, or carrying the plans on their person, is enough to send her away empty-handed.
          </p>
          <p>
            If she copies the tablet, the Thalmor know the route to Masser, which will have consequences in scenario 14.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="2. The Waterfront">
        <p>
          This district stretches along the docks, outside the city walls. A stairway leads down to it from the city. It has cellars for rent and a cookshop serving fried fish, where Silene will ask to meet the characters (section 8).
        </p>
        <Plan id="act-iii/the-weight-of-thrones" cle="quais" />

        <BookHeading>S’rifa’s Debt</BookHeading>
        <p>
          This scene takes place only if the party owes a favor to <Pnj slug="srifa">S’rifa</Pnj>, the Khajiit smuggler from Fort Breakstone, in exchange for the copy of the map she gave them in Act I. She is waiting for the characters outside the cellars. If they do not come by the docks, she finds them outside their inn that evening.
        </p>
        <p>
          S’rifa has learned from a guard that there is a warrant for her arrest in Caeso’s office (area 3). She asks the party to find it and burn it, which will clear the debt. She cannot do it herself, since she would be arrested the moment she entered the palace. “If S’rifa goes in there, they keep her. You, they invited.” If the party has to return to Caeso’s office the next day to deal with the warrant, that visit does not take up a half-day.
        </p>
        <p>
          If the characters refuse, S’rifa collects what she is owed in another way. She sells the location of their hiding place to a lady in fine gloves, without knowing whom the woman works for. The spy’s search then takes place even if the party had lost her.
        </p>
      </BookSection>

      <BookSection title="3. Caeso’s Office">
        <p>
          The palace surrounds the base of the White-Gold Tower. Caeso receives the characters on the ground floor, in a cramped office. A short clerk greets them from the next room. This is Tullus, Caeso’s friend and Vaelor’s informant.
        </p>
        <Plan id="act-iii/the-weight-of-thrones" cle="palais" />

        <BookHeading>The Interview</BookHeading>
        <p>
          Caeso questions the characters separately about where their items came from, who has seen them, and who is pursuing the party. Put each question to a different player, without allowing the others to correct the answer.
        </p>
        <p>
          The list of prisoners at Fort Breakstone lies open in front of him. The characters are recorded there as escaped, or as killed in the fire if Sergeant Dalia reported them dead in scenario 1. Caeso has recognized them. “What should I write next to your names?” Take down the exact sentence the players dictate to him, because the Legate will read it.
        </p>
        <p>
          If the characters tell the truth, Caeso trusts them in return. He stops by the inn that evening and tells them that someone is selling the secrets of his offices to the Thalmor. He claims to suspect no one, but he has a fear that he dares not admit (see section 10). With this information, the characters can begin the investigation.
        </p>
        <p>
          If they prefer to lie, they must succeed on a DC 12 Speech group roll for their stories to match. On a failure, Caeso notes the contradictions and informs Serena of them. The party takes a -2 penalty on its first roll to reach an agreement with her.
        </p>

        <BookHeading>S’rifa’s Warrant</BookHeading>
        <p>
          Characters who told Caeso the truth need only ask for the warrant, and he hands it over. Others can steal it with a DC 13 Pickpocket roll. On a failure, Caeso catches the thief. He still agrees to give up the document if S’rifa’s situation is explained to him, but the party takes a -2 penalty on its next roll with him. The debt is settled as soon as the warrant is burned.
        </p>
      </BookSection>

      <BookSection title="4. The Hall of Seals">
        <p>
          Caeso then takes the characters down beneath the tower, to a round, windowless room where the seals of the Empire are kept. From the stairs, they can already hear two voices arguing about them.
        </p>
        <p>
          <Pnj slug="legate-serena-aquilios">Legate Serena Aquilios</Pnj>, a woman of fifty with close-cropped gray hair, is standing, dressed in a breastplate. She wants to keep the plans out of the Thalmor’s hands. <Pnj slug="councilor-vicentius-daro">Councilor Vicentius Daro</Pnj>, a round old man with pink cheeks, occupies the only good chair. His greatest fear is that word of the matter will get out, and he has called for the plans to be confiscated. Serena has arranged for the party to keep them until the vote.
        </p>
        <p>
          Serena asks the characters how far ahead of their pursuers they are, and Daro asks whom they have shown the plans to. She then explains that the Council will vote in three days, in the morning. Starting tomorrow, they therefore have two full days to find a protector, and the Council will back down if they succeed. The characters cannot plead their case in person, because the session is held behind closed doors. Only a councilor could invite them to attend, and Daro refuses to do so.
        </p>

        <BookHeading>The Ship’s Destination</BookHeading>
        <p>
          The palace knows about the ship but not where it is meant to go. The argument stops when the characters mention Masser, or when Serena reads the name on the plans. She and Daro knew that the Thalmor are building an enormous machine in Alinor. They now discover that the Thalmor are interested in the moon as well, and Serena immediately asks the party when it intends to leave.
        </p>
        <p>
          The purchase list in the dossier provides another piece of information. It includes brass joints the size of a cartwheel, which would serve no purpose on a ship and can only belong to the machine in Alinor. If the characters produce the list, point out that Daro looks away. He has recognized one of Ammar’s documents.
        </p>

        <BookHeading>The Two Crystals</BookHeading>
        <p>
          Finally, Serena asks how the ship leaves the ground. Give the following information to the player whose character carries the journal, and let them answer. The voyage requires two aetherium crystals. The smaller one, called <strong>the key</strong>, is the party’s shard. It awakens a machine hidden on Masser, about which the journal says nothing more. The larger one, called <strong>the heart</strong>, is placed at the center of the ship and makes it fly. The party does not have it, and no one at the palace has ever seen one.
        </p>
        <p>
          Caeso, who is taking notes at the foot of the stairs, offers to look for such a stone in the customs registers. He tells the party what he has found in section 12.
        </p>
      </BookSection>

      <BookSection title="Two Days of Visits">
        <p>
          The next morning, the characters find three invitations slipped under the door of their room. Counting Serena and Daro, five people now want to meet with them. Introduce all five to the players, then let them choose the order of their visits.
        </p>
        <ul className="mb-4 list-disc space-y-2 pl-6">
          <li><strong>Legate Serena</strong> receives them in the palace stable yard (section 5).</li>
          <li><strong>Councilor Daro</strong> receives them in his private office, on the upper floor of the palace (section 6).</li>
          <li><strong>Calara Vorian</strong>, a scholar of the Synod, one of the great schools of mages, receives them at her workshop in the east district (section 7).</li>
          <li><strong>An anonymous correspondent</strong> asks to meet them at the cookshop on the Waterfront. This is Silene Noct, a spy working against the Thalmor, whose name the players learn only when they get there (section 8).</li>
          <li><strong>Vedran Relas</strong>, the envoy from Morrowind, the land of the Dark Elves, receives them in the delegations’ district (section 9).</li>
        </ul>

        <BookHeading>Rival Allies</BookHeading>
        <p>
          Serena refuses to let the journal leave the Empire, while Vedran demands a copy of it. Calara forbids any member of the College of Whispers to go near her workers, while Silene belongs to that very college. The party can give up one of the two rivals or accept both offers without saying anything. In the latter case, both agreements hold until the lie is discovered, as described in the consequences table.
        </p>
        <p>
          The characters can also bring the two rivals together, which takes a half-day. Ask the players to propose a compromise. For example, Vedran could consult the journal at the construction site in Caeso’s presence, or Silene could watch the surrounding area while keeping her distance from Calara’s workers. A single DC 13 Speech roll then replaces the usual two, with a +2 bonus if the party presents evidence that interests either rival. On a success, both sign. On a failure, they walk out of the meeting. If one of them had already signed, that agreement remains valid, but a rival who has not yet signed never will.
        </p>
      </BookSection>

      <BookSection title="5. Legate Serena">
        <p>
          Serena saddles her horses while she talks with the characters, because her patrol leaves in an hour. Her father was defending the city walls when the High Elves took the city during the Great War, sixty years ago. She is convinced that they will return and wants the ship built before they do. The army cannot take on the work, because even the smallest order goes through forms that the whole palace can read.
        </p>

        <BookHeading>The Agreement with Serena</BookHeading>
        <p>
          The Legate offers an abandoned fort in the Jerall Mountains, whose walls are sound but whose roof is gone. She adds an escort and a safe-conduct valid throughout the Empire. In return, she requires a weekly report, delivered to Caeso, even when nothing has happened. “One week without news, and I send a patrol to see whether you’re still alive.”
        </p>
        <p>
          The agreement is broken if a copy of the plans or the journal leaves the country. Serena warns the characters that Vedran Relas will ask them for one, and that she will come and arrest them if that document crosses the border.
        </p>
        <p>
          A document from the dossier, the order signed V. S., and Daro’s letter each grant a +2 bonus on the roll, as does having saved the hamlet attacked by raiders in scenario 5.
        </p>

        <BookHeading>What Serena Doesn’t Know</BookHeading>
        <p>
          The Legate was told that Fort Breakstone burned down by accident, and its commander, <Pnj slug="captain-rorik-varo">Captain Varo</Pnj>, is in prison for having lost it. If the characters tell her about the High Elf attack, she has Varo released that same evening.
        </p>
        <p>
          If they show her Daro’s letter, she realizes that the councilor kept the matter from her. Her anger is directed at him, and the party can reach an agreement with her as usual. She then cuts the meeting short and rides off to her patrol at a gallop.
        </p>
      </BookSection>

      <BookSection title="6. Councilor Daro">
        <p>
          Daro’s office overlooks the rooftops of the city. The councilor serves his guests pears from his sister’s orchard and refuses to discuss business until someone has tasted them. He wants to avoid war at any cost. If asked why, he closes the window and tells them that as a child, at the end of the Great War, he saw a mob burn down a district of the city.
        </p>

        <BookHeading>The Agreement with Daro</BookHeading>
        <p>
          Daro offers to have the vote canceled. He also promises gold, access to the Council archives, and a former arsenal built against the north wall. He states his price only if asked: the original of the tablet, or failing that of the journal, will be locked in his strongbox, and the party will work from a copy.
        </p>
        <p>
          He also demands silence. The agreement is broken if the matter becomes public before the ship takes off, and Daro warns the characters of this with a pleasant smile. “If word gets out, I will say that I have never met you. And I am the one they will believe.”
        </p>
        <p>
          The tablet and the letter to Varo each grant a +2 bonus on the roll. The party receives the same bonus if it brought a shepherd back alive from the Hollow Brass, the ruin in scenario 6, because the story moves the councilor.
        </p>

        <BookHeading>The Letter and Ammar</BookHeading>
        <p>
          If the characters show him his letter in private and agree to give it back, Daro signs without a roll. If they keep it and threaten to make it public, he signs as well, but imposes an additional condition. If the letter is ever read in public, the agreement is broken.
        </p>
        <p>
          When asked about Ammar, he admits what he did and wants to know whether the man is still alive. “It was one man in prison or a war. What would you have done in my place?” He confesses to having invented the accidental fire at Fort Breakstone. He also had the fort’s prisoners described to him, and the sheet the guard consulted at the city gate came from his office.
        </p>

        <BookHeading>A Forged Tablet</BookHeading>
        <p>
          If the characters try to pass off a copy as the original, Daro has it examined by an old palace engraver, who discovers the deception. The councilor takes no offense and asks for the original, but the party takes a -2 penalty on the roll to reach an agreement with him.
        </p>
      </BookSection>

      <BookSection title="7. Magister Calara">
        <p>
          <Pnj slug="magister-calara-vorian">Magister Calara Vorian</Pnj> is a thin Breton woman whose forearms are covered in burns. She has studied aetherium for forty years without ever owning more than a grain of it, and she dreams of examining the shard. She is brusque with her visitors, but she keeps a close watch on their safety. Two of her former students died in an accident at the workshop, which she mentions only if asked.
        </p>

        <BookHeading>The Agreement with Calara</BookHeading>
        <p>
          Calara offers the services of her artificers, smiths trained in magic who are the most skilled workers available to build the ship, along with an old tower on the shore of Lake Rumare. She requires an immediate test of the shard and the enforcement of her lengthy safety instructions throughout the construction site.
        </p>
        <p>
          The agreement is broken if a member of the College of Whispers, the rival school of mages to which Silene belongs, goes near her workshop or her workers. She accuses the College’s mages of stealing the Synod’s work and concealing their own accidents.
        </p>
        <p>
          The shard grants a +2 bonus on the roll. An explanation from a character who understood the ship’s plans in scenario 6 grants the same bonus.
        </p>

        <BookHeading>Testing the Crystal</BookHeading>
        <p>
          The test takes place during the visit, before the Speech roll. Calara assures the characters that the crystal is in no danger, but she admits that the tank may shatter, and she hands out thick gloves to everyone. “Both hands, if you please.” If the characters refuse the test, she shows them out and signs nothing. If they no longer have the shard, she uses her own grain of aetherium, and the scene plays out in the same way.
        </p>
        <Plan id="act-iii/the-weight-of-thrones" cle="atelier" />
        <p>
          When Calara places the crystal in the glass tank, between copper rods, read or paraphrase the following text.
        </p>
        <ALire>
          <p>
            The glass of the tank begins to vibrate. A very low note fills the workshop, then slowly rises. Tools rattle on the shelves, and a pair of tongs falls at an apprentice’s feet.
          </p>
          <p>
            Two lamps are burning on the far side of the tank. Their light should cast the shadows toward the door behind you. Instead, every shadow in the room stretches toward the crystal.
          </p>
        </ALire>
        <p>
          The tank will burst unless someone holds the crystal’s exact note, through magic or self-control. Calara is already singing, but her voice is weakening, and she asks for help. A character can support her by succeeding on a DC 14 Alteration or Composure roll. Calara then completes her measurements and congratulates them in front of the whole workshop. On a failure, or if no one comes to her aid, the tank bursts and each character present takes 1d6 damage. Calara has her measurements all the same and agrees to negotiate.
        </p>
        <p>
          A character can also secretly dampen the note, using the same roll, to conceal the crystal’s power. On a success, Calara believes it to be very weak and agrees to negotiate, but the protections she designs for the ship will be too light. This will come to light during the final test in scenario 11. On a failure, the tank bursts with the same effects, and Calara has measured the crystal’s true strength.
        </p>
      </BookSection>

      <BookSection title="8. Silene the Spy">
        <p>
          <Pnj slug="whisper-agent-silene-noct">Silene Noct</Pnj> is waiting for the characters at the back of the Waterfront cookshop (area 2), disguised as a fishmonger. She spies on the Thalmor for the College of Whispers, whose leaders deny that she exists. She has ordered food for everyone and talks with her mouth full, so that the conversation will pass for an ordinary meal. “Sit down and eat. If nobody’s eating, everybody’s looking at us.”
        </p>
        <p>
          The Legate’s visitors are disappearing one after another, and the Thalmor know their names before they have even left the city. Silene has concluded that someone is reading Caeso’s papers, unless Caeso himself is the traitor.
        </p>

        <BookHeading>The Agreement with Silene</BookHeading>
        <p>
          Silene offers forged papers, hiding places, and a former prison carved into the cliff above the lake, damp and long forgotten. She wants a favor in return. A character must leave a false summons on Caeso’s desk, setting a meeting for that same evening at the end of a dock. If the Thalmor’s men turn up, the existence of a leak will be proven.
        </p>
        <p>
          The agreement is broken if her name is written down anywhere, including in a report to Serena. A thank-you letter intercepted by the Thalmor has already forced her to flee once, and the friend who was sheltering her did not get out in time.
        </p>
        <p>
          A document from the dossier and the order signed V. S. each grant a +2 bonus on the roll. The party receives the same bonus if it helped Kesta Rook, the thief from scenario 5 whom the Thalmor had forced into their service, by hiding her or turning her against them.
        </p>

        <BookHeading>The False Meeting</BookHeading>
        <p>
          Any pretext will do to slip the paper in among Caeso’s own, with no roll and without spending a half-day. The result is known that same evening (section 10). The characters can also let Caeso in on the plan. In that case he plants the paper himself, and the trap works just as well, but Silene reproaches them for making that decision without her. If they refuse to set the trap, she makes no agreement.
        </p>
        <p>
          If the party has already unmasked Tullus, there is no longer any need for the trap, and Silene signs without a roll.
        </p>

        <BookHeading>The Party’s Hiding Place</BookHeading>
        <p>
          If the spy in the fine gloves knows where the party is staying, Silene has heard her asking questions about them and warns the characters. If this visit takes place on the first day, they can move elsewhere before the search, which takes a half-day.
        </p>
      </BookSection>

      <BookSection title="9. Vedran the Envoy">
        <p>
          <Pnj slug="redoran-envoy-vedran-relas">Vedran Relas</Pnj>, a tall Dark Elf with a burned cheek, represents House Redoran, one of the great families of Morrowind. The Dwemer once lived beneath the mountains of his ancestors, and he claims a share of their legacy for his people. The Empire has already rejected his request twice. He is courteous and always cold, but news he received the day before worries him so much that he forgets to offer his visitors a seat.
        </p>
        <RuleBox title="The Giant of Rimmen" label="Strange event">
          <p>
            Vedran first asks the characters whether they think he is mad. At Rimmen, near the southern border, soldiers saw a metal arm taller than a bell tower emerge from the mist. At dawn they found no tracks, and even the grass had not been flattened.
          </p>
          <p>
            If the party shows him the purchase list from the dossier, he recognizes parts for Dwemer machines, in sizes far larger than any he knows. “These are knees and elbows.”
          </p>
          <p>
            If a player brings up the Numidium, they are right. Vedran admits that he has thought of it too, but he refuses to tell his elders without proof, for fear of losing all credibility. No proof is available before scenario 10. If no one speaks the name, Vedran keeps the theory to himself.
          </p>
        </RuleBox>

        <BookHeading>The Agreement with Vedran</BookHeading>
        <p>
          Vedran offers the help of experts on the Dwemer, a network of smugglers, and a fortified trading post near Cheydinhal, to the east. In exchange, he requires a complete copy of the journal for the elders of his house. If he returns without it, he will lose his post, which he admits if asked.
        </p>
        <p>
          The agreement is broken if a single page is missing, because the elders will count them. Presenting the genuine journal grants a +2 bonus on the roll.
        </p>

        <BookHeading>The Copy of the Journal</BookHeading>
        <p>
          If the characters give him a complete copy, Vedran thanks each of them by name. However, Serena forbids the text to leave the Empire, and her customs officers search all baggage. If she has not given her consent, she will discover the copy in scenario 9.
        </p>
        <p>
          Removing pages without his knowledge requires a DC 15 Lore (Dwemer) or Illusion roll. On a success, Vedran signs and does not discover the deception until scenario 10. On a failure, he notices at once that pages are missing and asks for them. The agreement is lost unless the characters admit their reasons to him.
        </p>

        <BookHeading>The Deliveries from Scenario 5</BookHeading>
        <p>
          If the party allowed the crate or the lockbox of Dwemer parts from scenario 5 to go on its way to the Thalmor, Vedran’s smugglers have copied the list for that delivery. He shows it to the characters and asks them to explain.
        </p>
      </BookSection>

      <BookSection title="10. The Palace Traitor">
        <p>
          This investigation is optional. It begins when Caeso or Silene has revealed that there is a traitor, or when the characters have followed the spy. Any one of the following three leads is enough to unmask Tullus.
        </p>
        <p>
          <strong>The false meeting.</strong> If Silene’s paper was left in Caeso’s office, three thugs hired by the Thalmor are waiting at the end of the dock that same evening. Someone has therefore read the papers in the office. Caeso locks it whenever he steps out. When questioned, he admits that only one other person has the key: his friend Tullus, whom he suspected but did not want to believe guilty. If the characters fight the three men, they flee as soon as one of them is down. A prisoner says that he was hired earlier in the day by a very proper man, who gave him written instructions without a single spelling mistake.
        </p>
        <p>
          <strong>The spy in the fine gloves.</strong> If the characters followed her on the first evening, they saw the clerk who gave her the envelope. They recognize Tullus the next time they cross his path at the palace.
        </p>
        <p>
          <strong>The handwriting.</strong> Caeso keeps intercepted messages that were meant for the Thalmor. Comparing them with the palace documents takes a half-day and identifies the handwriting as Tullus’s.
        </p>

        <BookHeading>Tullus’s Confession</BookHeading>
        <p>
          Confronted with the evidence in Caeso’s presence, Tullus confesses without resisting. His young son has diseased lungs, and the Thalmor’s money paid for his medicine. Caeso, who has lunch with him every week, knew that the child was ill but not what the treatment cost.
        </p>
        <p>
          Tullus delivered his lists to a gloved lady or to a very proper local man, who would hand them back to him with the mistakes corrected. He believed he was selling nothing more than names. Last summer, one of them was Ammar’s, followed by the order transferring him to Fort Breakstone, and that is how the Thalmor knew which fort to attack.
        </p>
        <p>
          Mention the fort in the middle of his other sales and let the players react. Tullus does not know what happened there, and only the characters can tell him. He then asks what will become of his son if he is arrested.
        </p>
        <p>
          If the characters turn him over to Serena, they gain a +2 bonus on the roll to reach an agreement with her. Tullus remains in a cell until the end of the campaign, and his son is left alone.
        </p>
        <p>
          They can also ask him to sell false names to the Thalmor. Tullus agrees on condition that his son is protected and the medicine paid for. Thanks to him, Vaelor will send soldiers to the wrong place in scenario 11. Whether or not Tullus is arrested, write down the exact terms of any promise concerning the child, who reappears at the end of the campaign.
        </p>
        <RuleBox title="The Man Who Corrects Mistakes" label="For the GM">
          <p>
            The buyer is <Pnj slug="saboteur-lucan-meroval">Lucan Meroval</Pnj>, an accomplice of Vaelor’s. He is also the one who hires the men on the dock. By the time Tullus confesses, Lucan has already left the city. He will get himself hired at the party’s construction site in order to sabotage the ship. Make sure the players remember his habit of correcting mistakes, because it can give him away in scenario 11.
          </p>
        </RuleBox>
      </BookSection>

      <Adversaires
        liste={[
          { nom: 'Hired Thug', nombre: '3 on the dock', sante: 8, garde: 11, attaque: 11, degats: '1d6', note: 'All flee as soon as one of them is down.' }
        ]}
      />

      <BookSection title="11. The Eve of the Vote">
        <p>
          Once the four half-days have passed, the party gathers at the inn. Remind the players of every promise they have made, then ask them to choose a main ally from among those who have signed. That ally’s building will house the construction site. The other agreements remain valid.
        </p>
        <p>
          If they would rather have Serena or Daro but never visited them, Caeso conveys their request during the night. The agreement is then decided by a DC 13 Speech roll with no bonuses. On a failure, they must turn to an ally who has already signed. If they have none, see “Without an Ally.”
        </p>

        <BookHeading>The Council Vote</BookHeading>
        <p>
          If the party has a main ally, the vote does not take place. Daro has it canceled, and no one dares ask him why. If the ally is Serena, Calara, or Vedran, the Council postpones the vote for fear of alienating the army, the mages, or Morrowind. Silene, for her part, makes the documents needed for the session disappear.
        </p>

        <BookHeading>Without an Ally</BookHeading>
        <p>
          If the characters refused every offer or failed to reach any agreement, ask the players which of the five powerful figures they like best. That person knocks on their door in the middle of the night and tells them that the confiscation will be voted through at dawn. They smuggle the party and its belongings out by way of the Waterfront and lead the characters to an old, half-flooded mine, a day’s walk away, which will become their construction site.
        </p>
        <p>
          This secret ally is acting without the knowledge of their own side. They ask for nothing but do not provide the advantage listed for them in the consequences table. The Legion has orders to arrest the characters, although its patrols show little enthusiasm for the task. The construction site also lacks good tools. Note one <strong>fault</strong>, a defect in the ship that will come into play in scenario 11.
        </p>
      </BookSection>

      <BookSection title="12. The Hangar on Lake Rumare">
        <p>
          On the morning of the third day, Caeso takes the party to a military hangar on the lakeshore. An object recorded as “Dwarven scrap, miscellaneous” has been stored there for two centuries. Caeso pulls away the tarpaulin that covers it.
        </p>
        <ALire>
          <p>
            A long metal hull rests on wooden blocks. It is pierced in several places and caked with dry mud. Rows of rivets follow the curve of its sides. At its center is an empty socket, wide enough to hold a large stone.
          </p>
        </ALire>
        <p>
          Invite the players to compare it with their plans. The curve, the rivets, and the central socket all match. Artificers will have to confirm it, but half of the ship may already exist.
        </p>

        <BookHeading>The Stone in Anvil</BookHeading>
        <p>
          Caeso has also found the heart in his registers. Last month, customs officers in Anvil seized a crate containing a blue stone the size of a head, which made the nails in the desk vibrate. The crate is locked in Warehouse 7. It belonged to the Thalmor, and Tullus sold them the page from the register the week before. The enemy therefore knows where to look for it, and Anvil is eight days away by road. If the party has not unmasked Tullus, Caeso knows only that the page lay around the offices for several days, and he fears that it has been copied.
        </p>
        <p>
          He has written to the harbor captain with instructions to hold the crate and to open it only on an order from the Legate, which he will bring in person. A forgery by Silene will therefore not be enough, and Serena’s safe-conduct does not mention the crate. The Legate left at dawn to inspect the western forts. Caeso will go after her as soon as he has settled the party at the construction site, then meet the characters in Anvil.
        </p>
        <p>
          If the party has no official ally, this scene does not take place. The secret ally brings this information to the mine, along with a drawing of the hull. Caeso is no longer permitted to speak to the characters, and no one asks Serena for an order on their behalf.
        </p>

        <BookHeading>The Last Night at the Inn</BookHeading>
        <p>
          The party spends one last night at the inn. Ask the players where each character sleeps and who locks the door. Whatever precautions they take, they find an envelope on a pillow. A party fleeing to the mine discovers it while gathering its belongings.
        </p>
        <RuleBox title="Vaelor’s Letter" label="Handout">
          <p>
            “Your door is easily picked, and the innkeeper ought to be told. Please be so kind as to let me know the date of your departure. The roads are dangerous in autumn, and I would like you to arrive in one piece. Vaelor.”
          </p>
        </RuleBox>
        <p>
          Vaelor hopes that the characters will take fright and lead his men straight to their construction site. If he died in Act II, his replacement has adopted his name and his manners.
        </p>
        <p>
          Ask the players how they leave the city. Any ruse succeeds, and from the bridge the characters see a rider following the wrong cart. If they have planned nothing, the rider is a hundred paces behind them. In that case, let them describe how they lose him by using the crowd and the stalls on the bridge. A party fleeing to the mine leaves by way of the Waterfront and avoids the rider.
        </p>
      </BookSection>

      <BookSection title="13. The Bastion">
        <p>
          Before taking the road to Anvil, the party stops at the construction site provided by its main ally to leave a copy of the plans there. From this point on, the campaign refers to this place as <strong>the bastion</strong>. Do not keep track of the travel time. Daro’s arsenal is inside the city. If the party chose it, play this scene before the characters cross the bridge.
        </p>
        <ALire>
          <p>
            Night is falling. A great wooden gate creaks open onto a deserted courtyard, where grass grows between the planks. All the shutters are closed. Only the kitchen window is lit, and dry firewood is stacked outside the door.
          </p>
          <p>
            At the far end of the great hall, a staircase descends underground. The lamplight does not reach the opposite wall. Water drips in the darkness, and the echo takes a long time to return.
          </p>
        </ALire>
        <Plan id="act-iii/the-weight-of-thrones" cle="bastion" />
        <p>
          This vast cellar, called the dry dock, extends beneath the entire courtyard and can hold a whole ship. On the day of departure, the courtyard floor need only be opened for the ship to take flight. Use the same map whichever ally was chosen. At Daro’s arsenal, the city wall takes the place of the cliff. At the mine, the largest gallery serves as the dry dock once the water has been drained.
        </p>
        <p>
          The characters will occupy the bastion throughout Act III. Ask the players to give it a name, then have each of them invent one detail about it. Write down their answers, which will be used again in scenario 10.
        </p>

        <BookHeading>The Pass</BookHeading>
        <p>
          The main ally is waiting for the characters in the kitchen. If that ally is Serena or Daro, Caeso receives them instead. The host gives them a pass for Anvil, whose nature depends on the ally: Serena’s safe-conduct, a sealed order from Daro, a requisition from Calara, a complaint filed by Vedran on behalf of Morrowind, or a forgery by Silene. Note which one it is, because they will be asked for it in scenario 9. A party without an official ally receives no pass and will have to travel under a false name.
        </p>
        <p>
          The host undertakes to have the building repaired while they are away and asks them to bring back the stone, without which the ship will never leave the dry dock.
        </p>
      </BookSection>

      <BookSection title="Conclusion">
        <p>
          Let the players know that their characters will spend a few days in Anvil, watching the warehouse while they wait for Serena’s order. A party without an official ally has no order to hope for and will have to find another way in. The scenario ends with the final conversation in the bastion’s kitchen. The characters do not know that the High Elf fleet has put to sea and is also heading for Anvil.
        </p>

        <BookHeading>Advancement</BookHeading>
        <p>
          Each character gains +1 in a skill they used during this scenario.
        </p>

        <BookHeading>Consequences</BookHeading>
        <p>
          Write down all of the party’s promises and the conditions attached to them, because they matter right up to scenario 15. The following table lists the effects of events in this scenario. The clock it mentions is explained in scenario 10. It measures the approach of the enemy army, and each segment marked brings the danger closer.
        </p>
        <Bilan
          lignes={[
            { fait: 'Serena is an ally.', change: 'She expects a report every week. Her signature grants a +2 bonus to persuade Hestor Valens, the keeper of a Legion depot.', quand: 'Scenarios 10 and 11' },
            { fait: 'Daro is an ally.', change: 'He keeps the original of the tablet or the journal, and the party works from a copy. The Council archives grant a +2 bonus to verify the route to Masser.', quand: 'Scenario 10' },
            { fait: 'Calara is an ally.', change: 'Her mages check the signs engraved on the hull, which grants a +2 bonus on the third roll to find the saboteur. She breaks the agreement if a mage from the College of Whispers goes near her workers.', quand: 'Scenario 11' },
            { fait: 'Silene is an ally.', change: 'She has described Vaelor’s men to the party, which has a +2 bonus to spot them on the road back, as long as her name is not written down anywhere.', quand: 'Scenario 10' },
            { fait: 'Vedran is an ally.', change: 'His smugglers grant a +2 bonus to transport the ship’s glass panes. If the agreement still holds at departure, he boards the ship for the moon.', quand: 'Scenarios 11 to 13' },
            { fait: 'Vedran received an incomplete copy.', change: 'He demands the missing pages in front of everyone.', quand: 'Scenario 10' },
            { fait: 'Vedran has a copy of the journal without Serena’s consent.', change: 'Customs officers discover it. Serena is no longer an ally and arrives in Anvil with an arrest warrant.', quand: 'Scenario 9' },
            { fait: 'The party has at least two allies.', change: 'Rivals will have to sit at the same table. If two agreements still hold at the start of scenario 11, erase one segment from the clock.', quand: 'Scenarios 10 and 11' },
            { fait: 'The party broke the agreement with its main ally.', change: 'It keeps the bastion but loses that ally’s workers. Mark one segment on the clock, and only one per ally lost.', quand: 'Start of scenario 11' },
            { fait: 'The party has no official ally.', change: 'The Legion is looking for the party, and Serena has an arrest warrant. The warehouse in Anvil remains closed to the characters, and the ship will set off with a fault. A secret ally is helping them.', quand: 'Scenarios 9 to 11' },
            { fait: 'The spy in the fine gloves copied the tablet.', change: 'Vaelion Sul knows the route to Masser and will act first in the final confrontation.', quand: 'Scenario 14' },
            { fait: 'A character dampened the note during Calara’s test.', change: 'The ship’s protections are too light. The roll for the final test becomes DC 16, and Calara understands why.', quand: 'Scenario 11' },
            { fait: 'Tullus is selling false names on the party’s behalf.', change: 'During the journey to Black Marsh, Vaelor sends some of his soldiers to the wrong place.', quand: 'Scenario 11' },
            { fait: 'The party promised to look after Tullus’s son.', change: 'The child needs his medicine and a guardian. Ask the players regularly who is taking care of him.', quand: 'Scenario 15' },
            { fait: 'S’rifa’s warrant was burned.', change: 'Soldiers are no longer looking for her, and the debt is settled. It is also settled if the party refused, since S’rifa collected what she was owed in another way.' },
            { fait: 'Serena knows the truth about Fort Breakstone.', change: 'Captain Varo is free, and the Legate knows that the Council lied to her.' }
          ]}
        />
      </BookSection>
    </ScenarioPage>
  )
}
