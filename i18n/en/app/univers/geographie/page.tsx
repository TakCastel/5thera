import Link from 'next/link'
import { BookHeading } from '@/components/BookHeading'
import { BookPage } from '@/components/BookPage'
import { BookSection } from '@/components/BookSection'
import { RuleBox } from '@/components/RuleBox'

export const metadata = { title: 'Geography' }

export default function Page() {
  return (
    <BookPage>
      <h1 className="page-title">Geography</h1>

      <BookSection>
        <p>
          Tamriel has nine provinces. Cyrodiil lies at the center of the continent, surrounded by the other eight. Almost every major road runs through it, which is why every empire has been ruled from there.
        </p>
        <p>
          Two rival powers dominate the continent. The human Empire governs from Cyrodiil. The Aldmeri Dominion, the realm of the High Elves, extends across the southwest under the authority of a faction called the Thalmor. The two fought a war about sixty years ago, which is described on the <Link href="/univers/histoire">History</Link> page.
        </p>
        <p>
          The following table summarizes the situation in each province. Players should read at least the description of the province their character comes from.
        </p>
        <div className="table-wrap">
          <table className="stat-table">
            <thead>
              <tr>
                <th>Province</th>
                <th>Location</th>
                <th>Main Inhabitants</th>
                <th>Ruled By</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><a href="#cyrodiil">Cyrodiil</a></td>
                <td>Center</td>
                <td>Imperials</td>
                <td>The Empire</td>
              </tr>
              <tr>
                <td><a href="#hauteroche">High Rock</a></td>
                <td>Northwest</td>
                <td>Bretons</td>
                <td>Kings and dukes loyal to the Empire</td>
              </tr>
              <tr>
                <td><a href="#bordeciel">Skyrim</a></td>
                <td>North</td>
                <td>Nords</td>
                <td>Lords called jarls, some for the Empire and some against it</td>
              </tr>
              <tr>
                <td><a href="#lenclume">Hammerfell</a></td>
                <td>West</td>
                <td>Redguards</td>
                <td>The Redguards, who left the Empire</td>
              </tr>
              <tr>
                <td><a href="#morrowind">Morrowind</a></td>
                <td>Northeast</td>
                <td>Dark Elves</td>
                <td>Powerful families, the Great Houses</td>
              </tr>
              <tr>
                <td><a href="#marais-noir">Black Marsh</a></td>
                <td>Southeast</td>
                <td>Argonians, the lizard-folk</td>
                <td>The Argonians</td>
              </tr>
              <tr>
                <td><a href="#archipel">Summerset Isles</a></td>
                <td>Islands in the southwest</td>
                <td>High Elves</td>
                <td>The Aldmeri Dominion</td>
              </tr>
              <tr>
                <td><a href="#val-boise">Valenwood</a></td>
                <td>Southwest</td>
                <td>Wood Elves</td>
                <td>The Aldmeri Dominion</td>
              </tr>
              <tr>
                <td><a href="#elsweyr">Elsweyr</a></td>
                <td>South</td>
                <td>Khajiit, the cat-folk</td>
                <td>Two kingdoms that often obey the Dominion</td>
              </tr>
            </tbody>
          </table>
        </div>
      </BookSection>

      <BookSection title="The Provinces of the Empire">
        <div id="cyrodiil" className="scroll-mt-24">
          <BookHeading>Cyrodiil</BookHeading>
          <p>
            The capital of the Empire, the Imperial City, covers an island in Lake Rumare. At its center rises the White-Gold Tower, visible for miles around. It was built by the Ayleids, elves who once ruled the region and kept humans as slaves.
          </p>
          <p>
            The tower used to house the Elder Scrolls, which are said to record the past and every possible future. Reading them damages the eyes, and many of the priests who devote themselves to the task end up blind. The scrolls disappeared from the library at the end of the last war. Some have been found, and priests still travel the continent in search of the rest.
          </p>
          <p>
            Colovia, the western part of the province, is a region of vineyards and fortified cities such as Chorrol and Skingrad. It supplies a large share of the soldiers in the Legion, the Imperial army. To the east, the people who live along the banks of the Niben grow rice, wear brightly colored fabrics, and have the sign of their god tattooed on their skin.
          </p>
          <p>
            Bruma, in the far north, is a snowy city where half the population is Nord. Anvil, on the west coast, receives ships from all over the continent, and news from abroad often arrives there before it reaches the capital.
          </p>
        </div>
        <div id="hauteroche" className="scroll-mt-24">
          <BookHeading>High Rock</BookHeading>
          <p>
            High Rock is a land of rainy moors divided into small rival kingdoms. Its inhabitants, the Bretons, are humans with elves among their distant ancestors. Every lord has a castle and collects tolls, and a traveler can pass through three different domains in a single week.
          </p>
          <p>
            In the south, the ports of Daggerfall and Wayrest compete for the trade of the Iliac Bay. On an island in the middle of the bay stands the Direnni Tower, the oldest known building in Tamriel. According to legend, the gods met there to establish the laws of the universe.
          </p>
          <p>
            To the east are the gorges of the Reach, which continue into Skyrim. They are home to clans that recognize no king and follow their own witches. Some of these clans attack outsiders, and caravans would rather make a three-day detour than cross the gorges.
          </p>
        </div>
        <div id="bordeciel" className="scroll-mt-24">
          <BookHeading>Skyrim</BookHeading>
          <p>
            The northernmost province belongs to the Nords. It is dominated by the Throat of the World, the highest mountain in Tamriel, where the Nords believe their people were born. A stairway of seven thousand steps leads to a monastery near the summit. Its monks, the Greybeards, have mastered the language of dragons. Their voices can set off an avalanche, so they keep almost constant silence.
          </p>
          <p>
            Skyrim is divided into nine holds, each governed by a jarl. A few decades ago, at the time of the video game Skyrim, a civil war broke out between the jarls loyal to the Empire and those who wanted to leave it.
          </p>
          <p>
            Whiterun, in the middle of the plains, is the province’s main market. Windhelm, in the east, is the oldest human city on the continent that is still inhabited, and the palace of the first kings still stands there. Riften, in the southeast, owes its reputation to a thieves’ guild that hid in its sewers for many years.
          </p>
          <p>
            The cold kills more travelers than the wolves do. During a storm, custom requires every household to take in and feed anyone who knocks at the door, even an enemy.
          </p>
        </div>
      </BookSection>

      <BookSection title="The Independent Provinces">
        <p>
          These three provinces were once part of the Empire and now govern themselves. The Thalmor have no authority there.
        </p>
        <div id="lenclume" className="scroll-mt-24">
          <BookHeading>Hammerfell</BookHeading>
          <p>
            The Redguards, a human people from a continent that sank beneath the sea, live mostly in the great ports along the coast. The best known of these, Sentinel, overlooks the Iliac Bay. Wind towers cool its houses, and spices and horses are sold on its docks.
          </p>
          <p>
            Inland lies the Alik’r, a desert so hot that caravans cross it at night, navigating by the stars. Every well belongs to someone. Drinking from one without permission is considered theft.
          </p>
          <p>
            Storms sometimes uncover the golden walls of Volenfell, a city of the Dwemer, the people of elven engineers who vanished thousands of years ago. Legend has it that their chieftain threw his hammer to the west and swore to settle wherever it landed, and that his clan crossed the continent to find it.
          </p>
          <p>
            Mountains separate Hammerfell from Cyrodiil to the east, and old forts guard the passes. The Empire still occupies a few of them. The others are abandoned and no longer appear on recent maps.
          </p>
        </div>
        <div id="morrowind" className="scroll-mt-24">
          <BookHeading>Morrowind</BookHeading>
          <p>
            The land of the Dark Elves still bears the marks of the eruption of Red Mountain, which devastated the island of Vvardenfell a little over two hundred years ago. On windy days, ash still falls on the towns. When it does, the inhabitants cover the wells and wrap scarves over their mouths.
          </p>
          <p>
            The survivors rebuilt their cities on the mainland under the authority of the Great Houses, the families that share power in Morrowind. The wizards of House Telvanni live inside giant mushrooms, which they grow by magic over several decades until they are the size of towers. Other Dark Elves took refuge in the north, on the frozen island of Solstheim.
          </p>
          <p>
            Morrowind was the main homeland of the Dwemer, and there are more of their underground cities here than anywhere else. Many villages know of an entrance to one. A guide is easy to find for a few coins, but few guides agree to go any farther than the first hall.
          </p>
        </div>
        <div id="marais-noir" className="scroll-mt-24">
          <BookHeading>Black Marsh</BookHeading>
          <p>
            Black Marsh, in the southeast, is the land of the Argonians, the lizard-folk. The roads stop at its edge, and people travel by boat beneath a canopy of immense trees. Great stone pyramids rise out of the water. The ancestors of the Argonians built them, then abandoned them for reasons unknown.
          </p>
          <p>
            Every village is built around a Hist, an ancient tree capable of thought. The Argonians drink its sap to receive its counsel.
          </p>
          <p>
            The Empire tried to establish itself in the region. Fever decimated its soldiers, and its forts are sinking into the mud. The Argonians themselves resist disease as well as poison. According to a persistent rumor, some of them cross the province underground, in the bellies of giant worms.
          </p>
        </div>
      </BookSection>

      <BookSection title="The Provinces of the Aldmeri Dominion">
        <p>
          The Thalmor govern the Summerset Isles and Valenwood directly. In Elsweyr, they have left the kings on their thrones but dictate the important decisions.
        </p>
        <div id="archipel" className="scroll-mt-24">
          <BookHeading>The Summerset Isles</BookHeading>
          <p>
            The High Elves live on a group of islands off the southwest coast. The few travelers who have written about their capital, Alinor, compare it to a city made of glass and insect wings. Its towers split the sunlight, so that the streets change color over the course of the day.
          </p>
          <p>
            The Crystal Tower, the greatest school of magic in the world, once stood in the north of the main island. It collapsed a little over two hundred years ago during an invasion of Daedra, the demons of Oblivion, and thousands of refugees died inside. The Thalmor used the people’s grief to take power.
          </p>
          <p>
            Foreigners can hardly ever obtain an entry permit now. Those who are admitted are assigned a guide, who stays with them at all times and reports on each of them.
          </p>
        </div>
        <div id="val-boise" className="scroll-mt-24">
          <BookHeading>Valenwood</BookHeading>
          <p>
            A single forest covers the entire province. The Wood Elves live there in cities set high in giant trees. An ancient oath forbids them to harm the plants of this forest, and their houses are living trees that singers coax into shape as they grow.
          </p>
          <p>
            The largest of these trees, Falinesti, held an entire city and moved to a different region each season. A little over two hundred years ago, it took root and never moved again. No one knows why.
          </p>
          <p>
            The Thalmor control the ports and the roads, but their soldiers lose their way as soon as they venture deep into the forest. Many fugitives hide there. They have to do without fires, because the inhabitants punish anyone who cuts a branch.
          </p>
        </div>
        <div id="elsweyr" className="scroll-mt-24">
          <BookHeading>Elsweyr</BookHeading>
          <p>
            The land of the Khajiit, the cat-folk, is split between two kingdoms. Anequina, in the north, is a dry savanna crossed by caravans. Pellitine, in the south, is covered in jungle, and its temples teach a fighting art inspired by the movement of the moons.
          </p>
          <p>
            The province produces moon sugar, which the Khajiit believe to be crystallized moonlight. They use it in their cooking and in their offerings. It acts as a drug on other peoples. The Empire bans its trade, which makes smugglers rich.
          </p>
          <p>
            The two kingdoms were united until a little over a century ago. Many Khajiit want to see them reunited, and the Thalmor keep their quarrels alive to prevent it.
          </p>
        </div>
      </BookSection>

      <BookSection title="Travel">
        <p>
          Bandits and wild animals make the roads dangerous. Travelers join a caravan when they can and stop at an inn or a farm before nightfall.
        </p>
        <p>
          Papers are required to enter the Empire. The Dominion asks for more of them, and its guards examine every seal closely to detect forgeries.
        </p>
        <p>
          The Imperial gold coin, the septim, is accepted in every province. A common language, Tamrielic, is also spoken everywhere, and each region has its own accent, which quickly gives away where a stranger comes from.
        </p>
        <RuleBox label="Campaign invention" title="Travel Times">
          <p>
            The video games don’t say how long it takes to travel between cities. The campaign uses the following times.
          </p>
          <ul className="mb-4 list-disc space-y-2 pl-6">
            <li>A village lies one day’s walk from the nearest town.</li>
            <li>Crossing a province by road takes one to two weeks.</li>
            <li>A boat travels twice as fast when the wind is favorable.</li>
            <li>A journey off the roads takes twice as long.</li>
          </ul>
        </RuleBox>
      </BookSection>

      <BookSection title="The Sky of Nirn">
        <BookHeading>The Moons</BookHeading>
        <p>
          Two moons light Nirn, the world to which Tamriel belongs. Masser is huge and red, and Secunda is small and white. They govern the tides, and farmers observe them before sowing their fields.
        </p>
        <p>
          The Khajiit hold the moons sacred, because their position at a child’s birth determines the form the child will grow into. Khajiit priests also teach that the movement of the two moons weaves a grid that protects the world. They call it the Ja-Kha’jay. Scholars call it the Lunar Lattice.
        </p>
        <BookHeading>The Constellations</BookHeading>
        <p>
          Each constellation, such as the Warrior, the Lady, or the Shadow, rules one month of the year and gives its sign to those born in that month. The Serpent is the exception. It moves across the sky, and being born under its sign is considered a bad omen.
        </p>
        <BookHeading>Beyond the Sky</BookHeading>
        <p>
          The black expanse between the heavenly bodies is called the Void. According to mages, it is part of Oblivion, the world of the Daedric Princes, beings almost as powerful as the gods.
        </p>
        <p>
          Farther still lies Aetherius, a world of light. Tradition holds that the god Magnus, the architect of Nirn, fled there before the work was finished and tore open the sky on his way. That tear is the sun. Other spirits followed him, and the stars are the holes they left behind. All the magic in Nirn comes from this light.
        </p>
        <p>
          Ancient books mention flying ships that set out to explore the sky. They are the subject of the last section of the <Link href="/univers/histoire">History</Link> page.
        </p>
      </BookSection>
    </BookPage>
  )
}
