import Link from 'next/link'
import { ALire } from '@/components/ALire'
import { BookPage } from '@/components/BookPage'
import { BookSection } from '@/components/BookSection'
import { Hero } from '@/components/Hero'

import { RuleBox } from '@/components/RuleBox'
import { SCENARIOS, getAct, scenarioHref } from '@/lib/scenarios'

export const metadata = { title: "Acte III. L'Ombre du Numidium" }

const RESUMES: Record<string, string> = {
  'act-iii/the-weight-of-thrones':
    'À la Cité impériale, cinq commanditaires se disputent la découverte des PJ. Le groupe négocie, ment ou refuse, puis choisit et baptise son bastion.',
  'act-iii/storm-over-cyrodiil':
    'La flotte aldmeri attaque Anvil. Il faut tenir la porte ou saboter les balistes, puis trancher entre une caisse d’éthérium et quarante civils.',
  'act-iii/the-rumor-of-walk-brass':
    'Les PJ vivent la même nuit de deux façons. Trois témoins leur apprennent ce qui arrête le colosse, et leurs alliés réclament déjà leur part.',
  'act-iii/dawn-of-cyrodiil':
    'Trois pièces manquent au vaisseau et la nouvelle lune approche. Au chantier, quelqu’un corrige le travail des autres.',
  'act-iii/course-to-the-stars':
    'Le navire décolle au-dessus d’un pays en guerre. Le Vide est habité, et quelqu’un y a remarqué l’équipage.'
}

export default function Page() {
  const act = getAct('act-iii')!
  return (
    <BookPage>
      <Hero art="act-iii" eyebrow={`Acte ${act.roman}`} title={act.title} subtitle={act.pitch} />
      <p className="gm-note">Réservé au maître du jeu. Cinq scénarios, soit cinq ou six séances.</p>

      <BookSection title="Ce qui se joue">
        <p>
          Les PJ savent maintenant que le Thalmor bâtit quelque chose sur la côte d’Alinor. Ils possèdent de quoi le
          devancer : les plans dwemers d’un vaisseau capable de traverser le Vide. Dans cet acte, ils cherchent des alliés,
          entrent dans une guerre et découvrent la nature du chantier ennemi. Le Domaine aldmeri a réassemblé le Numidium,
          le géant de laiton dont Tiber Septim s’est servi pour conquérir Tamriel. On ne peut pas le vaincre par les armes. À
          la fin de l’acte, le groupe quitte Nirn pour chercher sur Masser de quoi l’arrêter.
        </p>
        <ALire>
          <p>
            Depuis votre évasion, des gens puissants ont voulu vous faire taire. Aujourd’hui, d’autres gens puissants veulent
            vous entendre. Ils vous offrent un siège, du vin et une plume pour signer. Par la fenêtre, on voit partir des
            messagers au galop.
          </p>
        </ALire>
      </BookSection>

      <section className="mb-12">
        <h2 className="book-section-title">Les cinq scénarios</h2>
        <ul className="entry-list">
          {SCENARIOS.filter((s) => s.act === 'act-iii').map((s) => (
            <li key={s.id}>
              <Link href={scenarioHref(s.id)}>
                <span className="num">{s.num}</span>
                <span>
                  <b>{s.title}</b>
                  <small>{RESUMES[s.id]}</small>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <BookSection title="Mener l’acte">
        <p>
          <strong>Les alliances d’abord.</strong> Tenez une feuille par commanditaire : ce qu’il a donné, ce qu’on lui a
          promis, la ligne rouge à ne pas franchir. Ces notes serviront jusqu’au dernier scénario de la campagne.
        </p>
        <p>
          <strong>Le bastion est la maison des PJ.</strong> Ils le choisissent au scénario 8 et y reviennent au 10 et au 11.
          Donnez-lui un cuisinier, une porte qui grince et un endroit où dormir mal. Quand le saboteur s’y glissera, les
          joueurs se sentiront volés.
        </p>
        <p>
          <strong>Deux éthériums, deux usages.</strong> Le fragment de l’Airain creux est la clé du Pylône d’Aetherius. La
          pierre récupérée à Anvil est le cœur du vaisseau. Si les joueurs les confondent, faites-les chanter en
          harmonie : la clé répond au cœur, une note plus haut.
        </p>
        <p>
          <strong>Le colosse reste loin.</strong> Au scénario 8, c’est un bras aperçu dans la brume. Il n’apparaît pas à la
          bataille du 9. Au 10, on voit un genou, puis ses conséquences. Montrez peu et laissez les témoins se contredire.
        </p>
        
        <RuleBox title="Les compteurs de l’acte" label="Règle">
          <ul>
            <li>
              <strong>Avaries.</strong> Travailler sans commanditaire, repêcher une pierre fêlée ou laisser faire le saboteur
              abîme le vaisseau. Chaque avarie retire 1 à sa Coque, qui part de 6 et ne descend pas sous 2 avant le décollage.
            </li>
            <li>
              <strong>Horloge de la nouvelle lune.</strong> Huit cases à partir du scénario 10, neuf si les PJ ont gardé la dépêche de Livia. Quand elle est pleine, le vaisseau part sous les tirs du Domaine, avec une avarie, sauf si une attaque sur Alinor a fait diversion.
            </li>
            <li>
              <strong>Difficultés.</strong> Les DD vont de 12 à 17. Les compétences peuvent monter jusqu’à 8. En fin d’acte,
              chaque PJ gagne un +1 de plus.
            </li>
          </ul>
        </RuleBox>
      </BookSection>

      <BookSection title="Ce qui passe à l’acte IV">
        <p>
          Avant le décollage, faites le point avec la table : l’état du vaisseau, les alliés à bord, les promesses faites au
          sujet de la Clé du Treillis, les gens laissés derrière. Demandez à chaque joueur ce que son personnage regarde en
          dernier sur Nirn. Vous en aurez besoin là-haut.
        </p>
      </BookSection>
    </BookPage>
  )
}
