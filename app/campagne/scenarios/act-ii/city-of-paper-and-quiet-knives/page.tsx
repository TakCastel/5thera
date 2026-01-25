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
      <Link href="/campagne/scenarios/act-ii" className="text-amber-600 hover:text-amber-700 mb-4 inline-block">
        ← Back to Act II
      </Link>

      <h1 className="page-title-xl">The City of Paper &amp; Quiet Knives</h1>

      <div className="my-6">
        <Image
          src={withBasePath('/assets/quests/quest-4.png')}
          alt="Illustration de la quête 4 — The City of Paper & Quiet Knives"
          width={1536}
          height={1024}
          className="h-auto w-full rounded-lg border border-stone-200 dark:border-stone-800"
          priority
        />
      </div>

      <BookSection title="Synopsis">
        <p>
          Free but destitute, the adventurers set out on the road to learn more about what happened and why. Act II
          mixes exploration of Tamriel, investigation, and travel, slowly tightening tension toward the main conflict.
          At this stage, the party is still working with modest competence: skilled enough to survive regional trouble,
          not yet strong enough to stare down legendary forces and live. Their victories come from choices, not raw
          power. Their mistakes leave marks.
        </p>
      </BookSection>

      <RuleBox title="Read aloud (optional)">
        <p>
          “You thought escaping the fortress would make the world quiet again. Instead it gets louder, just in
          different ways. On the road, every traveler is a rumor with boots. Every inn is a notice board waiting for
          fresh paper. Every city gate is a mouth that wants your name.”
        </p>
      </RuleBox>

      <BookSection title="A Journey to a Great City">
        <p>
          They head for the nearest important city, because big places hide small people and because information pools
          where power gathers. Choose the city that fits your tone. Wayrest if you want velvet politics, polished stone,
          and secrets hidden in ink. Sentinel if you want sunlit walls, caravans, ports, and deals made in shade while
          the street looks bright.
          Either way, this is the party’s first test outside the wilderness: not whether they can survive, but whether
          they can move through society without being pinned to the page.
        </p>
        <p>
          They arrive with mismatched gear and the wrong kind of silence. A guard’s cuirass that doesn’t fit, a blade
          with someone else’s initials scratched near the hilt, dust ground into their hair, eyes that keep checking
          corners. Cities notice that kind of thing, not with alarm at first, but with attention. Attention is how
          problems begin.
          They come for two reasons that are hard to separate. Coin, because they can’t eat stories. And a contact,
          because the sealed dossier (or <N slug="ammar-al-rihad">Ammar al-Rihad</N>’s name) is worthless unless someone in the city knows what
          it means. The contact from Act I is a thread. The party needs to pull it without snapping it, because threads
          in cities are often attached to knives.
        </p>
      </BookSection>

      <RuleBox title="Campaign note (city in 10 minutes)">
        <p>
          If you want the city to feel immediately alive, show three things quickly: the market where they can sell
          loot, the notice board where paper becomes a weapon, and one quiet sign of Thalmor presence that doesn’t
          match the local culture.
        </p>
      </RuleBox>

      <BookSection title="The City">
        <p>
          The gate district smells like sweat, damp wool, and bribes that pretend to be fees. The market smells like
          spice, metal, and impatience, with merchants who can appraise a stolen sword the way a priest can appraise
          guilt. Inns feel warm until you remember warmth attracts people who want something. Scholar streets feel
          clean until you notice how many doors are locked from the inside. And everywhere there are eyes: guards,
          beggars, scribes, children, fences, priests, and bored men who look too still for boredom.
        </p>
        <p>
          In Wayrest, power is careful and elegant. The city has the posture of a court. Words matter. Names matter.
          Records matter. In Sentinel, power is practical and immediate. The city has the posture of a port. Routes
          matter. Coin matters. Who you know matters. Both cities are dangerous, but in different flavors. Wayrest
          kills you politely. Sentinel kills you quickly and lets the sun dry the blood.
        </p>
      </BookSection>

      <BookSection title="How to Run It">
        <p>
          Treat this scenario as investigation under pressure, not a sightseeing tour. The party should feel the city
          as a living machine: a place that can hide them and also grind them down if they move wrong. Let
          conversations have stakes. Let buying a room have consequences. Let selling loot create witnesses. Use skill
          checks to shape outcomes, not to block progress. Success should buy safety, access, and time. Failure should
          add heat, suspicion, and cost, but still move the story forward.
        </p>
        <p>
          Most importantly, present the Thalmor as what they are: competent. They do not swagger. They do not start
          street fights. They gather, pressure, and retrieve. Their violence is clean, and that is what makes it
          frightening.
        </p>
      </BookSection>

      <BookSection title="Play Sequence (Beats)">
        <h3 className="text-xl font-bold mt-2">Beat 1: At the Gates</h3>
        <p>
          The first test is a pen and a bored face. A guard asks where they came from. A clerk asks for names,
          destinations, and reasons that can be written down. The party has to choose a mask. Pilgrims. Caravan guards.
          Mercenaries looking for work. Traders who lost their goods. The mask doesn’t need to be perfect. It needs to
          be consistent.
          If they argue among themselves here, the city remembers them. If they cooperate, the city shrugs and moves
          on, which is its own kind of mercy.
        </p>
        <Quote>
          <N slug="gate-clerk-oren-hale">Gate clerk Oren Hale</N> : “Name. Occupation. Purpose. If you hesitate, I assume you’re deciding
          which lie costs less.”
        </Quote>

        <h3 className="text-xl font-bold mt-6">Beat 2: The Market and the Price of Coin</h3>
        <p>
          They need money and cover. The market offers both and threatens both. A fence will buy stolen gear without
          questions. Someone like <N slug="fence-lysa-venn">Lysa Venn</N> will pay fast, but will remember faces and tell the right people if the right coin appears. A respectable trader
          will pay less, ask more, and involve the party in paperwork that creates a trail. A healer will bandage them
          for coin or for a story. Someone like <N slug="healer-maren-dusk">Healer Maren Dusk</N> will treat them and remember the details, and stories travel.
        </p>
        <p>
          Give them a chance to stabilize: a few coins, a cheap room, food, and supplies. Then show the shadow of that
          stabilization: someone watched the transaction. Someone noticed mismatched armor. Someone clocked that the
          party is new, tired, and trying not to look hunted.
        </p>
        <RuleBox title="Campaign note (first Thalmor sign)">
          <p>
            This is a good moment to drop a subtle sign: a merchant mentioning “foreign inspectors” asking about Dwemer
            scrap, a scribe like <N slug="scribe-pellan-wyr">Pellan Wyr</N> complaining that certain archives were “reserved,” or a scholar’s apprentice like{' '}
            <N slug="apprentice-sera-linne">Sera Linne</N> looking shaken after a polite visit.
          </p>
        </RuleBox>

        <h3 className="text-xl font-bold mt-6">Beat 3: The Contact Thread</h3>
        <p>
          The party follows <N slug="ammar-al-rihad">Ammar</N>’s name or the sealed dossier’s hint to the contact. Don’t make it a single
          door. Make it a small chain of social steps so the city feels layered. A message left with a tavern runner. A
          bookshop where the owner sells “rare texts” and rarer information, someone like <N slug="bookseller-nahla-bint-sahir">Nahla bint-Sahir</N>. A caravan factor who only speaks in back
          rooms. A clerk who knows which files disappear and which people disappear.
        </p>
        <Quote>
          <N slug="tavern-runner-pip">Pip</N> : “If you want a name to reach the right ear, you don’t shout it. You pay someone to walk it.”
        </Quote>
        <p>
          When they finally reach the contact, the contact tests them. Not with violence, with calibration. Are these
          people loud trouble, or the kind of trouble that survives?
        </p>
        <p>
          Choose your contact based on the city:
        </p>
        <ul className="list-disc pl-6 space-y-2">
          <li>
            <strong>Wayrest: <N slug="archivist-celinne-fairmont">Archivist Celinne Fairmont</N></strong>
            : velvet politics, ink, archives, and doors that lock from the inside.
          </li>
          <li>
            <strong>Sentinel: <N slug="factor-salim-jarin">Caravan Factor Salim Jarin</N></strong>
            : ports, routes, back rooms, and names traded for coin.
          </li>
        </ul>
        <Quote>
          “You don’t come to me because you’re brave. You come to me because you’re out of options. That makes you
          useful, if you can keep your mouth shut.”
          <br />
          <strong>the contact</strong>
        </Quote>

        <h3 className="text-xl font-bold mt-6">Beat 4: The Conspiracy in Plain Sight</h3>
        <p>
          Once the contact opens the right angle, the party begins to see the pattern. Thalmor agents in a city where
          they should not be comfortable. Not marching, not announcing themselves, but occupying key points: archives,
          scholars, translators, Dwemer traders, anyone whose mind can be squeezed for information.
        </p>
        <p>
          In Wayrest, this looks like sealed letters, polite pressure, restricted collections, scholars who cancel
          meetings and don’t explain why. In Sentinel, it looks like agents near the docks, asking about shipments,
          buying routes, watching local experts in Dwemer ruins, offering coin for “harmless curiosities” and then
          coming back when refused.
        </p>
        <p>
          The party should feel the shift from rumor to mechanism. The fortress raid was one move. This is the rest of
          the hand.
        </p>

        <h3 className="text-xl font-bold mt-6">Beat 5: The Secret Meeting</h3>
        <p>
          The contact gives them a location, or the party stumbles into it by following the wrong person and being
          clever enough to survive it. A rented room above an inn. A back chamber in a scholar’s house. A counting-house
          office that should hold ledgers and instead holds whispers.
        </p>
        <p>
          This is where the party spies. They are not strong enough to kick down the door and live, and the Thalmor
          doesn’t leave obvious evidence where obvious people can find it. This scene should feel like holding your
          breath in a room full of knives.
        </p>
        <p>
          Give them a way in that feels like a choice, not a trick: a stairwell that creaks unless someone pads it with
          cloth; a servant corridor that smells of soap and old ash; a balcony across the street where you can see
          silhouettes through thin curtains; a vent that carries voices like smoke. They don’t need to hear everything.
          They need to hear enough.
        </p>
        <p>
          The party’s goal is simple: steal fragments. A phrase. A name. A direction. A confirmation that the fortress
          raid wasn’t an accident. It was a move in a larger hand.
        </p>
        <RuleBox title="Optional overheard lines">
          <p>“The site is ready. Keep the locals quiet.”</p>
          <p>“The artifacts are moving. The schedule is tight.”</p>
          <p>“Alinor wants this finished before anyone notices what they’re seeing.”</p>
          <p>“We need scholars, not soldiers. Scholars can be bought.”</p>
          <p>
            “Let <N slug="inquisitor-syllandil">Inquisitor Syllandil</N> handle the archives. He’s… persuasive.”
          </p>
        </RuleBox>
        <p>
          Make the risk tangible. A floorboard sighs. A candle goes out at the wrong time. A door latch clicks. A pause
          in conversation that lasts half a heartbeat too long. The Thalmor does not need to shout to make a room feel
          smaller.
        </p>

        <h3 className="text-xl font-bold mt-6">Beat 6: Heat</h3>
        <p>
          Eavesdropping has a price. At some point, something shifts. A pause in conversation. A chair scraping. A door
          opening somewhere that should not open. The party may escape cleanly and only realize later they were
          followed for three streets. Or they may be spotted and forced into a short flight through crowds and alleys,
          burning stamina and spending coin.
        </p>
        <p>
          Don’t treat “getting spotted” as failure. Treat it as escalation. The PCs can still leave with the fragment
          they came for. Now it just comes with consequences.
        </p>
        <p>
          Failure here should not end the scenario. It should tighten it. A description passed to guards. A room no
          longer safe. A local informant suddenly interested in them. The party still gets the information, but now
          they also get a clock ticking.
        </p>
        <Quote>
          <N slug="agent-vaelor">Agent Vaelor</N> : “If they have it, they can be traced. If they can be traced, they can be retrieved.”
        </Quote>
        <p>
          Use one of the following outcomes depending on how hard you want the city to bite:
        </p>
        <h3 className="text-xl font-bold mt-4">Outcome A: They slip away (clean)</h3>
        <p>
          They get out unnoticed. Later, they realize the city still reacted: the contact changes meeting places, a room
          is suddenly “unavailable,” and <N slug="tavern-runner-pip">Pip</N> stops smiling when the PCs say their names. The prize here is
          time, and time can still be spent badly.
        </p>
        <h3 className="text-xl font-bold mt-4">Outcome B: They are made (seen), but not caught</h3>
        <p>
          A glimpse. A shadow that doesn’t belong. A voice that says, politely, “There.” The PCs run. The city becomes a
          maze of witnesses: a vendor who saw their faces, a guard who saw their boots, a child who repeats the shape of
          them without understanding. When they reach safety, the safety is thinner. The contact warns them: the next
          room they rent will be watched, not because the city hates them, but because the city loves coin.
        </p>
        <h3 className="text-xl font-bold mt-4">Outcome C: They are caught (captured)</h3>
        <p>
          This should be fast, controlled, and terrifyingly polite. Not a street brawl. Hands on wrists. A door closed.
          A quiet room. If the Thalmor is involved, the face is <N slug="inquisitor-syllandil">Inquisitor Syllandil</N> or <N slug="agent-vaelor">Agent Vaelor</N>. If locals are
          involved, it’s a watchman and a clerk and a ledger, and the Thalmor arrives after.
        </p>
        <Quote>
          <N slug="inquisitor-syllandil">Inquisitor Syllandil</N> : “You misunderstand. This isn’t an accusation. It’s a correction.”
        </Quote>
        <p>
          Let the PCs keep agency by choosing what they pay: coin, pride, lies, or something physical. Options that keep
          the story moving:
        </p>
        <ul className="list-disc pl-6 space-y-2">
          <li>
            <strong>Bribed release</strong>: <N slug="gate-clerk-oren-hale">Oren Hale</N> “fixes” a record for a fee; the PCs leave with a trail they didn’t
            have before.
          </li>
          <li>
            <strong>Interrogation &amp; warning</strong>: the Thalmor lets them go to follow them. A moving target leads to a nest.
          </li>
          <li>
            <strong>Trade</strong>: they surrender a piece of evidence (a signet, a copied note, a name) to keep the dossier hidden.
          </li>
          <li>
            <strong>Rescue</strong>: the contact pulls a string (a door opens, a guard looks away), but the contact’s price increases and trust
            decreases.
          </li>
        </ul>
        <p>
          No matter which option you choose, make sure the PCs still leave with at least one useful fragment (the words
          “construction site” and “expedition,” a name like <N slug="inquisitor-syllandil">Syllandil</N>, or a route tied to Alinor). They don’t
          get punished with silence. They get punished with attention.
        </p>

        <h3 className="text-xl font-bold mt-6">Beat 7: Transition to Side Quests</h3>
        <p>
          The contact meets them again, or sends word. The tone changes. The party is not just asking questions now.
          They are a problem. But problems can be useful.
        </p>
        <p>
          The contact makes it clear: if the party wants deeper access to scholars, routes, and real information, they
          need coin and cover, fast. They need to become the kind of people the city trusts with unofficial work. That
          is how they earn introductions and reduce the heat. That is also how the Elder Scrolls world breathes: you
          solve local problems and the larger story opens because the world decides you are worth telling secrets to.
        </p>
      </BookSection>

      <BookSection title="First Side Quests (hooks, ready to plug in)">
        <p>You only need one or two. Pick what suits your group and your pacing.</p>

        <h3 className="text-xl font-bold mt-4">Hook 1: The Night Harvest</h3>
        <p>
          A small hamlet outside the city is being hit at night. Crops trampled, tools stolen, a family found dead in
          their beds with bruises that don’t make sense. The locals whisper draugr. The city calls it bandits and
          refuses to waste soldiers. The pay is small, but the gratitude is real, and so is the chance to earn a local
          ally.
        </p>

        <h3 className="text-xl font-bold mt-4">Hook 2: The Tavern That Won’t Forget</h3>
        <p>
          The innkeeper has a quiet problem. Coin pouches vanish without belts loosening. A regular swears he saw a man
          who wasn’t in the room. A locked back door opens itself once each night and is always found shut at dawn. The
          city guard will turn it into arrests. The innkeeper wants it solved quietly, and quiet work pays in silence
          as much as coin.
        </p>

        <h3 className="text-xl font-bold mt-4">Hook 3: The Caravan Through the Pass</h3>
        <p>
          A Khajiit caravan needs guards through a dangerous pass. The pay is decent, and the caravan master offers
          more than coin: routes, discretion, and the kind of information that only people on roads and docks ever
          really have. If you want the world to feel lived-in, this is where familiar trader rhythms and road politics
          show up without turning into a lore lecture.
        </p>
        <Quote>
          <N slug="caravan-master-razzir">Ra’zzir</N> : “Coin is coin. But discretion? Discretion is what keeps a caravan breathing.”
        </Quote>

        <RuleBox title="Campaign note (tie one detail back)">
          <p>
            Tie at least one small detail back to the conspiracy: a bandit with a hidden Thalmor signet, a stolen
            letter mentioning “the site,” a Dwemer component wrapped like contraband, a scholar’s name spoken with fear,
            or a phrase the party overheard echoed somewhere it should not be.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Ending">
        <p>
          End the scenario when the party accepts one of the side paths. Not because the main plot pauses, but because
          the world demands payment before it offers deeper truth. They have learned enough to know there is a
          conspiracy: Thalmor agents are searching archives and watching scholars, chasing something tied to a
          construction site or expedition on the Alinor side, involving Dwemer artifacts and unknown magical powers.
          Now they need resources, allies, and cover to keep pulling the thread without being cut.
        </p>
        <Quote>
          “You want answers. Fine. But answers don’t feed you, and they don’t hide you. Earn your footing in this city,
          and I’ll put you in the room where the real names get spoken.”
          <br />
          <strong>the contact</strong>
        </Quote>
      </BookSection>

      <ScenarioPager currentHref="/campagne/scenarios/act-ii/city-of-paper-and-quiet-knives" />
    </BookPage>
  )
}

