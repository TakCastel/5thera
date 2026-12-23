import Link from 'next/link'
import { BookHeading } from '@/components/BookHeading'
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
    usage: 'Attack with a sword, an axe, a dagger, or bare hands.',
    exemple: 'Hit an opponent (DC: their Guard). Disarm a drunk without hurting him (DC 12).'
  },
  {
    nom: 'Archery',
    usage: 'Attack with a bow, a crossbow, a sling, or a javelin.',
    exemple: 'Hit an opponent from a distance (DC: their Guard). Cut a rope with an arrow (DC 15).'
  },
  {
    nom: 'Defense',
    usage: 'Parry a blow, use a shield for cover, wear heavy armor without being hampered by it.',
    exemple: 'Parry a blow (DC: the opponent’s Attack). Hold a door while the party escapes (DC 12).'
  },
  {
    nom: 'Athletics',
    usage: 'Run, climb, swim, lift a heavy load. Also used to dodge, except in heavy armor.',
    exemple: 'Climb a damp wall (DC 10). Cross a flooded river (DC 13).'
  },
  {
    nom: 'Survival',
    usage: 'Find your way, hunt, follow tracks, and make camp. Also used to apply a bandage and brew a potion.',
    exemple: 'Find a spring in dry hills (DC 10). Get a character who has dropped to 0 Health back up (DC 10).'
  }
]

const DISCRETES: readonly Competence[] = [
  {
    nom: 'Stealth',
    usage: 'Hide, move silently, blend into a crowd, attack by surprise.',
    exemple: 'Slip past a guard who is distracted (DC 10) or one who is looking for you (DC 13).'
  },
  {
    nom: 'Lockpicking',
    usage: 'Open a lock without a key, disarm a trap, tamper with a mechanism.',
    exemple: 'Open a merchant’s strongbox (DC 10). Jam a castle’s portcullis without being noticed (DC 14).'
  },
  {
    nom: 'Pickpocket',
    usage: 'Empty a pocket, hide an object up your sleeve, swap two documents without their owner noticing.',
    exemple: 'Steal a key from a guard’s belt (DC 12). Put it back without the guard noticing (DC 14).'
  },
  {
    nom: 'Speech',
    usage: 'Persuade, lie, intimidate, haggle, command.',
    exemple: 'Get a better price at the market (DC 10). Rally fleeing soldiers (DC 13).'
  },
  {
    nom: 'Perception',
    usage: 'Notice a detail, a lie, or an ambush, search a room, be the first to react.',
    exemple: 'Act before the opponents at the start of a fight (DC 12). Spot a trapped floor slab (DC 12).'
  }
]

const MAGIQUES: readonly Competence[] = [
  {
    nom: 'Destruction',
    usage: 'Produce fire, ice, or lightning, against an opponent or an object.',
    exemple: 'Hit an opponent (DC: their Guard). Free a chain that is frozen in ice (DC 10).'
  },
  {
    nom: 'Restoration',
    usage: 'Treat injuries and poisons, fight the undead.',
    exemple: 'Restore Health with a spell (DC 10). Heal a Wound during a safe night (DC 12, no Magicka spent).'
  },
  {
    nom: 'Illusion',
    usage: 'Create mirages and false sounds, calm or frighten people, make someone invisible.',
    exemple: 'Muffle the sound of your footsteps (DC 10). Cross a courtyard while invisible (DC 15).'
  },
  {
    nom: 'Conjuration',
    usage: 'Summon a weapon or a creature from Oblivion, the world of the Daedra, and send it back. Also used to raise the dead.',
    exemple: 'Make a dagger appear in your hand (DC 10).'
  },
  {
    nom: 'Alteration',
    usage: 'Produce light, harden your skin, move an object from a distance, open a lock without tools.',
    exemple: 'Pull a ring of keys into your hand (DC 10). Walk on water (DC 15).'
  }
]

function Tableau({ liste }: { liste: readonly Competence[] }) {
  return (
    <div className="table-wrap">
      <table className="stat-table">
        <thead>
          <tr>
            <th>Skill</th>
            <th>Uses</th>
            <th>Example Rolls</th>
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
          A character’s abilities are divided into fifteen <strong>skills</strong>, arranged in three groups: combat and the outdoors, cunning and speech, and schools of magic. Lore and Composure, described at the end of this page, complete the list.
        </p>
        <p>
          When an action could fail, you roll a twenty-sided die (1d20) and add your character’s <strong>bonus</strong> in the skill chosen by the game master (GM). The total must reach the difficulty class, or DC. <Link href="/regles">The Rules</Link> page explains these rolls in detail.
        </p>

        <BookHeading>Bonuses</BookHeading>
        <p>
          A new character has three skills at +4, three at +2, and nine at 0. The following table shows what these values represent.
        </p>
        <div className="table-wrap">
          <table className="stat-table">
            <thead>
              <tr>
                <th>Bonus</th>
                <th>Level of Ability</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>0</td>
                <td>The character has had no training</td>
              </tr>
              <tr>
                <td>+2</td>
                <td>The character has a solid grasp of the basics</td>
              </tr>
              <tr>
                <td>+4</td>
                <td>The character does this for a living</td>
              </tr>
              <tr>
                <td>+6</td>
                <td>The character is known throughout the country for this skill</td>
              </tr>
              <tr>
                <td>+8</td>
                <td>The character is among the best in Tamriel, the continent where the campaign takes place</td>
              </tr>
              <tr>
                <td>+10</td>
                <td>The character is a legend, even beyond Tamriel</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          A character can use a skill in which they have 0. Spells are the only exception: they require a bonus of at least +1 in the corresponding school of magic. Applying a bandage or stitching up a cut isn’t a spell, so any character can attempt it with Restoration.
        </p>
        <RuleBox label="Example" title="The Inn Window">
          <p>
            Iszara, a warrior, and Oriane, a mage, are escaping from soldiers through the window of an inn. Climbing down the wet wall requires a DC 10 Athletics roll. Iszara has a bonus of +2 and rolls a 9. With a total of 11, she reaches the ground without difficulty.
          </p>
          <p>
            Oriane has 0 in Athletics and rolls a 7. Since she is less than 5 points short, she succeeds with a complication, meaning a minor problem: she lands in a dung heap, and the smell will follow her until the next day.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Combat and the Outdoors">
        <p>
          These skills are useful to warriors, hunters, and travelers. Three terms in the table come from the combat rules. An opponent’s <strong>Guard</strong> is the DC to hit them, and their <strong>Attack</strong> is the DC to avoid their blows. <strong>Health</strong> is the amount of damage someone can take.
        </p>
        <Tableau liste={MARTIALES} />
        <p>
          The party travels a great deal and often sleeps outdoors. At least one character should have a bonus in Survival.
        </p>
        <RuleBox label="Example" title="A Fire in the Rain">
          <p>
            The party is camping in the rain, and all the wood is wet. Iszara looks for a dead stump with dry wood at its core, and the GM calls for a DC 12 Survival roll. She has a bonus of +4 and rolls an 11. With a total of 15, she manages to light a fire.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Cunning and Speech">
        <p>
          These skills are useful to thieves, spies, and diplomats. Perception is valuable to every character, because it also determines who acts first at the start of a fight. The party should also include someone who is good at Speech.
        </p>
        <Tableau liste={DISCRETES} />
        <RuleBox label="Example" title="The Innkeeper’s Lie">
          <p>
            An innkeeper claims that all his rooms are taken, and Dro’zhan, a thief, suspects that he is lying. The DC of Dro’zhan’s Perception roll is equal to 10 + the innkeeper’s Speech bonus of +2, for a DC of 12. Dro’zhan has a bonus of +4 and rolls a 10, for a total of 14.
          </p>
          <p>
            He notices six keys hanging on the wall. Dro’zhan is a Khajiit, one of the cat-folk, and the innkeeper refuses to give his people a room.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Schools of Magic">
        <p>
          Magic is divided into five schools, each of which is a separate skill. A character can learn one or several, whatever their occupation: some soldiers know only Restoration. The party needs at least one character trained in that school.
        </p>
        <p>
          Casting a spell costs <strong>Magicka</strong>, of which each character has a limited supply. The costs and the list of spells are on the <Link href="/regles/magie">Magic</Link> page.
        </p>
        <p>
          The table uses two other terms. A <strong>Wound</strong> is a serious injury that a character takes when their Health drops to 0. A <strong>safe night</strong> is a night of rest with a roof, a fire, and someone on watch. These rules are explained on the <Link href="/regles/combat">Combat and Wounds</Link> page.
        </p>
        <Tableau liste={MAGIQUES} />
        <RuleBox label="Example" title="The Jailer’s Keys">
          <p>
            A ring of keys is lying out of reach on the other side of the bars. Dro’zhan has 0 in Alteration and can’t cast spells from that school. Oriane has a bonus of +4. She makes a DC 10 Alteration roll and rolls a 9, for a total of 13. The keys fly across the room and into her hand.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Lore">
        <p>
          <strong>Lore</strong> represents a subject that your character has learned about through their work, their family, or books. They have a bonus of +4 in that field and 0 in all others. Choose a field from the following list, or suggest a different one to the GM.
        </p>
        <ul>
          <li>the Dwemer, a vanished people of inventors whose ruins still contain machines</li>
          <li>Imperial politics</li>
          <li>the Daedra, the powerful and dangerous beings that inhabit Oblivion</li>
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
          When your character comes across a text, an object, or a machine related to their field, they understand the essentials without a roll. The GM calls for a Lore roll if they try to learn more.
        </p>
        <RuleBox label="Example" title="The Dwemer Door">
          <p>
            A door of warm metal blocks a corridor deep in a ruin. Dro’zhan’s field of Lore is the Dwemer, who built it. The GM tells him without a roll that the door runs on steam and that the mechanism is still active.
          </p>
          <p>
            To work out how to open it, Dro’zhan makes a DC 12 Lore roll. He rolls a 10 and adds +4, for a total of 14. He understands that the middle valve controls the door and that the other two must not be touched.
          </p>
        </RuleBox>
        <RuleBox label="Rule" title="Failing a Lore Roll">
          <p>
            This rule is intended for the GM. If the story can’t continue without a clue, the players always receive it, even on a failure. The failure then has an unwelcome consequence, such as one of the following:
          </p>
          <ul>
            <li>reading the text took several hours;</li>
            <li>the character had to consult a bookseller, who will tell the whole neighborhood about it;</li>
            <li>part of the clue is wrong. Warn the players that it contains an error, so that they can look for it.</li>
          </ul>
        </RuleBox>
      </BookSection>

      <BookSection title="Composure">
        <p>
          <strong>Composure</strong> measures a character’s resistance to fear. The GM calls for a Composure roll and announces the DC when your character is confronted with something terrifying, such as a corpse rising from the dead.
        </p>
        <p>
          Composure isn’t a skill you choose. Its bonus is equal to the character’s Perception bonus or the bonus of their best school of magic, whichever is higher. The character builder calculates it automatically.
        </p>
        <p>
          This is a strict roll: any total below the DC is a failure, even if it misses by a single point. On a success, your character stays calm. On a failure, they are <strong>in shock</strong>.
        </p>

        <BookHeading>Being in Shock</BookHeading>
        <p>
          A character in shock takes a -2 penalty to all rolls. The penalty doesn’t get worse if they fail another Composure roll. You remain in control of your character and decide how their fear shows.
        </p>
        <p>Shock ends in one of the following two ways.</p>
        <ul>
          <li>
            <strong>With another character’s help.</strong> The other character talks to them, which uses an action in combat. That character’s player says out loud something that matters to the frightened character. No roll is needed.
          </li>
          <li>
            <strong>With rest.</strong> Shock passes after ten minutes of rest, once the danger is gone.
          </li>
        </ul>
        <RuleBox label="Example" title="The Dead Man in the Crypt">
          <p>
            In a crypt, a dead man climbs out of his tomb. The GM asks each player for a DC 12 Composure roll. Dro’zhan and Oriane succeed. Iszara rolls a 6 and adds +2 from her Perception. Her total of 8 is a failure, and her player decides that Iszara breaks into nervous laughter and can’t stop.
          </p>
          <p>
            On his turn, Dro’zhan gives up his attack. He takes Iszara by the shoulders, and his player reminds her out loud that she promised her daughter she would come home. Iszara is no longer in shock and can fight without a penalty.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Choosing the Right Skill">
        <p>The following table answers the most common questions.</p>
        <div className="table-wrap">
          <table className="stat-table">
            <thead>
              <tr>
                <th>Action</th>
                <th>Skill</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Lying, bluffing, giving an order</td>
                <td>Speech</td>
              </tr>
              <tr>
                <td>Detecting a lie</td>
                <td>Perception, DC 10 + the liar’s Speech bonus</td>
              </tr>
              <tr>
                <td>Reading an ancient text, recognizing a symbol</td>
                <td>Lore</td>
              </tr>
              <tr>
                <td>Dealing with a trap</td>
                <td>Perception to spot it, Lockpicking to disarm it</td>
              </tr>
              <tr>
                <td>Treating injuries without magic</td>
                <td>Survival or Restoration to get a character at 0 Health back up, Restoration only to heal a Wound</td>
              </tr>
              <tr>
                <td>Breaking down a door, carrying an injured person</td>
                <td>Athletics</td>
              </tr>
              <tr>
                <td>Resisting fear</td>
                <td>Composure</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          If two skills suit the same action, the player chooses the one they prefer. The GM then adjusts the DC and the consequences to fit the method used.
        </p>
        <RuleBox label="Example" title="A Locked Door">
          <p>
            The party is being chased and comes to a locked door. Iszara can break it down with Athletics: the door gives way at once, but the noise carries all along the corridor. Dro’zhan can pick the lock: nobody hears a thing, but it takes a long time, and the pursuers are getting closer. The GM announces these consequences, and the players choose.
          </p>
        </RuleBox>
      </BookSection>
    </BookPage>
  )
}
