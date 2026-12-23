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
          Comptez un quart d’heure par personnage, et faites-le ensemble si vous le pouvez, parce que les bonnes idées viennent
          souvent des autres. L’<Link href="/creation-kit">assistant de création</Link> suit les mêmes étapes et remplit la
          fiche pour vous. Cette page s’adresse à ceux qui préfèrent le papier et à ceux qui veulent comprendre ce qu’ils
          cochent.
        </p>
      </BookSection>

      <BookSection title="1. Un peuple">
        <p>
          Commencez par décider d’où vient votre personnage. Les dix peuples de Tamriel, le continent où se passe l’histoire, sont présentés dans <Link href="/univers/cultures">Peuples et cultures</Link>, et il suffit de lire le passage de celui qui vous attire. L’assistant propose aussi des origines beaucoup plus rares. Parlez-en au MJ avant d’en choisir une. Un Dreugh, par exemple, est une créature marine à carapace. S’il entre dans une auberge, tout le monde ne parlera que de cela, et la partie en sera changée pour les autres joueurs aussi.
        </p>
        <p>
          Chaque peuple apporte un trait. Selon le cas, il vous permet de relancer un test raté une fois par séance, ou il
          ajoute +4 à un jet dans une situation précise. Recopiez-le bien en vue sur votre fiche, c’est la chose que l’on
          oublie le plus en cours de partie.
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
        <p>
          Il y a quinze compétences dans le jeu. Vous en choisissez d’abord trois dites majeures, à +4. C’est ce que votre
          personnage fait bien, et ce que les autres lui demanderont de faire. Vous en prenez ensuite trois mineures, à +2,
          qu’il a apprises en cours de route. Les neuf dernières restent à 0. Il peut toujours les tenter, sans bonus, à une
          exception près : on ne lance pas les sorts d’une école de magie que l’on a à 0.
        </p>
        <p>
          Vous pouvez piocher où vous voulez, sans vous soucier des catégories. Un érudit a le droit de savoir manier l’épée et
          un soldat de connaître un sort de soin. La liste complète, avec des exemples, est dans la page{' '}
          <Link href="/regles/mecaniques">Compétences</Link>.
        </p>
        <p>
          Votre personnage reçoit en plus, gratuitement, un domaine de Savoir à +4. C’est le sujet qu’il connaît vraiment à cause de son passé. Il peut s’agir des Dwemers, ce peuple d’ingénieurs disparu dont on fouille les ruines, des Daedra, les êtres d’Oblivion que certains appellent des démons, de la politique, du ciel et des étoiles, du commerce, de la guerre, ou d’un autre domaine que le MJ accepte.
        </p>
        <RuleBox label="Conseil" title="Deux précautions">
          <p>
            Prenez au moins une compétence pour attaquer (Combat au contact, Archerie ou Destruction) et une pour vous
            défendre (Défense ou Athlétisme). Rien ne vous y oblige, mais si vous vous en passez, prévenez les autres joueurs
            qu’ils devront vous protéger.
          </p>
          <p>
            Avant de finir, posez vos fiches les unes à côté des autres. Il faut que quelqu’un dans le groupe ait Perception,
            que quelqu’un sache parler aux gens avec Discours, et que quelqu’un puisse soigner avec Guérison. Sans cela, les
            premiers scénarios seront pénibles.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="3. Santé et Magie">
        <p>Il reste deux petits calculs à faire, et ce sont les seuls.</p>
        <ul>
          <li>
            La Santé vaut 10 + le meilleur de Défense ou d’Athlétisme. Un personnage débute donc entre 10 et 14.
          </li>
          <li>
            La Magie vaut 4 + la somme de vos écoles de magie (Destruction, Guérison, Illusion, Conjuration, Altération). Si
            vous n’en avez aucune, elle est à 0.
          </li>
        </ul>
        <p>
          Prenons un mage qui a mis ses trois majeures dans des écoles. Il compte 4, puis trois fois 4, et il commence avec 16
          points de Magie.
        </p>
      </BookSection>

      <BookSection title="4. L’équipement">
        <p>
          Choisissez une arme, une protection, puis la tenue ou les outils de votre métier. Ajoutez un objet qui ne vaut rien
          et auquel votre personnage tient beaucoup, une lettre ou un jouet par exemple. La campagne commence en prison et tout
          cela vous aura été confisqué. Notez-le soigneusement quand même, car vos affaires sont rangées quelque part dans le
          bâtiment et vous aurez l’occasion d’aller les reprendre.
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
          La campagne commence dans les cachots d’un fort. Décidez pourquoi votre personnage s’y trouve et répondez en deux ou trois phrases. Il peut être coupable, innocent, ou coupable d’autre chose que ce qu’on lui reproche. Donnez aussi un nom au MJ, celui de la personne qui l’a fait arrêter ou celui de quelqu’un qui l’attend dehors. Le MJ pourra faire apparaître cette personne plus tard dans l’histoire.
        </p>
        <p>
          Quand tout le monde a fini, faites un tour de table et répondez à voix haute à ces trois questions. Cela prend cinq
          minutes et le groupe commencera la partie en se connaissant déjà un peu.
        </p>
        <ul>
          <li>Qui, dans le groupe, connaissiez-vous déjà, même si vous ne vous êtes parlé qu’à travers le mur de la cellule ?</li>
          <li>Que ferez-vous en premier si vous sortez d’ici ?</li>
          <li>Qu’est-ce que vous refuserez toujours de faire, même pour sauver votre peau ?</li>
        </ul>
      </BookSection>

      <BookSection title="Quatre personnages prêts à jouer">
        <p>
          Si un joueur arrive en retard ou n’a pas envie de choisir, donnez-lui l’un de ces quatre profils. Il peut le jouer tel
          quel ou changer ce qui ne lui plaît pas. Il ne lui restera qu’à trouver un peuple, un nom et une raison d’être en
          prison.
        </p>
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
          Les adversaires de la campagne ont été réglés pour quatre personnages créés de cette façon. Si vous n’avez que deux ou
          trois joueurs, donnez à chacun une mineure de plus et confiez-leur un allié, qu’ils joueront à tour de rôle. À cinq,
          gardez la création telle quelle et ajoutez un garde ou un vétéran dans chaque combat.
        </p>
      </BookSection>
    </BookPage>
  )
}
