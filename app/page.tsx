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
          Au début, vous comptiez les jours en faisant des marques sur le mur. Puis vous avez été malade, vous en avez raté
          quelques-uns, et vous avez laissé tomber. On vous donne une soupe le matin et du pain le soir, quand le gardien y
          pense. Votre voisin de cellule tousse. Vous ne lui avez jamais demandé son nom.
        </p>
        <p>
          Il pleut depuis ce soir et l’eau coule dans les murs. Vous n’arrivez pas à dormir. Au-dessus de vous, des gens
          marchent. À force, vous connaissez le pas de tous les gardes, et ce ne sont pas eux. Vous vous redressez dans le
          noir. Votre voisin ne tousse plus. Il écoute, lui aussi.
        </p>
      </ALire>

      <BookSection title="L’essentiel">
        <p>
          « Au-delà de Nirn » est une campagne de jeu de rôle dans le monde des jeux vidéo The Elder Scrolls, celui de Skyrim.
          Elle se joue à plusieurs, sur une quinzaine de soirées. Pas besoin de connaître les jeux.
        </p>
        <p>
          Vos personnages s’évadent de prison une nuit où le fort est attaqué. Ils ont vu ce qu’ils n’auraient pas dû voir. Leur
          fuite les mènera dans des villages perdus, des ruines pleines de machines, un palais, une guerre, et pour finir sur la
          lune.
        </p>
      </BookSection>

      <BookSection title="Où en est Tamriel">
        <p>
          L’histoire commence quelques décennies après celle que raconte le jeu Skyrim, à la fin d’une époque qu’on appelle la Quatrième Ère. Deux puissances se partagent une bonne partie du continent et se détestent. La première est l’Empire, dirigé par les humains depuis la province de Cyrodiil. La seconde est le Domaine aldmeri, le royaume des Hauts-Elfes, installé sur les îles de l’Archipel de l’Automne. Il est gouverné par le Thalmor, un parti persuadé que les elfes sont supérieurs aux autres peuples et doivent leur commander.
        </p>
        <p>
          Elles se sont affrontées pendant la Grande Guerre, du temps de vos grands-parents. L’Empire a survécu, mais pour obtenir la paix, il a dû céder des territoires et accepter des conditions humiliantes. Ses propres sujets ne le lui ont jamais vraiment pardonné.
        </p>
        <p>
          Cette paix tient encore, et la plupart des gens essaient de ne pas trop y penser. Les voyageurs racontent pourtant de drôles de choses. Des navires sans pavillon longent les côtes la nuit, et des savants partent en voyage puis cessent d’écrire à leur famille. Personne ne sait qui est derrière tout cela. Vos personnages en ont peut-être entendu parler, eux aussi, avant d’être arrêtés.
        </p>
      </BookSection>

      <BookSection title="Ceux qui sont déjà partis">
        <p>
          Dans cet univers, on peut quitter le monde. Autour de Nirn s’étend le Vide, l’équivalent de notre espace, et plus loin encore se trouve Aetherius, le royaume d’où vient toute la magie. On l’oublie souvent, mais des gens de Tamriel ont déjà fait le voyage.
        </p>
        <p>
          Dans les temps les plus anciens, les Hauts-Elfes ont construit des vaisseaux magiques, les Oiseaux du soleil, pour chercher la route d’Aetherius. Bien plus tard, il y a plus de mille ans, l’Empire a envoyé à son tour des explorateurs dans le Vide. On les a appelés les Mananautes. Chaque voyage dévorait une quantité énorme de magie et l’on a fini par y renoncer. Il reste de cette époque des carnets que presque plus personne ne sait lire, et des machines dont on a oublié l’usage.
        </p>
      </BookSection>

      <BookSection title="Pour jouer">
        <p>
          Il vous faut de deux à cinq joueurs, qui incarnent chacun un personnage, et un maître du jeu (le MJ), qui raconte l’histoire et joue tous les autres. Prévoyez aussi des dés à quatre, six, huit, dix et vingt faces, qu’on appelle d4, d6, d8, d10 et d20. L’essentiel des règles tient en une page, et l’on crée un personnage en un quart d’heure, même si l’on n’a jamais joué. La campagne est découpée en quinze scénarios, c’est-à-dire quinze épisodes, qui durent de trois à cinq heures chacun.
        </p>
        <p>
          Si vous êtes joueur, vous pouvez lire les <Link href="/regles">règles</Link> et la page sur{' '}
          <Link href="/univers">l’univers</Link>, puis passer à la <Link href="/creation-kit">création de personnage</Link>. Arrêtez-vous là, s’il vous plaît : la partie « Maître du jeu » du menu raconte toute l’intrigue, et ce serait dommage de la connaître avant l’heure.
        </p>
      </BookSection>
    </BookPage>
  )
}
