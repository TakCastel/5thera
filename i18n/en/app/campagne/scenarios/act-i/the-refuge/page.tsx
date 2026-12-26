import type { Metadata } from 'next'
import Link from 'next/link'
import { Adversaires } from '@/components/Adversaires'
import { ALire } from '@/components/ALire'
import { Bilan } from '@/components/Bilan'
import { BookHeading } from '@/components/BookHeading'
import { BookSection } from '@/components/BookSection'
import { Plan } from '@/components/Plan'
import { Pnj } from '@/components/Pnj'
import { RuleBox } from '@/components/RuleBox'
import { ScenarioPage } from '@/components/ScenarioPage'

export const metadata: Metadata = { title: 'Refuge at the Leaky Bucket' }

export default function Page() {
  return (
    <ScenarioPage id="act-i/the-refuge">
      <BookSection title="Introduction">
        <p>
          On the morning of their escape, the characters reach Leanwell, a Hammerfell village on the edge of the desert. They can find food, healing, and equipment there, mainly at the Leaky Bucket inn and in its immediate surroundings. But three Thalmor soldiers disguised as merchants are already on their way and will arrive in two or three hours.
        </p>
        <p>
          Every service the characters request from the villagers takes time and brings the arrival of these men closer. The characters must choose what will help them most, then find a way to elude their pursuers without endangering the people who took them in.
        </p>
        <p>
          This scenario concludes Act I. By the end, the party must have the map stolen from the Thalmor and know the names of two people capable of deciphering it. These two people live in different cities, and the characters choose which city to travel to.
        </p>

        <BookHeading>Background</BookHeading>
        <p>
          The Thalmor, the faction that rules the High Elves, attacked Fort Breakstone to recover the bookkeeper <Pnj slug="ammar-al-rihad">Ammar al-Rihad</Pnj> and the dossier. This case contains a list of machine parts bought at exorbitant prices, the map of a ruin called the Hollow Brass, and the order to eliminate anyone who has read these two documents.
        </p>
        <p>
          The order is signed by Vaelion Sul, a High Elf archmage and the main villain of the campaign. Whether or not the characters have the dossier, they are marked for death.
        </p>
        <p>
          Justiciar <Pnj slug="justiciar-larethil">Larethil</Pnj>, who led the assault, cannot show herself in Hammerfell in broad daylight without raising the alarm. She has therefore paid a Breton rider to post notices of a reward in the border villages, then sent three men out of uniform to capture the fugitives.
        </p>
        <p>
          The Redguards, the people of Hammerfell, hate the Thalmor. Sixty years ago, the Empire bought peace by ceding part of their country to the High Elves, and the Redguards had to drive out the invaders alone. Every family in Leanwell lost someone in that war. The names of the dead are carved on the red stones along the border, which the villagers repaint each spring. They gladly help the enemies of the Thalmor, but they fear for their children.
        </p>
      </BookSection>

      <BookSection title="Running the Adventure">
        <p>
          Leanwell has sixty inhabitants and a single street, which runs down from the rock that houses the shrine (area 4), passes the forge (area 5), and ends at the square with the well (area 2), in front of the inn (area 3). A blue eye is painted above every door. According to the villagers, the desert is curious, and it does not dare enter a house that is looking at it.
        </p>
        <Plan id="act-i/the-refuge" cle="village" />
        <p>
          The characters arrive at the entrance to the village (area 1), then visit the other locations in whatever order they choose. Play scene 7 at the first quiet moment, and scene 8 as soon as the clock is full.
        </p>

        <RuleBox title="The Village Clock" label="Rule">
          <p>
            A clock represents the time left before the false merchants arrive. Each segment lasts half an hour. Draw the clock where everyone can see it when the characters discover the wanted poster (area 2) or, at the latest, when they enter the inn. At that point, announce that someone will be coming to the village to look for the fugitives. If the characters spied on Larethil in scenario 2, they already know to expect false merchants.
          </p>
          <p>
            The number of segments depends on how much Distance the party had left at the end of scenario 2.
          </p>
          <ul className="mb-4 list-disc space-y-2 pl-6">
            <li><strong>Distance 5.</strong> The clock has six segments.</li>
            <li><strong>Distance 3 or 4.</strong> The clock has five segments.</li>
            <li><strong>Distance 1 or 2, or the party was captured.</strong> The clock has four segments.</li>
          </ul>
          <p>
            A meal at the inn, treatment for one wounded character, a visit to the forge, and the search for the mule each cost 1 segment. Always announce this cost in advance. The characters can split up to carry out several activities during the same segment, but a character must be present to benefit from the meal or receive weapons, and treating three wounded characters costs 3 segments.
          </p>
        </RuleBox>
        <RuleBox title="Successes and Failures" label="Rule">
          <p>
            As in the previous scenarios, a roll is a failure if it misses the DC by 5 or more. If it misses by 1 to 4, the action still succeeds, but it brings a minor complication of your choice. See <Link href="/regles">the rules</Link> for details.
          </p>
        </RuleBox>
        <RuleBox title="Keld’s Watch" label="Rule">
          <p>
            Depending on how the characters behave, Keld, the village watchman, may begin watching them. The DC of their Stealth rolls in Leanwell then increases by 2. This penalty does not stack, even if Keld has several reasons to be suspicious.
          </p>
        </RuleBox>
        <p>
          Characters who recovered their belongings at the fort have about twenty septims between them, the gold coins of Tamriel. The others pay their way by working. There is no need to keep track of small expenses.
        </p>
      </BookSection>

      <BookSection title="1. The Village Entrance">
        <p>
          When the characters come within sight of the first houses, read or paraphrase the following text.
        </p>
        <ALire>
          <p>
            The smell of warm bread hangs in the dry air. Beyond a huge rock, the path becomes a dirt street lined with yellow-walled houses, sloping down toward a well. A blue eye is painted above every door.
          </p>
          <p>
            On the first doorstep, a little girl is eating a piece of bread and waves at you. A woman pulls her back inside, and a bar drops behind the door. A little farther on, a man leaves his bench, spear in hand, and walks out into the middle of the street. His gaze settles on your wrists, then travels back up the path behind you.
          </p>
        </ALire>
        <p>
          <Pnj slug="watchman-keld-orrin">Keld Orrin</Pnj> is the village watchman, as his father was before him, and he tends the alarm bell that hangs near his bench. He saw the fort burning during the night and has no trouble recognizing the marks of shackles on the characters’ wrists. Their crimes matter little to him. He wants to know whether anyone is pursuing them, so that he has time to get the children to safety.
        </p>
        <p>
          Keld does not intend to turn them away, because there is no other well within a day’s walk. “The water belongs to everyone. Just tell me who’s coming behind you.” He also asks for their names and accepts whatever names he is given without argument. Note which characters give their real names, as these may appear on the wanted poster in the square (area 2).
        </p>
        <p>
          If the characters tell the truth, Keld asks how many pursuers they have and lets them through. He promises to warn them if any strangers turn up, and the party gains a +2 bonus to convince him to ring the bell in scene 8.
        </p>
        <p>
          If they deny that there is any danger, no roll can deceive Keld, because the shackle marks and the fire speak for themselves. Tell the players so. He still allows the characters to drink, but he watches them from now on.
        </p>
        <p>
          The characters can avoid Keld by taking the north path, which skirts the houses and comes out behind the inn (area 3). Even so, the watchman discovers their presence an hour later and begins watching them.
        </p>

        <BookHeading>Fenn’s Return</BookHeading>
        <p>
          Fenn, the seventeen-year-old soldier whom the party may have rescued in scenario 2, was born in Leanwell. Keld, who had advised him not to enlist, recognizes him from a distance and lowers his spear. “Your mother’s up on the roof. She’s been watching the smoke since last night.” He then takes the boy to wash his face before bringing him home to her.
        </p>
        <p>
          The characters are then allowed in without further questions, and the news soon spreads through the village. Their first Speech roll in Leanwell gains a +2 bonus. If they use this roll to convince Keld to ring the bell, the bonus does not stack with the one they earned by telling him the truth.
        </p>
        <p>
          If the characters abandoned Fenn in the tall grass, Keld asks them whether they came across him during the night. If they admit what they did, Keld goes to tell the boy’s mother. The village still gives the characters food and drink, but they lose the bonus their honesty had earned them.
        </p>
        <p>
          If they lie, Fenn’s mother knocks on every door and, an hour later, comes to ask the characters too for news of her son.
        </p>
      </BookSection>

      <BookSection title="2. The Well Square">
        <p>
          The street opens onto a small square between the well and the inn. On a notice board, a few village announcements hang beside a wanted poster, which Larethil’s rider nailed up a little earlier in the morning before riding off again.
        </p>
        <p>
          A DC 10 Perception roll determines who sees the poster first. On a success, the characters notice it before anyone else. On a failure, a child reads it aloud, and a passing muleteer stops to listen.
        </p>

        <RuleBox title="The Wanted Poster" label="Handout">
          <p>
            The poster promises two hundred septims for the capture of the “thieves and arsonists” of Fort Breakstone, a sum no one in the village has ever held in their hands. To claim the reward, a person must leave a message at the inn for some “traveling merchants.” The innkeeper has not been told about this.
          </p>
          <p>
            The name of the Thalmor does not appear anywhere, because the villagers would have torn the sheet down at once. Larethil has only added a wax seal, intended for her men, which shows three eagle feathers. It is the same seal as the one on the dossier, and it betrays the source of the reward. Describe it precisely to the players.
          </p>
          <p>
            The poster gives the characters’ real names, unless Sergeant Dalia entered them on the list of the dead in scenario 1. The portraits are good likenesses if at least one of the following events occurred. Otherwise, they could depict any group of vagrants.
          </p>
          <ul className="mb-4 list-disc space-y-2 pl-6">
            <li>The spy Elyndor saw the characters’ faces in the property room at the fort.</li>
            <li>The characters took the keys from Brolin, the jailer, then abandoned him.</li>
            <li>The elves captured Fenn.</li>
            <li>The elves captured the party in scenario 2. In this case, Larethil is circulating the portraits to lure out the characters’ accomplices.</li>
          </ul>
        </RuleBox>

        <BookHeading>What to Do with the Poster</BookHeading>
        <p>
          The characters can tear down the poster and keep it. It will be enough to convince Keld that the false merchants serve the Thalmor (scene 8), and its seal will be useful again in scenario 4. However, a child sees them do it, and the whole village hears about it before noon.
        </p>
        <p>
          If they leave the poster where it is, no one pays attention to them, but the muleteer eventually reads it.
        </p>
        <p>
          Finally, they can replace it with a fake, with the help of Riven Sloane, a forger staying at the inn (area 3). Riven draws different faces and reports the fugitives on the southern trail. Swapping the two sheets discreetly requires a DC 12 Pickpocket roll. On a failure, the swap still takes place, but a villager has seen it and demands ten septims to keep quiet.
        </p>
        <p>
          The party keeps the original poster and owes Riven a favor.
        </p>
      </BookSection>

      <BookSection title="3. The Leaky Bucket Inn">
        <p>
          The main room has five tables and a counter. One door leads to the back room, which is more private, and another to the yard where the wagons are kept.
        </p>
        <Plan id="act-i/the-refuge" cle="auberge" />
        <p>
          The innkeeper, <Pnj slug="mara-lys">Mara-Lys</Pnj>, is a forty-year-old Breton and the widow of a caravan driver. The villagers fed her when her husband fell ill, and since then she has never refused a meal to anyone who is hungry.
        </p>
        <p>
          She guesses at once where the characters have come from, and she is worried about her young son, Joss, who repeats everything he sees. “You’ll get your soup either way. But I’ve got my little boy here with me. So tell me, who’s looking for you?”
        </p>
        <p>
          A character reassures her by succeeding on a DC 10 Speech roll. No roll is required if the party saved Quintus, the young soldier in the infirmary, in scenario 1. Mara-Lys then seats the characters in the back room and shows them a hatch hidden under a rug. The hatch leads to the cellar, where a secret passage comes out in the bushes behind the corral. The innkeeper advises them to slip away through it as soon as they hear her raise her voice.
        </p>
        <p>
          On a failure, she serves them at the window table, in full view of the square, and sends Joss to alert Keld, who begins watching them.
        </p>
        <p>
          A party that pays in advance gets the back room without a roll, but Mara-Lys does not mention the hatch until the characters have earned her trust.
        </p>
        <p>
          A meal costs 1 segment. Each character at the table recovers 1d6 Health and 2 Magicka.
        </p>

        <BookHeading>The Guests</BookHeading>
        <p>
          <Pnj slug="caravan-master-razzir">Ra’zzir</Pnj>, a Khajiit with sand-colored fur and fingers covered in rings, leads a merchant caravan. He is looking for someone to find his mule (area 6). His stable hands are ill, and he cannot get back on the road until they are on their feet again.
        </p>
        <p>
          <Pnj slug="riven-sloane">Riven Sloane</Pnj>, a Breton sitting at the corner table, has been staring at the same page of a letter since the characters came in. A forger by trade, he is waiting for the caravan to depart so that he can leave the village unnoticed. He can produce a fake wanted poster (area 2) and plays a part in scene 7.
        </p>
        <p>
          <Pnj slug="srifa">S’rifa</Pnj>, the Khajiit smuggler from scenario 1, is pretending to sleep on a bench and does not miss a word. She is absent if the characters left her at the fort, gave her up to Larethil, or used Fenn as bait. In that case, she came through the village before them, sold her copy of the map to Riven for two septims, and went on her way.
        </p>

        <BookHeading>Rumors from the Fort</BookHeading>
        <p>
          At the counter, the muleteer tells the story of the fire at the fort to anyone who buys him a drink. He heard it from Imperial soldiers he met during the night. If the characters entered the infirmary in scenario 1, everyone here knows how they treated Quintus.
        </p>
        <p>
          If they saved him, people make room for them and buy them drinks. If they abandoned him, no one turns them in, but every service they request in the village costs them a few extra coins or, if they cannot pay, a chore and 1 additional segment.
        </p>

        <BookHeading>The Muleteer</BookHeading>
        <p>
          The muleteer is riddled with debts that the reward would be enough to clear. He recognizes the characters after 1 segment if the portraits are good likenesses, or if one of them has given anyone in the village a real name that appears on the poster. Otherwise, it takes him 3 segments.
        </p>
        <p>
          The characters then see him follow them outside and linger nearby, pretending to tighten the girth on his mule.
        </p>
        <p>
          Ten septims are enough to buy his silence. He also gives up on the reward if he learns that it comes from the Thalmor, because his grandfather’s name is carved on one of the red stones.
        </p>
        <p>
          If he is threatened, he promises to keep quiet, then talks at the first opportunity. If he is locked up, he pounds on the door until someone lets him out, and Keld begins watching the party. If no one deals with him, he finds the characters’ hiding place and leads the false merchants to it in scene 8.
        </p>

        <RuleBox title="The Promise to Joss" label="Strange event">
          <p>
            Joss, the innkeeper’s son, tugs on the sleeve of a character of your choice and asks for the story they promised him the day before. He even points out the stool where the character was sitting, near the fire. Yet on that day, the character was in prison.
          </p>
          <p>
            The child is telling the truth. The Thalmor are secretly rebuilding the Numidium, a metal giant that offers a glimpse of the world as it might have been each time it is activated. In that world, the character stopped at the inn and did indeed make this promise.
          </p>
          <p>
            Do not reveal the cause, which will be explained in scenario 10. Write down the character’s name, because Joss will ask them for his story again in scenario 15.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="4. The Shrine of Mara">
        <p>
          The shrine is a cool chamber carved into the rock that overlooks the entrance to the village. It contains an altar and four pallets, two of them occupied by Ra’zzir’s stable hands, who are laid up with a high fever.
        </p>
        <Plan id="act-i/the-refuge" cle="sanctuaire" />
        <p>
          <Pnj slug="sister-anara">Sister Anara</Pnj>, a woman of about sixty, is a priestess of Mara, the goddess of compassion. She treats everyone who comes to her, provided that they leave their weapons at the entrance. To distract her patients, she talks them through the fresco on the wall, where Mara appears beside Morwha, a goddess of the Redguards. Mara has two arms, and Morwha has four.
        </p>
        <p>
          Treatment costs 1 segment per wounded character. Anara restores a character to full Health or heals one of their Wounds. As payment, she asks for two buckets of water from the well, which her bad hip no longer allows her to carry.
        </p>

        <BookHeading>Anara’s Question</BookHeading>
        <p>
          During the treatment, Anara asks each character what they intend to do with their newfound freedom. Give each player time to answer. The priestess accepts any sincere answer, including the admission that they have no idea.
        </p>
        <p>
          If the characters speak to her frankly, Anara slides aside the altar slab and shows them a hiding place where six people can squeeze in. She has treated victims of Thalmor interrogations and knows what the Thalmor are capable of. She invites the party to take refuge there as soon as they hear horses.
        </p>
      </BookSection>

      <BookSection title="5. The Forge">
        <p>
          <Pnj slug="hadring">Hadring</Pnj>, the blacksmith, is a huge Nord whose arms are scarred with burns. In his homeland, Skyrim, his little brother prayed to Talos, a god banned by the Thalmor. Elven soldiers took the brother away, and Hadring never saw him again.
        </p>
        <p>
          Since then, he has kept twelve spears hidden under his coal heap, ready for the day the Thalmor come to the village. He does not talk about his brother, but he offers his help as soon as he learns who is pursuing the characters.
        </p>

        <BookHeading>Getting Equipped</BookHeading>
        <p>
          A visit to the forge costs 1 segment. Each character present receives a weapon and a suit of light armor in exchange for a few coins, or for 1 additional segment spent working the bellows. Hadring removes any shackles the characters are still wearing free of charge.
        </p>
        <p>
          If the characters offer him a cloak or a blade taken from the Thalmor, Hadring nails it above his door and equips the entire party, including anyone who is absent.
        </p>

        <BookHeading>The List of Purchases</BookHeading>
        <p>
          If the characters read him the list of purchases from the dossier, Hadring stops them at the largest rings. He worked in a mine for ten years, and he recognizes the parts of a joint similar to a knee. A machine capable of carrying them would stand taller than Fort Breakstone.
        </p>
        <p>
          Hadring is right, since the machine is the Numidium. Do not reveal this name to the players, who will discover the machine in scenario 10.
        </p>
      </BookSection>

      <BookSection title="6. The Ravine">
        <p>
          During last night’s storm, Pearl, Ra’zzir’s gray mule, ran away and slid into a ravine a fifteen-minute walk from the village. Too stout to climb down there himself, the merchant asks the characters to go and get her and to bring back his saddlebags. Like S’rifa, he speaks of himself in the third person. “Pearl, Ra’zzir’s mule, has fallen into the ravine. Ra’zzir would give a great deal to see her again. And his saddlebags too, since you will be down there.”
        </p>
        <p>
          Ra’zzir is genuinely fond of his mule, but he is more worried about his saddlebags than he admits. He helps fugitives cross the border hidden under his rugs, and his notebooks contain all their names. If questioned about them, he claims that they are ordinary accounts.
        </p>
        <p>
          Pearl is stuck on a ledge halfway down the slope and bites anyone who comes near her. Bringing her back up costs 1 segment and requires a DC 10 Survival or Athletics roll. On a failure, the mule is saved, but a notebook is left at the bottom of the ravine, open to a page of names. Going back for it costs 1 additional segment.
        </p>

        <BookHeading>Reward</BookHeading>
        <p>
          Ra’zzir offers the party passage to Sentinel. If the characters choose the other city, he gives them water and provisions. He also recognizes the three-feather seal if they show it to him, because he has seen it on crates in the port of Sentinel. The Thalmor are therefore moving their purchases through a city that hates them.
        </p>
      </BookSection>

      <BookSection title="7. The Two Contacts">
        <p>
          Play this scene at the first quiet moment, without marking a segment. In it, the party learns that two people can decipher the map: <Pnj slug="archivist-celinne-fairmont">Celinne Fairmont</Pnj>, an archivist in Wayrest, and <Pnj slug="factor-salim-jarin">Salim Jarin</Pnj>, a merchant in Sentinel. If the false merchants arrive first, play this scene during the departure (scene 9).
        </p>
        <p>
          Only one NPC provides this information. It is Ammar if he is with the party or, in his absence, S’rifa. If S’rifa has left the village, or if the characters refuse her price, Riven takes her place.
        </p>

        <BookHeading>Ammar</BookHeading>
        <p>
          With his ribs bandaged, Ammar finally tells his story. He was keeping the books for a merchant in Sentinel when he saw High Elves paying the price of gold for old pieces of metal. He stole evidence and took it to the Empire, expecting to be thanked. Fearing a new war, the Empire threw him in prison.
        </p>
        <p>
          Ammar has corresponded with Celinne and Salim for years without ever meeting them. He explains to the characters how to make sure that their contact is free to talk. “Mention the three feathers. If they say it doesn’t ring a bell, they’re being watched. Leave. If they lock the door, you can stay.”
        </p>

        <BookHeading>S’rifa</BookHeading>
        <p>
          S’rifa once transported crates marked with three feathers, and Celinne and Salim had questioned her about them. During the night, she realized whom the crates belonged to. She gives up the two names in exchange for a favor, which the characters must promise aloud without yet knowing what it will be.
        </p>
        <p>
          Write down this promise, which S’rifa will call in during scenario 8. A single promise covers everything she gives the party, including in scenario 2. If the characters refuse, she goes out to sulk by the well, and Riven takes her place.
        </p>

        <BookHeading>Riven</BookHeading>
        <p>
          Last winter, Riven was paid to deliver six crates marked with three feathers to Sentinel, and was forbidden to open them. His partner Tobin opened one and was killed for it. Riven has been trying to find out whom they belonged to ever since.
        </p>
        <p>
          Celinne and Salim were investigating the same crates. Riven therefore gives their names without asking for anything, in the hope that the characters will avenge his friend. He cannot get involved himself, because everyone knows that he worked with Tobin.
        </p>

        <BookHeading>The Copy of the Map</BookHeading>
        <p>
          A party that no longer has the dossier needs S’rifa’s copy. Three weeks before the attack, she copied the map, believing that it showed the way to a treasure. She keeps the copy sewn into her jacket and hands it over in return for the same promise of a favor.
        </p>
        <p>
          She has also read the other two documents. What she remembers best is a set of rings wider than wagon wheels, delivered near Alinor, the capital of the High Elves.
        </p>
        <p>
          If the characters refuse to make this promise, Riven buys the copy from S’rifa for two septims and gives it to them. If S’rifa has already left the village, he has the copy and gives it to them as well.
        </p>
        <p>
          Make it clear to the players that this copy allows them to find the ruin but proves nothing. Only the original dossier constitutes proof.
        </p>

        <BookHeading>Choosing a Destination</BookHeading>
        <p>
          Act II can take place in either of these two cities. Present them to the players and let them choose.
        </p>
        <p>
          <strong>Wayrest</strong> is an Imperial city to the north. The Thalmor move about freely there and give orders to the guard. Celinne sees everyone in the city who takes an interest in ancient machines. Riven offers to guide the party there.
        </p>
        <p>
          <strong>Sentinel</strong>, to the west, is a port in Hammerfell from which the Thalmor are banned. They therefore send spies there, and any buyer could be one of them. Salim can pick up the trail of the crates there. Ra’zzir’s caravan is headed for the city.
        </p>

        <BookHeading>If the Party Wants to Leave Early</BookHeading>
        <p>
          Remind the players that the caravan cannot travel while the stable hands are ill, and that Riven is waiting for it to leave before he sets out. If the characters leave the village anyway, they wait under the palm trees where the roads divide. When the clock is full, they see three riders in the distance. Go directly to scene 9.
        </p>
      </BookSection>

      <BookSection title="8. The False Merchants">
        <p>
          This scene begins when the clock is full. Ask each player where their character is, then read or paraphrase the following text, which describes the square as seen from a window.
        </p>
        <ALire>
          <p>
            Hooves ring out in the street. Three riders come at a walk between the houses, where the shutters are closing one after another. Near the well, a woman sweeps away traces of mud, her eyes fixed on the ground.
          </p>
          <p>
            The riders stop in front of the inn. They wear brand-new merchants’ coats, still creased from being folded. The first, a smiling High Elf, greets the woman and apologizes for the dust. The second studies the windows one by one. The third heads for the notice board.
          </p>
        </ALire>
        <Plan id="act-i/the-refuge" cle="place" />
        <p>
          The smiling High Elf is the <Pnj slug="operative-elyndor">spy Elyndor</Pnj>, a former actor. He is the one who was searching the property room in scenario 1, and if he met the party there, they recognize each other at first glance. His two companions are scouts, armed with daggers hidden under their coats.
        </p>
        <p>
          The three men are looking for the dossier or, if Larethil has already recovered it and noticed that its seal had been glued back on, for the copy of the map. If Ammar is free, they must recapture him as well. In that case, ask the players where he is hiding.
        </p>
        <p>
          If Elyndor died at the fort, a Thalmor Veteran takes his place, with the same profile. He recites a memorized speech without conviction.
        </p>

        <BookHeading>Development</BookHeading>
        <p>
          At the entrance to the village, Elyndor told Keld that he had fled the Thalmor, like other High Elves who have settled in Hammerfell. If the characters told the watchman the truth, Keld does not believe Elyndor. He comes through the yard to warn them and asks whether they know this High Elf.
        </p>
        <p>
          Characters sitting at the window table see the riders arrive and have just enough time to leave through the yard. From there, they can slip between the houses or join Keld.
        </p>
        <p>
          Leaning on the counter, Elyndor says that he is looking for friends who went missing on the night of the fire and asks whether anyone has left a message for him. Mara-Lys answers in a loud voice that carries to the back room, and asks him to show her the cloth he claims to sell. Since he has none, he invents an attack by bandits. Ask the players what their characters do during this conversation.
        </p>
        <p>
          If the characters do not intervene, the three men then consult the notice board. If Riven’s fake poster is there, they gallop off to the south at once, and the characters need only stay hidden.
        </p>
        <p>
          Otherwise, the men search the houses one by one. The muleteer leads them straight to the party’s hiding place if no one has dissuaded him. Surrounded by sixty Redguards, the false merchants do not attack first.
        </p>

        <BookHeading>Hiding or Fleeing</BookHeading>
        <p>
          If Mara-Lys showed them the hatch, the characters can escape through the cellar and come out behind the corral, without a roll. The muleteer does not know that this passage exists.
        </p>
        <p>
          If Anara showed them the hiding place in the altar, they can take refuge there. A scout enters the shrine, but the priestess thrusts a sick man’s basin into his hands, and he walks straight back out.
        </p>
        <p>
          If the muleteer followed the party, however, he brings the false merchants to the shrine. Warn the players, because their characters must leave their hiding place and slip away between the houses.
        </p>
        <p>
          Leaving the village between the houses requires a DC 12 Stealth roll from each character. If at least half of them succeed, the entire party gets away unseen. Otherwise, a scout spots them behind the corral and alerts his companions. The characters can fight or make a run for it, but the Thalmor will know their faces.
        </p>

        <BookHeading>Threatening Elyndor</BookHeading>
        <p>
          If Elyndor negotiated with the characters at the fort, he has concealed it from Larethil. They can threaten to reveal everything to the Justiciar by succeeding on a DC 12 Speech roll. Elyndor then announces to his men that the trail leads south, takes them away, and does not describe the characters to anyone. On a failure, he orders his scouts to attack (see “Fighting in the Square”).
        </p>

        <BookHeading>Ringing the Bell</BookHeading>
        <p>
          Keld agrees to sound the alarm if he is given proof that these men serve the Thalmor. The wanted poster is sufficient, without a roll, because it tells people to contact “traveling merchants,” and these are led by a High Elf.
        </p>
        <p>
          Failing that, the characters must convince Keld by succeeding on a DC 12 Speech roll. On a failure, he refuses to risk his neighbors’ lives on a mere suspicion, but he delays the merchants for five minutes, long enough for the party to disappear.
        </p>
        <p>
          At the sound of the bell, twenty villagers armed with pitchforks surround the horses, and Hadring hands out his twelve spears. Elyndor raises his hands. The blacksmith wants to lock the three men in his cellar and question them. Keld would rather send them back, because their disappearance would bring thirty more. He leaves the decision to the characters, who know the enemy better.
        </p>
        <ul className="mb-4 list-disc space-y-2 pl-6">
          <li><strong>Sending them back.</strong> The villagers march the three men back to the border on foot and keep their horses. Once they have returned, the men describe the characters to their superiors.</li>
          <li><strong>Questioning them.</strong> Elyndor talks to avoid being handed over to Hadring (see “Questioning a Prisoner”). Keld then sends the three men back under the same conditions.</li>
          <li><strong>Holding them prisoner.</strong> Keld agrees to do so until evening, which gives the party a day’s head start. Once released, the three men report what they saw.</li>
          <li><strong>Killing them.</strong> Keld steps in and refuses to let blood be spilled near the well. If the characters insist, they must fight the three men alone. The dead describe no one, but no door in Leanwell will ever open to the party again.</li>
        </ul>
        <p>
          In all cases, the Thalmor will learn that the village protected the characters and will seek revenge. Keld organizes guard shifts that same evening. Tell the players this, and let their characters give him a piece of advice.
        </p>
        <p>
          The characters can also prepare an ambush with Keld before the merchants arrive. They must then convince him in advance, with the wanted poster or a DC 12 Speech roll. Ask each player where their character takes position, and have the bell ring when the three men reach the well.
        </p>

        <BookHeading>Fighting in the Square</BookHeading>
        <p>
          The villagers clear the square, and the party is left to face the three men alone. Each of the men flees as soon as he has lost half his Health, and if even one escapes, the Thalmor will know the characters’ faces. Untying the horses before the fight forces the men to flee on foot and makes them easy to catch.
        </p>

        <BookHeading>Questioning a Prisoner</BookHeading>
        <p>
          A captured man trades what he knows for his life. Larethil sent him to recover some documents and capture the people who have read them. She herself answers to a mage named Vaelion Sul, whose very name visibly frightens the prisoner. He knows that the Thalmor are buying large numbers of machines, but not for what purpose. If he is released, he describes the characters to his superiors.
        </p>

        <BookHeading>If the Characters Are Defeated</BookHeading>
        <p>
          If the characters are defeated, Keld rings the bell without waiting for proof. The villagers come running, and the false merchants flee, taking the dossier if one of the defeated characters was carrying it. They miss S’rifa’s copy, which is hidden in a lining.
        </p>
        <p>
          Anara tends to the wounded, and each character who dropped to 0 Health keeps a Wound, following the usual rule. A party that no longer has a map will receive one during scene 9.
        </p>
      </BookSection>

      <Adversaires
        liste={[
          { nom: 'Elyndor, Thalmor Spy', sante: 12, garde: 12, attaque: 13, degats: '1d8', note: 'Flees over the rooftops at half Health.' },
          { nom: 'Disguised Scout', nombre: '2', sante: 8, garde: 11, attaque: 11, degats: '1d6', note: 'Dagger hidden under his coat. Flees at half Health.' }
        ]}
      />

      <BookSection title="9. The Departure">
        <p>
          Ra’zzir’s caravan is waiting under three palm trees at the edge of the village, where the road to Wayrest splits off from the road to Sentinel. Pearl is in harness. If the characters did not rescue her, a neighbor did. The stable hands’ fever broke during the morning, and Ra’zzir refuses to wait any longer.
        </p>
        <p>
          If the characters hid or fled, Mara-Lys eventually sent the false merchants south, and they are still following that false trail.
        </p>
        <p>
          When the characters join the caravan, read or paraphrase the following text.
        </p>
        <ALire>
          <p>
            Heat is already rising from the ground. In the shade of three palm trees, two pale stable hands check the harnesses on the wagons while a gray mule pulls stubbornly backward. At the top of the street, the watchman is sitting on his bench again. A column of smoke still rises above the mountains.
          </p>
          <p>
            Here the road divides in two. The right fork climbs toward gray hills. The left runs straight toward the desert, where the horizon shimmers in the sun. A Khajiit merchant with rings on his fingers climbs onto the first wagon and announces that Ra’zzir will wait for no one.
          </p>
        </ALire>

        <BookHeading>Checking for the Map</BookHeading>
        <p>
          No party should finish this scenario without the map and the two names, and you can ask the players to check that they have them. If they are missing the map, S’rifa unpicks the stitching in her jacket and gives them her copy in exchange for the promise of a favor. If they refuse, or if she is absent, Riven gives it to them for free.
        </p>
        <p>
          If the characters left without telling anyone, Riven catches up with them on horseback after an hour and brings them the map and the two names.
        </p>

        <BookHeading>Reasons to Continue</BookHeading>
        <p>
          The NPC who provided the two names sums up the situation. The Thalmor burned down a fort over three sheets of paper. They are having machines delivered near Alinor, they are interested in a ruin called the Hollow Brass, and a certain Vaelion Sul wants every witness dead. Let the players add to this summary with what they have learned.
        </p>
        <p>
          If the characters consider disappearing, this NPC points out that the Thalmor will hunt them for as long as they are the only ones who know. Once everyone knows the secret, killing them will no longer serve any purpose.
        </p>
        <p>
          If they would rather alert the Redguards, the NPC replies that a purchase of old parts will not convince anyone. They must first find out what the ruin is hiding.
        </p>

        <BookHeading>Ammar’s Stick</BookHeading>
        <p>
          The spies know Ammar too well for him to pass through any city gate, so he leaves hidden under Ra’zzir’s rugs and will get off along the way to stay with cousins who run caravans. He thanks the characters for getting him out of the fort and gives them half of a small bone stick, split lengthwise. Caravan folk use this token to recognize friends of their friends. The other half went out with his first letter.
        </p>
        <p>
          If Ammar is absent, the party received this item in scenario 1 or 2, and S’rifa or Riven explains what it is for. Depending on the city chosen, Celinne or Salim has the other half. Showing the stick gives a +2 bonus on the first Speech roll made with that contact.
        </p>

        <BookHeading>S’rifa’s Farewell</BookHeading>
        <p>
          If she is still in the village, S’rifa comes to say goodbye to the characters. She advises them to take more water, hugs them one by one, and uses the opportunity to steal a small item from one of them. Choose this item, write it down, and say nothing about it to the players. S’rifa will return it in scenario 15.
        </p>
      </BookSection>

      <BookSection title="Conclusion">
        <p>
          The journey takes ten days, whatever the destination. The characters have plenty of time to recover: their Health and Magicka return to maximum, and their Wounds heal.
        </p>

        <BookHeading>The Road to Sentinel</BookHeading>
        <p>
          The caravan travels by night to avoid the heat, and everyone sleeps under the wagons during the day. The trip is free if the party saved Pearl. Otherwise, the characters pay for their passage by standing guard and unloading rugs.
        </p>
        <p>
          One evening, Ra’zzir shows them the Serpent, the only constellation that moves across the sky, under which he refuses to make camp. Ask each player which constellation their character was born under and whether the character believes in its influence.
        </p>

        <BookHeading>The Road to Wayrest</BookHeading>
        <p>
          Riven leads the party over a pass where it freezes at night, then across a moor dotted with standing stones older than any kingdom. He always walks around them on the left, following a custom whose origin he has forgotten.
        </p>
        <p>
          Each evening, he works on forged papers. Ask each player what trade should appear on their character’s. These papers give a +2 bonus on Speech rolls when dealing with the people of the city. Riven turns back before reaching the gates.
        </p>

        <BookHeading>Dalia’s Letter</BookHeading>
        <p>
          If the party helped Sergeant Dalia in scenario 1, a rider catches up with them on the seventh day with a message. Dalia sent him to ask questions in the border villages, and Keld told him which road to take.
        </p>
        <RuleBox title="The Sergeant’s Message" label="Handout">
          <p>
            “You are still listed among the dead in my register. See that it stays that way. I have been ordered to write that the fire was an accident. An envoy from the Elder Council read through the list of prisoners twice, and a missing name made him angry. I don’t know which one. Destroy this letter. Dalia”
          </p>
        </RuleBox>
        <p>
          The envoy was looking for Ammar. Councilor Daro, a member of this council, which governs alongside the Emperor, had the bookkeeper imprisoned in secret and now fears a scandal.
        </p>
        <p>
          Characters who have read Captain Varo’s letter can guess this. The others understand only that the Empire is hiding something. All of them will meet Daro in scenario 8.
        </p>
        <p>
          On the tenth day, the walls of the city appear at the end of the road, and a long line of travelers is waiting outside the gate. Before ending the session, ask the players what their characters plan to do when they arrive. If necessary, remind them that they are looking for someone to read the map of the Hollow Brass. Scenario 4 begins outside this gate.
        </p>

        <BookHeading>Advancement</BookHeading>
        <p>
          Each character gains +1 in one skill they used during this scenario, then a second +1 for completing Act I.
        </p>

        <BookHeading>Consequences</BookHeading>
        <p>
          Write down which events took place during the game. The following table shows how they affect the rest of the campaign. Suspicion, a counter introduced in scenario 4, measures how close the Thalmor are on the party’s trail.
        </p>
        <Bilan
          lignes={[
            { fait: 'The party leaves for Wayrest.', change: 'Its contact is the archivist Celinne Fairmont. Riven’s forged papers give a +2 bonus on Speech rolls when dealing with the people of the city.', quand: 'Scenario 4' },
            { fait: 'The party leaves for Sentinel.', change: 'Its contact is the merchant Salim Jarin. Ra’zzir may have told the party about the crates marked with three feathers.', quand: 'Scenario 4' },
            { fait: 'The party has the dossier.', change: 'It holds evidence that the Thalmor are trying to recover.', quand: 'Act II' },
            { fait: 'The party has only the copy of the map.', change: 'It can find the ruin, but has no proof. The Thalmor are still looking for those who read the documents.', quand: 'Act II' },
            { fait: 'The party kept the wanted poster.', change: 'The three-feather seal helps convince Celinne or Salim.', quand: 'Scenario 4' },
            { fait: 'The portraits were good likenesses, or a false merchant was able to describe the party.', change: 'The Thalmor know the characters’ faces. Suspicion starts at 1. It does not rise to 2 if both conditions are met.', quand: 'Scenario 4' },
            { fait: 'The poster was vague and no one was able to describe the characters.', change: 'Suspicion starts at 0.', quand: 'Scenario 4' },
            { fait: 'Riven produced a fake poster.', change: 'The party owes him a favor. He will ask for the name of the person behind the crates, in order to avenge Tobin.', quand: 'End of scenario 5' },
            { fait: 'The party promised S’rifa a favor.', change: 'She will ask it to make an arrest warrant in her name disappear.', quand: 'Scenario 8' },
            { fait: 'Ammar left with Ra’zzir.', change: 'He is safe, and the characters may see him again.', quand: 'Scenario 15' },
            { fait: 'Keld rang the bell, or a fight took place in the square.', change: 'The Thalmor will take revenge on the village, which can be saved thanks to the guard shifts and Hadring’s spears.', quand: 'Scenario 15' }
          ]}
        />
      </BookSection>
    </ScenarioPage>
  )
}
