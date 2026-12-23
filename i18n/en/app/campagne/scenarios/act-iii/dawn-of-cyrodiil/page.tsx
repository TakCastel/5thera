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

export const metadata: Metadata = { title: 'The Hope of Cyrodiil' }

export default function Page() {
  return (
    <ScenarioPage id="act-iii/dawn-of-cyrodiil">
      <BookSection title="In short">
        <p>
          Beneath a small fortress in Cyrodiil, forty workers are restoring a Dwemer flying ship several thousand years old. In a little over two weeks, your players will board it and set out for Masser, the great red moon. There they mean to wake a machine that can stop the Numidium, the metal giant the High Elves have sent against the Empire. For now, Masser freezes the giant whenever it shines in the sky, but the moon is waning night by night. Once it is new, nothing will hold the giant back.
        </p>
        <p>
          The ship is missing three parts. The first is guarded by the dead in a white ruin, the second by a ghost in an abandoned library, and the third lies in a swamp the High Elves are already searching. The players choose the order of the journeys, and each time they come home, they find that someone has sabotaged the ship while they were away.
        </p>
        <p>
          An enemy army is also looking for the fortress. A party in a hurry will leave before it arrives, perhaps in a sabotaged ship. A party that hunts the traitor and helps people along the way may have to take off under a hail of arrows. Tell the players what each detour will cost and let them argue it out. Whatever they do, the ship takes off at the start of scenario 12.
        </p>
      </BookSection>

      <BookSection title="What the players don’t know">
        <p>
          The traitor is <Pnj slug="saboteur-lucan-meroval">Lucan Meroval</Pnj>, the friendly parts inspector who joined the works a week ago. His parents saw the High Elves burn the Imperial City during the Great War, some sixty years back, and he grew up on their stories. He is convinced that the Empire is going to lose again, and that a quick surrender will spare thousands of lives.
        </p>
        <p>
          He takes his orders from the spy <Pnj slug="agent-vaelor">Vaelor</Pnj>, who has been trailing the characters since scenario 4 on behalf of the Thalmor, the faction that rules the High Elves. (If Vaelor is dead, his successor has taken over the name.) Lucan opens all the mail that comes through the works, copies it for the spy, and seals it up again. He wanted to burn the ship. Vaelor forbade it and gave no reason.
        </p>
        <p>
          The order comes from Archmage Vaelion Sul, the great enemy of the campaign. He wants the machine on the moon too, and to use it he needs a small crystal that the party is carrying. He would rather the characters brought it up there for him, in a ship too damaged to make the trip home. His generals know nothing of this plan. Their army is hunting for the ship in order to destroy it, and the archmage is relying on the spy to slow it down. The two names sound alike, so always say “the spy” and “the archmage.”
        </p>
        <p>
          Lucan is left-handed and hides it, because the spy has kept notes in his natural handwriting. In front of witnesses he writes with his right hand, in a fine upright script. When he is alone he goes back to his left, and nearly every clue in this scenario comes from that.
        </p>
      </BookSection>

      <BookSection title="The three missing parts">
        <p>
          Four days after the council in scenario 10, Irius Quill, the scholar in charge of the works, sends for the characters. They cross the courtyard of the bastion, their fortress, and go down into the enormous cellar where the ship is being repaired. Everyone calls it the dry dock. Read this text.
        </p>
        <ALire>
          <p>
            You can smell hot oil and burnt soup before you reach the bottom of the stairs. The ship still hangs from its chains, but the muck has been scraped away, and its ancient hull is the color of honey. All around it, dozens of workers are hammering, sawing, and yelling at each other in three languages.
          </p>
          <p>
            Blue light rises from an open trapdoor in the middle of the deck. An apprentice walks through it with his bucket, shivers, and swears he felt snow. On the far wall, under two painted moons, chalk marks count the days until departure. Four have already been rubbed out.
          </p>
        </ALire>
        <Plan id="act-iii/dawn-of-cyrodiil" cle="cale" />
        <p>
          The words “The Hope of Cyrodiil” are painted on the hull in fresh letters. <Pnj slug="aide-caeso-vibius">Caeso Vibius</Pnj>, Legate Serena’s secretary, hires the workers, orders the supplies, and handles the mail. One of his forms asked for the name of the ship, and Caeso can’t stand an empty line. The carpenters made fun of him for two days, then went and got their brushes.
        </p>
        <p>
          <Pnj slug="mananaut-savant-irius-quill">Irius</Pnj> comes over with a roll of plans under each arm. He has spent twenty years studying the Mananauts, the moon explorers of the old Empire, and had never been in charge of anyone before this. He thanks the workers for every nail, and they adore him. Since the threatening letter in scenario 10, he has been seeing spies everywhere. He hustles the party down through the glowing trapdoor, shuts it, and looks for a table to put his plans on. There isn’t one, so he hands them to the nearest character.
        </p>
        <p>
          “Sorry. There. She’ll fly, I’m fairly sure of that. To make her fly for long, I need a clamp. It’s a Dwemer ring that closes around the heart. Without it, the heart heats up until everything burns. The Empire keeps one at Vilverin. Caeso has written to the warden.”
        </p>
        <p>
          “I also need a star chart. From down here, I can point to the moon for you. From up there, I won’t even know which way is down. They used to keep one under the Imperial City, in the old library.”
        </p>
        <p>
          He checks the trapdoor and lowers his voice. “And six panes of ward glass. It’s enchanted, it’ll hold the air in around the deck. The Synod hid some in Black Marsh. Three days to get there and three to get back, I’m so sorry. Black Marsh, I haven’t mentioned to anyone but you.”
        </p>
        <p>
          If someone asks why the Empire doesn’t send its soldiers, he looks sorrier still. “They’re all out on the road, in front of the giant. All I have left is carpenters, and without carpenters I don’t have a ship.”
        </p>
        <p>
          Remember that Lucan knows about the trip to Vilverin, thanks to Caeso’s mail, and knows nothing at all about Black Marsh.
        </p>

        <BookHeading>The two blue stones sing</BookHeading>
        <p>
          The light in the belly of the ship comes from “the heart,” the large aetherium stone brought back from Anvil. This very rare magical crystal is what will make the ship fly. <Pnj slug="magister-calara-vorian">Magister Calara Vorian</Pnj> is sitting beside it with a lead casket on her knees. She is a mage of the Synod, one of the Empire’s two great schools of magic. Since the threatening letter she has stopped trusting locks, and she sleeps with the casket.
        </p>
        <p>
          Inside is “the shard,” the small blue crystal found in scenario 6, no bigger than a thumb. This is what will wake the machine on the moon. Since the trapdoor is closed, Calara lifts the lid to show the party that it is safe. The heart answers it at once. The big stone sings very low, the small one very high, and the plans tremble in the arms of the character holding them. Calara snaps the casket shut and listens for anyone at the trapdoor. Take care over this moment, because the players will hear that song again on the moon.
        </p>
        <p>
          She lets the characters have the casket if they ask for it, but she takes it back before every journey. The shard doesn’t leave the bastion until the ship does.
        </p>

        <BookHeading>Where to start</BookHeading>
        <p>
          Let the players choose their first journey. They need to know the price of each one to do that, so put the clock from scenario 10 on the table.
        </p>
        <RuleBox title="The enemy army clock" label="Rule">
          <p>
            This circle of eight boxes tracks the army’s approach. Keep any boxes that are already checked. If the party held on to the letter carried by Livia the courier, which can be used to send the enemy the wrong way, the clock has nine boxes. Each one stands for about two days.
          </p>
          <p>
            <strong>Before you begin.</strong> Erase one check if the party still has at least two allies from scenario 8. Add one if they have fallen out with the owner of the bastion.
          </p>
          <ul>
            <li>Vilverin costs 1 box.</li>
            <li>The library costs 1 box.</li>
            <li>Black Marsh, a very long way off, costs 3.</li>
            <li>Two days of rest or a full search of the works costs 1 box.</li>
          </ul>
          <p>
            <strong>On the last box.</strong> The army surrounds the bastion. The ship immediately suffers a fault, and it will take off under fire from the archers. Silene, the party’s spy, has found a secret passage, and any remaining journeys are made by night. Don’t check any more boxes.
          </p>
          <p>
            <strong>Exception.</strong> If the Imperial fleet left to attack Alinor, the High Elf capital, in scenario 10, the High Elf army has gone home to defend it. In that case, a full clock has no effect.
          </p>
        </RuleBox>
        <Autrement titre="If the players want to split up">
          <p>
            Vilverin and the library are both close to the capital. Two small groups can visit them at the same time for a single box, with fewer hands if it comes to a fight. Play one journey and then the other, with the first sabotage on the evening they get back and the second the next morning. For Black Marsh, tell them frankly that everyone should go.
          </p>
        </Autrement>
        <Autrement titre="If the party gives up on a part">
          <p>
            Caeso sends someone else. The journey costs the same number of boxes, the part comes back broken, and the ship suffers a fault.
          </p>
        </Autrement>

        <BookHeading>Three people the players will suspect</BookHeading>
        <p>
          Before the characters leave, let them wander around the dry dock. They run into three slightly shady people, only one of whom is guilty.
        </p>
        <p>
          <Pnj slug="master-artificer-helvion-sarn">Helvion Sarn</Pnj>, the Synod’s artificer, is putting the ship’s machinery back together. He is a big, burly man with blackened hands who answers every hello with a grunt. At night he comes back down alone to take apart pieces that were fitted during the day, and he refuses to explain himself. He is innocent, and right-handed. Show him signing a receipt.
        </p>
        <p>
          <Pnj slug="whisper-agent-silene-noct">Silene Noct</Pnj>, the spy from the College of Whispers, the Synod’s rival school, prowls the dry dock in the middle of the night and never signs the entry log. She is innocent too. She has worked out that there is a traitor and is hunting for them in secret, because she suspects even the characters. She and Calara are keeping to their truce without speaking to each other. Their messages go through Helvion, who puts down his tools with a sigh and goes to pass them on.
        </p>
        <p>
          Lucan, the guilty one, comes over to say hello without being asked. He is past forty, with neatly combed hair. He stays clean among workers covered in oil, knows everybody’s first name, and asks after their children.
        </p>
        <p>
          “You must be exhausted. There are clean sheets in your rooms. And when you’ve got your parts, bring them straight to me. I’ll inspect them myself.”
        </p>
        <p>
          “They go through me first,” Helvion growls.
        </p>
        <p>
          “With your back, Master Sarn? Don’t trouble yourself, I’ll carry them down for you.”
        </p>
        <p>
          A worker up on the scaffolding shouts “Look out!” and drops a hammer. Lucan catches it in midair, with his left hand, and gives it back with a joke. Describe the gesture once only, then move straight on to the departure.
        </p>
        <p>
          If the players ask for guards around the ship, Caeso has already posted some. “Two at the door, day and night. They check every pass. Nobody gets in unless I hired them.” He is pleased with this, and doesn’t see what it implies.
        </p>
      </BookSection>

      <BookSection title="First journey: Vilverin">
        <p>
          The three journeys are given here in the most common order, and your group may take them in another. This one costs one box, and it is where the characters find the clamp, the ring that will keep the heart from overheating.
        </p>
        <p>
          Vilverin is a ruin on the shore of Lake Rumare, which surrounds the capital. It was built thousands of years ago by the Ayleids, elves who kept humans as slaves. They believed that magic fell from the stars, and they trapped its light in crystals. Their slaves rose up, the Ayleids vanished, and the crystals are still shining. The Empire stores its dangerous objects there.
        </p>
        <p>
          A staircase leads down between old columns to the guard post. An iron gate separates the post from the storeroom, which is cluttered with crates and has a well in one corner. At the far end, an arch opens onto the white room, the oldest part of the ruin, where the clamp is kept.
        </p>
        <Plan id="act-iii/dawn-of-cyrodiil" cle="vilverin" />

        <BookHeading>The warden has two letters that disagree</BookHeading>
        <p>
          <Pnj slug="vault-warden-hestor-valens">Hestor Valens</Pnj>, sixty years old, has guarded the vault for nineteen years, currently with two bored young recruits. He writes everything down in his log, even the rain. Today he is short of sleep. He offers the party a seat and lines up two sheets of paper on the table.
        </p>
        <p>
          “Crate forty-one. This letter orders me to give it to you. That one orders me to take down your names and send you home. They’ve both got the seal. I reread the regulations last night, start to finish, and there’s nothing in there about it. So I’m asking you. If you were me, which one would you throw out?”
        </p>
        <p>
          He really does wait for their answer, because a mistake would cost him his post, the only one he has ever had. The first letter is from Caeso. The second is a forgery by Lucan, meant to delay the party so that the workers will have to rush the repairs.
        </p>
        <Choix
          options={[
            {
              quoi: 'Persuade Hestor',
              test: 'Speech DC 14',
              suite: 'Relieved, he opens the gate and lets the party have the forged letter. The order signed by Captain Olvar at Anvil, in scenario 9, gives +2, and so does Legate Serena’s signature if she is an ally.',
              rate: 'he gives in, but he insists on seeing the clamp off the premises himself. He comes along into the white room, though he can’t fight, and hands over the forged letter on the way back.'
            },
            {
              quoi: 'Prove that the second letter is a forgery',
              test: 'Lore (politics) or Perception DC 13',
              suite: 'Hestor opens the gate and hands over the forgery, glad to have only one sheet of paper on his table again. Olvar’s order gives +2, since the seals can be compared.',
              rate: 'a recruit goes to check at the Imperial City. Check off 1 box. When the recruit gets back, Hestor apologizes, opens the gate, and hands over the forged letter.'
            },
            {
              quoi: 'Get in without him',
              prix: '1 box',
              suite: 'A flooded tunnel connects the lake to the well in the storeroom, and the characters can swim through it with no roll. Hestor finds the wet footprints and files a complaint, which ties up Caeso for two days. The party will never see the forged letter.'
            },
            {
              quoi: 'Take the keys by force',
              prix: '1 box',
              suite: 'Hestor and his recruits put their hands up. His complaint reaches the bastion before the party does, and Caeso loses two days calming down the Legion.'
            }
          ]}
        />
        <p>
          The forged letter is in Lucan’s real handwriting, the one he uses when he is alone, and the letters slant to the left. Describe this to anyone who looks at it closely, without giving a name. As he puts away his keys, Hestor asks the right question. “And back at your place, who knew you were coming?”
        </p>

        <BookHeading>The dead sleep in the white room</BookHeading>
        <p>When the characters pass under the arch, read this text.</p>
        <ALire>
          <p>
            The room is long, built entirely of white stone, and as bright as a night with a full moon. The light comes from bluish crystals set along the walls. Between each crystal and the next there is an alcove, and in every alcove lies a dead body, its arms at its sides. Not one has crumbled to dust.
          </p>
          <p>
            At the far end, a copper chest sits on a pedestal. Wires come out of it, run across the floor, and climb to the crystals. A pebble rolls from the arch and touches one of them. The light dims. On your left, a hand closes.
          </p>
        </ALire>
        <Plan id="act-iii/dawn-of-cyrodiil" cle="salle-blanche" />
        <p>
          A second later, the light comes back and the hand opens again. Spell out the danger to the players. These dead, one per character, guard the room and sleep as long as it is lit. The clamp is in the chest, which is locked by the same wires. One wrong move and the crystals will go dark.
        </p>
        <Choix
          options={[
            {
              quoi: 'Unhook the wires in the right order',
              test: 'Lore (Ayleids or Dwemer) or Alteration DC 14',
              suite: 'The crystals stay lit. The party tiptoes out with the clamp.',
              rate: 'everything goes dark at once, and the dead rise up in front of the arch. It’s a fight.'
            },
            {
              quoi: 'Light the room by magic',
              prix: '3 Magicka',
              suite: 'A light spell stands in for the crystals for ten minutes, plenty of time to carry off the chest.'
            },
            {
              quoi: 'Light the alcoves with torches',
              suite: 'The flame of a torch puts the nearest body to sleep. It takes one character in front of each alcove and another at the chest, so one of the dead wakes up. The party must beat it, or outrun it to the arch.'
            },
            {
              quoi: 'Grab the chest and run',
              test: 'Athletics DC 12 for each character',
              suite: 'The dead rise in the dark between the party and the arch, and the character slips past them. They never go beyond the arch.',
              rate: 'a blade catches them on the way, for 1d8 damage, but they get through.'
            }
          ]}
        />
        <Autrement titre="If the whole party falls in the fight">
          <p>
            The crystals light up again, the dead lie back down, and Hestor and his recruits drag the wounded outside. While tending to them, he finds the clamp in someone’s clenched fist and enters it in his log as “removed.” Check off 1 box for their recovery.
          </p>
        </Autrement>
      </BookSection>

      <BookSection title="First return to the bastion">
        <p>
          While the workers fit the part, Caeso brings news of the Numidium, which is marching on the Imperial City. Wherever it passes, several histories of the world get mixed together, and the survivors no longer share the same memories.
        </p>
        <p>
          “It went through a town on the Gold Coast. Half the people there have written to tell me the place is in ruins, and the other half want to know what I’m talking about. They’re still sleeping there.” Caeso holds up his list, which is divided into two columns. “Where do I put them? With the dead or with the living?”
        </p>
        <p>
          If Livia the courier survived scenario 10, this is the evening she reaches the bastion. The characters find her in the courtyard, sitting on a crate and losing at cards to three carpenters. She is as bad at cheating as ever.
        </p>
        <p>
          Then there is the matter of the ship. Explain the Hull rule to the players, and ask who is going down to inspect it.
        </p>
        <RuleBox title="The ship’s Hull" label="Rule">
          <p>
            Hull measures how sound the ship is. It starts at 6, and each fault costs it 1 point, though it never drops below 2 before takeoff. The crossing in scenario 12 will damage it further, and the ship needs 2 points left on arrival to land safely.
          </p>
          <p>
            <strong>Before you begin.</strong> Take off 1 point for each of these problems: no allies in scenario 8, a cracked large stone in scenario 9, workers who left with the fleet in scenario 10.
          </p>
          <p>
            <strong>Hidden faults.</strong> Keep a secret tally of any sabotage that nobody spotted. You will reveal it at takeoff.
          </p>
        </RuleBox>
        <RuleBox title="Sabotage at every return" label="Rule">
          <p>
            On each return, one character can inspect the ship with a Perception roll, which you make in secret. Remind the players about this, because with no inspection the roll fails automatically.
          </p>
          <ul>
            <li><strong>Success.</strong> The sabotage is found and repaired, and it yields a clue.</li>
            <li><strong>Failure by less than 5.</strong> Note a hidden fault. The character feels that something is off but can’t tell what.</li>
            <li><strong>Failure by 5 or more.</strong> Note a hidden fault. Everything seems normal.</li>
          </ul>
          <p>
            For 1 box, the party can search the entire works and find both the sabotage and its clue without a roll. A character can also skip a journey to keep watch over the dry dock. With forty workers milling around, they won’t prevent anything, but they get +2 on the next roll.
          </p>
          <p>
            The sabotage stops as soon as Lucan is caught, dead, or on the run.
          </p>
        </RuleBox>
        <p>
          Lucan has filed through one of the brackets that hold the heart in place. It looks solid, but it will snap in mid-flight if nobody replaces it.
        </p>
        <Choix
          titre="The first sabotage"
          options={[
            {
              quoi: 'Inspect the ship',
              test: 'Perception DC 12',
              suite: 'The character spots the cut, then goes to look at the tool rack. All the handles face the same way except the file’s, which was hung back up by a left-handed person.',
              rate: 'note a hidden fault.'
            }
          ]}
        />
        <p>
          This roll gets +2 if the party stole the satchel of the spy Vaelor in scenario 10, because they have seen his accomplice’s handwriting. It takes -2 if you had to skip checking a third box that day, because the workers are worn out.
        </p>

        <BookHeading>Talking to the suspects during the inspection</BookHeading>
        <p>
          While one character inspects the ship, the others can each question one suspect. Offer them the chance on every return.
        </p>
        <Choix
          titre="Who to talk to tonight"
          options={[
            {
              quoi: 'Helvion',
              suite: 'He is on his knees in front of a lantern, taking apart a piece that was fitted that afternoon. “It was crooked. Hold this.” He is telling the truth. If someone asks why he works alone at night, he takes the piece back out of the character’s hands and wishes them good night.'
            },
            {
              quoi: 'Silene',
              suite: 'She is sitting in the dark behind a stack of planks. “I’m digesting. The cook uses too much cabbage. What about you, where were you this afternoon?” She asks the character more questions than she answers. If someone brings up the log, she offers to sign it right away, under any name they like.'
            },
            {
              quoi: 'Lucan',
              suite: 'He is worried about Helvion. “He’s down there every night, poor man. I haven’t told anyone.” Then he asks where the party is going next, so that he can get their supplies ready. He is the only one who asks. If he learns about Black Marsh, two Thalmor soldiers will follow the party there.'
            }
          ]}
        />
      </BookSection>

      <BookSection title="Second journey: the library">
        <p>
          This journey costs one box and brings back the star chart, without which nobody can find their way in the Void, the black space between the world and the moons.
        </p>
        <p>
          The Imperial City is famous for its Moth Priests, monks who read the future in the Elder Scrolls and go blind from it. They avoid mentioning the other library, buried beneath the cellars, so old and so vast that the archivists gave up on it. Irius found the door years ago. He stood at the top of the stairs with his lamp for an hour, then went home.
        </p>
        <ALire>
          <p>
            The staircase winds down for a long time, and the smell of old paper grows stronger with every turn. At the bottom is a wooden counter with an inkwell and a big open register. Behind it, shelves taller than houses run off into the dark on either side of an aisle. At the very end, your lamp catches the glass front of a cabinet.
          </p>
          <p>
            There isn’t a sound. Then a quill rises by itself and dips into the inkwell. Behind the counter, you begin to make out a small gray man with his collar neatly buttoned. You can see the shelves through him, and he is smiling at you.
          </p>
        </ALire>
        <Plan id="act-iii/dawn-of-cyrodiil" cle="bibliotheque" />

        <BookHeading>A ghost signs in the visitors</BookHeading>
        <p>
          This little ghost was the library’s registrar. He died centuries ago, nobody replaced him, and he has carried on. It has been so long since his last visitors that he tries to make these ones stay.
        </p>
        <p>
          “Your name, if you please. Your occupation.” He writes it down with great care, then looks up. “And what would you like to put right in your life? A quarrel, a mistake, anything you like.”
        </p>
        <p>
          If someone asks what business it is of his, he turns the register around to show the page. “There are three lines. Name, occupation, and that. I didn’t choose the lines. But I have never left one blank.”
        </p>
        <p>
          Ask each player in turn, without rushing them, and write down the answers for the epilogue of scenario 15. Once everyone is in the register, the ghost takes out a little key, walks up the aisle to the glass cabinet, and comes back with the chart.
        </p>
        <Choix
          titre="Answering the ghost"
          options={[
            {
              quoi: 'Tell the truth',
              suite: 'The character feels better for having talked about it. They get +2 on one Composure roll of their choice on the moon.'
            },
            {
              quoi: 'Lie',
              test: 'Speech DC 14',
              suite: 'The quill races across the paper, and the ghost moves on to the next visitor.',
              rate: 'the quill stops. The ghost writes down the lie and confiscates the liar’s voice, leaving them mute until the next day.'
            },
            {
              quoi: 'Refuse to answer',
              suite: 'The ghost is very sorry, but the rules don’t allow unregistered visitors inside. The character waits for the others at the top of the stairs.'
            },
            {
              quoi: 'Break the lock on the cabinet',
              suite: 'This is the only option left if nobody answers. One of the dead per character comes out of the shelves to defend the books. The chart gets torn in the fight, and the ship will be harder to steer in scenario 12.'
            }
          ]}
        />
        <Autrement titre="If the dead win the fight">
          <p>
            They stop at the counter. The ghost bundles the wounded up the stairs with the pieces of the chart, and asks them to come back some day when they are feeling calmer.
          </p>
        </Autrement>

        <BookHeading>The chart shows a crater ringed in gold</BookHeading>
        <p>
          Masser is drawn on it in pen and ink, and every crater has a name. Only one is ringed in gold, and the words beside it read “the Aetherius Pylon.”
        </p>
        <p>
          This is the machine on the moon. Irius’s notebook called it “the Lattice Key,” a misleading name, since the key that wakes it is the shard. Say “the Pylon” from now on, and make it clear to the players that it’s the same machine.
        </p>
        <p>
          Thanks to the drawing, they will recognize the right crater when they fly over it. As for the route, the ship will follow the calculations from scenario 10, right or wrong.
        </p>
      </BookSection>

      <BookSection title="Second return to the bastion">
        <p>
          Tonight the dry dock is almost silent. The workers are gathered around Caeso, who reads out the news without looking up. “The giant has taken Kvatch. I have eleven letters, and for once they all tell the same story. There’s nothing left of the city.” Many of them have a cousin or a sister in that big western city. One of the carpenters asks Caeso if he has a letter from Tanner Street. He looks, and he doesn’t. Let the characters react before anyone picks up a hammer again.
        </p>
        <p>
          The star chart hangs near the helm, lined up with marks engraved in the metal. Lucan, the last to leave, shifts it by a hair. The ship will fly crooked, and the hull will be under strain all night. He also rewrites the last line of the log to hide the time he left.
        </p>
        <Choix
          titre="The second sabotage"
          options={[
            {
              quoi: 'Inspect the ship',
              test: 'Perception DC 13',
              suite: 'On the chart, one star has slipped away from its mark. In the entry log, the last line is badly smeared. A left-handed person drags their hand through the wet ink as they write.',
              rate: 'note a hidden fault.'
            }
          ]}
        />
        <Autrement titre="If the party doesn’t have the chart yet">
          <p>
            Keep the news from Kvatch, but swap the sabotage. Tonight, play the one with the upside-down sign, described under the third return, and save the one with the chart for the next time.
          </p>
        </Autrement>
      </BookSection>

      <BookSection title="Third journey: Black Marsh">
        <p>
          This journey costs three boxes, and the characters are after six panes of ward glass, which will keep the air in around the ship.
        </p>
        <p>
          Black Marsh is the land of the Argonians, a lizard people who can breathe underwater. Its fevers kill outsiders, and even the Empire at the height of its power never held more than the edges. The characters go downriver by boat, then on foot behind a guide, an Argonian fisherman on his way home.
        </p>
        <p>
          He has grown fond of these foreigners who fall into every hole. On the first night, green lights drift between the trees, and he says good evening to them. If a character asks him what they are, he looks surprised. “I don’t know. But they are here every night, so I am polite.”
        </p>
        <p>
          Mages of the Synod hid the glass long ago in a stone shelter right next to his village, without telling anyone.
        </p>
        <ALire>
          <p>
            You have been walking in water since yesterday. Your guide was humming, and he has just stopped. He signals for you to get down. Through the reeds you can see the houses of his village, perched on stilts. It is mealtime, and there is no smoke from any of the roofs.
          </p>
          <p>
            Farther on, Argonians sunk deep in the peat are emptying a stone shelter, one basket of mud after another. Soldiers in golden armor watch them from a walkway. An old fisherman slips and goes under. The nearest soldier sighs and throws a stone at him to make him come up faster. Your guide whispers a name.
          </p>
        </ALire>
        <Plan id="act-iii/dawn-of-cyrodiil" cle="marais" />
        <p>
          It is his father’s name. These Thalmor soldiers are after the same panes, and they are using the villagers as forced labor. Two panes are waiting on the walkway, and four are still in the shelter. The walkway is the only dry way between the shelter and the village, and it is also the soldiers’ way out.
        </p>
        <p>
          The glass is meant for Archmage Vaelion Sul and his own flying ship, the Sunbird. With it, that ship will be able to stay longer above the moon and will fire twice during the final battle. The players don’t know this yet.
        </p>

        <BookHeading>Larethil offers a deal</BookHeading>
        <p>
          The three soldiers answer to an officer in a copper mask, which she wears against the insects. Describe her very calm voice, because the players know it. <Pnj slug="justiciar-larethil">Justiciar Larethil</Pnj> led the attack on Fort Breakstone, their prison in scenario 1. She was supposed to eliminate every witness, and those witnesses are standing in front of her. Her failure earned her this swamp. She is exhausted, she has doubts about her orders, and she is no longer willing to die for her superiors. As soon as she sees the party, she stops her soldiers with a gesture.
        </p>
        <p>
          “You.” She takes off her mask to be sure. “I wrote forty pages of reports about you, and look where they got me.” She turns to the fishermen. “Out of there. Go home.” They stare at her, not daring to move, then the old man goes first. “There are six panes. Take three, leave me three, and nobody dies in this mud.”
        </p>
        <p>
          If someone asks why she doesn’t take them all, she points to her men, who haven’t slept in days. If someone asks why she doesn’t leave them all, she hesitates before answering. “I have two sisters in Alinor, and they live on my pay. I can’t go home empty-handed. Make up your minds before the rain comes.”
        </p>
        <p>
          She means it. If the party refuses, the fight begins, as in “Attack at once.” The characters can also act before she sees them, but an enchanted wire strung through the reeds raises the alarm.
        </p>
        <p>
          Two more soldiers come out of the reeds in the second round of combat in either of two cases: the spy Vaelor has known where the bastion is since scenario 10 and the works haven’t moved, or someone told Lucan about Black Marsh.
        </p>
        <Choix
          options={[
            {
              quoi: 'Share the glass',
              suite: 'Larethil keeps her word. The party brings their three panes home without a roll. The ship will be short the other three, and the archmage will have them.'
            },
            {
              quoi: 'Attack at once',
              suite: 'Larethil orders a retreat as soon as she has lost half her Health. Any of her soldiers who can still walk flee with the two panes from the walkway, unless a character blocks their way.'
            },
            {
              quoi: 'Lay an ambush',
              test: 'Stealth DC 14',
              suite: 'The party surprises the soldiers on the walkway with all six panes in their arms. Divide the panes among them. When a soldier goes down, their panes shatter, unless a character nearby gives up a turn to catch them.',
              rate: 'a foot catches the wire and clouds of insects fly up. Everyone takes -2 to Archery, and Larethil offers her deal.'
            },
            {
              quoi: 'Free the fishermen first',
              test: 'Stealth DC 14',
              suite: 'Wuleen, the village elder, understands at a glance. The panes pass from hand to hand underwater, including the two from the walkway, then all the fishermen dive at once. The party finds them farther on in their canoes, with all six panes intact. Larethil contemplates the empty water and calls off her men.',
              rate: 'a foot catches the wire and clouds of insects fly up. Everyone takes -2 to Archery, and Larethil offers her deal.'
            }
          ]}
        />
        <p>
          If Larethil goes free, she will join the archmage’s guard and meet the party again on the moon. If she is taken prisoner, she goes to one of Legate Serena’s cells.
        </p>
        <Autrement titre="If the whole party falls in the fight">
          <p>
            The rain drives Larethil away, and she takes four panes with her. The fishermen pull the wounded out of the water, then dive back in to fetch them the last two panes.
          </p>
        </Autrement>
        <Autrement titre="If Larethil died in an earlier scenario">
          <p>Another officer takes her place, with the same stats and the same offer.</p>
        </Autrement>

        <BookHeading>The village tree knows their names</BookHeading>
        <p>
          Once the soldiers are gone, the guide insists on introducing the characters to the village tree. It is a Hist, far older than the houses. Argonian children lick its sap when they hatch, and the villagers say the tree has spoken to them ever since.
        </p>
        <p>
          The guide presses his palm to the bark, closes his eyes, and recites the characters’ real names. None of them had told him. “It says that where you are going, there are no trees. It feels very sorry for you.”
        </p>
        <p>
          He leaves his hand where it is. “You may ask it something. Only one thing, it is slow.” The tree’s answer comes a little sideways. In the place where the ship is being built, it says, a smiling man holds his pen in the wrong hand. If Lucan has already been exposed, the tree only asks the characters to come back and tell it about the moon.
        </p>

        <BookHeading>Wuleen fears for her village</BookHeading>
        <p>
          If Larethil left without any glass or after a fight, the elder Wuleen catches the last character in line by the sleeve.
        </p>
        <p>
          “They will come back. You will be gone. So they will burn what they find, and what they find will be us.”
        </p>
        <Choix
          options={[
            {
              quoi: 'Move the village',
              prix: '1 box',
              suite: 'The houses are taken down plank by plank, to be rebuilt deep in the marsh. Ask each player what their character is carrying. Afterward Wuleen lends her canoes, which transport the glass without a roll.'
            },
            {
              quoi: 'Leave right away',
              suite: 'The High Elves will burn down the village, and the guide will bring the party the news on the eve of takeoff.'
            }
          ]}
        />

        <BookHeading>Getting the panes home in one piece</BookHeading>
        <p>
          The glass travels safely after a deal with Larethil or aboard the canoes. Otherwise it has to be carried on people’s backs, through the mud, all the way to the boat. This is a group roll, Survival or Athletics DC 14, and half the characters must succeed. The Dark Elf envoy Vedran Relas, if he is an ally, lends some marsh ferrymen, for +2. If the roll fails, one pane cracks.
        </p>
        <RuleBox title="How many panes the party brings back" label="Rule">
          <ul>
            <li><strong>Six intact panes.</strong> No problem.</li>
            <li><strong>Fewer than six, or a cracked pane.</strong> The ship suffers a fault, just one in all.</li>
            <li><strong>At least one pane in Thalmor hands.</strong> The archmage’s ship will fire twice in scenario 14 instead of once.</li>
            <li><strong>No panes.</strong> Calara melts down the windows of her greenhouse. On top of the fault, the air lantern in scenario 13 will start with one segment fewer.</li>
          </ul>
        </RuleBox>
      </BookSection>

      <BookSection title="Third return to the bastion">
        <p>
          All the parts are here, and only a few chalk marks are left. As the new moon approaches, the Numidium’s halts get shorter every night. Caeso takes the characters up onto the courtyard wall to show them the horizon.
        </p>
        <p>
          “That glow, over there, right at the edge. You couldn’t see it last week.” He has brought blankets, and he hands one to each of them without taking his eyes off the glow.
        </p>
        <p>
          Lucan has had a whole week. Of the magical signs painted on the hull against the cold of the Void, he has repainted one upside down. He has also watered down the tonic that is supposed to keep the mages awake for the entire crossing.
        </p>
        <Choix
          titre="The third sabotage"
          options={[
            {
              quoi: 'Inspect the ship',
              test: 'Perception DC 14',
              suite: 'One of the signs is upside down, and the tonic tastes like plain water. The brushstrokes start from the right, as they would in a left-hander’s hand. If Calara is an ally, her students help check the signs, for +2.',
              rate: 'note a single hidden fault for both acts of sabotage.'
            }
          ]}
        />
        <p>
          Give one last clue to players who are still searching. Lucan comes to help them unload, all smiles. A worker throws him a rope, and he catches it with his left hand.
        </p>
      </BookSection>

      <BookSection title="When the players accuse someone">
        <p>
          Play this scene as soon as the players think they have their traitor. If they accuse nobody, skip it, and Helvion will figure it all out during takeoff, in scenario 12.
        </p>
        <p>
          They may set a trap. If they stand watch near the ship, Lucan eventually turns up and is caught with a pot of paint in his left hand. If they have everyone write something, Lucan carefully uses his right hand, and none of the samples looks like the forged letter. But he also corrects the spelling on the crate labels, to the amusement of the whole crew, and those corrections slant to the left. So his own sample doesn’t match his own labels.
        </p>
        <p>
          A witness can also recognize him. In scenario 8, the clerk Tullus was selling lists of names to a stranger who corrected the mistakes in them, and that stranger was Lucan. If the party sends for Tullus, he picks him out at once.
        </p>
        <Choix
          titre="Who the players accuse"
          options={[
            {
              quoi: 'Accuse Helvion',
              prix: '1 box',
              suite: 'Red with anger, he puts down his tools, and all work stops. In the end he confesses to something else. Twelve years ago, he approved a mine pump without inspecting it, and it killed two men. Since then he has checked everything, at night, because he is ashamed that he needs to. In return for an apology, he mentions that someone has been putting his tools away the wrong way around for ten days.'
            },
            {
              quoi: 'Accuse Silene',
              prix: '1 box',
              suite: 'She laughs very loudly, then gets angry, because the entire dry dock now knows that someone is looking for a traitor. In return for an apology, she shares her lead: Caeso’s letters are being opened and resealed, and Lucan is the one who receives the mail.'
            },
            {
              quoi: 'Accuse Lucan',
              suite: 'His drawer still holds the wax he used for the fake seals. If Caeso is warned before the confrontation, he has the dry dock locked. Otherwise, Lucan may get away.'
            }
          ]}
        />

        <BookHeading>Lucan confesses everything</BookHeading>
        <p>
          Faced with the evidence, Lucan puts down his pen and doesn’t deny it. Caeso, who hired him by the book, would still like it to be a mistake.
        </p>
        <p>
          “I wrote to Skingrad to check your references. I even wrote twice.”
        </p>
        <p>
          “I know. I was opening your mail, so I wrote back.” Lucan looks truly embarrassed. “Both times. I’m sorry, Caeso.”
        </p>
        <p>
          Then he turns to the characters, hoping that one of them will take his side. “My parents watched the Imperial City burn. The Empire had fought to the bitter end, and it was very proud of that. If we surrender tomorrow, there’ll be a different flag on the tower, and people will go to market. Haven’t you ever thought about it?”
        </p>
        <p>
          Let the players answer him. When they have finished, Caeso takes out the list from the town on the Gold Coast and lays it in front of Lucan. The same names appear in both columns. “They didn’t fight back. They were asleep.”
        </p>
        <p>
          The giant crushes the towns that surrender too. The spy knew, and he never told Lucan, who reads the list all the way down, goes back to the top, and asks if he may sit.
        </p>
        <Autrement titre="If the players expose Lucan before the first return">
          <p>
            Caeso doesn’t have his list yet, only two letters from the town, one asking for coffins and the other for spring seed. The signatures are the same. He lays them in front of Lucan in the same way.
          </p>
        </Autrement>

        <BookHeading>Lucan tries to escape</BookHeading>
        <p>
          Lucan surrenders if the dry dock is locked and someone talks to him before striking. Otherwise he makes for the stairs at the far end by way of the scaffolding, which takes him three rounds, and the characters must catch him, fight him, or cut him off. When he reaches 0 Health, whoever struck the last blow decides whether he is dead or knocked out.
        </p>
        <p>
          Warn any characters who use magic that the heart is very close. A spell that misses Lucan punctures a copper pipe, and the steam deals 1d6 damage to everyone nearby.
        </p>
        <RuleBox title="What becomes of Lucan" label="For the GM">
          <p>
            <strong>Prisoner.</strong> He is kept under guard next to the common room. He shows Helvion what he sabotaged, and Helvion repairs one fault of the party’s choice. His papers reveal the existence of the Sunbird and the archmage’s coming voyage. The party therefore brings along cables to block his way, which is worth a one-round lead in scenario 14.
          </p>
          <p>
            <strong>Dead.</strong> His papers, found in his room, also reveal the archmage’s ship. Nobody knows where the sabotage was, so nothing is repaired, and the party doesn’t get the one-round lead.
          </p>
          <p>
            <strong>Escaped.</strong> He burned everything before he left, and the party learns nothing. He will turn up in the epilogue under a false name, a model employee behind a counter.
          </p>
        </RuleBox>
        <Choix
          titre="If Lucan is taken alive"
          options={[
            {
              quoi: 'Make him talk',
              test: 'Speech DC 15',
              suite: 'He describes the archmage’s ship and says when it will leave: the same evening as the Hope, a few hours later.',
              rate: 'he recites a sentence he has learned by heart, “The sky does not wait for empires,” the motto the archmage adds at the bottom of his orders.'
            }
          ]}
        />
        <p>
          Either way, one question is eating at him, and in the end he puts it to the characters. “Me, I’d have burned this ship one night when there was nobody in it. He wouldn’t let me. He wants you to get up there. It’s you coming back that he doesn’t want. Do you know why?”
        </p>
        <p>
          If Lucan is dead, the spy’s order is among his papers. “Burn nothing. They must arrive. They must not return.”
        </p>
        <p>
          When Irius hears about it, he sits down on a crate. “What if the archmage wants the machine too?” He has guessed right, but no proof will turn up before the moon.
        </p>
      </BookSection>

      <BookSection title="Irius risks his life in the final test">
        <p>
          All three parts are in place, and the heart has to be run at full power while there is still time for repairs. The whole crew comes to watch, even the cook. Irius has been waiting for this day for twenty years, and he has put on a clean shirt. Ask the players where their characters are standing, and whether one of them wants to pull the lever with him.
        </p>
        <p>
          The ship lifts on its chains so gently that the workers applaud. A minute later, a pipe bursts above the clamp. The ring springs open, and searing white light pours out of it. Irius, who is closest, grabs it and forces it shut with all his strength. If he lets go, the whole dry dock will go up in flames.
        </p>
        <p>
          “Stay back! It’s all right, I’ve got it. I’ve got it. Helvion, how long until it locks? No, don’t tell me.”
        </p>
        <p>
          Tell the players the choices and what they cost. The party can only try one. Count to ten out loud, then demand an answer.
        </p>
        <Choix
          options={[
            {
              quoi: 'Take his place',
              test: 'Athletics DC 14',
              suite: 'The character pushes Irius aside and holds the clamp until it clicks. The character, Irius, and the ship are all unharmed.',
              rate: 'if they miss by 1 to 4 points, the character gets there a little late. Irius survives, but his burned hands will shake every time the ship jolts. If they miss by 5 points or more, the heat drives them back. Irius holds on alone until the click, and it kills him.'
            },
            {
              quoi: 'Step between him and the light',
              prix: '2d6 damage',
              suite: 'The character takes the burn for him until the click. Irius is unharmed.'
            },
            {
              quoi: 'Pull the shutoff lever',
              prix: '1 fault',
              suite: 'The heart goes out, and the ship drops onto its chains with its full weight and buckles. Irius is unharmed.'
            },
            {
              quoi: 'Do nothing',
              suite: 'Irius holds on until the click, and it kills him.'
            }
          ]}
        />
        <p>
          For any other idea, such as a frost spell or a chain around the clamp, use “Take his place” with a skill that fits.
        </p>
        <Autrement titre="If the party deceived Calara in scenario 8">
          <p>
            In that case the players rigged her test to make her think the shard was weak, and the safeguards she planned are too light. “Take his place” goes up to DC 16. Tonight Calara realizes where the error came from. She looks at the characters for a long time, then goes off to redo her calculations without asking for an explanation. She will remember it in the epilogue.
          </p>
        </Autrement>
        <Autrement titre="If Irius dies">
          <p>
            Play a short wake in the dry dock. Irius always thanked the workers, so they file past him one by one, and each of them thanks him for something. Ask the players if their characters want to do the same. Calara gathers up his notebooks and becomes the party’s scholar.
          </p>
        </Autrement>
      </BookSection>

      <Adversaires
        liste={[
          { nom: 'Tomb Guardian', nombre: 'one per character', sante: 14, garde: 12, attaque: 14, degats: '1d8', note: 'Found at Vilverin and in the library. A Restoration spell deals it an extra 1d6 damage. At Vilverin, it won’t go past the arch. In the library, it won’t go past the counter.' },
          { nom: 'Thalmor Soldier', nombre: '3 in Black Marsh, sometimes 2 more in the second round', sante: 12, garde: 12, attaque: 13, degats: '1d8', note: 'Targets whoever is carrying the panes. If the clerk Tullus sold false names on the party’s behalf in scenario 8, there are 2 at the start, and only one more arrives.' },
          { nom: 'Justiciar Larethil', sante: 22, garde: 14, attaque: 14, degats: '1d8', note: 'In Black Marsh. Two attacks per round. Falls back when she is down to 11 Health.' },
          { nom: 'Lucan Meroval', sante: 10, garde: 12, attaque: 12, degats: '1d6', note: 'In the dry dock. Tries to reach the stairs rather than fight.' }
        ]}
      />

      <BookSection title="The last evening before departure">
        <p>
          The way to Masser opens tomorrow evening, when the small moon passes in front of the big one. Set aside half an hour for tonight. The danger can wait until tomorrow, and the characters have time to say goodbye.
        </p>
        <ALire>
          <p>
            For the first time in weeks, nobody is hammering on anything. The workers are sitting on the scaffolding with their legs dangling, passing a bottle around. The Hope is floating a foot off the ground. This morning they took off its chains, and it didn’t fall. Its blue light moves softly on the walls.
          </p>
          <p>
            On the far wall, under the two painted moons, there is only one chalk mark left. Boots come down the stairs. They belong to a gray-haired woman in a traveling cloak, and the soldiers on guard jump to their feet.
          </p>
        </ALire>
        <p>
          <Pnj slug="legate-serena-aquilios">Legate Serena Aquilios</Pnj>, commander of the Imperial army in the region, has come to give the order to depart in person. She is here even if the players turned down her help in scenario 8, because this ship is the Empire’s last hope. She has been in the saddle all day, and she stays on her feet.
        </p>
        <p>
          “The giant is marching on the Imperial City. I’ve sent archers, siege engines, mages, and I haven’t so much as scratched the metal. It stops when the big moon shows itself. In three days, it won’t show itself anymore. You leave tomorrow evening, you wake up that machine, and you come back.”
        </p>
        <p>
          “And if the Thalmor go too?” asks Calara, her hand resting on the shard’s casket.
        </p>
        <p>
          “Then get there first.” Serena looks at the ship. She would like to say something kind to the characters, and she isn’t used to it. “Do you have enough blankets?”
        </p>

        <BookHeading>Who goes with the party</BookHeading>
        <p>
          Caeso calls the roll of travelers. The characters come first, one by one. Let each player answer in their own way. Helvion answers with a grunt. For Silene, Caeso only says “the lady,” because she has forbidden him to write down her name. Calara is bringing her three students, Aude, Corvus, and Tiberius, whose magic will carry the ship along with the heart. <Pnj slug="redoran-envoy-vedran-relas">Vedran Relas</Pnj>, the envoy of the Dark Elves, also comes aboard if he is still an ally.
        </p>
        <p>
          Irius is last on the list. Caeso reads out his name even if he died during the test. If so, leave a silence. It is Helvion who answers “present.”
        </p>

        <BookHeading>Who each of them says goodbye to</BookHeading>
        <p>
          Each player chooses someone to say goodbye to, such as the bastion’s cook, or a distant relative their character writes to. A few sentences are enough. If Livia is at the bastion, she offers to carry all the letters herself.
        </p>
        <p>
          The former mercenaries Tomas and Linneve, or whichever of them survived, bring a sack of apples for the trip if the party took them in at the stables.
        </p>
        <p>
          <Pnj slug="sergeant-dalia-cassia">Sergeant Dalia Cassia</Pnj> comes last. She was protecting the wounded at Fort Breakstone on the night of the escape, and Caeso has put her in charge of guarding the bastion. She walks up to the character she knows best with a sheet of paper and a quill, and looks mostly at the paper.
        </p>
        <p>
          “I’ll hold the door until you’re back. I’ve got enough food for the whole winter. I’d just need a name. Someone to write to, if it comes to that.” She holds out the quill. “I won’t send anything until I’m sure.”
        </p>
        <p>
          The player answers, and the session ends there. Scenario 12 picks up late the next afternoon, when the courtyard doors are opened above the ship and the storm comes into the dry dock.
        </p>
        <Autrement titre="If the army clock is full">
          <p>
            Enemy campfires surround the bastion, and Serena came in through the secret passage, muddy to the knees. Leave out the campfires if the fleet went to attack Alinor.
          </p>
        </Autrement>
        <Autrement titre="If the party left the marsh village unprotected">
          <p>
            The Argonian guide arrives in the middle of the goodbyes. The soldiers have burned every house. He tells the story without raising his voice, then asks to see the glass, and whether it was at least of some use.
          </p>
        </Autrement>
        <Autrement titre="If Dalia is dead">
          <p>Corporal Tarn, who has filled her post since the battle of Anvil, brings the paper and the quill.</p>
        </Autrement>
      </BookSection>

      <BookSection title="What to write down for later">
        <p>
          Each character gains +1 in a skill they used during this scenario. Write down the ship’s Hull and the number of hidden faults for the start of scenario 12, then check the lines that apply to your game.
        </p>
        <Bilan
          lignes={[
            { fait: 'The clock is full and the fleet did not attack Alinor.', change: 'The enemy army besieges the bastion and shoots during takeoff. The deck roll goes up to DC 15.', quand: 'Scenario 12' },
            { fait: 'Some sabotage went unnoticed.', change: 'Each instance costs 1 point of Hull, revealed when the heart is lit.', quand: 'Scenario 12' },
            { fait: 'Lucan is a prisoner.', change: 'One fault is repaired. The party expects to see Archmage Vaelion on the moon, and their cables will give them a one-round lead.', quand: 'Scenarios 13 and 14' },
            { fait: 'Lucan is dead.', change: 'The party knows about the archmage’s ship from his papers, without the one-round lead.', quand: 'Scenario 14' },
            { fait: 'Lucan escaped.', change: 'The party doesn’t know that the archmage has a ship. Lucan starts a new life under a false name.', quand: 'Scenarios 14 and 15' },
            { fait: 'The traitor was never exposed.', change: 'At takeoff, Helvion notices that Lucan inspected every one of the damaged parts, too late to repair them.', quand: 'Scenario 12' },
            { fait: 'A character told the truth to the ghost in the library.', change: 'They get +2 on a Composure roll, once only, whenever they choose. Keep all the answers, even the lies, for the epilogue.', quand: 'Scenarios 13 to 15' },
            { fait: 'The star chart is torn.', change: 'Holding the helm midway through the crossing goes from DC 14 to DC 16.', quand: 'Scenario 12' },
            { fait: 'The Thalmor got away with some ward glass.', change: 'The archmage’s ship will fire twice instead of once.', quand: 'Scenario 14' },
            { fait: 'The party came home without a single pane.', change: 'Their air lantern starts with one segment fewer.', quand: 'Scenario 13' },
            { fait: 'The marsh village was left unprotected.', change: 'The High Elves burned it, and the guide comes to the bastion with the news.', quand: 'Last evening' },
            { fait: 'Larethil is alive and free.', change: 'She will be on the moon, in the archmage’s guard, and the party can try to win her over.', quand: 'Scenario 14' },
            { fait: 'Irius is alive.', change: 'He guides the ship and will help the party understand the price of the machine. Note whether his hands are burned.', quand: 'Scenarios 12 to 15' },
            { fait: 'Irius is dead.', change: 'Calara reads his notebooks aloud and fills his role as the scholar.', quand: 'Scenarios 12 to 15' }
          ]}
        />
      </BookSection>
    </ScenarioPage>
  )
}
