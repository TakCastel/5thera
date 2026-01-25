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

      <h1 className="page-title-xl">Storm Over Cyrodiil</h1>

      <div className="my-6">
        <Image
          src={withBasePath('/assets/quests/quest-9.png')}
          alt="Illustration de la quête 9 — Storm Over Cyrodiil"
          width={1536}
          height={1024}
          className="h-auto w-full rounded-lg border border-stone-200 dark:border-stone-800"
          priority
        />
      </div>

      <BookSection title="Opening">
        <p>
          The plans are still warm on the table when the world stops pretending. The Imperial City does not panic. It
          adjusts, the way a machine adjusts when a gear slips. Couriers begin to run instead of walk. Seals appear on
          paper with a frequency that makes the ink feel cheap. Patrols double at gates. Markets quiet in the specific
          way they quiet before bad news becomes common knowledge. In the halls where the party just negotiated
          alliances, the tone changes from diplomacy to arithmetic. How many ships. How many men. How many days before
          the coast burns.
        </p>
        <p>
          Then the message arrives that makes everything else small. The Aldmeri Dominion moves openly. The Thalmor,
          having advanced their pawns, having spent months setting knives into soft places, launches an offensive that
          lands like a hammer on Cyrodiil and High Rock. Not a raid, not a border provocation, but the kind of strike
          that forces the Empire to answer in daylight. It is war. And war is the perfect cover for the second part of
          their plan, because war makes people stop asking questions. War makes sealed crates disappear in the noise. War
          makes witnesses become casualties.
        </p>

        <RuleBox title="Read aloud">
          <p>
            “You can feel war before you see it. Roads clog with carts. Taverns stop laughing. Priests begin blessing
            soldiers like they’re already dead. And then one morning the horizon has smoke in it like a second dawn.”
          </p>
        </RuleBox>

        <p>
          The party’s discoveries are no longer a private problem. If the Dominion is willing to ignite the board now,
          it means time matters to them, and it means whatever the Dwemer left behind is close enough to being used that
          they cannot risk the Empire catching up. The party is not the center of the war, but they are standing in the
          part of the map where history is about to be written in blood, and their allies will not let them stand idle.
        </p>
      </BookSection>

      <BookSection title="The Theater">
        <p>
          The war does not arrive as a single battle. It arrives as weather, surrounding everything and never asking
          permission. Choose one place and make it feel inevitable. Anvil, in southern Cyrodiil, white stone and sea
          wind, docks and gates and supply lines that decide whether an army eats. Salt air mixed with smoke. Ships
          burning in the harbor. Streets that turn into corridors of shields and screaming. A port is a throat, and war
          chokes through throats.
        </p>
        <p>
          Or choose a strategic port in High Rock and let it bleed behind its own fortifications. Stone walls that look
          permanent until they crack. Narrow streets that funnel fear. Towers that become targets. A harbor full of
          broken masts and half-sunk vessels, the sea thick with oil and ash. High Rock makes everything look like a
          fortress until it proves it can die like anywhere else.
        </p>
        <p>
          Whichever you choose, treat the battle like a moving dungeon. Streets become corridors. Fires become traps.
          Smoke becomes a door that opens and closes without warning. Panic becomes a creature that can stampede through
          any plan. The party’s impact comes from the small places where decisions are still possible, and from the
          moments when someone’s hands stop shaking long enough to turn chaos into a shape.
        </p>
      </BookSection>

      <BookSection title="Why the Party Is Here">
        <p>
          They are not handed a heroic role. They are handed a practical one. Their allies in Cyrodiil have invested in
          them, and investment demands returns. The party knows the Dominion is not only attacking walls. It is hunting
          knowledge under the cover of chaos, because war is loud enough to hide anything worth stealing. That makes the
          party useful in two ways. They can hold a line, buying time where time matters. Or they can move like a knife
          behind the lines, doing the kind of work empires need but will not write down until years later, when it is
          safe to call it wisdom.
        </p>
        <Quote>
          “Some people fight wars by swinging steel in the street. Some people fight wars by breaking one hinge, stealing
          one document, turning one lever, and letting the rest collapse on its own.”
        </Quote>
      </BookSection>

      <BookSection title="The City at War">
        <p>
          Before the first sword meets a shield, the city braces itself. Barricades go up too fast and too crooked.
          Civilians are herded into temples and cellars by men trying to look calm for children who can smell fear. A
          dockmaster screams orders while pretending he is not afraid. A militia captain tries to stand like a legionary
          and fails in the shoulders. The air tastes of tar and wet rope. Distant horns cut through the streets like
          warning made physical. Somewhere out on the water, the first ballista thump rolls in like a heartbeat too big
          to belong to anything living.
        </p>
        <p>
          Then the Dominion arrives, and the difference is immediate. The Legion looks like men. The Thalmor looks like
          geometry. Their movement has a cold cleanliness that makes Imperial bravery feel painfully human. Their
          battlemages do not throw fire in rage. They place it in the right spot, and the spot is always where it hurts
          most.
        </p>
        <p>
          A shock unit advances with shields raised in perfect rhythm while lightning crawls along their edges like a
          promise. In the middle of the smoke and screaming, it looks almost beautiful, and that is what makes it
          frightening.
        </p>
      </BookSection>

      <BookSection title="Play Sequence">
        <h3 className="text-xl font-bold mt-2">Beat 1: The Alarm</h3>
        <p>
          The summons comes in the language of urgency, not ceremony. <N slug="aide-caeso-vibius">Caeso Vibius</N> finds the party with a sealed dispatch and eyes that do not blink
          enough. The order is simple. The Dominion is at the coast. The walls will be tested before nightfall. The party
          is assigned immediately, not because they are famous, but because someone has decided they are reliable under
          pressure, which is the rarest commodity in war.
        </p>
        <p>
          If the city has become personal, let the dispatch make it smaller. A commander’s name they heard in the White
          Gold Tower. A dock district where <N slug="factor-salim-jarin">Salim Jarin</N> once kept a room for quiet meetings, or where <N slug="archivist-celinne-fairmont">Celinne Fairmont</N> has a contact who can make paper lie. A street they walked yesterday, now marked for evacuation.
          War turns maps into knives. Everything feels close.
        </p>

        <h3 className="text-xl font-bold mt-6">Beat 2: The Choice of Mission</h3>
        <p>
          The staging area already smells like iron and fear. The party meets an officer whose voice is clipped and tired
          and real. <N slug="captain-olvar-reet">Captain Olvar Reet</N> does not waste words on heroism. He speaks in tasks because tasks are what keeps people alive. He offers them two
          routes into the same disaster, two ways to be useful in a city that is about to burn.
        </p>
        <p>
          One path is visible. Hold the line at a breach point in the docks, a gate corridor, a narrow street where the
          Dominion is pushing hard. They take charge of a mixed squad: legionaries with dented shields, militia with
          shaking hands, and maybe one combat mage if the Empire is desperate enough to gamble on exhaustion. The job is
          not to win the war. The job is to hold for a span of time so evacuation, reinforcement, or a counter-move can
          happen.
        </p>
        <p>
          The other path is quiet. Cut the heart behind the front. Sabotage ballistas. Burn siege stores. Collapse a
          supply bridge. Sever a signal that coordinates Thalmor movement. Smoke and locked doors and the constant risk
          of being trapped when the lines shift and the city changes shape around them. The work of knives, done inside a
          storm.
        </p>

        <h3 className="text-xl font-bold mt-6">Beat 3: The Battle as a Moving Dungeon</h3>
        <p>
          The battlefield refuses to be a stage. It behaves like weather. Streets become corridors whose exits change.
          Fire falls like punishment. Stone collapses without warning. Water on cobbles is relief and hazard. Smoke is
          concealment until it is blindness. A side alley offers cover and then dead-ends into civilians trapped behind a
          jammed door. A rooftop grants line of sight until a ballista bolt arrives that does not care about height.
        </p>
        <p>
          If the party holds the line, the fight becomes about position and morale, about shields and choke points and
          retreat routes, about wounded men screaming for help while the next wave arrives anyway. This is where
          <N slug="sergeant-dalia-cassia">Sergeant Dalia Cassia</N> can re-enter their lives like a ghost that refuses to stay in the past. If she survived Act I, she is here now, soot on her
          cheek again, eyes bright with the same exhausted clarity, holding a squad together by refusing to pretend this
          is anything but ugly.
        </p>
        <p>
          If the party cuts the heart, the dungeon grows sharper. Service doors are locked because locked doors slow
          panic. Thalmor sentries do not shout warnings. They signal silently, and the silence is worse because it means
          someone is thinking. A gear room hums with tension where winches can be jammed if the right pin is removed. A
          storage hut reeks of oil and spare bolts that can be ruined with a spark, at the cost of making the night
          brighter for everyone.
        </p>

        <h3 className="text-xl font-bold mt-6">Beat 4: The Mission Moment</h3>
        <p>
          This is the moment that should stick. If they hold, the breach becomes real. Barricade timbers shudder and give.
          A Thalmor shock unit pushes through with coordination that feels inhuman, shields rising and falling in rhythm,
          lightning crawling along their edges like a promise kept. The party’s squad is pressed into a narrow street that
          forces close combat. Militia break if no one catches them. A legionary sergeant gets hit and keeps standing out of
          stubbornness. A healer runs out of clean bandage and starts using shirtcloth. Victory is not glory. Victory is
          time. Time bought with bruised arms and broken shields.
        </p>
        <p>
          If they cut the heart, they reach the siege engines and see them up close: uglier than they looked at a distance,
          all rope and winches and tension. Sabotage is quick work if the hands do not shake. Remove the pin. Jam the gear.
          Spike the winch. Cut the rope. Then the question becomes exit. Because the moment the ballista stops firing,
          someone notices, and the Dominion does not tolerate unknown variables in a battle. If they are caught, the fight
          should be close and terrifying, on a narrow platform above smoke, with the ground suddenly very far away.
        </p>
        <p>
          In either path, let the war reveal its second face. A small Dominion unit moves with purpose that is not purely
          military, escorting a locked coffer through the chaos. A retrieval team heads for a sealed warehouse that no one
          would die for unless it held something that mattered. A scholar or scribe is dragged away under guard, and the
          party recognizes the shape of the act, the same cold competence they have seen behind clean gloves. War is their
          cover. Theft is their work.
        </p>

        <h3 className="text-xl font-bold mt-6">Beat 5: The Turn</h3>
        <p>
          The battle turns because battles always turn. A ship catches fire and drifts, forcing the docks to rearrange.
          A wall section collapses, sealing one escape route and opening another breach. A storm rolls in and makes
          visibility unreliable and magic unstable, the air prickling with that wrong tension that makes spells misbehave.
          A Dominion battlemage places lightning in a way that shatters morale more than flesh, and suddenly men are running
          not because they are cowards but because their bodies decided to live.
        </p>
        <p>
          This is where choices leave bruises. If the party held, reinforcements arrive because time was purchased. If they
          sabotaged, the barricade holds because the siege lost its teeth. If they followed the retrieval thread through the
          smoke, they may gain a crucial clue or prevent a loss, but the city will not forgive deviation easily. Empires love
          results, and they hate surprises.
        </p>

        <h3 className="text-xl font-bold mt-6">Beat 6: Aftermath and Meaning</h3>
        <p>
          End the day without making it neat. The city survives or loses a district, but either outcome feels like a wound.
          The noise fades into a strange quiet where even hardened soldiers speak softer. Medics work like machines. Priests
          stop being comforting and start being efficient. The party stands in the wreckage and understands that war is not a
          single moment. It is a machine that keeps turning long after the first scream ends.
        </p>
        <p>
          In the aftermath, the main plot surfaces again like something heavy in dark water. A captured mercenary admits the
          Dominion paid extra for one warehouse, and the crate inside carried a false manifest name that matches a phrase from
          the Dwemer journal. An officer’s dispatch mentions a “retrieval priority” unrelated to troop movement. A Thalmor
          order sheet includes a phrase the party recognizes, not as myth but as project language: <em>Aethernautic Vessel</em>.
          An allied mage warns them that the Dominion’s war plan includes acquisition teams operating under the chaos, targeting
          scholars and artifacts as eagerly as ports.
        </p>

        <RuleBox title="Read aloud">
          <p>
            “War is loud enough to hide anything. That is why they chose this moment. Not just to take land, but to take
            what land is sitting on.”
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Outcomes">
        <p>
          They walk away with tangible authority and a sharper enemy. A Legion writ that opens gates and closes questions.
          A squad contact who will follow orders because they trust the party now. Access to an armory for modest upgrades.
          A battlemage ally who saw what the party did and wants to know why they cared so much about a warehouse instead
          of a wall. And, if the party pushed the retrieval thread hard enough, a scrap of paper or a seal that ties today’s
          screaming to the quiet rooms of the Imperial City.
        </p>
        <p>
          They also gain a new complication. The Dominion now knows their faces as more than rumors. In war, identities
          spread quickly. A sketch. A description. A name attached to the phrase “interfered with our retrieval.” The party
          is now a moving target inside a moving war.
        </p>
      </BookSection>

      <BookSection title="Ending">
        <p>
          Close on weight, not triumph. A ruined corridor. A harbor where smoke turns sunset into something ugly. A messenger
          arriving before the blood dries with the next order, because war does not wait for grief.{' '}
          <N slug="legate-serena-aquilios">Legate Serena Aquilios</N> finds the party in the wreckage and speaks in a low voice that does not waste emotion on things that cannot be undone.
          The words land like orders and like confession.
        </p>
        <Quote>
          <N slug="legate-serena-aquilios">Legate Serena Aquilios</N> : “You held when others broke. Good. Now listen. This war is not only fought on walls. It’s fought in vaults. In
          archives. In ruins. And the Dominion is stealing while we bleed.”
        </Quote>
        <p>
          Then the next step arrives the way it always arrives now, as paper and rumor and urgency. A report of a Dominion
          acquisition team moving toward a mage library. A survivor’s testimony that a Thalmor unit asked specifically for
          Dwemer tablets in the middle of a siege. A message from the build patron: the site is ready, but supply lines are
          failing, and the missing component named in the journal has been spotted in a port that may fall by dawn.
        </p>
      </BookSection>

      <ScenarioPager currentHref="/campagne/scenarios/act-iii/storm-over-cyrodiil" />
    </BookPage>
  )
}

