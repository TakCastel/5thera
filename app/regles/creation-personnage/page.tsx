import Link from 'next/link'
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
          Comptez un quart d’heure pour un personnage, et une demi-heure si vous les créez tous ensemble autour de la table. C’est mieux ensemble, on se donne des idées et on rigole.
        </p>
        <p>
          L’<Link href="/creation-kit">assistant de création</Link> suit les mêmes étapes et remplit la fiche pour vous. Si vous préférez le papier et le crayon, restez ici. Dans les deux cas, lisez d’abord <Link href="/regles">les règles</Link>, elles tiennent en une page.
        </p>
      </BookSection>

      <BookSection title="1. Un peuple">
        <p>
          L’histoire se passe en Tamriel, un continent où vivent dix grands peuples. Choisissez celui de votre personnage dans le tableau. La page <Link href="/univers/cultures">Peuples et cultures</Link> les présente un par un.
        </p>
        <p>
          Chaque peuple a un trait. Certains vous laissent relancer un jet raté une fois par séance, d’autres ajoutent +4 dans une situation précise. Un Khajiit a +4 en Perception dans le noir, alors c’est lui qui passe devant dans la cave. Notez votre trait en gros sur la fiche, on l’oublie facilement en jouant.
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
        <p>
          L’assistant propose aussi des origines très rares. Parlez-en au MJ avant d’en prendre une. Un Dreugh, par exemple, est une créature marine à carapace. Quand il entre dans une auberge, toute la salle se retourne, et vos amis devront vivre avec ça.
        </p>
      </BookSection>

      <BookSection title="2. Six compétences et un Savoir">
        <p>
          Ouvrez la page <Link href="/regles/mecaniques">Compétences</Link>, elle en donne la liste avec des exemples. Prenez-en trois majeures, à +4 : votre personnage est vraiment bon dans celles-là et les autres compteront sur lui. Prenez-en ensuite trois mineures, à +2, qu’il a apprises en chemin.
        </p>
        <p>
          Les neuf autres restent à 0. Vous pourrez quand même les tenter, sans bonus. La magie est la seule exception. Ses cinq écoles sont des compétences comme les autres, mais à 0 dans une école, on ne lance aucun de ses sorts.
        </p>
        <p>
          Mélangez comme vous voulez. Un érudit peut savoir se battre à l’épée, et un vieux soldat connaître un sort de soin.
        </p>
        <p>
          En plus de ces six compétences, votre personnage a un domaine de Savoir à +4. S’il a grandi dans la boutique de sa mère, prenez le commerce, il verra tout de suite qu’un bijou est faux. Les autres domaines sont dans la même page, et vous pouvez en inventer un si le MJ est d’accord.
        </p>
        <RuleBox label="Conseil" title="Les trous à éviter">
          <p>
            Prenez de quoi attaquer (Combat au contact, Archerie ou Destruction) et de quoi vous défendre (Défense ou Athlétisme). Si vous choisissez de vous en passer, prévenez les autres, ils devront vous protéger.
          </p>
          <p>
            Avant de finir, posez vos fiches côte à côte. Il faut au moins une Perception dans le groupe, quelqu’un qui sait parler avec Discours et quelqu’un qui soigne avec Guérison. Sinon, les premiers scénarios seront pénibles.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="3. Santé et Magie">
        <p>
          La Santé dit combien de coups vous encaissez, et la Magie combien de sorts vous pouvez lancer. Calculez les deux et notez-les, ce sont vos maximums.
        </p>
        <ul>
          <li><strong>La Santé</strong> vaut 10 + votre niveau en Défense ou en Athlétisme, le plus haut des deux. Une guerrière qui a +4 en Défense et +2 en Athlétisme commence à 14. Si vous n’avez ni l’une ni l’autre, vous commencez à 10.</li>
          <li><strong>La Magie</strong> vaut 4 + le total de vos écoles de magie, qui sont Destruction, Guérison, Illusion, Conjuration et Altération. Un mage qui en a trois à +4 commence à 16. Si vous n’avez aucune école, votre Magie est à 0.</li>
        </ul>
      </BookSection>

      <BookSection title="4. L’équipement">
        <p>
          Choisissez une arme, une armure si vous en voulez une, et les outils de votre métier. Ajoutez un objet sans valeur auquel votre personnage tient beaucoup, comme une lettre ou un jouet d’enfant.
        </p>
        <p>
          La campagne commence en prison et les gardes vous ont tout pris. Notez vos affaires quand même. Elles sont rangées quelque part dans le bâtiment, et vous pourrez aller les chercher.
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
                  2 dégâts de moins par coup reçu, mais -2 en Furtivité et on ne peut plus esquiver avec Athlétisme. Si votre Défense est à 0, vous avez aussi -2 en Athlétisme et en magie
                </td>
              </tr>
              <tr>
                <td>Bouclier</td>
                <td>+1 à vos tests de Défense, et une main occupée</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          Les armures ont l’air intéressantes, mais pensez aux voyages. Traverser un camp endormi en cotte de plates reste une mauvaise idée.
        </p>
      </BookSection>

      <BookSection title="5. Pourquoi êtes-vous en prison ?">
        <p>
          Au début de l’histoire, votre personnage est au cachot. Racontez pourquoi en deux ou trois phrases. Il est peut-être coupable, ou innocent. Il a peut-être volé un cheval et on l’a arrêté pour un meurtre.
        </p>
        <p>
          Donnez aussi un nom au MJ : la personne qui l’a fait arrêter, ou celle qui l’attend dehors. Il pourra la faire apparaître plus tard.
        </p>
        <p>
          Quand tout le monde a fini, faites un tour de table avec ces trois questions. Ça prend cinq minutes, et vous saurez déjà un peu qui est qui.
        </p>
        <ul>
          <li>Qui connaissez-vous déjà dans le groupe, même si vous ne lui avez parlé qu’à travers un mur ?</li>
          <li>Si vous sortez d’ici, que faites-vous en premier ?</li>
          <li>Qu’est-ce que vous ne ferez jamais, même pour sauver votre peau ?</li>
        </ul>
      </BookSection>

      <BookSection title="Quatre personnages prêts à jouer">
        <p>
          Si un joueur arrive en retard ou n’a pas envie de choisir, donnez-lui un de ces profils. Il peut y changer ce qu’il veut. Il lui reste à trouver un peuple, un nom, une arme et une raison d’être en prison.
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

      <BookSection title="Quand vous n’êtes pas quatre">
        <p>
          Ces réglages reviennent au MJ. Les combats de la campagne sont prévus pour quatre personnages. À deux ou trois joueurs, donnez à chacun une compétence mineure de plus, et au groupe un allié que les joueurs joueront à tour de rôle. À cinq, ne changez rien aux fiches et ajoutez un garde ou un vétéran dans chaque combat.
        </p>
      </BookSection>
    </BookPage>
  )
}
