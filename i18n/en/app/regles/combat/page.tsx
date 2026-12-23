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
          A bandit bursts out of the brush and swings an axe at your character. You can throw up your shield or leap aside, and if you’re too slow, you’ll take it in the shoulder. The GM, who is telling the story, stops talking and looks at you. It’s your turn to roll.
        </p>
        <p>
          In this game, the twenty-sided die always stays in the players’ hands, whether they are attacking or defending. The GM plays the enemies but rolls only their damage.
        </p>
        <p>
          An enemy comes down to two numbers, which the GM tells you when you need them. Its <strong>Guard</strong> is the total you must reach to hit it, and its <strong>Attack</strong> is the total you must reach to avoid its blows. An ordinary bandit has 11 and 11.
        </p>
        <p>
          Combat is played in rounds. Everyone acts once, players and enemies alike, then you start over. Most fights are finished in three to five rounds. You can also run, bargain, or surrender.
        </p>
        <p>
          The rules below follow a brawl in an old mill, where three bandits are playing cards next to the sacks they stole. If you would rather start with a full example of play, <a href="#combat-du-gue">read the fight at the ford first</a>.
        </p>
      </BookSection>

      <BookSection title="Who goes first">
        <p>
          Your character pushes open the door of the mill. Before the first blow, each player rolls 1d20, the twenty-sided die, and adds their Perception. You need a 12, or a 15 if the party has walked into an ambush. This roll sets the order for the whole fight:
        </p>
        <ol>
          <li>the players who succeeded, in whatever order they choose;</li>
          <li>all the enemies;</li>
          <li>the players who failed, also in whatever order they choose.</li>
        </ol>
        <p>
          You have +2 in Perception and the die shows 11, for a total of 13. The three bandits are still groping for their weapons under the table when the GM asks what you do.
        </p>
      </BookSection>

      <BookSection title="What you can do on your turn">
        <p>
          On your turn you get one move and one action, in either order. An action is anything that takes real effort: attacking, casting a spell, drinking a potion, getting a friend back up, forcing a door.
        </p>
        <p>
          Drawing a weapon, dropping something, or shouting costs nothing. So you can run to the table, draw your sword, call the biggest of the three a chicken thief, and hit him, all in the same turn.
        </p>
        <BookHeading>How far away is the enemy?</BookHeading>
        <p>
          Nobody counts meters. Ask the GM, who has three possible answers.
        </p>
        <ul>
          <li><strong>Beside you.</strong> You can strike right away. This is also how close you must be to get a friend back up or give them a potion.</li>
          <li><strong>Near,</strong> like the card players on the other side of the room. Your move brings you right up to them, and you still have your action.</li>
          <li><strong>Far,</strong> like a lookout at the end of a field. You spend your whole turn running, and you can strike on the next one.</li>
        </ul>
        <p>
          A bow or an attack spell can hit any target you can see, even one right on top of you. You can step away from an enemy without risk, but enemies move the same way you do, and this one will probably follow.
        </p>
        <BookHeading>Attacking</BookHeading>
        <p>
          Roll 1d20 and add your skill: Melee Combat for a sword or your fists, Archery for a bow, Destruction for a spell. If you reach the enemy’s Guard, you hit, and you roll your weapon’s damage.
        </p>
        <ul>
          <li>Light weapon, fists, or chair leg: 1d6.</li>
          <li>One-handed weapon, bow, or crossbow: 1d8.</li>
          <li>Two-handed weapon: 1d10.</li>
        </ul>
        <p>
          The GM subtracts the damage from the enemy’s Health, which is how much punishment it can take. At 0, the enemy is out of the fight.
        </p>
        <p>
          The big bandit lurches to his feet and knocks the table over. He has a Guard of 11 and 8 Health. With your +4 in Melee Combat and a 7 on the die, you get 11, just enough. You roll 1d8 for the sword and get 5. He has 3 Health left, and he yells for the other two to help him.
        </p>
        <BookHeading>Attacking by surprise</BookHeading>
        <p>
          An enemy who didn’t see you coming takes an extra 1d6 damage. First you must succeed on a Stealth roll, at a difficulty set by the GM. In the middle of a fight, hiding takes your action: you slip behind the millstone this round, and on the next you spring out at someone’s back.
        </p>
        <BookHeading>Avoiding a blow</BookHeading>
        <p>
          “The big one swings back at you,” says the GM. “Give me an 11 or better.” You roll 1d20 and add your Defense. His Attack is 11, so on an 11 or higher you parry without a scratch. But the die shows 5, and with your +4 you only get to 9. The GM rolls 1d6 and announces 5 damage, which you subtract from your Health.
        </p>
        <p>
          You can also dodge, using Athletics instead of Defense, unless you’re wearing heavy armor. Parrying and dodging both work against a sword, an arrow, or a lightning bolt. They are free, and you roll again for every blow that comes at you, even if the same enemy strikes twice.
        </p>
        <BookHeading>When the die shows 20 or 1</BookHeading>
        <p>
          A 20 on an attack always hits and deals maximum damage, which is 8 for a 1d8 sword. If you attacked by surprise, the extra die also counts as its maximum, 6.
        </p>
        <p>
          A 1 when you parry or dodge does the reverse: the enemy hits you for maximum damage.
        </p>
        <BookHeading>When you miss by a single point</BookHeading>
        <p>
          Elsewhere in the game, if you fall short by 4 points or less, you still succeed and the GM adds a minor complication. In combat, falling short by a single point is enough to fail an attack, a parry, or a dodge. The same strict rule applies to the Perception roll at the start of a fight, to the rolls of a character who is down, and to Composure, which keeps you from panicking.
        </p>
        <p>
          All other rolls follow the usual rule. Say you force the trapdoor in the mill and fall short by 2: it opens, but the handle comes off in your hand, and you won’t be able to close it behind you.
        </p>
        <BookHeading>Helping or protecting a friend</BookHeading>
        <p>
          To help, spend your action and describe what you do. You throw a handful of flour in the bandit’s face, and your friend adds +2 to their next roll while he wipes his eyes.
        </p>
        <p>
          To protect, plant yourself in a doorway or a narrow passage and make a DC 12 Defense roll, meaning you need 12 or more. If you succeed, nobody gets past you until your next turn. The enemies have to deal with you or shoot from a distance.
        </p>
      </BookSection>

      <BookSection title="Armor and shields">
        <p>
          Every hit you take deals 1 less damage if you’re wearing light armor, and 2 less if you’re wearing heavy armor. The big bandit’s 5 damage would drop to 3 against heavy armor. No armor can reduce a hit below 1 damage.
        </p>
        <p>
          A shield gives you +1 on Defense rolls and takes up one hand.
        </p>
        <p>
          Heavy armor is also noisy, and it has other drawbacks. Look at the table on the <Link href="/regles/creation-personnage">Character Creation</Link> page before you choose it.
        </p>
      </BookSection>

      <BookSection title="When you drop to 0 Health">
        <p>
          Your character collapses and takes a <strong>Wound</strong>, which you write on your character sheet. Each Wound gives you -1 on all your rolls until someone treats it. The third one kills you.
        </p>
        <p>
          While you’re down, you are fighting to stay alive. On each of your turns, make a DC 10 Athletics roll. Each failure adds a Wound. The enemies leave you alone and turn on whoever is still standing.
        </p>
        <BookHeading>Getting a friend back up</BookHeading>
        <p>
          Get right beside them, spend your action, and succeed on a DC 10 Restoration or Survival roll. A tight bandage, a couple of slaps, and their eyes open. They have 1 Health and can act on their next turn. If you fail, you can try again next round. This costs no Magicka.
        </p>
        <p>
          A healing spell or a potion also gets them up, with all the Health it restores. Either way, the Wound remains.
        </p>
        <p>
          Suppose things go badly at the mill and you go down between two sacks with your first Wound. You have +2 in Athletics, -1 for the Wound, and the die shows 8. That makes 9, you needed 10, and there’s your second Wound. One of your friends breaks away from her bandit, drops to her knees in the flour, and makes her roll. You’re back on your feet with 1 Health and -2 on all your rolls, and the fight goes on.
        </p>
        <BookHeading>Dying or losing the fight</BookHeading>
        <p>
          Wounds don’t go away when the fight ends. A character who already has two will die the next time they drop to 0 Health, and the GM must warn that player before the next brawl.
        </p>
        <p>
          An enemy at 0 Health stops fighting. Whoever struck the last blow decides whether the enemy is dead or knocked out.
        </p>
        <p>
          If all the characters are down, the GM stops asking for rolls. The fight is lost, and the story goes on the way the scenario says it should. If the scenario doesn’t say, the party wakes up later, robbed or held prisoner, with 1 Health each.
        </p>
      </BookSection>

      <BookSection title="Resting">
        <p>
          After a fight, the party has two ways to recover.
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
                  <strong>Catch your breath</strong>
                  <small>ten quiet minutes, only once after each fight</small>
                </td>
                <td>1d6 Health and 2 Magicka</td>
              </tr>
              <tr>
                <td>
                  <strong>Safe night</strong>
                  <small>a roof, a fire, and someone on watch</small>
                </td>
                <td>All Health and all Magicka, and at most one Wound healed per wounded character</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          Nobody can go above their maximum. If you’re at 12 out of 14 and the die shows 5, you go back up to 14. And if wolves wake you in the middle of the night, it only counts as a ten-minute rest.
        </p>
        <BookHeading>Healing a Wound</BookHeading>
        <p>
          During a safe night, a friend or the wounded character cleans the wound, stitches it up, and changes the bandage. Whoever does it makes a DC 12 Restoration roll, even with 0 in the skill, and spends no Magicka. A success removes one Wound.
        </p>
        <p>
          If the roll falls short by 4 points or less, the Wound still goes away, but there is a complication: perhaps it took every bandage you had. Any lower and you must wait until the next night, because each wounded character gets only one roll per night.
        </p>
      </BookSection>

      <BookSection title="Winning without swinging a sword">
        <BookHeading>Using your surroundings</BookHeading>
        <p>
          Listen closely when the GM describes the place, because a brazier can be tipped over, a rope can be cut, and a gate can be slammed in your pursuers’ faces. Suggest your idea, and the GM picks the skill and the difficulty.
        </p>
        <p>
          “That sack of flour hanging from the ceiling, what’s holding it up?” asks one of the players. “A rope, right next to you,” says the GM, who can see where this is going. It will take a DC 12 Athletics roll to let it go at the right moment. She gets a 15, and the sack comes crashing down on the bandit underneath.
        </p>
        <p>
          Advice for the GM: give ideas like this a result the players can see, such as 1d8 damage or a lost turn for the enemy.
        </p>
        <BookHeading>Talking</BookHeading>
        <p>
          A Speech roll can stop an enemy. The DC is 10 + the skill they use to resist you, so 11 against a bandit with +1. Wait until half of his friends are on the floor, and he’ll be a much better listener.
        </p>
        <p>
          “Your boss isn’t getting up tonight. The door’s behind you, and me, I never saw you.” The last bandit in the mill looks at the door, and the GM has you roll.
        </p>
        <BookHeading>Running away</BookHeading>
        <p>
          You decide to flee as a group, at the start of a round, and it takes the whole round. Everyone rolls Athletics to run or Stealth to disappear, against the Attack of the strongest enemy. A friend who is down doesn’t roll, as long as someone carries them.
        </p>
        <p>
          If at least half the players succeed, the whole group gets away. A roll that falls short by 4 points or less counts as a success, but with a risk. Any player who rolled below the DC and had an enemy beside them must parry or dodge one last blow on the way out.
        </p>
        <p>
          If more than half the players fail, nobody gets away. The enemies take their turn, with no extra last blow, and you can try again next round.
        </p>
        <p>
          Reinforcements reach the mill, and the party jumps out the window. The bandits have an Attack of 11. Nadia gets 14, Bastien 9, and Chloe 4. Bastien is only 2 points short, so he counts as a success. That makes two players out of three, and everyone is out. But a bandit had Bastien by the sleeve, so he must avoid one last blow before running into the wheat with the others.
        </p>
        <BookHeading>Fighting alongside an ally</BookHeading>
        <p>
          A soldier you rescued may fight at your side. The GM hands the ally to one of the players, a different one each fight if you like. The ally acts right after that player’s character, and the player rolls for them.
        </p>
        <p>
          Allies have a Guard and an Attack, just like enemies. Subtract 10 from each to find their bonuses. A veteran with an Attack of 13 and a Guard of 12 therefore adds +3 to strike and +2 to avoid blows.
        </p>
      </BookSection>

      <div id="combat-du-gue" />
      <BookSection title="The fight at the ford">
        <p>
          Here is a whole fight, as if you were sitting at the table. Three players face two bandits and their leader.
        </p>
        <ul>
          <li>Nadia plays Iszara, a Redguard warrior. The Redguards are a desert people known for their fighters.</li>
          <li>Bastien plays Dro’zhan, a Khajiit, which means he’s a cat-man. He prefers to fight from a distance, with a bow.</li>
          <li>Chloe plays Oriane, a Breton mage. The Bretons are a human people with a gift for magic. Oriane fully intends to stay behind Iszara.</li>
        </ul>
        <div className="table-wrap">
          <table className="stat-table">
            <thead>
              <tr>
                <th>Character</th>
                <th>Health</th>
                <th>Magicka</th>
                <th>Attacks with</th>
                <th>Defends with</th>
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
          The enemies’ numbers stay in the GM’s notes. To tell the two bandits apart, the GM calls them Stretch and Red.
        </p>
        <div className="table-wrap">
          <table className="stat-table">
            <thead>
              <tr>
                <th>Adversary</th>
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
        <BookHeading>Before the first blow</BookHeading>
        <p>
          The rain has washed out the bridge, and the ford is the only way across. Three armed bandits are waiting there for travelers. The GM puts on a gruff voice for their leader: “Ten septims a head, and the mule counts as one. And five more for the cat.” The septim is the local gold coin, and the cat is Dro’zhan, who hates being called that.
        </p>
        <p>
          “I’ll talk to her,” says Nadia. “I ask her if it’s cheaper to swim.”
        </p>
        <p>
          “While she’s doing that, I slip into the reeds,” says Bastien. “They’re all looking at her. Nobody’s paying attention to me, right?”
        </p>
        <p>
          The GM asks for a DC 10 Stealth roll. The die shows 9, Bastien adds 4, and with a 13, Dro’zhan vanishes into the reeds. His first arrow will come as a surprise.
        </p>
        <p>
          The leader is in no mood for jokes, and she draws her sword. Everyone makes the DC 12 Perception roll.
        </p>
        <ul>
          <li>Nadia: 11 on the die, +2, total 13. Success.</li>
          <li>Bastien: 8 on the die, +4, total 12. Success, just barely.</li>
          <li>Chloe: 7 on the die, +2, total 9. Failure. “I had my purse out and everything,” she sighs. “I was going to pay.”</li>
        </ul>
        <p>
          So Iszara and Dro’zhan will act before the bandits, and Oriane after them.
        </p>
        <BookHeading>First round</BookHeading>
        <p>
          “If the leader goes down, the others will leave,” says Bastien. “I’m shooting her.” He gets 14, a 10 on the die plus 4 for Archery, against a Guard of 12. The bow deals 5 damage and surprise adds 4 more. The leader drops from 12 Health to 3.
        </p>
        <p>
          “The arrow goes right through her shoulder,” says the GM. “She stumbles back into the water, she’s looking for where it came from, and she sees the reeds move.”
        </p>
        <p>
          “I’m blocking their way,” says Nadia. “Nobody touches the mage.” Iszara swings at Stretch, but with a 6 on the die and +4, she gets 10, and his Guard is 11. “I’m one point short! I still succeed, with a minor complication, right?” The GM shakes their head, because that never works on an attack. The sword whistles through empty air.
        </p>
        <p>
          Stretch strikes back. Nadia rolls 12, adds 4 for Defense and 1 for her shield, and her 17 is far above the 11 she needed. But while she’s parrying, Red goes around her and charges at Oriane. Chloe has no bonus in Athletics, the die shows 8, and the sword deals 5 damage. That’s half of her 10 Health gone. “Okay, is somebody going to come help me here?”
        </p>
        <p>
          Nobody can, because at that same moment the leader wades into the reeds. Bastien tries to dodge and gets a 9 on the die, +2, for 11, when he needed 13. She deals 6 damage, and his light armor stops 1 of it. Dro’zhan drops from 12 to 7.
        </p>
        <p>
          Chloe goes last, and Red is still in front of her. “Fine. He gets fire in the face.” A minor spell costs 1 Magicka, so Oriane goes from 18 to 17. The die shows 13, plus 4 for Destruction, so 17 against a Guard of 11. The fire deals 4 damage, half of Red’s Health. “He’s slapping at his sleeve to put it out,” says the GM, “and he’s starting to look at the far bank.”
        </p>
        <BookHeading>Second round</BookHeading>
        <p>
          The leader is now right on top of Dro’zhan. “Can I still shoot?” asks Bastien. He can. He gets 16, a 12 on the die plus 4, and the arrow hits. “And I deal… two. Two damage.” The leader is still standing with 1 Health, and the whole table groans.
        </p>
        <p>
          Nadia rolls and jumps out of her chair. It’s a 20! Her sword deals 8 damage, its maximum, and 8 Health is exactly what Stretch had. “You decide what happens to him,” says the GM. Nadia thinks about it. “I hit him with the flat of the blade. And I drag him up on the bank so he doesn’t drown.”
        </p>
        <p>
          When Red sees his friend go down, he runs off across the river. The leader, though, takes another swing at Dro’zhan. Bastien rolls to dodge, and the table goes quiet. It’s a 1.
        </p>
        <p>
          So the blow deals its maximum, 8 damage, or 7 after armor. Dro’zhan had exactly 7 Health. He crumples in the reeds, and Bastien writes a Wound on his character sheet.
        </p>
        <p>
          “Can I heal him from here?” asks Chloe.
        </p>
        <p>
          “With Healing Hands, you have to touch him,” says the GM. “With Greater Healing, you can do it from there, for 3 Magicka. But the leader will still be on her feet, standing right over him.”
        </p>
        <p>
          Chloe looks at Bastien. “Hang on for one round.” She picks lightning, another minor spell, and her Magicka drops to 16. The die shows 11, so she gets 15, and she needed 12. The bolt deals 3 damage, and the leader had only 1 Health left. She topples backward into the ford.
        </p>
        <BookHeading>Third round</BookHeading>
        <p>
          The enemies are gone, but Dro’zhan is bleeding out. On his turn, Bastien will have to make a DC 10 Athletics roll, at -1 for the Wound, and risk taking a second one.
        </p>
        <p>
          Nadia made her Perception roll, just as he did, so she can go before him. “I run over to him. I’ve got 4 in Survival. Does that work for a bandage?” It does, against a DC of 10. The die shows 3, so she gets 7. She’s 3 points short, but this isn’t an attack, and this time she succeeds with a complication.
        </p>
        <p>
          “Dro’zhan opens his eyes, with 1 Health,” says the GM. “But you had your back to the river. Red is gone, and you don’t know which way he went. He’s probably off to warn somebody.”
        </p>
        <BookHeading>After the fight</BookHeading>
        <p>
          The three companions catch their breath for ten minutes at the water’s edge.
        </p>
        <ul>
          <li>Iszara doesn’t have a scratch on her and stays at 14 Health.</li>
          <li>Dro’zhan recovers 4 Health and goes up to 5.</li>
          <li>Oriane recovers 3 Health and goes up to 8. Her Magicka is back to 18.</li>
        </ul>
        <p>
          Dro’zhan still has his Wound and his -1 on all rolls. Oriane, with her +4 in Restoration, will try to treat it tonight if the party finds somewhere safe.
        </p>
        <p>
          “We need a roof,” says Nadia. “And fast, before that guy comes back with his buddies.” So the GM describes smoke rising from a farmhouse on the far side of the ford, and asks who’s going to knock on the door.
        </p>
      </BookSection>

      <RuleBox label="Advice" title="To make fights go faster">
        <p>
          If you’re the GM, ask the next player what they’re doing while the current one rolls. They’ll have a plan ready when their turn comes.
        </p>
        <p>
          Keep the enemies’ Health where everyone can see it, too. A leader with 1 Health left changes the whole table’s plans.
        </p>
        <p>
          The enemies’ numbers are on the <Link href="/regles/adversaires">Bestiary and Adversaries</Link> page. Players, leave that one closed, or it will spoil some surprises for you.
        </p>
      </RuleBox>
    </BookPage>
  )
}
