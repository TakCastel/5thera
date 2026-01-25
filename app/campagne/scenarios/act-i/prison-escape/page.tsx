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
      <Link href="/campagne/scenarios/act-i" className="text-amber-600 hover:text-amber-700 mb-4 inline-block">
        ← Back to Act I
      </Link>

      <h1 className="page-title-xl">The Night With No Witnesses</h1>

      <div className="my-6">
        <Image
          src={withBasePath('/assets/quests/quest-1.png')}
          alt="Illustration du scénario 1 — The Night With No Witnesses"
          width={1536}
          height={1024}
          className="h-auto w-full rounded-lg border border-stone-200 dark:border-stone-800"
          priority
        />
      </div>

      <BookSection title="Opening">
        <p>
          The PCs begin as prisoners in a crumbling Imperial border fortress on the Cyrodiil–Hammerfell edge. The air
          tastes like rust and damp straw, and the stone holds the cold the way a grave does. Somewhere beyond the
          walls, water drips with patient indifference, counting time in slow, wet beats. Nobody is coming for them.
          Nobody even remembers they are here.
        </p>

        <RuleBox title="Read aloud (optional)">
          <p>
            “In the dark, you learn the sound of your own breathing. Chains bite your wrists when you shift. Far away,
            a heavy door slams. Then silence. Not peace. The kind of silence that comes right before someone decides
            how many people need to die tonight.”
          </p>
        </RuleBox>

        <p>
          Tonight is not a riot, not a siege, not a rescue. It is an operation. A Thalmor strike team moves toward the
          fortress under cover of storm and night, led by <N slug="justiciar-larethil">Justiciar Larethil</N>. Their
          mission is simple and brutal: seize <N slug="ammar-al-rihad">Ammar al-Rihad</N>, an off-the-books political
          detainee, and recover a sealed dossier that was never meant to exist. The garrison, led by{' '}
          <N slug="captain-rorik-varo">Captain Rorik Varo</N>, is outmatched and bleeding order by the minute, not
          because they lack courage, but because the Thalmor does not fight like men. It fights like a machine, and
          machines don’t hesitate.
        </p>

        <Quote>
          “No witnesses that can still speak. The dossier first. The detainee second. The rest is noise.”
          <br />
          <strong>
            <N slug="justiciar-larethil">Justiciar Larethil</N>
          </strong>
        </Quote>

        <p>
          This is how your party becomes a party. Not through prophecy, not through destiny, but through the shared
          origin that Elder Scrolls loves most: survival. They were never supposed to leave this place. Anyone who
          walks out tonight becomes a loose end, and the Thalmor does not tolerate loose ends.
        </p>
      </BookSection>

      <BookSection title="The Fortress">
        <p>
          The cell block is a corridor of bars and stale breath where torches sputter as if even fire is tired.
          Prisoners whisper prayers, curses, bargains with gods that do not answer, and one voice, low and dry, watches
          the dark the way a hunter watches a door: <N slug="srifa">S’rifa</N>. She is not loud, not dramatic, just
          certain, and certainty travels farther than fear in a place like this. “This one has seen men die for less
          than a mistake. When the shouting starts, you move. Not before.” The service corridors and maintenance
          grilles are the fort’s neglected veins: loose ironwork, half-walled passages, a crawlspace that smells like
          wet stone, routes that stay quiet until the wrong boots find them. The evidence locker is a thick door with a
          stubborn lock and shelves of confiscated lives (weapons, rings, journals, pouches of components), where the PCs
          can reclaim not only gear, but identity and momentum. The infirmary and shrine alcove are a compromise between
          mercy and exhaustion, with bandages reused too many times and prayers muttered through clenched teeth; the
          wounded do not care who the PCs were, only what they do now. The command office is where the night has
          paperwork: maps pinned with broken wax, orders stacked like excuses, and a letter that mentions an
          “unregistered detainee,” proof that this place has been lying on purpose. The courtyard and ramparts are open
          air and firelight, lines of sight and blood on stone, where the Thalmor looks like geometry and the Legion
          looks like men. And beneath it all is the old postern, the sewer run: half collapsed, half myth, reeking,
          scraping, saving lives at a price.
        </p>
      </BookSection>

      <BookSection title="How to Run It">
        <p>
          You don’t need to show the Thalmor constantly. You need to make them felt. Short screams that cut off.
          Commands spoken calmly while others panic. Blue-white lightning that never strikes twice by accident. Doors
          that open exactly when they should. The PCs should feel hunted before they are chased, and every choice
          should cost something: time, noise, blood, exposure, or guilt. Use skill checks as pressure valves rather
          than puzzles; when someone succeeds, let it move them forward quickly, and when they fail, don’t stop the
          story. Raise the stakes, add a complication, make the fort meaner.
        </p>
      </BookSection>

      <BookSection title="Play Sequence (Beats)">
        <h3 className="text-xl font-bold mt-2">Beat 1: The Shockwave</h3>
        <p>
          It begins as a single clean detonation somewhere above, not a prolonged barrage but a precise punctuation
          mark. The cell block shudders. Dust drifts down in lazy sheets. A distant scream rises, then cuts short like
          a cord snapped tight. For a heartbeat there is silence again, thin and unnatural, followed by the sound of running
          boots and shouted orders in a language that turns the air sharp. A lock clicks open on its own, or a hinge
          finally gives, or a key ring skitters across the stones within reach. The PCs feel it immediately: the fort
          is not in control anymore, and whatever is taking control does not care who survives. Give them an immediate
          route to act. Bend bars, slip a pin into a lock, wrench a chain against iron. Then punish hesitation. If they
          wait, opportunity closes: a guard slams a door, a patrol floods the hall, fire reaches straw, or a collapse
          blocks the clean path and forces the ugly one.
        </p>

        <h3 className="text-xl font-bold mt-6">Beat 2: Keys in the Dark</h3>
        <p>
          <N slug="warden-brolin">Warden Brolin</N> appears with a ring of keys and sweat soaking through his bravado.
          He is not here to save anyone. He is here to survive, preferably with leverage, and he tries to speak like a
          man still in charge: “You lot stay put. I’m the only reason these doors open, and I’m not dying for…” He
          stops because blue light dances along the ceiling, and somewhere down the hall someone screams and stops
          screaming. Brolin’s eyes dart to the shadows; he is the kind of man who would sell the world for another
          minute. Let the PCs decide what they are in that moment. They can intimidate him, trick him, bribe him, or
          take the keys. Make it clear that every option has a texture: violence is fast and loud, words are slow and
          fragile, mercy is an investment that can pay off or come back with teeth. If they spare him, remember it. If
          he lives, he becomes a future complication with a long memory and a deep need to blame someone.
        </p>

        <h3 className="text-xl font-bold mt-6">Beat 3: The Evidence Locker</h3>
        <p>
          The evidence door is thick, the lock stubborn, and the corridor outside it is full of smoke and urgent
          footsteps. Two wounded legionaries are trying to barricade it, faces pale with shock, and with them is{' '}
          <N slug="sergeant-dalia-cassia">Sergeant Dalia Cassia</N>, eyes bright with exhaustion, the look of someone who
          has already decided to do something questionable because the alternative is worse. “You’re prisoners. I’m
          not blind. But if you can carry a man and keep your mouth shut, I can pretend I never saw you.” This is
          where the PCs recover their gear and their agency: improvised weapons, a guard’s cuirass, a pouch of
          components, a ring that mattered, a journal that explains why they were taken in the first place. Among the
          shelves is also something that doesn’t belong with common contraband: a wax-sealed packet marked only by a
          discreet stamp. The sealed dossier. If they take it, they inherit the night’s real weight. If they leave
          it, they may still escape, but the campaign’s hook slips away into Thalmor hands unless you reintroduce it
          later through a different betrayal.
        </p>

        <h3 className="text-xl font-bold mt-6">Beat 4: Smoke and the Cost of Mercy</h3>
        <p>
          Near the infirmary, smoke rolls low, hugging the floor like something alive. Someone cries for help. A
          soldier is pinned beneath debris, not dead yet, and every second is a bargain between time and conscience.
          Saving him costs noise and delay, but it can also earn a guide, a key, a witness, or simply the first moment
          the PCs feel like more than animals in a trap. Leaving him costs something quieter that you can make real
          later: the soldier’s face on a survivor who recognizes them, a rumor that “they stepped over the dying,” or a
          private guilt that bends decisions in future scenes. Either choice is valid; what matters is that it feels
          like a choice, not background scenery.
        </p>

        <h3 className="text-xl font-bold mt-6">Beat 5: The Paper Trail</h3>
        <p>
          In the command office the PCs can see the shape of the crime. The fort has paperwork for everything (rations,
          patrol routes, disciplinary reports), and yet the detainee’s name appears only in a letter referencing an
          “unregistered prisoner,” pressure from above, and instructions that read like someone trying to erase a
          person by administrative force. <N slug="captain-rorik-varo">Captain Rorik Varo</N> may confront them here,
          blade drawn, eyes bloodshot, not sure who he hates more: the Thalmor, or his own helplessness. “If you did
          this, I’ll hang you myself. If you didn’t… then tell me what we’re facing.” Let this scene be an option for
          talk, theft, or flight. The PCs can talk him down and gain a temporary ally, steal documents and a map, or
          flee when the ceiling groans and the truth threatens to collapse under stone.
        </p>

        <h3 className="text-xl font-bold mt-6">Beat 6: The Courtyard Extraction</h3>
        <p>
          The courtyard is where the night becomes visible. Firelight paints everything in harsh color. The Thalmor
          moves in clean geometry around <N slug="ammar-al-rihad">Ammar al-Rihad</N>, cold light pinning him, his jaw set,
          not pleading but measuring. <N slug="justiciar-larethil">Justiciar Larethil</N> stands close enough to end him,
          far enough to never be touched, and his voice carries like a sentence already written. “Step aside. I don’t
          want to waste time on people the Empire already threw away.” Ammar turns just enough to meet the PCs’ eyes if
          he can, and what he offers is not a speech but a decision: “You have ten seconds to decide what you are. Then
          you are whatever survives.” Here is the core fork. The PCs can intervene, fast and brutal, trying to disrupt
          the extraction. They can steal the dossier in the confusion and run. They can slip away via the postern with{' '}
          <N slug="srifa">S’rifa</N>, choosing survival over heroics. Whatever they do, make it cost something tangible:
          blood spilled, a friend left behind, exposure that means wanted posters tomorrow, or a choice that haunts
          them later.
        </p>

        <h3 className="text-xl font-bold mt-6">Beat 7: The Last Door</h3>
        <p>
          The final exit should feel like a decision, not a hallway. The ramparts are faster and visible, a sprint
          under moonlight and arrows. The sewer is slower and safer until it isn’t, a crawl through filth and
          collapsed stone while the sound of boots fades above. Let them win distance, not victory. Behind them the
          fortress is a wounded animal, roaring with fire and thunder, and somewhere in that noise is the steady
          cadence of Thalmor commands, measured, certain, unhurried, as if time belongs to them.
        </p>

        <p>
          End the scenario the moment the PCs are out. Not safe. Just out. Cold air, wind, the fortress behind them,
          and dawn beginning to bleed into the sky. If they carry the sealed dossier, let the wax feel warm from body
          heat and wrong in the hand, like a living thing. If they don’t, let them hear Larethil’s voice in memory and
          understand they escaped something that was never meant to leave witnesses.
        </p>

        <Quote>
          “Run. Don’t be brave. Be alive.”
          <br />
          <strong>
            <N slug="srifa">S’rifa</N>
          </strong>
        </Quote>
      </BookSection>

      <ScenarioPager currentHref="/campagne/scenarios/act-i/prison-escape" />
    </BookPage>
  )
}
