import Link from 'next/link'
import { BookHeading } from '@/components/BookHeading'
import { BookPage } from '@/components/BookPage'
import { BookSection } from '@/components/BookSection'
import { Hero } from '@/components/Hero'
import { Pnj } from '@/components/Pnj'
import { RuleBox } from '@/components/RuleBox'
import { ACTS, SCENARIOS, scenarioHref, type ActId } from '@/lib/scenarios'

export const metadata = { title: 'The Campaign' }

/** Lien vers un scénario : son numéro et son titre actuel. */
function Scenario({ num }: { num: number }) {
  const s = SCENARIOS.find((x) => x.num === num)!
  return (
    <Link href={scenarioHref(s.id)}>
      Scenario {s.num}. {s.title}
    </Link>
  )
}

function TitreActe({ id }: { id: ActId }) {
  const act = ACTS.find((a) => a.id === id)!
  return (
    <BookHeading>
      <Link href={scenarioHref(act.id)}>
        Act {act.roman}. {act.title}
      </Link>
    </BookHeading>
  )
}

const FIL: readonly { num: number; gain: string }[] = [
  {
    num: 1,
    gain: 'The party has escaped, and they know that High Elf soldiers attacked an Imperial fort. They may have Ammar’s dossier. If not, S’rifa has a copy of the map.'
  },
  {
    num: 2,
    gain: 'They have crossed the border into Hammerfell and are nearing the village of Leanwell. They know the Thalmor are hunting them because of what they saw.'
  },
  {
    num: 3,
    gain: 'They have a map they can’t read, and the name of a scholar who can, in the city of their choice. They know the High Elves are building something near Alinor.'
  },
  {
    num: 4,
    gain: 'The map has been read. They know that the machine at Alinor is enormous, and that the Thalmor are going to search the Hollow Brass.'
  },
  {
    num: 5,
    gain: 'They have found Milestone Seven, where the trail to the ruin begins, and they know the Hollow Brass hides the plans of a ship that can travel through the Void. The people they helped have given them a little money, an item, or the promise of a hand later on.'
  },
  {
    num: 6,
    gain: 'They have the Dwemer engineers’ journal and, if all went well, the tablet and the small blue crystal. They know the Thalmor want to go to the moon.'
  },
  {
    num: 7,
    gain: 'They have gotten away from Cassian Vel’s mercenaries. They have read or heard Vaelion Sul’s line, “The sky does not wait for empires,” and they are leaving for the capital.'
  },
  {
    num: 8,
    gain: 'They have a fortress, the bastion, where they can build their ship. They know that the stone that will make it fly is in Anvil.'
  },
  {
    num: 9,
    gain: 'They have the big stone, whole or cracked. If they had lost the small crystal, they have it back. They have heard Vaelion’s voice.'
  },
  {
    num: 10,
    gain: 'They have seen the Numidium. They know that the giant stops when Masser is in view, that a machine up there can stop it, and which evening they have to leave.'
  },
  {
    num: 11,
    gain: 'The ship is ready. Either the saboteur has been unmasked, or the ship leaves with the damage he did.'
  },
  {
    num: 12,
    gain: 'They are on Masser. If the ship still has at least 2 points of Hull, it can take them home.'
  },
  {
    num: 13,
    gain: 'The Pylon’s shaft is open. The party knows that someone has to stay in the machine’s seat to keep it running.'
  },
  {
    num: 14,
    gain: 'Vaelion is beaten and the Pylon is running. The Numidium won’t move again before sunrise.'
  },
  {
    num: 15,
    gain: 'The party has decided what to do with the machine, knowing the price. Each player has told what became of their character a year later.'
  }
]

export default function Page() {
  return (
    <BookPage>
      <Hero
        art="act-iii"
        eyebrow="For the game master only"
        title="The Campaign"
        subtitle="How a handful of prisoners ended up walking on the moon."
      />
      <p className="gm-note">
        This page tells the whole story, ending included. If you’re a player, go read the rules and the setting instead.
      </p>

      <BookSection title="In short">
        <p>
          Somewhere in the mountains a prison is burning, and a few strangers are running into the night with a map that doesn’t belong to them. Three months later those same strangers will set foot on the great red moon, where they’ll have to decide the fate of the entire world. They are your players’ characters, and you’re the one who will take them from that prison to the moon.
        </p>
        <p>
          Make yourself comfortable. You’re about to read the whole story, with its secrets and its ending. Nobody expects you to memorize it, because each scenario reminds you of the facts you need for the evening. If you’re playing this week, start with <a href="#premiere-seance">preparing the first session</a>, then come back here.
        </p>
        <p>
          The campaign has fifteen scenarios, grouped into four acts. You play them in order, one per evening, and the whole thing takes 55 to 60 hours of play.
        </p>
      </BookSection>

      <BookSection title="The world before the first night">
        <p>
          The story takes place in the world of The Elder Scrolls video games. If you’ve never played them, you’re in luck: you get to discover that world through its old stories.
        </p>
        <p>
          The world is called Nirn. Two moons circle it: Secunda, small and white, and Masser, huge and red. Many people believe they are the two halves of a dead god. The Khajiit, a race of cat-folk, check where the moons stand in the sky whenever a child is born, because that decides what shape the child will grow into. In this campaign, “the moon” on its own always means Masser.
        </p>
        <p>
          On the continent of Tamriel, the largest country is the Empire, which humans rule from the Imperial City. It was founded more than six centuries ago by a conqueror named Tiber Septim. After his death people began praying to him as a god, under the name of Talos.
        </p>
        <p>
          To the southwest, on their islands, live the High Elves. They call themselves descendants of the gods, and they can’t stand the idea that a man could become one. From their capital, Alinor, they are governed by a faction called the Thalmor, who want to see elves rule everywhere. Some sixty years ago they sent their armies against the Empire. That war is known as the Great War, and the Empire very nearly lost it. The Empire bought peace by giving up land and by forbidding its own people to pray to Talos. Today it is so afraid of seeing the war start again that it would rather hide the Thalmor’s crimes than expose them.
        </p>
        <p>
          Long before any of these kingdoms, there were the Dwemer. They were brilliant engineers, and they trusted the gods so little that they set out to build one of their own. One day, thousands of years ago, they all vanished at the same instant. Their cities are still there under the mountains, and machines still walk their rounds through the empty corridors.
        </p>
      </BookSection>

      <BookSection title="What Vaelion Sul is planning">
        <p>
          By the time your players open their eyes in their cell, everything below is already under way. It will take them weeks to work it out.
        </p>
        <BookHeading>The teacher and his sixty students</BookHeading>
        <p>
          <Pnj slug="archmage-vaelion-sul">Vaelion Sul</Pnj>, the villain of the whole campaign, is a High Elf archmage. Before the Great War he taught magic in Alinor. When the army came to ask for his best students, he picked sixty of them himself. Four came back. They have grown old at his side and are now his guards.
        </p>
        <p>
          For years Vaelion looked for someone to answer for the other fifty-six, and in the end he settled on the Empire. Without the Empire, he tells himself, there would have been no war, and his students would have had a life. To bring them back, he has decided to replace the history of the world with another one, in which the Empire never existed. Millions of people who were born because of the Empire would vanish at a stroke, and he avoids talking about it.
        </p>
        <BookHeading>The moons hold the world’s history in place</BookHeading>
        <p>
          In this setting, there is nothing crazy about his idea. The world could live several histories at once, and it’s the two moons that force it to keep only one, a little like a rope holding a boat to its dock.
        </p>
        <p>
          On Masser there is a machine older than any kingdom, and it controls the moons. It’s called the Aetherius Pylon. Whoever masters it can untie the rope and fasten it somewhere else, which means choosing a different history for everyone. But the knot is too tight for Vaelion, and he needs a monster to loosen it.
        </p>
        <BookHeading>The giant the Dwemer built</BookHeading>
        <p>
          That monster is the Numidium, the metal god the Dwemer had made before they disappeared. By the time Tiber Septim got hold of it, he had already conquered almost the entire continent. He sent it against Alinor, and the city of the High Elves surrendered in under an hour.
        </p>
        <p>
          The giant flattens cities, and it does something worse. Wherever it walks, the world’s histories get mixed together. A single night happens in two different ways, and in the morning two neighbors argue about it without either of them lying. The last time it woke, more than two hundred years ago, several enemy kingdoms all won the same war. The more it walks, the looser the rope gets. Once the rope is loose enough, Vaelion can tie it wherever he likes.
        </p>
        <p>
          The giant was destroyed that same year, and its pieces were scattered across all those histories. Vaelion has tracked them down one by one. He is putting them together in secret at a construction site near Alinor, and since some are missing, the Thalmor are buying up old Dwemer parts everywhere to fill the gaps.
        </p>
        <p>
          The giant still has one flaw. When Masser shines in the sky, it pulls on the rope, and the giant can’t take another step. It has to wait for a cloud to cover the moon, or for the moon to set.
        </p>
        <BookHeading>What he needs to reach the moon</BookHeading>
        <p>
          Vaelion owns a flying ship, a Sunbird, like those the elves used to build. What he doesn’t have is the route to Masser, or the key to the Pylon, a small blue crystal cut from a very rare material called aetherium. The Dwemer were preparing that very voyage when they disappeared. So the route and the key are both waiting at the bottom of one of their ruins, the Hollow Brass.
        </p>
        <p>
          He is also looking for a much bigger aetherium stone, one that can carry a ship all by itself. Without it, he’ll have to lift the Sunbird with his own magic, and he’ll arrive up there exhausted.
        </p>
        <p>
          The characters are going to take the key from him, and then the stone. He will then choose to let them leave for the moon, and to follow their ship so he can get the key back.
        </p>
      </BookSection>

      <BookSection title="The story from start to finish">
        <p>
          The campaign begins in the first days of autumn, and the ship takes off about three months later, in early winter. Here is what happens if your players follow the most likely path. Sometimes they’ll take another one, and each scenario allows for those detours.
        </p>

        <TitreActe id="act-i" />
        <p>
          <Pnj slug="ammar-al-rihad">Ammar al-Rihad</Pnj>, a merchant’s bookkeeper, discovers that the High Elves are secretly buying old machines by the wagonload and paying a fortune for them. He steals three sheets of paper that prove it and takes them to the Empire, sure that he’ll be thanked. The Empire locks him up, along with his three sheets, in Fort Breakstone, a prison lost in the mountains. That’s where your characters are serving their time, each for reasons of their own.
        </p>
        <p>
          <strong><Scenario num={1} />.</strong> The Thalmor have found Ammar. One night, <Pnj slug="justiciar-larethil">Justiciar Larethil</Pnj> attacks the fort with a dozen soldiers to take back the man and the papers, under orders to leave no witnesses. The walls crack, and the barred door of the cell across the way tears out of the stone. The prisoner who steps out, a Khajiit smuggler named <Pnj slug="srifa">S’rifa</Pnj>, will let the characters out if they take her along. They could run straight for the exit, but their belongings are upstairs, a young soldier is pinned under a beam, and Ammar is being taken away. The fort will collapse before they have time to do it all.
        </p>
        <p>
          <strong><Scenario num={2} />.</strong> Larethil sends her soldiers after them, and a line of torches comes down the mountain. At the bottom runs the border of Hammerfell, the land of the Redguards. The Redguards carried on alone with the war the Empire had given up on, and they drove the High Elves out of their country. No Thalmor soldier dares show their face there in daylight. So to stay alive, the characters have to keep running until morning.
        </p>
        <p>
          <strong><Scenario num={3} />.</strong> At dawn they reach Leanwell, a village on the edge of the desert with a blue eye painted above every door. They eat, they tend their wounded, and they finally look at Ammar’s map. It leads to a ruin, the Hollow Brass, but it’s covered in signs that nobody understands. They are told of two people who could read it, in two different big cities. Before Larethil’s men arrive, disguised as merchants, the players choose a city and get back on the road.
        </p>

        <TitreActe id="act-ii" />
        <p>
          <strong><Scenario num={4} />.</strong> Ten days later they enter the city under false names. Their scholar is in hiding, because the Thalmor are watching every expert on the Dwemer. In Wayrest, it’s an archivist, <Pnj slug="archivist-celinne-fairmont">Celinne Fairmont</Pnj>. In Sentinel, it’s a merchant at the port, <Pnj slug="factor-salim-jarin">Salim Jarin</Pnj>. If they win the scholar’s trust, the scholar deciphers the map and tells them about a secret meeting the following evening. By listening through a wall, they learn that the Thalmor are getting ready to search the Hollow Brass. They have to get there first.
        </p>
        <p>
          <strong><Scenario num={5} />.</strong> The trail to the ruin starts from an old stone milestone, Milestone Seven, and nobody in the city knows where it is anymore. The mountain people could take them there, but they have troubles of their own. A hamlet is being raided at night, a thief is getting into the locked rooms of an inn, and shepherds are blocking a road because three of their own have gone missing. Helping any one of them is enough to find the milestone.
        </p>
        <p>
          <strong><Scenario num={6} />.</strong> Under the mountain, the lamps light up as they enter and the walls hum. At the very bottom of the Hollow Brass, past the traps and the metal guardians, they find the unfinished hull of a ship. The Dwemer meant to go to Masser. Their workshop still holds a metal tablet engraved with the plans and the route, the engineers’ journal, and a small blue crystal the size of a thumb. That crystal is the key to the Pylon.
        </p>
        <p>
          <strong><Scenario num={7} />.</strong> When they come back out, mercenaries are blocking the path. The Thalmor have paid their captain, <Pnj slug="mercenary-captain-cassian-vel">Cassian Vel</Pnj>, to bring back the tablet and the crystal and to kill the witnesses. Cassian doesn’t want to kill anyone, and he hasn’t dared tell his companions about that order. The characters can fight him, trick him, or win him over. The following evening, around a campfire, the party realizes that the Thalmor are aiming for the moon, and that they could go there too if they can find mages, workers, and a lot of money. They set out for the Imperial City.
        </p>

        <TitreActe id="act-iii" />
        <p>
          <strong><Scenario num={8} />.</strong> After three weeks on the road, the fugitives are received in a palace where everyone already knows what’s in their bags. Five powerful people offer them a shipyard, each in exchange for a promise, and the promises contradict one another. The players choose their allies, which also means choosing who they’re going to disappoint. They come away with an out-of-the-way fortress sitting on top of an immense cellar. From here on it’s called “the bastion.”
        </p>
        <p>
          <strong><Scenario num={9} />.</strong> There is a big aetherium stone in Anvil, an Imperial port where customs seized it from the Thalmor without knowing what it was. The party spends three days by the sea waiting for it to be handed over. On the fourth morning, the horizon fills with sails. Vaelion has sent the High Elf fleet to take back the stone, and to keep the Empire busy while he finishes his giant. At the height of the battle, thieves carry the stone off toward the sea, just as forty townspeople are trapped in a burning building. The players have to choose which way to run.
        </p>
        <p>
          <strong><Scenario num={10} />.</strong> The Numidium is finished, and it’s marching on the Imperial City. On the way back, the party is playing cards at an inn with Livia, a talkative courier, when the giant comes out of the mist right beside the house. In the morning, half the party has seen Livia die in the river. The other half played cards with her until dawn. The world will keep only one of those two nights, and it’s up to the party to say which. Back at the bastion, a scholar named <Pnj slug="mananaut-savant-irius-quill">Irius Quill</Pnj> helps them understand why the giant stops under the moon, and how the Pylon could stop it for good.
        </p>
        <p>
          Only three weeks are left. After that comes the new moon: for three days Masser won’t be visible at all, and the giant will walk without stopping, until the world has no true history left to go back to. But a ship can only climb to Masser on one evening each month, when Secunda passes in front of it. This time, that evening falls two days before the new moon.
        </p>
        <p>
          <strong><Scenario num={11} />.</strong> At the bastion, some forty workers toil day and night on the ship, which has been named the Hope of Cyrodiil. It still needs three parts, and the party goes looking for them in an old army vault, a haunted library, and the depths of a swamp. While they’re away, a saboteur in the pay of the Thalmor damages the ship, and an enemy army combs the region for the shipyard.
        </p>
        <p>
          <strong><Scenario num={12} />.</strong> When the evening comes, the Hope takes off in the middle of a storm. All night long it crosses the Void, the black, freezing space between Nirn and the moons, which nobody has crossed in centuries. Daedra, the demons of this world, hear the ship’s stone singing and swarm aboard. In the morning, the Hope sets down in the red ash of Masser. If it has taken too much damage, it crashes there.
        </p>

        <TitreActe id="act-iv" />
        <p>
          <strong><Scenario num={13} />.</strong> Under the ash, the characters discover an observatory where families lived centuries ago. One last resident is still waiting for them there. Jazhira is an old Khajiit who mends children’s hammocks, and she isn’t quite aware that she’s dead. Thanks to her, they learn what the machine costs. The small crystal keeps it running for one night. After that, someone has to sit down in the stone seat at its foot and never leave it. Jazhira sat there so that the others would have air. She thought it would be for two months, and she stayed for the rest of her life.
        </p>
        <p>
          <strong><Scenario num={14} />.</strong> At the bottom of the shaft the characters reach the Pylon, and Vaelion arrives behind them with the last of his students. He tells them about the sixty. He asks them for the key, and asks them to let him go ahead. If they refuse, he fights, and they have to wake the machine in the middle of the battle. When it starts to sing in earnest, the Numidium freezes far below, one foot raised above a village.
        </p>
        <p>
          <strong><Scenario num={15} />.</strong> The crystal will be empty at sunrise, and the giant will put its foot down. The party has the night to choose between two solutions.
        </p>
        <p>
          They can destroy the Pylon. The giant breaks apart along with it, on top of the deserted village beneath its foot, and everyone can go home. But the moons are thrown off course, and with them the shapes Khajiit children are born to. The sea drowns entire ports, magic weakens for years, and sick people who were being kept alive by spells will die.
        </p>
        <p>
          Or they can set the machine to take the giant apart, piece by piece. Nobody on Nirn will suffer for it, but a character or an ally will have to take Jazhira’s place and spend their life there, unless someone comes back one day to relieve them. The giant obeys this keeper. If Vaelion is still alive, he’ll volunteer, and he would finish what he started.
        </p>
        <p>
          Tell the players both prices before they choose, then let them talk for as long as they like. When they’re done, skip ahead a year. Each player tells what became of their character, and the people the party helped or betrayed along the way come knocking at their door.
        </p>
        <RuleBox title="If fifteen scenarios are too many for you" label="Advice">
          <p>
            You can stop at the end of scenario 7. The party has found the plans for the ship before the Thalmor, and they hand them over to their contact in the city, who hides them. Without the route or the key, Vaelion is stuck on the ground, and the characters have beaten him to it. In that case, forget about the giant, unless you pick the campaign up again later.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Easy things to mix up">
        <BookHeading>The two blue stones</BookHeading>
        <p>
          Both are aetherium. The small one fits in your hand, turns up in scenario 6, and is the key to the Pylon. The scenarios call it “the shard.” The big one is the size of a head, comes from Anvil in scenario 9, and makes the characters’ ship fly. It’s called “the heart.”
        </p>
        <BookHeading>The two ships</BookHeading>
        <p>
          The Hope of Cyrodiil belongs to the characters. Cyrodiil is the province where the Imperial City stands. The ship is built from a Dwemer hull that the Empire had been keeping in a hangar for two centuries without knowing what it was. The Sunbird is Vaelion’s ship, and the players don’t see it until Act IV.
        </p>
        <BookHeading>Vaelion and Vaelor</BookHeading>
        <p>
          Vaelion is the old archmage behind everything. Vaelor is the young spy who follows the party for him. At the table, always say “the archmage” or “the spy” along with the name, and nobody will get lost.
        </p>
      </BookSection>

      <BookSection title="Where the party stands after each scenario">
        <p>
          Let your players wander off the expected path. That’s often where the best memories come from. At the end of the session, compare their situation with this table. The box after it explains how to get a lost item back to them.
        </p>
        <div className="table-wrap">
          <table className="stat-table">
            <thead>
              <tr>
                <th>Scenario</th>
                <th>Length</th>
                <th>Where the party stands at the end</th>
              </tr>
            </thead>
            <tbody>
              {FIL.map((f) => {
                const s = SCENARIOS.find((x) => x.num === f.num)!
                return (
                  <tr key={f.num}>
                    <td>
                      <Link href={scenarioHref(s.id)}>
                        {s.num}. {s.title}
                      </Link>
                    </td>
                    <td>{s.duree}</td>
                    <td>{f.gain}</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
        <RuleBox label="Advice" title="If the party loses something important">
          <p>
            <strong>Ammar’s dossier.</strong> This is the leather case that holds his three sheets, including the map of the ruin. <Pnj slug="srifa">S’rifa</Pnj>, the smuggler, copied that map before she was arrested, one night when she was moving her goods through the fort. She shows it to the characters in scenario 2 or 3. If they left without her, or made her angry, she has sold her copy to <Pnj slug="riven-sloane">Riven Sloane</Pnj>, a forger in Leanwell, and they get it back from him. A copy is enough to find the ruin, but it won’t prove anything to the powerful people in the capital.
          </p>
          <p>
            <strong>Ammar.</strong> If the soldiers took him away, S’rifa or Riven tells his story in his place and gives the names of Celinne and Salim.
          </p>
          <p>
            <strong>The tablet from the Hollow Brass.</strong> Cassian can take it in scenario 7, and the party has one night to take it back from him. If they don’t manage it, the engineers’ journal is enough to build the ship, and working out the route will be harder in scenario 10.
          </p>
          <p>
            <strong>The shard.</strong> Without it, the Pylon won’t wake. If Cassian got away with it for good in scenario 7, the Thalmor send it to Anvil, and the party finds it there in scenario 9.
          </p>
          <p>
            <strong>One of your own characters.</strong> If someone important dies, a colleague or a rival knows the same things, and charges more for them.
          </p>
          <p>
            <strong>A player character.</strong> The player creates a new one, or takes over someone the party already knows. Give the new character as many skill points as the others have.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="People who come back often">
        <p>
          The characters you play are called NPCs, for “non-player characters.” These are the ones your players will run into more than once. You’ll be introduced to the others when they show up.
        </p>
        <BookHeading>The pursuers</BookHeading>
        <p>
          <strong>Larethil</strong> leads the hunt in scenarios 1 and 2. She lets witnesses escape, and her superiors punish her by sending her to look for enchanted glass in a swamp, where the party runs into her in scenario 11. If she walks away from there free, she’ll follow Vaelion all the way to the moon.
        </p>
        <p>
          <strong><Pnj slug="agent-vaelor">Vaelor</Pnj></strong> takes over from her in Act II. He is very polite, he pays informants, and he watches for the party’s first mistake. If the players kill him, another spy takes over his name and his work.
        </p>
        <p>
          <strong><Pnj slug="inquisitor-syllandil">Syllandil</Pnj></strong>, a soft-spoken inquisitor, supplies Vaelion with parts and scholars. He runs the secret meeting in scenario 4 and, most of the time, he’s the one who comes to Anvil for the big stone in scenario 9.
        </p>
        <p>
          <strong>Vaelion</strong> comes closer slowly. The players read his name at the bottom of one of Ammar’s sheets, then his favorite line in scenario 7, “The sky does not wait for empires.” In scenario 9, a voice says it in the middle of a battle. They don’t meet him until scenario 14.
        </p>

        <BookHeading>The five powers of the capital</BookHeading>
        <p>
          They offer their help in scenario 8. Write down what the party promises each of them, because they’ll keep bringing it up until the very last session.
        </p>
        <ul className="mb-4 list-disc space-y-2 pl-6">
          <li><Pnj slug="legate-serena-aquilios">Legate Serena Aquilios</Pnj> commands part of the Legion, the Empire’s army. She is certain that the war is coming back, and she doesn’t want to lose it a second time.</li>
          <li><Pnj slug="councilor-vicentius-daro">Councilor Vicentius Daro</Pnj> sits on the Elder Council, which governs alongside the emperor. He had Ammar locked up to save the peace, and he is anxious to keep that secret.</li>
          <li><Pnj slug="magister-calara-vorian">Magister Calara Vorian</Pnj>, of the Synod, a great school of mages, has been studying aetherium for forty years. She goes to the moon with the party.</li>
          <li><Pnj slug="whisper-agent-silene-noct">Silene Noct</Pnj> spies for the rival school, the College of Whispers. She comes aboard too, and she can’t stand Calara, who feels exactly the same way about her.</li>
          <li><Pnj slug="redoran-envoy-vedran-relas">Vedran Relas</Pnj> is a Dark Elf, the envoy of a great family from Morrowind, the land where the Dwemer lived. He comes aboard if he is still the party’s ally.</li>
        </ul>

        <BookHeading>Old acquaintances</BookHeading>
        <p>
          Sooner or later, a favor has to be repaid. If the party owes them something, Riven comes to collect at the end of scenario 5, and S’rifa in scenario 8. Cassian turns up in scenario 9, if he and the party parted on good terms, to ask for shelter for his companions.
        </p>
        <p>
          <Pnj slug="sergeant-dalia-cassia">Sergeant Dalia Cassia</Pnj> asks for nothing. The players meet her in scenario 1, alone in front of a door, protecting her wounded in the burning fort. She’ll fight again at Anvil, and she’ll guard the entrance to the bastion while the party is on the moon.
        </p>
        <p>
          You’ll find everyone in the <Link href="/campagne/personnages">NPC</Link> gallery. The important items have <Link href="/campagne/objets">their own page</Link> too.
        </p>
      </BookSection>

      <BookSection title="Preparing the first session">
        <span id="premiere-seance" />
        <p>
          Read all of the first scenario, <Link href={scenarioHref('act-i/prison-escape')}>The Night Breakstone Burned</Link>, and skim the second, since a fast group can get there on the very first evening. Reread <Link href="/regles">the rules</Link>, and look at the sample fight on the <Link href="/regles/combat">Combat and Wounds</Link> page.
        </p>
        <p>
          Create the characters all together. It takes half an hour. Ask each player why their character was arrested and who else was mixed up in it, then reuse two of those people in the first three scenarios. The judge who sentenced a character could easily be eating breakfast at the inn in Leanwell.
        </p>
        <p>
          If you like making props, start with Ammar’s dossier, which will be passed from hand to hand for several sessions. You need three sheets of paper, an envelope, and a bit of wax on which you’ll draw three feathers around an eye.
        </p>
        <p>
          That is the mark of Vaelion’s accomplices in the Thalmor. The players will see it again on crates, on letters, and on a wanted poster. Don’t explain it. Wait until one of them recognizes it.
        </p>
        <BookHeading>What you can tell the players</BookHeading>
        <p>
          Tell them that the story begins with a prison break and that they’ll travel very far from home. The home page already mentions the moon, so they’re allowed to know they’ll see it up close. Keep the giant’s name to yourself, along with what Vaelion means to do with the Pylon.
        </p>
        <BookHeading>Talking about difficult subjects</BookHeading>
        <p>
          Before you play, ask everyone whether there are things they don’t want to see in the game. They can tell you privately, without explaining why. For each subject you have two options. A “line” means the subject doesn’t exist at your table. A “veil” means it exists, but you move on to the next scene without describing it.
        </p>
        <p>
          So that they can answer, tell them what the campaign contains. It deals with prison, interrogation, and torture. People are persecuted for praying to Talos, the forbidden god. Some peoples look down on others, and there used to be slavery in Morrowind.
        </p>
        <p>
          In scenario 9, townspeople can die in a fire, and children are in danger. From scenario 10 on, the characters’ memories contradict each other, and they may be afraid they’re going mad. In the last scenario, one of them can sacrifice themselves.
        </p>
        <p>
          For torture, use a veil without even asking. Also agree together on a word or gesture that stops a scene immediately. Everyone can use it, including you.
        </p>
      </BookSection>

      <BookSection title="Advice for the whole campaign">
        <BookHeading>State the price before the choice</BookHeading>
        <p>
          From one end of the campaign to the other, the players will face the same dilemma. If they hurry, they keep their lead over the enemy. If they stop to help someone, they lose time, and that person will help them later. Tell them what it’s going to cost, then let them make up their minds.
        </p>
        <BookHeading>Keep going after a failed roll</BookHeading>
        <p>
          When a player fails a roll, their character pays for it and the story moves forward anyway. The character gets hurt, makes noise, or arrives too late. Each scenario gives you the consequence.
        </p>
        <BookHeading>Remind them where things stand</BookHeading>
        <p>
          Two weeks between sessions is enough to forget everything. At the start of the evening, ask a player to recap where the party is going and why. When someone comes back into the story, remind the players where their characters met that person.
        </p>
        <p>
          At the end, go through the list of choices that closes each scenario with your players. Check off what happened and keep the sheet, because people remember what the party did to them, and you’ll need to remember it too.
        </p>
        <BookHeading>Show the clocks</BookHeading>
        <p>
          Several scenarios ask you to draw a clock. It’s a circle cut into slices, like a cake. When the party loses time, you color one in. When they’re all colored in, the army arrives, the fort collapses, or the sun comes up, depending on the scenario. Put it in the middle of the table so everyone can watch it fill.
        </p>
        <RuleBox title="Legends, and things that are off" label="Advice">
          <p>
            In several scenarios you’ll find two kinds of small boxes. The legends are stories that a character tells by the fire, about where the stars came from or about the two moons. Tell them in your own words, and take your time.
          </p>
          <p>
            The others are called “Something is off.” As Vaelion puts his giant together, another history of the world sometimes crosses ours for a moment. Slip these details into your descriptions without commenting on them. In scenario 10, the players will understand what they’ve been seeing since the beginning.
          </p>
        </RuleBox>
        <RuleBox label="Campaign invention" title="What comes from the games and what we made up">
          <p>
            If your players know The Elder Scrolls, they’ll ask. The Numidium, its destruction more than two hundred years ago, the elves’ flying ships, and the Mananauts, the explorers the Empire sent into the sky, all come from the games. The event in which several kingdoms won the same war is known there as the Warp in the West.
          </p>
          <p>
            Vaelion, the return of the giant, the construction site at Alinor, the Pylon, and the Hope of Cyrodiil were invented for this campaign. The idea of living on the moons comes from texts written on the fringes of the games.
          </p>
        </RuleBox>
      </BookSection>
    </BookPage>
  )
}
