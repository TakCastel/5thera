import Link from 'next/link'
import { Adversaires, type Adversaire } from '@/components/Adversaires'
import { BookHeading } from '@/components/BookHeading'
import { BookPage } from '@/components/BookPage'
import { BookSection } from '@/components/BookSection'
import { Pnj } from '@/components/Pnj'
import { RuleBox } from '@/components/RuleBox'

export const metadata = { title: 'Bestiary and Adversaries' }

const MORTELS: readonly Adversaire[] = [
  { nom: 'Guard or bandit', sante: 8, garde: 11, attaque: 11, degats: '1d6', note: 'Runs away or surrenders after losing half its Health.' },
  {
    nom: 'Veteran, Thalmor soldier, archer',
    sante: 12,
    garde: 12,
    attaque: 13,
    degats: '1d8',
    note: 'Targets whoever is carrying the object it was sent for.'
  },
  {
    nom: 'Battlemage',
    sante: 12,
    garde: 13,
    attaque: 14,
    degats: '1d10',
    note: 'Stays far away and hides allies in smoke.'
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
    note: 'Armor 2. Loses a turn if someone cuts its steam pipe.'
  }
]

const SURNATURELS: readonly Adversaire[] = [
  { nom: 'Tomb Guardian', sante: 14, garde: 12, attaque: 14, degats: '1d8', note: 'Restoration spells hurt it. They deal their usual amount as damage, plus 1d6.' },
  {
    nom: 'Swarm of Imps',
    sante: 8,
    garde: 12,
    attaque: 12,
    degats: '1d4',
    note: 'If nobody stops it, it gnaws at the party’s shelter instead of attacking the characters.'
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
          On the roads of Tamriel, the people who attack you are mostly just hungry. Under the mountains, machines still guard the halls of a vanished people, and in some tombs a dead man stands waiting with an axe in his hand. Here is who they are, what they want, and how they fight.
        </p>
        <p>
          Use them as they are, for the campaign or for fights of your own. If you’re new to this, start with the <Link href="/regles/combat">Combat and Wounds</Link> page, which walks you through an entire fight.
        </p>
      </BookSection>

      <BookSection title="How to read an enemy’s numbers">
        <p>
          The players roll the twenty-sided die to attack and to defend themselves. You roll only damage, and four numbers are all you need.
        </p>
        <ul>
          <li><strong>Health</strong>: how much damage it can take. At 0, it’s out of the fight.</li>
          <li><strong>Guard</strong>: the total needed to hit it.</li>
          <li><strong>Attack</strong>: the total needed to avoid its blows.</li>
          <li><strong>Damage</strong>: the dice you roll when it hits.</li>
        </ul>
        <p>
          A bandit has a Guard of 11 and an Attack of 11. You tell the player, “He jumps down from the wagon with a hatchet in his hand. Give me an 11 or better to avoid it.” The player gets 8. You roll 1d6, you get 4, and their character loses 4 Health.
        </p>
        <p>
          “Armor 2” takes 2 damage off every hit, but never brings it below 1. A sword that deals 5 therefore removes only 3 Health. “2 attacks per round” means the enemy can strike two characters, or the same one twice.
        </p>
        <BookHeading>Who it attacks</BookHeading>
        <p>
          Think about what it wants. A thief goes for the bag, a guard for whoever is running away. If nothing better comes to mind, it picks the closest character, and it never strikes a character who is down.
        </p>
        <p>
          Enemies move the way players do: when the target is near, they run up and strike in the same turn, and when it’s far, they spend their turn running. Archers and mages don’t need to move.
        </p>
        <BookHeading>When the players want to fool it</BookHeading>
        <p>
          “We’re here to relieve the guard,” announces one of the players, whose character is wearing a helmet too big for her. To tell a lie or sneak past, the DC is 10 + the enemy’s skill. If the scenario doesn’t give one, use these:
        </p>
        <ul>
          <li>+1 for a guard;</li>
          <li>+2 for a veteran;</li>
          <li>+3 for a battlemage;</li>
          <li>+4 for an officer.</li>
        </ul>
        <p>
          So she needs an 11 in Speech to convince the guard, and a 14 if the officer happens to come by.
        </p>
      </BookSection>

      <Adversaires titre="Soldiers and bandits" liste={MORTELS} />
      <BookSection>
        <BookHeading>Guard or bandit</BookHeading>
        <p>
          He took up a spear because the harvest was bad, or because his cousin got him the job. He’s badly paid, his feet are cold, and he has no wish to die. He yells when he attacks, to give himself courage and to call his friends.
        </p>
        <p>
          At half his Health, he runs. If someone blocks his way, he throws down his weapon, and if they spare his life, he tells them everything. “The chest, I know where it is! I’m the one who carried it!” Use him to give the players whatever piece of information they’re missing.
        </p>
        <BookHeading>Veteran, Thalmor soldier, or archer</BookHeading>
        <p>
          This one has been to war, and he keeps quiet. He watches the party, then goes for whoever is carrying the object his superiors want. Failing that, he attacks the most encumbered character, such as someone carrying a wounded friend.
        </p>
        <p>
          Your players will often run into soldiers of the Thalmor, the faction that rules the High Elves and the great enemy of the campaign. They fight in pairs. While one attacks from the front, the other circles around behind. Tell the players it’s happening, so they can react: “The one on the left steps back without taking his eyes off you. And the other one, you can’t see him anymore.”
        </p>
        <p>
          When their officer gives the order, they withdraw in good order and take their wounded with them. They will be back, and there will be more of them.
        </p>
        <BookHeading>Battlemage</BookHeading>
        <p>
          An army pays him a fortune, and he lets other people do the fighting in front of him. He usually spends his first turn getting in the party’s way. He blinds the archer, fills a hallway with smoke, or raises a wall of ice in front of the warrior, then casts his spells from a distance.
        </p>
        <p>
          Close combat terrifies him. As soon as a character gets beside him, he wastes his turn breaking away. Show that fear from the start by having him back up every time the players take a step, and they’ll know what to do.
        </p>
        <BookHeading>Officer</BookHeading>
        <p>
          The officer is in command, and the guards won’t run while their officer is still standing. Officers come for one specific thing and leave as soon as they have it. The Calm spell makes them lower their weapon for only one round. The campaign has two of them, with the same numbers and opposite personalities.
        </p>
        <p>
          <Pnj slug="mercenary-captain-cassian-vel">Cassian Vel</Pnj> is a mercenary captain. In scenario 7, the High Elves pay him to rob the party as they come out of a ruin. He wants to bring all his people home alive, so he bargains for a long time. If that fails, he says “Pity” and draws his sword. At half his Health, he puts it down and asks to leave with his company.
        </p>
        <p>
          <Pnj slug="justiciar-larethil">Larethil</Pnj> is a Thalmor Justiciar, an officer whose job is to eliminate witnesses. She hunts the party from scenario 1 onward. She is courteous to everyone and never raises her voice. “Step back, if you please.” She keeps coming while her soldiers fall.
        </p>
      </BookSection>

      <Adversaires titre="Dwemer machines" liste={MACHINES} />
      <BookSection>
        <p>
          The Dwemer, a people of inventors also called the Dwarves, all vanished on the same day thousands of years ago, and nobody really knows why. In their underground cities, the lamps are still lit and steam still runs through the pipes. Their machines are still working too, and they attack visitors.
        </p>
        <BookHeading>Spider or Sphere</BookHeading>
        <p>
          The Spider is as big as a dog, and you hear its metal legs on the stone before you see it. The Sphere comes rolling in, then unfolds in front of you, with a blade for an arm. Some patrol their room, always along the same path. Others sleep until a noise, a source of heat, or a loose floor slab wakes them.
        </p>
        <p>
          Patient players can avoid them. They only have to watch one full patrol, then slip past behind the machine.
        </p>
        <p>
          It doesn’t speak, surrender, or run. But it never leaves its room, and a party in bad shape will be safe on the other side of the door.
        </p>
        <BookHeading>Centurion</BookHeading>
        <p>
          This is the most dangerous of the machines, a steam-powered giant as tall as two men. Take your time when it wakes up. First comes a hiss. Metal plates shift in the dark, and hot water drips onto the floor. Then an enormous arm slowly rises, and centuries of dust fall from its shoulder.
        </p>
        <p>
          It strikes the closest character, or the loudest. A party that stands still and trades blows with it may well lose. Show them what it can do before the fight, for instance with an old suit of armor crushed flat against the wall.
        </p>
        <p>
          Give the players a way out, too. A thick pipe feeds the giant its steam, and a DC 12 Perception roll is enough to notice it. Someone can cut it with a DC 13 Lockpicking roll, or by striking it, which also takes a 13. Steam screams out, and the Centurion loses a turn. Also include a door too low for it, in case the party would rather run.
        </p>
      </BookSection>

      <Adversaires titre="The dead and the demons" liste={SURNATURELS} />
      <BookSection>
        <BookHeading>Tomb Guardian</BookHeading>
        <p>
          In life, he swore to guard a door or a hall, and he is keeping his word. When someone approaches, he slowly turns his head, takes his axe down from the wall, and steps in front of the way through.
        </p>
        <p>
          The characters can persuade him instead of fighting him, with the right name, an offering, or an order in his own language. To know which one will work, they need a character whose field of Lore covers it, and a DC 13 Lore roll.
        </p>
        <p>
          Say the dead man is guarding a king’s tomb, and the party’s historian makes the roll. She speaks the king’s name, which no one has said in that hall for centuries. The dead man lowers his axe and stands aside.
        </p>
        <BookHeading>Swarm of Imps</BookHeading>
        <p>
          Imps are small winged demons with a lot of teeth. They come ten at a time, shoving each other, and you play them as a single enemy. At 0 Health, the whole swarm has scattered.
        </p>
        <p>
          Their claws don’t do much harm. They would rather gnaw at whatever is sheltering the party, a barricaded door or the hull of a ship, until it gives way. Warn the players: “Something’s scratching under the hull, and a plank just cracked.” Then ask them who’s going down to look.
        </p>
        <BookHeading>Dremora Kynreeve</BookHeading>
        <p>
          The Dremora are horned demon warriors with black and red skin. They come from Oblivion, the realm of the Daedra. A Kynreeve is roughly a captain in their army, and very proud of his rank. He wants an opponent worthy of him, and he introduces himself before he strikes. “I have spoken my name. I await yours.”
        </p>
        <p>
          He never refuses a duel, and once he’s in one, he forgets everything else. If a friend of the duelist interferes, even with a single arrow, the duel is broken and he turns on the whole party. He despises archers and saves the pleasure of killing them for last.
        </p>
        <p>
          He keeps his promises to the letter. If the players make him swear to leave if he loses, he will leave. If they forgot to mention his soldiers, the soldiers will stay.
        </p>
      </BookSection>

      <Adversaires titre="The main villain of the campaign" liste={VAELION} />
      <BookSection>
        <p>
          <Pnj slug="archmage-vaelion-sul">Vaelion Sul</Pnj> is a High Elf archmage, and every enemy in the campaign answers to him. He has had the Numidium rebuilt, a metal giant that crushes cities by walking on them. Wherever the giant goes, several histories of the world run together. What he still lacks is the Aetherius Pylon, a machine hidden on Masser, the great red moon, which would let him choose one of those histories and keep it.
        </p>
        <p>
          He used to be a teacher. During the war against the Empire, he sent sixty students into battle, and four came back. He wants a world where the Empire never existed, where that war never happened, and where his students are still alive. Millions of people would never be born there, and he avoids thinking about it.
        </p>
        <p>
          Your players meet him in scenario 14, <Link href="/campagne/scenarios/act-iv/the-aetherius-pylon">The Light of the Pylon</Link>. Play him as polite and attentive. He is happy to explain his idea, he answers insults without getting angry, and he truly believes he can win people over.
        </p>
        <p>
          When he fights, he first attacks the characters who are handling the Pylon, from the safety of a screen of burning light. So count your fighters. If two players out of four are working on the machine, only two are left to face him and his guards, and they’ll need an ally or two.
        </p>
      </BookSection>

      <BookSection title="How many enemies to put in a fight">
        <p>
          These results come from fights simulated a great many times, with four characters at the level of the act shown. They fought without healing or using their surroundings, so your players will do noticeably better.
        </p>
        <div className="table-wrap">
          <table className="stat-table">
            <thead>
              <tr>
                <th>Adversaries</th>
                <th>Length</th>
                <th>Characters down</th>
                <th>Party wins</th>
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
                <td>1 officer, 1 mage, 1 archer</td>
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
                <td>1 officer, 1 mage, 2 veterans</td>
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
          Above all, watch out for numbers. An officer, a mage, and an archer lose almost nine times out of ten. Replace the archer with two veterans, and the party wins only six times out of ten.
        </p>
        <BookHeading>If you don’t have four players</BookHeading>
        <p>
          With two or three players, add an ally, or remove an enemy if you prefer. The <Link href="/regles/creation-personnage">Character Creation</Link> page also gives them an extra skill. With five, add a guard or a veteran.
        </p>
        <p>
          Against a single enemy, raise its Health instead, by about a quarter for each player above four. The Centurion goes from 36 to 45 for five players.
        </p>
        <BookHeading>If the party is already worn out</BookHeading>
        <p>
          Two easy fights without a night’s rest are as hard as one difficult fight. Check everyone’s Health and Wounds before you start another.
        </p>
        <BookHeading>If the enemy is too strong</BookHeading>
        <p>
          Some fights can’t be won, like the encounter with Larethil and four soldiers in the first scenario. Before the first blow, show the danger and at least one way out. “Five elves are holding the courtyard, and the guards are already on the ground. Right next to you, nobody is watching the sewer.”
        </p>
        <p>
          If the players insist, be blunt: “If you stay, you are going to die.” They have the right to stay, as long as they know what they’re risking.
        </p>
      </BookSection>

      <RuleBox label="Advice" title="Three questions to ask yourself before every fight">
        <ul>
          <li>What do the enemies want, besides killing the characters?</li>
          <li>When will they stop?</li>
          <li>What can the players use in their surroundings?</li>
        </ul>
        <p>
          Three bandits are waiting for the party on a mountain trail. They want the mule and what it’s carrying. If their leader falls, the other two will leave. Behind them, a rope bridge crosses a rushing stream. Add the bandit’s numbers, and you’re ready to play.
        </p>
      </RuleBox>

      <BookSection title="Making up an enemy without doing the math">
        <p>
          For a creature that isn’t listed here, borrow the numbers of an enemy that resembles it and change the description.
        </p>
        <ul>
          <li><strong>A wolf</strong> plays like a guard. Describe two yellow eyes between the trees, then the fangs.</li>
          <li><strong>A troll</strong> plays like an officer. It stinks of rotten meat, swings with both arms, and fears fire.</li>
          <li><strong>A library ghost</strong> plays like a Tomb Guardian. It speaks in a very low voice, and it wants you to put the book back.</li>
        </ul>
        <p>
          If you really want to change the numbers, change only one, by 1 or 2 points.
        </p>
      </BookSection>
    </BookPage>
  )
}
