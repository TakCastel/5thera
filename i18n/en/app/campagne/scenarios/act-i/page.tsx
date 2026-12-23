import type { Metadata } from 'next'
import Link from 'next/link'
import { ALire } from '@/components/ALire'
import { BookHeading } from '@/components/BookHeading'
import { BookPage } from '@/components/BookPage'
import { BookSection } from '@/components/BookSection'
import { Hero } from '@/components/Hero'
import { Pnj } from '@/components/Pnj'
import { RuleBox } from '@/components/RuleBox'
import { getAct, getScenario, scenarioHref } from '@/lib/scenarios'

export const metadata: Metadata = { title: 'Act I. Escape at Dusk' }

function TitreScenario({ id }: { id: string }) {
  const s = getScenario(id)!
  return (
    <BookHeading>
      <Link href={scenarioHref(id)}>
        {s.num}. {s.title}
      </Link>
    </BookHeading>
  )
}

export default function Page() {
  const act = getAct('act-i')!
  return (
    <BookPage>
      <Hero art="act-i" eyebrow={`Act ${act.roman}`} title={act.title} subtitle={act.pitch} />
      <p className="gm-note">For the game master only. Three scenarios, about ten hours of play.</p>

      <BookSection title="In short">
        <p>
          Between Cyrodiil, the heart of the Empire, and its neighbor Hammerfell, there is a mountain pass that nobody uses anymore. An old fort still guards it, and the Empire has turned it into a prison. Your characters are locked up inside. One night, High Elf soldiers storm the prison and kill everyone they find. Act I is the story of that night and the morning after.
        </p>
        <p>
          First the characters have to get out of a collapsing fort. Then they have to make it down the mountain with a line of torches behind them, and finally find a village where they can hide, eat, and work out why someone wants them dead. Each of these three stages takes up one scenario.
        </p>
        <p>
          All through the escape, people will call out to the characters for help. If they stop, their pursuers gain on them. If they keep going, they gain time, and the people they left behind will remember it. Tell the players what they’re risking, then let them choose.
        </p>
      </BookSection>

      <BookSection title="Why the High Elves attack the prison">
        <p>
          Some sixty years ago the Empire was nearly crushed by the High Elves, and it signed a humiliating peace in order to survive. It has lived in fear of another war ever since. The Thalmor, the faction that governs the High Elves, know this very well.
        </p>
        <p>
          In the middle of this fragile peace, a merchant’s bookkeeper named <Pnj slug="ammar-al-rihad">Ammar al-Rihad</Pnj> notices some strange purchases. The Thalmor are secretly having old Dwemer machines delivered by the wagonload. The Dwemer were a people of engineers who vanished all at once thousands of years ago, and their machines are worth a fortune. Ammar steals three sheets that prove the purchases and takes them to the Empire. He gets a hearing, and then he is locked up with his evidence in Fort Breakstone, where nobody will go looking for it.
        </p>
        <p>
          The Thalmor find him in the end all the same. Attacking an Imperial fort in peacetime means risking a war they aren’t ready for. So their soldiers have to take back Ammar and his papers, then kill every witness. That includes the characters, even if they’ve never heard of the prisoner.
        </p>
        <p>
          Keep the rest to yourself until Act III. The Thalmor are using these machines to rebuild the Numidium, a metal giant that can crush a city by walking over it.
        </p>
      </BookSection>

      <BookSection title="How to start the game">
        <p>
          The characters have been in their cells for a few weeks, and they don’t know each other yet. Start with the day they arrived. Read this text, then turn to the players one after another.
        </p>
        <ALire>
          <p>
            They loaded you into a covered wagon, and you rode all day in the rain. When the canvas opens, you see an old fort pressed up against the mountain, a soaked Imperial flag, and an empty courtyard. Someone locks irons around your wrists.
          </p>
          <p>
            Inside, a soldier sits behind a table with a thick ledger in front of him. He has put a bucket down next to him, under a leak in the roof. He takes your things, sets them behind him, and dips his pen.
          </p>
          <p>
            “Your name. And what you did to end up here.”
          </p>
        </ALire>
        <p>
          Each player answers for their character. The character can lie; the soldier writes down whatever he’s told. Also ask what item the soldier took from them, because the character will be able to get it back in scenario 1. This scene replaces the first questions in scenario 1.
        </p>
        <p>
          Once everyone has had their turn, sum up the following weeks in a few words. You soon learn what time the soup comes and how your neighbor coughs. Some nights you hear someone walking in the room above, and the guards swear it’s empty. That is Ammar, whom the Empire is hiding even from its own soldiers. Don’t confuse his footsteps with the ones S’rifa will hear in a secret passage on the night of the attack, which belong to a spy. Then go straight into the night of the attack.
        </p>
      </BookSection>

      <BookSection title="The three scenarios">
        <TitreScenario id="act-i/prison-escape" />
        <p>
          The second blow to the fort tears the door off the cell across the way. A smuggler steps out: <Pnj slug="srifa">S’rifa</Pnj>, a Khajiit, one of the cat-folk. She offers to let the characters out if they take her with them. Now they’re free in a burning fort, and there is a lot left in it to save. Their belongings are upstairs, a young soldier is pinned under a beam, and Ammar’s papers are still there, within reach of a Thalmor spy.
        </p>
        <p>
          To get out, they have to cross the courtyard. <Pnj slug="justiciar-larethil">Justiciar Larethil</Pnj>, who commands the soldiers, is there with Ammar on his knees in front of her. She is too strong for them, but she’s in a hurry, and a clever party can snatch her prisoner from her.
        </p>
        <TitreScenario id="act-i/the-pursuit" />
        <p>
          There are four hours of night left and a mountain to get down. At the bottom lies Hammerfell, the land of the Redguards, who hate the High Elves. Larethil’s soldiers will have to turn back as soon as the sun comes up. The characters choose their route, cover their tracks, and find Fenn in the brambles, a seventeen-year-old soldier with a dislocated ankle.
        </p>
        <p>
          Imperial soldiers may come after them as well. <Pnj slug="captain-rorik-varo">Captain Rorik Varo</Pnj>, who commanded the fort, lost his men tonight, and he found the cells open. If the party hasn’t convinced him they’re innocent, he believes they were in league with the elves.
        </p>
        <TitreScenario id="act-i/the-refuge" />
        <p>
          In the morning, the trail comes out at Leanwell, a village of sixty people around a well. There is bread, a healer, a forge, and people who help the fugitives while keeping an eye on the road. The characters can finally spread Ammar’s papers out on a table. One of them is the map of a Dwemer ruin, the Hollow Brass, and it’s so complicated that they’ll need a scholar to read it.
        </p>
        <p>
          They are told of two. <Pnj slug="archivist-celinne-fairmont">Celinne Fairmont</Pnj> is an archivist in Wayrest, and <Pnj slug="factor-salim-jarin">Salim Jarin</Pnj> is a merchant in Sentinel. The players decide which city to go to, and Act II begins when they arrive, ten days later. They just need to leave in time, because three of Larethil’s men, disguised as merchants, will be in the village within a few hours.
        </p>
      </BookSection>

      <BookSection title="What to write down for later">
        <p>
          Take five minutes at the end of each session to answer these four questions. You’ll use the answers throughout the campaign.
        </p>
        <BookHeading>Do they have Ammar’s papers?</BookHeading>
        <p>
          They’re kept in a leather case that we call “the dossier.” The first sheet lists the machines the Thalmor have bought, the second is the map of the Hollow Brass, and the third is an order signed Vaelion Sul. This High Elf archmage is the villain of the whole campaign, but the players don’t know that yet.
        </p>
        <p>
          If they weren’t able to take the dossier, the adventure goes on thanks to S’rifa. Three weeks before the attack, when she was still a free woman smuggling goods through the fort at night, she came across Ammar’s papers, took the map for a treasure map, and copied it. If she escapes with the party, she’ll eventually show them her copy. If they left her behind or made her angry, she sells it to <Pnj slug="riven-sloane">Riven Sloane</Pnj>, a forger in Leanwell, and the characters get it back from him.
        </p>
        <BookHeading>Is Ammar free?</BookHeading>
        <p>
          If they saved him, he goes with them as far as the village and tells them everything. Then a merchant hides him under his carpets and takes him to stay with cousins at a caravan stop. If Larethil took him away, S’rifa or Riven gives the same explanations.
        </p>
        <p>
          Either way, the party keeps half of a small bone stick that Ammar had split in two. Celinne or Salim has the other half, and will use it to recognize the people he sends.
        </p>
        <BookHeading>Does the enemy know their faces?</BookHeading>
        <p>
          The Thalmor are putting up wanted posters. To get portraits that look like the characters, they need a witness. They have found one if any of these things happened:
        </p>
        <ul className="mb-4 list-disc space-y-2 pl-6">
          <li><Pnj slug="warden-brolin">Brolin</Pnj>, the jailer, had his keys stolen and was left where he was.</li>
          <li>Fenn, the injured young soldier, was left to the pursuers.</li>
          <li><Pnj slug="operative-elyndor">Elyndor</Pnj>, the spy who was searching the fort, had time to get a good look at them.</li>
          <li>The party was captured during the night.</li>
          <li>One of the fake merchants saw them in the village and got away.</li>
        </ul>
        <p>
          In that case, the party starts Act II with 1 point of Suspicion. The higher this counter climbs, the closer the Thalmor are.
        </p>
        <BookHeading>Who do they owe?</BookHeading>
        <p>
          Riven and S’rifa sometimes do favors in exchange for a promise. Riven will come to collect at the end of scenario 5, and S’rifa in scenario 8.
        </p>
        <p>
          Also note whether the party took a letter from Captain Varo’s office. In it, an important man in the capital, Councilor Daro, orders him to hide Ammar and keep quiet. The characters will meet Daro in scenario 8, and he’ll do a great deal to make that letter disappear. It will also help win over Legate Serena, a general whom Daro kept in the dark about the whole affair.
        </p>
      </BookSection>

      <BookSection title="Before the first session">
        <RuleBox title="With new players" label="Advice">
          <p>
            The rolls in this act are fairly easy. The number to reach, the DC, runs from 9 to 13. Only one goes up to 15, when the party tries to snatch Ammar from the soldiers.
          </p>
          <p>
            The characters can take on two or three guards without much risk. They can’t beat Larethil and her troops, and you should tell them so plainly before they try.
          </p>
          <p>
            A failed roll costs time, draws a guard, or gets someone hurt, and the story continues.
          </p>
        </RuleBox>
        <RuleBox title="Why the border protects them" label="Canon">
          <p>
            To get peace at the end of the Great War, the Empire gave the High Elves part of Hammerfell. The Redguards, who had never been asked, refused to leave. They broke away from the Empire and fought on alone for five years, until the High Elves finally got back on their ships. The oldest people in the country remember it, and they’ve told their grandchildren.
          </p>
        </RuleBox>
      </BookSection>
    </BookPage>
  )
}
