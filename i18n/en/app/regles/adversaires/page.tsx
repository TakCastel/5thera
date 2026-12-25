import Link from 'next/link'
import { Adversaires, type Adversaire } from '@/components/Adversaires'
import { BookHeading } from '@/components/BookHeading'
import { BookPage } from '@/components/BookPage'
import { BookSection } from '@/components/BookSection'
import { Pnj } from '@/components/Pnj'
import { RuleBox } from '@/components/RuleBox'

export const metadata = { title: 'Bestiary and Adversaries' }

const MORTELS: readonly Adversaire[] = [
  { nom: 'Guard or bandit', sante: 8, garde: 11, attaque: 11, degats: '1d6', note: 'Flees or surrenders after losing half their Health.' },
  {
    nom: 'Veteran, Thalmor soldier, archer',
    sante: 12,
    garde: 12,
    attaque: 13,
    degats: '1d8',
    note: 'Attacks the bearer of the coveted item first.'
  },
  {
    nom: 'Battlemage',
    sante: 12,
    garde: 13,
    attaque: 14,
    degats: '1d10',
    note: 'Stays at a distance and conceals allies in smoke.'
  },
  { nom: 'Officer', sante: 22, garde: 14, attaque: 14, degats: '1d8', note: '2 attacks per round.' }
]

const MACHINES: readonly Adversaire[] = [
  { nom: 'Dwarven Spider or Sphere', sante: 10, garde: 13, attaque: 13, degats: '1d6', note: 'Armor 1. Never leaves its room.' },
  {
    nom: 'Dwarven Centurion',
    sante: 36,
    garde: 13,
    attaque: 16,
    degats: '2d6',
    note: 'Armor 2. Loses a turn if its steam pipe is cut.'
  }
]

const SURNATURELS: readonly Adversaire[] = [
  { nom: 'Tomb Guardian', sante: 14, garde: 12, attaque: 14, degats: '1d8', note: 'Restoration spells deal it the usual damage for their tier, plus 1d6.' },
  {
    nom: 'Swarm of Imps',
    sante: 8,
    garde: 12,
    attaque: 12,
    degats: '1d4',
    note: 'If nothing stops it, gnaws at the party’s shelter rather than attacking the characters.'
  },
  { nom: 'Dremora Kynreeve', sante: 40, garde: 15, attaque: 16, degats: '1d10', note: '2 attacks per round, armor 1.' }
]

const VAELION: readonly Adversaire[] = [
  { nom: 'Vaelion Sul', sante: 36, garde: 15, attaque: 16, degats: '1d10', note: '2 attacks per round.' }
]

export default function Page() {
  return (
    <BookPage>
      <h1 className="page-title">Bestiary and Adversaries</h1>
      <p className="gm-note">For the game master only.</p>

      <BookSection>
        <p>
          This chapter describes the adversaries of the campaign: the soldiers and bandits who travel the roads of Tamriel, the machines that guard underground ruins, the dead who are bound to their tombs, and the demons that come from another world. Each entry explains what the creature is, how it behaves, and how it fights. The end of the chapter explains how to build a fight and create new adversaries.
        </p>
        <p>
          You can use these adversaries as they are in your own scenarios. The combat rules, along with a complete example, are in <Link href="/regles/combat">Combat and Wounds</Link>.
        </p>
      </BookSection>

      <BookSection title="Reading an Adversary’s Statistics">
        <p>
          The players roll the twenty-sided die to attack and to defend, and you roll only the damage dealt by adversaries. Four values are therefore enough to describe each one.
        </p>
        <ul>
          <li><strong>Health.</strong> The damage the adversary can take. At 0, they are out of the fight.</li>
          <li><strong>Guard.</strong> The difficulty class (DC), meaning the total needed, to hit the adversary.</li>
          <li><strong>Attack.</strong> The DC to avoid the adversary’s blows.</li>
          <li><strong>Damage.</strong> The dice you roll when the adversary hits.</li>
        </ul>
        <p>
          The word <strong>armor</strong> is followed by the amount subtracted from the damage of each blow taken. A blow that hits always deals at least 1 damage. An adversary with <strong>2 attacks per round</strong> can strike two different characters or the same one twice.
        </p>
        <RuleBox label="Example" title="A Bandit’s Attack">
          <p>
            A bandit, whose Attack is 11, strikes at Dro’zhan. The player gets a total of 8, and the blow hits. You roll 1d6 and get a 4. Dro’zhan loses 4 Health, minus the reduction for his armor if he is wearing any.
          </p>
        </RuleBox>
        <BookHeading>Choosing a Target</BookHeading>
        <p>
          Adversaries act according to their goals. A thief goes for the loot, and a guard goes after the character who is running away. An adversary with no particular goal attacks the nearest character. Adversaries never strike a character who is down, meaning one reduced to 0 Health.
        </p>
        <p>
          Adversaries move the same way characters do. If their target is near, they reach it and strike in the same round. If it is far, they spend their whole turn reaching it. Archers and mages can attack without having to move.
        </p>
        <BookHeading>Deceiving an Adversary</BookHeading>
        <p>
          When a character tries to lie to an adversary or slip past unseen, the DC is equal to 10 plus the adversary’s bonus in the skill they use to resist. If the scenario doesn’t specify this bonus, use the following values.
        </p>
        <ul>
          <li>+1 for a guard.</li>
          <li>+2 for a veteran.</li>
          <li>+3 for a battlemage.</li>
          <li>+4 for an officer.</li>
        </ul>
        <p>
          A character in disguise who claims to be there to relieve the guard must therefore succeed on a DC 11 Speech roll against a guard, or DC 14 against an officer.
        </p>
      </BookSection>

      <Adversaires titre="Soldiers and Bandits" liste={MORTELS} />
      <BookSection>
        <BookHeading>Guard or Bandit</BookHeading>
        <p>
          These fighters took up arms out of necessity, after a bad harvest or on a relative’s recommendation. Poorly paid and barely trained, they have no intention of dying for their wages or their loot.
        </p>
        <p>
          They shout as they attack, as much to give themselves courage as to alert their comrades. A guard or bandit who has lost half their Health flees. If there is no way out, they throw down their weapon and reveal what they know in exchange for their life. Use this opportunity to give the players a piece of information they are missing.
        </p>

        <BookHeading>Veteran, Thalmor Soldier, or Archer</BookHeading>
        <p>
          A veteran has already been to war and fights silently and methodically. The most common are the soldiers of the Thalmor, the faction that rules the High Elves and opposes the characters throughout the campaign.
        </p>
        <p>
          A veteran first observes the party, then attacks whoever is carrying the item that their superiors covet. If there is no such item, they choose the most encumbered character, such as one who is carrying an injured person.
        </p>
        <p>
          Thalmor soldiers fight in pairs: one attacks from the front while the other circles around the target. Describe this maneuver before it is complete so that the players can react. On their officer’s orders, the soldiers withdraw with their injured and return in greater numbers.
        </p>

        <BookHeading>Battlemage</BookHeading>
        <p>
          Battlemages are specialists whom armies recruit at great expense. They stand behind the other combatants and rely on them for protection.
        </p>
        <p>
          A battlemage usually spends the first round hindering the party. They blind an archer with a flash of light, fill a corridor with smoke, or raise a wall of ice in front of a warrior. They then attack from a distance with spells.
        </p>
        <p>
          Battlemages dread close combat. As soon as a character becomes adjacent to one, the battlemage loses a turn getting clear. Have them back away whenever the characters advance, so that the players discover this weakness.
        </p>

        <BookHeading>Officer</BookHeading>
        <p>
          An officer leads troops in combat, and their guards don’t flee as long as the officer is standing. An officer pursues a specific goal and withdraws as soon as it is achieved. The Calm spell makes them lower their weapon for only one round. The campaign features two officers with identical statistics and opposite temperaments.
        </p>
        <p>
          <Pnj slug="mercenary-captain-cassian-vel">Cassian Vel</Pnj>, a mercenary captain, is hired by the High Elves to rob the party as it leaves a ruin in scenario 7. He is determined to bring all his men back alive and negotiates at length before drawing his sword. If he loses half his Health, he lays down his weapon and asks to withdraw with his men.
        </p>
        <p>
          <Pnj slug="justiciar-larethil">Larethil</Pnj> is a Thalmor Justiciar whose task is to eliminate inconvenient witnesses. She pursues the party from scenario 1 onward. She addresses everyone formally, never raises her voice, and keeps advancing as her soldiers fall around her.
        </p>
      </BookSection>

      <Adversaires titre="Dwemer Machines" liste={MACHINES} />
      <BookSection>
        <p>
          The Dwemer were a people of inventors who lived in underground cities. They all vanished on the same day, thousands of years ago, for a reason that almost no one knows. Their lamps still burn, steam still flows through their pipes, and their machines still attack intruders.
        </p>
        <BookHeading>Spider or Sphere</BookHeading>
        <p>
          The Dwarven Spider is a machine the size of a dog, whose metal legs clatter on stone. The Sphere rolls from place to place, then unfolds in front of its target to reveal an arm fitted with a blade.
        </p>
        <p>
          Some of them patrol their room, always along the same route. Others remain inert until they are activated by a noise, a source of heat, or a loose floor slab. Patient characters can avoid them by watching one full patrol and then slipping past behind the machine.
        </p>
        <p>
          These machines don’t communicate, surrender, or flee. However, they never leave their room, so a party in trouble is safe as soon as it is through the door.
        </p>
        <BookHeading>Centurion</BookHeading>
        <p>
          The Centurion is the most formidable of these machines, a steam-driven metal giant as tall as two men. It is slow to wake. There is a hiss, scalding water drips onto the floor, and then an enormous arm rises in a cloud of dust.
        </p>
        <p>
          It attacks the nearest or the noisiest character. A party that stands its ground and trades blows with it risks defeat. Let the players see the danger before the fight, for example by showing them an ancient suit of armor flattened against a wall.
        </p>
        <p>
          A large pipe supplies the Centurion with steam. A character notices it with a successful DC 12 Perception roll. It can be cut with a DC 13 Lockpicking roll or by an attack against a Guard of 13. The Centurion then loses a turn. Also provide an exit that is too low for it, in case the party chooses to flee.
        </p>
      </BookSection>

      <Adversaires titre="The Dead and the Demons" liste={SURNATURELS} />
      <BookSection>
        <BookHeading>Tomb Guardian</BookHeading>
        <p>
          In life, a Tomb Guardian swore to protect a door or a room, and that oath keeps it at its post. When an intruder approaches, it slowly turns its head, takes hold of its axe, and stands in front of the passage.
        </p>
        <p>
          It can be persuaded to step aside by speaking the name it is waiting for, presenting it with an offering, or giving it an order in its own language. A character with a relevant field of Lore, meaning the subject they have studied, works out the right method with a successful DC 13 Lore roll.
        </p>
        <RuleBox label="Example" title="The Guardian of the Tomb">
          <p>
            A dead warrior guards the tomb of a forgotten king. A character whose field of Lore is elven history succeeds on the roll and recalls the ruler’s name. When the character speaks it, the guardian sets down its axe and clears the way.
          </p>
        </RuleBox>
        <BookHeading>Swarm of Imps</BookHeading>
        <p>
          Imps are small winged demons with a great many teeth. They move in groups of about ten, which you play as a single adversary. At 0 Health, the entire swarm is scattered.
        </p>
        <p>
          Their claws deal little damage. They prefer to gnaw at whatever is protecting the party, such as a barricaded door or the hull of a ship, until it gives way. Point out the first signs of damage to the players, such as scratching sounds and a cracking plank, so that they can step in.
        </p>
        <BookHeading>Dremora Kynreeve</BookHeading>
        <p>
          The Dremora are horned demon warriors with black and red skin. They come from Oblivion, the world of the Daedra, the powerful beings that mortals think of as demons. Kynreeve is a rank in their army, comparable to captain, and those who hold it take great pride in it.
        </p>
        <p>
          A Kynreeve seeks a worthy opponent. It introduces itself before striking and waits for a reply: “I have given my name. I await yours.” It never refuses a duel, and during one it takes no interest in the other characters. If any of them intervenes, even with a single arrow, the duel is broken and the Kynreeve turns on the entire party. It despises archers and saves them for last.
        </p>
        <p>
          It keeps its promises to the letter. If it has sworn to leave if defeated, it leaves. Its soldiers, however, stay where they are if the oath made no mention of them.
        </p>
      </BookSection>

      <Adversaires titre="The Main Adversary of the Campaign" liste={VAELION} />
      <BookSection>
        <p>
          <Pnj slug="archmage-vaelion-sul">Vaelion Sul</Pnj>, a High Elf archmage, is behind every threat in the campaign. He has had the Numidium rebuilt, a metal giant capable of leveling a city, whose passage blends several versions of the world’s history together. To choose one of them and make it permanent, he needs the Aetherius Pylon, a machine hidden on Masser, the great red moon.
        </p>
        <p>
          Vaelion was a teacher. During the war against the Empire, he sent sixty students into battle, and only four came back. He wants to establish a world in which the Empire never existed, that war never took place, and his students are still alive. Millions of people would never be born there, a consequence he avoids thinking about.
        </p>
        <p>
          The characters meet him in scenario 14, <Link href="/campagne/scenarios/act-iv/the-aetherius-pylon">The Light of the Pylon</Link>. He is polite and attentive, explains his intentions willingly, and responds to insults without losing his temper. He sincerely believes that he can convince the people he is talking to.
        </p>
        <p>
          In combat, he keeps his distance, casts lightning bolts, and attacks the characters operating the Pylon first. Take into account how many combatants are available. If two characters out of four are busy with the machine, the other two face Vaelion and his guards alone and need one or two allies.
        </p>
      </BookSection>

      <BookSection title="Building a Fight">
        <p>
          The following table shows the results of fights that were each simulated many times, with four characters at the level of the act indicated. The simulated characters didn’t heal themselves or use their surroundings. A group of real players usually does much better.
        </p>
        <div className="table-wrap">
          <table className="stat-table">
            <thead>
              <tr>
                <th>Adversaries</th>
                <th>Length</th>
                <th>Characters Down</th>
                <th>Party Victory</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>4 guards (Act I)</td>
                <td>3 rounds</td>
                <td>Rarely</td>
                <td>99%</td>
              </tr>
              <tr>
                <td>1 Centurion</td>
                <td>5 rounds</td>
                <td>0 or 1</td>
                <td>98%</td>
              </tr>
              <tr>
                <td>1 Kynreeve</td>
                <td>4 rounds</td>
                <td>1</td>
                <td>95%</td>
              </tr>
              <tr>
                <td>1 officer, 1 battlemage, 1 archer</td>
                <td>5 rounds</td>
                <td>1</td>
                <td>87%</td>
              </tr>
              <tr>
                <td>Vaelion and his 3 guards (veterans)</td>
                <td>7 rounds</td>
                <td>2</td>
                <td>74%</td>
              </tr>
              <tr>
                <td>1 officer, 1 battlemage, 2 veterans</td>
                <td>7 rounds</td>
                <td>2 or 3</td>
                <td>59%</td>
              </tr>
              <tr>
                <td>1 officer and 4 veterans (Act I)</td>
                <td>7 rounds</td>
                <td>3 or 4</td>
                <td>22%</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          The number of adversaries affects the difficulty more than their individual power does. The party wins almost nine times out of ten against an officer, a battlemage, and an archer. If two veterans replace the archer, it wins only six times out of ten.
        </p>
        <BookHeading>Defining the Stakes</BookHeading>
        <p>
          Before each fight, determine what the adversaries want apart from the characters’ deaths, when they will stop fighting, and which features of the location both sides can use.
        </p>
        <RuleBox label="Example" title="Ambush in the Mountains">
          <p>
            Three bandits are waiting for the party on a trail. They want the mule and its load. If their leader falls, the other two flee. Behind them, a rope bridge crosses a mountain stream. With the bandit’s statistics, this fight is ready to play.
          </p>
        </RuleBox>
        <BookHeading>Adjusting the Fight for the Number of Players</BookHeading>
        <p>
          The fights in the campaign are designed for four characters. For two or three players, add an ally or remove an adversary. Each character also gets an additional skill, as explained in <Link href="/regles/creation-personnage">Character Creation</Link>. For five players, add a guard or a veteran.
        </p>
        <p>
          When there is only one adversary, increase their Health instead, by about a quarter for each player beyond four. The Centurion’s Health therefore goes from 36 to 45 for five players.
        </p>
        <BookHeading>Accounting for Fatigue</BookHeading>
        <p>
          Two easy fights without a night’s rest in between are equivalent to one hard fight. Before you start a new fight, check the characters’ Health and their Wounds, the lasting injuries that impose a penalty on them.
        </p>
        <BookHeading>Overpowering Adversaries</BookHeading>
        <p>
          Some fights can’t be won, such as the encounter with Larethil and her four soldiers in scenario 1. Before the first blow, clearly show the players the danger and at least one way out. In this example, describe the defeated guards in the courtyard, then the sewer that no one is watching.
        </p>
        <p>
          If the players persist, tell them plainly that their characters could die. They remain free to fight, knowing the risks.
        </p>
      </BookSection>

      <BookSection title="Creating an Adversary">
        <p>
          To play a creature that isn’t in this chapter, take the statistics of a comparable adversary and change the description. If you want to adjust the values, change only one of them, by 1 or 2 points.
        </p>
        <ul>
          <li><strong>Wolf.</strong> Guard’s statistics. Its yellow eyes appear among the trees before it attacks with its fangs.</li>
          <li><strong>Troll.</strong> Officer’s statistics. It smells of rotting meat, strikes with both arms, and fears fire.</li>
          <li><strong>Library Ghost.</strong> Tomb Guardian’s statistics. It speaks in a low voice and demands that the books be put back in their places.</li>
        </ul>
      </BookSection>
    </BookPage>
  )
}
