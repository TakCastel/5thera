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
          Au début, vous comptiez les jours en faisant des marques sur le mur. Puis vous avez été malade, vous en avez manqué quelques-uns, et vous avez laissé tomber. La paille est humide. On vous apporte une soupe le matin et du pain le soir, quand le gardien y pense. Vous connaissez la toux de votre voisin de cellule, mais vous ne lui avez jamais demandé son nom.
        </p>
        <p>
          Cette nuit, un orage est tombé sur les montagnes et vous n’arrivez pas à dormir. C’est pour cela que vous les entendez. Il y a des pas au-dessus de votre tête, beaucoup de pas, et ils ne ressemblent pas à ceux de la relève. Vous vous redressez dans le noir. De l’autre côté du mur, votre voisin ne tousse plus. Il écoute, lui aussi.
        </p>
      </ALire>

      <BookSection title="Où en est Tamriel">
        <p>
          L’histoire commence à la fin de la Quatrième Ère, quelques décennies après les événements de Skyrim. L’Empire de Cyrodiil a survécu à la Grande Guerre, mais pour obtenir la paix, il a dû céder des provinces et beaucoup d’argent, et ses propres sujets ne le lui ont jamais vraiment pardonné. En face, le Domaine aldmeri tient l’Archipel de l’Automne. Il est gouverné par le Thalmor, un parti de Hauts-Elfes persuadés que les autres peuples leur doivent obéissance.
        </p>
        <p>
          La paix tient encore, et la plupart des gens essaient de ne pas trop y penser. Les voyageurs racontent pourtant de drôles de choses. Des convois sans pavillon passent la nuit près des côtes, des érudits partent en voyage et n’écrivent plus à leur famille. Vos personnages en ont peut-être entendu parler, eux aussi, avant d’être arrêtés.
        </p>
      </BookSection>

      <BookSection title="Ceux qui sont déjà partis">
        <p>
          On l’oublie souvent, mais des gens de Tamriel ont déjà quitté le monde. Dans les temps les plus anciens, les Hauts-Elfes d’Alinor ont construit les Oiseaux du soleil pour chercher la route d’Aetherius, d’où vient la magie. Bien plus tard, sous la dynastie Reman, l’Empire a envoyé à son tour des explorateurs dans le Vide, et on les a appelés les Mananautes. Chaque voyage dévorait une quantité énorme de magie et l’on a fini par y renoncer. Il en reste des carnets que presque plus personne ne sait lire, et des machines dont on a oublié l’usage.
        </p>
      </BookSection>

      <BookSection title="Pour jouer">
        <p>
          Il vous faut un maître du jeu, de deux à cinq joueurs et des dés (d4, d6, d8, d10 et d20). L’essentiel des règles tient en une page, et l’on crée un personnage en un quart d’heure, même si l’on n’a jamais joué. La campagne compte quinze scénarios, ce qui représente une quinzaine de soirées.
        </p>
        <p>
          Si vous êtes joueur, vous pouvez lire les <Link href="/regles">règles</Link> et la page sur{' '}
          <Link href="/univers">l’univers</Link>, puis passer à la <Link href="/creation-kit">création de personnage</Link>. Arrêtez-vous là, s’il vous plaît : la partie « Maître du jeu » du menu raconte toute l’intrigue, et ce serait dommage de la connaître avant l’heure.
        </p>
      </BookSection>
    </BookPage>
  )
}
