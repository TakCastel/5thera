import Link from 'next/link'
import { BookHeading } from '@/components/BookHeading'
import { BookPage } from '@/components/BookPage'
import { BookSection } from '@/components/BookSection'
import { RuleBox } from '@/components/RuleBox'

export const metadata = { title: 'Magic' }

interface Sort {
  palier: string
  nom: string
  effet: string
}

const DESTRUCTION: readonly Sort[] = [
  { palier: 'Minor', nom: 'Firebolt, Ice Spike, or Lightning Bolt', effet: 'Deals 1d6 damage to one target.' },
  { palier: 'Minor', nom: 'Ignite', effet: 'Lights a torch, a wick, or a pool of oil from a distance.' },
  { palier: 'Major', nom: 'Icy Spear', effet: 'Deals 2d6 damage to one target.' },
  { palier: 'Major', nom: 'Fireball', effet: 'Deals 1d6 damage to every creature in a group standing close together, including any allies among them.' },
  { palier: 'Grand', nom: 'Lightning Storm', effet: 'A series of lightning bolts deals 4d6 damage to one target. The spell can also destroy a bridge, a door, or a machine.' }
]

const GUERISON: readonly Sort[] = [
  { palier: 'Minor', nom: 'Healing Hands', effet: 'Restores 1d6 Health to a creature the caster touches.' },
  { palier: 'Minor', nom: 'Purge', effet: 'Neutralizes a poison, or a fever that has only just set in.' },
  { palier: 'Major', nom: 'Greater Healing', effet: 'Restores 2d6 Health to one creature from a distance, or 1d6 to the whole party.' },
  {
    palier: 'Major',
    nom: 'Circle of Protection',
    effet: 'Draws a circle of light around the caster. The undead can’t enter it as long as the caster stays inside and doesn’t attack.'
  },
  { palier: 'Grand', nom: 'Breath of Life', effet: 'Restores 4d6 Health, divided freely among the creatures around the caster.' }
]

const ILLUSION: readonly Sort[] = [
  { palier: 'Minor', nom: 'Noise or Glimmer', effet: 'Creates a sound or a light in a chosen place, which draws the attention of anyone present.' },
  { palier: 'Minor', nom: 'Muffle', effet: 'Muffles the party’s footsteps. Each character gets a +2 bonus on their next Stealth roll.' },
  { palier: 'Major', nom: 'Invisibility', effet: 'Turns one person invisible for a few moments, long enough to cross a courtyard. The effect ends if they attack.' },
  { palier: 'Major', nom: 'Calm', effet: 'One person stops fighting for as long as they aren’t threatened. An officer or a leader stops for only one round.' },
  { palier: 'Grand', nom: 'Hysteria', effet: 'Puts a crowd or an entire troop to flight, or calms it, until the end of the scene.' }
]

const CONJURATION: readonly Sort[] = [
  { palier: 'Minor', nom: 'Bound Dagger', effet: 'Creates a light weapon (1d6) in the caster’s hand until the end of the scene. It is used with Melee Combat.' },
  { palier: 'Minor', nom: 'Conjure Familiar', effet: 'A small spirit goes to observe a nearby place, such as the other side of a door, and returns to describe what it saw.' },
  { palier: 'Major', nom: 'Conjure Atronach', effet: 'A creature of fire, ice, or lightning fights for the caster until the end of the fight (see “Fighting Alongside an Atronach”).' },
  { palier: 'Major', nom: 'Banish Daedra', effet: 'Sends a creature of moderate power that comes from Oblivion back there.' },
  { palier: 'Grand', nom: 'Threshold', effet: 'Summons a very powerful being or sends one back to its own world. A summoned being asks why it was called and demands payment.' }
]

const ALTERATION: readonly Sort[] = [
  { palier: 'Minor', nom: 'Magelight', effet: 'Creates a light that remains in a chosen place for one hour.' },
  { palier: 'Minor', nom: 'Telekinesis', effet: 'Moves an object from a distance, provided it is light enough to carry in one hand, such as a ring of keys.' },
  { palier: 'Major', nom: 'Oakflesh', effet: 'Hardens the caster’s skin and reduces the damage of each blow taken by 2, until the end of the fight.' },
  { palier: 'Major', nom: 'Water Walking', effet: 'Allows the party to cross a lake or a river on foot.' },
  { palier: 'Grand', nom: 'Transmute', effet: 'Opens a passage through a wall, turns iron into silver, or stops a fall.' }
]

function Sorts({ liste }: { liste: readonly Sort[] }) {
  return (
    <div className="table-wrap">
      <table className="stat-table">
        <thead>
          <tr>
            <th>Tier</th>
            <th>Spell</th>
            <th>Effect</th>
          </tr>
        </thead>
        <tbody>
          {liste.map((s) => (
            <tr key={s.nom}>
              <td>{s.palier}</td>
              <td>
                <strong>{s.nom}</strong>
              </td>
              <td>{s.effet}</td>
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
      <h1 className="page-title">Magic</h1>

      <BookSection>
        <p>
          According to mages, magic comes from the sun, a hole that the god Magnus tore in the sky when he fled at the beginning of the world. Its energy has poured over all things ever since, and those who have studied it know how to shape it into spells.
        </p>
        <p>
          Magic can be learned at an academy, in a temple, or from a relative. It isn’t reserved for mages, and a soldier or a thief may know a few spells.
        </p>
        <p>
          It is divided into five <strong>schools</strong>, each of which is a skill on your character sheet. Destruction injures, Restoration heals, Illusion deceives the senses, Conjuration summons weapons and creatures, and Alteration transforms matter.
        </p>
      </BookSection>

      <BookSection title="Known Spells">
        <p>
          Spells are divided into three <strong>tiers</strong> according to their power: minor, major, and grand. Your character’s bonus in a school determines which tiers they can use. At +1 or higher, they know all of that school’s minor and major spells. At +6 or higher, they also know its grand spells. With a bonus of 0, they can’t cast any spells from the school.
        </p>
        <p>
          The spells described in this chapter are examples. You can suggest others that fit within a school’s domain. The game master (GM) then determines the spell’s school and tier by comparing it to those in the tables.
        </p>
        <RuleBox label="Example" title="An Improvised Spell">
          <p>
            A guard is standing on wet paving stones, and Oriane wants to freeze the puddle under his boots. None of the tables describes this effect. The GM decides that it is a minor Destruction spell.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Casting a Spell">
        <p>
          Each spell costs <strong>Magicka</strong>. Your maximum is equal to the sum of your bonuses in the five schools, plus 4. A character with +4 in Alteration and +2 in Illusion therefore has 10 Magicka. A character with 0 in all five schools has none.
        </p>
        <p>To cast a spell, follow these steps.</p>
        <ol>
          <li>Spend the Magicka listed for the spell’s tier.</li>
          <li>Roll 1d20, a twenty-sided die, and add your bonus in the school.</li>
          <li>Compare the total to the difficulty class, or DC. If it equals or exceeds the DC, the spell takes effect.</li>
        </ol>
        <p>
          The following table gives the cost, DC, and power of each tier. The DC listed applies to spells that neither deal damage nor restore Health. Attack spells and healing spells follow the special rules described below.
        </p>
        <div className="table-wrap">
          <table className="stat-table">
            <thead>
              <tr>
                <th>Tier</th>
                <th>Cost</th>
                <th>DC</th>
                <th>Power</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Minor</td>
                <td>1</td>
                <td>10</td>
                <td>1d6, or a small useful effect</td>
              </tr>
              <tr>
                <td>Major</td>
                <td>3</td>
                <td>15</td>
                <td>2d6 to one target, 1d6 to an entire group, or a significant effect on one person</td>
              </tr>
              <tr>
                <td>
                  Grand
                  <small>requires a bonus of +6 in the school</small>
                </td>
                <td>6</td>
                <td>18</td>
                <td>4d6, or a significant effect on everyone present</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          The Magicka is spent even if the spell fails. In combat, casting a spell is an action. A spell can reach any visible target, unless its description requires touch, and your character can cast it with a weapon in hand.
        </p>
        <RuleBox label="Example" title="Lighting a Cellar">
          <p>
            Oriane casts Magelight, a minor Alteration spell, in a dark cellar. She spends 1 Magicka. The die shows 8, and her bonus of +4 brings the total to 12, against a DC of 10. The cellar is lit for one hour.
          </p>
        </RuleBox>

        <BookHeading>Success with a Complication</BookHeading>
        <p>
          When a spell that doesn’t attack anyone misses the DC by 1 to 4 points, it takes effect, but the GM adds a minor complication.
        </p>
        <RuleBox label="Example" title="A Calm That Spreads Too Far">
          <p>
            A furious guard charges the party, and Oriane casts Calm, a DC 15 major spell. Her total is 13. The guard lowers his sword, but the effect spreads to Iszara, who also puts down her weapon.
          </p>
        </RuleBox>

        <BookHeading>Attack Spells</BookHeading>
        <p>
          The DC of a spell that deals damage is the target’s <strong>Guard</strong>, the value needed to hit them, just as with a weapon attack. This roll is strict: if it falls short by even a single point, the spell misses its target. A natural 20, meaning a die that shows 20, deals maximum damage.
        </p>
        <p>
          An area spell such as Fireball targets an entire group. Make a single roll and compare the total to each target’s Guard.
        </p>
        <RuleBox label="Example" title="One Roll, Two Targets">
          <p>
            Oriane casts Fireball at a soldier and a mage who are standing side by side. Her total is 12. The soldier, whose Guard is 11, is hit. The mage, whose Guard is 13, gets to cover.
          </p>
        </RuleBox>

        <BookHeading>Healing Spells</BookHeading>
        <p>
          The DC of a spell that restores Health is always 10, whatever its tier. Its cost is still the one in the table. Your character can heal themselves or get a companion who has dropped to 0 Health back up.
        </p>
        <p>
          No spell heals <strong>Wounds</strong>, the lasting injuries caused by dropping to 0 Health. Treating them requires a safe night, as described in <Link href="/regles/combat">Combat and Wounds</Link>.
        </p>
        <RuleBox label="Example" title="Getting a Companion Back Up">
          <p>
            Dro’zhan is at 0 Health. Oriane touches him and casts Healing Hands for 1 Magicka. Her total is 13, against a DC of 10, and she then rolls a 4 on 1d6. Dro’zhan gets up with 4 Health.
          </p>
        </RuleBox>

        <BookHeading>Targets That Resist</BookHeading>
        <p>
          When an opponent can resist the spell, compare the DC for its tier to 10 plus the opponent’s bonus in the skill they use to resist. The DC is the higher of the two.
        </p>
        <RuleBox label="Example" title="Fooling an Officer">
          <p>
            Oriane casts Noise or Glimmer to lure an officer away from a door. The DC of a minor spell is 10. The officer resists with a bonus of +4, which gives 14. The DC is therefore 14.
          </p>
        </RuleBox>

        <BookHeading>Calming an Officer or a Leader</BookHeading>
        <p>
          The Calm spell isn’t enough to neutralize someone in command. An officer or a leader lowers their weapon for a single round and then resumes fighting. Their soldiers keep fighting in the meantime. This respite gives the party time, for example, to get an injured character back up, close a door, or ask a question.
        </p>

        <BookHeading>Casting in Heavy Armor</BookHeading>
        <p>
          Spells require precise gestures. A character who wears heavy armor and has a Defense bonus of 0 takes a -2 penalty to all their spells.
        </p>

        <BookHeading>Recovering Magicka</BookHeading>
        <p>
          A short rest, which is ten quiet minutes after a fight, restores 2 Magicka. A safe night, spent with a roof, a fire, and someone on watch, restores all of it.
        </p>
      </BookSection>

      <BookSection title="The Five Schools">
        <p>
          Each school is presented with a few spells from each tier. An effect that lasts “until the end of the scene” stops when the party moves to another location or turns to a different activity.
        </p>
        <BookHeading>Destruction</BookHeading>
        <p>
          Destruction uses fire, frost, and lightning to injure or destroy. Armies pay a fortune to recruit its practitioners, while villagers dread having them anywhere near a barn.
        </p>
        <p>
          The three elements deal the same damage, but the GM takes their nature into account when describing the results. Fire frightens animals and crowds, frost slows those it touches, and lightning is especially feared by mages. A burned wolf might back away, for example, and a soldier hit by frost might lose ground in a chase.
        </p>
        <Sorts liste={DESTRUCTION} />
        <BookHeading>Restoration</BookHeading>
        <p>
          Restoration closes injuries, counteracts poisons, and repels the undead. It is taught mainly in temples, and healers are welcome in most villages.
        </p>
        <p>
          Its spells can also harm the undead. Make a Restoration roll against a DC equal to the target’s Guard. A minor spell deals 2d6 damage and a major spell 3d6, which is 1d6 more than the usual power of the tier.
        </p>
        <Sorts liste={GUERISON} />
        <RuleBox label="Example" title="Repelling a Skeleton">
          <p>
            A skeleton with a Guard of 12 blocks the stairs of a crypt. Oriane spends 1 Magicka on a minor spell. The die shows 10, and her bonus of +4 in Restoration brings the total to 14. She rolls 2d6 and deals 9 damage.
          </p>
        </RuleBox>
        <BookHeading>Illusion</BookHeading>
        <p>
          Illusion alters perceptions and emotions. It is used to distract a guard, conceal a person, or calm a crowd. Its practitioners are viewed with suspicion and often taken for thieves.
        </p>
        <p>
          It affects only thinking beings. It therefore has no effect on the machines that guard ancient ruins.
        </p>
        <Sorts liste={ILLUSION} />
        <BookHeading>Conjuration</BookHeading>
        <p>
          Conjuration summons weapons and creatures from Oblivion, the world of the Daedra, powerful beings comparable to demons. A weapon summoned in this way returns there at the end of the scene. This makes it possible, among other things, to be armed in a place where weapons are forbidden.
        </p>
        <p>
          A major spell from this school can also be used to question a dead person, or to raise them and give them orders. If the raised dead fight, they follow the rules for the atronach described below. This practice is considered a sacrilege almost everywhere in Tamriel, the continent where the campaign takes place. Talk to the other players before you use it.
        </p>
        <Sorts liste={CONJURATION} />
        <RuleBox label="Rule" title="Fighting Alongside an Atronach">
          <p>
            An atronach is a giant made of fire, ice, or lightning. A major Conjuration spell summons it until the end of the fight. A caster can control only one at a time.
          </p>
          <p>
            You control the atronach, which acts right after your character without costing them an action. It has 8 Health and deals 1d6 damage. It adds a +2 bonus to its rolls, both to attack and to avoid blows. If the GM needs these values, its Guard and its Attack, the DC to avoid its blows, are both 12.
          </p>
        </RuleBox>
        <BookHeading>Alteration</BookHeading>
        <p>
          Alteration changes the properties of matter. It hardens skin, moves objects, and makes it possible to walk on water.
        </p>
        <p>
          In the past it also allowed people to fly, and some mages lived in towers without stairs. The Empire banned these spells more than two hundred years ago, and hardly anyone still knows them. Your character therefore can’t cast them.
        </p>
        <Sorts liste={ALTERATION} />
        <RuleBox label="Rule" title="Oakflesh and Armor">
          <p>
            The protection from Oakflesh isn’t added to that of armor: only the better of the two applies. With light armor, which absorbs 1 damage, the spell brings the reduction to a total of 2. A blow that hits always deals at least 1 damage.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Brewing a Potion">
        <p>
          Any character can brew a potion, even if they don’t know any spells. They need the right plants and an hour of quiet, and they must then succeed on a DC 12 Survival or Restoration roll.
        </p>
        <p>
          Before the roll, choose the potion’s effect: it restores either 1d6 Health or 3 Magicka. In combat, drinking it is an action. No potion heals Wounds.
        </p>
        <RuleBox label="Example" title="A Potion Brewed at Camp">
          <p>
            Iszara brews a healing potion near a marsh and gets a total of 10. She is 2 points short, which is a success with a complication. The potion works, but it leaves a bitter taste in the party’s cooking pot that will spoil the next day’s meal.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Enchanting an Item">
        <p>
          An enchanted item draws its power from a soul. At the moment a creature dies, a mage can capture its soul in a crystal called a <strong>soul gem</strong>. Enchanting then transfers the soul into a weapon, a garment, or a piece of jewelry, and the crystal crumbles to dust. The use of human souls is a subject that mages avoid discussing.
        </p>
        <p>
          Making an enchanted item requires a soul gem, a workshop, and a mage who practices the school that matches the desired effect. The work takes several days, so it is done between scenarios.
        </p>
        <p>
          An enchanted item usually gives a +1 bonus in a specific situation, like boots that make climbing easier. Alternatively, it can allow its owner to cast a minor spell once per day without spending Magicka, like a ring that produces light.
        </p>
      </BookSection>
    </BookPage>
  )
}
