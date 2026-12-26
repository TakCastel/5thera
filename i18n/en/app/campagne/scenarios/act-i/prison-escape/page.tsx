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
          The characters have been locked up for several weeks in Fort Breakstone, a remote Imperial prison in the mountains. Tonight, elven soldiers storm the fort. A fire breaks out, the building threatens to collapse, and the characters must get out before it is too late.
        </p>
        <p>
          Nothing prevents them from looking for the way out at once. But their belongings are locked up on the floor above, a wounded soldier is calling for help, and the documents the elves want are still in the fort. What the characters take the time to save on this night will have consequences throughout the campaign.
        </p>

        <BookHeading>Background</BookHeading>
        <p>
          <Pnj slug="ammar-al-rihad">Ammar al-Rihad</Pnj> was the bookkeeper of a wealthy merchant. While keeping his employer’s ledgers, he discovered that the High Elves were secretly buying hundreds of parts from ancient machines. He stole three documents that proved it and turned them over to the Empire.
        </p>
        <p>
          But the Empire fears a new war with the High Elves above all else, and it buried the matter. Ammar was imprisoned in Fort Breakstone, in an isolated room above the dungeon. His evidence is gathering dust on the upper floor, in a leather case that this campaign calls <strong>the dossier</strong>.
        </p>
        <p>
          The Thalmor, the faction that rules the High Elves, eventually tracked Ammar down. They have sent Justiciar <Pnj slug="justiciar-larethil">Larethil</Pnj> to the fort at the head of a dozen soldiers. She is to recover the bookkeeper and the dossier, then eliminate every witness.
        </p>
        <p>
          Last month, the jailer sold a plan of the fort to an elven merchant who was in fact a Thalmor spy. Using this plan, a few soldiers slipped in through the sewer, a tunnel that connects the courtyard to the postern, a small door at the back of the fort. They closed the grate behind them, cut the sentries’ throats, and opened the main gate to the rest of the troop.
        </p>
        <p>
          The purchased parts are being used to rebuild the Numidium, a metal giant capable of leveling a city. No one at the fort suspects this, and the characters will not discover it until scenario 10.
        </p>
      </BookSection>

      <BookSection title="Running the Adventure">
        <p>
          Before you begin, ask each player why their character is in prison and which item was confiscated from them on arrival. If you played through the arrival at the fort described in <Link href="/campagne/scenarios/act-i">Act I</Link>, you already know the answers. The confiscated items are in the property room (area 2).
        </p>
        <Plan id="act-i/prison-escape" cle="fort" />

        <RuleBox title="The Fort’s Clock" label="Rule">
          <p>
            A six-segment clock represents the time the characters have left. When they get out of their cell, draw a circle divided into six parts and place it where everyone can see it. Each time the party loses time, mark one segment. The clock stops during combat.
          </p>
          <p>
            Always announce the cost of an action before the players make up their minds. The following events occur as the clock advances.
          </p>
          <ul className="mb-4 list-disc space-y-2 pl-6">
            <li><strong>2 segments.</strong> Smoke fills the corridors. The characters take a -2 penalty on their Perception rolls.</li>
            <li><strong>4 segments.</strong> The south tower collapses, and area 4 can no longer be reached. If the characters have not taken the dossier, the spy Elyndor escapes with it.</li>
            <li><strong>5 segments.</strong> Larethil leaves the fort with Ammar.</li>
            <li><strong>6 segments.</strong> The sewer collapses and can no longer be used as a way out. Each character must succeed on a DC 12 Athletics roll or take 1d6 damage from a hail of falling stones.</li>
          </ul>
        </RuleBox>
        <RuleBox title="Successes and Failures" label="Rule">
          <p>
            In this scenario, a roll is a failure if it falls short of the DC by 5 or more. If it falls short by 1 to 4, the action succeeds all the same, but you add a minor complication of your choice. Unless otherwise noted, a failure costs 1 segment. The details can be found in <Link href="/regles">the rules</Link>.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="1. The Dungeon">
        <p>
          The dungeon lies beneath the main building. The characters share a single cell there, or two neighboring cells if the party is large. The shackles on their wrists impose a -2 penalty on Athletics rolls. Their only weapon is a chain or a loose bar, which deals 1d6 damage.
        </p>
        <p>
          When the players are ready, read or paraphrase the following text.
        </p>
        <ALire>
          <p>
            A dull crash pulls you from sleep. Dust drifts down from the ceiling, and the torch in the corridor flickers. Across from your cell, two hands rest on the bars of a gate. You are not the only ones it has woken.
          </p>
          <p>
            On the floor above, men shout and blades clash, then the voices fall silent one after another. A second crash shakes the walls. Across the corridor, the gate tears free of the stone and slams down on the flagstones.
          </p>
        </ALire>
        <Plan id="act-i/prison-escape" cle="cachots" />
        <p>
          The cell opposite belongs to <Pnj slug="srifa">S’rifa</Pnj>, a Khajiit smuggler who was arrested not long ago. Like many Khajiit, she speaks of herself in the third person. She is now free, but the thought of going upstairs alone terrifies her. She therefore offers the characters a deal: she picks their lock, and they go first. “S’rifa opens the door, and you walk in front. S’rifa is small. The elves will aim for the big ones.”
        </p>
        <p>
          If the characters accept, S’rifa opens their gate without a roll and accompanies them through the fort, where she knows every nook and cranny. When the time comes to cross the courtyard, she shows them the sewer grate in the northeast corner. “S’rifa fits between the bars. You do not. Find the key, or force the lock. S’rifa is not waiting here.” Then she vanishes into the smoke. The characters will meet her again outside, at the end of the scenario.
        </p>
        <p>
          The characters can also do without her, either by forcing the gate (DC 10 Athletics) or by picking the lock (DC 10 Lockpicking). On a failure, the gate gives way with a terrible din that costs 1 segment and attracts a fort guard. The man is alone and panicked, and he can be reasoned with as easily as fought. S’rifa, meanwhile, flees without the characters and holds a grudge against them.
        </p>

        <BookHeading>The Other Prisoners</BookHeading>
        <p>
          Four other prisoners are calling for help, among them a giant of a man with a mutilated ear. In scenario 2, a friend of his will ask for news of him. Freeing the four prisoners costs 1 segment. They scatter through the fort and draw the soldiers’ attention, which gives the party a +2 bonus on its next Stealth roll.
        </p>

        <BookHeading>The Jailer</BookHeading>
        <p>
          No sooner is the cell open than <Pnj slug="warden-brolin">Brolin</Pnj>, the jailer, comes running down the stairs to hide. He has just seen a comrade die and has no wish to fight. When he sees the open cell, he points a trembling finger at the characters. “You lot, get back in there!” A scream rings out upstairs. Brolin looks back at the staircase, then at the characters. “No, wait. Don’t leave me down here by myself.”
        </p>
        <p>
          If S’rifa is present, she immediately accuses Brolin: she was paying for his silence, and he reported her to the captain anyway.
        </p>
        <p>
          If the characters promise to protect him, Brolin removes their shackles and follows them, bringing the keys to every door in the fort. Along the way, he eventually confesses that he sold a plan of the building to an elven merchant last month. The plan showed the two routes used by smugglers. The sewer leads from the postern to the courtyard. A secret passage hidden in the thickness of the walls then climbs from the archway to the property room (area 2).
        </p>
        <p>
          The characters can also take his keys, which open the shackles and every lock in the fort, by succeeding on a DC 10 Speech or Pickpocket roll. On a failure, Brolin drops the key ring into a drainage channel, and fishing it out costs 1 segment. If the characters leave Brolin behind, he falls into the hands of the elves and gives them a precise description of the party.
        </p>

        <BookHeading>Leaving the Dungeon</BookHeading>
        <p>
          The dungeon staircase comes out under an archway at the edge of the courtyard (area 5). The courtyard is swarming with elven soldiers, but thick smoke conceals the characters. Under the archway, a second staircase climbs to the upper floor, which holds the property room (area 2), the infirmary (area 3), and the captain’s office (area 4).
        </p>
        <p>
          The body of a guard named Marcus lies across the last few steps. His sword never left its scabbard, and his chest bears a bluish burn left by a spell. In scenario 2, the characters will be accused of killing him. If they noticed the burn, they will be able to prove their innocence.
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
          <Pnj slug="sergeant-dalia-cassia">Sergeant Dalia Cassia</Pnj> commands the night watch. She refuses to abandon her two wounded men, but she cannot carry them by herself, and the only help at hand is a group of escaped prisoners. She therefore swallows her pride and offers a deal: “Take this one by the shoulders. Help me get them downstairs, and your things are yours.”
        </p>
        <p>
          If the characters accept, Dalia lets them open their lockers. She also adds their names to the list of the dead, so that the elves will not learn who they are.
        </p>
        <p>
          Carrying the wounded men downstairs costs 1 segment. Dalia hides them under the archway, at the foot of the stairs, where the smoke conceals them. She will wait until the soldiers set off after the characters, then take her men out through the main gate.
        </p>
        <p>
          If the characters refuse and force their way in, Dalia steps aside without a fight. The elves will then find their names in the fort’s register.
        </p>

        <BookHeading>Treasure</BookHeading>
        <p>
          In their locker, each character finds their equipment and the item that was confiscated from them. The key to the shackles hangs near the door.
        </p>

        <BookHeading>The Spy</BookHeading>
        <p>
          <Pnj slug="operative-elyndor">Elyndor</Pnj>, a Thalmor spy, came in through the secret passage, which opens behind the last row of shelves. He has just laid hands on the dossier. Dalia has heard him searching but does not dare leave her wounded men undefended, and she warns the characters if they agree to help her. Otherwise, they must succeed on a DC 12 Perception roll to notice the glow of a lamp at the back of the room.
        </p>
        <p>
          If no one goes to look, Elyndor leaves with the dossier through the secret passage, comes out under the archway, and joins Larethil in the courtyard (area 5).
        </p>
        <p>
          Alone against several opponents, Elyndor prefers to negotiate. “Leave me this case, and I will show you a way out that no one is guarding.” If the characters accept, he tells them of a forgotten door on the north side of the courtyard, hidden behind some old barrels, which he spotted during the assault. He is telling the truth, but he uses the conversation to commit their faces to memory.
        </p>
        <p>
          The characters can steal the dossier from him by succeeding on a DC 13 Pickpocket or Stealth roll. On a failure, Elyndor flees with the case through the secret passage.
        </p>
        <p>
          If he is attacked, Elyndor backs toward the passage without striking back. He drops the dossier as soon as he has lost half his Health. If he still has it in hand at the end of the second round, he escapes with the case.
        </p>

        <RuleBox title="The Dossier" label="Handout">
          <p>
            This leather case is closed with a wax seal showing three eagle feathers, the emblem of Vaelion Sul’s accomplices within the Thalmor. It contains three documents.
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
            S’rifa stumbled on this map three weeks ago and sewed a copy of it into the lining of her jacket. She does not breathe a word of it tonight. If the characters lose the dossier, this copy will allow the campaign to continue.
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
          Quintus, who is nineteen, used to bring the prisoners water every morning. He recognizes the characters and shows them a key hanging from a string. “I’ve got the key to the postern here, around my neck. It’s the little door out back. Get me out of here and it’s yours.” Across the corridor, Dalia can hear him calling, but she cannot leave her two wounded men.
        </p>
        <p>
          Lifting the beam costs 1 segment and requires a DC 12 Athletics roll. On a failure, Quintus manages to pull himself free, but the beam falls back: the character who was lifting it takes 1d6 damage, and the party loses 1 additional segment. Once he is free, whatever the result of the roll, Quintus hands his key to the characters and limps along after them.
        </p>
        <p>
          The characters can also take the key and leave Quintus under his beam. Whatever they choose, fleeing soldiers saw the scene from the corridor without stopping. Their account will reach the village of Leanwell before the party does and will determine how it is received there in scenario 3.
        </p>
      </BookSection>

      <BookSection title="4. The Captain’s Office">
        <p>
          This room occupies the south tower, at the end of the corridor. The tower collapses when the clock reaches 4 segments.
        </p>
        <ALire>
          <p>
            Wide cracks run through the walls of this round office. A gray-haired man, wearing a breastplate over his nightshirt, is throwing armfuls of paper into a stove. A single letter remains on the table.
          </p>
        </ALire>
        <p>
          <Pnj slug="captain-rorik-varo">Captain Rorik Varo</Pnj> commands the fort and is burning his records to keep them from falling into the hands of the elves. His first instinct is to suspect the characters of letting them in. “Out! No. Stay there. Who let them in? Was it you?”
        </p>
        <p>
          Varo does not know why Ammar is being held. He knows only that he was ordered to hide him, even from his own men.
        </p>
        <p>
          A character can convince Varo of the party’s innocence by succeeding on a DC 12 Speech roll, with a +2 bonus if they show him the seal on the dossier.
        </p>
        <p>
          On a success, Varo leans out the window and shouts to his last archers, who are holding out on the ramparts, to let the party through and cover it. He then entrusts the characters with the letter left on his table, the one in which Councilor Daro ordered him to hide Ammar (see below).
        </p>
        <p>
          On a failure, Varo yells to his men to arrest the party. They have too much on their hands to obey at once, but they will set out in pursuit in scenario 2.
        </p>
        <p>
          The characters can also rob Varo while one of them distracts him, with no roll required. They obtain the letter and a map of the hills, which gives a +2 bonus on the first roll of scenario 2. Varo soon notices the theft and sends his soldiers after them.
        </p>
        <p>
          However the encounter ends, Varo leaves the tower just before it collapses and survives the night.
        </p>

        <BookHeading>The Letter</BookHeading>
        <p>
          This letter is signed by Councilor Daro, an influential man in the Imperial City, who orders Varo to hold Ammar in the strictest secrecy. It proves that the Empire knew what the Thalmor were doing, and it will be useful in scenario 8.
        </p>
      </BookSection>

      <BookSection title="5. The Courtyard">
        <p>
          The main gate, the stairs to the ramparts, and the sewer grate are on the far side of the courtyard, beyond the elven soldiers. Only one way out is closer: the north door, a few steps from the archway, which is known only to characters who accepted Elyndor’s deal (see “Leaving the Fort”).
        </p>
        <p>
          When the party decides to cross the courtyard, read or paraphrase the following text. If the clock has reached 5 segments, go to “If the Characters Arrive Too Late” instead.
        </p>
        <ALire>
          <p>
            The wind drives off the smoke and reveals the courtyard, lit by the burning stables. At its center, an elven mage stands with his arms raised. Above him, the rain has stopped. Thousands of drops, red with firelight, hang motionless in the air.
          </p>
          <p>
            Four soldiers in golden armor surround a kneeling man whose hands are bound. Near them stands a tall woman in a pale robe without a single spot of mud on it. She turns her head and looks at you.
          </p>
        </ALire>
        <Plan id="act-i/prison-escape" cle="cour" />
        <p>
          The woman is Larethil, and the kneeling man is Ammar. Larethil has her prisoner, but she still lacks the dossier, which Elyndor has been charged with bringing to her. Even after the spy returns, she stays in the courtyard until the clock reaches 5 segments, while her soldiers finish searching the fort. If the characters are carrying the case in plain sight, she notices it immediately.
        </p>
        <p>
          Between the smoke and the soot covering their faces, Larethil can see how many characters there are but would be unable to describe them. The portraits on the wanted posters will be good likenesses only if another witness has seen the characters more closely.
        </p>
        <p>
          Larethil has orders to leave no witnesses, but she will avoid a fight if she can. The fire will erase all trace of the attack, whereas a single elven soldier found dead in the ruins would be enough to incriminate the Thalmor.
        </p>
        <p>
          She therefore asks the characters, with perfect courtesy, to go back down to the dungeon: “Go back downstairs, please. My soldiers will do you no harm. You have my word.” She is telling the truth. She simply knows that the ceiling is going to collapse on top of them.
        </p>
        <p>
          If the characters refuse, Larethil adjusts her gloves and orders two soldiers to take them back to the dungeon by force, while the other two guard Ammar. The party has one round to act before the soldiers are upon it.
        </p>
        <p>
          Ammar, for his part, has realized that Larethil is sending the characters to their deaths. “Don’t go down there, it’s all going to collapse! My name is Ammar al-Rihad. I stole their accounts. They’re building something enormous in Alinor. Help me!” A soldier silences him with a blow from a gauntlet.
        </p>
        <p>
          The Thalmor soldiers are too powerful for beginning characters. Warn the players clearly that only cunning or speed will allow them to save Ammar.
        </p>

        <BookHeading>Freeing Ammar</BookHeading>
        <p>
          Snatching Ammar from his guards requires a DC 15 Athletics, Speech, or Illusion roll. The DC drops to 13 if the party creates a diversion, for example by releasing the horses from the stables, or if Varo’s archers support it.
        </p>
        <p>
          On a success, the characters reach the exit of their choice with Ammar. On a failure, the soldiers recapture their prisoner, and the party can only flee without him (see “Escaping Without Ammar”).
        </p>
        <p>
          Larethil is also willing to trade Ammar for the dossier. She lets the characters leave the courtyard, as promised, then sends her soldiers after them as soon as they are out.
        </p>
        <p>
          Ammar has two broken ribs and cannot escape on his own. If the characters free him and then abandon him, he dies when the fort collapses. He has just enough time to give them half of a small bone stick (see below).
        </p>

        <BookHeading>Escaping Without Ammar</BookHeading>
        <p>
          The characters can also make for an exit and leave Ammar behind. They make a DC 12 Athletics or Stealth group roll, on which at least half of them must succeed. On a failure, they get through all the same, but the soldiers strike at them as they pass and each character takes 1d6 damage.
        </p>
        <p>
          As they run past him, Ammar throws half of a small bone stick, split lengthwise, at their feet. It is a token of recognition, and one of his friends has the other half. The characters will learn this in scenario 3. Larethil then leaves the fort with her prisoner.
        </p>
        <p>
          If the characters obey Larethil and go back down, the dungeon ceiling begins to crack shortly afterward. They have time to climb back up, but Larethil has already left the courtyard. Set the clock to 5 segments and go to the following section.
        </p>

        <BookHeading>If the Characters Arrive Too Late</BookHeading>
        <p>
          Once the clock has reached 5 segments, Larethil and most of her troops have left the courtyard. The characters catch sight of the last soldiers pushing Ammar toward the main gate. On the way, the prisoner drops half of a small bone stick in the mud (see “Escaping Without Ammar”).
        </p>

        <BookHeading>Recovering the Dossier</BookHeading>
        <p>
          If Elyndor escaped with the dossier before the clock reached 5 segments, he crosses the courtyard to deliver it to Larethil. This gives the characters one last chance to take it, with a DC 13 Pickpocket or Stealth roll.
        </p>

        <BookHeading>If the Characters Are Defeated</BookHeading>
        <p>
          If the characters are defeated, Larethil holds her soldiers back. Prisoners finished off by the sword would incriminate the Thalmor, whereas bodies crushed under the ruins incriminate no one. She has the dossier taken back if the characters were carrying it, abandons them in the courtyard, and leads Ammar away. Certain that they are going to die, she does not bother to look at their faces under the soot.
        </p>
        <p>
          Set the clock to 5 segments. The characters regain consciousness a few minutes later with 1 Health and a Wound, and find half of the bone stick lying near them. A sentry spots them as they are leaving the fort and raises the alarm.
        </p>
      </BookSection>

      <BookSection title="Leaving the Fort">
        <p>
          Some of Larethil’s soldiers watch the main gate, even after she has left. The characters must therefore use one of the following ways out. Each gives them a certain lead over their pursuers, called <strong>Distance</strong>. Write down its value, as you will need it at the very start of scenario 2.
        </p>
        <p>
          <strong>The ramparts (Distance 2).</strong> The stairs are in the southeast corner of the courtyard. The characters climb onto the outer wall and down the other side while elven archers shoot at them. Each character makes a DC 11 Athletics roll, or DC 9 if Varo’s archers are covering them. On a failure, the character is hit by an arrow and takes 1d8 damage.
        </p>
        <p>
          <strong>The sewer (Distance 3).</strong> This tunnel starts at a grate in the northeast corner of the courtyard and leads to the postern. The elves, who used it to get in, are no longer watching it. Going through requires no roll but costs 1 segment. Quintus’s key and Brolin’s keys open both the grate and the postern.
        </p>
        <p>
          Without a key, the characters must succeed on a DC 12 Lockpicking roll. On a failure, the grate eventually gives way and the party loses 1 additional segment. If the clock reaches 6 segments while the characters are in the tunnel, it collapses right behind them: they get out, but suffer the effects of the falling stones.
        </p>
        <p>
          <strong>The north door (Distance 3).</strong> Only characters who accepted Elyndor’s deal know about this door, which is a few steps from the archway. They reach it by following the wall through the smoke, without a roll and without facing Larethil, provided that they give up on Ammar.
        </p>
        <p>
          The prisoner sees them but keeps quiet so as not to give them away. He waits until his guards turn their heads, then rolls half of a small bone stick toward the characters (see “Escaping Without Ammar”).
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
        <p>
          Once the characters are outside the walls of the fort, read or paraphrase the following text.
        </p>
        <ALire>
          <p>
            You reach the first rocks and throw yourselves behind them. At your backs, an entire wall of the fort topples and crashes into the courtyard. A shower of sparks rises into the night.
          </p>
          <p>
            Ahead of you there are no more walls or gates, only the mountainside sloping down into the dark. But torches are already rounding the ramparts, and soldiers are searching the mud for your tracks.
          </p>
        </ALire>
        <p>
          If S’rifa escaped with the party, she is waiting for it behind the rocks and explains the situation. The High Elves are officially at peace with the Empire, and a single witness to the attack would be enough to rekindle the war. The soldiers will therefore never let the characters go.
        </p>
        <p>
          S’rifa suggests making for Leanwell, a village to the west, on the other side of the border. The people there, in Hammerfell, hate the High Elves.
        </p>
        <p>
          If S’rifa is not there, these explanations come from Ammar, Brolin, or Quintus. If the characters are alone, assume that they already know all this.
        </p>
        <p>
          The scenario ends when the soldiers discover the characters’ tracks. Scenario 2 begins at that very moment.
        </p>

        <RuleBox title="A Vision of the Fort" label="Strange event">
          <p>
            As the party moves away, a character of your choice looks back and sees the fort intact, without a single flame. The vision vanishes at once.
          </p>
          <p>
            This is not an illusion, and the elves at the fort have nothing to do with it. Very far away, in Alinor, the Thalmor are testing the Numidium, a metal giant that disrupts time. With each test, the world as it might have been can be glimpsed for a moment. The character has therefore seen a world in which no one ever attacked Fort Breakstone.
          </p>
          <p>
            The real fort is well and truly destroyed. If the characters go back, they find only burning ruins and soldiers searching for them, and they lose 1 point of Distance.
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
          Write down which events took place during the game. The following table shows how they affect the rest of the campaign.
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
