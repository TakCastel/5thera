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

      <h1 className="page-title-xl">Course to the Stars</h1>

      <div className="my-6">
        <Image
          src={withBasePath('/assets/quests/quest-12.png')}
          alt="Illustration de la quête 12 — Course to the Stars"
          width={1536}
          height={1024}
          className="h-auto w-full rounded-lg border border-stone-200 dark:border-stone-800"
          priority
        />
      </div>

      <BookSection title="Opening">
        <p>
          The end of Act III does not feel like a victory. It feels like a door you can’t un-open. The party boards the
          Hope of Cyrodiil in a hidden dock while the world above them tears itself apart in real time. The ship’s brass
          skin is still warm from hurried work, still smelling of oil, ozone, and fear. The aetherium fragment sits in its
          cradle like a captive star, humming under clamps and glyphs as if it resents being told what to do. Around it,
          several mages hold a shared weave, not pushing the vessel forward with brute force but persuading reality to
          tolerate the idea of mortals leaving their own sky.
        </p>
        <p>
          The ship is not only metal. It is a small convoy of stubborn people crammed into narrow corridors. <N
          slug="mananaut-savant-irius-quill">Irius Quill</N> is the one who supervised the build, if he survived the last
          return to the bastion, and you can feel that in the way he keeps looking at the ship as if it might answer a
          question. If he did not, the corridors feel subtly leaderless, and the crew’s confidence has to come from
          procedure instead of a mind that knew the whole plan at once. <N slug="master-artificer-helvion-sarn">Helvion
          Sarn</N> is the person who puts hands where hands must go, because supervision does not
          stop bolts from failing. <N slug="magister-calara-vorian">Calara Vorian</N> has the posture of someone refusing to
          admit fear is useful. <N slug="whisper-agent-silene-noct">Silene Noct</N> has already counted the exits twice. <N
          slug="redoran-envoy-vedran-relas">Vedran Relas</N>, if he came, watches the crew the way a soldier watches a
          bridge, already calculating what breaks first.
        </p>
        <p>
          Outside, the last battle still rages. The Empire and the Dominion grind themselves against each other as if steel
          can settle metaphysics. The party rises anyway. Storm clouds bruise the air, lightning cuts the world into harsh
          snapshots, and the Hope of Cyrodiil climbs straight through it, a converted Dwemer airship turned into heresy
          with a flight plan. For a few breathless moments, the war is beneath their boots, and the sky stops being a
          ceiling and becomes a road.
        </p>

        <RuleBox title="Read aloud">
          <p>
            “You can hear the battle through the hull at first, like the world is trying to hold you by sound alone. Then
            the noise thins. The wind changes. The clouds fall away. And you realize something with a cold clarity: you
            are leaving the rules behind.”
          </p>
        </RuleBox>

        <p>
          This is a first for mortals in millennia. Space travel becomes concrete, not as a legend or a sermon, but as
          metal moving through forbidden air. And it is not clean. Reaching Nirn’s orbit is not just height. It is
          passage. The ship must cross the Void, the dark between, the realm where Oblivion presses close enough to be
          felt.
        </p>
      </BookSection>

      <BookSection title="The Vessel">
        <p>
          The Hope of Cyrodiil is not pretty. It is Dwemer geometry patched with Imperial urgency, brass plates scarred
          and re-riveted, seams that do not quite match because time was short and the world was ending. Corridors are too
          narrow. Doors hiss open like lungs. The deck is exposed enough to taste the sky, and later, to taste the absence
          of sky. The aetherium core is the heart and the leash, a steady hum when it is calm and a dangerous flare when
          it is angry. The mages, pale with concentration, treat the ship like a wild animal that must be carried across a
          canyon without letting it bite.
        </p>
        <p>
          There are places aboard that were never meant to be walked by human boots. Maintenance grilles that cut the
          palms. A core chamber that feels colder than the rest of the ship, as if the fragment is already practicing
          being far from Nirn. A navigation alcove where the “stars” will stop looking like stars and start looking like
          holes.
        </p>
      </BookSection>

      <BookSection title="How to Run It">
        <p>
          This scenario should feel like ascent turning into unreality. Start with physical danger, wind, lightning, the
          risk of hull failure, then let the danger become metaphysical, a place where distance behaves differently and
          attention is a threat. Checks are pressure valves. Success buys stability and speed. Failure does not stop the
          story. It adds complications, damages systems, drains the crew, or forces ugly choices.
        </p>
        <p>
          The Void is not empty space. Treat it like a borderland where Oblivion is close enough to breathe on metal. The
          stars are breaches of Aetherius in a darkness that does not behave like night. If someone stares too long, it
          should feel like staring into something that can stare back.
        </p>
      </BookSection>

      <BookSection title="Play Sequence">
        <h3 className="text-xl font-bold mt-2">Beat 1: The Storm Pierced</h3>
        <p>
          The launch is immediate and violent. The Hope of Cyrodiil climbs into a storm that looks like it was built to
          forbid ascent. Lightning forks around the hull, not striking at random but finding the ship’s edges as if the
          sky resents being cut. The wind hits like a wall. The mages tighten the weave, and the aetherium core answers
          with a pulse that turns the ship’s brass seams pale-blue for a heartbeat.
        </p>
        <p>
          Give the party something to do at once. A deck line snaps and whips like a serpent, threatening to throw
          someone overboard. A hatch refuses to seal. A ward sigil flickers under strain. Let the first hundred meters be
          earned the hard way, with hands on rope and metal and quick magic that tastes like fear.
        </p>

        <h3 className="text-xl font-bold mt-6">Beat 2: The War Below</h3>
        <p>
          For a moment, the storm thins, and the world opens beneath them. Fires are tiny, distant, like embers on a dark
          cloth. Formations move like ants. Siege engines are pins. The scale shift lands hard. Below, thousands die
          because that is what empires do when they panic. Above, the ship climbs into a place where death might not even
          be the worst outcome.
        </p>
        <p>
          This is the last clean look at Tamriel. Give it weight. Then take it away. The clouds close. The air thins. The
          sound of war fades until the only constant is the ship’s hum and the party’s breathing.
        </p>

        <h3 className="text-xl font-bold mt-6">Beat 3: The Edge of Orbit</h3>
        <p>
          Reaching the edge is not triumphant. It is quiet in the wrong way. Frost blooms along brass as if cold is a
          creature that has found something new to eat. Flames behave oddly. A candle leans without wind. Droplets hang
          too long before falling. The ship creaks as though the metal is remembering a different set of rules and trying
          to decide which ones to obey.
        </p>
        <p>
          Call for the first real discipline here. The horizon curves and the mind tries to reject what it sees. The ship
          feels smaller, and the sky feels larger, and the body wants to pretend this is only a dream. Success is steady
          hands. Failure is a brief shiver of cosmic dread, a moment where breathing feels like an argument.
        </p>

        <h3 className="text-xl font-bold mt-6">Beat 4: The Void Crossing</h3>
        <p>
          Then the ship crosses, and the darkness changes texture. It is not night. It is the Void, and it presses close
          enough to be felt in the teeth. The stars sharpen into breaches, bright punctures of Aetherius in the black, not
          lights hanging far away but openings that make the darkness around them seem heavier by contrast. The mages speak
          less, not because they have nothing to say, but because words feel loud here.
        </p>
        <p>
          This is not a portal with a frame. It is gradual wrongness, a borderland where Oblivion is close enough to
          breathe on metal. The aetherium core hums louder, and the hull answers with faint vibrations that sound like
          distant chanting if you listen too long.
        </p>

        <h3 className="text-xl font-bold mt-6">Beat 5: Imps Between Breaches</h3>
        <p>
          The first attack arrives like a thought that isn’t yours. A breach flares, not brighter but nearer, as if
          distance collapses for the length of a breath. Something small pours out of that light in a flurry of needle
          wings, a cloud of lesser Daedra that looks almost ridiculous until it touches metal. Imps of Oblivion, little
          and winged, quick as sparks, their faces too expressive for something that should not be able to exist here.
          They do not roar. They do not announce themselves. They attach.
        </p>
        <p>
          They go for ward nodes first, because wards are what keep the Void outside. They chew at seams like termites.
          They pick at sigils with claw-tips that feel like cold hooks. Then they go for the mages holding the weave,
          because collapsing the minds that hold the persuasion is simpler than breaking the brass.
        </p>

        <h3 className="text-xl font-bold mt-6">Beat 6: Combat Under a Starry Wound-Sky</h3>
        <p>
          This is the signature scene. The deck is slick with frost. The horizon is not a horizon. The stars are too
          bright and too still. The imps cling to the rails and swarm the vulnerable points with surgical greed, a dozen
          small bodies doing the work of one serious threat. Spells cast into the void leave pale scars of light that
          linger a heartbeat longer than they should, as if the darkness remembers being hurt. Steel feels smaller here,
          but it still matters, because a clean cut is a clean rule.
        </p>
        <p>
          Make the fight about more than damage. Each exchange threatens the ship’s integrity. A creature tears at a ward
          plate. A claw wedges into a seam. A mage staggers, blood from the nose, struggling to hold the weave. The party
          can win by killing, but also by pushing attackers off critical points, sealing a hatch, reinforcing a sigil,
          dragging a wounded mage away from the core’s pulse.
        </p>
        <p>
          Layer in the mind effects without turning it into noise. A party member who stares too long into a breach feels
          a cold pressure in the skull, the sense of falling without moving. Grounding is physical here. Touch metal.
          Speak a name. Look away. Remember you have weight.
        </p>

        <h3 className="text-xl font-bold mt-6">Beat 7: The Void Boss</h3>
        <p>
          When the swarm starts to break, the Void answers with something that is not small. One of the breaches widens
          like a wound being reopened, and a figure steps out as if stepping down a stair you cannot see. A Dremora
          kynreeve, armor etched with runes that drink light, a commander’s posture in a place that should not allow
          posture. Around him, a cloak of torn darkness moves like wings when he turns, and the air near him tastes like
          ash and old oaths. He does not scramble for purchase. He reaches for the ship’s wards with certainty, like
          someone signing a document.
        </p>
        <p>
          He is the boss of this crossing, not because he is the strongest thing in the Void, but because he knows what he
          wants. He wants an anchor. A single hooked glyph placed on the hull so the next breach can find the Hope of
          Cyrodiil again, later, when the party is tired and the sky they left behind is far away. If he can touch the core
          chamber’s boundary, even once, he will leave a mark that behaves like a map.
        </p>
        <p>
          The fight changes texture. This is not swatting pests. This is stopping a deliberate act. Let the party win
          through force, through clever wardwork, through a risky shove that sends him tumbling back into the breach, or
          through severing the anchor glyph before it can take. If they fail, the ship still limps onward, but it does so
          with a promise clinging to its brass, a future attack already scheduled.
        </p>

        <h3 className="text-xl font-bold mt-6">Beat 8: Navigation Through Non-Space</h3>
        <p>
          When the predators are driven off, the Void does not reward them with peace. It simply becomes quiet enough
          that navigation becomes the next threat. Here, direction is not only direction. It is alignment. The ship must
          find the lunar signature in a sky full of openings and resist drifting toward the wrong kind of attention.
        </p>
        <p>
          This is where a person can become the price. If <N slug="mananaut-savant-irius-quill">Irius</N> survived the
          bastion, he can call the alignment in a voice that tries to sound like instruction instead of prayer, naming the
          pull the way sailors name tide. But it is <N slug="master-artificer-helvion-sarn">Helvion</N> who has to go where
          the ship is most vulnerable, down to the ward nodes and the seams that are still warm from hurried work, because
          someone has to make the correction physically true.
        </p>
        <p>
          If the party keeps a line on him, keeps him anchored, keeps him from slipping when the deck forgets what up is,
          Helvion lives and the ship answers cleanly. If they do not, the Void takes him in the least dramatic way
          imaginable, a boot that finds no grip, a slow drift toward a breach’s cold light, a hand reaching for a rail that
          is suddenly too far away. The ship still reaches Masser. It reaches it with one less pair of hands that could
          make reality behave, and everyone aboard will hear the absence in the hull’s next wrong note.
        </p>
        <p>
          Success means the crew locks onto Masser’s pull, and the oppressive pressure eases as if the world has decided
          the ship belongs somewhere again. Failure still reaches the goal, but it carries a cost that follows: damaged
          wards, exhausted mages, lost time, or a subtle hitchhiker clinging to the hull where nobody thinks to look yet.
        </p>
      </BookSection>

      <ScenarioPager currentHref="/campagne/scenarios/act-iii/course-to-the-stars" />
    </BookPage>
  )
}

