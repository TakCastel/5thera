import type { Metadata } from 'next'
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

export const metadata: Metadata = { title: 'Hunted Through the Hills' }

export default function Page() {
  return (
    <ScenarioPage id="act-i/the-pursuit">
      <BookSection title="In short">
        <p>
          Hammerfell, the land of the Redguards, begins at the foot of the mountain. Some sixty years ago, when the Empire signed its peace with the High Elves, the Redguards refused it. They kept fighting on their own for five years, and they drove the High Elves off their land. Ever since, an elven soldier caught there in broad daylight is unlikely to make it home.
        </p>
        <p>
          Tonight your players are running for that country. They have just escaped from Fort Breakstone, an Imperial prison attacked by High Elf soldiers under orders to kill every witness. Their pursuers will dare to cross the border in the dark, but they will have to turn back before sunrise. So the party has four hours to hold out, then a short walk to Leanwell, the first village on the other side. Tell your players this early on, and they will look for tricks instead of looking for a fight.
        </p>
        <p>
          On the way they will come across Fenn, a wounded seventeen-year-old soldier, and they will have to decide whether to take him along. If they get caught, the campaign goes on: they lose their papers, and you play out their escape at dawn.
        </p>

        <BookHeading>Tonight’s route</BookHeading>
        <p>
          The party is heading downhill to the west. It takes them two hours to reach the border, a row of red stones, and another to cross a field of tall grass. After that, a long cliff blocks the horizon. The only way through on foot is a tight passage called the narrows, and on the far side they can wait for daylight in a hollow sheltered from the wind.
        </p>
        <Plan id="act-i/the-pursuit" cle="collines" />
      </BookSection>

      <BookSection title="Larethil wants them alive">
        <p>
          The hunt is led by <Pnj slug="justiciar-larethil">Larethil</Pnj>, the calm, polite High Elf who commanded the attack. She is a Justiciar of the Thalmor, the faction that rules the High Elves. She came to recover “the dossier,” three sheets of paper in a leather case, which prove that the Thalmor are secretly buying very old machines. <Pnj slug="ammar-al-rihad">Ammar</Pnj>, a bookkeeper, had stolen them to warn the Empire, and the Empire had put him in prison to hush the matter up.
        </p>
        <p>
          Check your notes from scenario 1: either the characters have the dossier, or she does. Either way, she has changed her mind about the witnesses. Before she kills them, she wants to know what they read and who they told, and her soldiers have orders to capture them.
        </p>

        <BookHeading>The party’s companions</BookHeading>
        <p>
          <Pnj slug="srifa">S’rifa</Pnj> is here if the characters took her along. This Khajiit smuggler, one of the cat-folk, was in the cell across from theirs. She says “S’rifa” instead of “I,” and she knows these hills from crossing them a hundred times at night with her goods on her back.
        </p>
        <p>
          Ammar is here if they saved him in the courtyard. He has two broken ribs and has to lean on someone to walk. He doesn’t want to be carried, and he apologizes every time he stumbles.
        </p>
        <Autrement titre="If Brolin the jailer or Quintus the soldier left with the party">
        <p>
          They go their own way right at the start. Quintus, the young soldier who was stuck under the beam, is limping and wants to go home to his parents, down in the valley, on the Empire’s side. Brolin, the jailer, volunteers at once to go with him, only too happy to get away from S’rifa, whom he turned in. If he is alone, he goes the same way. The elves don’t search the valley, and both of them make it out.
        </p>
        </Autrement>
      </BookSection>

      <BookSection title="Three ways to the border">
        <p>
          You pick up at the exact moment scenario 1 stopped, behind the rocks. All through the session, the elves call and answer each other with whistles. Bring those whistles closer when the party loses ground, move them away when it gains some, and your players will end up going quiet to listen for them.
        </p>
        <ALire>
        <p>
          The torches are coming down the slope in single file. Behind them the fort is still burning, and the glow of the fire spreads under the clouds until it is right over your heads. The rain has stopped. A whistle cracks in the dark, another one answers, closer, and the line of torches splits into three.
        </p>
        <p>
          From your rock, you can see three ways down. On the left, a ridge of bare stone stands out against the orange sky. In the middle, a gully full of brambles drops between two banks. On the right, a dry riverbed runs off into the night, a strip of pale sand. Above you, pebbles are already rolling.
        </p>
        </ALire>
        <Plan id="act-i/the-pursuit" cle="chemins" />
        <p>
          If S’rifa is here, she crouches down and points to each of the three ways. She wishes she were already gone.
        </p>
        <p>
          “By the ridge, we go fast, and everyone sees us. By the gully, nobody sees us, but there are thorns up to here.” She puts a hand on her stomach. “By the river, it is flat, and it goes the long way around. Well? Quickly, please.”
        </p>
        <p>
          If they ask what she would do, she looks at the characters’ shoulders, one pair after another. “The gully. But S’rifa fits between the brambles. You, she is not so sure.”
        </p>
        <p>
          Without her, tell the players the advantages and dangers of each way yourself.
        </p>
        <RuleBox title="Distance" label="Rule">
        <p>
          Distance measures the party’s lead, from 0 to 5. Write it in large figures on a sheet of paper in the middle of the table, and change it where everyone can see.
        </p>
        <p>
          <strong>Starting value.</strong> 2 if they left over the ramparts, 3 if they took the sewer or the north door. Add 1 if Captain Varo, the commander of the fort, is an ally: he has sent his men off on a false trail.
        </p>
        <p>
          <strong>Rolls.</strong> One player rolls for the whole party. If they fall short by 5 points or more, read “On a failure.” If they fall short by less, the party gets through anyway, but Distance doesn’t change and you add a minor complication, such as a boot lost in the mud.
        </p>
        <p>
          <strong>Limits.</strong> Until the narrows, Distance can’t go above 4, and each extra point restores 1d6 Health to everyone. If it drops to 0, play “The soldiers catch up” right away. Read that scene before the session.
        </p>
        </RuleBox>
        <p>
          Three things matter for this first roll and the ones that follow. S’rifa can give +2 on one roll, only once in the night, if the players ask her to. The map of the hills, stolen from Varo, gives +2 here, but doesn’t stack with S’rifa. Finally, the party has -2 on Athletics as long as any of them is still wearing shackles or supporting Ammar, and never more than -2 in total. S’rifa can open the shackles with her pin, but it would take her ten minutes per person.
        </p>
        <Choix
          titre="Choose one way down"
          options={[
            {
              quoi: 'Run along the ridge',
              test: 'Athletics DC 12',
              suite: 'The stone is dry and the party flies along it: Distance +2. But the soldiers saw figures pass in front of the orange sky. They will know where to search, and hiding in the tall grass will be harder (DC 13 instead of 12).',
              rate: 'an arrow hits the last in line, who loses 1d8 Health. Distance -1, and the tall grass goes up to DC 13 here too.'
            },
            {
              quoi: 'Slip into the gully',
              test: 'Stealth DC 12',
              suite: 'The soldiers pass overhead without seeing a thing: Distance +1. Halfway along, the party hears voices. Larethil is talking to her spy on the rock overlooking the gully. Play “Larethil and her spy” right away, a little further down the page.',
              rate: 'the bank crumbles under someone’s foot, and a pack gets caught in the brambles, where the soldiers pick it up. Distance -1.'
            },
            {
              quoi: 'Follow the dry river',
              test: 'Survival DC 10',
              prix: 'No more rest tonight',
              suite: 'The sand muffles their steps: Distance +1. In exchange for this long detour, the party can no longer take ten minutes to catch its breath after a fight between now and dawn.',
              rate: 'the river forks, and the party takes the wrong branch and ends up facing a wall of rock. By the time they get back, Distance -1.'
            }
          ]}
        />
      </BookSection>

      <BookSection title="The red stones">
        <p>
          The three ways meet at the bottom of the slope. A hundred paces ahead, a row of red stones stands up out of the grass and runs off into the night on either side. This is the border. Each stone bears the name of a Redguard killed by the High Elves, and in spring the families from the villages come up to repaint them. They say their dead keep watch on the mountain.
        </p>
        <p>
          Just before they get there, someone catches up with the party. If <Pnj slug="captain-rorik-varo">Captain Varo</Pnj> isn’t an ally, it’s his soldiers, and you play “A corporal wants to avenge his friend.” If he is, play “Two scouts among the rocks” instead.
        </p>

        <BookHeading>A corporal wants to avenge his friend</BookHeading>
        <p>
          Four soldiers from the prison come slithering down the slope through the mud, led by Corporal Decius. He found his friend Marcus dead at the top of the dungeon stairs, next to the open door. The elves killed him with a bolt of lightning, and your players saw his body on their way out. Decius blames the escapees, and he means to take them back to the fort.
        </p>
        <p>
          “Stop right there! Come back and nothing’ll happen to you!”
        </p>
        <p>
          “Really?” asks the youngest of his soldiers.
        </p>
        <p>
          “Shut up.” Decius is out of breath, bent over with his hands on his knees. “Marcus used to bring you your soup! He owed everybody three septims, he never hurt a soul! And I find him with a blue burn right across his chest! What did you do to him?”
        </p>
        <p>
          Let your players answer. The burn is their best argument, because an elven mage was throwing blue lightning all over the fort. Don’t be too quick to point it out to them.
        </p>
        <Choix
          options={[
            {
              quoi: 'Run for the red stones',
              suite: 'There is no risk, and Distance stays the same. An Imperial soldier isn’t allowed into Hammerfell. Decius stops at the first stone and swears he will find them again.'
            },
            {
              quoi: 'Convince him that the elves killed Marcus',
              test: 'Speech DC 12, no roll if a player mentions the burn',
              suite: 'Decius turns to look at the torches. “The mage.” He goes back up the slope with his men, and before long there is the sound of swords. Their fight slows the elves down: Distance +1.',
              rate: 'he shouts so loudly that the whistles come closer. Distance -1, and the party has to make a run for Hammerfell, where Decius won’t follow.'
            },
            {
              quoi: 'Fight',
              prix: 'Distance -1',
              suite: 'The four men are worn out, and they surrender as soon as one of them goes down. But the elves heard the blows.'
            }
          ]}
        />

        <BookHeading>Two scouts among the rocks</BookHeading>
        <p>
          Varo has kept his word, and no Imperial soldiers are following the party. But two elven scouts have gone ahead of their troop to look for tracks. They move forward, stop, and listen. They are coming straight toward the characters and haven’t seen them yet.
        </p>
        <p>
          The border won’t stop them. Warn your players that if they run, the scouts will whistle the alarm, and it will be Distance -1.
        </p>
        <Choix
          options={[
            {
              quoi: 'Lure them away',
              test: 'Athletics, Stealth, or Illusion DC 10',
              suite: 'A stone thrown into the distance, a false track, or a magical noise, and the two elves move off, signaling to each other. Distance +1.',
              rate: 'one of them smiles, turns back toward the hiding place, and lifts the whistle to his lips. Distance -1.'
            },
            {
              quoi: 'Ambush them',
              prix: 'Distance -1',
              suite: 'The fight takes time, but it earns the party an elven cloak, of wool so fine that it will pay for weapons at the village forge. At Distance 1, warn the players that the main body of the troop will arrive right after.'
            }
          ]}
        />
      </BookSection>

      <BookSection title="Lying low in the tall grass">
        <p>
          The party is in Hammerfell, with two hours of night left. Larethil has followed them there. She has split her soldiers into two lines that are crossing the field toward each other, and the characters are in the middle.
        </p>
        <ALire>
        <p>
          The grass comes up to your waists, still heavy with rain. The crickets had been singing around you ever since the red stones, and they have just gone silent. So have the whistles. To the left, at the edge of the field, a torch is lit, then four more beside it.
        </p>
        <p>
          On the right there are five as well. The two lines are walking toward each other, at a steady pace, and you are between them. Now and then a torch dips, lights up a bush, rises, and moves on. Already you can hear swords pushing the grass aside.
        </p>
        </ALire>
        <Plan id="act-i/the-pursuit" cle="herbes" />
        <p>
          It’s too late to run, and ten soldiers plus Larethil are more than the party can handle: say so. Then ask each player where their character lies down, and who they press up against. A player who distracts the soldiers, with a stone or a spell, gives +2 to a companion of their choice.
        </p>
        <p>
          This is a group roll: every player rolls. If half the table succeeds, they have done it. Otherwise, add the players who fell short by 4 points or less. If that makes half, no one is discovered, but Distance doesn’t change. If it’s still less than half, read “On a failure.”
        </p>
        <Choix
          options={[
            {
              quoi: 'Lie down and keep still',
              test: 'Group roll, Stealth or Survival DC 12 (DC 13 after the ridge)',
              suite: 'A boot comes down next to someone’s head. A drop of pitch falls from the torch and sizzles in the wet grass. The soldier listens, then walks on. Distance +1.',
              rate: 'the soldier steps on someone’s hand. He is a scout, and the party has two rounds to knock him out before he raises the alarm. If he whistles, Distance -1.'
            },
            {
              quoi: 'Crawl behind Larethil and listen',
              prix: 'Distance -1',
              suite: 'She is crossing the field with her spy, in no hurry, and the characters follow her with no roll. Play “Larethil and her spy.” At Distance 1, warn them that the soldiers will catch up with them right after.'
            }
          ]}
        />

        <BookHeading>Larethil and her spy</BookHeading>
        <p>
          The party overhears this conversation in the gully or in the tall grass. It is worth what it costs, because it tells the players who will come looking for them in the village.
        </p>
        <p>
          Larethil is walking with <Pnj slug="operative-elyndor">Elyndor</Pnj>, her spy, a former actor who loves dressing up. She wants the matter settled quietly. What he wants most is a good part.
        </p>
        <p>
          “My rider leaves at once. The notice will be nailed up in the villages before market. Shall I sign it with your name?”
        </p>
        <p>
          “Certainly not. They would tear it down. And if no one turns them in, you will go and fetch them yourself, with two men, dressed as merchants.”
        </p>
        <p>
          “Cloth merchants? I already have the voice.”
        </p>
        <p>
          “Alive, Elyndor. I want to hear them first.”
        </p>
        <p>
          Then add the lines that fit your game.
        </p>
        <p>
          If Larethil has recovered the dossier: “Someone had stuck the seal back on. There is a copy. Find it.” It was S’rifa who copied the map. She has it hidden in her jacket and doesn’t dare admit it. If she is there, she hugs the jacket tight around her.
        </p>
        <p>
          If she is still missing the dossier: “And my three sheets, Elyndor. Unread.”
        </p>
        <p>
          If Elyndor met the characters at the fort, he describes their faces one by one, and Larethil stops walking. “You know them very well, for someone who saw them from a distance.” He stammers something about having good eyes. He is hiding the fact that he bargained with them, and a player may remember it in scenario 3.
        </p>
        <p>
          In the tall grass, Elyndor asks one last question: “And the archmage? Who is going to tell him there are witnesses still on the loose?” Larethil tugs at her gloves, which don’t need it. “I am. Vaelion Sul never shouts. I would rather he did.” This is the first time your players see her afraid, and the man she is talking about is the great enemy of the campaign.
        </p>
        <Autrement titre="If Elyndor is dead, or the party already overheard Larethil in the gully">
        <p>
          If the spy died in scenario 1, an officer takes his place, without the line about cloth.
        </p>
        <p>
          If the conversation took place in the gully, don’t repeat it. The hem of Larethil’s robe simply brushes the grass a meter away from the characters. If they follow her anyway, play the exchange about Vaelion Sul.
        </p>
        </Autrement>
      </BookSection>

      <BookSection title="A boy in the thorns">
        <p>
          The two lines pass through each other and move off toward the edges of the field. Read this text when the party sets off again.
        </p>
        <ALire>
        <p>
          You are crawling on hands and knees between the wet stalks. A big thorn bush blocks your way, and someone is breathing inside it, very fast, through their nose.
        </p>
        <p>
          It is a skinny boy, lost in an Imperial soldier’s tunic that is too big for him. The brambles have scratched his face. His left foot is turned outward, and he is biting his fist to keep from crying out. When he sees you, he shakes his head and backs deeper into the thorns. In his other hand, he is clutching a small key.
        </p>
        </ALire>
        <p>
          Fenn is seventeen, and he was born in Leanwell. In spring he joined the Imperial army for the pay and the pair of boots, and he wound up a guard at Fort Breakstone. There he made friends with one of the prisoners. During the attack he tried to free him, but he grabbed the wrong key and took the spare key to the shackles. At the top of the dungeon stairs, fear stopped him, and he ran away.
        </p>
        <p>
          “Were you down there?” He has seen the marks on their wrists. “There was a big guy, with a messed-up ear. Did he get out?”
        </p>
        <p>
          This was one of the four prisoners calling for help in scenario 1. The characters either freed him or left him down there, and they can lie. If the friend got out, Fenn finally unclenches his teeth. “He’s fast, you know.” If they left him, Fenn looks at his key. “I didn’t go down for him either.”
        </p>
        <p>
          While they are talking, a whistle goes off two hundred paces away, and one of the lines of torches turns back toward the bush. Now announce both prices. Setting this ankle will take several minutes, and Fenn may cry out. Leaving without him, with his key, gives Distance +1 on the spot. Let the players talk it over, and bring the torches closer if they dawdle.
        </p>
        <Choix
          options={[
            {
              quoi: 'Treat Fenn and take him along',
              test: 'Restoration or Survival DC 10',
              suite: 'The ankle slips back into place and he gets to his feet. He unlocks everyone’s shackles, then guides the party to the narrows. In Leanwell, people will remember who brought him home.',
              rate: 'he screams, and the torches break into a run. Distance -1. He can walk in spite of it, and he helps just as much.'
            },
            {
              quoi: 'Take his key and go',
              suite: 'The party gets rid of its shackles on the move. Distance +1. Fenn begs them in a whisper, then goes quiet. The elves find him soon after and, terrified, he describes everyone who was there. The wanted posters will have good likenesses.'
            },
            {
              quoi: 'Leave him and his key',
              suite: 'Distance stays the same. They can hide Fenn better before they go, but the elves are searching bush by bush, and they find him. He talks, with the same result for the portraits.'
            }
          ]}
        />
        <Autrement titre="If a player thinks of using Fenn as bait">
        <p>
          Don’t suggest it yourself. If they make him cry out, all the soldiers rush him and the party gains 2 Distance. The screams go on for a long time. Fenn then describes the characters, and their portraits will be good likenesses. S’rifa, who has been handed over to soldiers before, disappears into the dark without a word. She has fallen out with the party.
        </p>
        </Autrement>
      </BookSection>

      <BookSection title="One last trap at the narrows">
        <p>
          An hour before dawn, the field ends at the foot of the cliff. Two tall rocks leaning toward each other mark the entrance to the narrows, a passage twenty paces long that has to be crossed in single file.
        </p>
        <p>
          The elves have no other way through, because the road that horses can use loops around to the north and takes several hours longer. If the party blocks them here, the sun will be up before they get out.
        </p>
        <p>
          Describe the place carefully, because your players are going to use it. Above the entrance, a boulder the size of a cart is barely balanced. Next to it is a ruined watchtower, and from the top they can see the torches coming up the field.
        </p>
        <Plan id="act-i/the-pursuit" cle="goulet" />
        <p>
          If S’rifa is here, she gazes at the boulder with her head tilted. “Ten years S’rifa has been running under that. It would be nice, for once, if someone else was the one who was scared.”
        </p>
        <p>
          The party chooses a single plan and makes a single roll. Any other good idea is played with the same DC and the same effects. Distance can now go up to 5.
        </p>
        <Choix
          titre="A plan for the narrows"
          options={[
            {
              quoi: 'Bring down the boulder',
              test: 'Athletics DC 12',
              suite: 'The party starts down the passage. The last one climbs up, pushes, and slides down on the right side as the boulder crashes into the entrance. Behind it, someone is swearing in Elvish. Distance +2.',
              rate: 'the boulder tips too early and rolls to the bottom of the slope. It knocks over whoever was pushing it, and they lose 1d6 Health. Distance -1.'
            },
            {
              quoi: 'Lay a false trail',
              test: 'Survival DC 12',
              suite: 'One character leaves footprints in the dirt along the cliff, then comes back over the stones. The elves follow the cliff north. Distance +2.',
              rate: 'the loose stones give way under the character’s feet, and the whole cliff echoes with it. They lose 1d6 Health. Distance -1.'
            },
            {
              quoi: 'Conjure up false fugitives',
              test: 'Illusion DC 12',
              suite: 'Magical figures go running along the next ridge, and every torch sets off after them. Distance +2.',
              rate: 'the illusion goes out in midstride, and an archer takes aim at the caster, who loses 1d6 Health. Distance -1.'
            }
          ]}
        />
        <p>
          First, a volunteer can hold the entrance while the others get their plan ready. A Thalmor veteran has run ahead of his troop, and the volunteer fights him one on one. If they last three rounds, the plan gets +2. If they drop to 0 Health, their companions drag them to safety by the arms, alive, with a Wound.
        </p>
        <p>
          Whether it works or not, the plan gives the party time to get through. At Distance 1 or more, the chase is over and you go to “Daybreak.” At 0, continue with the scene that follows.
        </p>
      </BookSection>

      <BookSection title="The soldiers catch up">
        <p>
          This scene can happen anywhere, as soon as Distance is at 0. A Thalmor veteran comes out of the night with two scouts, or three if you have five players. His whistle calls for reinforcements in the very first round.
        </p>
        <p>
          Describe their ropes. They pin the characters to the ground, twist their arms, and avoid killing, and your players will realize that they are wanted alive.
        </p>
        <Choix
          options={[
            {
              quoi: 'Fight',
              suite: 'They have to win within three rounds, before two more scouts arrive on the fourth. If they win, they can take an elven cloak, which will pay for weapons at the village forge.'
            },
            {
              quoi: 'Get away',
              test: 'Group roll, Athletics or Stealth DC 13',
              suite: 'The characters break free and disappear into the night.',
              rate: 'the ropes hold and the fight resumes. The party can try again next round.'
            },
            {
              quoi: 'Surrender',
              suite: 'Play “The party is captured,” just as you would after a defeat.'
            }
          ]}
        />
        <p>
          If they win or get away, the party sets off again with Distance 2. Return to the scene that was interrupted without making the failed roll again.
        </p>
      </BookSection>

      <Adversaires
        titre="The soldiers"
        liste={[
          { nom: 'Thalmor veteran', nombre: '1', sante: 12, garde: 12, attaque: 13, degats: '1d8', note: 'His whistle brings two scouts on the fourth round.' },
          { nom: 'Scout', nombre: '2, or 3 with five players', sante: 8, garde: 11, attaque: 11, degats: '1d6', note: 'Tries to capture, and flees at half Health.' },
          { nom: 'Imperial soldier', nombre: '4, unless Varo is an ally', sante: 8, garde: 11, attaque: 11, degats: '1d6', note: 'Won’t cross the border, and surrenders quickly. Decius has the same stats.' }
        ]}
      />

      <BookSection title="The party is captured">
        <p>
          Play this scene only after a defeat or a surrender. It replaces the rest of the night, and all the characters will come out of it alive.
        </p>
        <p>
          The elves take them back behind the red stones, on the Empire’s side, and put them in shackles again. Larethil empties their packs herself. She keeps the dossier if it was there, along with Varo’s letter, in which Councilor Daro ordered him to hide Ammar. Those papers are lost. S’rifa and Fenn dove into the grass at the first whistle.
        </p>
        <p>
          If Ammar is caught, two soldiers take him away to a ship on the coast. As he passes the characters, he drops half of a small bone stick and pushes it toward them with his foot. In the city, a friend of his has the other half. If they already had it from the fort, the soldier who searches them lets them keep it, taking it for a chicken bone.
        </p>

        <BookHeading>Larethil wants a name</BookHeading>
        <p>
          Larethil lifts the hem of her robe and crouches down in front of them. She knows there was a leak at the fort, and she is looking for the culprit.
        </p>
        <p>
          “Someone at the fort had those sheets in their hands. You shared the dungeon. You know who was wandering the corridors at night. Give me a name, and no one will touch you before dawn. You have my word.”
        </p>
        <p>
          She always keeps her word, to the letter. If a player asks her what will happen after dawn, she straightens her gloves. “You listen well. That is rare.”
        </p>
        <p>
          The name is S’rifa. If she was traveling with them, she is lying in the grass ten paces away. Let the players see a gray ear sticking up, then watch them answer. If they give her up, the ear disappears, and S’rifa won’t come to help them. If they say nothing, or if they lie, she will have heard that too.
        </p>
        <p>
          Larethil then gives her orders in front of them, because as far as she is concerned they are already dead. A rider will go and nail up their portraits in the villages, with a reward. The people who come to collect it may be their accomplices, and soldiers disguised as merchants will go and arrest them.
        </p>

        <BookHeading>Someone crawls up to the prisoners</BookHeading>
        <p>
          The sky is growing pale and the elves are breaking camp. One guard has stayed near the prisoners, wide awake, waiting for the signal to take them away. Behind them, the grass moves.
        </p>
        <p>
          It’s Fenn, if they helped him. He has come back with his key, and he is shaking so hard that it knocks against the shackles. If not, it’s S’rifa and her pin, provided she was with them and nobody gave her up. A character who is still free can do it too.
        </p>
        <p>
          The lock squeaks. Ask each player how their character covers the noise or holds the guard’s attention: a coughing fit, an argument, a prayer sung badly out of tune. There is no roll, and any sincere idea works. When the last shackle falls, they can knock out the guard, grab their packs, and run. The dossier and the letter stay with Larethil, in the midst of her soldiers, and you can say so frankly.
        </p>
        <Autrement titre="If no one comes to help them">
        <p>
          A long thorn can serve as a lockpick: Lockpicking DC 12, while the others keep the guard busy in the same way. If they fall short by 5 points or more, the lock opens anyway, but the guard turns around, and they have to knock him out before he whistles.
        </p>
        <p>
          If he whistles, everyone loses 1d6 Health to arrows, and the packs and weapons are left behind.
        </p>
        </Autrement>
        <p>
          The elves chase them as far as the red stones. There, Larethil raises her hand and everyone stops. Sunlight is already touching the field, and on the other side a shepherd is looking at her. Larethil has had the rest of the night to memorize their faces, and their portraits will be good likenesses. She turns back.
        </p>
        <p>
          The party crosses the field and the narrows at its own pace. It is broad daylight by the time they reach the sheltered hollow: go to “Daybreak” and skip the read-aloud text.
        </p>
        <Autrement titre="If the party was captured before meeting Fenn">
        <p>
          They come across him now, in the middle of the field. Play “A boy in the thorns” with no whistles and no torches, and leave Distance alone. Treating him no longer costs anything.
        </p>
        </Autrement>
      </BookSection>

      <BookSection title="Daybreak">
        <p>
          The cliff is behind them, and the party sits down in the sheltered hollow. Read slowly, then leave a silence.
        </p>
        <ALire>
        <p>
          A whistle rises from the other side of the cliff. Another one answers, much farther off. You wait for the next one, and it doesn’t come. Instead, a bird starts to sing among the rocks.
        </p>
        <p>
          The sky turns gray, then pink. The clouds have opened, and the two moons appear, the big red one and the small white one, both pale as chalk. The wind passes over the hollow without coming down into it. At last there is enough light to see the faces around you, with the mud, the scratches, and the blades of grass in their hair.
        </p>
        </ALire>
        <p>
          The characters can finally talk without running, so take your time. Each player asks a question of the character next to theirs. Who is keeping watch? Who falls asleep sitting up?
        </p>
        <p>
          If anyone is still in shackles, this is when S’rifa takes out her pin. Without her, they will have to hide them up their sleeves until they get to the village forge.
        </p>

        <BookHeading>Opening the dossier at last</BookHeading>
        <p>
          If the party has kept the case, they can study it in peace. It contains an endless list of machine parts, bought for a fortune and delivered near Alinor, the capital of the High Elves. It also contains the map of a ruin, the Hollow Brass, covered in symbols they can’t read. The last paper is an order from Vaelion Sul: anyone who has read the other two must disappear.
        </p>
        <p>
          So the players know why they are being hunted. You know what these machines are for: the Thalmor are rebuilding the Numidium, a metal giant that can crush a city by walking over it. Keep that to yourself. They will see it in scenario 10.
        </p>
        <p>
          Ammar knows more, but breathing hurts him too much to talk for long. He will tell them everything in the village, once his ribs are bandaged.
        </p>

        <BookHeading>S’rifa is hiding something in her jacket</BookHeading>
        <p>
          Play this scene if the party doesn’t have the dossier and S’rifa is still their friend. She has her copy of the map on her and would like to show it to them, but she has been betrayed so often that she hesitates. With a DC 12 Perception roll, a character sees her hand going back again and again to the same seam.
        </p>
        <p>
          “What? S’rifa is cold, that is all.”
        </p>
        <p>
          As soon as anyone presses her, she sighs, cuts the thread with a flick of her claw, and pulls out a folded paper, without letting go of it.
        </p>
        <p>
          “Fine. The elves’ case, S’rifa had her paws on it before they did. It was three weeks ago, they hadn’t locked her up yet. She was passing by. There was a map, and a map leads to treasure, so she made one for herself, and she stuck the wax back on, very neat. She was going to tell you. She wanted to see first if you were the kind who sell other people.”
        </p>
        <p>
          She also sums up the other two sheets for them, a list of machines and an order to kill signed Vaelion Sul. For the map, she asks for a favor in return, later, promised out loud. If they want to know what it is, she closes her hand over the paper. “S’rifa doesn’t know yet. That is why she says later.”
        </p>
        <p>
          Write this promise down, because S’rifa will remind them of it in scenario 8. If the players refuse or don’t notice anything, that’s fine: the copy will be waiting for them at the inn, in scenario 3.
        </p>
        <RuleBox title="S’rifa talks about the moons" label="A legend to tell">
        <p>
          If S’rifa is here, she follows the two fading moons with her eyes, and she lowers her voice. If not, save this story for another evening.
        </p>
        <p>
          “The big one is Jode. The small one is Jone. When they are born, little Khajiit all look the same, they fit in two hands. But the moons saw them being born, and they have already chosen. Some of them grow bigger than a horse. S’rifa’s sister, she wasn’t born on the right night. She stayed a cat. She slept in Papa’s boot, and nobody dared tell her to get out.”
        </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Smoke behind the hill">
        <p>
          Keep ten minutes for the ending. Thirst and hunger get everyone back on their feet.
        </p>
        <ALire>
        <p>
          The sun comes over the cliff and warms your backs. The mud has dried, and it cracks at your knees when you stand up. In front of you, a trail runs down between yellow hills. Beyond them are more hills, paler and paler, all the way to a bright line that must be the desert.
        </p>
        <p>
          A goat watches you go by from the top of a rock. The trail bends around a rise, and from the other side a thin column of smoke is going straight up. Someone has just lit their fire.
        </p>
        </ALire>
        <p>
          S’rifa has already retied her belt. She wants to be the first to reach the village, to make sure nobody is waiting for her there.
        </p>
        <p>
          “That is Leanwell. S’rifa goes ahead, she hates surprises. Give her a little head start, then ask for the inn, the Leaky Bucket. And make up some names, boring names. The first person you meet over there always asks what you are called.”
        </p>
        <p>
          If they ask her whether the elves have given up, she shrugs. “No. In their place, S’rifa would send someone without armor.” That is all she knows. If the party overheard Larethil during the night, it’s up to them to bring up the false merchants, and they are the only ones who can prepare for them. If they didn’t, leave them in the dark.
        </p>
        <p>
          Each player chooses a false name, and you end the session there. Scenario 3 opens a little under an hour later, at the edge of the village, where a man with a spear is watching them come.
        </p>
        <Autrement titre="If S’rifa is no longer with them">
        <p>
          Fenn knows the village and the inn, and Ammar can advise them to hide their names. If they are alone, show them the smoke, then ask your players what name they will give to the first villager they meet.
        </p>
        </Autrement>
        <RuleBox title="A boot print" label="Something is off">
        <p>
          One character notices an old footprint in the dirt of the trail, baked as hard as a brick. They put their foot down next to it: it’s the same sole, with the same nail missing from the heel. Yet they have never been here before.
        </p>
        <p>
          Let them compare, and don’t explain anything. Each time the Thalmor test their metal giant, people glimpse for a moment the world as it might have been. In that one, the character has already walked this trail. The players will understand in scenario 10.
        </p>
        </RuleBox>
      </BookSection>

      <BookSection title="What to write down for later">
        <p>
          Each player adds +1 to a skill they used during the night.
        </p>
        <p>
          Be sure to keep the final Distance. In the village it turns into time, counted in half-hour segments, before the false merchants arrive. Then check off the lines that fit your game.
        </p>
        <Bilan
          lignes={[
            { fait: 'Final Distance: 5.', change: 'The soldiers have lost their trail. Six segments in the village.', quand: 'Scenario 3' },
            { fait: 'Final Distance: 3 or 4.', change: 'The scouts saw which way they went. Five segments in the village.', quand: 'Scenario 3' },
            { fait: 'Final Distance: 1 or 2, or captured.', change: 'The elves know where they are going. Four segments in the village.', quand: 'Scenario 3' },
            { fait: 'Fenn comes home with the party.', change: 'Keld, the village lookout, watched him grow up. He lets them in, and their first Speech roll in Leanwell has +2.', quand: 'Scenario 3' },
            { fait: 'Fenn was left in the hands of the elves, or the party was captured.', change: 'The portraits on the wanted posters are good likenesses. The Thalmor will also recognize the characters more easily in the city.', quand: 'Scenarios 3 and 4' },
            { fait: 'The party has an elven cloak.', change: 'Hadring the blacksmith will trade it for one weapon and one suit of light armor per character.', quand: 'Scenario 3' },
            { fait: 'The party still has the dossier.', change: 'They have the map of the ruin and proof of the Thalmor’s secret purchases.', quand: 'Scenarios 3 and 4' },
            { fait: 'S’rifa gave them her copy.', change: 'They have the map, without any proof, and they owe S’rifa a favor.', quand: 'Act II and scenario 8' },
            { fait: 'The party used Fenn as bait, or gave S’rifa up to Larethil.', change: 'S’rifa has fallen out with them. She goes down to the village alone and sells her copy of the map to Riven Sloane, a forger.', quand: 'Scenario 3' },
            { fait: 'The party has neither the dossier nor the copy.', change: 'The copy of the map is waiting for them at the inn.', quand: 'Scenario 3' },
            { fait: 'Ammar is still with them at dawn.', change: 'Once he has been treated, he tells his story and gives them the names of two people who can read the map.', quand: 'Scenario 3' },
            { fait: 'The elves recaptured Ammar during the night.', change: 'He left them half of a small bone stick. In the city, a friend of his will recognize it.', quand: 'Scenarios 3 and 4' },
            { fait: 'Larethil took Varo’s letter from them.', change: 'They lose the +2 that letter gives with Councilor Daro or Legate Serena.', quand: 'Scenario 8' }
          ]}
        />
      </BookSection>
    </ScenarioPage>
  )
}
