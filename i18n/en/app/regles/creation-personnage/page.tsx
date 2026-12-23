import Link from 'next/link'
import { BookHeading } from '@/components/BookHeading'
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
          Before the first session, each player creates the character they will play throughout the campaign. This page covers character creation in five steps: people, skills, Health and Magicka, equipment, and background. It assumes that you have read the beginning of <Link href="/regles">the rules</Link>, which explains rolls and the difficulty class (DC).
        </p>
        <p>
          The campaign begins in a prison where all the characters are being held. Keep this in mind when you choose your character’s occupation and background.
        </p>
        <p>
          Allow fifteen minutes to create a character on your own and half an hour to do it as a group. Creating characters together is the better option, because it lets you divide up the roles. Write your choices on a sheet of paper, or use the <Link href="/creation-kit">character builder</Link>, which follows the same steps and fills in the character sheet for you. To start playing right away, choose one of the <a href="#prets-a-jouer">four ready-to-play characters</a>.
        </p>
        <p>
          The examples follow the creation of Oriane, a mage.
        </p>
      </BookSection>

      <BookSection title="1. Choose a People">
        <p>
          Ten major peoples live in Tamriel, the continent where the campaign takes place. The <Link href="/univers/cultures">Peoples and Cultures</Link> page describes them in detail. Each one gives your character a <strong>trait</strong>, an advantage they keep for the entire campaign. Most traits take one of the following two forms.
        </p>
        <ul>
          <li>
            <strong>A reroll.</strong> Once per session, meaning once per evening of play, you can reroll a roll whose total is below the DC, even by a single point. You must keep the second result.
          </li>
          <li>
            <strong>A +4 bonus.</strong> This is added to the skill’s own bonus in a specific situation. The Khajiit, for example, a people of cat-folk, have +4 to Perception in the dark. A Khajiit whose Perception is +2 therefore rolls with +6 in a dark cellar.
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
        <RuleBox label="Example" title="Oriane’s People">
          <p>
            Oriane is going to be a mage. Her player chooses the Bretons, a human people with a gift for magic. Their trait, Dragonskin, gives +4 to rolls made to avoid a spell. It offers no protection against weapons. The player writes “Breton” and the trait at the top of the character sheet.
          </p>
        </RuleBox>

        <BookHeading>Rare Peoples</BookHeading>
        <p>
          The character builder also offers less common origins, which require the permission of the game master (GM). A Dreugh, for example, is a sea creature with a shell. A character like this is met with astonishment or suspicion wherever they go, and the whole party has to deal with the consequences. Talk to the other players before you make this choice.
        </p>
      </BookSection>

      <BookSection title="2. Choose Skills">
        <p>
          Skills represent what your character knows how to do. The fifteen skills and the fields of Lore are described on the <Link href="/regles/mecaniques">Skills</Link> page. Choose them to suit the work your character did before being arrested, then write down the following bonuses.
        </p>
        <ul>
          <li><strong>Three major skills at +4.</strong> These reflect the character’s occupation and role in the party.</li>
          <li><strong>Three minor skills at +2.</strong> The character has a grasp of the basics.</li>
          <li><strong>The other nine at 0.</strong> The character can use them without a bonus. Spells are the exception: a character with 0 in a school of magic can’t cast any spells from that school.</li>
          <li><strong>One field of Lore at +4.</strong> This is the subject the character knows best. A merchant’s son might choose trade, which lets him recognize a fake piece of jewelry.</li>
        </ul>
        <p>
          Any combination is allowed. A scholar can wield a sword, and a soldier can know healing magic.
        </p>
        <RuleBox label="Example" title="Oriane’s Skills">
          <p>
            Oriane has three schools of magic as her major skills: Destruction, Restoration, and Alteration. Her minor skills are Illusion, Perception, and Speech. She learned to treat the sick from her grandmother, so her player chooses plants and poisons as her field of Lore.
          </p>
          <p>
            Oriane has neither Defense nor Athletics. She will have trouble avoiding blows, and Iszara, the party’s warrior, will need to protect her in combat.
          </p>
        </RuleBox>
        <RuleBox label="Advice" title="Building a Balanced Party">
          <p>
            Fights are frequent. Give your character one skill for attacking (Melee Combat, Archery, or Destruction) and one for protection (Defense or Athletics). If they lack either one, tell the other players, whose characters will have to protect them.
          </p>
          <p>
            Then compare your character sheets. The party needs at least one character who is good at Perception, one at Speech, one at Restoration, and one at Survival. The first few scenarios are much harder if any of these skills is missing.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="3. Calculate Health and Magicka">
        <p>
          <strong>Health</strong> is the amount of damage your character can take before going down. <strong>Magicka</strong> is the pool of points they spend to cast spells.
        </p>
        <ul>
          <li>
            <strong>Health:</strong> 10 + the character’s Defense or Athletics bonus, whichever is higher.
          </li>
          <li>
            <strong>Magicka:</strong> 4 + the sum of the bonuses in the five schools of magic (Destruction, Restoration, Illusion, Conjuration, Alteration). A character with 0 in all five schools has 0 Magicka.
          </li>
        </ul>
        <p>
          These totals are maximums. Your points go down and back up during play, but never above these numbers. Recalculate the totals whenever one of the relevant skills increases.
        </p>
        <RuleBox label="Example" title="Oriane’s Health and Magicka">
          <p>
            Oriane has 0 in both Defense and Athletics, so her Health is 10. Her schools of magic add up to 14 (4 in Destruction, 4 in Restoration, 4 in Alteration, and 2 in Illusion). Adding 4 gives her 18 Magicka. Iszara, who has +4 in Defense, starts with 14 Health.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="4. Choose Equipment">
        <p>
          Starting equipment is free. Your character owns a weapon, armor if you want it, and the tools of their trade, such as lockpicks or bandages. Add a personal item with no market value, such as a letter or a child’s toy.
        </p>
        <p>
          The prison guards confiscated these belongings when your character arrived. Write them on the character sheet anyway: they are stored in the building and can be recovered during the first scenario.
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
                <td>Light weapon (dagger, club) or fists</td>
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
                <td>Each blow taken deals 1 less damage</td>
              </tr>
              <tr>
                <td>Heavy armor</td>
                <td>
                  Each blow taken deals 2 less damage. -2 penalty to Stealth, and the wearer can’t dodge. If the wearer’s Defense bonus is 0, -2 penalty to Athletics and to all spells
                </td>
              </tr>
              <tr>
                <td>Shield</td>
                <td>+1 to Defense rolls, takes up one hand</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          Heavy armor offers the best protection, but its penalty is a problem for a party that is trying to go unnoticed. A shield can’t be used with a bow, a crossbow, or a two-handed weapon.
        </p>
        <RuleBox label="Example" title="Oriane’s Equipment">
          <p>
            Oriane doesn’t wear armor. She owns a dagger (1d6 damage), bandages, and small bags of herbs. Her personal item is a wooden measuring spoon inherited from her grandmother, which she will want to find before she leaves the prison.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="5. Establish a Background">
        <p>
          Explain in two or three sentences why your character was imprisoned. They may be guilty, innocent, or guilty of only part of what they are accused of, like a horse thief charged with a murder that someone else committed.
        </p>
        <p>
          Also give the GM the name of someone connected to your character, such as the person who turned them in or a loved one who is waiting for them. The GM can bring this person into the campaign later.
        </p>
        <RuleBox label="Example" title="Oriane’s Crime">
          <p>
            Oriane gave a captain a sleeping remedy and got the dose wrong. He slept for six days, and his soldiers accused Oriane of poisoning him. The captain survived and still holds it against her. Her player gives his name to the GM.
          </p>
        </RuleBox>

        <BookHeading>Introducing the Characters</BookHeading>
        <p>
          When all the character sheets are ready, take five minutes to introduce the characters to one another. Each player answers the following three questions.
        </p>
        <ul>
          <li>Which member of the party does your character already know, even if the two have only ever talked through a wall?</li>
          <li>What is the first thing your character wants to do once they are free?</li>
          <li>What does your character refuse to do, even to save their own life?</li>
        </ul>
      </BookSection>

      <div id="prets-a-jouer">
        <BookSection title="Four Ready-to-Play Characters">
          <p>
            The skills, Health, and Magicka of these four profiles are already worked out, and you can change them. All that remains is to choose a name, a people, equipment, and the reason for the character’s imprisonment.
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
                    <small>Lore: the Dwemer</small>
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

      <BookSection title="Adjusting the Campaign for the Number of Players">
        <p>
          This section is intended for the GM. The fights in the campaign are designed for four characters, and the following adjustments let you play with a smaller or larger party.
        </p>
        <BookHeading>Two or Three Players</BookHeading>
        <p>
          Each character gets a fourth minor skill at +2. In the character builder, record it in the “Advancement” section.
        </p>
        <p>
          The party is also accompanied by an ally, who uses the veteran’s statistics. In each fight, put a player in charge of the ally’s rolls, following the rules on the <Link href="/regles/combat">Combat and Wounds</Link> page.
        </p>
        <BookHeading>Five Players</BookHeading>
        <p>
          Characters are created as usual. Add a guard or a veteran to each fight. If the party is facing a single opponent, increase that opponent’s Health by a quarter instead. The statistics for the guard and the veteran are on the <Link href="/regles/adversaires">Bestiary and Adversaries</Link> page, which is for the GM only.
        </p>
      </BookSection>
    </BookPage>
  )
}
