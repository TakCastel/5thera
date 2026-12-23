import Link from 'next/link'
import { BookPage } from '@/components/BookPage'
import { BookSection } from '@/components/BookSection'
import { RuleBox } from '@/components/RuleBox'

export const metadata = { title: 'Skills' }

interface Competence {
  nom: string
  usage: string
  exemple: string
}

const MARTIALES: readonly Competence[] = [
  {
    nom: 'Melee Combat',
    usage: 'Swords, axes, daggers, and fists.',
    exemple: 'Hit an enemy (DC: its Guard). Disarm a drunk without hurting him (DC 12).'
  },
  {
    nom: 'Archery',
    usage: 'Bows, crossbows, slings, and javelins.',
    exemple: 'Hit an enemy from a distance (DC: its Guard). Cut a rope with an arrow (DC 15).'
  },
  {
    nom: 'Defense',
    usage: 'Parrying, using a shield, and wearing heavy armor without being slowed down.',
    exemple: 'Parry a blow (DC: the enemy’s Attack). Hold a door while the others get away (DC 12).'
  },
  {
    nom: 'Athletics',
    usage: 'Running, climbing, swimming, and raw strength. Also used to dodge if you aren’t wearing heavy armor.',
    exemple: 'Climb a damp wall (DC 10). Cross a river in flood (DC 13).'
  },
  {
    nom: 'Survival',
    usage: 'Finding your way, hunting, tracking, and nights outdoors. Also used for bandages and potions.',
    exemple: 'Find a spring in dry hills (DC 10). Get a friend back up from 0 Health (DC 10).'
  }
]

const DISCRETES: readonly Competence[] = [
  {
    nom: 'Stealth',
    usage: 'Hiding, moving silently, blending into a crowd, attacking by surprise.',
    exemple: 'Get around a distracted guard (DC 10) or a guard who is looking for you (DC 13).'
  },
  {
    nom: 'Lockpicking',
    usage: 'Locks you have no key to, traps, and mechanisms.',
    exemple: 'Open a merchant’s strongbox (DC 10). Quietly jam a castle gate (DC 14).'
  },
  {
    nom: 'Pickpocket',
    usage: 'Emptying a pocket, hiding something up your sleeve, swapping two papers under their owner’s nose.',
    exemple: 'Steal a key from a guard’s belt (DC 12). Put it back without him knowing (DC 14).'
  },
  {
    nom: 'Speech',
    usage: 'Persuading, lying, threatening, haggling, giving orders.',
    exemple: 'Get a better price at the market (DC 10). Rally fleeing soldiers (DC 13).'
  },
  {
    nom: 'Perception',
    usage: 'Spotting a detail, a lie, or an ambush, searching a room, being the first to react.',
    exemple: 'Act before the enemies in a fight (DC 12). Notice a trapped flagstone (DC 12).'
  }
]

const MAGIQUES: readonly Competence[] = [
  {
    nom: 'Destruction',
    usage: 'Fire, ice, and lightning, used on an enemy or an object.',
    exemple: 'Hit an enemy (DC: its Guard). Free a chain that is frozen in ice (DC 10).'
  },
  {
    nom: 'Restoration',
    usage: 'Injuries, poisons, and fighting the undead.',
    exemple: 'Restore Health with a spell (DC 10). Treat a Wound during a safe night (DC 12, no Magicka).'
  },
  {
    nom: 'Illusion',
    usage: 'Mirages, false sounds, calm, fear, and invisibility.',
    exemple: 'Muffle your footsteps (DC 10). Cross a courtyard while invisible (DC 15).'
  },
  {
    nom: 'Conjuration',
    usage: 'Calling a weapon or a creature from Oblivion, the world of the Daedra, then sending it back. Also used to raise the dead.',
    exemple: 'Make a dagger appear in your empty hand (DC 10).'
  },
  {
    nom: 'Alteration',
    usage: 'Light, skin as hard as wood, moving objects from a distance, and opening locks without tools.',
    exemple: 'Pull a set of keys to your hand (DC 10). Walk on water (DC 15).'
  }
]

function Tableau({ liste }: { liste: readonly Competence[] }) {
  return (
    <div className="table-wrap">
      <table className="stat-table">
        <thead>
          <tr>
            <th>Skill</th>
            <th>What it’s for</th>
            <th>Sample rolls</th>
          </tr>
        </thead>
        <tbody>
          {liste.map((c) => (
            <tr key={c.nom}>
              <td>
                <strong>{c.nom}</strong>
              </td>
              <td>{c.usage}</td>
              <td>{c.exemple}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default function Page() {
  return (
    <BookPage>
      <h1 className="page-title">Skills</h1>

      <BookSection>
        <p>
          In Tamriel, anything can be learned: swordplay, lying, even the art of kindling a flame in your bare hand. In the game, these talents come down to fifteen skills, each with its own level. Here is what a +2 and a 0 are worth when you have to leave an inn in a hurry.
        </p>
        <RuleBox label="Example" title="Two ways to leave an inn">
          <p>
            Nadia plays Iszara, a warrior. Chloe plays Oriane, a mage. Soldiers are coming up the stairs of the inn, and the window is the only way out.
          </p>
          <p>
            “I climb down the wall,” says Nadia. It has been raining, and the stone is slippery. The GM asks for Athletics, DC 10. Iszara has +2 and the die shows 9. That makes 11, and she reaches the ground without a scratch.
          </p>
          <p>“Me, I jump,” says Chloe. “What’s my Athletics? Oh. Zero.”</p>
          <p>
            It’s DC 10 for her too, and she rolls 7. She is 3 points short, so she succeeds at a cost, with a minor complication.
          </p>
          <p>“You land on something soft,” says the GM. “You’re not hurt. The smell, though, is going to be with you for a while.”</p>
        </RuleBox>
        <p>
          The die, the DC, and success at a cost are explained in <Link href="/regles">the rules</Link>. A beginning character has three skills at +4, three at +2, and nine at 0.
        </p>
        <div className="table-wrap">
          <table className="stat-table">
            <thead>
              <tr>
                <th>Level</th>
                <th>What it means</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>0</td>
                <td>You never learned</td>
              </tr>
              <tr>
                <td>+2</td>
                <td>You have a good grounding</td>
              </tr>
              <tr>
                <td>+4</td>
                <td>It’s your trade, and you’re well paid for it</td>
              </tr>
              <tr>
                <td>+6</td>
                <td>You’re known all over the country</td>
              </tr>
              <tr>
                <td>+8</td>
                <td>You’re among the best in Tamriel</td>
              </tr>
              <tr>
                <td>+10</td>
                <td>You’re a legend, even beyond Tamriel</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          You can try anything, even at 0, except spells, which require at least +1 in their school. Bandages and stitches aren’t spells, so anyone can attempt them with Restoration.
        </p>
      </BookSection>

      <BookSection title="Combat and the outdoors">
        <p>
          These are the skills of warriors and travelers. Two words in the table come from combat: an enemy’s <strong>Guard</strong> is the DC to hit it, and its <strong>Attack</strong> is the DC to avoid its blows.
        </p>
        <Tableau liste={MARTIALES} />
        <p>
          Have at least one tracker in the party, someone with Survival, because you’ll often be sleeping outdoors.
        </p>
        <RuleBox label="Example" title="A fire in the rain">
          <p>“You’re soaked,” says the GM. “All the wood is wet, and Dro’zhan smells like a wet dog.”</p>
          <p>“Cat,” Bastien corrects him.</p>
          <p>
            “I look for a dead stump and take the dry wood from the inside,” says Nadia. It’s a good idea, and the GM asks for Survival, DC 12. Iszara has +4. The die shows 11, which makes 15, and they sleep warm.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Cunning and conversation">
        <p>
          These are the skills of thieves, spies, and ambassadors. If you can’t decide, choose Perception, which is useful in every session and right from the start of every fight. Think about having a smooth talker too, someone with Speech.
        </p>
        <Tableau liste={DISCRETES} />
        <RuleBox label="Example" title="The innkeeper has no rooms left">
          <p>“We’re full,” says the innkeeper without looking up. “Try the next village.”</p>
          <p>“Is he lying?” asks Bastien.</p>
          <p>
            That’s a job for Perception. The DC is 10 + the liar’s Speech, and the innkeeper has +2, so the total to reach is 12. Dro’zhan has +4 and the die shows 10. That makes 14, a success.
          </p>
          <p>
            “Behind him, there are six keys hanging on the wall,” says the GM. “And he’s looking at your ears. He doesn’t rent to Khajiit.”
          </p>
          <p>“Dro’zhan takes a seat at the bar,” says Bastien. “He’s got all night.”</p>
        </RuleBox>
      </BookSection>

      <BookSection title="Schools of magic">
        <p>
          There are five schools of magic, and each one is a separate skill. A single school can be enough, as it is for soldiers who have learned only Restoration, to look after their comrades. The party needs at least one healer in any case.
        </p>
        <Tableau liste={MAGIQUES} />
        <RuleBox label="Example" title="The keys are on the other side of the bars">
          <p>“I make the keys fly over to me,” says Bastien.</p>
          <p>“With what? You have 0 in Alteration,” the GM replies. “You hold out your hand, and the keys look at you.”</p>
          <p>
            Oriane does have +4 in Alteration. The DC is 10. Chloe rolls 9, plus 4, which makes 13, and the bunch of keys sails across the room.
          </p>
          <p>“I almost had it,” says Bastien.</p>
        </RuleBox>
        <p>
          Casting a spell costs Magicka, and you only have so much. The costs and more examples are on the <Link href="/regles/magie">Magic</Link> page.
        </p>
      </BookSection>

      <BookSection title="Lore">
        <p>
          Lore is your character’s favorite subject, learned on the job, from family, or in books. They have +4 in that field and 0 in the others. Choose it from this list, or make up your own if the GM agrees.
        </p>
        <ul>
          <li>the Dwemer, a vanished people of inventors whose ruins are full of machines</li>
          <li>Imperial politics</li>
          <li>the Daedra, the powerful and dangerous beings of Oblivion</li>
          <li>the sky and the stars</li>
          <li>trade</li>
          <li>war</li>
          <li>religion</li>
          <li>the ruins of the Ayleids, ancient elves of Cyrodiil</li>
          <li>the sea and ships</li>
          <li>plants and poisons</li>
          <li>laws and prisons</li>
          <li>elven history</li>
        </ul>
        <p>
          When you come across an old text, a strange object, or a machine from your field, the GM tells you the essentials without a roll. The die is for learning more.
        </p>
        <RuleBox label="Example" title="A door that breathes">
          <p>
            Deep in a ruin, a metal door blocks the way. It’s warm to the touch, and air is blowing out from under it. Dro’zhan, the thief played by Bastien, knows about its builders, the Dwemer.
          </p>
          <p>“No need to roll,” the GM tells Bastien. “This door runs on steam, and the steam is still coming through.”</p>
          <p>“After almost four thousand years? Okay. How do I open it?”</p>
          <p>
            Now he’s asking for more, so he rolls the die. The DC is 12, and he rolls 10, plus 4, which makes 14. The GM points to a corner of the table. “There are three valves. It’s the one in the middle. The other two, don’t touch.”
          </p>
          <p>“What happens with the other two?” asks Chloe.</p>
        </RuleBox>
        <RuleBox label="Rule" title="When a Lore roll fails">
          <p>
            This rule is for the GM. A clue the story can’t do without is always given, even after a failure. The failure only adds a complication, for example:
          </p>
          <ul>
            <li>the text took hours to read;</li>
            <li>the character consulted a bookseller, and that bookseller is going to tell the whole neighborhood;</li>
            <li>part of the clue is wrong, and you warn the players that there’s a mistake in it, to give them a chance to find it.</li>
          </ul>
        </RuleBox>
      </BookSection>

      <BookSection title="Composure">
        <p>
          A dead man gets up, a demon calls someone by name, and even an old soldier can panic. When that happens, the GM asks for a Composure test and announces a DC.
        </p>
        <p>
          Composure comes on top of the fifteen skills, and you have nothing to choose. It is equal to your Perception or your best school of magic, whichever is higher, and the character builder works it out for you.
        </p>
        <ul>
          <li><strong>Success:</strong> your character holds firm.</li>
          <li><strong>Failure, even by one point:</strong> they are in shock, with -2 to all their rolls. A second scare doesn’t make this penalty any worse.</li>
          <li><strong>To snap them out of it:</strong> another character talks to them, which takes that character’s action in the middle of a fight. At the table, that character’s player says out loud something that matters to the frightened character, and the -2 goes away without a roll.</li>
          <li><strong>Without help:</strong> the -2 goes away after ten minutes of rest, once the danger has passed.</li>
        </ul>
        <p>
          Your character remains yours, even when terrified, and you choose what their fear looks like.
        </p>
        <RuleBox label="Example" title="The dead man in the crypt">
          <p>
            “The lid of the tomb slides open,” says the GM. “A hand comes out, then a shoulder. He’s still wearing his helmet. Composure, everyone, DC 12.”
          </p>
          <p>
            Bastien and Chloe succeed. Nadia rolls 6 and adds the +2 from her Perception, which makes 8. That’s a failure, and Iszara has -2 to all her rolls.
          </p>
          <p>“What does she do when she’s scared?” asks the GM.</p>
          <p>“She laughs,” says Nadia. “She’s laughing and she can’t stop.”</p>
          <p>
            Bastien could shoot the dead man. He spends his action another way. “Dro’zhan grabs her by the shoulders and tells her: Look at me. Your daughter’s waiting for you, and you promised her you’d come home.”
          </p>
          <p>
            Nadia had mentioned that daughter only once, on the first evening. The GM lets a moment go by, then takes away the -2. “The dead man’s on his feet now. Whose turn is it?”
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Which skill do I roll?">
        <p>This table covers the cases that come up most often.</p>
        <div className="table-wrap">
          <table className="stat-table">
            <thead>
              <tr>
                <th>You want to</th>
                <th>Skill</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Lie, bluff, give an order</td>
                <td>Speech</td>
              </tr>
              <tr>
                <td>Know if someone is lying to you</td>
                <td>Perception, against 10 + the liar’s Speech</td>
              </tr>
              <tr>
                <td>Read an ancient text, recognize a symbol</td>
                <td>Lore</td>
              </tr>
              <tr>
                <td>Disarm a trap</td>
                <td>Perception to see it, Lockpicking to stop it</td>
              </tr>
              <tr>
                <td>Treat someone without magic</td>
                <td>Survival or Restoration to get a friend back up from 0 Health, Restoration only for a Wound</td>
              </tr>
              <tr>
                <td>Break down a door, carry an injured person</td>
                <td>Athletics</td>
              </tr>
              <tr>
                <td>Resist fear</td>
                <td>Composure</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          If two skills would work, the player chooses which one to use, and the GM adjusts the DC and the consequences.
        </p>
        <RuleBox label="Example" title="One door and two ideas">
          <p>“The door is locked,” says the GM. “And you can hear boots on the floor below.”</p>
          <p>“I break it down,” says Nadia.</p>
          <p>“I pick it,” says Bastien at the same time.</p>
          <p>
            The GM tells them what each idea will cost. “With Athletics, you’re out right away, but the whole corridor hears you. With Lockpicking, nobody hears a thing, but it’s slow, and the boots are coming up.”
          </p>
          <p>“How many boots?” asks Chloe.</p>
          <p>“A lot.”</p>
          <p>“Nadia, break down the door.”</p>
        </RuleBox>
      </BookSection>
    </BookPage>
  )
}
