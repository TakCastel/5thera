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
        eyebrow="Une campagne de jeu de rôle Elder Scrolls"
        title="Au-delà de Nirn"
        subtitle="Vous commencez en prison, comme toujours. Personne n’avait prévu jusqu’où vous iriez."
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
          Vous ne savez plus depuis combien de jours vous êtes là. La paille est humide, les chaînes sont vieilles, et le
          garde ne répond plus quand on l’appelle. Cette nuit, pour la première fois, vous entendez des pas au-dessus de vos
          têtes. Beaucoup de pas.
        </p>
      </ALire>

      <BookSection title="Où en est Tamriel">
        <p>
          La campagne se déroule quelques décennies après les événements de Skyrim, à la fin de la Quatrième Ère. L’Empire
          de Cyrodiil a survécu à la Grande Guerre, mais il a cédé des provinces, de l’argent et une bonne part de sa
          fierté. En face, le Domaine aldmeri tient l’Archipel de l’Automne, et le Thalmor, le parti qui le gouverne,
          a tout son temps.
        </p>
        <p>
          La paix tient encore. Sur les routes, on parle pourtant de convois sans pavillon, d’érudits qui disparaissent et
          de chantiers dont personne ne revient.
        </p>
      </BookSection>

      <BookSection title="Ceux qui sont déjà partis">
        <p>
          Nirn n’a jamais suffi à tout le monde. À l’Ère mérethique, les Oiseaux du soleil d’Alinor ont cherché la route
          d’Aetherius. Plus tard, sous la dynastie Reman, l’Empire a envoyé ses propres explorateurs dans le Vide : les
          Mananautes. Le voyage coûtait trop de magie, et les expéditions se sont arrêtées. Il en reste des carnets, des
          ruines, et quelques machines que personne ne sait plus lire.
        </p>
      </BookSection>

      <BookSection title="Ce qu’il vous faut">
        <p>
          Un maître du jeu, de deux à cinq joueurs, un jeu de dés (d4, d6, d8, d10 et d20). L’essentiel des règles tient en une page et un personnage se crée en un quart d’heure. La campagne compte quinze scénarios, soit une
          quinzaine de soirées.
        </p>
        <p>
          <strong>Si vous êtes joueur</strong>, arrêtez-vous aux <Link href="/regles">règles</Link>, à{' '}
          <Link href="/univers">l’univers</Link> et à la <Link href="/creation-kit">création de personnage</Link>. La partie{' '}
          « Maître du jeu » du menu dévoile toute l’intrigue.
        </p>
      </BookSection>
    </BookPage>
  )
}
