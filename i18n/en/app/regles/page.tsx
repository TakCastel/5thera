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
        subtitle="“What do you do?” You’ll be asked that question all evening, and this page teaches you how to answer it."
      />

      <BookSection title="How a game plays out">
        <p>
          Four friends are sitting around a table with dice and sheets of paper. One of them starts talking, and the other three find themselves in the middle of the night, in a village in Tamriel, the continent where the story takes place.
        </p>
        <RuleBox label="Example" title="A mule to get back">
          <p>
            “You’re crouched behind a low wall,” he says. “On the other side is the customs yard, and at the far end, the stable. Your mule is locked up in there, because you didn’t pay the tax. There’s a lamp burning in the guardhouse window. What do you do?”
          </p>
          <p>“How does the mule look?” asks Nadia.</p>
          <p>“Offended.”</p>
          <p>“I want to know how many of them are in there,” says Bastien. “I creep up to the window and listen.”</p>
          <p>“Two guards are playing cards. One of them is losing, and he’s not taking it well.”</p>
        </RuleBox>
        <p>
          This is a roleplaying game, and you’ve just seen most of how it works. The one describing the yard is the game master, or GM. He also plays everyone who lives in the world, from the king to the innkeeper. The other three are the players, and each of them has a character. Nadia plays Iszara, a warrior from the desert. Bastien plays Dro’zhan, a thief and a Khajiit, one of the cat-folk. Chloe plays Oriane, a mage who hates running.
        </p>
        <p>
          Bastien said what Dro’zhan was doing, the GM answered him, and the scene moved forward without a single die being rolled. The whole game works this way.
        </p>
        <p>
          To play tonight, read the first three sections of this page. You can look up the rest when you need it.
        </p>
      </BookSection>

      <BookSection title="When to roll the die">
        <p>
          Each player has a character sheet in front of them, which lists their character’s skills. With “Stealth +4,” a character is very hard to notice. With 0, they never learned how.
        </p>
        <p>
          Opening a door or climbing a flight of stairs always works. You only roll a die if failure is possible and would change what happens next in the story. This is called a roll, or a test, and it has three steps.
        </p>
        <ol>
          <li>The GM chooses the skill, for example Stealth to hide.</li>
          <li>They announce the DC, or “difficulty class.” This is the total you need to reach.</li>
          <li>You roll the twenty-sided die, then add your skill.</li>
        </ol>
        <div className="table-wrap">
          <table className="stat-table">
            <thead>
              <tr>
                <th>Your total</th>
                <th>Result</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Equal to or above the DC</td>
                <td>Success</td>
              </tr>
              <tr>
                <td>1 to 4 points below</td>
                <td>Success at a cost: you manage it, with a minor complication</td>
              </tr>
              <tr>
                <td>5 or more points below</td>
                <td>Failure, and your situation gets worse</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          Two numbers on the die count on their own, whatever your bonus. A 20 always succeeds, even against a DC that is out of your reach. A 1 is always a complete failure. They are called a “natural 20” and a “natural 1.”
        </p>

        <RuleBox label="Example" title="Dro’zhan passes under the window">
          <p>“I go under the window to get to the stable,” says Bastien. “On all fours.”</p>
          <p>
            If the guards hear him, the whole evening takes a different turn. So the GM asks for a Stealth roll, DC 12. Dro’zhan has +4.
          </p>
          <p>“I need an 8.” Bastien rolls. “Five. That makes 9. Ouch.”</p>
          <p>
            “You’re 3 points short, so you get past, but at a cost,” says the GM. “You reach the stable, you go to take a drink, and your waterskin isn’t on your belt anymore. It’s back there under the window.”
          </p>
          <p>“It’s got my name on it,” says Bastien.</p>
          <p>
            If he had rolled an 8, he would have slipped by without leaving a trace. On a 2, he would have been 6 points short, and the window would have opened right above his head.
          </p>
        </RuleBox>

        <BookHeading>What the other dice are for</BookHeading>
        <p>
          The dice with 4, 6, 8, and 10 sides are mostly for damage and healing. The rules use a shorthand for them: 1d20 is one twenty-sided die, and 2d6 is two six-sided dice added together. A 3 and a 5 therefore make 8.
        </p>
        <p>
          One set of dice is enough for the whole table, and a phone app will do just as well.
        </p>
      </BookSection>

      <BookSection title="Success at a cost">
        <p>
          When you succeed at a cost, your character does get what they wanted. The GM adds an immediate complication, always less serious than a failure, and it often sets off the next scene.
        </p>
        <RuleBox label="Example" title="The stable lock">
          <p>
            Dro’zhan gets to work on the lock. It’s a Lockpicking roll, DC 10, and he has +2. The die shows 6, plus 2, which makes 8. He is 2 points short.
          </p>
          <p>“The lock opens,” says the GM. “And… I’ve got nothing. What could go wrong here?”</p>
          <p>“The mule is happy to see us,” Chloe suggests.</p>
          <p>
            “Very happy.” The GM puts both hands on the table and starts to bray. In the guardhouse, a chair scrapes across the floor.
          </p>
        </RuleBox>
        <RuleBox label="Rule" title="Rolls with no success at a cost">
          <p>
            Some rolls have only two outcomes, success or failure, and missing by a single point is enough to fail.
          </p>
          <ul>
            <li><strong>In combat:</strong> attacking, parrying, dodging, the test at the start of the fight, and the test for a character who is down.</li>
            <li><strong>In the face of fear:</strong> the Composure test.</li>
            <li><strong>On a natural 1:</strong> any roll at all.</li>
          </ul>
        </RuleBox>
      </BookSection>

      <BookSection title="Acting together">
        <BookHeading>Helping a friend</BookHeading>
        <p>
          Say how your character helps, and the player you are helping adds +2 to their roll. A roll can only be helped once. In combat, helping costs you your action. If the roll fails, you share the trouble, and the GM warns you of this before the die is rolled.
        </p>
        <RuleBox label="Example" title="The bar on the gate">
          <p>
            To get the mule out, they have to open the gate, which is held shut by a heavy oak bar. Iszara wants to lift it. The GM asks for Athletics, DC 12, and she has +2.
          </p>
          <p>“Oriane takes the other end,” says Chloe. “I’m helping her.”</p>
          <p>“All right. But if the bar falls, it lands on your feet. Both of you.”</p>
          <p>
            Chloe looks at Nadia, then nods. Nadia rolls an 8, plus 2 for Athletics, plus 2 thanks to Oriane. That makes 12, and the bar settles into the grass without a sound.
          </p>
        </RuleBox>

        <BookHeading>The whole group at once</BookHeading>
        <p>
          To cross a sleeping camp together, each player makes their own roll. If at least half the party succeeds, which means two players out of three or out of four, everyone gets through. Successes at a cost count too, each with its own complication. With fewer than half, the whole group fails.
        </p>
        <RuleBox label="Example" title="Three friends and a mule cross the square">
          <p>In the village square, soldiers are asleep around a fire. The GM asks everyone for a Stealth roll, DC 10.</p>
          <ul>
            <li>Bastien rolls 11, plus 4, which makes 15. That’s a success.</li>
            <li>Nadia rolls 4. Her heavy armor gives her -2, which leaves her with 2. That’s a failure.</li>
            <li>Chloe rolls 7 and has nothing to add. She is 3 points short, so she succeeds at a cost.</li>
          </ul>
          <p>
            “Two successes out of three, you’re through,” says the GM. “Dro’zhan is holding Iszara’s sword so it’ll stop banging against her leg. Oriane, a dog gets up and follows you.”
          </p>
          <p>“A mean one?”</p>
          <p>“Worse. It’s adopted you.”</p>
          <p>“What about the mule? Doesn’t she have to roll?” asks Nadia.</p>
          <p>“Don’t give her ideas.”</p>
        </RuleBox>

        <BookHeading>When someone resists you</BookHeading>
        <p>
          The characters played by the GM are called NPCs, short for “non-player characters.” If you want to deceive one or resist one, the DC is 10 + their skill. A DC given in a scenario, or in the GM’s table further down, takes priority over this calculation.
        </p>
        <RuleBox label="Example" title="The customs officer at the gate">
          <p>
            A customs officer is guarding the way out of the village. He raises his lantern toward the mule. “I’ve seen that animal somewhere before.”
          </p>
          <p>“She’s sick,” Chloe replies. “We’re taking her away from the others.”</p>
          <p>“Sick with what?”</p>
          <p>“We don’t know. The man who was treating her died yesterday.”</p>
          <p>
            The officer has +3 in Perception to spot a lie, so the DC is 13. Chloe rolls a 12, plus 2 for Speech, which makes 14. The officer pulls his collar up over his nose and opens the gate for them at arm’s length.
          </p>
        </RuleBox>
        <p>
          Between two players, each rolls 1d20 and adds their skill. The higher total wins, and ties go to the defender. A thief who gets 14 against a companion’s 14 walks away empty-handed.
        </p>
      </BookSection>

      <BookSection title="What your character is good at">
        <p>
          There are fifteen skills, rated from 0 for someone who knows nothing to +10 for a legend. You start with three at +4, three at +2, and nine at 0. You also have +4 in one field of Lore, your favorite subject. That is how an old soldier can look at a grave and recognize the crest of a forgotten regiment.
        </p>
        <p>
          And then there is fear. When a dead man gets back up, the GM asks for a Composure test, and you add either your Perception or your best school of magic to the die, whichever is higher. Iszara fails one in a crypt, and her friends have to snap her out of it. The scene is told on the <Link href="/regles/mecaniques">Skills</Link> page, along with all fifteen skills in detail. To choose your own, go on to <Link href="/regles/creation-personnage">Character Creation</Link>.
        </p>

        <BookHeading>Your chances of success</BookHeading>
        <p>
          This table counts only successes with no complication. With +4 against a DC of 12, your chance is 65 in 100. Outside combat, successes at a cost come on top of that and can add up to 20 points. With +2 against a DC of 12, you therefore get what you want three times out of four.
        </p>
        <div className="table-wrap">
          <table className="stat-table">
            <thead>
              <tr>
                <th>Skill</th>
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

      <BookSection title="Combat in brief">
        <p>
          The players roll all the twenty-sided dice, both to strike and to protect themselves. The GM rolls only the damage enemies deal. Each enemy has two numbers: its <strong>Guard</strong>, the DC to hit it, and its <strong>Attack</strong>, the DC to avoid its blows. Damage lowers your <strong>Health</strong>, your hit points.
        </p>
        <ul>
          <li><strong>Who goes first.</strong> Perception test, DC 12. If you succeed, you act before the enemies; otherwise, you act after them.</li>
          <li><strong>On your turn.</strong> One move and one action, such as running up to a bandit and hitting him.</li>
          <li><strong>Attacking.</strong> 1d20 + Melee Combat, Archery, or Destruction, against the enemy’s Guard. A dagger deals 1d6 damage, a sword or bow 1d8, a two-handed weapon 1d10.</li>
          <li><strong>Avoiding a blow.</strong> 1d20 + Defense, or + Athletics if you aren’t wearing heavy armor, against the enemy’s Attack. If you are hit, light armor takes off 1 damage and heavy armor 2, but a hit always deals at least 1 damage.</li>
          <li><strong>At 0 Health.</strong> You go down with a Wound, and the third one kills you. A friend next to you can get you back up with 1 Health by using an action and passing a Survival or Restoration test, DC 10. Until then, make an Athletics test, DC 10, every turn, and take another Wound each time you fail.</li>
        </ul>
        <RuleBox label="Example" title="One blow landed, one blow avoided">
          <p>
            A guard blocks Iszara’s way. “I hit him,” says Nadia. She rolls 9, plus 4 for Melee Combat, which makes 13. The guard’s Guard is 11, so he’s hit. She rolls 1d8 for her sword and takes 5 Health off him.
          </p>
          <p>“He hits back,” says the GM. “His Attack is 11.”</p>
          <p>
            Once again, it’s Nadia who rolls. She gets 6, plus 4 for Defense, plus 1 for her shield. That makes 11, and the guard’s sword sticks in the wood.
          </p>
        </RuleBox>
        <p>
          Running away, resting, and a complete brawl are all on the <Link href="/regles/combat">Combat and Wounds</Link> page. Spells have a page of their own, <Link href="/regles/magie">Magic</Link>.
        </p>
      </BookSection>

      <BookSection title="How characters improve">
        <p>
          The story is divided into scenarios, each lasting about an evening, and the scenarios are grouped into four acts.
        </p>
        <ul>
          <li><strong>After each scenario:</strong> +1 in a skill that was useful at an important moment of the evening.</li>
          <li><strong>After each act:</strong> another +1, in a different skill.</li>
        </ul>
        <p>
          You can also put these +1s into your field of Lore. Make these choices together before everyone goes home, and take the chance to talk over the evening.
        </p>
        <RuleBox label="Example" title="What the mule taught them">
          <p>“Lockpicking for me,” says Bastien. “I opened the stable.” He erases his +2 and writes +3.</p>
          <p>“Speech,” says Chloe. “I convinced a man he was going to die of a mule.” She goes from +2 to +3 as well.</p>
          <p>Nadia hesitates. “What did I do?”</p>
          <p>“You lifted the bar,” Chloe reminds her. So Iszara gets +1 in Athletics.</p>
        </RuleBox>
        <p>Each act sets a maximum, which is the same for skills and for Lore.</p>
        <div className="table-wrap">
          <table className="stat-table">
            <thead>
              <tr>
                <th>Act</th>
                <th>Maximum skill level</th>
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
          When your Defense or Athletics goes up, recalculate your Health. When a school of magic goes up, recalculate your Magicka, the points you spend on spells.
        </p>
      </BookSection>

      <BookSection title="For the game master">
        <p>If you’re a player, you can stop here.</p>
        <BookHeading>Choosing a DC</BookHeading>
        <p>
          The scenarios give you almost every DC. When a player comes up with something unexpected, imagine an ordinary person in the character’s place, and use the closest line in the table. Decide quickly, because nobody at the table will notice a difference of two points.
        </p>
        <div className="table-wrap">
          <table className="stat-table">
            <thead>
              <tr>
                <th>DC</th>
                <th>Difficulty</th>
                <th>For example</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>8</td>
                <td>Easy, unless you’re in a hurry</td>
                <td>Scrambling onto a low roof</td>
              </tr>
              <tr>
                <td>10</td>
                <td>Ordinary</td>
                <td>Following fresh tracks in the mud</td>
              </tr>
              <tr>
                <td>12</td>
                <td>Serious</td>
                <td>Opening the lock on an Imperial cell</td>
              </tr>
              <tr>
                <td>15</td>
                <td>Hard</td>
                <td>Talking a suspicious guard into disobeying orders</td>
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
          From one act to the next, the characters grow stronger and the scenarios get harder. Their DCs run from 8 to 13 in Act I, from 10 to 15 in Act II, from 12 to 17 in Act III, and from 13 to 18 in Act IV. A crazy idea can cost more.
        </p>
        <RuleBox label="Example" title="An unexpected idea">
          <p>“I tie the guard’s bootlaces together while he’s playing cards,” Bastien announces.</p>
          <p>
            Under a table, between two guards, an ordinary person would have a very hard time. “Pickpocket, DC 15,” says the GM. “And if you fail, you’re under their table.”
          </p>
          <p>Bastien looks at his sheet, where he has 0 in Pickpocket. “On second thought, I’ll let them play.”</p>
        </RuleBox>

        <BookHeading>Finding a cost</BookHeading>
        <p>Ask the players for an idea, or pick something from this list.</p>
        <ul>
          <li><strong>Noise.</strong> The door creaks open, and someone heard it.</li>
          <li><strong>Lost time.</strong> The lock put up a fight, and guards are coming at the end of the corridor.</li>
          <li><strong>A damaged tool.</strong> The lockpick snaps, or the rope gets stuck at the top of the wall.</li>
          <li><strong>A scrape.</strong> The character loses 1d4 Health.</li>
          <li><strong>A debt.</strong> A witness agrees to keep quiet, in return for a favor later on.</li>
        </ul>

        <BookHeading>When no rule fits</BookHeading>
        <p>
          Don’t go looking through these pages in the middle of a game. Take the closest skill and a DC between 10 and 15, then announce the risk before the roll.
        </p>
        <RuleBox label="Example" title="The burning barrel">
          <p>“Is there a barrel at the top of the stairs?” asks Nadia. “I set it on fire and roll it down at the soldiers.”</p>
          <p>“Athletics, DC 13,” the GM answers. “If you fail, your sleeve goes up with it.”</p>
          <p>“I roll up my sleeve.”</p>
        </RuleBox>
      </BookSection>
    </BookPage>
  )
}
