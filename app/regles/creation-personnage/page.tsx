import Link from 'next/link'
import { BookHeading } from '@/components/BookHeading'
import { BookPage } from '@/components/BookPage'
import { BookSection } from '@/components/BookSection'
import { RuleBox } from '@/components/RuleBox'
import { RACES } from '@/lib/character-creation'

export const metadata = { title: 'Création de personnage' }

export default function Page() {
  return (
    <BookPage>
      <h1 className="page-title">Création de personnage</h1>

      <BookSection>
        <p>
          Comptez un quart d’heure. L’<Link href="/creation-kit">assistant de création</Link> suit les mêmes étapes et remplit la
          fiche ; cette page sert à le faire sur papier, ou à comprendre ce que vous cochez.
        </p>
      </BookSection>

      <BookSection title="1. Un peuple">
        <p>
          Choisissez d’où vient votre personnage. Les dix peuples de Tamriel sont présentés dans{' '}
          <Link href="/univers/cultures">Peuples et cultures</Link>. L’assistant propose aussi des origines beaucoup plus
          rares ; parlez-en au MJ avant de les prendre, car un Dreugh ne passe pas inaperçu dans une auberge.
        </p>
        <p>
          Chaque peuple donne un trait. Selon le cas, il permet de relancer un test raté une fois par séance, ou d’ajouter +4 à
          un jet dans une situation précise.
        </p>
        <div className="table-wrap">
          <table className="stat-table">
            <thead>
              <tr>
                <th>Peuple</th>
                <th>Trait</th>
              </tr>
            </thead>
            <tbody>
              {RACES.filter((r) => r.category === 'tamriel').map((r) => (
                <tr key={r.id}>
                  <td>
                    <strong>{r.name}</strong>
                  </td>
                  <td>
                    {r.trait.name} : {r.trait.rule}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </BookSection>

      <BookSection title="2. Six compétences et un Savoir">
        <ul>
          <li>
            <strong>Trois majeures à +4 :</strong> ce que votre personnage fait bien, et que les autres lui demanderont.
          </li>
          <li>
            <strong>Trois mineures à +2 :</strong> ce qu’il a appris en route.
          </li>
          <li>
            <strong>Les neuf autres à 0 :</strong> il peut toujours essayer, sans bonus. Seule exception : à 0 dans une école, on ne lance pas ses sorts.
          </li>
          <li>
            <strong>Un domaine de Savoir à +4, gratuit :</strong> les Dwemers, la politique, les Daedra, le ciel et les
            étoiles, le commerce, la guerre, ou un autre domaine accepté par le MJ. Il découle de son passé.
          </li>
        </ul>
        <p>
          On mélange les catégories comme on veut. Un érudit peut manier l’épée et un soldat connaître un sort de soin. La
          liste complète est dans la page <Link href="/regles/mecaniques">Compétences</Link>.
        </p>
        <RuleBox label="Conseil" title="Deux précautions">
          <p>
            Prenez au moins une compétence pour attaquer (Combat au contact, Archerie ou Destruction) et une pour vous
            défendre (Défense ou Athlétisme). On peut s’en passer si le groupe vous protège, à condition de le savoir.
          </p>
          <p>
            Avant de finir, comparez vos fiches. Un groupe où personne n’a Perception, Discours ou Guérison le regrettera
            assez vite.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="3. Santé et Magie">
        <ul>
          <li>
            <strong>Santé :</strong> 10 + le meilleur de Défense ou d’Athlétisme. Un personnage débute donc entre 10 et 14.
          </li>
          <li>
            <strong>Magie :</strong> 4 + la somme de vos écoles de magie (Destruction, Guérison, Illusion, Conjuration,
            Altération). Si vous n’en avez aucune, votre Magie est à 0.
          </li>
        </ul>
        <p>Trois écoles en majeures donnent par exemple 4 + 4 + 4 + 4, soit 16 points de Magie.</p>
      </BookSection>

      <BookSection title="4. L’équipement">
        <p>
          Choisissez une arme, une protection, la tenue ou les outils de votre métier, et un objet sans valeur auquel vous
          tenez. La campagne commence en prison : tout cela vous a été confisqué. Notez-le quand même, vos affaires ne sont
          pas loin.
        </p>
        <div className="table-wrap">
          <table className="stat-table">
            <thead>
              <tr>
                <th>Équipement</th>
                <th>Effet</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Arme légère (dague, gourdin)</td>
                <td>1d6 de dégâts</td>
              </tr>
              <tr>
                <td>Arme à une main, arc ou arbalète</td>
                <td>1d8 de dégâts</td>
              </tr>
              <tr>
                <td>Arme à deux mains</td>
                <td>1d10 de dégâts</td>
              </tr>
              <tr>
                <td>Armure légère</td>
                <td>1 dégât de moins par coup reçu</td>
              </tr>
              <tr>
                <td>Armure lourde</td>
                <td>
                  2 dégâts de moins par coup reçu, -2 en Furtivité ; si Défense est à 0, aussi -2 en Athlétisme et en magie
                </td>
              </tr>
              <tr>
                <td>Bouclier</td>
                <td>+1 en Défense</td>
              </tr>
            </tbody>
          </table>
        </div>
      </BookSection>

      <BookSection title="5. Pourquoi êtes-vous en prison ?">
        <p>
          Répondez en deux ou trois phrases. Vous pouvez être coupable, innocent, ou coupable d’autre chose. Le MJ a surtout
          besoin d’un nom : celui de la personne qui vous a fait arrêter, ou de celle qui vous attend dehors.
        </p>
        <p>Puis répondez à trois questions à voix haute, devant les autres joueurs :</p>
        <ul>
          <li>Qui, dans le groupe, connaissiez-vous déjà, ne serait-ce que par le mur de la cellule ?</li>
          <li>Que ferez-vous en premier si vous sortez ?</li>
          <li>Qu’est-ce que vous refuserez toujours de faire, même pour sauver votre peau ?</li>
        </ul>
      </BookSection>

      <BookSection title="Quatre personnages prêts à jouer">
        <p>Reprenez-les tels quels ou changez une ligne.</p>
        <div className="table-wrap">
          <table className="stat-table">
            <thead>
              <tr>
                <th>Profil</th>
                <th>Majeures (+4)</th>
                <th>Mineures (+2)</th>
                <th>Santé</th>
                <th>Magie</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <strong>Guerrier</strong>
                  <small>Savoir : guerre</small>
                </td>
                <td>Combat au contact, Défense, Athlétisme</td>
                <td>Survie, Perception, Archerie</td>
                <td>14</td>
                <td>0</td>
              </tr>
              <tr>
                <td>
                  <strong>Voleur</strong>
                  <small>Savoir : commerce</small>
                </td>
                <td>Furtivité, Crochetage, Combat au contact</td>
                <td>Vol à la tire, Perception, Athlétisme</td>
                <td>12</td>
                <td>0</td>
              </tr>
              <tr>
                <td>
                  <strong>Mage</strong>
                  <small>Savoir : Dwemers</small>
                </td>
                <td>Destruction, Guérison, Altération</td>
                <td>Conjuration, Discours, Perception</td>
                <td>10</td>
                <td>18</td>
              </tr>
              <tr>
                <td>
                  <strong>Négociateur</strong>
                  <small>Savoir : politique</small>
                </td>
                <td>Discours, Perception, Illusion</td>
                <td>Défense, Vol à la tire, Guérison</td>
                <td>12</td>
                <td>10</td>
              </tr>
            </tbody>
          </table>
        </div>
      </BookSection>

      <BookSection title="Pour le MJ">
        <BookHeading>Régler la puissance de départ</BookHeading>
        <p>
          Les adversaires de la campagne sont calibrés pour quatre personnages créés ainsi. Avec deux ou trois joueurs,
          donnez à chacun une mineure de plus et confiez-leur un allié. À cinq, gardez la création telle quelle et ajoutez un garde ou un vétéran par combat.
        </p>
      </BookSection>
    </BookPage>
  )
}
