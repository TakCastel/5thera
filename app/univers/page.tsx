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
          La campagne se déroule sur Tamriel, le continent des jeux vidéo The Elder Scrolls. Il s’étend des montagnes enneigées du nord aux jungles du sud et compte neuf grandes régions, les provinces. Le monde entier, avec ses mers et ses autres continents, porte le nom de Nirn.
        </p>
        <p>
          Cette page réunit ce que sait un habitant ordinaire de Tamriel, et donc ce que savent les personnages au début de l’aventure. Trois autres pages la complètent. <Link href="/univers/geographie">Géographie</Link> décrit les provinces et le ciel, <Link href="/univers/histoire">Histoire</Link> retrace les événements qui ont formé le monde actuel, et <Link href="/univers/cultures">Peuples et cultures</Link> présente les dix peuples que les joueurs peuvent incarner. Aucune ne révèle l’intrigue de la campagne.
        </p>
      </BookSection>

      <BookSection title="La vie à Tamriel">
        <p>
          La vie quotidienne ressemble à celle de l’Europe médiévale. Les voyageurs se déplacent à pied, à cheval ou en bateau, une lettre met des semaines à parvenir à son destinataire et les villes ferment leurs portes à la tombée de la nuit.
        </p>
        <BookHeading>Les peuples</BookHeading>
        <p>
          Dix grands peuples se partagent le continent. Quatre sont humains et quatre sont elfes. Les deux derniers sont les Khajiits, des hommes-chats, et les Argoniens, des hommes-lézards capables de respirer sous l’eau. Tous se côtoient dans les grands ports, alors que certains villages de montagne n’ont jamais vu passer un Argonien.
        </p>
        <BookHeading>La magie</BookHeading>
        <p>
          La magie est connue de tous, mais peu de gens la pratiquent, car son apprentissage demande des années. Les guérisseurs des temples referment les plaies par imposition des mains. Sur un champ de bataille, un seul mage peut brûler une rangée de soldats. Cette puissance vaut à tous les lanceurs de sorts, guérisseurs compris, la méfiance d’une partie de la population.
        </p>
        <BookHeading>Les dieux</BookHeading>
        <p>
          L’existence des dieux ne fait aucun doute. Ils sont honorés dans les temples et répondent parfois aux prières. Les Princes daedriques, des êtres presque aussi puissants, règnent sur un monde voisin appelé Oblivion. Ils répondent plus volontiers que les dieux, mais exigent toujours une contrepartie, et leurs fidèles pratiquent leur culte en secret dans la plupart des provinces.
        </p>
      </BookSection>

      <BookSection title="Les ruines des Dwemers">
        <p>
          Plusieurs civilisations ont précédé les royaumes actuels. La plus énigmatique est celle des Dwemers, un peuple d’elfes ingénieurs qui bâtissait ses villes sous les montagnes et les peuplait d’automates. Il y a des milliers d’années, tous les Dwemers ont disparu au même instant. Aucun corps n’a été retrouvé, et aucune explication ne fait l’unanimité.
        </p>
        <p>
          Leurs machines fonctionnent encore. Les salles restent éclairées, et des gardiens de métal y poursuivent leurs rondes. Le métal dwemer, que personne ne sait plus produire, se vend assez cher pour attirer des pillards dans ces ruines. Beaucoup n’en reviennent pas.
        </p>
      </BookSection>

      <BookSection title="Les puissances en présence">
        <BookHeading>L’Empire</BookHeading>
        <p>
          L’Empire est dirigé par les Impériaux, un peuple humain établi en Cyrodiil, la province centrale. Il a gouverné presque tout le continent pendant des siècles. Ses routes, ses forts et sa monnaie sont encore en usage partout. Après l’extinction de la famille impériale, les provinces ont fait sécession l’une après l’autre, et l’empereur actuel ne règne plus que sur un tiers du continent.
        </p>
        <BookHeading>Le Domaine aldmeri</BookHeading>
        <p>
          Au sud-ouest s’étend le Domaine aldmeri, le royaume des Hauts-Elfes. Il est gouverné par le Thalmor, une faction qui accuse les humains d’avoir volé le monde aux elfes et entend le leur reprendre. Il y a une soixantaine d’années, ses armées ont envahi l’Empire et l’ont presque détruit. Ce conflit est resté dans les mémoires sous le nom de Grande Guerre.
        </p>
        <BookHeading>Le Traité de l’Or Blanc</BookHeading>
        <p>
          Pour obtenir la paix, l’empereur a accepté les conditions du Thalmor. Le Traité de l’Or Blanc interdit le culte de Talos, l’empereur qui avait uni Tamriel et que les humains ont adoré comme un dieu après sa mort. Ses statues ont été retirées des temples. De nombreuses familles ont enterré la leur et continuent de le prier en secret.
        </p>
        <p>
          Le traité autorise aussi le Thalmor à envoyer dans l’Empire ses propres soldats, les justiciers, pour rechercher les fidèles de Talos. Ils interrogent les habitants et procèdent à des arrestations. Les gardes impériaux ont l’ordre de les laisser faire.
        </p>
        <BookHeading>Les provinces indépendantes</BookHeading>
        <p>
          L’Empire a également cédé au Domaine une partie de Lenclume, la province désertique de l’ouest, sans consulter les Rougegardes qui l’habitent. Ceux-ci ont quitté l’Empire et chassé seuls les Hauts-Elfes. Les soldats impériaux y sont encore très mal reçus. Morrowind, le pays des Elfes noirs, et le Marais noir, celui des Argoniens, se gouvernent eux aussi sans l’Empire ni le Domaine.
        </p>
      </BookSection>

      <BookSection title="Tamriel au début de la campagne">
        <p>
          La paix dure depuis plusieurs décennies, mais peu de gens la croient définitive. Les villes de l’Empire réparent leurs remparts, et leurs habitants constituent des réserves de farine. Les routes, autrefois surveillées par l’armée, sont devenues dangereuses. Les marchands doivent payer leur propre escorte, et les prix augmentent en conséquence.
        </p>
        <p>
          Les arrestations de fidèles de Talos se poursuivent jusque dans les villages. Une dénonciation suffit à faire disparaître un homme, et les voisins apprennent à se méfier les uns des autres.
        </p>
        <p>
          Au nord, en Bordeciel, les dragons sont revenus il y a quelques décennies, après des milliers d’années d’absence. Leur existence n’est plus contestée, même si la plupart des gens n’en ont jamais vu.
        </p>

        <RuleBox label="Conseil" title="Relier la campagne à Skyrim">
          <p>
            La campagne commence quelques décennies après les événements du jeu Skyrim, dont plusieurs dénouements dépendent des choix du joueur. Si l’un des participants l’a terminé, sa partie peut servir de référence.
          </p>
          <p>
            Demandez-lui qui a remporté la guerre civile en Bordeciel, la province des Nordiques, ce qu’il est advenu de Titus Mede II, l’empereur qui avait signé la paix, et ce qu’est devenu l’Enfant de dragon, le héros qui a combattu les dragons. Ses réponses font partie de l’histoire de votre campagne.
          </p>
          <p>
            Si personne n’y a joué, considérez qu’un nouvel empereur est monté sur le trône. Il passe pour un homme prudent et se montre rarement en public.
          </p>
        </RuleBox>
        <RuleBox label="Conseil" title="L’origine des informations">
          <p>
            Certains encadrés de ce site portent une mention qui précise la source de leur contenu.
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
