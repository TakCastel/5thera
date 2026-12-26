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
    gain: 'The party has escaped and knows that High Elf soldiers attacked an Imperial fort. The characters have Ammar’s dossier or, failing that, can obtain the copy of the map that S’rifa carries.'
  },
  {
    num: 2,
    gain: 'The party has crossed the border into Hammerfell and is approaching Leanwell. The characters know that the Thalmor are hunting them because of what they saw.'
  },
  {
    num: 3,
    gain: 'The party has a map it cannot read and knows of a scholar who can decipher it, in the city of its choice. The characters know that the High Elves are building something near Alinor.'
  },
  {
    num: 4,
    gain: 'The map has been deciphered. The party knows that the machine at Alinor is enormous and that the Thalmor are about to search the Hollow Brass.'
  },
  {
    num: 5,
    gain: 'The party has found Milestone Seven, where the path to the ruin begins, and knows that the Hollow Brass holds the plans for a ship that can travel through the Void. The locals it helped have given it a little money, an item, or the promise of a favor.'
  },
  {
    num: 6,
    gain: 'The party has the Dwemer engineers’ journal and, at best, the tablet and the shard as well. It knows that the Thalmor intend to reach the moon.'
  },
  {
    num: 7,
    gain: 'The party has escaped Cassian Vel’s mercenaries. It knows Vaelion Sul’s motto, “The sky does not wait for empires,” and sets out for the capital.'
  },
  {
    num: 8,
    gain: 'The party has the use of the bastion to build its ship. It knows that the stone needed to make the ship fly is in Anvil.'
  },
  {
    num: 9,
    gain: 'The party has the heart, intact or cracked. If it had lost the shard, it has recovered it. The characters have heard Vaelion’s voice.'
  },
  {
    num: 10,
    gain: 'The party has seen the Numidium. It knows that the giant stops when Masser is visible, that a machine on the moon can stop it, and on which evening the ship must leave.'
  },
  {
    num: 11,
    gain: 'The ship is ready. Either the saboteur has been exposed, or the ship leaves with the damage he caused.'
  },
  {
    num: 12,
    gain: 'The party is on Masser. If the ship still has at least 2 points of Hull, it can make the return trip.'
  },
  {
    num: 13,
    gain: 'The shaft to the Pylon is open. The party knows that the machine requires someone to remain in its seat.'
  },
  {
    num: 14,
    gain: 'Vaelion has been defeated and the Pylon is working. The Numidium is held in place until sunrise.'
  },
  {
    num: 15,
    gain: 'The party has decided the fate of the machine, knowing what each option costs. Each player has described what became of their character a year later.'
  }
]

export default function Page() {
  return (
    <BookPage>
      <Hero
        art="act-iii"
        eyebrow="For the game master only"
        title="The Campaign"
        subtitle="A group of escaped prisoners discovers the plans for a flying ship and sets out for the moon to stop a metal giant."
      />
      <p className="gm-note">
        This chapter reveals the entire plot, including the ending. It is intended for the game master only.
      </p>

      <BookSection title="Overview">
        <p>
          At the start of the campaign, the characters are serving their sentences in an Imperial fort lost in the mountains. On the night High Elf soldiers attack their prison, they escape and get their hands on the map to an ancient ruin. The map leads them to the plans for a flying ship, then to Masser, the larger of the two moons, where they will decide the fate of the world.
        </p>
        <p>
          The campaign consists of fifteen scenarios divided into four acts. They are played in order, at a rate of about one per session, for a total of 55 to 60 hours. The story begins in the first days of autumn, and the ship takes off about three months later, at the start of winter.
        </p>
        <p>
          This chapter presents the background, the main villain, the course of the campaign, and the characters who play a lasting role in it. There is no need to memorize everything, because each scenario repeats what it requires. If you are playing soon, start with <a href="#premiere-seance">Preparing the First Session</a>.
        </p>
      </BookSection>

      <BookSection title="Background">
        <p>
          You do not need to know the Elder Scrolls video games to run this campaign. This section gathers everything you need to know about the world.
        </p>
        <BookHeading>Nirn and Its Moons</BookHeading>
        <p>
          The world is called Nirn. It has two moons: Secunda, which is small and white, and Masser, which is huge and red. According to a widespread belief, they are the two halves of a dead god. The Khajiit, a catlike people, hold them sacred, because the position of the moons at a child’s birth determines the form that child will grow into. In this campaign, “the moon” always means Masser unless otherwise stated.
        </p>
        <BookHeading>The Empire</BookHeading>
        <p>
          The Empire is the largest country on the continent of Tamriel. It is ruled by humans from its capital, the Imperial City, in the province of Cyrodiil. It was founded more than six centuries ago by the conqueror Tiber Septim, who has been worshiped since his death as a god under the name Talos.
        </p>
        <BookHeading>The High Elves and the Thalmor</BookHeading>
        <p>
          The High Elves live on islands to the southwest of the continent. They claim descent from the gods and cannot bear the idea that a man could have become one. The Thalmor, the faction that rules them from their capital, Alinor, want to place all of Tamriel under elven domination.
        </p>
        <p>
          About sixty years ago, the Thalmor launched the Great War against the Empire, which came close to losing it. To obtain peace, the Empire gave up territory and forbade its own people to worship Talos. It is so afraid of another war that it now conceals the crimes of the Thalmor rather than denounce them.
        </p>
        <BookHeading>The Dwemer</BookHeading>
        <p>
          The Dwemer were a people of engineers who distrusted the gods so deeply that they set out to build one. They all vanished in the same instant, thousands of years ago. Their cities still lie beneath the mountains, and their machines continue to stand guard there.
        </p>
      </BookSection>

      <BookSection title="The Main Villain">
        <p>
          The High Elf archmage <Pnj slug="archmage-vaelion-sul">Vaelion Sul</Pnj> is behind everything that happens in the campaign. When the story begins, his preparations are already well under way. The characters will come to understand his goal only little by little.
        </p>
        <BookHeading>His Motives</BookHeading>
        <p>
          Before the Great War, Vaelion taught magic in Alinor. The army asked him for his best students, and he chose sixty of them himself. Only four came back. They have grown old at his side and are now his guards.
        </p>
        <p>
          Vaelion holds the Empire responsible for the deaths of the other fifty-six: without the Empire, there would have been no war. To bring his students back, he intends to replace the history of the world with another, one in which the Empire never existed. Millions of people who owe their birth to the Empire would vanish at once. Vaelion knows this and avoids speaking of it.
        </p>
        <BookHeading>The Moons and the Aetherius Pylon</BookHeading>
        <p>
          The world could follow several histories at once. The two moons force it to keep only one, the way a rope holds a boat to its dock. On Masser stands a machine older than any kingdom, the Aetherius Pylon, which controls the moons. Whoever controls the Pylon can choose a different history for the entire world, but the hold of the moons must first be weakened.
        </p>
        <BookHeading>The Numidium</BookHeading>
        <p>
          That is the purpose of the Numidium, the metal god the Dwemer built before they disappeared. Tiber Septim obtained it at the end of his conquests and sent it against Alinor, which surrendered in less than an hour. The giant can level a city, but its most dangerous effect is another: wherever it passes, the histories of the world become tangled together. A single night unfolds in two different ways, and in the morning the witnesses do not share the same memories. The world then keeps only one of the two versions. The last time the giant awoke, more than two hundred years ago, several rival kingdoms all won the same war.
        </p>
        <p>
          The longer the Numidium walks, the weaker the hold of the moons becomes. It was destroyed during that last awakening, and its pieces were scattered among all those histories. Vaelion has recovered them one by one and is assembling them in secret at a construction site near Alinor. The Thalmor are buying Dwemer parts everywhere to replace the ones that are missing.
        </p>
        <p>
          The giant has one weakness. It stops as soon as Masser is visible in the sky, and moves again when the moon sets or a cloud hides it.
        </p>
        <BookHeading>What He Still Needs</BookHeading>
        <p>
          Vaelion owns a Sunbird, a flying ship of the kind the elves once built. He lacks two things: the route to Masser and the key to the Pylon, a small blue crystal of aetherium, a very rare magical material. The Dwemer were preparing the same voyage when they disappeared, and both the route and the key lie in one of their ruins, the Hollow Brass.
        </p>
        <p>
          He is also looking for a much larger aetherium stone, one capable of carrying a ship on its own. Without it, he must lift the Sunbird with his own magic, and he will reach the moon exhausted. The characters take possession of the key, and later of the stone. Vaelion then changes his plan. He lets them leave for Masser and follows their ship, so that he can take the key from them there.
        </p>
      </BookSection>

      <BookSection title="Synopsis">
        <p>
          This summary describes the most likely course of events. Each scenario accounts for the main ways the story can diverge from it.
        </p>

        <TitreActe id="act-i" />
        <p>
          <Pnj slug="ammar-al-rihad">Ammar al-Rihad</Pnj>, a merchant’s bookkeeper, discovered that the High Elves were secretly buying large quantities of ancient machinery. He stole three documents that proved it and took them to the Empire. The Empire buried the matter and locked him up, along with his evidence, in Fort Breakstone, the mountain prison where the characters are serving their sentences.
        </p>
        <p>
          <strong><Scenario num={1} />.</strong> <Pnj slug="justiciar-larethil">Justiciar Larethil</Pnj> attacks the fort with a dozen Thalmor soldiers. She is to recover Ammar and his documents, then eliminate the witnesses. <Pnj slug="srifa">S’rifa</Pnj>, a Khajiit smuggler, offers to open the characters’ cell if they take her with them. The fort is burning and about to collapse. The characters’ belongings are locked up on the floor above, a young soldier is pinned under a beam, Larethil is holding Ammar in the courtyard, and the party will not have time to save everything.
        </p>
        <p>
          <strong><Scenario num={2} />.</strong> Larethil’s soldiers pursue the escapees into Hammerfell, the land of the Redguards. The Redguards carried on alone the war that the Empire had abandoned and drove the High Elves from their territory. The Thalmor do not dare show themselves there in daylight, so the characters must hold out until morning.
        </p>
        <p>
          <strong><Scenario num={3} />.</strong> In the morning, the party reaches Leanwell, a village on the edge of the desert, where the characters can tend their wounds and examine Ammar’s map. It leads to the Hollow Brass, but its annotations are unreadable without the help of a scholar. Two people can decipher them, in two different cities. The characters choose their destination and set out again, with three of Larethil’s men, disguised as merchants, close behind.
        </p>

        <TitreActe id="act-ii" />
        <p>
          <strong><Scenario num={4} />.</strong> Ten days later, the party enters the city under false names. The Thalmor are watching every expert on the Dwemer, and the characters’ contact is in hiding. This contact is the archivist <Pnj slug="archivist-celinne-fairmont">Celinne Fairmont</Pnj> in Wayrest, or the merchant <Pnj slug="factor-salim-jarin">Salim Jarin</Pnj> in Sentinel. Once reassured, the contact deciphers the map and tells the characters about a secret meeting planned for the following evening. By spying on it, they learn that the Thalmor are about to search the Hollow Brass.
        </p>
        <p>
          <strong><Scenario num={5} />.</strong> The path to the ruin starts at Milestone Seven, but no one in the city remembers where the stone stands. The people of the mountains could lead the party there if they did not have troubles of their own. Raiders are attacking a hamlet at night, a thief is getting into the locked rooms of an inn, and shepherds are blocking a road because three of their own have disappeared. Resolving just one of these problems is enough to find the milestone.
        </p>
        <p>
          <strong><Scenario num={6} />.</strong> The party explores the Hollow Brass, where the traps and metal guardians still function. At the far end of the ruin lies the unfinished hull of a ship the Dwemer meant to sail to Masser. In their workshop, the characters find a metal tablet engraved with the plans and the route, the engineers’ journal, and the small blue crystal that serves as the key to the Pylon.
        </p>
        <p>
          <strong><Scenario num={7} />.</strong> <Pnj slug="mercenary-captain-cassian-vel">Captain Cassian Vel</Pnj> and his mercenaries are waiting for the party outside. The Thalmor have hired them to bring back the tablet and the crystal and to kill the witnesses. Cassian refuses to carry out this last order but has not dared tell his companions about it. The characters can fight him, trick him, or win him over.
        </p>
        <p>
          The following evening, they realize that the Thalmor are trying to reach the moon, and that they could go there themselves. They will need mages, workers, and a great deal of money. They set out for the Imperial City.
        </p>

        <TitreActe id="act-iii" />
        <p>
          <strong><Scenario num={8} />.</strong> After three weeks on the road, the party discovers that the entire palace already knows about the plans. Five influential figures offer the characters a shipyard, each in exchange for a promise, and it is impossible to keep them all. The alliances they make provide them with a secluded fortress built over an immense cellar. Later scenarios call it <strong>the bastion</strong>.
        </p>
        <p>
          <strong><Scenario num={9} />.</strong> In Anvil, an Imperial port, customs officers have confiscated a large aetherium stone from the Thalmor without knowing what it is. The party waits three days for it to be handed over. On the fourth morning, Vaelion sends the High Elf fleet. He wants to retake the stone and divert the Empire’s attention while he completes the Numidium.
        </p>
        <p>
          During the battle, thieves carry the stone toward the sea at the very moment when forty townspeople become trapped in a burning building. The characters must choose where to intervene.
        </p>
        <p>
          <strong><Scenario num={10} />.</strong> The completed Numidium marches on the Imperial City. It passes close to an inn where the party is playing cards with Livia, a courier. In the morning, half of the characters have seen her die in the river, and the other half have played cards with her until dawn. The world will keep only one of these two nights, and it is up to the party to decide which.
        </p>
        <p>
          At the bastion, the scholar <Pnj slug="mananaut-savant-irius-quill">Irius Quill</Pnj> helps the characters understand why the moon holds the giant still and how the Pylon could stop it forever.
        </p>
        <p>
          The party has three weeks left to act. At the new moon, Masser will be invisible for three days. The giant will walk without stopping, and by the end of those three days, the world the characters know will be gone. A ship, however, can climb to Masser on only one evening each month, when Secunda passes in front of it. That evening falls two days before the new moon.
        </p>
        <p>
          <strong><Scenario num={11} />.</strong> About forty workers are busy at the bastion on the ship, which has been named the Hope of Cyrodiil. It lacks three parts, and the party goes to find them in an old army depot, a haunted library, and a swamp. While the characters are away, a saboteur damages the ship on the orders of Vaelion, who wants the party to reach the moon but not to return. A Thalmor army, which knows nothing of the archmage’s plan, is also searching the region to destroy the shipyard.
        </p>
        <p>
          <strong><Scenario num={12} />.</strong> The Hope takes off in the middle of a storm and spends a night crossing the Void, the dark and freezing expanse between Nirn and its moons. No one has crossed it for centuries. Daedra, the demons of this world, hear the song of the stone and board the ship. In the morning, the Hope lands on Masser, or crashes there if it has taken too much damage.
        </p>

        <TitreActe id="act-iv" />
        <p>
          <strong><Scenario num={13} />.</strong> Beneath the ash of the moon, the party discovers an observatory where families lived centuries ago. All that remains there is the ghost of Jazhira, an old Khajiit woman who is only dimly aware that she is dead. From her, the characters learn what the Pylon costs. The small crystal powers it for one night. After that, someone must remain in the stone seat at its base. Jazhira had taken that seat for two months, so that the others would have air. She spent her whole life in it.
        </p>
        <p>
          <strong><Scenario num={14} />.</strong> The characters reach the Pylon, and Vaelion arrives behind them with the last of his students. He tells them the story of the sixty, asks for the key, and begs them to let him proceed. If they refuse, he attacks, and they must wake the machine in the middle of the battle. The Numidium then freezes with one foot raised above a village.
        </p>
        <p>
          <strong><Scenario num={15} />.</strong> At sunrise, the crystal will be drained and the giant will start walking again. The party has the night to choose between two solutions and must know the price of each before deciding.
        </p>
        <p>
          The first is to destroy the Pylon. The giant breaks apart along with it, falling on the evacuated village beneath its foot, and all the characters can go home. In return, the moons are thrown out of balance, and with them the forms that Khajiit children take. The sea swallows entire ports, magic weakens for years, and sick people who were being kept alive by spells die.
        </p>
        <p>
          The second is to set the machine to take the giant apart piece by piece. Nirn is spared, but a character or an ally must take Jazhira’s place and spend their life there, unless someone comes one day to relieve them. The giant obeys whoever keeps this post. If Vaelion has survived, he volunteers for the role and would use it to complete his work.
        </p>
        <p>
          An epilogue concludes the campaign, one year later. Each player describes what has become of their character, and the people the party helped or betrayed cross its path once more.
        </p>
        <RuleBox title="Running a Shorter Campaign" label="Advice">
          <p>
            The campaign can end after scenario 7. The party has found the plans for the ship before the Thalmor and entrusts them to its contact, who hides them. Without the route and the key, Vaelion cannot leave Nirn. In this case, do not mention the giant unless you intend to resume the campaign later.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Factions and Characters">
        <p>
          The following non-player characters (NPCs) appear in several scenarios. The others are introduced when they enter the story. All of them are listed in the <Link href="/campagne/personnages">NPC gallery</Link>, and important items are described on <Link href="/campagne/objets">their own page</Link>.
        </p>

        <BookHeading>The Thalmor</BookHeading>
        <p>
          <strong>Larethil</strong> leads the pursuit in scenarios 1 and 2. Because she let witnesses escape, her superiors send her to recover enchanted glass from the depths of a swamp, where the party meets her again in scenario 11. If she leaves the swamp a free woman, she accompanies Vaelion to the moon.
        </p>
        <p>
          <strong><Pnj slug="agent-vaelor">Vaelor</Pnj></strong>, a young spy with impeccable manners, takes over from her in Act II. He pays informants and waits for the party to make a mistake. If he is killed, another spy assumes his name and his duties.
        </p>
        <p>
          <strong><Pnj slug="inquisitor-syllandil">Syllandil</Pnj></strong>, a soft-spoken inquisitor, supplies Vaelion with parts and scholars. He presides over the secret meeting in scenario 4. In most cases, he is also the one who comes to Anvil for the large stone in scenario 9.
        </p>
        <p>
          <strong>Vaelion</strong> does not appear in person until scenario 14, but his presence is felt more and more clearly before then. His name is at the bottom of one of Ammar’s documents. His motto, “The sky does not wait for empires,” is quoted in scenario 7 and then spoken by a voice in the middle of the battle in scenario 9.
        </p>

        <BookHeading>The Five Powers of the Imperial City</BookHeading>
        <p>
          These five characters offer their help in scenario 8. Write down what the party promises to each of them, because they will bring it up until the end of the campaign.
        </p>
        <ul className="mb-4 list-disc space-y-2 pl-6">
          <li><Pnj slug="legate-serena-aquilios">Legate Serena Aquilios</Pnj> commands part of the Legion, the Empire’s army. She is convinced that war will break out again and refuses to lose it a second time.</li>
          <li><Pnj slug="councilor-vicentius-daro">Councilor Vicentius Daro</Pnj> sits on the Elder Council, which governs alongside the emperor. He had Ammar locked up to preserve the peace and wants that decision to remain secret.</li>
          <li><Pnj slug="magister-calara-vorian">Magister Calara Vorian</Pnj> belongs to the Synod, a major school of mages, and has studied aetherium for forty years. She travels to the moon with the party.</li>
          <li><Pnj slug="whisper-agent-silene-noct">Silene Noct</Pnj> is a spy for the College of Whispers, the Synod’s rival. She also joins the voyage. She and Calara hate each other.</li>
          <li><Pnj slug="redoran-envoy-vedran-relas">Vedran Relas</Pnj>, a Dark Elf, is the envoy of one of the Great Houses of Morrowind, the land where the Dwemer once lived. He joins the voyage if he is still the party’s ally.</li>
        </ul>

        <BookHeading>Allies and Creditors</BookHeading>
        <p>
          If the party owes them a debt, <Pnj slug="riven-sloane">Riven Sloane</Pnj>, a forger from Leanwell, comes to collect at the end of scenario 5, and S’rifa does so in scenario 8. If Cassian Vel parted with the characters on good terms, he comes to them in scenario 9 to ask for shelter for his companions.
        </p>
        <p>
          <Pnj slug="sergeant-dalia-cassia">Sergeant Dalia Cassia</Pnj> enters the story in scenario 1, in the burning fort, where she is defending her wounded soldiers. She later fights at Anvil, then guards the bastion while the party is on the moon.
        </p>
      </BookSection>

      <BookSection title="Names That Are Easy to Confuse">
        <p>
          <strong>The shard and the heart.</strong> Both of these blue stones are aetherium. The shard fits in the hand. It is discovered in scenario 6 and serves as the key to the Pylon. The heart, which is the size of a head, comes from Anvil in scenario 9 and makes the characters’ ship fly.
        </p>
        <p>
          <strong>The Hope of Cyrodiil and the Sunbird.</strong> The first is the characters’ ship, built from a Dwemer hull that the Empire had kept in a shed for two centuries without knowing its purpose. The second belongs to Vaelion, and the characters do not see it until Act IV.
        </p>
        <p>
          <strong>Vaelion and Vaelor.</strong> Vaelion is the old archmage in charge of the entire operation. Vaelor is the young spy who follows the party on his behalf. During play, always use their titles with their names, “the archmage” or “the spy.”
        </p>
      </BookSection>

      <BookSection title="Campaign Progress">
        <p>
          The following table shows where the party should normally stand at the end of each scenario. If the characters stray from the planned path, compare their situation with the table. If they are missing something essential, the sidebar below explains how to replace it.
        </p>
        <div className="table-wrap">
          <table className="stat-table">
            <thead>
              <tr>
                <th>Scenario</th>
                <th>Length</th>
                <th>Party’s situation at the end</th>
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
        <RuleBox label="Advice" title="Replacing Something the Party Has Lost">
          <p>
            <strong>Ammar’s dossier.</strong> This leather case holds the three documents, including the map to the ruin. Before her arrest, on a night when she was moving goods through the fort, S’rifa copied the map. She shows her copy to the party in scenario 2 or 3. If the characters left without her or angered her, she has sold it to Riven Sloane, who gives it to them. This copy is enough to find the ruin, but it proves nothing in the eyes of the capital’s powerful figures.
          </p>
          <p>
            <strong>Ammar.</strong> If the soldiers took him away, S’rifa or Riven tells his story and provides the names of Celinne and Salim.
          </p>
          <p>
            <strong>The tablet from the Hollow Brass.</strong> Cassian may seize it in scenario 7, and the party has one night to take it back. Failing that, the engineers’ journal is enough to build the ship, but calculating the route is harder in scenario 10.
          </p>
          <p>
            <strong>The shard.</strong> The Pylon cannot be awakened without it. If Cassian got away with it for good in scenario 7, the Thalmor send it to Anvil, where the party recovers it in scenario 9.
          </p>
          <p>
            <strong>An important NPC.</strong> If an important NPC dies, a colleague or a rival has the same information and charges more for it.
          </p>
          <p>
            <strong>A player character.</strong> The player creates a new character or takes over an NPC the party already knows. Give this character as many skill points as the others have.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Preparing the First Session">
        <span id="premiere-seance" />
        <p>
          Read the first scenario, <Link href={scenarioHref('act-i/prison-escape')}>The Night Breakstone Burned</Link>, in full, and skim the second, which a fast-moving party can reach in the first session. Also review <Link href="/regles">the rules</Link> and the combat example on the <Link href="/regles/combat">Combat and Wounds</Link> page.
        </p>
        <BookHeading>Creating the Characters</BookHeading>
        <p>
          Set aside half an hour to create the characters together. Ask each player why their character was arrested and who else was involved, then bring two of these people into the first three scenarios. For example, the judge who sentenced one of the characters might be staying at the inn in Leanwell.
        </p>
        <BookHeading>Introducing the Campaign to the Players</BookHeading>
        <p>
          Tell the players that the story begins with a prison break and will take their characters all the way to the moon, as the home page indicates. Do not reveal the name of the giant or what Vaelion intends to do with the Pylon.
        </p>
        <BookHeading>Handling Sensitive Subjects</BookHeading>
        <p>
          Before the first session, ask each player whether there are subjects they would prefer to avoid. They can answer in private and do not have to give a reason. A subject can be placed behind a “line,” in which case it is absent from the game, or a “veil,” in which case it exists but is never described, and play moves directly to the next scene.
        </p>
        <p>
          To help the players answer, tell them which themes the campaign includes:
        </p>
        <ul className="mb-4 list-disc space-y-2 pl-6">
          <li>imprisonment, interrogation, and torture;</li>
          <li>the religious persecution of Talos worshipers, contempt between peoples, and slavery, which once existed in Morrowind;</li>
          <li>the possible death of townspeople in a fire and children in danger, in scenario 9;</li>
          <li>contradictory memories and the fear of losing one’s mind, from scenario 10 onward;</li>
          <li>the possible sacrifice of a character, in the final scenario.</li>
        </ul>
        <p>
          Place torture behind a veil by default. Also agree on a word or gesture that stops a scene immediately and that anyone, including you, can use.
        </p>
        <BookHeading>Making the Dossier</BookHeading>
        <p>
          Ammar’s dossier passes from hand to hand for several sessions, and it makes a handsome prop. All it takes is three sheets of paper, an envelope, and a wax seal showing three eagle feathers. This emblem belongs to Vaelion’s accomplices among the Thalmor. It reappears on crates, letters, and a wanted poster. Do not explain its meaning until a player recognizes it.
        </p>
      </BookSection>

      <BookSection title="Running the Campaign">
        <BookHeading>Announcing the Cost of a Choice</BookHeading>
        <p>
          Most of the scenarios are built on the same dilemma. A party that hurries keeps its lead over the enemy. A party that stops to help someone loses time but gains an ally for later. State the cost of each option before the players decide.
        </p>
        <BookHeading>Handling Failure</BookHeading>
        <p>
          A failed roll never brings the story to a halt. The character is hurt, makes noise, or arrives too late, and the action continues. Each scenario specifies the consequences.
        </p>
        <BookHeading>Maintaining Continuity</BookHeading>
        <p>
          At the start of each session, ask a player to recall where the party is going and why. When an NPC returns, remind the players how their characters met that person.
        </p>
        <p>
          At the end of the session, go through the table of consequences at the end of the scenario with the players, check off the events that took place, and keep the list. Later scenarios refer to it.
        </p>
        <BookHeading>Using Clocks</BookHeading>
        <p>
          Several scenarios measure time with a clock, a circle divided into parts called segments. Each time the party loses time, mark a segment. When all of them are marked, the announced event occurs. Depending on the scenario, the army arrives, the fort collapses, or the sun rises. Keep the clock where the players can see it.
        </p>
        <RuleBox title="Legends and Strange Events" label="Advice">
          <p>
            Some scenarios contain legends told by NPCs, about the origin of the stars or of the two moons, for example. Retell them in your own words.
          </p>
          <p>
            Other sidebars describe strange events. As Vaelion assembles the Numidium, another history of the world becomes visible for an instant. Work these visions into your descriptions without commenting on them. Their origin is explained in scenario 10.
          </p>
        </RuleBox>
        <RuleBox label="Campaign invention" title="What Comes from the Games and What Is Invented">
          <p>
            The Numidium, its destruction more than two hundred years ago, the elves’ flying ships, and the Mananauts, the explorers the Empire once sent into the sky, all come from the Elder Scrolls games. There, the event in which several kingdoms won the same war is known as the Warp in the West.
          </p>
          <p>
            Vaelion, the return of the giant, the construction site at Alinor, the Pylon, and the Hope of Cyrodiil were invented for this campaign. The idea of people living on the moons comes from texts written outside the games.
          </p>
        </RuleBox>
      </BookSection>
    </BookPage>
  )
}
