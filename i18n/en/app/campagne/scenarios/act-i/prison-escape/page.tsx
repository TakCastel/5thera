import type { Metadata } from 'next'
import Link from 'next/link'
import { Adversaires } from '@/components/Adversaires'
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

export const metadata: Metadata = { title: 'The Night Breakstone Burned' }

export default function Page() {
  return (
    <ScenarioPage id="act-i/prison-escape">
      <BookSection title="In short">
        <p>
          Tonight your players break out of a prison that is falling down around them. High Elf soldiers have attacked the fort in the middle of the night, fire is spreading through the upper floors, and the cell doors are coming loose from the walls.
        </p>
        <p>
          They could head straight for the way out. But their belongings are upstairs, a nineteen-year-old soldier is calling for help from under a beam, and a spy is stealing the papers the elves came for. Every detour costs time, and a few failed rolls are enough to close a door on them. Make them want to stay when they ought to run, tell them what each detour will cost, and let them argue about it.
        </p>
      </BookSection>

      <BookSection title="What the players don’t know">
        <p>
          The whole attack is aimed at one man. <Pnj slug="ammar-al-rihad">Ammar al-Rihad</Pnj>, a merchant’s bookkeeper, discovered that the High Elves were secretly paying a fortune for parts from machines thousands of years old. He stole three sheets of paper that proved it and took them to the Empire, sure that he would be thanked.
        </p>
        <p>
          But the Empire had signed a peace, and those three sheets could have started the war all over again. So it locked Ammar up in Fort Breakstone, a prison guarding a forgotten pass between the provinces of Cyrodiil and Hammerfell. The three sheets are there too, in a leather case stored upstairs with the prisoners’ belongings. From here on, that case is called “the dossier.”
        </p>
        <p>
          The Thalmor, the faction that rules the High Elves, eventually tracked Ammar down. Tonight they have sent one of their Justiciars, <Pnj slug="justiciar-larethil">Larethil</Pnj>, with a dozen soldiers and a spy. Her orders are to recover the man and the dossier, then have every witness killed, and that includes your players’ characters.
        </p>
        <p>
          Keep the last secret to yourself. The Thalmor are using these parts to rebuild the Numidium, a metal giant that can crush a city by walking over it. The players won’t learn this until much later. If they ask tonight what the machines are for, tell them that nobody at the fort knows.
        </p>
      </BookSection>

      <BookSection title="Before you begin">
        <p>
          You need two answers from each player: why their character is in prison, and what item was taken from them. You already have both if you played the arrival at the fort, on the Act I page. Write the items down. They are waiting for their owners in the property room.
        </p>
        <p>
          The characters share a cell, or two neighboring cells if there are a lot of them. They wear shackles on their wrists, which give them -2 on Athletics rolls. Their only weapon is a length of chain or a bar pulled out of the wall, which deals 1d6 damage.
        </p>
      </BookSection>

      <BookSection title="Waking in the dungeon">
        <p>Dim the lights a little if you can, and read this text.</p>
        <ALire>
          <p>
            It is night, it is cold, and you were asleep. At the far end of the dungeon corridor, one last torch is still burning. Across from your cell, two hands are wrapped around the bars. Someone else is awake.
          </p>
          <p>
            Somewhere above, a man screams. Then something hits the fort with tremendous force. The floor jumps under your straw mattress and dust falls in your eyes. Boots run past over your heads.
          </p>
          <p>
            One after another the screams stop, and soon all you can hear is a few very calm voices, speaking Elvish and coming closer to the stairs. A second blow splits the wall. Across from you, the cell door tears out of the stone and falls into the corridor.
          </p>
        </ALire>
        <Plan id="act-i/prison-escape" cle="cachots" />
        <p>
          The two hands belonged to <Pnj slug="srifa">S’rifa</Pnj>, a thin gray smuggler, who steps over the fallen door and is free before anyone else. She is a Khajiit, one of the cat-folk, and like many of her people she doesn’t say “I.” She says “S’rifa.”
        </p>
        <p>
          She could slip away, but she heard the screams too, and she has no intention of going up there first. She comes and crouches in front of the characters’ cell and pulls a pin out of her fur.
        </p>
        <p>
          “S’rifa opens this lock before you can count to ten. Then you take her with you, and you are the ones who walk in front.”
        </p>
        <p>
          Ask the players what they say to that. If they hesitate, she goes and makes the same offer to the next cell, loudly enough for them to hear.
        </p>
        <p>
          If they ask why she doesn’t leave on her own, she looks up at the ceiling. “Because S’rifa is small, and you, you are big. The elves will aim for the big ones. So, does S’rifa open it?”
        </p>
        <p>
          If they ask why she is still in prison when she owns a pin like that, she lowers her voice. “Every night, there is a guard at the top of the stairs. Tonight, S’rifa called to him. He doesn’t answer anymore.”
        </p>
        <p>
          The players have every reason to say yes, because she knows the fort better than the guards do. An old secret passage runs inside the walls, and she used it to carry her goods upstairs. If they suggest taking it, she refuses flat out. “Not tonight. There is someone in it. S’rifa heard him walking.”
        </p>
        <p>
          Four other prisoners are calling out from their cells. Describe one of them, a big strapping fellow with a mangled ear, because in scenario 2 a friend of his will ask what became of him.
        </p>
        <RuleBox title="The fort’s clock" label="Rule">
          <p>
            When the first cell door opens, draw a circle in the middle of the table and cut it into six slices. This is the fort’s clock. Each time the party wastes time, color in a slice where everyone can see it: they have just lost a segment. The clock stops during a fight.
          </p>
          <p>
            Always announce the price before the players choose. “You can get the soldier out, but it’ll cost you a segment.” Then say nothing more and let them decide.
          </p>
          <p>
            Some choices call for a roll. The player rolls a twenty-sided die, adds their skill, and has to reach the DC, the number given (it’s all explained in <Link href="/regles">the rules</Link>). If they fall short by 1 to 4 points, their character succeeds with a minor complication that you make up. If they fall short by 5 or more, read what comes after “On a failure.” If there is nothing there, the party loses a segment.
          </p>
          <p>
            At certain segments, the fort changes. Describe the event first, then apply the rule.
          </p>
          <ul className="mb-4 list-disc space-y-2 pl-6">
            <li><strong>2 segments.</strong> Smoke fills the corridors. Everyone has -2 on Perception.</li>
            <li><strong>4 segments.</strong> The south tower collapses, and the captain’s office goes with it. The spy Elyndor escapes with the dossier, unless the party has already taken it.</li>
            <li><strong>5 segments.</strong> Larethil leaves the fort and takes Ammar with her.</li>
            <li><strong>6 segments.</strong> The sewer caves in and is no longer a way out. Stones are falling everywhere: each character takes 1d6 damage unless they succeed on a DC 12 Athletics roll.</li>
          </ul>
        </RuleBox>
        <Choix
          options={[
            {
              quoi: 'Accept S’rifa’s deal',
              suite: 'She opens the cell with no roll. The shackles would take her ten minutes per person, and she refuses to stay down here that long. She guides the party through the fort and answers their questions. When it’s time to cross the courtyard, she catches sight of the elves and vanishes. The characters will find her again outside.'
            },
            {
              quoi: 'Open the cell without her',
              test: 'Athletics or Lockpicking DC 10',
              suite: 'The bars give way, or the lock does. S’rifa shrugs and goes off on her own.',
              rate: 'the door comes down with a tremendous crash. One of the fort’s guards comes down to look, sword in hand, and the party loses 1 segment. The man is alone and scared to death. They can fight him or talk their way past him.'
            },
            {
              quoi: 'Free the four other prisoners',
              prix: '1 segment',
              suite: 'They run up the stairs and scatter through the fort. While the soldiers are chasing them, the party gets +2 on its next Stealth roll.'
            }
          ]}
        />
        <RuleBox title="S’rifa has a copy of the map" label="For the GM">
          <p>
            One of the three sheets in the dossier is a map. Three weeks ago, before she was arrested, S’rifa was going through the prisoners’ belongings at night when she came across it. She thought it led to treasure. She copied the map in a hurry and stuck the seal back on the case, and the copy has been sewn into the lining of her jacket ever since.
          </p>
          <p>
            Tonight she tells no one about it. If the players let the dossier get away, this copy is what will keep the adventure going.
          </p>
        </RuleBox>
        <Autrement titre="If the party leaves without S’rifa">
          <p>
            She gets out on her own, and she holds it against them. In scenario 3, she will have reached the village before them and won’t have cared to wait.
          </p>
        </Autrement>

        <BookHeading>The jailer comes down to hide</BookHeading>
        <p>
          Footsteps come tumbling down the stairs, and everyone goes quiet. It’s only <Pnj slug="warden-brolin">Brolin</Pnj>, the jailer, a fat man gasping for breath and clutching his keys to his belly. He saw the massacre, and he has come down to hide among his prisoners. When he sees an open cell, he stops dead on the bottom step.
        </p>
        <p>
          “Right. Right, listen. You go back in there, and I’ll say I didn’t see a thing. All right?”
        </p>
        <p>
          A blue flash lights up the stairs behind him, and he hunches his shoulders up to his ears.
        </p>
        <p>
          “They killed Marcus. Right there, at the top. You people know how to fight, don’t you?”
        </p>
        <p>
          If S’rifa is there, he avoids looking at her. She was paying him to keep quiet, and he turned her in anyway. She looks him straight in the face.
        </p>
        <p>
          “You sold S’rifa.”
        </p>
        <p>
          “You were a month behind!”
        </p>
        <p>
          Let the players step in. If they would rather listen, S’rifa keeps going.
        </p>
        <p>
          “You sold her to who?”
        </p>
        <p>
          “To the captain!”
        </p>
        <p>
          “And is he alive, the captain?”
        </p>
        <p>
          Brolin has no idea. He turns to the characters, ready to follow the first one who promises to protect him.
        </p>
        <Choix
          options={[
            {
              quoi: 'Take him along',
              suite: 'Brolin is so relieved that he takes off their shackles and unlocks every door in the fort. Along the way he finally admits that last month he sold an old floor plan of the fort to a very polite elven merchant, and that the secret passage was drawn on it. Only now does he realize who he was dealing with. Your players, meanwhile, will know that the enemy is moving around inside the walls.'
            },
            {
              quoi: 'Take his keys and leave him there',
              test: 'Speech or Pickpocket DC 10',
              suite: 'The keys open the shackles and every lock in the fort. But the High Elves will find Brolin, and to save his skin he will describe the escapees to them one by one. Their portraits will be posted in scenario 3.',
              rate: 'he panics and drops the keys in the drain. Someone has to feel around for them in the muck, and the party loses 1 segment.'
            }
          ]}
        />
      </BookSection>

      <BookSection title="Through the burning fort">
        <p>
          The dungeon stairs come out under an archway at the edge of the courtyard. The night guard is lying across the top steps. This is Marcus, the soldier who used to bring down the soup. His sword is still in its sheath, and a blue burn runs across his chest. Make sure the players notice this wound: in scenario 2, his friend Corporal Decius will accuse them of killing him, and they will have an answer for him.
        </p>
        <p>
          Thick smoke fills the courtyard. All they can make out in it are figures in golden armor, and a woman’s voice giving orders in Elvish without ever being raised. The elves haven’t seen the party. Right beside the archway, another staircase leads up.
        </p>
        <Plan id="act-i/prison-escape" cle="fort" />
        <p>
          The players go where they like. S’rifa or Brolin tells them what is up there: the property room, the infirmary, and the captain’s office. If they are alone, they find the three doors in the corridor.
        </p>
        <p>
          Show them the clock. With a bit of luck they can visit everything, but one or two failed rolls will bring down the south tower before they get inside. If they would rather leave right away, skip to the courtyard scene.
        </p>
        <Plan id="act-i/prison-escape" cle="etage" />

        <BookHeading>The sergeant blocks the property room door</BookHeading>
        <p>
          Someone has shoved a bench across the doorway. Behind it, a woman in armor is holding her sword in both hands. This is <Pnj slug="sergeant-dalia-cassia">Sergeant Dalia Cassia</Pnj>, who commands the night watch. She hasn’t slept in two days, and behind her two of her soldiers sit bleeding against the wall.
        </p>
        <p>
          “Prisoners. You’re all I needed. Listen, that ceiling’s not going to hold, and I can’t carry these two by myself. Help me get them down the stairs. After that you can take back your things, and I’ll write in the register that you died tonight.”
        </p>
        <p>
          If they ask why she would do that for prisoners, she jerks her chin toward the stairs. “Because you’ve got arms. You want the shoulders or the feet?”
        </p>
        <Choix
          options={[
            {
              quoi: 'Carry the wounded',
              prix: '1 segment',
              suite: 'Dalia hides them at the foot of the stairs and will get them out once the elves have gone. Then she opens her register, asks each character’s name, and adds it to the list of the dead. High Elves who read it won’t know who escaped.'
            },
            {
              quoi: 'Force their way in',
              suite: 'Dalia doesn’t fight. She stands in front of her men and lets the party through. The register still has the characters’ real names in it, and the High Elves will find it.'
            }
          ]}
        />
        <p>
          Each character finds their locker and the item that was taken from them. Ask each player what their character grabs first. Near the door, a key hangs from a nail. It opens the shackles, for anyone still wearing them.
        </p>

        <BookHeading>A spy searches the shelves</BookHeading>
        <p>
          While they are helping themselves, ask for a DC 12 Perception roll. Those who succeed see a small light moving at the back of the room. A man is searching the shelves with one hand cupped around his lamp.
        </p>
        <p>
          This is <Pnj slug="operative-elyndor">Elyndor</Pnj>, the Thalmor spy. He came in through the secret passage, which opens behind the last row of shelves, and with all the noise Dalia didn’t hear him. He has just found the dossier.
        </p>
        <p>
          He is alone, there are several of them, and he has no wish to die for papers he was forbidden to read. He raises his free hand and smiles.
        </p>
        <p>
          “Wait, wait. I’m sure we can come to an understanding. You let me keep this case, and I tell you about a way out that nobody is watching.”
        </p>
        <p>
          If they ask what is in the case, he looks genuinely sorry. “I was told not to open it. Three times. You can imagine how much I think about it.”
        </p>
        <Choix
          options={[
            {
              quoi: 'Take his deal',
              suite: 'He leaves with the dossier and tells them about a small door on the north side of the courtyard. It isn’t a trap. But all the while they were talking he was memorizing their faces, and in scenario 3 he will come looking for them.'
            },
            {
              quoi: 'Steal the dossier from him',
              test: 'Pickpocket or Stealth DC 13',
              suite: 'The party has the dossier.',
              rate: 'he escapes with it through the secret passage. There is still a chance to catch him in the courtyard.'
            },
            {
              quoi: 'Attack him',
              suite: 'On his turn, Elyndor doesn’t strike. He backs away between the shelves toward the secret passage. If he loses half his Health, he drops the dossier and runs. If he is still standing at the end of the second round, he disappears with it.'
            }
          ]}
        />
        <Autrement titre="If nobody notices the light">
          <p>
            The spy goes back the way he came, with the dossier under his cloak, and joins Larethil in the courtyard.
          </p>
        </Autrement>
        <RuleBox title="What’s in the dossier" label="Campaign invention">
          <p>
            The dossier is a flat leather case, closed with a wax seal showing three feathers around an eye. This design will turn up often in the campaign, so draw it for your players. The case holds three sheets.
          </p>
          <p>
            <strong>A list of purchases.</strong> Hundreds of machine parts, all delivered to the same building site near Alinor, the capital of the High Elves.
          </p>
          <p>
            <strong>A map.</strong> It leads to a ruin called the Hollow Brass, but it is covered in figures and symbols the characters can’t read. They will need a scholar.
          </p>
          <p>
            <strong>An order signed Vaelion Sul.</strong> “Complete the purchases before winter. Silence everyone who has read these accounts.” The players have never heard this name. It belongs to the great enemy of the campaign, a High Elf archmage.
          </p>
        </RuleBox>

        <BookHeading>A soldier pinned under a beam</BookHeading>
        <p>
          From the infirmary, across the hall, comes a cough, and then a shout. The beds have caught fire. A nineteen-year-old soldier is lying on his back with a beam across his leg, trying to push it off with a broom handle. Dalia can hear him too, but she can’t leave her two wounded.
        </p>
        <p>
          “In here! It’s Quintus! I’m the one who brings the water down in the morning, remember? My leg’s stuck. Please, don’t go.”
        </p>
        <p>
          Around his neck he wears the key to the postern, a small gate at the back of the fort. If he sees that the characters have noticed it, he puts his hand over it. “It opens the back way. You can have it. But me first, then the key, all right?”
        </p>
        <Choix
          options={[
            {
              quoi: 'Lift the beam',
              test: 'Athletics DC 12',
              prix: '1 segment',
              suite: 'Quintus is free, and he keeps his word about the key. He is limping and needs a shoulder to lean on. Some of the people fleeing the fort saw it happen, and their story will reach the village before the party does. In scenario 3, doors will open for them.',
              rate: 'Quintus gets loose all the same, but the beam falls back and injures the character, who takes 1d6 damage. The party loses 1 more segment.'
            },
            {
              quoi: 'Take the key and go',
              suite: 'People fleeing the fort saw that too. In the village, the story will be that the escapees left a kid to burn.'
            }
          ]}
        />

        <BookHeading>The captain burns his papers</BookHeading>
        <p>
          At the end of the corridor is the south tower. The fort’s commander, <Pnj slug="captain-rorik-varo">Captain Rorik Varo</Pnj>, has buckled his breastplate on over his nightshirt. He is on his knees in front of his stove, throwing in papers by the handful so the High Elves won’t find them. The walls are already cracking, and the tower will fall at the fourth segment.
        </p>
        <p>
          “If you’re the ones who let those elves in, I’ll hang you with my own hands,” he says without turning around. Then he sees their prison rags, and the anger goes out of his voice. “No. Of course you’re not. But what in the world do they want here?”
        </p>
        <p>
          He has some idea. He has set one letter aside on the table, and he can’t bring himself to burn it. It is the order to hide Ammar and tell no one, signed by Councilor Daro, a powerful man in the capital. This letter proves that the Empire knew everything, and also that Varo was only following orders.
        </p>
        <p>
          If the players mention Ammar to him, he finally puts his papers down. “I don’t even know what he did. I was told to hide him, even from my own guards. I asked for reinforcements four times, and they sent me a prisoner.”
        </p>
        <Choix
          options={[
            {
              quoi: 'Convince him they are innocent',
              test: 'Speech DC 12',
              suite: 'Varo entrusts them with the letter. He orders his soldiers to let them go and posts his last archers on the ramparts to cover their escape. The party has +2 on this roll if they show him the seal on the dossier.',
              rate: 'he calls two guards and orders them to arrest these liars. In scenario 2, his soldiers will be after them.'
            },
            {
              quoi: 'Rob him',
              suite: 'He has his back to the table. While one character keeps him busy, another picks up the letter and a map of the hills, which will give +2 on the first roll of scenario 2. Varo notices a few minutes later. He concludes that they are working for the elves and sends his soldiers to arrest them.'
            }
          ]}
        />
        <Autrement titre="If the party never goes to see Varo">
          <p>
            He gets out of the tower just before it falls. All he knows about the escapees is that their cells are empty, and he sends soldiers to catch them in scenario 2.
          </p>
        </Autrement>
      </BookSection>

      <BookSection title="A man on his knees in the courtyard">
        <p>
          Every way out is on the other side of the courtyard. This is the big scene of the chapter, so take your time. If the clock has already reached 5 segments, the elves are gone: go straight to “Too late,” a little further down.
        </p>
        <ALire>
          <p>
            The wind turns, and all at once the smoke lifts. The stables are on fire, it is as bright as day, and the horses are kicking at their door. In the middle of the courtyard, an elven mage stands with both arms raised. Above him, the rain has stopped. Thousands of drops hang in the air, red with firelight.
          </p>
          <p>
            Beneath them, four soldiers in golden armor stand guard over a man on his knees, his hands tied and his shirt in shreds. Next to them, a very tall woman is straightening her gloves. She has walked through all this mud, and there isn’t a spot on her pale robe. She turns her head and looks at you.
          </p>
        </ALire>
        <Plan id="act-i/prison-escape" cle="cour" />
        <p>
          The woman is Larethil, and the man on his knees is Ammar. The players are seeing both of them for the first time.
        </p>
        <p>
          “Prisoners,” Larethil says to her soldiers. “I was told the basement had been dealt with.” Then she speaks to the party, very politely. “I have the man I came for. Go back down, please. My soldiers will do you no harm. You have my word.”
        </p>
        <p>
          She always keeps her word, and never gives an inch more than what she said. She wants to be gone before the Empire’s reinforcements arrive, and she is counting on the fort to collapse and kill the witnesses for her. If a player points out that the ceiling isn’t going to hold, she answers, “I gave my word for my soldiers.” If Elyndor hasn’t brought her the dossier yet, she is waiting for it, and she doesn’t know that the party may have taken it.
        </p>
        <p>
          Ammar has understood as well, and he starts to shout.
        </p>
        <p>
          “My name is Ammar! I stole their accounts, and they’re killing everyone to get them back! They’re building something, something enormous, in Alinor! Don’t let them take me!”
        </p>
        <p>
          A soldier hits him and he falls silent. Tell the players frankly that these soldiers are too strong for them, and that saving this man will take speed or cunning. Then ask them what they do. If they debate for too long, Larethil has Ammar pulled to his feet and leaves: use “Leave Ammar.”
        </p>
        <Choix
          options={[
            {
              quoi: 'Snatch Ammar from the soldiers and run',
              test: 'Athletics, Speech, or Illusion DC 15',
              suite: 'Ammar runs with them in spite of two broken ribs. The DC drops to 13 if the courtyard is in chaos, for example because they let the horses out of the stables or because Varo’s archers are shooting.',
              rate: 'the soldiers catch him and take him away. Continue with “Leave Ammar.”'
            },
            {
              quoi: 'Trade the dossier for him',
              suite: 'Larethil agrees at once. The characters gain Ammar and lose their proof. She promises to let them leave the courtyard. As soon as they have left it, she sends her soldiers after them.'
            },
            {
              quoi: 'Leave Ammar',
              suite: 'Larethil watches them back away. When the soldiers haul Ammar to his feet, he drops half of a small bone stick and pushes it toward the characters with his foot. It is a token of recognition. A friend of his in the city keeps the other half, and if the two pieces fit together, he will know that Ammar sent the party to him. The players will learn this in scenario 3.'
            },
            {
              quoi: 'Obey and go back down',
              suite: 'Larethil leaves with Ammar. The characters have barely reached the bottom when the dungeon ceiling cracks open. They run back up, and you go to “Too late.”'
            }
          ]}
        />
        <Autrement titre="Too late">
          <p>
            At 5 segments, there is nothing left in the courtyard but the rain and the burning stables. The last of the elves are pushing Ammar toward the main gate. He looks back, spots the party under the archway, and drops half of a small bone stick, split lengthwise, in the mud. What it is for is explained above, under “Leave Ammar.”
          </p>
        </Autrement>
        <Autrement titre="If the spy Elyndor got away with the dossier">
          <p>
            He crosses the courtyard to hand it to Larethil. The party can still take it from him on the way, with a DC 13 Pickpocket or Stealth roll. After that, it will be too late.
          </p>
        </Autrement>
        <Autrement titre="If the players fight and lose">
          <p>
            Larethil leaves them for dead under a collapsing fort and takes Ammar with her. They come to in the rain, with 1 point of Health and a Wound, and find half of a small bone stick in the mud. An elven sentry will see them leave and raise the alarm.
          </p>
        </Autrement>
        <Autrement titre="If the party frees Ammar, then abandons him">
          <p>
            Warn the players: with his broken ribs, Ammar will die here without their help. If they leave anyway, he throws them half of a small bone stick, and he dies when the fort collapses.
          </p>
        </Autrement>
      </BookSection>

      <BookSection title="Three ways out of the fort">
        <p>
          The main gate is out of the question. Even once she has left, Larethil keeps soldiers outside to catch the survivors. Describe the ramparts and the sewer to the players, and the north door if Elyndor told them about it.
        </p>
        <p>
          The quieter their exit, the bigger the party’s lead over its pursuers. That lead is counted in points and is called Distance. Write the number down, because you will need it at the very start of scenario 2.
        </p>
        <Choix
          titre="Which way out"
          options={[
            {
              quoi: 'Go over the ramparts',
              test: 'Athletics DC 11',
              prix: 'Distance 2',
              suite: 'They run up the stairs and climb down the other side of the wall, in full view of the elven archers. Each character makes their own roll, at DC 9 if Varo’s archers are covering them.',
              rate: 'an arrow hits the character on the way over. They take 1d8 damage.'
            },
            {
              quoi: 'Go through the sewer',
              test: 'Lockpicking DC 12 without a key',
              prix: '1 segment, Distance 3',
              suite: 'They crawl through filthy water to the postern without being seen. Its grate opens with no roll if they have Quintus’s key or Brolin’s. If the clock reaches 6 segments while the party is crawling, they get through just in time: the sewer caves in behind them, and everyone faces the falling stones.',
              rate: 'the grate gives way in the end, but the party loses 1 more segment.'
            },
            {
              quoi: 'Take the north door',
              prix: 'Distance 3',
              suite: 'Only those who took Elyndor’s deal know about it. He spotted it on Brolin’s floor plan. It is hidden behind a pile of old barrels, and even the guards have forgotten it. They get through with no roll and without being seen.'
            }
          ]}
        />
        <Autrement titre="If the players want to leave by the secret passage">
          <p>
            It doesn’t lead outside. S’rifa came in through the sewer, then carried her goods from the courtyard to the upper floor inside the walls. All it can do for them is get them from the property room down to the courtyard without meeting anyone.
          </p>
        </Autrement>
      </BookSection>

      <Adversaires
        liste={[
          { nom: 'Fort guard', nombre: '1 or 2', sante: 8, garde: 11, attaque: 11, degats: '1d6', note: 'Flees at half Health. Brolin has the same stats.' },
          { nom: 'Thalmor veteran', nombre: '4 in the courtyard', sante: 12, garde: 12, attaque: 13, degats: '1d8', note: 'Goes for whoever is carrying the dossier. Same numbers for Elyndor, who flees at half Health.' },
          { nom: 'Battlemage', nombre: '1 in the courtyard', sante: 12, garde: 13, attaque: 14, degats: '1d10', note: 'Keeps away from the fighting and blocks the exits with smoke.' },
          { nom: 'Justiciar Larethil', sante: 22, garde: 14, attaque: 14, degats: '1d8', note: 'Two attacks per round. If the party retreats, she leaves.' }
        ]}
      />

      <BookSection title="Out at last">
        <p>
          Set aside fifteen minutes for this ending. Your players have been running all evening, and they will want to talk about what they did.
        </p>
        <ALire>
          <p>
            You run as far as the first rocks and throw yourselves behind them. Above you, an entire wall of the fort leans out, then crashes down into the courtyard you have just crossed. The slope shakes under you, and a great spray of sparks goes up into the night.
          </p>
          <p>
            Rain runs down your faces. It smells of smoke and wet grass. Below you there are no walls and no bars, only the mountainside going down into the dark. Then, higher up, torches come around the ramparts, and soldiers bend down to look for tracks in the mud.
          </p>
        </ALire>
        <p>
          S’rifa is already there, soaked through, crouching behind the same rock. She has been waiting for someone she can walk behind.
        </p>
        <p>
          “You took your time. Up, up. Down there, to the west, that is Hammerfell, and over there, when a High Elf shows his face in daylight, people throw stones at him. There is a village, Leanwell, with an inn. If we leave now, we eat there tomorrow morning. Come. You walk in front.”
        </p>
        <p>
          If they ask why the elves would come after them, she jerks her thumb at the fort. “They are supposed to be at peace with the Empire. That, up there, does that look like peace? It only takes one of you to tell the story, and it is war.”
        </p>
        <p>
          Between sentences, she searches for the moons behind the clouds. They can’t be seen tonight, and S’rifa doesn’t like it.
        </p>
        <p>
          The soldiers find the tracks and start down the slope. End the session here. Scenario 2 picks up at this very moment.
        </p>
        <Autrement titre="If S’rifa isn’t with them">
          <p>
            Ammar, Brolin, or Quintus can tell them where the border is and why they are being hunted. If they are alone, tell the players yourself: after so long listening to the guards chatter, their characters know the area.
          </p>
        </Autrement>
        <RuleBox title="The fort never burned" label="Something is off">
          <p>
            Once they are behind the rocks, choose one character. Looking back at the fort, they see it whole, without a single flame, with laundry drying in the windows. They blink, and the fort is burning.
          </p>
          <p>
            Don’t explain anything to the players. The vision comes from the Numidium, the giant the Thalmor are rebuilding. Each time it is tested, people glimpse for a moment the world as it might have been, and in that one, nobody attacked the fort. More visions await them in the scenarios to come, and they will understand in scenario 10.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="What to write down for later">
        <p>
          Each character gains +1 in a skill they used tonight. Let each player choose which one and tell the table when it came in handy.
        </p>
        <p>
          Then check off what happened at your table. You will need it as early as the next session.
        </p>
        <Bilan
          lignes={[
            { fait: 'The party has the dossier.', change: 'They hold proof that the Thalmor are building something in secret. Larethil wants it back.', quand: 'Scenarios 2 to 4' },
            { fait: 'The Thalmor recovered the dossier.', change: 'There is still the copy of the map, sewn into S’rifa’s jacket. The party will be able to get hold of it.', quand: 'Scenario 2 or 3' },
            { fait: 'Ammar is free.', change: 'He escapes with the party, and in the village he will tell them the whole story.', quand: 'Scenarios 2 and 3' },
            { fait: 'Ammar is a prisoner or dead.', change: 'The party keeps half of his small bone stick. In the city, a friend of Ammar’s will recognize it.', quand: 'Scenarios 3 and 4' },
            { fait: 'Dalia put them on the list of the dead.', change: 'The wanted posters won’t give their names.', quand: 'Scenario 3' },
            { fait: 'Quintus was saved.', change: 'The village will welcome them with open arms.', quand: 'Scenario 3' },
            { fait: 'Quintus was abandoned under the beam.', change: 'The village will give them a cold welcome.', quand: 'Scenario 3' },
            { fait: 'The party has Captain Varo’s letter.', change: 'It will give +2 to convince Councilor Daro, who wrote it, or Legate Serena, whom he kept in the dark.', quand: 'Scenario 8' },
            { fait: 'Varo is on their side.', change: 'He sends his soldiers off on a false trail. Distance +1.', quand: 'Scenario 2' },
            { fait: 'Varo isn’t on their side, or they never met him.', change: 'Imperial soldiers are after them too.', quand: 'Scenario 2' },
            { fait: 'Brolin was robbed and abandoned, or Elyndor saw their faces.', change: 'The portraits on the wanted posters will be good likenesses.', quand: 'Scenario 3' },
            { fait: 'S’rifa is their friend.', change: 'She guides them through the hills. +2 on one roll.', quand: 'Scenario 2' },
            { fait: 'The party left without S’rifa.', change: 'She reaches the village first and sells her copy of the map to a forger.', quand: 'Scenario 3' }
          ]}
        />
      </BookSection>
    </ScenarioPage>
  )
}
