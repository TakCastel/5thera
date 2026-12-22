import type { Metadata } from 'next'
import Link from 'next/link'
import { BookPage } from '@/components/BookPage'
import { BookSection } from '@/components/BookSection'
import { Hero } from '@/components/Hero'
import { Pnj } from '@/components/Pnj'
import { RuleBox } from '@/components/RuleBox'

export const metadata: Metadata = { title: "Acte I : L'Évasion du crépuscule" }

export default function Page() {
  return (
    <BookPage>
      <Hero
        art="act-i"
        eyebrow="Acte I"
        title="L'Évasion du crépuscule"
        subtitle="Des prisonniers que personne ne devait revoir vivants."
      />

      <BookSection title="L’acte en bref">
        <p>
          Comme souvent dans les Elder Scrolls, tout commence en prison. Les PJ croupissent à Fort Brisegrès, entre
          Cyrodiil et Lenclume, chacun pour une raison que son joueur invente. Une nuit d’orage, le Thalmor attaque pour
          reprendre un dossier volé et l’homme qui l’a volé, <Pnj slug="ammar-al-rihad">Ammar al-Rihad</Pnj>. Les PJ
          s’évadent dans le désordre, passent la frontière à pied et atteignent un village où leur signalement est déjà
          affiché.
        </p>
        <p>
          L’acte se joue en trois séances d’environ trois heures. Il transforme des inconnus en groupe et leur donne un
          ennemi, la <Pnj slug="justiciar-larethil">justicière Larethil</Pnj>. Il se termine sur un choix de route, vers
          Haltevoie ou vers Sentinelle.
        </p>
      </BookSection>

      <BookSection title="Les trois scénarios">
        <p>
          <strong>
            1. <Link href="/campagne/scenarios/act-i/prison-escape">La Nuit sans témoins</Link>.
          </strong>{' '}
          S’évader avant que le fort s’écroule. Une horloge de six crans oblige à choisir : récupérer son équipement,
          prendre le dossier, sauver Ammar, dégager un blessé. On ne peut pas tout faire.
        </p>
        <p>
          <strong>
            2. <Link href="/campagne/scenarios/act-i/the-pursuit">Les Collines qui chassent</Link>.
          </strong>{' '}
          Semer les poursuivants avant l’aube. Trois routes, trois risques, et un compteur de Distance. Ceux que les PJ
          ont aidés ou humiliés au fort décident de qui leur court après.
        </p>
        <p>
          <strong>
            3. <Link href="/campagne/scenarios/act-i/the-refuge">Le Maigre Refuge</Link>.
          </strong>{' '}
          Tenir trois heures dans un village méfiant. Il faut s’y soigner, s’occuper d’un avis de recherche et obtenir le
          nom d’un contact, avant l’arrivée de trois voyageurs trop polis.
        </p>
      </BookSection>

      <BookSection title="Ce qu’il faut suivre">
        <p>Quatre réponses, à noter au fil des séances, changent la suite de la campagne :</p>
        <ul>
          <li>
            <strong>Qui a le dossier ?</strong> Il contient trois feuillets : des achats de pièces dwemers, la position
            d’une ruine appelée l’Airain creux, et un ordre signé de l’archimage Vaelion Sul. Si les PJ le perdent,{' '}
            <Pnj slug="srifa">S’rifa</Pnj> a sauvé celui de la ruine.
          </li>
          <li>
            <strong>Où est Ammar ?</strong> Avec les PJ, prisonnier de Larethil ou mort. Dans tous les cas, quelqu’un
            peut leur donner le contact de l’acte II.
          </li>
          <li>
            <strong>Qui peut les décrire ?</strong> <Pnj slug="warden-brolin">Brolin</Pnj>,{' '}
            <Pnj slug="operative-elyndor">Elyndor</Pnj> ou le jeune déserteur Fenn. Moins ils parlent, plus les PJ
            entrent en ville tranquilles.
          </li>
          <li>
            <strong>À qui doivent-ils une faveur ?</strong> S’rifa et <Pnj slug="riven-sloane">Riven Sloane</Pnj>{' '}
            tiennent leurs comptes.
          </li>
        </ul>
      </BookSection>

      <RuleBox title="Mener l’acte I" label="Conseil">
        <p>
          Les difficultés vont de 8 à 13, avec un seul test à 15, dans la cour du fort. Avec des personnages débutants,
          un combat contre deux ou trois gardes se passe bien. Contre Larethil et son escorte, il est perdu d’avance, et
          les joueurs doivent le comprendre avant de charger.
        </p>
        <p>
          Quand un test échoue, l’histoire avance quand même : cochez un cran, réclamez un prix, faites arriver
          quelqu’un. Laissez aussi un moment calme à l’aube du scénario 2. Les PJ ont besoin d’une raison de rester
          ensemble, et elle se trouve souvent dans cette conversation.
        </p>
      </RuleBox>

      <RuleBox title="Pourquoi la frontière compte" label="Canon">
        <p>
          Après la Grande Guerre, l’Empire a renoncé à Lenclume, et les Rougegardes ont repoussé le Domaine aldmeri sans
          son aide. Ni la Légion ni le Thalmor n’y sont chez eux. C’est ce qui rend la fuite possible, et ce qui oblige
          les éclaireurs du scénario 3 à se déguiser.
        </p>
      </RuleBox>
    </BookPage>
  )
}
