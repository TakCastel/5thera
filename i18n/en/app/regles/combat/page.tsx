import Link from 'next/link'
import { BookHeading } from '@/components/BookHeading'
import { BookPage } from '@/components/BookPage'
import { BookSection } from '@/components/BookSection'
import { RuleBox } from '@/components/RuleBox'

export const metadata = { title: 'Combat and Wounds' }

export default function Page() {
  return (
    <BookPage>
      <h1 className="page-title">Combat and Wounds</h1>

      <BookSection>
        <p>
          This chapter explains how a fight plays out, how your character withstands blows, and how they recover from their injuries. It builds on the basic roll: you roll 1d20, a twenty-sided die, add your bonus in the skill being used, and compare the total to the difficulty class, or DC. This rule is explained in detail in <Link href="/regles">The Rules</Link>.
        </p>
        <p>
          In combat, only the players roll the d20, both to attack and to defend. The game master (GM) controls the opponents but rolls only their damage dice. Each opponent is therefore described by two values, which the GM announces when a roll is made. Their <strong>Guard</strong> is the DC to hit them. Their <strong>Attack</strong> is the DC to avoid their blows. An ordinary bandit has 11 in both.
        </p>
        <p>
          The <strong>damage</strong> dealt by a blow is subtracted from <strong>Health</strong>, which measures how much a combatant can take before collapsing.
        </p>
        <p>
          A complete example, <a href="#combat-du-gue">The Fight at the Ford</a>, appears at the end of the chapter.
        </p>
      </BookSection>

      <BookSection title="How Combat Works">
        <p>
          A fight is divided into rounds. During a <strong>round</strong>, each combatant acts once, and then a new round begins. Most fights last three to five rounds. They end when one side is defeated, flees, negotiates, or surrenders.
        </p>
        <BookHeading>Initiative</BookHeading>
        <p>
          At the start of combat, each player makes a DC 12 Perception roll, called an <strong>initiative roll</strong>. The DC increases to 15 if the party has walked into an ambush. The result determines the order in which the combatants act, and that order stays the same until the end of the fight.
        </p>
        <ol>
          <li>Characters who succeeded on the roll, in the order chosen by their players.</li>
          <li>All the opponents.</li>
          <li>Characters who failed the roll, in the order chosen by their players.</li>
        </ol>
        <BookHeading>Strict Rolls</BookHeading>
        <p>
          Normally, a roll that misses by 1 to 4 points is a success with a complication: the action works but causes a minor problem. A <strong>strict roll</strong> doesn’t allow this margin, and missing by a single point is enough to fail.
        </p>
        <p>
          The strict rolls are attacks, parries, dodges, initiative rolls, rolls made by a character who is down, and Composure rolls, which are used to resist fear. Any other action attempted during a fight follows the normal rule.
        </p>
        <RuleBox label="Example" title="A Stubborn Trapdoor">
          <p>
            In the middle of a fight, Iszara forces open a trapdoor and gets a total 2 points below the DC. This roll isn’t strict. The trapdoor opens, but its handle breaks off, and it can no longer be closed behind the party.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Taking Your Turn">
        <p>
          On your turn, your character can make one <strong>move</strong> and take one <strong>action</strong>, in whichever order you like. Attacking, casting a spell, drinking a potion, getting a companion back up, and forcing a door are all actions. Drawing a weapon, dropping an object, or shouting a few words costs nothing.
        </p>
        <BookHeading>Distances</BookHeading>
        <p>
          Distances aren’t measured in feet. The GM tells you which of the following three categories separates your character from their target.
        </p>
        <ul>
          <li><strong>Adjacent.</strong> The target is within arm’s reach. You must be this close to strike with a melee weapon, get a companion back up, or give them a potion to drink.</li>
          <li><strong>Near.</strong> The target is, for example, on the other side of a room. Your move is enough to become adjacent, and you still have your action.</li>
          <li><strong>Far.</strong> The target is, for example, at the other end of a field. Reaching them takes your whole turn, and your character can’t strike them until the next round.</li>
        </ul>
        <p>
          A bow or an attack spell can reach any visible target, even an adjacent one. A character can move away from an opponent without exposing themselves to an extra blow, but opponents move according to the same rules and can follow.
        </p>
      </BookSection>

      <BookSection title="Attacking">
        <p>
          To attack, make a roll against a DC equal to the target’s Guard. The skill depends on how you attack: Melee Combat for a melee weapon or fists, Archery for a ranged weapon, Destruction for an attack spell. On a success, roll the weapon’s damage. The GM subtracts it from the target’s Health.
        </p>
        <ul>
          <li>Light weapon, fists, or improvised weapon: 1d6.</li>
          <li>One-handed weapon, bow, or crossbow: 1d8.</li>
          <li>Two-handed weapon: 1d10.</li>
        </ul>
        <p>
          An opponent reduced to 0 Health is out of the fight. The player who struck the final blow decides whether the opponent is dead or unconscious.
        </p>
        <RuleBox label="Example" title="A Sword Blow">
          <p>
            Iszara attacks a bandit who has a Guard of 11 and 8 Health. The die shows 7. With her bonus of +4 in Melee Combat, she reaches 11 and hits. Her sword deals 1d8 damage, and the die shows 5. The bandit has 3 Health left.
          </p>
        </RuleBox>
        <BookHeading>Surprise Attacks</BookHeading>
        <p>
          An attack against an opponent who hasn’t noticed your character coming deals 1d6 extra damage. You must first succeed on a Stealth roll, whose DC is set by the GM. In the middle of a fight, hiding is an action: your character spends one round hiding and can’t make a surprise attack until the next.
        </p>
        <BookHeading>Natural 20s</BookHeading>
        <p>
          When the die shows 20 on an attack roll, the blow always hits and deals its maximum damage, which is 8 for a weapon that deals 1d8. The extra die for a surprise attack also deals its maximum, which is 6.
        </p>
      </BookSection>

      <BookSection title="Defending">
        <p>
          When an opponent attacks your character, make a roll against a DC equal to that opponent’s Attack. You can <strong>parry</strong>, using the Defense skill, or <strong>dodge</strong>, using the Athletics skill. On a success, you avoid the blow. On a failure, the GM rolls the damage, which you subtract from your Health.
        </p>
        <p>
          Parrying and dodging work against melee weapons, projectiles, and spells. They don’t use an action. You make a new roll for each blow, even when the same opponent strikes twice. A character in heavy armor can’t dodge.
        </p>
        <BookHeading>Natural 1s</BookHeading>
        <p>
          When the die shows 1 on a parry or a dodge, the blow always hits and deals its maximum damage.
        </p>
        <BookHeading>Armor and Shields</BookHeading>
        <p>
          Light armor reduces the damage of each blow taken by 1, and heavy armor reduces it by 2. However, a blow that hits always deals at least 1 damage. A shield gives a +1 bonus to Defense rolls and takes up one hand.
        </p>
        <p>
          Heavy armor comes with several restrictions, notably on Stealth. They are listed in the equipment table on the <Link href="/regles/creation-personnage">Character Creation</Link> page.
        </p>
        <RuleBox label="Example" title="A Failed Parry">
          <p>
            A bandit with an Attack of 11 strikes at a warrior in heavy armor. The die shows 5. With a bonus of +4 in Defense, the warrior reaches only 9 and fails to parry the blow. The GM rolls 1d6 and gets a 5. The heavy armor absorbs 2 damage, and the warrior loses 3 Health.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Supporting Your Companions">
        <BookHeading>Helping a Companion</BookHeading>
        <p>
          Your character can use their action to help a companion. Describe how they go about it, for example by throwing a handful of flour in the opponent’s eyes. The companion gets a +2 bonus on their next roll.
        </p>
        <BookHeading>Holding a Passage</BookHeading>
        <p>
          A character standing in a doorway or a narrow passage can block it with a successful DC 12 Defense roll. Until that character’s next turn, no opponent can get through. Opponents must attack the character holding the passage or attack from a distance.
        </p>
        <BookHeading>Fighting Alongside an Ally</BookHeading>
        <p>
          A character controlled by the GM, such as a soldier rescued by the party, can fight at the characters’ side. The GM hands the ally over to a player, who can be a different one in each fight. The ally acts right after that player’s character, and the player rolls the dice for them.
        </p>
        <p>
          An ally has a Guard and an Attack, just as an opponent does. Subtract 10 from each of these values to find the ally’s bonuses. A veteran, who has an Attack of 13 and a Guard of 12, therefore adds +3 to attack rolls and +2 to defense rolls.
        </p>
      </BookSection>

      <BookSection title="Dropping to 0 Health">
        <p>
          A character reduced to 0 Health is <strong>down</strong> and takes a <strong>Wound</strong>, which you record on the character sheet. Each Wound imposes a -1 penalty on all the character’s rolls until it is healed. The third Wound is fatal.
        </p>
        <p>
          A character who is down can’t move or act. On each of their turns, they make a DC 10 Athletics roll and take another Wound on a failure. Opponents stop attacking them and turn to the combatants who are still standing.
        </p>
        <BookHeading>Getting a Character Back Up</BookHeading>
        <p>
          An adjacent companion can use their action to get a character who is down back up with a successful DC 10 Restoration or Survival roll. Doing so costs no Magicka. The character regains 1 Health and can act again on their next turn. On a failure, the companion can try again the following round.
        </p>
        <p>
          A healing spell or a potion also gets the character back up, and they then regain all the Health it restores. In every case, the Wound remains.
        </p>
        <RuleBox label="Example" title="Between Life and Death">
          <p>
            Dro’zhan is down with his first Wound. On his turn, he makes the DC 10 Athletics roll. He has a bonus of +2, reduced to +1 by the Wound, and the die shows 8. The total of 9 isn’t enough, and Dro’zhan takes a second Wound. Iszara then reaches him and succeeds on her Survival roll. Dro’zhan gets up with 1 Health and a -2 penalty to all his rolls.
          </p>
        </RuleBox>
        <BookHeading>Death</BookHeading>
        <p>
          Wounds persist after the fight. A character who already has two will therefore die as soon as they drop to 0 Health again. The GM warns the character’s player before the next fight.
        </p>
        <BookHeading>Defeat</BookHeading>
        <p>
          When all the characters are down, the fight is lost and they stop making Athletics rolls. The story continues as described in the scenario. If the scenario gives no instructions, the characters regain consciousness later, robbed or taken prisoner, with 1 Health each.
        </p>
      </BookSection>

      <BookSection title="Other Ways to End a Fight">
        <BookHeading>Using the Surroundings</BookHeading>
        <p>
          Characters can make use of their surroundings, for example by knocking over a brazier, cutting a rope, or closing a gate in front of their pursuers. The player describes what they want to do, and the GM chooses the skill and the DC.
        </p>
        <p>
          If you are the GM, give such an action an effect comparable to that of a successful attack, such as 1d8 damage or a lost turn for the opponent.
        </p>
        <RuleBox label="Example" title="The Sack of Flour">
          <p>
            A heavy sack of flour is hanging above a bandit. Iszara wants to untie the rope that holds it, and the GM calls for a DC 12 Athletics roll. Her total is 15. The sack crashes down on the bandit and deals 1d8 damage.
          </p>
        </RuleBox>
        <BookHeading>Negotiating</BookHeading>
        <p>
          A Speech roll can persuade an opponent to stop fighting. The DC is equal to 10 plus the opponent’s bonus in the skill they use to resist, or 11 for a bandit whose bonus is +1. An opponent is more willing to listen when half their companions are out of the fight.
        </p>
        <BookHeading>Retreating</BookHeading>
        <p>
          The party decides together to retreat at the start of a round, and doing so takes up the entire round. Each character who is still standing makes an Athletics roll to run or a Stealth roll to slip away. The DC is the Attack of the strongest opponent. A character who is down doesn’t roll, but a companion must carry them.
        </p>
        <p>
          If at least half the rolls succeed, the whole party escapes. Successes with a complication count as successes. However, any character whose total is below the DC and who had an adjacent opponent must parry or dodge one last blow on the way out.
        </p>
        <p>
          If more than half the rolls are failures, no one escapes. The opponents take their turns normally, without any extra attacks, and the party can try again the following round.
        </p>
        <RuleBox label="Example" title="A Successful Retreat">
          <p>
            The party is running from bandits whose Attack is 11. Iszara gets a 14, Dro’zhan a 9, and Oriane a 4. Dro’zhan is 2 points short, so his roll is a success with a complication. Two rolls out of three have therefore succeeded, and the party escapes. A bandit was adjacent to Dro’zhan, who must avoid one last blow before he rejoins his companions.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Resting">
        <p>
          Characters recover Health and <strong>Magicka</strong>, the points used to cast spells, by resting. There are two kinds of rest.
        </p>
        <div className="table-wrap">
          <table className="stat-table">
            <thead>
              <tr>
                <th>Rest</th>
                <th>Effect</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <strong>Short rest</strong>
                  <small>ten quiet minutes, only once after each fight</small>
                </td>
                <td>1d6 Health and 2 Magicka</td>
              </tr>
              <tr>
                <td>
                  <strong>Safe night</strong>
                  <small>a night with a roof, a fire, and someone on watch</small>
                </td>
                <td>All Health and Magicka, and no more than one Wound healed per wounded character</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          Resting can never take a character above their maximum. A character who has 12 Health out of 14 and rolls a 5 therefore goes back up to 14. A night that is interrupted, by a wolf attack for example, provides only the benefits of a short rest.
        </p>
        <BookHeading>Healing a Wound</BookHeading>
        <p>
          During a safe night, the wounded character or one of their companions can heal a Wound with a successful DC 12 Restoration roll. This roll can be made even with a bonus of 0 and costs no Magicka. A success removes the Wound.
        </p>
        <p>
          A success with a complication also removes it but might, for example, use up the entire supply of bandages. On a failure, the party must wait until the next night, because only one roll per night is allowed for each wounded character.
        </p>
      </BookSection>

      <div id="combat-du-gue" />
      <BookSection title="The Fight at the Ford">
        <p>
          This example follows a complete fight, round by round. A flood has washed away a bridge, and three bandits are extorting money from travelers at the only ford on the river. Three characters arrive at the riverbank.
        </p>
        <ul>
          <li>Iszara is a warrior and a Redguard, one of a desert people renowned for their fighters.</li>
          <li>Dro’zhan is a thief and a Khajiit, one of the cat-folk, and prefers to fight with a bow.</li>
          <li>Oriane is a mage and a Breton, one of a human people with a gift for magic.</li>
        </ul>
        <div className="table-wrap">
          <table className="stat-table">
            <thead>
              <tr>
                <th>Character</th>
                <th>Health</th>
                <th>Magicka</th>
                <th>Attacks With</th>
                <th>Defends With</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <strong>Iszara, Redguard</strong>
                  <small>Sword (1d8), shield, heavy armor (-2 damage)</small>
                </td>
                <td>14</td>
                <td>0</td>
                <td>Melee Combat +4</td>
                <td>Defense +4, +1 for the shield</td>
              </tr>
              <tr>
                <td>
                  <strong>Dro’zhan, Khajiit</strong>
                  <small>Bow (1d8), dagger (1d6), light armor (-1 damage)</small>
                </td>
                <td>12</td>
                <td>0</td>
                <td>Archery +4, Melee Combat +2</td>
                <td>Athletics +2</td>
              </tr>
              <tr>
                <td>
                  <strong>Oriane, Breton</strong>
                  <small>Destruction +4, Restoration +4, Alteration +4, Illusion +2, no armor</small>
                </td>
                <td>10</td>
                <td>18</td>
                <td>Destruction +4</td>
                <td>Athletics +0</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          The bandits are led by a former soldier. To tell the other two apart, the GM calls them Stretch and Red.
        </p>
        <div className="table-wrap">
          <table className="stat-table">
            <thead>
              <tr>
                <th>Opponent</th>
                <th>Health</th>
                <th>Guard</th>
                <th>Attack</th>
                <th>Damage</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Two bandits (Stretch and Red)</td>
                <td>8</td>
                <td>11</td>
                <td>11</td>
                <td>1d6</td>
              </tr>
              <tr>
                <td>The leader, a former soldier</td>
                <td>12</td>
                <td>12</td>
                <td>13</td>
                <td>1d8</td>
              </tr>
            </tbody>
          </table>
        </div>
        <BookHeading>Before the Fight</BookHeading>
        <p>
          The leader demands ten septims, the currency of the Empire, for each traveler. While Iszara argues over the price, Dro’zhan slips into the reeds. The GM calls for a DC 10 Stealth roll. The die shows 9 and Dro’zhan has a bonus of +4, for a total of 13. His first attack will be a surprise attack.
        </p>
        <p>
          The negotiation fails, and the leader draws her sword. Each player makes the initiative roll, a DC 12 Perception roll.
        </p>
        <ul>
          <li>Iszara: 11 on the die, +2, total 13. Success.</li>
          <li>Dro’zhan: 8 on the die, +4, total 12. Success.</li>
          <li>Oriane: 7 on the die, +2, total 9. The roll is strict, so this is a failure.</li>
        </ul>
        <p>
          Iszara and Dro’zhan will therefore act before the bandits, and Oriane after them.
        </p>
        <BookHeading>First Round</BookHeading>
        <p>
          Dro’zhan shoots at the leader. The die shows 10, and his bonus of +4 in Archery brings the total to 14, against a Guard of 12. The arrow deals 5 damage, and the surprise adds 4 more. The leader goes from 12 Health to 3.
        </p>
        <p>
          Iszara attacks Stretch. She rolls a 6, for a total of 10 against a Guard of 11. She is only one point short, but an attack is a strict roll, and the blow misses.
        </p>
        <p>
          The bandits act next. Stretch strikes at Iszara, who rolls a 12, adds 4 for Defense and 1 for her shield, and parries with a total of 17 against an Attack of 11. Red goes around the warrior and attacks Oriane. She has no bonus in Athletics, and her roll of 8 isn’t enough to dodge. She takes 5 damage and drops to 5 Health.
        </p>
        <p>
          The leader reaches Dro’zhan in the reeds. He rolls a 9, for a total of 11 with his Athletics bonus, against an Attack of 13. His light armor reduces the 6 damage to 5, and he goes from 12 Health to 7.
        </p>
        <p>
          Oriane acts last and casts Firebolt at Red. This minor spell costs 1 Magicka, and her supply goes from 18 to 17. The die shows 13, for a total of 17 against a Guard of 11. Red takes 4 damage and loses half his Health.
        </p>
        <BookHeading>Second Round</BookHeading>
        <p>
          The leader is adjacent to Dro’zhan, which doesn’t prevent him from using his bow. He rolls a 12, for a total of 16, and hits. The arrow deals only 2 damage, and the leader has 1 Health left.
        </p>
        <p>
          Iszara attacks Stretch again and rolls a natural 20. Her sword deals its maximum damage of 8, and Stretch drops to 0 Health. Since Iszara struck the final blow, her player decides that the bandit is unconscious.
        </p>
        <p>
          Red, who has lost half his Health, flees across the river. The leader strikes at Dro’zhan, who rolls a natural 1 on his dodge. The blow deals its maximum damage of 8, reduced to 7 by his armor. Dro’zhan drops to 0 Health and takes a Wound.
        </p>
        <p>
          Oriane has a choice to make. Healing Hands requires touching the injured character, who is too far away. Greater Healing would get him back up from a distance for 3 Magicka, but the leader would still be standing over him. She decides instead to cast Lightning Bolt, another minor spell, and her Magicka drops to 16. The die shows 11, for a total of 15 against a Guard of 12. The bolt deals 3 damage and takes the leader out of the fight.
        </p>
        <BookHeading>Third Round</BookHeading>
        <p>
          There are no opponents left, but Dro’zhan is still down. On his turn, he will have to succeed on a DC 10 Athletics roll, with a -1 penalty for his Wound, or take a second one.
        </p>
        <p>
          He and Iszara both succeeded on their initiative rolls and can act in whichever order they choose, so the warrior goes first. She reaches Dro’zhan and tries to get him back up with a DC 10 Survival roll. The die shows 3, for a total of 7. This roll isn’t strict. Since she is only 3 points short, it is a success with a complication.
        </p>
        <p>
          Dro’zhan gets up with 1 Health. As a complication, the GM decides that Iszara lost sight of Red while she was bent over the injured thief. Red will be able to warn his accomplices.
        </p>
        <BookHeading>After the Fight</BookHeading>
        <p>
          The three characters take a short rest on the riverbank. Each of them recovers 1d6 Health and 2 Magicka, up to their maximum.
        </p>
        <ul>
          <li>Iszara wasn’t hit and stays at 14 Health.</li>
          <li>Dro’zhan recovers 4 Health and goes up to 5.</li>
          <li>Oriane recovers 3 Health and goes up to 8. Her Magicka returns to 18.</li>
        </ul>
        <p>
          Dro’zhan still has his Wound and its -1 penalty. Oriane, who has a bonus of +4 in Restoration, can try to heal it if the party finds shelter for the night.
        </p>
      </BookSection>

      <RuleBox label="Advice" title="Speeding Up Combat">
        <p>
          If you are the GM, ask the next player what they intend to do while the current player is rolling dice. Also keep track of the opponents’ Health where everyone can see it, so that players can choose their targets without having to ask you.
        </p>
        <p>
          The opponents’ statistics are in the <Link href="/regles/adversaires">Bestiary and Adversaries</Link> chapter, which only the GM should read.
        </p>
      </RuleBox>
    </BookPage>
  )
}
