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

export const metadata: Metadata = { title: 'Ambush Below the Cliff' }

export default function Page() {
  return (
    <ScenarioPage id="act-ii/courtesy-of-steel">
      <BookSection title="In short">
        <p>
          The characters are leaving the Hollow Brass, a ruin dug under the mountain by the Dwemer, a people of engineers who vanished thousands of years ago. They are carrying the plans of a flying ship built to reach the moon.
        </p>
        <p>
          Mercenaries are blocking the only trail. The Thalmor, the faction that rules the High Elves, are paying them to deliver those plans before dawn. Their captain, Cassian Vel, is a tired old soldier, and the first thing he’ll ask is whether anyone is hurt. The characters can bargain with him, lie to him, turn his companions against him, or run. He’ll agree to almost anything to avoid a fight, and it will take your players a while to believe it.
        </p>
        <p>
          If he leaves with something, the party has one night to steal it back from a mountain inn. The following evening, their contact from the city is waiting by the roadside with a pot of soup, and Act II ends around that fire.
        </p>
      </BookSection>

      <BookSection title="What the players don’t know">
        <p>
          <Pnj slug="mercenary-captain-cassian-vel">Cassian Vel</Pnj> left the Legion, the Empire’s army, when the pay stopped coming. The party may have seen him in scenario 4, at the Thalmor’s secret meeting, where he was to be given command of a large expedition. But Vaelor, a Thalmor spy, found out that the characters had set off first, and Cassian took to the road that same day with his own small crew.
        </p>
        <p>
          He has been sent to take the tablet, a metal plate engraved with the plans of the ship and the route to Masser, the great red moon. He also needs the shard, a blue crystal the size of a thumb. It is made of aetherium, a stone so rare that Dwemer cities went to war over it, and it is the key to a machine lying dormant on that moon. A Thalmor courier is due to collect everything tonight at the way station at the pass, an inn two hours’ walk away, and pay Cassian.
        </p>
        <p>
          The characters also have a book with metal pages, the engineers’ journal. The Thalmor don’t know it exists, and the party keeps it whatever happens.
        </p>
        <p>
          Cassian has a secret. His written orders tell him to kill the witnesses. He has decided to disobey but hasn’t dared tell his companions, and the letter is in his jacket pocket. He can’t burn it, because the courier will ask for it back. It is signed with the initials of Archmage Vaelion Sul, the great enemy of the campaign, who already has a ship and lacks only the route and the key. Don’t let the players know about that ship.
        </p>
      </BookSection>

      <BookSection title="Leaving the ruin">
        <p>
          Pick up where scenario 6 left off. If the characters are outside, they have left the ruin’s entrance shaft behind them and are crossing a plateau of bare stone at the foot of a cliff, heading for the trail. If they stayed underground, their lamps are out and they are waiting for the mercenaries. Anyone who hasn’t rested since the last fight gets ten minutes in shelter and recovers 1d6 Health and 2 Magicka.
        </p>
        <p>
          The trail leads straight into the narrows, a rock corridor twenty paces long and two wide. Halfway along, the left wall has collapsed into a scree slope that runs all the way down to the valley. Opposite, a ledge overlooks the passage from six meters up. Everywhere else is a sheer drop.
        </p>
        <Plan id="act-ii/courtesy-of-steel" cle="dehors" />
        <p>
          <Pnj slug="mercenary-archer-tomas-rell">Tomas Rell</Pnj>, a Nord hunter with a peeling nose, is lying on the ledge with his bow. He complains about everything, but he has followed Cassian for six years. The captain is waiting at the far end of the narrows, near the mules, with <Pnj slug="mercenary-mage-linneve">Linneve</Pnj>, a young Breton mage too poor to finish her studies. She prefers smoke and illusions to spells that hurt people.
        </p>
        <p>
          Your notes from scenarios 5 and 6 will tell you who else is on the mountain tonight. Head Start counts the days the party has gained on the Thalmor, and Suspicion measures how hard the Thalmor are looking for them.
        </p>
        <RuleBox title="Who is here tonight" label="Check your notes">
          <p>
            <strong>Head Start on leaving the ruin.</strong> At 2 or more, Cassian has only Tomas and Linneve. At 1, add one hired hand. At 0, add two.
          </p>
          <p>
            <strong>Only two or three players.</strong> Remove one hired hand. If there are none, remove Linneve along with her smoke and her gift, and give her lines to Tomas.
          </p>
          <p>
            <strong>Suspicion at 3 or more in the city.</strong> Vaelor has described the characters, and Cassian recognizes them on sight.
          </p>
          <p>
            <strong>Yara was paid to keep watch.</strong> The guide cut her blue rope, and the party found it at the bottom of the shaft. If Head Start was at least 1 on arrival, <Pnj slug="guide-yara-stonepath">Yara</Pnj> is hiding at the top of the scree slope. At 0, she is a prisoner, sitting near the mules under a blanket.
          </p>
          <p>
            <strong>Yara wasn’t paid.</strong> She went home. Her rope is still hanging in the shaft, and you can let the players draw their own conclusions.
          </p>
          <p>
            <strong>The shepherd in the wool cap knows the truth about his brother.</strong> He is following the party along the heights and will help once when they call, or twice if they saved the third shepherd, referred to here as the survivor.
          </p>
          <p>
            <strong>The party lied to him, or a shepherd died at the pass because of them.</strong> He is lying in wait above the scree slope, with rocks.
          </p>
        </RuleBox>

        <BookHeading>Crossing the plateau</BookHeading>
        <p>
          On the Wayrest side, banks of fog keep hiding and uncovering the trail. On the Sentinel side, the setting sun is in everyone’s eyes. Wary players can look the place over, and one character is enough for each roll. If they walk on without taking any precautions, go to “Cassian blocks the way”.
        </p>
        <Choix
          options={[
            {
              quoi: 'Look at the tracks around the shaft',
              test: 'Perception DC 12',
              suite: 'Boots have crushed the lichen, and the prints are fresh. Give the players the exact number of mercenaries.',
              rate: 'the shepherds, the mules and the party have trampled everything, and the prints are unreadable.'
            },
            {
              quoi: 'Study the narrows from a distance',
              test: 'Perception DC 15',
              suite: 'A russet feather is sticking up over the ledge, and behind it lies an archer. If it comes to a fight, the party acts first, no roll needed. The DC drops to 12 if the rope, the shepherd or the tracks have already put them on their guard.',
              rate: 'the narrows look deserted. If it comes to a fight, the mercenaries act first.'
            },
            {
              quoi: 'Check the ground at the mouth of the narrows',
              suite: 'A brass token engraved with three feathers is gleaming under a stone. Tomas is using it as a range marker. If someone moves it, his first arrow will miss.'
            }
          ]}
        />
        <Autrement titre="If the party leaves by the door in the cliff">
          <p>
            A hidden staircase connects the ruin to a large door in the cliff, just above the ledge. The survivor knows about it. Without him, it takes the party an hour to find. Cassian thinks the door is sealed and isn’t watching it. If the shepherd in the wool cap hasn’t spoken to the characters yet, he saw them open it and joins them on the ramp, keeping his voice down.
          </p>
          <p>
            The ramp comes down behind Tomas’s back.
          </p>
          <Choix
            options={[
              {
                quoi: 'Sneak up on Tomas',
                test: 'Stealth DC 12, group roll',
                suite: 'He doesn’t hear a thing. The party can strike by surprise for an extra 1d6 damage, or lay a blade on his shoulder and call down to Cassian. With a hostage, they get +2 on every Speech roll against the captain.',
                rate: 'Tomas turns around and yells. Down below, swords come out, and Cassian has to calm his own people before he can talk.'
              },
              {
                quoi: 'Call out to him calmly',
                suite: 'He swears and puts both hands up. “Nobody move,” Cassian orders from below. There’s no bonus, but no hard feelings either.'
              }
            ]}
          />
          <p>
            Go on to the conversation, with the captain below and the party above.
          </p>
        </Autrement>
        <Autrement titre="If the party waits for the mercenaries underground">
          <p>
            Cassian is afraid of the traps, but his appointment with the courier is getting closer. After an hour he gives in, and the whole crew climbs down the shaft. In these corridors, only one mercenary can attack at a time.
          </p>
          <Choix
            options={[
              {
                quoi: 'Get the ruin’s traps running again',
                suite: 'This only works if the machines weren’t shut down in scenario 6. Each trap takes out one hired hand, or deals 1d8 damage to Cassian, Linneve or Tomas. After the first one, a voice calls out in the dark. “Stop! Let’s talk.” Play the negotiation in the corridors, with everyone groping around blind.'
              },
              {
                quoi: 'Let them go by and slip out behind them',
                test: 'Stealth DC 12',
                suite: 'The narrows are empty. The party frees Yara if she’s a prisoner, keeps everything they found and heads for the valley without ever seeing the captain or his letter. Go to “An evening by the fire”.',
                rate: 'someone walks straight into Cassian at a bend. He apologizes out of habit, then realizes who he’s talking to.'
              }
            ]}
          />
        </Autrement>
        <Autrement titre="If the party slept in the ruin">
          <p>
            The mercenaries arrived after dark. Their appointment is for the following night, so they had no reason to climb down among the traps, and they camped on the trail. The meeting takes place in the morning, without the setting sun, and plays out the same way.
          </p>
        </Autrement>
        <RuleBox title="When a roll just misses" label="Reminder">
          <p>
            Here, “On a failure” means missing by 5 or more. If they miss by 1 to 4, the action succeeds with a minor complication. Make one up if the option doesn’t give you one.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Cassian blocks the way">
        <p>
          This is the big scene of the evening. Read this text when the characters enter the narrows.
        </p>
        <ALire>
          <p>
            The trail runs in between two walls of rock, so close together that you have to walk two by two. There’s fresh dung underfoot. Somewhere ahead of you, a mule snorts.
          </p>
          <p>
            A man steps out of the shadows and stops in the middle of the passage, arms wide, hands empty. He’s in his forties, with a short beard and a scarf the color of dust. Behind him, a young mage is staring at one of your packs. The man counts you. Then he looks up at the cliff, right above you, and gives someone a small nod.
          </p>
          <p>
            “Everyone all right? Nobody hurt?”
          </p>
        </ALire>
        <Plan id="act-ii/courtesy-of-steel" cle="goulet" />
        <p>
          Cassian really does wait for an answer. If someone is hurt, he tosses over a clean bandage before he talks business. The young mage is Linneve.
        </p>
        <p>
          “Cassian Vel. I’m being paid for a metal tablet and a blue crystal. Put them on the ground and go home. I’ve got an archer up there. Figured you should know.”
        </p>
        <p>
          Let the players answer. He’s in no hurry, because as long as people are talking, nobody is bleeding. Here is what he says to the likeliest questions.
        </p>
        <p>
          <strong>Why didn’t he go down himself?</strong> “Three shepherds went down before us. I asked how they were doing, and I got told about the rain. I kept my people outside.”
        </p>
        <p>
          <strong>What if they refuse?</strong> “I’m expected at the way station at the pass before dawn. If I show up empty-handed, I’m the one who’ll be asked that.” Get him to mention the way station one way or another, since the party may have to go there tonight.
        </p>
        <p>
          <strong>Will he kill them afterward? What do his orders say?</strong> “Nobody’s killing anybody.” He pauses. “Why, did somebody tell you something?” As he speaks, his hand goes up to his jacket pocket. Describe the gesture without asking for a roll, and repeat it every time someone asks about his orders or says the word “witness”.
        </p>
        <p>
          He is also wearing a heavy ring, an eye surrounded by three feathers. The players have seen this design before, on the seal of Ammar’s dossier, the papers stolen from the Thalmor at the very start of the campaign. The ring is on loan, to make people obey him. If a character mentions the Thalmor to his face, Cassian blushes and hides his hand, and the party gets +2 on their first Speech roll against him.
        </p>
        <p>
          If he’s holding Yara, he thinks he’s putting everyone at ease. “I’ve got your guide. She’s been fed. She leaves with you.” The players will hear a threat, but he means it, and he’ll let her go even after a fight.
        </p>

        <BookHeading>Making a deal with him</BookHeading>
        <p>
          He asks for both objects at first, then settles for one. The idea of a copy has to come from the players. None of these deals needs a roll, but tell the players what each will cost them, because Cassian will hand the Thalmor everything he takes away.
        </p>
        <Choix
          options={[
            {
              quoi: 'Give him the tablet and the shard',
              prix: 'The Thalmor get both',
              suite: 'Cassian puts everything in a satchel and flattens himself against the wall to let them by. The way station is their only chance to get it all back.'
            },
            {
              quoi: 'Give him the shard',
              prix: 'The Thalmor get the key',
              suite: '“The tablet was in pieces. That’s what I’ll tell them.” The crystal can be taken back tonight at the way station, or later in Anvil, in scenario 9.'
            },
            {
              quoi: 'Offer him a copy of the tablet',
              prix: 'The Thalmor get the route to Masser',
              suite: 'With a sheet of paper and a stick of charcoal, it takes half an hour to make a rubbing of the whole design, and the party keeps both treasures. Warn the players that this paper will tell the Thalmor where to land on the moon. If the tablet lost a corner in the ruin, the route is missing, the copy is useless, and Cassian doesn’t notice.'
            }
          ]}
        />
        <Autrement titre="If the party left the shard in the ruin">
          <p>
            All they have to do is say so. Linneve, who can sense aetherium, confirms that their packs are silent. The characters have just come through the traps, so Cassian has them describe each one, lets everybody go and climbs down with her. The shard will be enough to get him paid.
          </p>
          <p>
            He comes back up two hours later. If the party has stayed at the edge of the shaft, they catch him hanging from the rungs and get +2 to talk to him. Otherwise, the crystal goes off to the way station.
          </p>
        </Autrement>

        <BookHeading>Fooling Cassian without fooling Linneve</BookHeading>
        <p>
          The captain knows nothing about the Dwemer. Linneve, on the other hand, can hear aetherium singing within ten paces, a single, very deep note. If the shard is in someone’s pack, she has been watching that pack from the start, with her head tilted.
        </p>
        <p>
          “There’s a noise, there, in your pack. No, it’s nothing. I mean, yes, there is.”
        </p>
        <Choix
          options={[
            {
              quoi: 'Let Linneve in on it',
              suite: 'When she was little, people thought she was crazy because of that note. If someone believes her and lends her the crystal for a moment, she holds it to her ear, gives it back and keeps quiet.'
            },
            {
              quoi: 'Hand over fakes',
              test: 'Speech DC 14',
              suite: 'All it takes is a blue pebble, a scrap of brass and a good story. Cassian leaves happy and the party keeps everything. If they miss by 1 to 4, he also demands a copy of the tablet. As long as the real crystal is within earshot, Linneve ruins the trick, unless she’s in on it.',
              rate: 'Cassian weighs the pebble in his hand and gives it back. Behind him, smoke is already trickling from Linneve’s fingers.'
            },
            {
              quoi: 'Say they found nothing',
              test: 'Speech DC 14',
              suite: 'The objects must already be hidden, down in the ruin for instance. Cassian searches the packs, opens the metal journal, looks at it for a long time and closes it. “Nobody told me about a book.” At the way station, he’ll swear the ruin was empty. If they miss by 1 to 4, Tomas stands guard at the shaft until morning, and whatever they hid will have to wait.',
              rate: 'he lets the party go, then climbs down with Linneve, who follows the crystal’s song. Within two hours, she has found the hiding place. At the edge of the shaft, the party can still stand in his way, with +2 to talk to him.'
            }
          ]}
        />

        <BookHeading>Telling him how the shepherds died</BookHeading>
        <p>
          The party found their bodies in the ruin. The Thalmor had hired these three men from the pass to set off the traps so that others wouldn’t have to, and never warned them. If a character tells the story, Cassian raises a hand to interrupt.
        </p>
        <p>
          “Hold on.” He looks for Tomas up on the ledge, then for Linneve. “They got half up front too?”
        </p>
        <Choix
          options={[
            {
              quoi: 'Convince him his companions are next',
              test: 'Speech DC 14',
              suite: 'He breaks his contract and clears the way without taking anything. He even shows the party his letter, then puts it back in his pocket. It will be his proof when the Thalmor come looking for him. If they miss by 1 to 4, he still asks for a copy of the tablet.',
              rate: 'he thinks they made the story up to play on his feelings, and demands the objects one last time.'
            },
            {
              quoi: 'Have the survivor speak',
              suite: 'He describes the death of his friend in the green jacket, in the corridor of blades. Nobody interrupts him, and the party gets +2 to convince Cassian.'
            },
            {
              quoi: 'Show him an order from Vaelion Sul',
              suite: 'One sheet in Ammar’s dossier, signed by the archmage, condemns everyone who has read his accounts. It lets the party attempt the same roll, even if they don’t know what happened to the shepherds.'
            }
          ]}
        />

        <BookHeading>The letter in his pocket</BookHeading>
        <p>
          A player who wonders about Cassian’s hand can ask for a Perception roll, DC 13. On a success, their character spots the corner of a paper and a seal with three feathers.
        </p>
        <Choix
          options={[
            {
              quoi: 'Steal the letter',
              test: 'Pickpocket DC 14',
              suite: 'The captain has to be within reach, bent over a pack for example. If they miss by 1 to 4, the paper tears, and the thief gets only the last sentence, the initials and the seal.',
              rate: 'Cassian grabs their wrist. “Don’t read that,” he says under his breath, so that Tomas won’t hear.'
            },
            {
              quoi: 'Turn Tomas or Linneve against him',
              test: 'Speech DC 13',
              suite: 'The chosen companion drops their weapon and walks away, even in the middle of a fight. If they are shown the whole letter, no roll is needed.',
              rate: 'they hesitate for a round, then side with their captain, who heard everything.'
            },
            {
              quoi: 'Read the letter out loud',
              suite: 'The party needs the whole letter. Read the box, then play “Tomas learns the truth”. After that, none of the mercenaries will fight, and Cassian clears the way without asking for anything.'
            }
          ]}
        />
        <RuleBox title="Cassian’s letter" label="Read aloud">
          <p>
            “Recover the tablet. Preserve the aetherium. Leave no witness able to speak. The sky does not wait for empires. V. S.”
          </p>
        </RuleBox>
        <p>
          Slow down on the line about the sky. It is Vaelion Sul’s signature, and the players need to recognize it when he says it in scenario 9. If anyone asks about the initials, Cassian gives the archmage’s name at once. He has never met him.
        </p>

        <BookHeading>Tomas learns the truth</BookHeading>
        <p>
          Once the letter has been read, Tomas’s bow slowly lowers up on the ledge.
        </p>
        <p>
          “Captain. What’s this about witnesses?”
        </p>
        <p>“I was going to tell you. After we got paid. I wasn’t going to do it, Tomas.”</p>
        <p>“You told me to aim for the legs. I thought that was odd, and I didn’t ask. Six years I’ve been not asking.”</p>
        <p>
          “What about us?” says Linneve. “We’ve seen the ruin too. We’ve been sitting in front of it for hours. What’s he going to do with us, whoever signed that?”
        </p>
        <p>Cassian can’t find an answer and turns to the characters. Ask the players what they say.</p>
      </BookSection>

      <BookSection title="If there’s a fight in the narrows">
        <p>
          A drawn weapon, a lie found out or a final refusal starts the fight. “Shame,” says Cassian, and he draws his sword.
        </p>
        <p>
          Ask right away who is carrying what: one character has the tablet, and another has the shard. The mercenaries go for the packs and try not to kill anyone. Linneve floods the narrows with smoke, Tomas swears at her and shoots at the legs of whoever has the tablet, and Cassian charges that same character through the smoke. If a carrier runs for it, Tomas shoots in earnest.
        </p>
        <RuleBox title="Fighting in the narrows" label="Rule">
          <p>
            <strong>The smoke.</strong> Ranged attacks take -2 on both sides. The characters therefore dodge Tomas’s arrows on 11 instead of 13, and Linneve’s lightning on 12 instead of 14.
          </p>
          <p>
            <strong>The narrow passage.</strong> There’s only room for two side by side.
          </p>
          <p>
            <strong>The pack.</strong> A carrier hit by Cassian loses no Health, but must make an Athletics roll, DC 14, to hold on to their pack. If they miss by 1 to 4, they keep it and take the damage.
          </p>
          <p>
            <strong>The retreat.</strong> As soon as he has even one pack, Cassian whistles and his whole crew runs for the mules. The party has one round left to stop him.
          </p>
        </RuleBox>
        <Choix
          options={[
            {
              quoi: 'Climb up to Tomas',
              test: 'Athletics DC 12',
              prix: '1 round',
              suite: 'Fallen boulders make a kind of staircase, across from the scree slope. Tomas can’t fight up close. He throws down his bow and surrenders.',
              rate: 'a rock tips over and the character slides all the way back down. They can try again next round.'
            },
            {
              quoi: 'Push the boulder off the ledge',
              suite: 'Once up there, a character can tip a big block into the narrows, one time only. Two mercenaries take 1d8 damage each.'
            },
            {
              quoi: 'Call the shepherd in the wool cap',
              suite: 'If he’s their friend, rocks come tumbling down the opposite wall and deal 1d8 damage to two mercenaries. Check off one of the times he can help.'
            }
          ]}
        />

        <BookHeading>Cassian lays down his sword</BookHeading>
        <p>
          He stops at 11 Health, or as soon as both his companions are out of the fight. “All right. It’s over. Let me take my wounded and go, please.” His jacket, torn off in the scuffle, is lying on the stones with the letter in its pocket.
        </p>
        <p>
          How the players answer will decide which side he’s on in scenario 9.
        </p>
        <Choix
          titre="What to do with Cassian once he’s beaten"
          options={[
            {
              quoi: 'Let him leave with his wounded',
              suite: 'He nods his thanks and loads Tomas or Linneve onto a mule. He’ll stay away from the way station, since he has nothing left to deliver. The Thalmor will hunt him for sparing witnesses, and he’ll remember what the party did for him.'
            },
            {
              quoi: 'Take his weapons and his mules',
              suite: 'The party leaves with swords and pack animals. Cassian goes down on foot, with a wounded companion on his back. Nobody hires a mercenary without a weapon, and he’ll end up going back to the Thalmor. Write down that the party humiliated him.'
            }
          ]}
        />
        <Autrement titre="If Cassian is captured or killed">
          <p>
            He has the letter and the ring with the three feathers on him. With the ring, a character can pass for a Thalmor envoy in front of one of their spies, for the length of a conversation. As a prisoner, he begs them to let his companions go. Warn the players that the Thalmor are watching the city gates, and that a wanted prisoner will get them noticed. If they release him along the way, count him as spared.
          </p>
        </Autrement>

        <BookHeading>Escaping down the scree slope</BookHeading>
        <p>
          The characters can take the slope whenever they like, but point out the danger before anyone takes off. If Tomas is still on his ledge, he has time to shoot one arrow at each carrier, and this time he isn’t aiming for the legs. After that, everyone makes it to the bottom, even the survivor, carried on someone’s back, and the mercenaries give up the chase.
        </p>
        <Choix
          options={[
            {
              quoi: 'Race down the slope',
              test: 'Athletics or Survival DC 12',
              suite: 'Each character makes their own roll, at DC 14 if the angry shepherd is pelting them with rocks.',
              rate: 'the player chooses between 1d6 damage and losing their pack, which snags on a rock where the mercenaries will go and pick it up.'
            },
            {
              quoi: 'Follow Yara’s signals',
              suite: 'From her hiding place at the top of the slope, she points out the solid stones. The whole party gets +2.'
            }
          ]}
        />
        <p>
          Anything lost on the slope goes to the way station with Cassian. If Yara was a prisoner, she catches up with the party an hour later, rubbing her wrists.
        </p>

        <BookHeading>If the party loses the fight</BookHeading>
        <p>
          Cassian takes the tablet and the shard, has the wounded bandaged, then has everyone tied up. Before he leaves, he sticks a knife in the ground a few meters from the prisoners, and Tomas can’t believe his eyes.
        </p>
        <p>“You’re leaving them a knife?”</p>
        <p>“It’s going to freeze tonight.”</p>
        <p>“They know where we’re going, Captain. Two hours’ walk. They’ll come after us.”</p>
        <p>“They might. Get the mules, Tomas.”</p>
        <p>
          Within ten minutes, the characters have crawled to the blade and cut their ropes. Now they can head for the way station.
        </p>
      </BookSection>

      <BookSection title="A night at the way station">
        <p>
          Play this part if Cassian got away with the tablet, the shard or a copy, and the players want them back. His mules are too fast for anyone to catch him on the road.
        </p>
        <p>
          The way station is a big, lonely inn. An old, deaf night watchman keeps the fire going until morning for lost travelers. The entrance is on the south side and opens into the common room, which has a window onto the yard to the east. A stable is built against the common room, with an outside door to the north and a small inside door. The shepherd in the wool cap knows a shortcut that comes up behind it. If he guides the party, that counts as one of the times he helps and gives +2 on the roll to go in through the stable.
        </p>
        <ALire>
          <p>
            It’s late, and you can’t feel your fingers anymore. The way station is dark, except for one window that lights a square of frozen mud in the yard. In the stable, a mule stamps its foot.
          </p>
          <p>
            Through the glass, at the back of the room, you can see Cassian sitting across from a very young High Elf, muddy to the knees. There’s a satchel on the table between them. The young elf writes, stops, blows on his ink and starts again. Near the entrance, two travelers are sitting up very straight behind two full beers. They’re wearing exactly the same boots.
          </p>
        </ALire>
        <Plan id="act-ii/courtesy-of-steel" cle="relais" />
        <p>
          The young elf is the courier. He got lost in the mountains and has only just arrived. This is his first serious job, and he’s so afraid of doing it wrong that he fusses over every line of his report. The two travelers are his soldiers, and the satchel holds what was taken from the party. From the window, the characters can hear everything.
        </p>
        <p>“And the witnesses? It says there mustn’t be any left. I have to put down that it’s been done.”</p>
        <p>“Put down that I’d like to be paid,” says Cassian.</p>
        <p>
          “Yes, of course. But if I leave a blank, they’ll ask me why. I’m the one who signs it, you see.”
        </p>
        <p>“Fine. Money first.”</p>
        <p>
          The witnesses are the characters, and Cassian is covering for them. Give the players time to work that out. His letter is lying open next to the satchel, if the party doesn’t already have it.
        </p>

        <BookHeading>Stealing the satchel</BookHeading>
        <Choix
          options={[
            {
              quoi: 'Go in through the stable',
              test: 'Stealth DC 13',
              suite: 'The thief makes their way between the sleeping mules to the small door, waits until the soldiers are looking elsewhere, reaches out and snatches the satchel along with the letter.',
              rate: 'a mule starts braying, and the soldiers are on their feet before the thief gets to the table.'
            },
            {
              quoi: 'Walk in like any other traveler',
              test: 'Pickpocket DC 14',
              suite: 'The watchman tips his chin toward the fire. The character goes over to warm up, brushes past the table on the way and walks out with the satchel and the letter under their cloak.',
              rate: 'one of the soldiers puts a hand on their shoulder.'
            },
            {
              quoi: 'Ask the shepherd in the wool cap for help',
              suite: 'If he can still help them, he turns all the mules loose in the yard. The whole room rushes to the window, and the satchel disappears without a roll.'
            }
          ]}
        />
        <p>
          If they miss by 1 to 4, the theft works, but in full view of the soldiers. If it comes to a fight, the party faces only those two. The courier dives under the table. Cassian keeps his hands flat on the wood, because he has delivered the goods and doesn’t owe anyone anything. Upstairs, Tomas and Linneve open their door a crack, see their captain sitting still and shut it again.
        </p>

        <BookHeading>Talking to Cassian in the yard</BookHeading>
        <p>
          The characters can also tap on the window. Cassian comes out alone. “You found the knife. Good,” he says, if he had tied them up. He’s had enough of the Thalmor, but he has two companions to feed and won’t walk away for nothing.
        </p>
        <Choix
          options={[
            {
              quoi: 'Pay him to go away',
              prix: '100 septims',
              suite: 'He wakes Tomas and Linneve, tells the courier they’re going out for some air and disappears into the night. The young elf panics, and the party gets +2 on their next roll to take the satchel.'
            },
            {
              quoi: 'Promise him a favor',
              prix: 'A debt to Cassian',
              suite: 'He leaves in the same way, with the same +2 for the party, but without a coin in his pocket. Write down the debt. He’ll call it in during scenario 9.'
            }
          ]}
        />

        <BookHeading>If the satchel leaves with the courier</BookHeading>
        <p>
          In the morning, the courier meets up on the road with four soldiers and a convoy of crates, too well guarded to attack. If the characters follow him for a while, a cart driver tells them where he’s going: Anvil, an Imperial port very far to the south.
        </p>
        <p>
          The reason is for you alone. Customs in Anvil seized an enormous aetherium stone from the Thalmor, and it’s now lost among hundreds of crates. Two pieces of aetherium vibrate when they’re brought close together, so the shard will be used to find it. The party will be able to take the shard back there, in scenario 9. The tablet is put on a ship to Alinor, the High Elves’ capital, and is gone for good.
        </p>
      </BookSection>

      <Adversaires
        liste={[
          { nom: 'Cassian Vel', sante: 22, garde: 14, attaque: 14, degats: '1d8', note: 'Two attacks per round. He goes for the carrier’s pack and pulls out at 11 Health.' },
          { nom: 'Linneve', sante: 12, garde: 13, attaque: 14, degats: '1d10', note: 'Smoke in the first round, then lightning. She surrenders in close combat.' },
          { nom: 'Tomas Rell', sante: 12, garde: 12, attaque: 13, degats: '1d8', note: 'On the ledge, he has +2 Guard against ranged attacks.' },
          { nom: 'Hired hand', nombre: '0 to 2, depending on Head Start', sante: 8, garde: 11, attaque: 11, degats: '1d6', note: 'Runs away at half Health.' },
          { nom: 'Thalmor soldier', nombre: '2, at the way station', sante: 12, garde: 12, attaque: 13, degats: '1d8', note: 'Refuses to negotiate.' }
        ]}
      />

      <BookSection title="An evening by the fire">
        <p>
          Play this last scene whatever happened before. If the survivor is with the party, start with his goodbyes, at the bottom of the pass. His family is waiting for him outside a sheepfold. He stops and turns to the character who carried him.
        </p>
        <p>
          “Where I’m from, we keep a place at the table for people who’ve come back from a long way off. There’s a lot of you. We’ll squeeze in.”
        </p>
        <p>
          The next evening, the party is back at Milestone Seven, the old stone where the path to the ruin began. Their contact from scenario 4 has a fire going there. On the Wayrest side, that’s the archivist <Pnj slug="archivist-celinne-fairmont">Celinne Fairmont</Pnj>, and on the Sentinel side, the merchant <Pnj slug="factor-salim-jarin">Salim Jarin</Pnj>. If this contact was arrested, the bookseller <Pnj slug="bookseller-nahla-bint-sahir">Nahla bint-Sahir</Pnj> has come instead.
        </p>
        <ALire>
          <p>
            You smell the soup before you see the fire. A small cart has pulled up at the side of the road, next to the old milestone. Someone gets up, holds a lantern to your faces, one after another, and lets out a long sigh. There’s bread wrapped in a cloth, and blankets for everyone.
          </p>
          <p>
            It’s a clear night. Masser is rising over the mountain, so big and so red that you can make out dark patches on its surface. Its light falls on the milestone and on the valley road.
          </p>
        </ALire>
        <p>
          The lines below are written for Celinne, who is slow and precise. Salim says them while filling bowls and pacing around the fire, and Nahla says them twice as fast.
        </p>
        <p>
          “The Thalmor are watching the city gates. I counted how many days you’d be walking, and I thought it best to stop you here. Eat first.”
        </p>

        <BookHeading>Three sentences from the journal</BookHeading>
        <p>
          Ask the players to empty their packs in front of her and tell her everything. Meanwhile, Celinne follows the lines of the journal with her finger, then translates three of them.
        </p>
        <p>
          “Departure when the two moons are one. The small crystal is the key to the old machine, up there. To lift the hull, a much larger stone is needed, the heart.” She looks up. “Up there means Masser. I read it three times.”
        </p>
        <p>
          Let the players draw the conclusions, and fill in the gaps if you need to. The Dwemer wanted to go to the moon, and so do the Thalmor. The shard opens a machine there, and the journal says nothing more about it. No ship will take off without an enormous aetherium stone, and Celinne doesn’t know where to find one. Finally, the Thalmor are assembling another machine near Alinor, and that’s a separate matter.
        </p>

        <BookHeading>Celinne doesn’t dare ask them</BookHeading>
        <p>
          She would like them to get to the moon before the Thalmor, and she’s ashamed of having thought of it. She keeps circling the subject until a player says it for her.
        </p>
        <p>
          “The machine in Alinor, I can still write letters to expose it. But up there? Who would you like me to write to?”
        </p>
        <p>
          If they ask how to build a ship, she has already thought about it. “In the Imperial City. There are two schools of mages, the Synod and the College of Whispers. And there’s the Empire.”
        </p>
        <p>
          Someone is bound to grumble when she names the Empire. The Empire locked up Ammar al-Rihad, the bookkeeper from scenario 1, when he came to warn it about the Thalmor’s secret purchases. Wait for a player to object before you answer.
        </p>
        <p>
          “I know what they did to Ammar. He came alone, with three sheets of paper. You have a metal book that every scholar will want to touch. Listen to what they offer you. You’ll be allowed to say no. And don’t sign anything on the first day.”
        </p>
        <p>
          If the party took the order to lock Ammar up, signed by Councilor Daro, in scenario 1, now is the time to bring it out again. Daro is a powerful man, and he lives in the capital. Then ask the players whether they’re going, and who will carry the plans.
        </p>
        <Autrement titre="If the party went to the ruin without going back through the city">
          <p>
            Ammar’s dossier, if it was hidden at Salim’s, turns up here under the merchant’s jacket or in Nahla’s basket. The forger Riven Sloane has also been to the city to collect what he was owed. He needed a name, he got it somewhere else, and the characters’ debt is cleared.
          </p>
        </Autrement>

        <BookHeading>If the party has lost something</BookHeading>
        <p>
          <strong>The tablet.</strong> “You have the journal, and it’s the same ship. They’ll listen to you. For the route, you’ll have to dig through the Empire’s archives.”
        </p>
        <p>
          <strong>The route, copied by the Thalmor.</strong> “Then you don’t have time for more soup.” She fills the bowls anyway.
        </p>
        <p>
          <strong>The shard.</strong> “Ask the customs officers in the City. In a port, people notice a stone that sings.”
        </p>
        <p>
          <strong>Nobody has read Cassian’s letter.</strong> Celinne pulls from her sleeve an order she received from the Thalmor, with the three feathers on the seal. Salim and Nahla have one like it. Read the end out loud, “The sky does not wait for empires. V. S.”, and give the name of Archmage Vaelion Sul. The players need to know this sentence before Act III.
        </p>

        <BookHeading>The god who fell from the sky</BookHeading>
        <p>
          When the conversation dies down, Celinne looks at Masser and tells the story her grandmother used to tell her at night.
        </p>
        <p>
          “In the beginning, a god had the idea of the world. His name was Lorkhan, and he talked the other gods into helping him. It took nearly all the strength they had. When they realized they would never get it back, they killed him, and his body broke in two in the sky.” She points to Masser, then to Secunda, the small white moon. “There he is. Men thank him for the world. The High Elves still haven’t forgiven him.”
        </p>
        <p>
          She puts another branch on the fire. “Then my grandmother would say good night. I’ve never slept well.”
        </p>

        <BookHeading>Setting out for the capital</BookHeading>
        <p>
          Celinne will go home in the morning with some merchants, and she gives the party the cart, the blankets and some provisions. She’ll also write to both schools of mages to announce their visit. Don’t tell the players that the palace will open those letters, and that the whole City will be expecting them in scenario 8.
        </p>
        <p>
          Yara tightens a strap and points to the east road, which goes around the city. “Three weeks. A little less if it doesn’t snow.” If she isn’t here, Celinne says it.
        </p>
        <p>
          To finish, ask each player what their character looks at last before falling asleep. Scenario 8 will begin on the bridge to the Imperial City.
        </p>
        <p>
          Your campaign can also end here: the characters entrust the plans to their contact, who hides them, and the Thalmor are no longer the only ones who know. In that case, ask each player instead where their character will be the next time Masser is full.
        </p>
      </BookSection>

      <BookSection title="What to write down for later">
        <p>
          Each character gains +1 in a skill they used tonight, and another +1 for the end of Act II. Then check the lines that are true at your table.
        </p>
        <Bilan
          lignes={[
            { fait: 'The party kept the tablet and the shard.', change: 'They have the route to the moon and the key to the machine. In the Imperial City, they get +2 to win over anyone interested in these objects.', quand: 'Scenario 8' },
            { fait: 'The Thalmor have the tablet, or a copy with the route.', change: 'Vaelion Sul knows where to land on Masser, and once there, he will act first. Don’t count this line if the party took the satchel back at the way station.', quand: 'Scenario 14' },
            { fait: 'The tablet is lost.', change: 'The journal will open the same doors in the Imperial City. However, the roll to check the route to Masser goes from DC 14 to DC 16.', quand: 'Scenarios 8 and 10' },
            { fait: 'The shard left with the convoy.', change: 'The party can take it back in Anvil, which is also where the big stone that can lift a ship is being held.', quand: 'Scenario 9' },
            { fait: 'The party has the letter signed V. S., whole or torn.', change: 'It proves that the Thalmor have witnesses killed. It gives +2 with Serena, a Legate in the Imperial army, and with Silene, a spy for the College of Whispers.', quand: 'Scenario 8' },
            { fait: 'Cassian and the party parted on good terms, after a deal, a conversation or a defeat without humiliation.', change: 'The courier reported him, or the Thalmor guessed, and he is now wanted for sparing witnesses. In Anvil, he’ll ask for shelter for his surviving companions. If he gets it, he’ll fight alongside the party. Any debt owed to him is settled this way.', quand: 'Scenario 9' },
            { fait: 'The party took the weapons and mules of a beaten Cassian, or killed one of his companions who was surrendering.', change: 'Cassian has gone back to the Thalmor, under threat of the rope. In Anvil, he’ll command the thieves after the big stone.', quand: 'Scenario 9' },
            { fait: 'Cassian is dead, he lost both his companions, the party never met him, or they parted as enemies without having humiliated him.', change: 'He won’t be seen again. In Anvil, the thieves will answer to Syllandil, the Thalmor inquisitor from the meeting in scenario 4, or to another officer.', quand: 'Scenario 9' },
            { fait: 'The party told the shepherd in the wool cap the truth.', change: 'Nobody at the pass will say they came through. The promise made to the shepherds’ leader, if there was one, has been kept.' },
            { fait: 'The survivor made it home alive.', change: 'The pass stays open to the party, free of charge and for good. The story will also move Councilor Daro, with +2 to reach an agreement with him.', quand: 'Scenario 8' },
            { fait: 'The party lied to the shepherd in the wool cap, or a shepherd died at the pass because of them.', change: 'The shepherds will go down and fetch their dead themselves, and the pass is now closed to the party.' }
          ]}
        />
        <RuleBox title="Keep Cassian alive if you can" label="Advice">
          <p>
            Friend or enemy, he comes back in Anvil, and the players will be glad to see him again. If the fight is turning into a massacre, have him retreat sooner.
          </p>
        </RuleBox>
      </BookSection>
    </ScenarioPage>
  )
}
