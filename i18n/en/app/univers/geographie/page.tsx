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
          Tamriel is shaped like a badly cut wheel. One province, Cyrodiil, sits in the middle, and the other eight surround it. Almost all the main roads run through the center, so that’s where every conqueror has started.
        </p>
        <p>
          The human Empire rules from Cyrodiil. Its great enemy, the Aldmeri Dominion, is the realm of the High Elves, to the southwest, and it’s run by a faction called the Thalmor. The two went to war about sixty years ago, and the <Link href="/univers/histoire">History</Link> page tells you the whole story.
        </p>
        <p>
          Start with your character’s home province by tapping its name in the table. The others can wait until your character goes there.
        </p>
        <div className="table-wrap">
          <table className="stat-table">
            <thead>
              <tr>
                <th>Province</th>
                <th>Where</th>
                <th>Who mostly lives there</th>
                <th>Who rules</th>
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
                <td>Lords called jarls, for or against the Empire</td>
              </tr>
              <tr>
                <td><a href="#lenclume">Hammerfell</a></td>
                <td>West</td>
                <td>Redguards</td>
                <td>The Redguards, who have left the Empire</td>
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
                <td>Islands to the southwest</td>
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
                <td>Two kingdoms that often do as the Dominion says</td>
              </tr>
            </tbody>
          </table>
        </div>
      </BookSection>

      <BookSection title="The provinces of the Empire">
        <div id="cyrodiil" className="scroll-mt-24">
          <BookHeading>Cyrodiil</BookHeading>
          <p>
            You can see the capital long before you get there. The Imperial City covers an island in Lake Rumare, and from its center rises the White-Gold Tower, so tall that shepherds all across the plain use it as a landmark. It was built by elves, the Ayleids, back when humans were their slaves.
          </p>
          <p>
            In that tower, priests kept the Elder Scrolls, the scrolls that gave the video games their name. They’re said to hold all of the past and every possible future. But each reading damages the eyes, and many of those priests end up blind. At the end of the last war, every one of the scrolls vanished from the library. Some have been found, and priests are still out on the roads looking for the rest.
          </p>
          <p>
            The west, called Colovia, is a land of vineyards and walled cities such as Chorrol and Skingrad. Almost every family there has someone in the Legion, the Empire’s army. In the east, along the Niben River, people grow rice, wear bright fabrics, and have the sign of their god tattooed on their skin.
          </p>
          <p>
            In the far north, Bruma is a snowbound city, half Nord. On the west coast, the port of Anvil takes in sailors from all over the continent, and news often gets there before it reaches the capital.
          </p>
        </div>
        <div id="hauteroche" className="scroll-mt-24">
          <BookHeading>High Rock</BookHeading>
          <p>
            Rain falls on the moors, and every hill has its castle. The Bretons, humans with distant elven ancestors, have carved their country into small rival kingdoms. In a week on the road, you change lords three times and pay three tolls.
          </p>
          <p>
            To the south lies the Iliac Bay, always full of sails. Two Breton ports, Daggerfall and Wayrest, compete for its trade. On an island in the middle of the bay stands the Direnni Tower, the oldest tower in the world. Legend says the gods met there to decide the laws of the universe.
          </p>
          <p>
            To the east, the gorges of the Reach stretch all the way into Skyrim. Clans live there with no king and with witches of their own, and some of them attack outsiders. Caravans go three days out of their way to avoid them.
          </p>
        </div>
        <div id="bordeciel" className="scroll-mt-24">
          <BookHeading>Skyrim</BookHeading>
          <p>
            The Nords say their people were born when the sky breathed on the tallest mountain in Tamriel, the Throat of the World. A stairway of seven thousand steps climbs it to a monastery. The old monks who live there, the Greybeards, speak the language of dragons, and their voices are so powerful that a single word can set off an avalanche. So they spend almost their whole lives in silence.
          </p>
          <p>
            The province has nine holds, each ruled by a lord called a jarl. A few decades ago, at the time of the game Skyrim, a civil war broke out between the jarls loyal to the Empire and the jarls in rebellion.
          </p>
          <p>
            Whiterun, in the middle of the plains, is the merchants’ city. Windhelm, in the east, is the oldest human city on the continent that is still lived in, and the palace of the first kings still stands there. Riften, in the southeast, is the thieves’ city, and their guild hid in its sewers for a long time.
          </p>
          <p>
            In winter, the cold kills more travelers than the wolves do. During a storm, custom requires everyone to open their door, even to an enemy, and to feed them until the weather clears.
          </p>
        </div>
      </BookSection>

      <BookSection title="The independent provinces">
        <p>
          These three provinces used to belong to the Empire. Now they govern themselves, and they don’t take orders from the Thalmor either.
        </p>
        <div id="lenclume" className="scroll-mt-24">
          <BookHeading>Hammerfell</BookHeading>
          <p>
            The Redguards, a human people, came by sea from a continent that sank beneath the waves. Most of them live in large ports. The best known, Sentinel, looks out on the Iliac Bay. Wind towers cool the houses there, and spices and horses are sold right down on the docks.
          </p>
          <p>
            Behind the coast lies the Alik’r, a desert so hot that people cross it at night, steering by the stars. Every well has an owner, and drinking without permission is theft.
          </p>
          <p>
            After a storm, you can sometimes glimpse the golden walls of Volenfell between the dunes. It was a city of the Dwemer, a people of elven engineers who vanished thousands of years ago. According to legend, their chief threw his hammer toward the west and swore to settle wherever it landed, and his whole clan crossed the continent to find it.
          </p>
          <p>
            In the east, mountains separate the province from Cyrodiil, and old forts guard the passes. The Empire still holds a few of them. The others were abandoned and no longer appear on recent maps.
          </p>
        </div>
        <div id="morrowind" className="scroll-mt-24">
          <BookHeading>Morrowind</BookHeading>
          <p>
            The land of the Dark Elves smells of ash. A little over two centuries ago its great volcano, Red Mountain, exploded and laid waste to the island of Vvardenfell. Ash still falls on windy days. People cover the well and tie a scarf over their mouths, and the next morning the whole street is out sweeping its doorsteps.
          </p>
          <p>
            The survivors rebuilt their cities on the mainland, under the authority of powerful families, the Great Houses. The wizards of House Telvanni live in giant mushrooms, which they spend decades growing by magic until they’re as big as towers. Other Dark Elves took refuge farther north, on the icy island of Solstheim.
          </p>
          <p>
            Most of the Dwemer lived here, and machines still guard their underground cities. In almost every village, there’s an elder who knows a way in. They’ll take you there for a few coins, but they won’t go any farther than the first room.
          </p>
        </div>
        <div id="marais-noir" className="scroll-mt-24">
          <BookHeading>Black Marsh</BookHeading>
          <p>
            In the southeast, the roads stop at the water’s edge and you go on by boat, under enormous trees. Great stone pyramids rise out of the swamp. The ancestors of the Argonians, the lizard-folk, built them and then abandoned them, and no one knows why.
          </p>
          <p>
            Every village is built around a Hist, an ancient tree that can think. The Argonians drink its sap to receive its advice.
          </p>
          <p>
            The Empire tried to settle here, but fever wiped out its soldiers, and its forts are sinking into the mud. Argonians resist disease and poison. It’s even said that some of them travel under the marsh in the bellies of giant worms, and that the only trick is getting out at the right place.
          </p>
        </div>
      </BookSection>

      <BookSection title="The provinces of the Aldmeri Dominion">
        <p>
          The Thalmor rule the first two directly. In Elsweyr they’ve left the kings on their thrones, and they dictate the important decisions.
        </p>
        <div id="archipel" className="scroll-mt-24">
          <BookHeading>The Summerset Isles</BookHeading>
          <p>
            The High Elves live on islands off the southwest coast. One traveler described their capital, Alinor, as a city of glass and insect wings. Its towers split the sunlight, and its streets change color with every hour of the day.
          </p>
          <p>
            In the north of the main island stood the Crystal Tower, the greatest school of magic in the world. A little over two centuries ago, during a demon invasion, it collapsed on the thousands of refugees sheltering inside. The High Elves still mourn them, and the Thalmor used that grief to take power.
          </p>
          <p>
            They hardly ever grant permits to foreigners now. The few visitors who do get in are accompanied from morning to night by a charming guide, who then turns in a report on them.
          </p>
        </div>
        <div id="val-boise" className="scroll-mt-24">
          <BookHeading>Valenwood</BookHeading>
          <p>
            A single forest covers the whole province. The Wood Elves live there in cities perched in giant trees, where entire neighborhoods sway on windy days. They have sworn never to harm a plant of this forest, so their houses are living trees, coaxed by singers into growing the right shape.
          </p>
          <p>
            The largest of these trees, Falinesti, was a walking capital. Each season it moved to a different region and took everyone who lived there along with it. A little over two centuries ago it put down roots for the first time, and no one ever found out why.
          </p>
          <p>
            The Thalmor hold the ports and the roads, but their soldiers get lost in the forest. Fugitives know this and hide there. They just have to do without firewood, because the locals don’t forgive a cut branch.
          </p>
        </div>
        <div id="elsweyr" className="scroll-mt-24">
          <BookHeading>Elsweyr</BookHeading>
          <p>
            The land of the Khajiit, the cat-folk, is split into two kingdoms. Anequina, in the north, is dry savanna crossed by caravans. Pelletine, in the south, is jungle, with temples where students learn to fight by imitating the dance of the moons.
          </p>
          <p>
            The sugarcane grown here gives moon sugar. To the Khajiit it is crystallized moonlight, and they put it in their cakes as well as their offerings. On other peoples it works like a drug. The Empire bans it, and it has become the smugglers’ favorite cargo.
          </p>
          <p>
            The two kingdoms were one until a little over a century ago. Many Khajiit would like to reunite them, and the Thalmor keep their quarrels going to prevent it.
          </p>
        </div>
      </BookSection>

      <BookSection title="Taking to the road">
        <p>
          Travelers join a caravan whenever they can, because of bandits and wild animals, and they stop before dark at an inn or a farm.
        </p>
        <p>
          You need papers to enter the Empire. The Dominion asks for many more, and its guards scratch the seals with a fingernail to spot the fakes.
        </p>
        <p>
          The Empire’s gold coin, the septim, is accepted everywhere, and everyone speaks the same language, Tamrielic. But every region has its accent, and yours tells people where you’re from as soon as you open your mouth.
        </p>
        <RuleBox label="Campaign invention" title="How long a journey takes">
          <p>
            The video games don’t say how many days lie between cities, so we’ve set some simple travel times.
          </p>
          <p>
            From a village to the nearest town, allow a day on foot. To cross a province by road, allow one to two weeks.
          </p>
          <p>
            By boat, with a good wind, you travel twice as fast. If you leave the road and go cross-country, it takes twice as long.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="The sky of Nirn">
        <p>
          Two moons shine on Nirn, the world Tamriel belongs to. Masser is huge and red, Secunda small and white. They cause the tides, and farmers check them before sowing.
        </p>
        <p>
          The Khajiit hold them sacred, because the shape of the moons decides the body of every newborn. Their priests also teach that the two moons, as they turn, weave a grid around the world that protects it from what lies outside. They call it the Ja-Kha’jay, and scholars call it the Lunar Lattice.
        </p>
        <p>
          Constellations such as the Warrior, the Lady, and the Shadow each have their own month, and people are born under their sign. Only the Serpent moves around the sky, and a birth under the Serpent worries the whole family.
        </p>
        <p>
          The blackness between the stars is called the Void. According to mages, it’s part of Oblivion, the world of the Daedric Princes, beings almost as powerful as the gods and far more dangerous.
        </p>
        <p>
          Beyond it shines Aetherius, a world of light. The story goes that the god Magnus, the architect of Nirn, fled there before the work was finished, tearing the sky open as he went. That tear is the sun. Other spirits followed him, and the stars are the holes they left. All of Nirn’s magic falls through these openings.
        </p>
        <p>
          Old books speak of flying ships that set out for that light. Their story closes the <Link href="/univers/histoire">History</Link> page.
        </p>
      </BookSection>
    </BookPage>
  )
}
