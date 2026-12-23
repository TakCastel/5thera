import Link from 'next/link'
import { BookPage } from '@/components/BookPage'
import { BookSection } from '@/components/BookSection'
import { RuleBox } from '@/components/RuleBox'
import { RACES } from '@/lib/character-creation'

export const metadata = { title: 'Character Creation' }

export default function Page() {
  return (
    <BookPage>
      <h1 className="page-title">Character Creation</h1>

      <BookSection>
        <p>
          The campaign opens in a prison, and your character is already asleep inside. Are they a thief, a deserter, a healer accused of poisoning? That’s for you to decide, in five steps and about fifteen minutes. Create your characters together if you can. In that case, allow half an hour, because you’ll be trading ideas and finding out who’s going to be the thief.
        </p>
        <p>
          The <Link href="/creation-kit">character builder</Link> takes you through it question by question and fills in your sheet. If you’re using pencil and paper, just follow this page. Either way, read the beginning of the <Link href="/regles">rules</Link> first. And if you’re in a hurry, pick one of the <a href="#prets-a-jouer">four ready-to-play characters</a>.
        </p>
        <p>
          At each step, you’ll see Chloe create her own character. It’s her first game. Her friends Nadia and Bastien have already finished their sheets, and they offer their opinions without being asked.
        </p>
      </BookSection>

      <BookSection title="1. Choose a people">
        <p>
          Ten great peoples live in Tamriel, the continent where the story takes place. Among them are humans, elves, cat-folk, and lizard-folk, all introduced on the <Link href="/univers/cultures">Peoples and Cultures</Link> page. Choose yours and jot down its trait, the advantage that comes with that people. There are two kinds.
        </p>
        <ul>
          <li>
            <strong>The reroll.</strong> Once per session, meaning once per evening of play, you reroll a roll that came in below the DC, even by a single point. You keep the second result.
          </li>
          <li>
            <strong>The +4.</strong> In one specific situation, it is added to your skill. The Khajiit, the cat-folk, have +4 in Perception in the dark, for instance. If yours has +2 in Perception, that becomes +6 down in a cellar.
          </li>
        </ul>
        <div className="table-wrap">
          <table className="stat-table">
            <thead>
              <tr>
                <th>People</th>
                <th>Trait</th>
              </tr>
            </thead>
            <tbody>
              {RACES.filter((r) => r.category === 'tamriel').map((r) => (
                <tr key={r.id}>
                  <td>
                    <strong>{r.name}</strong>
                  </td>
                  <td>
                    {r.trait.name}: {r.trait.rule}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <RuleBox label="Example" title="Chloe chooses the Bretons">
          <p>“I want to do magic,” says Chloe. “Lots of it.”</p>
          <p>
            “Take a look at the Bretons,” the GM replies. “They’re humans with a gift for magic, and they’re good at resisting it too.”
          </p>
          <p>
            She reads their trait, Dragonskin. It gives her +4 to avoid spells. “And if someone throws an axe at me?”
          </p>
          <p>“Then you duck.”</p>
          <p>Chloe writes “Breton” at the top of her sheet. Her character will be called Oriane.</p>
        </RuleBox>
        <p>
          The character builder also offers some much rarer origins, which you can choose if the GM, the game master, agrees. The Dreugh, for example, has a shell and comes from the sea. The day it pushes open the door of an inn, the whole room will turn around, and your friends will have to live with that for the entire campaign.
        </p>
      </BookSection>

      <BookSection title="2. Choose your skills">
        <p>
          Keep the <Link href="/regles/mecaniques">Skills</Link> page open beside you. It describes the fifteen skills and the fields of Lore. Ask yourself how your character spent their days before prison, then write the following on your sheet.
        </p>
        <ul>
          <li><strong>Three major skills at +4.</strong> This is their trade, and the party will be counting on them for it.</li>
          <li><strong>Three minor skills at +2.</strong> They get by, and that’s about it.</li>
          <li><strong>The other nine at 0.</strong> They can try these without a bonus, except for the five schools of magic. With 0 in a school, you can’t cast any of its spells.</li>
          <li><strong>One field of Lore at +4.</strong> This is their favorite subject. A merchant’s son will choose trade, and he’ll know a fake jewel when he sees one.</li>
        </ul>
        <p>
          Any combination is allowed. A scholar can be good with a sword, and an old soldier can know a healing spell, learned one night when there was no healer.
        </p>
        <RuleBox label="Example" title="Chloe takes a lot of magic">
          <p>
            For her major skills, Chloe chooses Destruction, Restoration, and Alteration, three schools of magic. For her minor skills, she takes Illusion, then Perception and Speech.
          </p>
          <p>“You’ve got nothing to defend yourself with,” the GM points out. “If someone starts hitting you, what do you do?”</p>
          <p>“I’ll be behind Nadia.”</p>
          <p>“Oh, will you?” says Nadia.</p>
          <p>
            For Lore, she chooses plants and poisons. “Oriane learned from her grandmother, who looked after the whole village. Well, almost the whole village.”
          </p>
        </RuleBox>
        <RuleBox label="Advice" title="Before you put down your pencil">
          <p>
            Expect some fighting, and take one attack skill (Melee Combat, Archery, or Destruction) and one defensive skill (Defense or Athletics). If you go without, as Chloe did, warn the other players, because they’ll have to protect you.
          </p>
          <p>
            Then compare your sheets. You need at least one lookout (Perception), one smooth talker (Speech), one healer (Restoration), and one tracker (Survival). Without them, the first scenarios will be rough going.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="3. Work out Health and Magicka">
        <p>
          Health measures how many blows your character can take, and Magicka how many spells they can cast.
        </p>
        <ul>
          <li>
            <strong>Health:</strong> 10 + your Defense or your Athletics, whichever is higher.
          </li>
          <li>
            <strong>Magicka:</strong> 4 + the sum of your five schools (Destruction, Restoration, Illusion, Conjuration, Alteration). If you have no schools at all, it is 0.
          </li>
        </ul>
        <p>
          These two totals are maximums. Your points go down and back up during play without ever going over them, and the totals rise along with your skills.
        </p>
        <RuleBox label="Example" title="Chloe adds up her points">
          <p>
            For Magicka, Chloe adds up her schools. She has 4, 4, 4, and 2, which makes 14. She adds 4 and writes down 18.
          </p>
          <p>
            For Health, she looks at Defense and Athletics. She has 0 in both, so she writes down 10. “How about you, Nadia, how much have you got?”
          </p>
          <p>“I have +4 in Defense. That gives me 14.”</p>
          <p>“There you go. I’m staying behind you.”</p>
        </RuleBox>
      </BookSection>

      <BookSection title="4. Choose your belongings">
        <p>
          Everything is free. Take a weapon, armor if you want it, and the tools of your trade, such as lockpicks or bandages. Add a keepsake with no real value, like a letter or a child’s toy.
        </p>
        <p>
          The prison guards confiscated all of it when you arrived. Write these things down anyway, because they’re stored in the building, and you’ll be able to go and get them.
        </p>
        <div className="table-wrap">
          <table className="stat-table">
            <thead>
              <tr>
                <th>Equipment</th>
                <th>Effect</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Light weapon (dagger, club) or your fists</td>
                <td>1d6 damage</td>
              </tr>
              <tr>
                <td>One-handed weapon, bow, or crossbow</td>
                <td>1d8 damage</td>
              </tr>
              <tr>
                <td>Two-handed weapon</td>
                <td>1d10 damage</td>
              </tr>
              <tr>
                <td>Light armor</td>
                <td>1 less damage from each hit you take</td>
              </tr>
              <tr>
                <td>Heavy armor</td>
                <td>
                  2 less damage from each hit you take, but -2 to Stealth, and you can’t dodge with Athletics. If your Defense is 0, you also take -2 to Athletics and to all your spells
                </td>
              </tr>
              <tr>
                <td>Shield</td>
                <td>+1 to your Defense tests, but it takes up one hand</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          Heavy armor protects you very well, but it’s noisy, and sooner or later you’ll probably have to cross a camp full of sleeping soldiers. A shield can’t be used with a bow, a crossbow, or a two-handed weapon.
        </p>
        <RuleBox label="Example" title="Chloe brings a spoon">
          <p>“No armor,” says Chloe. “A dagger, bandages, some packets of herbs. And a wooden spoon.”</p>
          <p>“Is that your weapon?” asks Bastien.</p>
          <p>“It’s my grandmother’s measuring spoon. It means a great deal to me.”</p>
          <p>“The guards took it along with everything else,” says the GM.</p>
          <p>Chloe puts down her pencil. “Then we’re not leaving without it.”</p>
        </RuleBox>
      </BookSection>

      <BookSection title="5. Say why they’re in prison">
        <p>
          Describe your character’s crime in two or three sentences. They can be guilty, innocent, or a little of both, like a horse thief accused of a murder someone else committed. Give the GM a name as well: whoever turned them in, or someone close to them who is waiting outside. That person may turn up later in the story.
        </p>
        <RuleBox label="Example" title="Chloe describes her crime">
          <p>
            “Oriane treated a captain who was sleeping badly,” says Chloe. “He was supposed to sleep for one night. He slept for six. His soldiers thought she’d poisoned him.”
          </p>
          <p>“And had she?” asks Nadia.</p>
          <p>“I used the wrong spoon.”</p>
          <p>“Did he ever wake up?” asks the GM.</p>
          <p>“Yes. Fresh as a daisy, and very angry.”</p>
          <p>The GM asks her for the captain’s name and writes it down.</p>
        </RuleBox>
        <p>
          When all the sheets are ready, go around the table for five minutes with these three questions. You’ll already know a little about the people you’re going to escape with.
        </p>
        <ul>
          <li>Who in the party does your character already know, even if only through a wall?</li>
          <li>What’s the first thing they’ll do once they’re out?</li>
          <li>What will they refuse to do, even to save their own skin?</li>
        </ul>
      </BookSection>

      <div id="prets-a-jouer">
        <BookSection title="Four ready-to-play characters">
          <p>
            The math is done, and you can still change anything you like. Give your character a name, a people, some belongings, and a crime, and they’re ready.
          </p>
        <div className="table-wrap">
          <table className="stat-table">
            <thead>
              <tr>
                <th>Profile</th>
                <th>Major (+4)</th>
                <th>Minor (+2)</th>
                <th>Health</th>
                <th>Magicka</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <strong>Warrior</strong>
                  <small>Lore: war</small>
                </td>
                <td>Melee Combat, Defense, Athletics</td>
                <td>Survival, Perception, Archery</td>
                <td>14</td>
                <td>0</td>
              </tr>
              <tr>
                <td>
                  <strong>Thief</strong>
                  <small>Lore: trade</small>
                </td>
                <td>Stealth, Lockpicking, Melee Combat</td>
                <td>Pickpocket, Perception, Athletics</td>
                <td>12</td>
                <td>0</td>
              </tr>
              <tr>
                <td>
                  <strong>Mage</strong>
                  <small>Lore: Dwemer</small>
                </td>
                <td>Destruction, Restoration, Alteration</td>
                <td>Conjuration, Speech, Perception</td>
                <td>10</td>
                <td>18</td>
              </tr>
              <tr>
                <td>
                  <strong>Negotiator</strong>
                  <small>Lore: Imperial politics</small>
                </td>
                <td>Speech, Perception, Illusion</td>
                <td>Defense, Pickpocket, Restoration</td>
                <td>12</td>
                <td>10</td>
              </tr>
            </tbody>
          </table>
        </div>
        </BookSection>
      </div>

      <BookSection title="If you don’t have four players">
        <p>
          These adjustments are for the GM, because the campaign’s fights are balanced for four characters.
        </p>
        <ul>
          <li>
            <strong>With two or three players:</strong> each of them gets a fourth minor skill at +2, which goes in the “Advancement” section if you’re using the character builder. The party also gets an ally, who uses the veteran’s numbers. In each fight, hand the ally’s dice to one of the players, as explained on the <Link href="/regles/combat">Combat and Wounds</Link> page.
          </li>
          <li>
            <strong>With five players:</strong> the sheets don’t change. Add a guard or a veteran to each fight. If there is only one enemy, raise its Health by a quarter instead. All the numbers are on the <Link href="/regles/adversaires">Bestiary and Adversaries</Link> page, which is for the GM only.
          </li>
        </ul>
      </BookSection>
    </BookPage>
  )
}
