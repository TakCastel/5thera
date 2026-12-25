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

export const metadata: Metadata = { title: 'The Night Breakstone Burned' }

export default function Page() {
  return (
    <ScenarioPage id="act-i/prison-escape">
      <BookSection title="Introduction">
        <p>
          This scenario opens the campaign. The characters are prisoners in Fort Breakstone, an isolated Imperial fortress in the mountains, on the night High Elf soldiers storm it. They must escape before the fire brings the building down.
        </p>
        <p>
          A way out is within reach from the first few minutes, but the fort gives the characters several reasons to linger. Their belongings are locked up on the floor above, a wounded soldier is calling for help, and the documents the attackers came for are still in the building. What the characters choose to save tonight will have consequences throughout the campaign.
        </p>

        <BookHeading>Background</BookHeading>
        <p>
          <Pnj slug="ammar-al-rihad">Ammar al-Rihad</Pnj> kept the books for a wealthy merchant. In the course of his work, he discovered that the High Elves were secretly buying hundreds of parts from ancient machines. He stole three documents that proved it and turned them over to the Empire. The Empire, which fears a new war with the High Elves above all else, buried the matter. It imprisoned Ammar in Fort Breakstone, in an isolated room above the dungeon, and stored his documents on the upper floor, in a leather case that this campaign calls <strong>the dossier</strong>.
        </p>
        <p>
          The Thalmor, the faction that rules the High Elves, eventually tracked him down. They have sent Justiciar <Pnj slug="justiciar-larethil">Larethil</Pnj> with a dozen soldiers and orders to recover Ammar and the dossier, then eliminate every witness.
        </p>
        <p>
          The High Elves know the building from a plan sold to them by the jailer. They slipped in through the sewer, a tunnel that connects the courtyard to the postern, the small door at the back of the fort. They closed the grate behind them, then killed the sentries and opened the main gate to the rest of the troop.
        </p>
        <p>
          The parts are being used to rebuild the Numidium, a metal giant capable of leveling a city. No one at the fort knows this, and the characters will not learn it until scenario 10.
        </p>
      </BookSection>

      <BookSection title="Running the Adventure">
        <p>
          Before you begin, ask each player why their character was imprisoned and what item was confiscated from them on arrival. If you played through the arrival at the fort described in <Link href="/campagne/scenarios/act-i">Act I</Link>, you already have these answers. The confiscated items are in the property room (area 2).
        </p>
        <Plan id="act-i/prison-escape" cle="fort" />

        <RuleBox title="The Fort’s Clock" label="Rule">
          <p>
            A six-segment clock tracks the time the characters have left. When they get out of their cell, draw a circle divided into six parts and place it where everyone can see it. Each time the party loses time, mark one segment. The clock stops during combat.
          </p>
          <p>
            Always tell the players what an action will cost before they commit to it. The following effects occur when the clock reaches the listed number of segments.
          </p>
          <ul className="mb-4 list-disc space-y-2 pl-6">
            <li><strong>2 segments.</strong> Smoke fills the corridors. The characters take a -2 penalty on Perception rolls.</li>
            <li><strong>4 segments.</strong> The south tower collapses, and area 4 can no longer be reached. If the characters have not taken the dossier, the spy Elyndor escapes with it.</li>
            <li><strong>5 segments.</strong> Larethil leaves the fort with Ammar.</li>
            <li><strong>6 segments.</strong> The sewer collapses and can no longer be used as a way out. Each character must succeed on a DC 12 Athletics roll or take 1d6 damage from falling stones.</li>
          </ul>
        </RuleBox>
        <RuleBox title="Successes and Failures" label="Rule">
          <p>
            In this scenario, a roll is a failure only if it misses the DC by 5 or more. If it misses by 1 to 4, the action still succeeds, but with a minor complication of your choice. Unless otherwise noted, a failure costs 1 segment. See <Link href="/regles">the rules</Link> for details.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="1. The Dungeon">
        <p>
          The adventure begins in the dungeon beneath the main building, where the characters have been held for several weeks. They share a single cell, or two neighboring cells if the party is large. The shackles on their wrists impose a -2 penalty on Athletics rolls, and their only weapon is a length of chain or a loose bar, which deals 1d6 damage.
        </p>
        <p>When the players are ready, read or paraphrase the following text.</p>
        <ALire>
          <p>
            A dull crash pulls you from sleep. Dust drifts down from the ceiling, and the torch in the corridor flickers. Across from your cell, two hands grip the bars of a gate. You are not the only ones awake.
          </p>
          <p>
            On the floor above, men shout and blades clash. Then, one after another, the voices fall silent. A second crash shakes the walls. Across the corridor, the gate tears free of the stone and slams down on the flagstones.
          </p>
        </ALire>
        <Plan id="act-i/prison-escape" cle="cachots" />
        <p>
          The cell opposite belongs to <Pnj slug="srifa">S’rifa</Pnj>, a Khajiit smuggler who was arrested recently. Like many Khajiit, she speaks of herself in the third person. She is free, but terrified of going upstairs alone, and she offers to pick the lock on the characters’ cell if they agree to go first. “S’rifa opens the door, and you walk in front. S’rifa is small. The elves will aim for the big ones.”
        </p>
        <p>
          If they accept the deal, S’rifa opens the gate without a roll. She then accompanies the party through the fort, where she knows every room. When the time comes to cross the courtyard, she points out the sewer grate in the northeast corner. “S’rifa fits between the bars. You do not. Find the key, or force the lock. S’rifa is not waiting here.” She then slips away through the smoke and waits for the characters outside the fort.
        </p>
        <p>
          The characters can also escape without her help. Forcing the gate or picking the lock requires a DC 10 Athletics or Lockpicking roll. On a failure, the gate gives way with a loud crash that costs 1 segment and attracts a fort guard. He is alone and panicked, and the characters can talk him down as easily as fight him. S’rifa, meanwhile, flees without them and holds a grudge.
        </p>

        <BookHeading>The Other Prisoners</BookHeading>
        <p>
          Four other prisoners are calling for help, including a tall man with a mutilated ear. A friend of his will ask about him in scenario 2. Freeing all four prisoners costs 1 segment. They scatter through the fort and draw the soldiers’ attention, which gives the party a +2 bonus on its next Stealth roll.
        </p>

        <BookHeading>The Jailer</BookHeading>
        <p>
          Shortly after the cell is opened, the jailer, <Pnj slug="warden-brolin">Brolin</Pnj>, comes running down the stairs to hide. He has just seen a comrade die and has no intention of fighting. When he sees the open cell, he points a trembling finger at the characters. “You lot, get back in there!” A scream rings out upstairs. He looks back at the staircase, then at them. “No, wait. Don’t leave me down here by myself.” If S’rifa is present, she accuses him of reporting her to the captain even though she was paying him to keep quiet.
        </p>
        <p>
          If the characters promise to protect him, Brolin removes their shackles, follows them, and opens every door in the fort. Along the way, he confesses that he sold a plan of the building to an elven merchant last month. The plan showed the two routes that smugglers used: the sewer, which leads from the postern to the courtyard, and a secret passage inside the walls, which climbs from the archway to the property room (area 2).
        </p>
        <p>
          The characters can also take his keys, which open the shackles and every lock in the fort, by succeeding on a DC 10 Speech or Pickpocket roll. On a failure, Brolin drops the key ring into a drainage channel, and fishing it out costs 1 segment. If he is left behind, Brolin is captured by the High Elves and gives them a detailed description of the characters.
        </p>

        <BookHeading>Leaving the Dungeon</BookHeading>
        <p>
          The staircase comes out under an archway at the edge of the courtyard (area 5). A second staircase leads to the upper floor, where the property room (area 2), the infirmary (area 3), and the captain’s office (area 4) are located. Thick smoke hides the characters from the soldiers in the courtyard.
        </p>
        <p>
          The body of a guard named Marcus lies on the top steps. His sword is still in its scabbard, and his chest bears a bluish burn left by a spell. In scenario 2, the characters will be accused of his murder. If they noticed the wound, they will be able to prove their innocence.
        </p>
      </BookSection>

      <BookSection title="2. The Property Room">
        <Plan id="act-i/prison-escape" cle="etage" />
        <ALire>
          <p>
            An overturned bench blocks the entrance to a long room lined with shelves and lockers. Behind it, a woman in armor holds her sword in both hands. At her feet, two wounded soldiers sit slumped against the wall in a pool of blood.
          </p>
        </ALire>
        <p>
          <Pnj slug="sergeant-dalia-cassia">Sergeant Dalia Cassia</Pnj>, who commands the night watch, refuses to abandon her two men and cannot carry them by herself. “Take this one by the shoulders. Help me get them downstairs, and your things are yours.” In return, she lets the characters open their lockers and adds their names to the list of the dead, so that the High Elves will not learn who they are.
        </p>
        <p>
          Carrying the wounded downstairs costs 1 segment. Dalia hides them under the archway, at the foot of the stairs, where the smoke conceals them. She will take them out through the main gate once the soldiers set off after the characters. If the characters refuse and force their way in, Dalia steps aside without a fight, but the High Elves will find their names in the fort’s register.
        </p>

        <BookHeading>Treasure</BookHeading>
        <p>
          Each character finds their confiscated item and their equipment in their locker. The key to the shackles hangs near the door.
        </p>

        <BookHeading>The Spy</BookHeading>
        <p>
          <Pnj slug="operative-elyndor">Elyndor</Pnj>, a Thalmor spy, entered the room through the secret passage, which opens behind the last row of shelves. He has just found the dossier. Dalia has heard someone searching the back of the room but does not dare leave her wounded undefended. She warns the characters if they agree to help her. Otherwise, noticing the glow of a lamp behind the shelves requires a DC 12 Perception roll. If no one goes to look, Elyndor leaves with the dossier through the secret passage, which comes out under the archway, and joins Larethil in the courtyard (area 5).
        </p>
        <p>
          Outnumbered, Elyndor prefers to negotiate. “Leave me this case, and I will show you a way out that no one is guarding.” If the characters agree, he tells them about a forgotten door on the north side of the courtyard, hidden behind some old barrels, which he found during the assault. The information is accurate, but he uses the conversation to memorize their faces.
        </p>
        <p>
          The characters can steal the dossier from him by succeeding on a DC 13 Pickpocket or Stealth roll. On a failure, he flees with it through the secret passage. If he is attacked, Elyndor backs toward the passage without striking back. He drops the dossier if he loses half his Health, and escapes with it if he is still standing at the end of the second round.
        </p>

        <RuleBox title="The Dossier" label="Handout">
          <p>
            This leather case is closed with a wax seal showing three feathers around an eye, the secret emblem of the Thalmor. It contains three documents.
          </p>
          <p>
            <strong>A list of purchases.</strong> It itemizes hundreds of parts from ancient machines, all delivered to a construction site near Alinor, the capital of the High Elves.
          </p>
          <p>
            <strong>A map.</strong> It shows the location of a ruin called the Hollow Brass. Its annotations are incomprehensible without the help of a scholar.
          </p>
          <p>
            <strong>An order.</strong> “Complete the purchases before winter. Silence everyone who has read these accounts.” It is signed by Vaelion Sul, a High Elf archmage and the main villain of the campaign.
          </p>
          <p>
            S’rifa discovered this map three weeks ago and sewed a copy of it into the lining of her jacket. She does not mention it tonight, but the copy allows the campaign to continue if the characters lose the dossier.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="3. The Infirmary">
        <ALire>
          <p>
            Flames run along the beds and are already licking at the ceiling. In the middle of the room, a very young soldier lies on his back, his leg pinned under a beam. He is trying to pry it up with a broom handle.
          </p>
        </ALire>
        <p>
          Quintus, a nineteen-year-old soldier, brought the prisoners their water every morning. Around his neck he wears the key to the postern, a small door at the back of the fort, and he promises it to the characters if they free him. “I’ve got the key to the postern here, around my neck. It’s the little door out back. Get me out of here and it’s yours.” Dalia, across the corridor, can hear him calling but cannot leave her two wounded soldiers.
        </p>
        <p>
          Lifting the beam costs 1 segment and requires a DC 12 Athletics roll. On a failure, Quintus is freed all the same, but the beam falls back: the character takes 1d6 damage and the party loses 1 additional segment. Quintus then hands over his key and limps along with the party.
        </p>
        <p>
          The characters can also take the key and abandon Quintus. Either way, fleeing soldiers have seen what happened from the corridor, without stopping. Their account will reach the village of Leanwell before the characters do and will determine how they are received in scenario 3.
        </p>
      </BookSection>

      <BookSection title="4. The Captain’s Office">
        <p>
          This room is in the south tower, at the end of the corridor. It is destroyed when the clock reaches 4 segments.
        </p>
        <ALire>
          <p>
            Wide cracks run through the walls of this round office. A gray-haired man, wearing a breastplate over his nightshirt, is throwing armfuls of paper into a stove. A single letter remains on the table.
          </p>
        </ALire>
        <p>
          <Pnj slug="captain-rorik-varo">Captain Rorik Varo</Pnj> commands the fort. He is burning his records to keep them out of the High Elves’ hands, and at first he suspects the characters of helping the attackers get in. “Out! No. Stay there. Who let them in? Was it you?” He does not know why Ammar is being held, only that he was ordered to conceal the man’s presence, even from his own soldiers.
        </p>
        <p>
          A character can convince him of their innocence by succeeding on a DC 12 Speech roll, with a +2 bonus if they show him the seal on the dossier. Varo then leans out the window and shouts to his last archers, who are holding out on the ramparts, to let the party through and cover it. He then entrusts the characters with the letter left on his table, in which Councilor Daro ordered him to hide Ammar (see below). On a failure, he shouts from the same window for them to be arrested. His men are too busy defending themselves to act at once, but they will pursue the party in scenario 2.
        </p>
        <p>
          The characters can also rob him while one of them distracts him. No roll is required. The party obtains the letter and a map of the hills, which gives a +2 bonus on the first roll of scenario 2. Varo soon discovers the theft and sends his soldiers after them.
        </p>
        <p>
          However the encounter ends, Varo leaves the tower just before it collapses and survives the night.
        </p>

        <BookHeading>The Letter</BookHeading>
        <p>
          The letter is signed by Councilor Daro, an influential man in the Imperial City. It orders Varo to hold Ammar in the strictest secrecy. It proves that the Empire knew what the Thalmor were doing, and it will be useful in scenario 8.
        </p>
      </BookSection>

      <BookSection title="5. The Courtyard">
        <p>
          The main gate, the stairs to the ramparts, and the sewer grate all lie on the far side of the courtyard. Only the north door, known to characters who accepted Elyndor’s deal, opens a few steps from the archway (see “Leaving the Fort”). When the party decides to cross the courtyard, read or paraphrase the following text. If the clock has reached 5 segments, go to “If the Characters Arrive Too Late” instead.
        </p>
        <ALire>
          <p>
            The wind drives back the smoke and reveals the courtyard, lit by the burning stables. At its center, an elven mage stands with his arms raised. Above him, the rain has stopped. Thousands of drops, red with firelight, hang motionless in the air.
          </p>
          <p>
            Four soldiers in golden armor surround a kneeling man whose hands are bound. Beside them stands a tall woman in a pale robe without a single spot of mud on it. She turns her head and looks at you.
          </p>
        </ALire>
        <Plan id="act-i/prison-escape" cle="cour" />
        <p>
          The woman is Larethil, and the prisoner is Ammar. Larethil has her prisoner, but she still needs the dossier. She is waiting for Elyndor to bring it to her. Even after he returns, she stays in the courtyard until the clock reaches 5 segments, while her soldiers finish searching the fort. If the characters are carrying the case in plain sight, she notices it immediately.
        </p>
        <p>
          Soot and smoke hide the characters’ faces. Larethil can see how many of them there are but could not describe them. Their portraits will be good likenesses only if another witness has seen them up close.
        </p>
        <p>
          She has orders to leave no witnesses, but she would rather avoid a fight. The fire and the collapse of the fort will erase all trace of the attack, whereas the body of even one of her soldiers, found in the ruins, would be enough to incriminate the Thalmor. She therefore politely asks the characters to go back down to the dungeon. “Go back downstairs, please. My soldiers will do you no harm. You have my word.” She is not lying, but she knows that the building is about to collapse on top of them.
        </p>
        <p>
          If they refuse, Larethil adjusts her gloves and orders two soldiers to take them back to the dungeon by force while the other two guard Ammar. The characters have one round to act before the soldiers reach them.
        </p>
        <p>
          Ammar realizes that Larethil is sending them to their deaths. “Don’t go down there, it’s all going to collapse! My name is Ammar al-Rihad. I stole their accounts. They’re building something enormous in Alinor. Help me!” A soldier silences him with a blow from a gauntlet.
        </p>
        <p>
          The Thalmor soldiers are too powerful for beginning characters. Make it clear to the players that only cunning or speed will allow them to save Ammar.
        </p>

        <BookHeading>Freeing Ammar</BookHeading>
        <p>
          The characters can snatch Ammar from his guards and reach the exit of their choice by succeeding on a DC 15 Athletics, Speech, or Illusion roll. The DC drops to 13 if they create a diversion, such as releasing the horses from the stables, or if Varo’s archers support them. On a failure, the soldiers recapture their prisoner, and the characters must reach an exit without him (see “Escaping Without Ammar”).
        </p>
        <p>
          Larethil is also willing to trade Ammar for the dossier. She lets the characters leave the courtyard, as promised, then sends her soldiers after them as soon as they are out.
        </p>
        <p>
          Ammar has two broken ribs and cannot escape on his own. If the party frees him and then abandons him, he dies when the fort collapses, after giving the characters the stick described below.
        </p>

        <BookHeading>Escaping Without Ammar</BookHeading>
        <p>
          The characters can also reach an exit without rescuing Ammar. They make a DC 12 Athletics or Stealth group roll, on which at least half of them must succeed. On a failure, they still get through, but the soldiers strike at them as they pass and each character takes 1d6 damage.
        </p>
        <p>
          As they run past him, Ammar throws something at their feet: half of a small bone stick, split lengthwise. Larethil then leaves the fort with her prisoner. The stick is a token of recognition, and a friend of his has the other half. The characters will learn this in scenario 3.
        </p>
        <p>
          If they obey Larethil and go back down, the dungeon ceiling begins to crack shortly afterward. They have time to climb back up, but Larethil has already gone. Set the clock to 5 segments and go to the following section.
        </p>

        <BookHeading>If the Characters Arrive Too Late</BookHeading>
        <p>
          Once the clock has reached 5 segments, Larethil and most of her troops have left the courtyard. The characters catch sight of the last soldiers pushing Ammar toward the main gate, and he drops half of a small bone stick in the mud (see “Escaping Without Ammar”).
        </p>

        <BookHeading>Recovering the Dossier</BookHeading>
        <p>
          If Elyndor escaped with the dossier before the clock reached 5 segments, he crosses the courtyard to deliver it to Larethil. The characters have one last chance to take it, with a DC 13 Pickpocket or Stealth roll.
        </p>

        <BookHeading>If the Characters Are Defeated</BookHeading>
        <p>
          If the characters are defeated, Larethil holds her soldiers back. Prisoners finished off by elven blades would incriminate the Thalmor, whereas the collapse of the fort will pass for the cause of their deaths. She therefore abandons them in the courtyard, has the dossier taken back if they were carrying it, and leads Ammar away. Certain that they are about to die, she makes no effort to see their faces under the soot. Set the clock to 5 segments. The characters regain consciousness a few minutes later with 1 Health and a Wound, and find half of the bone stick lying near them. A sentry spots them as they leave the fort and raises the alarm.
        </p>
      </BookSection>

      <BookSection title="Leaving the Fort">
        <p>
          Larethil’s soldiers watch the main gate even after she has left, so the characters must use one of the following ways out. Each gives them a certain lead over their pursuers, called <strong>Distance</strong>. Write down its value, as you will need it at the very start of scenario 2.
        </p>
        <p>
          <strong>The ramparts (Distance 2).</strong> The stairs are in the southeast corner of the courtyard. The characters climb onto the outer wall and down the other side while elven archers shoot at them. Each character makes a DC 11 Athletics roll, or DC 9 if Varo’s archers are covering them. On a failure, the character is hit by an arrow and takes 1d8 damage.
        </p>
        <p>
          <strong>The sewer (Distance 3).</strong> This tunnel starts at a grate in the northeast corner of the courtyard and leads to the postern. The High Elves, who used it to get in, are no longer watching it. Going through requires no roll but costs 1 segment. Quintus’s key and Brolin’s keys both open the grate and the postern. Without a key, the characters must succeed on a DC 12 Lockpicking roll. On a failure, the grate eventually gives way and the party loses 1 additional segment. If the clock reaches 6 segments while they are in the tunnel, it collapses right behind the characters, who suffer the effects of the falling stones.
        </p>
        <p>
          <strong>The north door (Distance 3).</strong> Only characters who accepted Elyndor’s deal know about this way out, which is a few steps from the archway. They can follow the wall through the smoke and reach it without a roll and without facing Larethil, provided that they give up on Ammar. He sees them but keeps quiet so as not to give them away. He waits until his guards look elsewhere and rolls half of a small bone stick toward them (see “Escaping Without Ammar”).
        </p>
        <p>
          The secret passage only connects the archway to the property room and does not lead out of the fort.
        </p>
      </BookSection>

      <Adversaires
        liste={[
          { nom: 'Fort Guard', nombre: '1 or 2', sante: 8, garde: 11, attaque: 11, degats: '1d6', note: 'Flees at half Health. Brolin uses the same profile.' },
          { nom: 'Thalmor Veteran', nombre: '4 in the courtyard', sante: 12, garde: 12, attaque: 13, degats: '1d8', note: 'Targets whoever is carrying the dossier. Elyndor uses the same numbers and flees at half Health.' },
          { nom: 'Battlemage', nombre: '1 in the courtyard', sante: 12, garde: 13, attaque: 14, degats: '1d10', note: 'Keeps at a distance and blocks the exits with smoke.' },
          { nom: 'Justiciar Larethil', sante: 22, garde: 14, attaque: 14, degats: '1d8', note: 'Two attacks per round. If the party retreats, she leaves.' }
        ]}
      />

      <BookSection title="Conclusion">
        <p>Once the characters are outside the walls of the fort, read or paraphrase the following text.</p>
        <ALire>
          <p>
            You reach the first rocks and throw yourselves behind them. At your backs, an entire wall of the fort topples and crashes into the courtyard you have just crossed. A shower of sparks rises into the night.
          </p>
          <p>
            Ahead of you there are no more walls or gates, only the mountainside sloping down into the dark. But torches are already rounding the ramparts, and soldiers are searching the mud for your tracks.
          </p>
        </ALire>
        <p>
          S’rifa is waiting for the characters behind the rocks, unless they left without her. She explains that the High Elves are officially at peace with the Empire, and that a single witness to the attack would be enough to start a war. She suggests making for Leanwell, a village to the west, across the border. It lies in Hammerfell, a province whose people hate the High Elves.
        </p>
        <p>
          If S’rifa is absent, Ammar, Brolin, or Quintus provides this information. If the characters are alone, assume that they already know it.
        </p>
        <p>
          The scenario ends when the soldiers find their tracks. Scenario 2 begins at that very moment.
        </p>

        <RuleBox title="A Vision of the Fort" label="Strange event">
          <p>
            As the party moves away, a character of your choice looks back and sees the fort intact, without a single flame. The vision vanishes at once.
          </p>
          <p>
            This is not an illusion, and the High Elves at the fort have nothing to do with it. Very far away, in Alinor, the Thalmor are testing the Numidium, a bronze giant capable of disrupting time. With each test, the world as it might have been becomes visible for a moment. The character has therefore seen a world in which the attack never took place.
          </p>
          <p>
            The real fort remains destroyed. If the characters go back, they find only burning ruins and soldiers searching for them, and they lose 1 point of Distance.
          </p>
          <p>
            Do not reveal the cause to the players. Other visions will occur in the scenarios that follow, and their origin will be explained in scenario 10.
          </p>
        </RuleBox>

        <BookHeading>Advancement</BookHeading>
        <p>
          Each character gains +1 in one skill they used during this scenario.
        </p>

        <BookHeading>Consequences</BookHeading>
        <p>
          Write down which of these events took place during the game. The following table shows how they affect the rest of the campaign.
        </p>
        <Bilan
          lignes={[
            { fait: 'The party has the dossier.', change: 'It holds proof of the Thalmor’s secret purchases, and Larethil is trying to get it back.', quand: 'Scenarios 2 to 4' },
            { fait: 'The Thalmor recovered the dossier.', change: 'The party can still obtain S’rifa’s copy of the map.', quand: 'Scenario 2 or 3' },
            { fait: 'Ammar is free.', change: 'He travels with the party and tells them the whole story once they reach the village.', quand: 'Scenarios 2 and 3' },
            { fait: 'Ammar is a prisoner or dead.', change: 'The party has half of a small bone stick, which a friend of Ammar’s will recognize in the city.', quand: 'Scenarios 3 and 4' },
            { fait: 'Dalia added the characters to the list of the dead.', change: 'The wanted posters do not give their names.', quand: 'Scenario 3' },
            { fait: 'Quintus was saved.', change: 'The village gives them a warm welcome.', quand: 'Scenario 3' },
            { fait: 'Quintus was abandoned.', change: 'The village is hostile.', quand: 'Scenario 3' },
            { fait: 'The party has Captain Varo’s letter.', change: 'It gives a +2 bonus to convince Councilor Daro, who wrote it, or Legate Serena, from whom he concealed the matter.', quand: 'Scenario 8' },
            { fait: 'Varo believes the characters are innocent.', change: 'He misleads their pursuers. Distance +1.', quand: 'Scenario 2' },
            { fait: 'Varo believes they are guilty, or they never met him.', change: 'Imperial soldiers are pursuing them as well.', quand: 'Scenario 2' },
            { fait: 'Brolin was robbed and abandoned, or Elyndor saw their faces.', change: 'The portraits on the wanted posters are good likenesses.', quand: 'Scenario 3' },
            { fait: 'S’rifa is with the party.', change: 'She guides them through the hills and gives a +2 bonus on one roll.', quand: 'Scenario 2' },
            { fait: 'The party left without S’rifa.', change: 'She reaches the village before them and sells her copy of the map to a forger.', quand: 'Scenario 3' }
          ]}
        />
      </BookSection>
    </ScenarioPage>
  )
}
