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
          Comptez un quart d’heure par personnage. Faites-le tous ensemble si vous pouvez, on se donne des idées et on rigole.
        </p>
        <p>
          L’<Link href="/creation-kit">assistant de création</Link> suit les mêmes étapes et remplit la fiche pour vous. Si vous préférez le papier et le crayon, restez ici. Lisez d’abord <Link href="/regles">les règles</Link>, elles tiennent en une page.
        </p>
      </BookSection>

      <BookSection title="1. Un peuple">
        <p>
          D’où vient votre personnage ? Dix peuples vivent en Tamriel, le continent où se passe l’histoire. La page <Link href="/univers/cultures">Peuples et cultures</Link> les présente. Lisez ceux qui vous attirent et choisissez.
        </p>
        <p>
          L’assistant propose aussi des origines très rares. Parlez-en au MJ avant d’en prendre une. Un Dreugh, par exemple, est une créature marine à carapace. Quand il entre dans une auberge, toute la salle se retourne, et vos amis devront vivre avec ça.
        </p>
        <p>
          Chaque peuple a un trait. Certains vous laissent relancer un jet raté une fois par séance, d’autres ajoutent +4 dans une situation précise. Un Khajiit a +4 en Perception dans le noir : c’est lui qui passe devant dans la cave. Notez votre trait en gros sur la fiche, tout le monde l’oublie en jouant.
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
          Choisissez trois compétences majeures, à +4. Votre personnage est bon là-dedans, et les autres compteront sur lui. Prenez ensuite trois mineures, à +2, qu’il a apprises en chemin.
        </p>
        <p>
          Les neuf autres restent à 0. Vous pouvez quand même les tenter, sans bonus. Seule la magie fait exception : à 0 dans une école, on ne lance pas ses sorts.
        </p>
        <p>
          Mélangez comme vous voulez. Un érudit peut savoir se battre à l’épée, et un vieux soldat connaître un sort de soin. La page <Link href="/regles/mecaniques">Compétences</Link> donne la liste, avec des exemples.
        </p>
        <p>
          Votre personnage a aussi un domaine de Savoir à +4, en plus du reste. Il a grandi dans la boutique de sa mère ? Prenez le commerce, il verra tout de suite qu’un bijou est faux. Les autres domaines sont dans la même page, et vous pouvez en inventer un si le MJ est d’accord.
        </p>
        <RuleBox label="Conseil" title="Deux précautions">
          <p>
            Prenez de quoi attaquer (Combat au contact, Archerie ou Destruction) et de quoi vous défendre (Défense ou Athlétisme). Vous pouvez vous en passer. Dans ce cas, prévenez les autres, ils devront vous protéger.
          </p>
          <p>
            Avant de finir, posez vos fiches côte à côte. Il faut au moins une Perception dans le groupe, quelqu’un qui sait parler avec Discours et quelqu’un qui soigne avec Guérison. Sinon, les premiers scénarios seront pénibles.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="3. Santé et Magie">
        <p>
          Il reste deux petits calculs.
        </p>
        <ul>
          <li><strong>La Santé</strong> vaut 10 + votre meilleur niveau entre Défense et Athlétisme. Une guerrière qui a +4 en Défense et +2 en Athlétisme commence à 14. Sans l’une ni l’autre, on commence à 10.</li>
          <li><strong>La Magie</strong> vaut 4 + le total de vos écoles de magie, qui sont Destruction, Guérison, Illusion, Conjuration et Altération. Un mage qui en a trois à +4 commence à 16. Si vous n’avez aucune école, votre Magie est à 0.</li>
        </ul>
      </BookSection>

      <BookSection title="4. L’équipement">
        <p>
          Choisissez une arme, une protection et les outils de votre métier. Ajoutez un objet sans valeur auquel votre personnage tient beaucoup, comme une lettre ou un jouet d’enfant.
        </p>
        <p>
          La campagne commence en prison et on vous aura tout pris. Notez vos affaires quand même. Elles sont rangées quelque part dans le bâtiment, et vous pourrez aller les chercher.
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
          Au début de l’histoire, votre personnage est au cachot. Qu’a-t-il fait ? Répondez en deux ou trois phrases. Il est peut-être coupable, ou innocent. Il a peut-être volé un cheval et on l’a arrêté pour un meurtre.
        </p>
        <p>
          Donnez aussi un nom au MJ. Qui l’a fait arrêter ? Qui l’attend dehors ? Cette personne pourra réapparaître plus tard.
        </p>
        <p>
          Quand tout le monde a fini, faites un tour de table avec ces trois questions. Ça prend cinq minutes, et vos personnages se connaîtront déjà un peu.
        </p>
        <ul>
          <li>Qui connaissez-vous déjà dans le groupe, même si vous ne lui avez parlé qu’à travers un mur ?</li>
          <li>Si vous sortez d’ici, que faites-vous en premier ?</li>
          <li>Qu’est-ce que vous ne ferez jamais, même pour sauver votre peau ?</li>
        </ul>
      </BookSection>

      <BookSection title="Quatre personnages prêts à jouer">
        <p>
          Un joueur arrive en retard, ou n’a pas envie de choisir ? Donnez-lui un de ces profils. Il peut y changer ce qu’il veut. Il lui reste à trouver un peuple, un nom et une raison d’être en prison.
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
          Les combats de la campagne sont prévus pour quatre personnages créés comme ici. À deux ou trois joueurs, donnez une mineure de plus à chacun, et un allié au groupe. Ils le joueront à tour de rôle. À cinq, ne changez rien aux fiches et ajoutez un garde ou un vétéran dans chaque combat.
        </p>
      </BookSection>
    </BookPage>
  )
}
