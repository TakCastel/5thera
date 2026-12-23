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
  { palier: 'Minor', nom: 'Firebolt, Ice Spike, or Lightning Bolt', effet: 'Deals 1d6 damage to one person.' },
  { palier: 'Minor', nom: 'Ignite', effet: 'Lights a torch, a wick, or a pool of oil from a distance.' },
  { palier: 'Major', nom: 'Icy Spear', effet: 'Deals 2d6 damage to one person.' },
  { palier: 'Major', nom: 'Fireball', effet: 'Deals 1d6 damage to a whole group standing close together. Your friends burn too, if they’re in the middle of it.' },
  { palier: 'Grand', nom: 'Lightning Storm', effet: 'Lightning strikes, then strikes again and again. Deals 4d6 damage to one person. Can also destroy a bridge, a door, or a machine.' }
]

const GUERISON: readonly Sort[] = [
  { palier: 'Minor', nom: 'Healing Hands', effet: 'You lay your hands on someone and restore 1d6 Health.' },
  { palier: 'Minor', nom: 'Purge', effet: 'Stops a poison, or a fever that has only just set in.' },
  { palier: 'Major', nom: 'Greater Healing', effet: 'Restores 2d6 Health to one person, or 1d6 to the whole group.' },
  {
    palier: 'Major',
    nom: 'Circle of Protection',
    effet: 'Light traces a circle around you. The undead cannot enter it as long as you stay inside and don’t attack.'
  },
  { palier: 'Grand', nom: 'Breath of Life', effet: 'Restores 4d6 Health, divided however you like among the people around you.' }
]

const ILLUSION: readonly Sort[] = [
  { palier: 'Minor', nom: 'Noise or Glimmer', effet: 'A sound or a light appears wherever you choose, and people look that way.' },
  { palier: 'Minor', nom: 'Muffle', effet: 'The party’s footsteps can barely be heard. Everyone gets +2 on their next Stealth roll.' },
  { palier: 'Major', nom: 'Invisibility', effet: 'One person turns invisible for a few moments, long enough to cross a courtyard. If they attack, they can be seen again.' },
  { palier: 'Major', nom: 'Calm', effet: 'One person stops fighting for as long as nobody threatens them. An officer or a leader stops for only one round.' },
  { palier: 'Grand', nom: 'Hysteria', effet: 'A crowd or an entire troop runs away, or calms down, until the end of the scene.' }
]

const CONJURATION: readonly Sort[] = [
  { palier: 'Minor', nom: 'Bound Dagger', effet: 'A light weapon (1d6) appears in your hand until the end of the scene. Use Melee Combat to strike with it.' },
  { palier: 'Minor', nom: 'Conjure Familiar', effet: 'A small spirit slips behind a door, looks around, and comes back to tell you everything.' },
  { palier: 'Major', nom: 'Conjure Atronach', effet: 'A creature of fire, ice, or lightning fights beside you until the end of the fight (see below).' },
  { palier: 'Major', nom: 'Banish Daedra', effet: 'A creature from Oblivion, if it isn’t too powerful, goes back where it came from.' },
  { palier: 'Grand', nom: 'Threshold', effet: 'Summons a very powerful being, or sends one home. If you summon it, it will want to know why, and it will expect to be paid.' }
]

const ALTERATION: readonly Sort[] = [
  { palier: 'Minor', nom: 'Magelight', effet: 'A light stays where you put it for an hour.' },
  { palier: 'Minor', nom: 'Telekinesis', effet: 'Moves an object from a distance, if it’s light enough to carry in one hand, like a ring of keys.' },
  { palier: 'Major', nom: 'Oakflesh', effet: 'Your skin hardens. Every hit you take deals 2 less damage until the end of the fight.' },
  { palier: 'Major', nom: 'Water Walking', effet: 'The party crosses a lake or a river on foot.' },
  { palier: 'Grand', nom: 'Transmute', effet: 'Opens a hole in a wall, or turns iron into silver. Can also stop a fall.' }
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
          Mages say that when the world began, a god named Magnus fled it, tearing a hole in the sky on his way out, and that the hole never closed. It’s the sun. Ever since that day, magic has been falling through it onto the fields and the people below, and mages know how to turn it into a flame in the palm of their hand.
        </p>
        <p>
          Your character may have studied it at a great school, or with a grandmother who relit the stove by snapping her fingers. A soldier or a thief can know a few spells too.
        </p>
        <p>
          There are five schools of magic, and each one is a skill on your character sheet. Destruction attacks, Restoration heals, Illusion deceives, Conjuration summons creatures, and Alteration transforms matter.
        </p>
      </BookSection>

      <BookSection title="The spells you know">
        <p>
          Spells come in three tiers: minor, major, and grand. A level of +1 in a school gives you all of its minor and major spells, and +6 gives you the grand ones. At 0, the school is closed to you.
        </p>
        <p>
          That means you have no list to copy out, and you can even make spells up. “The guard, is he standing on those wet cobblestones?” asks Chloe, who plays a mage named Oriane. “I’d like to freeze the puddle under his boots.” None of the tables mention puddles. The GM, or game master, thinks for two seconds and decides that it’s a minor Destruction spell. Chloe picks up her die.
        </p>
      </BookSection>

      <BookSection title="Casting a spell">
        <p>
          You pay for spells with Magicka. Your maximum is the sum of your five schools, plus 4. With +4 in Alteration and +2 in Illusion, you have 10 Magicka. A character with no schools at all has 0.
        </p>
        <ol>
          <li>Pay the cost of the spell.</li>
          <li>Roll 1d20, the twenty-sided die, and add your level in the school.</li>
          <li>Reach the DC, the difficulty number, and the spell works.</li>
        </ol>
        <p>
          The DC in this table is for spells that don’t hurt anyone and don’t restore Health. Attacks and healing have their own numbers, explained just below.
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
                <td>1d6, or a small, useful effect</td>
              </tr>
              <tr>
                <td>Major</td>
                <td>3</td>
                <td>15</td>
                <td>2d6 to one person, 1d6 to a whole group, or a powerful effect on one character</td>
              </tr>
              <tr>
                <td>
                  Grand
                  <small>requires +6 in the school</small>
                </td>
                <td>6</td>
                <td>18</td>
                <td>4d6, or a powerful effect on everyone</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          Oriane is going down into a dark cellar, and something just moved at the far end. Chloe chooses Magelight, a minor Alteration spell, and pays 1 Magicka. The die shows 8, plus 4 makes 12, and she needed 10. Light fills the cellar, and the GM describes what moved.
        </p>
        <p>
          A failed spell still costs its Magicka. In combat, casting takes your action. A spell can reach any target you can see, unless it requires you to touch someone, and you can cast it with a sword in your hand.
        </p>
        <BookHeading>Attacking with a spell</BookHeading>
        <p>
          Your total must reach the enemy’s Guard, its defense number, just as it would with a sword. Fall one point short and the spell misses. A 20 on the die deals maximum damage.
        </p>
        <p>
          An area spell, such as Fireball, hits a whole group. You roll the die once, then compare your total to each target’s Guard.
        </p>
        <p>
          Chloe aims at a soldier and a mage talking under a porch, and she gets 12. The soldier has a Guard of 11, and his cloak catches fire. The mage has 13, and he dives behind a pillar just in time. It will be his turn soon.
        </p>
        <BookHeading>Restoring Health with a spell</BookHeading>
        <p>
          The DC is always 10, even for a major or grand spell, and the cost is the one in the table. You can heal yourself, or bring back a friend who has dropped to 0 Health.
        </p>
        <p>
          Dro’zhan, the party’s archer, is lying in the snow at 0. Oriane runs over and lays her hands on his chest. Chloe pays 1 Magicka for Healing Hands, gets 13, then rolls 1d6 and gets 4. Dro’zhan opens his eyes with 4 Health and asks where his bow went.
        </p>
        <p>
          No spell can heal Wounds, the serious injuries you take when you drop to 0 Health. That takes a safe night, as explained on the <Link href="/regles/combat">Combat and Wounds</Link> page.
        </p>
        <BookHeading>When the target resists</BookHeading>
        <p>
          A tough opponent can make your spell harder to cast. Compare the spell’s DC to 10 + the skill they resist with, and use the higher of the two.
        </p>
        <p>
          You want an officer to hear footsteps so that he’ll leave the door. Noise or Glimmer is a minor spell, DC 10. But the officer has +4 to resist you, which makes 14. So 14 is what you need.
        </p>
        <BookHeading>When you’re a few points short</BookHeading>
        <p>
          A spell that doesn’t attack anyone still works if you fall short by 4 points or less, and the GM adds a complication.
        </p>
        <p>
          A furious guard charges the party, and you cast Calm, a major spell. You needed 15 and you get 13. The guard lowers his sword and apologizes for losing his temper. But the spell has spilled over, and the party’s warrior puts down his weapon too, with a silly smile on his face. Someone will have to drag him away by the arm before the other guards arrive.
        </p>
        <BookHeading>Calming an officer or a leader</BookHeading>
        <p>
          Calm won’t end a fight against someone in command. An officer or a leader lowers their weapon for a single round, then remembers their orders. Their soldiers keep fighting the whole time. That round is long enough to pick up a wounded friend, close a door, or ask the officer a question.
        </p>
        <BookHeading>Casting in heavy armor</BookHeading>
        <p>
          Casting a spell takes precise gestures. If you wear heavy armor and have 0 in Defense, you get -2 on all your spells.
        </p>
        <BookHeading>Recovering Magicka</BookHeading>
        <p>
          Ten minutes of rest after a fight gives you back 2 Magicka. A safe night, with a roof, a fire, and someone on watch, gives you back all of it.
        </p>
      </BookSection>

      <BookSection title="The five schools">
        <p>
          The tables give a few examples for each school. “Until the end of the scene” means until the party goes somewhere else or moves on to something else.
        </p>
        <BookHeading>Destruction</BookHeading>
        <p>
          Destruction does harm. Armies pay a fortune for its mages, and villages put them up well away from the barns.
        </p>
        <p>
          Fire frightens animals and crowds, frost slows people down, and mages dread lightning. The damage is the same, but the GM uses the difference to describe what happens next. A burned wolf backs away, and a frozen soldier can’t keep up with you anymore.
        </p>
        <Sorts liste={DESTRUCTION} />
        <BookHeading>Restoration</BookHeading>
        <p>
          Restoration heals. People often learn it in a temple, and when a healer comes to a village, parents bring out their coughing children before the healer has even put down their pack.
        </p>
        <p>
          It also burns the undead. Roll 1d20, add your Restoration, and aim for their Guard. A minor spell deals 2d6 damage to them and a major spell 3d6, which is 1d6 more than a spell of that tier would deal to the living.
        </p>
        <p>
          A skeleton blocks the stairs of a crypt, a rusty axe in its hand. Its Guard is 12. Chloe pays 1 Magicka, the die shows 10, and her +4 in Restoration brings her to 14. She rolls 2d6 and gets 9. Light shines through the skeleton’s ribs, and it backs up a step, smoking.
        </p>
        <Sorts liste={GUERISON} />
        <BookHeading>Illusion</BookHeading>
        <p>
          Illusion tricks the senses. A guard hears footsteps in an empty room, picks up his lantern to go and look, and the party walks past behind him.
        </p>
        <p>
          It only affects thinking beings, so it never works on the machines that guard the old ruins. Illusionists have a bad reputation. At the inn, the person sitting next to you will count their coins again.
        </p>
        <Sorts liste={ILLUSION} />
        <BookHeading>Conjuration</BookHeading>
        <p>
          Conjuration brings a weapon or a creature out of Oblivion, the realm of the Daedra, who are more or less demons. Your dagger goes back there when the scene is over. So you can walk into a palace unarmed and have a blade in your hand by dessert.
        </p>
        <p>
          A major spell also lets you question a dead person, or raise them to follow your orders. If they fight, they follow the atronach rules below.
        </p>
        <p>
          Almost everywhere, this is sacrilege, because that corpse is somebody’s grandfather. Talk to the other players before you try it. Their characters will surely have opinions.
        </p>
        <Sorts liste={CONJURATION} />
        <BookHeading>Alteration</BookHeading>
        <p>
          Alteration transforms matter. Your skin turns as hard as wood, or you walk across a lake while a fisherman watches you go by.
        </p>
        <p>
          It even used to let people fly, and some mages lived in towers with no stairs. The Empire banned those spells more than two hundred years ago, and almost nobody knows them now. So your character can’t fly.
        </p>
        <Sorts liste={ALTERATION} />
      </BookSection>

      <RuleBox label="Rule" title="Fighting alongside an atronach">
        <p>
          An atronach is a giant made of fire, ice, or lightning. A major Conjuration spell summons one until the end of the fight, and you can only have one at a time.
        </p>
        <p>
          You play it yourself, right after your character, without spending an action. Roll 1d20 and add 2, both for its attacks and to avoid a blow. It has 8 Health and deals 1d6 damage. If the GM needs them, its Guard and Attack are both 12.
        </p>
        <p>
          You throw a lightning bolt at the bandit chief, who is taking cover behind a cart. Then your ice giant walks around the cart and takes a swing of its own.
        </p>
      </RuleBox>

      <RuleBox label="Rule" title="Oakflesh and armor">
        <p>
          The two protections don’t stack. Only the better one counts. If you wear light armor, which stops 1 damage, Oakflesh stops 2 in total. A blow that hits always deals at least 1 damage.
        </p>
      </RuleBox>

      <BookSection title="Brewing a potion">
        <p>
          Anyone can try, even without magic. You need the right plants, an hour of quiet, and a DC 12 Survival or Restoration roll.
        </p>
        <p>
          Choose your potion first. One kind restores 1d6 Health, the other 3 Magicka. In the middle of a fight, drinking it takes an action. Neither one heals Wounds.
        </p>
        <p>
          The party is camped near a marsh. Iszara, the warrior, crushes blue flowers in the cooking pot, and Nadia, who plays her, gets 10. She’s only 2 points short, so the potion still works, but the GM announces that tomorrow’s soup will taste the same.
        </p>
      </BookSection>

      <BookSection title="Binding a spell into an object">
        <p>
          An enchanted object contains a soul. At the moment a beast dies, a mage captures its soul in a crystal called a soul gem. The mage then sets the crystal on a sword or a pair of boots, the soul passes into it, and the crystal crumbles to dust. Some mages look away when you ask whether it works on people too.
        </p>
        <p>
          To make one, you need a soul gem, a workshop, and a mage of the right school. The work takes several days, so plan it between two scenarios.
        </p>
        <p>
          The object usually gives +1 in one specific situation, like boots made for climbing. Or it can cast a minor spell for free once a day, like a ring that lights up when you breathe on it.
        </p>
      </BookSection>
    </BookPage>
  )
}
