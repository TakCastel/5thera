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
          Qui étiez-vous avant la prison ? Une voleuse qui a choisi la mauvaise maison, un soldat qui a dit non à son capitaine, un vieux mage qui a posé une question de trop ? Cette page vous aide à inventer votre personnage et à remplir sa fiche, la feuille où l’on note tout ce qu’il sait faire.
        </p>
        <p>
          Il faut à peu près un quart d’heure. Si vous créez vos personnages tous ensemble autour de la table, comptez plutôt une demi-heure. C’est la meilleure façon de faire, parce qu’on se donne des idées et qu’on rigole.
        </p>
        <p>
          Commencez par lui donner un nom, vous pourrez toujours le changer. Ensuite, vous avez deux façons de faire. L’<Link href="/creation-kit">assistant de création</Link> vous pose les questions une par une et remplit la fiche à votre place. Si vous préférez le papier et le crayon, prenez une feuille blanche et suivez les cinq étapes de cette page. Dans les deux cas, lisez d’abord <Link href="/regles">les règles</Link>. L’essentiel tient en une page.
        </p>
      </BookSection>

      <BookSection title="1. Choisir un peuple">
        <p>
          L’histoire se passe en Tamriel, un continent où vivent dix grands peuples. Il y a des humains, des elfes, des hommes-chats et des hommes-lézards. Choisissez celui de votre personnage dans le tableau. Si vous ne les connaissez pas, la page <Link href="/univers/cultures">Peuples et cultures</Link> vous les présente un par un.
        </p>
        <p>
          Chaque peuple a un petit avantage, qu’on appelle son trait. Il y en a de deux sortes. Certains traits vous permettent de relancer le dé une fois par séance quand vous avez raté un jet. Les autres vous donnent +4 dans une situation précise.
        </p>
        <p>
          Une séance, c’est une soirée de jeu. Vous pouvez relancer dès que votre total n’a pas atteint le chiffre demandé, même s’il ne vous manquait qu’un point. Vous gardez alors le deuxième résultat.
        </p>
        <p>
          Quand un trait donne +4, il s’ajoute au niveau de votre compétence. Par exemple, les Khajiits, le peuple des hommes-chats, ont +4 en Perception dans le noir. Si le vôtre a déjà +2 en Perception, ça lui fait +6, et c’est lui qui passe devant quand on descend à la cave. Écrivez votre trait en gros sur la fiche, parce qu’on l’oublie facilement en jouant.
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
          L’assistant de création propose aussi des origines beaucoup plus rares. Parlez-en au MJ, le maître du jeu, avant d’en choisir une. Un Dreugh, par exemple, est une créature marine avec une carapace. Quand il entre dans une auberge, tout le monde se retourne, et vos amis devront vivre avec ça pendant toute la campagne.
        </p>
      </BookSection>

      <BookSection title="2. Choisir ce qu’il sait faire">
        <p>
          Le jeu compte quinze compétences, comme la Furtivité pour se cacher ou l’Archerie pour tirer à l’arc. La page <Link href="/regles/mecaniques">Compétences</Link> donne toute la liste, avec des exemples. Gardez-la ouverte à côté de vous.
        </p>
        <p>
          Choisissez d’abord trois compétences majeures. Notez +4 à côté de chacune. Votre personnage est vraiment bon dans ces trois-là, et les autres compteront sur lui.
        </p>
        <p>
          Choisissez ensuite trois compétences mineures. Notez +2 à côté. Il se débrouille, sans plus.
        </p>
        <p>
          Les neuf compétences qui restent sont à 0. Vous pourrez quand même les tenter pendant la partie, mais vous n’ajouterez rien au dé. Il y a une exception, la magie. Elle est divisée en cinq écoles, et chaque école est une compétence. Si vous êtes à 0 dans une école, vous ne pouvez lancer aucun de ses sorts.
        </p>
        <p>
          Vous pouvez tout mélanger. Rien n’empêche un savant de bien se battre à l’épée, ou un vieux soldat de connaître un sort de soin.
        </p>
        <p>
          Choisissez enfin un domaine de Savoir. C’est un sujet que votre personnage connaît très bien, et il y a +4. S’il a grandi dans la boutique de sa mère, prenez le commerce, et il pourra reconnaître un faux bijou. La liste des domaines est aussi dans la page Compétences. Vous pouvez en inventer un autre si le MJ est d’accord.
        </p>
        <RuleBox label="Conseil" title="Ce qu’il vaut mieux ne pas oublier">
          <p>
            Il y aura des bagarres, donc prenez de quoi attaquer et de quoi vous défendre. Pour attaquer, il faut Combat au contact, Archerie ou Destruction. Pour vous défendre, il faut Défense ou Athlétisme. Vous avez le droit de vous en passer, mais prévenez les autres joueurs, parce qu’ils devront vous protéger.
          </p>
          <p>
            Quand tout le monde a choisi, posez vos fiches côte à côte. Dans le groupe, il faut au moins quelqu’un qui remarque les choses avec Perception, quelqu’un qui sait parler avec Discours et quelqu’un qui soigne avec Guérison. S’il vous en manque un, les premiers scénarios seront pénibles.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="3. Calculer la Santé et la Magie">
        <p>
          La Santé, ce sont les points de vie de votre personnage. Quand il prend un coup, il en perd. La Magie, ce sont les points qu’il dépense pour lancer des sorts. Calculez les deux et notez-les sur la fiche. Pendant la partie, vos points vont baisser et remonter, mais ils ne peuvent pas dépasser le total que vous venez de calculer. Ces totaux augmenteront plus tard, quand votre personnage progressera.
        </p>
        <p>
          <strong>La Santé.</strong> Regardez votre niveau en Défense et votre niveau en Athlétisme. Prenez le plus haut des deux et ajoutez 10. Une guerrière qui a +4 en Défense et +2 en Athlétisme commence donc à 14. Si vous avez 0 dans les deux, vous commencez à 10.
        </p>
        <p>
          <strong>La Magie.</strong> Additionnez vos niveaux dans les cinq écoles de magie, qui sont Destruction, Guérison, Illusion, Conjuration et Altération. Puis ajoutez 4. Un mage qui a trois écoles à +4 en a 12, plus 4, donc il commence à 16. Si vous n’avez appris aucune école, votre Magie est à 0.
        </p>
      </BookSection>

      <BookSection title="4. Choisir ses affaires">
        <p>
          Votre personnage n’a rien à acheter. Donnez-lui une arme, une armure s’il en veut une, et les outils de son métier. Un voleur aura des crochets pour les serrures, une guérisseuse aura des bandages.
        </p>
        <p>
          Ajoutez un objet qui ne vaut rien mais auquel il tient beaucoup, comme une lettre ou un jouet d’enfant.
        </p>
        <p>
          La campagne commence en prison, et les gardes lui ont tout pris en arrivant. Notez ses affaires quand même. Elles sont rangées quelque part dans le bâtiment, et il pourra aller les chercher.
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
                <td>Arme légère (dague, gourdin) ou vos poings</td>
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
                  2 dégâts de moins par coup reçu. Par contre, vous avez -2 en Furtivité et vous ne pouvez plus esquiver avec Athlétisme. Si votre Défense est à 0, vous avez aussi -2 en Athlétisme et à tous vos sorts
                </td>
              </tr>
              <tr>
                <td>Bouclier</td>
                <td>+1 à vos tests de Défense, mais il vous occupe une main</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          Si vous hésitez pour l’armure, pensez à ce que votre personnage fera le plus souvent. L’armure lourde protège très bien, mais elle fait du bruit. S’il doit traverser un camp de soldats endormis, il regrettera de l’avoir mise.
        </p>
        <p>
          Avec un bouclier, il vous reste une seule main. Vous ne pouvez donc pas vous servir en même temps d’un arc, d’une arbalète ou d’une arme à deux mains.
        </p>
      </BookSection>

      <BookSection title="5. Dire pourquoi il est en prison">
        <p>
          Au début de l’histoire, votre personnage est enfermé dans une cellule. Racontez pourquoi en deux ou trois phrases. Il est peut-être coupable, ou alors on s’est trompé de personne. Il a peut-être volé un cheval, et on l’accuse en plus d’un meurtre qu’il n’a pas commis.
        </p>
        <p>
          Donnez aussi au MJ le nom d’une personne importante pour lui. Ça peut être celle qui l’a fait arrêter, ou celle qui l’attend dehors. Le MJ pourra la faire apparaître plus tard dans l’histoire.
        </p>
        <p>
          Quand tout le monde a fini, faites un tour de table et répondez chacun à ces trois questions. Ça prend cinq minutes, et vous saurez déjà un peu à qui vous avez affaire.
        </p>
        <ul>
          <li>Qui est-ce que votre personnage connaît déjà dans le groupe, même s’il lui a seulement parlé à travers un mur ?</li>
          <li>S’il sort d’ici, qu’est-ce qu’il fait en premier ?</li>
          <li>Qu’est-ce qu’il ne fera jamais, même pour sauver sa peau ?</li>
        </ul>
      </BookSection>

      <BookSection title="Quatre personnages prêts à jouer">
        <p>
          Si vous êtes pressé, ou si vous n’avez pas envie de choisir, prenez un de ces quatre personnages. Tout est déjà calculé, et vous pouvez changer ce que vous voulez.
        </p>
        <p>
          Il vous reste à lui trouver un peuple, un nom et des affaires, et à dire pourquoi il est en prison.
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
                  <small>Savoir : politique impériale</small>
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

      <BookSection title="Si vous n’êtes pas quatre joueurs">
        <p>
          Cette partie est pour le MJ. Les combats de la campagne sont prévus pour quatre personnages. Si vous avez plus ou moins de joueurs, il faut faire un petit réglage.
        </p>
        <p>
          Avec deux ou trois joueurs, donnez à chacun une compétence mineure de plus, donc +2 dans une compétence qui était à 0. Dans l’assistant de création, vous pouvez l’ajouter à la dernière étape, dans la partie « Progression ». Ajoutez aussi un allié au groupe, c’est-à-dire un personnage qui se bat avec eux. Prenez les chiffres du vétéran. Les joueurs lanceront ses dés chacun leur tour, et la page <Link href="/regles/combat">Combat et blessures</Link> explique comment.
        </p>
        <p>
          Avec cinq joueurs, ne changez rien aux fiches. Ajoutez plutôt un ennemi dans chaque combat, un garde ou un vétéran. Leurs chiffres sont dans la page <Link href="/regles/adversaires">Bestiaire et adversaires</Link>, réservée au MJ.
        </p>
      </BookSection>
    </BookPage>
  )
}
