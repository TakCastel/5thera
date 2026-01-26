import { BookPage } from '@/components/BookPage'
import { BookSection } from '@/components/BookSection'
import { RuleBox } from '@/components/RuleBox'
import { ScenarioPager } from '@/components/ScenarioPager'
import { withBasePath } from '@/lib/asset'
import Image from 'next/image'
import Link from 'next/link'
import type { ReactNode } from 'react'

export default function Page() {
  const N = ({ slug, children }: { slug: string; children: ReactNode }) => (
    <Link href={`/campagne/personnages/${slug}`} className="text-amber-700 hover:underline">
      {children}
    </Link>
  )

  const Quote = ({ children }: { children: ReactNode }) => (
    <div className="my-4 rounded-md border-l-4 border-amber-600 bg-stone-50 px-4 py-3 text-stone-900 dark:bg-stone-900/50 dark:text-stone-100">
      <div className="italic leading-relaxed">{children}</div>
    </div>
  )

  return (
    <BookPage>
      <Link href="/campagne/scenarios/act-iii" className="text-amber-600 hover:text-amber-700 mb-4 inline-block">
        ← Back to Act III
      </Link>

      <h1 className="page-title-xl">Hope of Cyrodiil</h1>

      <div className="my-6">
        <Image
          src={withBasePath('/assets/quests/quest-11.png')}
          alt="Illustration de la quête 11 — Hope of Cyrodiil"
          width={1536}
          height={1024}
          className="h-auto w-full rounded-lg border border-stone-200 dark:border-stone-800"
          priority
        />
      </div>

      <BookSection title="Opening">
        <p>
          When reports start using the word <em>apocalypse</em> without irony, the Empire stops debating and begins doing
          the unthinkable. Audiences close. Corridors empty. Orders circulate on paper that burns after reading, as if the
          ink itself is afraid to be seen. Walk-Brass is not confirmed by a herald in a public square, but it is real
          enough that the people who hold seals stop sleeping.
        </p>
        <p>
          In the narrow window between a world collapsing and a world refusing to admit it is collapsing, the last-ditch
          plan is triggered, not because it is elegant, but because it exists. And it exists because of what the party
          pulled out of Act II: Dwemer plans that read like engineering instead of story, and an aetherium fragment that
          behaves like a rule imposed on reality.
        </p>
        <RuleBox title="Read aloud">
          <p>
            “An empire can lose a battle and survive. It does not survive if reality becomes the enemy’s weapon. When the
            world itself refuses to stay stable, courage is not enough. You need a way out.”
          </p>
        </RuleBox>
        <p>
          The ship has a name that sounds like propaganda because people need names when they are afraid. Hope of Cyrodiil.
          The truth beneath the name is harsher. If the ship is built wrong, it will not fail gracefully. It will succeed
          incorrectly, and in Elder Scrolls that is sometimes worse than death.
        </p>
      </BookSection>

      <BookSection title="The Bastion">
        <p>
          The bastion feels like the Imperial City turning itself inside out. Doors lock behind the party. Messages burn
          after reading. Guards stand where guards should not stand. The drydock is down in wet stone, carved into rock,
          hidden behind corridors that do not appear on any polite map.
        </p>
        <p>
          Hope of Cyrodiil waits there like heresy made metal. Dwemer plates meet Imperial reinforcement in seams that do
          not quite agree. Corridors run narrow. Doors sigh when they open. The air tastes of oil, hot stone, and the
          metallic cold of aetherium. At the center, the fragment sits in a cradle of clamps and glyphs, glowing blue in a
          way that makes the stomach feel hollow. The weave-mages are not pushing the ship forward. They are negotiating
          with the world, holding one rule steady long enough for the ship to break a bigger one.
        </p>
        <Quote>
          <N slug="mananaut-savant-irius-quill">Mananaut Savant Irius Quill</N> : “This isn’t a hull. It’s an argument.
          Tighten the wrong bolt and the world will win.”
        </Quote>
        <p>
          <N slug="legate-serena-aquilios">Legate Serena Aquilios</N> is present like a clock you can hear even when it is not ticking. <N slug="sergeant-dalia-cassia">Sergeant Dalia Cassia</N> keeps the security details tight and quiet, because noise is how you die in a city that is already burning.
          <N slug="magister-calara-vorian">Magister Calara Vorian</N> watches with the Synod’s hunger hidden behind protocol. <N slug="whisper-agent-silene-noct">Silene Noct</N> watches with the Whispers’ hunger hidden behind silence. <N slug="redoran-envoy-vedran-relas">Vedran Relas</N> watches with the patience of a House that remembers.
        </p>
        <p>
          The list is short and brutal. Three parts stand between a ship that crosses and a ship that vanishes. Each time
          the party returns with a part, it is installed. Each time a part is installed, something small is wrong, if the
          party looks for it.
        </p>
        <p>
          They are not sending the party alone. If the Hope of Cyrodiil launches at all, it launches with a handful of
          names the campaign has already taught the players to recognize. <N slug="mananaut-savant-irius-quill">Irius
          Quill</N> because he is the one supervising the work, the one turning scattered lore and stolen math into a
          sequence the ship will obey. <N slug="magister-calara-vorian">Calara Vorian</N> because the Synod’s discipline is
          still a weapon when reality is unstable. <N slug="whisper-agent-silene-noct">Silene Noct</N> because the Void is
          not the only thing that will try to follow them. <N slug="redoran-envoy-vedran-relas">Vedran Relas</N> because if
          Nirn survives, someone will have to explain to the survivors what was paid and who paid it.
        </p>
      </BookSection>

      <BookSection title="How to Run It">
        <p>
          This scenario loops three times. Leave the bastion. Retrieve a ship part. Return to the bastion. Install it.
          Watch for a small sign that something is being corrected by someone who should not be touching the work.
        </p>
        <p>
          The sabotage is discoverable. It is not a jump scare. If the party remembers what they saw on the previous
          returns, they can confront the saboteur before launch turns into a prayer that fails.
        </p>
        <RuleBox title="Sabotage, three chances">
          <p>
            The ship gives the party three chances to notice what is being done to it, once after each return. Each
            missed chance does not stop the launch. It changes what kind of ship launches.
          </p>
          <p>
            After the first return, the damage is small and technical: a clamp microfracture, a bolt seated wrong, a tool
            put back one place off. If ignored, it becomes a mild instability later: louder core hum, higher chance of a
            surge in the Void, and fewer safe moments to correct course.
          </p>
          <p>
            After the second return, the damage becomes navigational: a schema plate aligned a hair off, a seal pressed
            twice, a line in the ledger rewritten to hide timing. If ignored, it becomes drift: the ship “answers” late,
            corrections cost more, and the sky feels less like a route and more like a mouth.
          </p>
          <p>
            After the third return, the damage becomes structural: wardglass alignment threatened, a reversed glyph placed
            to fail under pressure, a tonic altered to drop a weave-mage at the wrong second. If it is not caught here,
            the ship leaves with consequential harm: real instability the crew must live with, and no easy way to undo it
            once the world is gone behind them.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Play Sequence">
        <h3 className="text-xl font-bold mt-2">Beat 1: The Three Missing Parts</h3>
        <p>
          <N slug="mananaut-savant-irius-quill">Irius Quill</N> names the parts without romance. The aetherium bridle, a
          Dwemer geometry frame that keeps the core from singing too loud. The navigation schema, a chartage of lunar
          resonance that treats the stars as thresholds instead of lanterns. The wardglass plates, a skin of sigils and
          glass that turns Oblivion into pressure mortals can bear.
        </p>

        <h3 className="text-xl font-bold mt-6">Beat 2: Mission One, Vilverin</h3>
        <p>
          The bridle is hidden inside the Ayleid ruin Vilverin. Welkynd light turns the corridors pale and wrong. Traps
          punish confident movement. Then the dead answer, not as wandering ghosts, but as Ayleid ward-things, proud and
          hateful, rising in cold light to defend a place built for cruelty.
        </p>
        <p>
          The objective is not to clear Vilverin. It is to reach the chamber that was never meant to hold Dwemer metal and
          take the bridle out alive. The party learns quickly that Ayleid guardians do not fight for territory. They fight
          for denial. They fight to keep a door closed, even centuries after the hand that built the door stopped being a
          hand.
        </p>
        <p>
          The bridle rests in a Dwemer-lined case inside an Ayleid chamber that was never meant to hold Dwemer metal.
          Taking it feels like pulling a tooth from a sleeping mouth. Vilverin offers no neat confession, no convenient
          clue, only the certainty that the ruin was built to keep hands out, and that the party just put their hands in
          anyway.
        </p>

        <h3 className="text-xl font-bold mt-6">Beat 3: Return One</h3>
        <p>
          The bridle is installed. The core’s hum drops into a steadier note. For a moment, the ship seems to agree. Then
          the party can notice a small wrongness that is easy to dismiss. A bolt looks freshly handled when nobody admits
          to touching it. A tool is returned to the wrong rack, not missing, just wrong. A seal impression looks pressed
          twice.
        </p>
        <p>
          This is the first chance. If the party catches it, they stop the harm while it is still cheap, and they start a
          list of details that will matter later. If they do not, the work crew tightens what <N
          slug="mananaut-savant-irius-quill">Irius</N> tells them to tighten and moves on, and the ship keeps the mistake
          like a splinter: a clamp that will sing under strain, a seam that will flex when it should not. It will not kill
          them today. It will make tomorrow louder.
        </p>

        <h3 className="text-xl font-bold mt-6">Beat 4: Mission Two, The Forgotten Library</h3>
        <p>
          The schema is buried under the Imperial City in a forgotten library because paper is safer when it is
          underground. The party descends through wet stone corridors where marble gives way to older fear. Shelves bow
          like tired backs. Dust is thick enough to be a record. The dead drift between aisles like obligation, clerks
          and scholars who died with ink on their fingers. They whisper names.
        </p>
        <p>
          The objective is to leave with one thing: a usable sky-route. Not lore. Not history. A schema that treats stars
          as thresholds. The ghosts do not stop them out of malice. They stop them the way paperwork stops people: by
          insisting that you do not belong where you are standing.
        </p>
        <p>
          The schema is held behind a pattern-lock that responds to correct naming, not force. Solving it feels like
          scholarship with a blade half drawn. When the schema is taken, footsteps echo behind the party once, then stop,
          as if someone decided not to be seen. The sabotage does not chase. It schedules.
        </p>

        <h3 className="text-xl font-bold mt-6">Beat 5: Return Two</h3>
        <p>
          The schema is seated. The hull’s tone shifts, as if the ship learns the difference between sky and door. And
          again, a small wrongness tries to pass as exhaustion. A chalk smudge where there should be none. A ledger line
          rewritten in a hand that is almost the right hand. A messenger who leaves a room too quickly with nothing
          delivered, as if his work was timing.
        </p>
        <p>
          This is the second chance. If the party connects it to the first wrongness, the pattern stops being a feeling
          and becomes a suspect. If they miss it again, the ship begins to learn the wrong lesson. It still knows “door,”
          but it answers late. It drifts. It will still fly, but it will spend more of itself doing it.
        </p>

        <h3 className="text-xl font-bold mt-6">Beat 6: Mission Three, The Black Marsh Cache</h3>
        <p>
          The wardglass plates are not where the party first assumed they would be. They were moved. Not for convenience,
          but for survival.
          When war turned the Imperial City into a place where secrets evaporate, the Synod did what it always does when it
          is afraid. It hid the dangerous work somewhere that looks like it eats people. South and east, past the polite
          roads, near the border where Cyrodiil rots into Black Marsh, there is an Imperial-era field cache half sunk in
          peat, a stone bunker sealed with runes and old receipts, built to be forgotten and then used only when the world
          runs out of options.
        </p>
        <p>
          The Third Dominion has found it. Not the whole machine of an invasion, but a sharp unit, Thalmor operatives with
          clean boots wrapped in swampcloth, moving like people who have been trained to treat discomfort as irrelevant.
          Their goal is not research. It is possession. They want the plates because wardglass admits the Void is real, and
          the Dominion prefers the kind of reality that can be edited without witnesses.
        </p>
        <p>
          The objective is not to prove a point. It is to leave with plates intact and aligned while the swamp tries to
          pull everything down and the Dominion tries to pull everything away. Wardglass is protection that behaves like
          math. One misaligned plate is not a crack you can patch later. It is a future failure that waits for pressure.
          The plates must be lifted as a set, kept level, kept clean of grit that will become a fracture under strain.
        </p>
        <p>
          Make the opposition feel like war at a smaller scale, the kind of war that happens before banners arrive.
          Dominion scouts in the reeds. A Justiciar’s calm voice behind a mask. Wards set as tripwires over black water.
          If the party goes loud, the swamp answers too, insects rising in clouds, visibility turning into a weapon. If
          they go quiet, the Dominion answers with patience, letting them do the hard work and then trying to take it in
          the last ten steps.
        </p>

        <h3 className="text-xl font-bold mt-6">Beat 7: Return Three</h3>
        <p>
          Wardglass is installed. The hull feels like it has a skin. The air in the drydock changes, as if the ship is now
          a real thing the world must account for. That is when sabotage stops practicing and tries to become fate. A
          reversed glyph on a panel. A clamp weakened, ready to snap on the first surge. A tonic diluted, turning a steady
          mage into a collapsing body.
        </p>
        <p>
          If the party kept the details from the three returns, they have a chain of small truths that becomes a net.
          Double seal. Chalk smudge. Wrong tool placement. Ledger line rewritten. One detail is coincidence. Three details
          are a hand. A hand belongs to someone. <N slug="aide-caeso-vibius">Caeso Vibius</N> closes doors without making a
          scene, because scenes are how saboteurs turn into martyrs.
        </p>
        <p>
          The saboteur is <N slug="saboteur-lucan-meroval">Lucan Meroval</N>, polite enough to be terrifying. He is not trying to stop the launch. He is trying to make the launch fail later, far from witnesses, so the Void takes the blame and the Empire takes the burial. Whether he serves the Dominion or a terrified idea of Imperial purity, his intention is the same: turn the ship into an accident that looks reasonable.
        </p>
        <p>
          This is the third chance. If the party catches him here, the confrontation is short and close, among scaffolds
          and cables where one wrong spell can rupture a conduit. If they do not, he does not need to win a duel. He only
          needs to leave the damage in place. The ship will still launch. It will launch with consequential instability,
          and everyone aboard will feel it the first time the world stops being sky.
        </p>
        <p>
          Even if the party catches him, this is where the cost starts demanding a name. A conduit that should hold flares
          under strain, and the core answers with a hard, bright pulse. <N slug="mananaut-savant-irius-quill">Irius
          Quill</N> reaches for the pattern because he cannot help himself. He is the one supervising the work, the one
          holding the argument together in his head, and in the surge he tries to keep the ship coherent with bare will and
          faster hands than a mortal should trust. If the party acts fast, they can drag him back, ground the flare, and
          leave him alive with burns and a tremor that will return whenever the hull hums. If they hesitate, the pulse takes
          him where thought meets light. The launch still happens. It simply happens with less guidance, and the ship
          learns to rely on procedure instead of the one mind that understood its whole argument at once.
        </p>
        <p>
          If the saboteur escapes, <N slug="saboteur-lucan-meroval">Lucan Meroval</N> escapes into bureaucracy and the noise
          of war. That is his preferred terrain. If he is caught, he does not confess with drama. He offers a justification
          that sounds like a report and feels like blasphemy, and that is how the party knows they found the right kind of
          enemy.
        </p>
        <Quote>
          <N slug="aide-caeso-vibius">Caeso Vibius</N> : “People think sabotage is noise. The best sabotage is a correction nobody notices until it’s too late.”
        </Quote>

        <h3 className="text-xl font-bold mt-6">Beat 8: The Briefing</h3>
        <p>
          The mission is delivered without ceremony, because ceremony dies fast in an apocalypse. Primary target: Masser
          or Secunda. Find the pylon, the keystone, the lunar anchor that can affect a titan tied to Lorkhan’s power.
          Secondary target: if the lunar route fails, find an angle armies cannot touch, an Aedric artifact, an
          intervention, an answer above the war’s ceiling. They are not hunting a weapon. They are hunting a switch, and
          the idea of a switch for Numidium should feel wrong in the mouth.
        </p>
      </BookSection>

      <ScenarioPager currentHref="/campagne/scenarios/act-iii/dawn-of-cyrodiil" />
    </BookPage>
  )
}

