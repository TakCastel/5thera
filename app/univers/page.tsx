import Link from 'next/link'
import { BookHeading } from '@/components/BookHeading'
import { BookPage } from '@/components/BookPage'
import { BookSection } from '@/components/BookSection'
import { Hero } from '@/components/Hero'
import { RuleBox } from '@/components/RuleBox'

export const metadata = { title: 'L’univers' }

export default function Page() {
  return (
    <BookPage>
      <Hero
        art="univers"
        eyebrow="Pour les joueurs et le MJ"
        title="L’univers"
        subtitle="Le continent de Tamriel, ses peuples, ses puissances et les ruines de ceux qui les ont précédés."
      />

      <BookSection title="Introduction">
        <p>
          La campagne se déroule sur Tamriel, le continent des jeux vidéo The Elder Scrolls. Il s’étend des montagnes enneigées du nord aux jungles du sud et se divise en neuf grandes régions, les provinces. Le monde entier, avec ses mers et ses autres continents, porte le nom de Nirn.
        </p>
        <p>
          Cette page réunit ce que sait un habitant ordinaire de Tamriel, et donc ce que savent les personnages au début de l’aventure. Trois autres pages la complètent. <Link href="/univers/geographie">Géographie</Link> décrit les provinces et le ciel, <Link href="/univers/histoire">Histoire</Link> raconte comment le monde en est arrivé là, et <Link href="/univers/cultures">Peuples et cultures</Link> présente les dix peuples que les joueurs peuvent incarner. Aucune ne révèle l’intrigue de la campagne.
        </p>
      </BookSection>

      <BookSection title="La vie à Tamriel">
        <p>
          La vie quotidienne ressemble à celle de l’Europe médiévale. On voyage à pied, à cheval ou en bateau, une lettre met des semaines à trouver son destinataire, et les villes ferment leurs portes à la tombée de la nuit. Le retardataire dort dehors.
        </p>
        <BookHeading>Les peuples</BookHeading>
        <p>
          Dix grands peuples se partagent le continent. Quatre sont humains et quatre sont elfes. Les deux derniers sont les Khajiits, des hommes-chats, et les Argoniens, des hommes-lézards capables de respirer sous l’eau. Dans les grands ports, tous se côtoient sans se retourner les uns sur les autres. Dans certains villages de montagne, personne n’a jamais vu passer un Argonien.
        </p>
        <BookHeading>La magie</BookHeading>
        <p>
          Tout le monde connaît la magie, mais peu de gens la pratiquent, car il faut des années pour l’apprendre. Dans les temples, les guérisseurs referment les plaies par imposition des mains. Sur un champ de bataille, un seul mage peut brûler une rangée de soldats. Beaucoup d’habitants n’oublient jamais cette seconde image, et se méfient de tous les lanceurs de sorts, guérisseurs compris.
        </p>
        <BookHeading>Les dieux</BookHeading>
        <p>
          Personne ne doute de l’existence des dieux. On les honore dans les temples, et il leur arrive de répondre aux prières. Les Princes daedriques, des êtres presque aussi puissants, règnent sur un monde voisin appelé Oblivion. Ils répondent plus volontiers que les dieux, mais exigent toujours quelque chose en échange. Dans la plupart des provinces, leurs fidèles se cachent pour les prier.
        </p>
      </BookSection>

      <BookSection title="Les ruines des Dwemers">
        <p>
          Plusieurs civilisations ont précédé les royaumes actuels. La plus énigmatique est celle des Dwemers, un peuple d’elfes ingénieurs qui bâtissait ses villes sous les montagnes et les peuplait d’automates. Il y a des milliers d’années, tous les Dwemers ont disparu au même instant. On n’a retrouvé aucun corps, et les savants se disputent encore sur ce qui a pu se passer.
        </p>
        <p>
          Leurs machines, elles, fonctionnent toujours. Les salles restent éclairées, et des gardiens de métal y poursuivent leurs rondes pour des maîtres qui ne reviendront pas. Plus personne ne sait produire le métal dwemer, qui se vend donc très cher et attire les pillards dans ces ruines. Beaucoup n’en ressortent pas.
        </p>
      </BookSection>

      <BookSection title="Les puissances en présence">
        <BookHeading>L’Empire</BookHeading>
        <p>
          L’Empire est l’œuvre des Impériaux, un peuple humain établi en Cyrodiil, la province centrale. Pendant des siècles, il a gouverné presque tout le continent, et ses routes, ses forts et sa monnaie servent encore partout. Puis la famille impériale s’est éteinte, et les provinces sont parties l’une après l’autre. L’empereur actuel ne règne plus que sur un tiers de Tamriel.
        </p>
        <BookHeading>Le Domaine aldmeri</BookHeading>
        <p>
          Au sud-ouest s’étend le Domaine aldmeri, le royaume des Hauts-Elfes, dont les bannières portent un aigle doré. Il est gouverné par le Thalmor, une faction qui accuse les humains d’avoir volé le monde aux elfes et qui entend le leur reprendre. Il y a une soixantaine d’années, ses armées ont envahi l’Empire et l’ont presque détruit. On appelle ce conflit la Grande Guerre.
        </p>
        <BookHeading>Le Traité de l’Or Blanc</BookHeading>
        <p>
          Pour obtenir la paix, l’empereur a accepté les conditions du Thalmor. Le Traité de l’Or Blanc interdit le culte de Talos, l’empereur qui avait uni Tamriel et que les humains ont adoré comme un dieu après sa mort. On a retiré ses statues des temples. De nombreuses familles ont enterré la leur au fond du jardin et continuent de le prier en secret.
        </p>
        <p>
          Le traité autorise aussi le Thalmor à envoyer dans l’Empire ses propres soldats, les justiciers, pour traquer les fidèles de Talos. Ils interrogent les habitants et arrêtent qui ils veulent. Les gardes impériaux ont l’ordre de les laisser faire.
        </p>
        <BookHeading>Les provinces indépendantes</BookHeading>
        <p>
          L’Empire a également cédé au Domaine une partie de Lenclume, la province désertique de l’ouest, sans demander leur avis aux Rougegardes qui y vivent. Les Rougegardes ont quitté l’Empire et chassé seuls les Hauts-Elfes. Aujourd’hui encore, un soldat impérial y est très mal reçu. Morrowind, le pays des Elfes noirs, et le Marais noir, celui des Argoniens, se gouvernent eux aussi sans l’Empire ni le Domaine.
        </p>
      </BookSection>

      <BookSection title="Tamriel au début de la campagne">
        <p>
          La paix dure depuis plusieurs décennies, mais peu de gens la croient définitive. Les villes de l’Empire réparent leurs remparts, et les familles prudentes font des réserves de farine. L’armée ne surveille plus les routes, qui sont devenues dangereuses. Les marchands paient donc leur propre escorte, et les prix grimpent.
        </p>
        <p>
          Les justiciers arrêtent des fidèles de Talos jusque dans les villages. Une simple dénonciation suffit à faire disparaître un homme, et les voisins ont appris à se méfier les uns des autres.
        </p>
        <p>
          Au nord, en Bordeciel, les dragons sont revenus il y a quelques décennies, après des milliers d’années d’absence. Plus personne ne nie leur existence, même si la plupart des gens n’en ont jamais vu.
        </p>

        <RuleBox label="Conseil" title="Relier la campagne à Skyrim">
          <p>
            La campagne commence quelques décennies après les événements du jeu Skyrim, dont plusieurs dénouements dépendent des choix du joueur. Si l’un des participants l’a terminé, sa partie peut servir de référence.
          </p>
          <p>
            Posez-lui trois questions. Qui a remporté la guerre civile en Bordeciel, la province des Nordiques ? Qu’est-il advenu de Titus Mede II, l’empereur qui avait signé la paix ? Et qu’est devenu l’Enfant de dragon, le héros qui a combattu les dragons ? Ses réponses font désormais partie de l’histoire de votre campagne.
          </p>
          <p>
            Si personne n’y a joué, considérez qu’un nouvel empereur est monté sur le trône. On le dit prudent, et il se montre rarement en public.
          </p>
        </RuleBox>
        <RuleBox label="Conseil" title="L’origine des informations">
          <p>
            Certains encadrés de ce site portent une mention qui précise d’où vient leur contenu.
          </p>
          <ul className="mb-4 list-disc space-y-2 pl-6">
            <li><strong>Canon.</strong> L’information provient des jeux vidéo.</li>
            <li><strong>Apocryphe.</strong> Elle provient d’un texte non officiel ou d’une théorie d’amateurs, et reste discutée.</li>
            <li><strong>Invention de campagne.</strong> Elle a été créée pour cette campagne et peut être modifiée librement.</li>
          </ul>
        </RuleBox>
      </BookSection>
    </BookPage>
  )
}
