import Link from 'next/link'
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
        subtitle="Ce qu’un habitant de Tamriel sait de son monde, et ce qu’il préfère ne pas savoir."
      />

      <BookSection>
        <p>
          Ces pages se lisent sans risque : elles ne dévoilent rien de la campagne. Elles donnent de quoi jouer un personnage
          qui a grandi à Tamriel, même si vous n’avez jamais touché un jeu Elder Scrolls.
        </p>
      </BookSection>

      <BookSection title="Tamriel en une minute">
        <p>
          Nirn est le monde des mortels. Tamriel est son continent le mieux connu, partagé entre neuf provinces et dix grands
          peuples : quatre peuples humains, quatre peuples elfiques si l’on compte les Orques, les Khajiits et les Argoniens.
          La magie y est courante, les dieux répondent parfois, et des ruines plus vieilles que toutes les cartes dorment sous
          les collines.
        </p>
        <p>
          Pendant des siècles, les empereurs de Cyrodiil ont gouverné presque tout le continent. Ce n’est plus vrai. La
          Quatrième Ère a commencé par la fin de leur dynastie, elle a continué par une guerre contre les Hauts-Elfes, et
          l’Empire a signé la paix à genoux.
        </p>
      </BookSection>

      <BookSection title="Aujourd’hui">
        <p>
          La campagne commence quelques décennies après le retour des dragons en Bordeciel, dans les dernières années de la
          Quatrième Ère. Voici ce que tout le monde sait :
        </p>
        <ul>
          <li>
            <strong>L’Empire</strong> tient encore Cyrodiil et garde des alliés, mais ses légions manquent d’hommes et ses
            routes de patrouilles.
          </li>
          <li>
            <strong>Le Domaine aldmeri</strong>, dirigé par le Thalmor, règne sur l’Archipel de l’Automne et Val-Boisé et pèse
            sur les royaumes khajiits. Ses justiciers circulent sur les terres impériales, traité en main.
          </li>
          <li>
            <strong>Lenclume</strong> a refusé de céder, s’est battue seule et a gagné son indépendance. On y pardonne
            lentement à l’Empire.
          </li>
          <li>
            <strong>Le culte de Talos</strong> est interdit par le traité de paix. On peut disparaître pour une amulette.
          </li>
        </ul>
        <p>
          La paix tient, sur le papier. Les marchands stockent du grain, les officiers font réparer les murs, et chacun compte
          les années qui restent.
        </p>
      </BookSection>

      <BookSection title="Trois portes d’entrée">
        <ul>
          <li>
            <Link href="/univers/geographie">Géographie</Link> : les provinces, les routes, et ce qu’on voit en levant la tête.
          </li>
          <li>
            <Link href="/univers/histoire">Histoire</Link> : une chronologie courte, des premiers Elfes à aujourd’hui.
          </li>
          <li>
            <Link href="/univers/cultures">Peuples et cultures</Link> : les dix peuples jouables, les institutions et les
            croyances.
          </li>
        </ul>
      </BookSection>

      <RuleBox label="Conseil" title="À décider à votre table">
        <p>
          Les jeux laissent plusieurs histoires ouvertes : l’issue de la guerre civile de Bordeciel, le sort de l’empereur
          Titus Mede II, ce qu’est devenu l’Enfant de dragon. Si l’un de vous y a joué, demandez-lui sa version et adoptez-la.
          Sinon, la campagne part du plus simple : un nouveau souverain occupe le trône, il est prudent, et personne ne le
          voit beaucoup.
        </p>
      </RuleBox>

      <RuleBox label="Conseil" title="Canon, apocryphe, invention">
        <p>
          Quand la différence compte, un encadré la signale. <strong>Canon</strong> : cela vient des jeux.{' '}
          <strong>Apocryphe</strong> : cela vient de textes officieux ou de passionnés, et Tamriel n’est pas d’accord sur le
          sujet. <strong>Invention de campagne</strong> : c’est à nous, changez-le si vous voulez.
        </p>
      </RuleBox>
    </BookPage>
  )
}
