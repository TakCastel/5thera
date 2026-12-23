import Link from 'next/link'
import { BookHeading } from '@/components/BookHeading'
import { BookPage } from '@/components/BookPage'
import { BookSection } from '@/components/BookSection'
import { Hero } from '@/components/Hero'
import { RuleBox } from '@/components/RuleBox'

export const metadata = { title: 'The Rules' }

export default function Page() {
  return (
    <BookPage>
      <Hero
        art="regles"
        eyebrow="For players and GMs"
        title="The Rules"
        subtitle="How a game is played, how dice rolls and combat work, and how characters advance."
      />

      <BookSection title="Roleplaying Games">
        <p>
          A roleplaying game is a story that several people build together around a table. Each player takes the part of a <strong>character</strong> and decides what that character says and does. One participant has a different job: the <strong>game master</strong>, or <strong>GM</strong>, describes the setting, plays everyone else in the world, and applies the rules.
        </p>
        <p>
          The game is set in Tamriel, a continent inhabited by humans, elves, cat-folk, and lizard-folk. An evening of play is called a <strong>session</strong>. The adventure is divided into <strong>scenarios</strong> of about one session each, which together form a <strong>campaign</strong> in four acts.
        </p>

        <BookHeading>How a Game Is Played</BookHeading>
        <p>Play always follows the same pattern.</p>
        <ol>
          <li><strong>The GM describes the situation.</strong> The GM explains where the characters are and what they can see, hear, and otherwise perceive.</li>
          <li><strong>The players say what they do.</strong> Each player describes their character’s actions. Except in combat, players can speak in any order.</li>
          <li><strong>The GM narrates the result.</strong> If the outcome of an action is uncertain, the GM calls for a die roll. The situation changes, and the pattern begins again.</li>
        </ol>
        <RuleBox label="Example" title="The Customs Stable">
          <p>
            The examples in this chapter follow three characters: Iszara, a warrior; Dro’zhan, a thief who belongs to the Khajiit, the cat-folk of Tamriel; and Oriane, a mage. Customs officers in a village have seized their mule, and they have come at night to take it back.
          </p>
          <p>
            The GM describes the courtyard, the stable at the far end, and the lamp burning in the window of the guardhouse. Dro’zhan’s player says that his character creeps up to the window to listen. Nothing prevents him from doing so, and the GM answers without calling for a roll: two guards are playing cards inside.
          </p>
        </RuleBox>

        <BookHeading>What You Need</BookHeading>
        <p>
          You need a set of dice with 4, 6, 8, 10, and 20 sides. One set is enough for the whole table, and a dice app works just as well. Each player also needs a <strong>character sheet</strong>, which records their character’s abilities.
        </p>
        <p>
          The rules refer to dice with an abbreviation. The first number is how many dice to roll, and the second is how many sides they have: 1d20 is one twenty-sided die, and 2d6 is the sum of two six-sided dice. The twenty-sided die determines whether an action succeeds. The others are mostly used for damage and healing.
        </p>
        <p>
          To start playing, you only need to read this chapter through the section “Success with a Complication.” You can look up the rest during the game.
        </p>
      </BookSection>

      <BookSection title="Rolls">
        <p>
          A character’s abilities are represented by <strong>skills</strong>, such as Stealth and Athletics. Each skill has a <strong>bonus</strong> from 0 to +10 that measures how good the character is at it.
        </p>
        <p>
          An ordinary action, such as opening a door or climbing a flight of stairs, succeeds without a die roll. The GM calls for a <strong>roll</strong> when an action could fail and that failure would have consequences. A roll has three steps.
        </p>
        <ol>
          <li><strong>Skill.</strong> The GM chooses the skill that fits the action.</li>
          <li><strong>Difficulty.</strong> The GM announces the <strong>difficulty class</strong>, or <strong>DC</strong>, which is the total you must reach.</li>
          <li><strong>Roll.</strong> You roll 1d20 and add your character’s bonus in that skill.</li>
        </ol>
        <p>
          The rules condense this information into a few words. For a “DC 12 Stealth roll,” you roll 1d20, add your Stealth bonus, and need a total of 12 or higher. A <strong>penalty</strong> is a number subtracted from the total.
        </p>
        <div className="table-wrap">
          <table className="stat-table">
            <thead>
              <tr>
                <th>Your Total</th>
                <th>Result</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Equal to or higher than the DC</td>
                <td>Success: the action works as intended</td>
              </tr>
              <tr>
                <td>1 to 4 points below the DC</td>
                <td>Success with a complication: the action works, but it also causes a minor problem</td>
              </tr>
              <tr>
                <td>5 or more points below the DC</td>
                <td>Failure: the action doesn’t work, and the situation gets worse</td>
              </tr>
            </tbody>
          </table>
        </div>
        <RuleBox label="Example" title="A Stealth Roll">
          <p>
            Dro’zhan wants to pass under the guards’ window without being heard. The GM calls for a DC 12 Stealth roll. Dro’zhan has a bonus of +4 and the die shows 5, for a total of 9. He is 3 points short: he reaches the stable unseen, but his waterskin, which has his name on it, is still lying under the window.
          </p>
          <p>
            With an 8 on the die, he would have reached 12 and succeeded without a complication. With a 2, his total of 6 would have been a failure, and the guards would have caught him.
          </p>
        </RuleBox>

        <BookHeading>Natural 20s and Natural 1s</BookHeading>
        <p>
          A result is called “natural” when it is the number showing on the die, before any bonus is added. A natural 20 is always a success, even if the total is lower than the DC. A natural 1 is always a failure, whatever the total.
        </p>
      </BookSection>

      <BookSection title="Success with a Complication">
        <p>
          When you miss the DC by 1 to 4 points, your character gets what they were after, but the GM adds a complication. It takes effect immediately and is always less serious than a failure would have been. Players can suggest a complication to the GM, who accepts it or chooses a different one.
        </p>
        <RuleBox label="Example" title="The Stable Lock">
          <p>
            Dro’zhan picks the lock on the stable door, which requires a DC 10 Lockpicking roll. He has a bonus of +2 and the die shows 6, for a total of 8. He is 2 points short: the door opens, but the mule recognizes Dro’zhan and starts to bray. In the guardhouse, a man gets up from his chair.
          </p>
        </RuleBox>

        <BookHeading>Strict Rolls</BookHeading>
        <p>
          Some rolls leave no room for a complication. On a <strong>strict roll</strong>, any total below the DC is a failure, even if it misses by a single point. The following rolls are strict:
        </p>
        <ul>
          <li>in combat, attacks, parries, dodges, initiative rolls, and the rolls made by a character who is down, all described in “Combat Basics”;</li>
          <li>Composure rolls, which are used to resist fear.</li>
        </ul>
        <p>On any roll, a natural 1 is also a failure and can never become a success with a complication.</p>
      </BookSection>

      <BookSection title="Working Together">
        <BookHeading>Helping Another Character</BookHeading>
        <p>
          Your character can help another player’s character, as long as you explain how. The player receiving help adds +2 to their roll. Only one character can help on any given roll. In combat, helping another character uses your action.
        </p>
        <p>
          On a failure, both characters suffer the consequences. The GM announces this risk before the roll.
        </p>
        <RuleBox label="Example" title="The Bar on the Gate">
          <p>
            A heavy oak bar holds the courtyard gate shut. Iszara tries to lift it with Oriane’s help, and the GM warns that the bar will injure them both if it falls. The Athletics roll is DC 12. The die shows 8, plus Iszara’s bonus (+2) and Oriane’s help (+2). The total is 12, and the gate opens.
          </p>
        </RuleBox>

        <BookHeading>Group Rolls</BookHeading>
        <p>
          When the whole party attempts the same action, such as crossing a sleeping camp, every player makes the roll. The party succeeds if at least half the characters succeed, which means two out of three or two out of four. Otherwise, the whole party fails.
        </p>
        <p>
          A success with a complication counts as a success, and each one brings its own complication.
        </p>
        <RuleBox label="Example" title="Crossing the Square">
          <p>Soldiers are asleep around a fire in the village square. The GM asks each player for a DC 10 Stealth roll.</p>
          <ul>
            <li>Dro’zhan rolls an 11 and adds +4. His total of 15 is a success.</li>
            <li>Iszara rolls a 4 and takes the -2 penalty for her heavy armor. Her total of 2 is a failure.</li>
            <li>Oriane rolls a 7 and has no bonus. She is 3 points short, which is a success with a complication.</li>
          </ul>
          <p>
            Two characters out of three have succeeded, and the party crosses the square without waking the soldiers. Oriane’s complication is a stray dog that starts following her.
          </p>
        </RuleBox>

        <BookHeading>Opposed Rolls</BookHeading>
        <p>
          A character played by the GM is called a <strong>nonplayer character</strong>, or <strong>NPC</strong>. When you try to deceive an NPC or resist one, only you roll. The DC is equal to 10 + the NPC’s bonus in the skill they use to oppose you. If the scenario or the difficulty table below gives a DC for the action, use that DC instead.
        </p>
        <p>
          When two players oppose each other, each one rolls 1d20 and adds their bonus. The higher total wins. Ties go to the defender: a thief who gets a 14 against the victim’s 14 fails to rob them.
        </p>
        <RuleBox label="Example" title="The Customs Officer at the Gate">
          <p>
            A customs officer thinks he recognizes the mule. Oriane claims that the animal is sick and contagious. The officer has a bonus of +3 in Perception, the skill used to detect lies, so the DC is 13. Oriane rolls a 12 and adds her Speech bonus of +2. Her total of 14 convinces the officer, who steps aside to let them out.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Skills">
        <p>
          There are fifteen skills. A new character has a bonus of +4 in three of them, +2 in three others, and 0 in the remaining nine.
        </p>
        <p>
          The character also has +4 in one field of <strong>Lore</strong>, a subject they know well. A former soldier whose field is war, for example, can recognize the coat of arms of a long-gone regiment on a gravestone.
        </p>
        <p>
          <strong>Composure</strong> measures a character’s resistance to fear. Its bonus is equal to their Perception bonus or the bonus of their best school of magic, whichever is higher.
        </p>
        <p>
          The <Link href="/regles/mecaniques">Skills</Link> page describes the fifteen skills, Lore, and Composure. The <Link href="/regles/creation-personnage">Character Creation</Link> page explains how to choose them.
        </p>

        <BookHeading>Chances of Success</BookHeading>
        <p>
          The following table gives the probability of reaching the DC and therefore of succeeding without a complication. Except on strict rolls, successes with a complication add up to 20% to these figures. With a bonus of +2 against a DC of 12, a character succeeds without a complication 55% of the time and gets what they were after 75% of the time.
        </p>
        <div className="table-wrap">
          <table className="stat-table">
            <thead>
              <tr>
                <th>Bonus</th>
                <th>DC 10</th>
                <th>DC 12</th>
                <th>DC 15</th>
                <th>DC 18</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>+0</td>
                <td>55%</td>
                <td>45%</td>
                <td>30%</td>
                <td>15%</td>
              </tr>
              <tr>
                <td>+2</td>
                <td>65%</td>
                <td>55%</td>
                <td>40%</td>
                <td>25%</td>
              </tr>
              <tr>
                <td>+4</td>
                <td>75%</td>
                <td>65%</td>
                <td>50%</td>
                <td>35%</td>
              </tr>
              <tr>
                <td>+8</td>
                <td>95%</td>
                <td>85%</td>
                <td>70%</td>
                <td>55%</td>
              </tr>
            </tbody>
          </table>
        </div>
      </BookSection>

      <BookSection title="Combat Basics">
        <p>
          Combat is divided into <strong>rounds</strong>, during which each participant acts once. The players make all the 1d20 rolls, both to attack and to defend. The GM rolls only the damage dealt by opponents.
        </p>
        <p>Three values appear throughout the combat rules.</p>
        <ul>
          <li><strong>Health.</strong> This is how much damage a character or an opponent can take. It goes down when they are hurt.</li>
          <li><strong>Guard.</strong> This is the DC to hit an opponent.</li>
          <li><strong>Attack.</strong> This is the DC to avoid that opponent’s blows.</li>
        </ul>

        <BookHeading>Turn Order</BookHeading>
        <p>
          At the start of combat, each player makes an <strong>initiative roll</strong>, which is a DC 12 Perception roll. Characters who succeed act before the opponents, and the others act after them. On your turn, your character can move and take one action. For example, they can run up to a bandit and attack.
        </p>

        <BookHeading>Attacking</BookHeading>
        <p>
          Roll 1d20 and add your bonus in Melee Combat, Archery, or Destruction, depending on the weapon or spell. If the total equals or exceeds the opponent’s Guard, the attack hits. A light weapon such as a dagger deals 1d6 damage, a sword or a bow deals 1d8, and a two-handed weapon deals 1d10.
        </p>

        <BookHeading>Defending</BookHeading>
        <p>
          When an opponent attacks you, roll 1d20 and add your Defense bonus to <strong>parry</strong> or your Athletics bonus to <strong>dodge</strong>. You can’t dodge in heavy armor. If the total equals or exceeds the opponent’s Attack, you avoid the blow.
        </p>
        <p>
          Otherwise, you take the damage. Light armor reduces it by 1 and heavy armor by 2, but a blow that hits always deals at least 1 damage.
        </p>
        <RuleBox label="Example" title="An Attack and a Parry">
          <p>
            Iszara is fighting a guard whose Guard and Attack are both 11. She rolls a 9 and adds +4 for Melee Combat. Her total of 13 hits. Her sword deals 1d8 damage, and the die shows 5: the guard loses 5 Health.
          </p>
          <p>
            The guard strikes back. Iszara rolls a 6, then adds +4 for Defense and +1 for her shield. With a total of 11, she just manages to parry the blow.
          </p>
        </RuleBox>

        <BookHeading>Dropping to 0 Health</BookHeading>
        <p>
          A character whose Health drops to 0 is <strong>down</strong> and takes a <strong>Wound</strong>, a serious injury that remains after the fight. The third Wound is fatal. For as long as the character is down, they make a DC 10 Athletics roll on each of their turns and take another Wound on each failure.
        </p>
        <p>
          Another character next to them can use an action to get them back up with a successful DC 10 Survival or Restoration roll. The character gets up with 1 Health.
        </p>
        <p>
          The <Link href="/regles/combat">Combat and Wounds</Link> page contains the complete rules, including those for retreating and resting. Spells are described on the <Link href="/regles/magie">Magic</Link> page.
        </p>
      </BookSection>

      <BookSection title="Character Advancement">
        <p>Characters improve their skills over the course of the campaign.</p>
        <ul>
          <li><strong>At the end of each scenario,</strong> your character gains +1 in a skill that helped them at an important moment.</li>
          <li><strong>At the end of each act,</strong> they gain an additional +1 in a different skill.</li>
        </ul>
        <p>
          These points can also go into the character’s field of Lore. Make these choices with the other players before the session ends.
        </p>
        <RuleBox label="Example" title="The End of the Scenario">
          <p>
            The mule is free, and the scenario is over. Dro’zhan opened the stable, and his Lockpicking bonus goes from +2 to +3. Oriane fooled the customs officer and gains +1 in Speech. Iszara lifted the bar on the gate and gains +1 in Athletics.
          </p>
        </RuleBox>
        <p>
          A bonus can’t exceed the maximum for the current act. This limit applies to both skills and Lore.
        </p>
        <div className="table-wrap">
          <table className="stat-table">
            <thead>
              <tr>
                <th>Act</th>
                <th>Maximum Bonus</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Act I</td>
                <td>+5</td>
              </tr>
              <tr>
                <td>Act II</td>
                <td>+6</td>
              </tr>
              <tr>
                <td>Act III</td>
                <td>+8</td>
              </tr>
              <tr>
                <td>Act IV</td>
                <td>+10</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          When your character’s Defense or Athletics increases, recalculate their maximum Health. When one of their schools of magic increases, recalculate their maximum <strong>Magicka</strong>, the points used to cast spells. Both formulas are on the <Link href="/regles/creation-personnage">Character Creation</Link> page.
        </p>
      </BookSection>

      <BookSection title="For the Game Master">
        <p>This section is intended for the GM. Players don’t need it to play.</p>
        <BookHeading>Setting a DC</BookHeading>
        <p>
          The scenarios provide most DCs. When a player attempts something unexpected, consider how hard it would be for an ordinary person and choose the closest row in the following table. A difference of two points has little effect on the game, and a quick decision is better than an exact number.
        </p>
        <div className="table-wrap">
          <table className="stat-table">
            <thead>
              <tr>
                <th>DC</th>
                <th>Difficulty</th>
                <th>Example</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>8</td>
                <td>Easy</td>
                <td>Scrambling onto a low roof in a hurry</td>
              </tr>
              <tr>
                <td>10</td>
                <td>Ordinary</td>
                <td>Following fresh tracks in the mud</td>
              </tr>
              <tr>
                <td>12</td>
                <td>Tricky</td>
                <td>Opening the lock on an Imperial cell</td>
              </tr>
              <tr>
                <td>15</td>
                <td>Hard</td>
                <td>Persuading a suspicious guard to disobey orders</td>
              </tr>
              <tr>
                <td>18</td>
                <td>Exceptional</td>
                <td>Disarming a steam trap that is about to explode</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          The DCs in the scenarios rise along with the characters’ abilities. They range from 8 to 13 in Act I, from 10 to 15 in Act II, from 12 to 17 in Act III, and from 13 to 18 in Act IV. An especially daring action can go beyond these limits.
        </p>
        <RuleBox label="Example" title="An Unexpected Action">
          <p>
            Dro’zhan wants to tie together the bootlaces of a guard who is playing cards. An ordinary person would have great difficulty doing this, and the GM calls for a DC 15 Pickpocket roll. The GM adds that on a failure, Dro’zhan will be discovered under the table. Dro’zhan has no bonus in this skill, and his player decides against it.
          </p>
        </RuleBox>

        <BookHeading>Choosing a Complication</BookHeading>
        <p>
          A complication follows from the action attempted and doesn’t take away what the character has achieved. You can ask the players for ideas or draw on the following list.
        </p>
        <ul>
          <li><strong>Noise.</strong> The door creaks open, and someone has heard it.</li>
          <li><strong>Delay.</strong> The lock took a long time to open, and guards appear at the end of the corridor.</li>
          <li><strong>Equipment.</strong> The lockpick breaks, or the rope gets stuck at the top of the wall.</li>
          <li><strong>Lost Health.</strong> The character gets hurt and loses 1d4 Health.</li>
          <li><strong>Debt.</strong> A witness agrees to keep quiet in return for a favor to be repaid later.</li>
        </ul>

        <BookHeading>When No Rule Applies</BookHeading>
        <p>
          If no rule covers an action, don’t stop the game to look for one. Choose the closest skill and a DC between 10 and 15, then announce the consequences of a failure before the roll.
        </p>
        <RuleBox label="Example" title="The Burning Barrel">
          <p>
            Iszara wants to set fire to a barrel and roll it down a staircase at the soldiers coming up. The GM calls for a DC 13 Athletics roll and warns that on a failure, the flames will also catch Iszara’s sleeve.
          </p>
        </RuleBox>
      </BookSection>
    </BookPage>
  )
}
