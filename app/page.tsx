import Link from 'next/link'
import { ALire } from '@/components/ALire'
import { BookPage } from '@/components/BookPage'
import { BookSection } from '@/components/BookSection'
import { Hero } from '@/components/Hero'

export default function Page() {
  return (
    <BookPage>
      <Hero
        tall
        art="home"
        eyebrow="Jeu de rôle dans l’univers des Elder Scrolls"
        title="Au-delà de Nirn"
        subtitle="Une campagne qui commence au fond d’une prison et qui vous emmènera très loin de chez vous."
      />

      <div className="mb-10 flex flex-wrap gap-3">
        <Link href="/creation-kit" className="ui-button ui-button--primary">
          Créer un personnage
        </Link>
        <Link href="/regles" className="ui-button">
          Lire les règles
        </Link>
        <Link href="/campagne" className="ui-button">
          Je suis le MJ
        </Link>
      </div>

      <ALire>
        <p>
          Au début, vous comptiez les jours en faisant des marques sur le mur. Puis vous avez été malade, vous en avez
          raté quelques-uns, et vous avez laissé tomber. On vous donne une soupe le matin et du pain le soir, quand le
          gardien y pense. Votre voisin de cellule tousse. Vous ne lui avez jamais demandé son nom.
        </p>
        <p>
          Il pleut depuis ce soir et l’eau coule dans les murs. Vous n’arrivez pas à dormir. Au-dessus de vous, des gens
          marchent. À force, vous connaissez le pas de tous les gardes, et ce ne sont pas eux. Vous vous redressez dans
          le noir. Votre voisin ne tousse plus. Il écoute, lui aussi.
        </p>
      </ALire>

      <BookSection title="L’essentiel">
        <p>
          « Au-delà de Nirn » est une campagne de jeu de rôle dans le monde des jeux vidéo The Elder Scrolls, celui de
          Skyrim. Elle se joue à plusieurs, sur une quinzaine de soirées. Pas besoin de connaître les jeux.
        </p>
        <p>
          Vos personnages s’évadent de prison la nuit où leur fort est attaqué, et ils voient des choses qu’ils
          n’auraient pas dû voir. Leur fuite les mènera dans des villages perdus, des ruines pleines de machines, un
          palais, une guerre, et pour finir sur la lune.
        </p>
      </BookSection>

      <BookSection title="Où en est Tamriel">
        <p>
          Tamriel est le continent où vous êtes né. Deux grandes puissances s’y détestent. L’Empire des humains gouverne
          depuis Cyrodiil, la province du centre. Le Domaine aldmeri, le royaume des Hauts-Elfes, règne depuis ses îles
          du sud-ouest. Un parti y commande, le Thalmor, et il est persuadé que les elfes doivent diriger le monde.
        </p>
        <p>
          Du temps de vos grands-parents, ils se sont fait la guerre. L’Empire a tenu bon, mais il n’en pouvait plus et
          il a signé une paix honteuse. Il a cédé des terres et interdit à son peuple de prier Talos, son dieu préféré.
          Dans les villages, des gens le prient encore, volets fermés.
        </p>
        <p>
          Cette paix dure toujours. Le soir, à l’auberge, on raconte quand même de drôles de choses. Un pêcheur a vu
          passer des navires sans pavillon. Un savant est parti en voyage au printemps et sa femme attend toujours une
          lettre. Tout le monde a sa petite idée, et personne ne sait rien.
        </p>
      </BookSection>

      <BookSection title="Ceux qui sont déjà partis">
        <p>
          Dans cet univers, on peut quitter le monde. Le vôtre s’appelle Nirn, et tout autour s’étend le Vide, un grand
          espace noir. Très loin derrière brille Aetherius, le pays de lumière d’où vient la magie. Des gens ont déjà
          tenté le voyage.
        </p>
        <p>
          Les ancêtres des elfes sont partis les premiers, à bord de vaisseaux magiques, les Oiseaux du soleil. Bien
          plus tard, l’Empire a envoyé ses propres explorateurs, les Mananautes. Chaque départ engloutissait des
          montagnes de magie, et un jour on a arrêté.
        </p>
        <p>
          De ces voyages, il reste des carnets que presque plus personne ne sait lire, et des machines dont on a oublié
          l’usage. Un aubergiste d’Anvil en a une chez lui. Il y accroche les manteaux.
        </p>
      </BookSection>

      <BookSection title="Pour jouer">
        <p>
          Réunissez de deux à cinq joueurs, avec un personnage chacun. Il faut une personne de plus pour raconter
          l’histoire et jouer tous les autres rôles. On l’appelle le maître du jeu, ou MJ.
        </p>
        <p>
          Prévoyez aussi des dés à quatre, six, huit, dix et vingt faces. On les appelle d4, d6, d8, d10 et d20.
          L’essentiel des règles tient sur une page et un personnage se crée en un quart d’heure, même la première fois.
        </p>
        <p>
          La campagne compte quinze scénarios. Un scénario se joue en trois à cinq heures, une bonne soirée.
        </p>
        <p>
          Vous êtes joueur ? Lisez les <Link href="/regles">règles</Link>, faites un tour dans{' '}
          <Link href="/univers">l’univers</Link>, puis passez à la{' '}
          <Link href="/creation-kit">création de personnage</Link>. N’ouvrez pas la partie « Maître du jeu » du menu. Elle
          raconte toute l’histoire, et vous vous gâcheriez la surprise.
        </p>
      </BookSection>
    </BookPage>
  )
}
