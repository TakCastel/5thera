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
          La campagne s’ouvre dans une prison, et votre personnage y dort déjà. Est-ce un voleur, un déserteur, une guérisseuse accusée d’empoisonnement ? À vous de le décider, en cinq étapes et un quart d’heure environ. Créez vos personnages ensemble si vous le pouvez. Comptez alors une demi-heure, car on se donne des idées et on découvre qui sera le voleur.
        </p>
        <p>
          L’<Link href="/creation-kit">assistant de création</Link> vous guide question par question et remplit votre fiche. Avec une feuille et un crayon, suivez simplement cette page. Dans les deux cas, lisez d’abord le début des <Link href="/regles">règles</Link>. Et si vous êtes pressé, choisissez un des <a href="#prets-a-jouer">quatre personnages prêts à jouer</a>.
        </p>
        <p>
          À chaque étape, vous verrez Chloé créer le sien. C’est sa première partie. Ses amis Nadia et Bastien ont déjà fini leur fiche, et ils donnent leur avis sans qu’on le leur demande.
        </p>
      </BookSection>

      <BookSection title="1. Choisir un peuple">
        <p>
          Dix grands peuples vivent en Tamriel, le continent où se passe l’histoire. Il y a parmi eux des humains, des elfes, des hommes-chats et des hommes-lézards, tous présentés dans la page <Link href="/univers/cultures">Peuples et cultures</Link>. Choisissez le vôtre et notez en gros son trait, l’avantage de ce peuple. Il en existe deux sortes.
        </p>
        <ul>
          <li>
            <strong>La relance.</strong> Une fois par séance, donc par soirée de jeu, vous relancez un jet inférieur au DD, même d’un seul point. Vous gardez le deuxième résultat.
          </li>
          <li>
            <strong>Le +4.</strong> Dans une situation précise, il s’ajoute à votre compétence. Les Khajiits, les hommes-chats, ont ainsi +4 en Perception dans le noir. Avec +2 en Perception, le vôtre passe donc à +6 à la cave.
          </li>
        </ul>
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
        <RuleBox label="Exemple" title="Chloé choisit les Bretons">
          <p>« Je veux faire de la magie, dit Chloé. Beaucoup. »</p>
          <p>
            « Regarde les Bretons, répond le MJ. Ces humains sont doués pour la magie, et ils y résistent bien. »
          </p>
          <p>
            Elle lit leur trait, Peau de dragon. Il lui donne +4 pour éviter les sorts. « Et si on me lance une hache ? »
          </p>
          <p>« Là, tu te baisses. »</p>
          <p>Chloé écrit « Bretonne » en haut de sa fiche. Son personnage s’appellera Oriane.</p>
        </RuleBox>
        <p>
          L’assistant propose aussi des origines bien plus rares, à choisir avec l’accord du MJ, le maître du jeu. Le Dreugh, par exemple, a une carapace et vient de la mer. Le jour où il pousse la porte d’une auberge, toute la salle se retourne, et vos amis devront vivre avec ça pendant toute la campagne.
        </p>
      </BookSection>

      <BookSection title="2. Choisir ses compétences">
        <p>
          Gardez la page <Link href="/regles/mecaniques">Compétences</Link> ouverte à côté de vous. Elle décrit les quinze compétences et les domaines de Savoir. Demandez-vous ce que votre personnage faisait de ses journées avant la prison, puis notez ceci sur votre fiche.
        </p>
        <ul>
          <li><strong>Trois compétences majeures à +4.</strong> C’est son métier, et le groupe comptera sur lui.</li>
          <li><strong>Trois compétences mineures à +2.</strong> Il se débrouille, sans plus.</li>
          <li><strong>Les neuf autres à 0.</strong> Il peut les tenter sans bonus, sauf les cinq écoles de magie. À 0 dans une école, on ne lance aucun de ses sorts.</li>
          <li><strong>Un domaine de Savoir à +4.</strong> C’est son sujet favori. Un fils de marchande choisira le commerce, et il reconnaîtra un faux bijou.</li>
        </ul>
        <p>
          Tous les mélanges sont permis. Un savant peut être bon à l’épée, et un vieux soldat connaître un sort de soin, appris une nuit sans guérisseur.
        </p>
        <RuleBox label="Exemple" title="Chloé prend beaucoup de magie">
          <p>
            Pour ses majeures, Chloé choisit Destruction, Guérison et Altération, trois écoles de magie. En mineures, elle prend Illusion, puis Perception et Discours.
          </p>
          <p>« Tu n’as rien pour te défendre, remarque le MJ. Si quelqu’un te tape dessus, tu fais quoi ? »</p>
          <p>« Je serai derrière Nadia. »</p>
          <p>« Ah bon ? » dit Nadia.</p>
          <p>
            Pour le Savoir, elle choisit les plantes et les poisons. « Oriane a appris avec sa grand-mère, qui soignait tout le village. Enfin, presque tout le village. »
          </p>
        </RuleBox>
        <RuleBox label="Conseil" title="Avant de reposer le crayon">
          <p>
            Attendez-vous à des bagarres, et prenez une compétence d’attaque (Combat au contact, Archerie ou Destruction) et une de défense (Défense ou Athlétisme). Si vous vous en passez, comme Chloé, prévenez les autres joueurs, car ils devront vous protéger.
          </p>
          <p>
            Comparez ensuite vos fiches. Il vous faut au moins un guetteur (Perception), un beau parleur (Discours), un guérisseur (Guérison) et un pisteur (Survie). Sans eux, les premiers scénarios seront pénibles.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="3. Calculer la Santé et la Magie">
        <p>
          La Santé mesure les coups que votre personnage peut encaisser, et la Magie les sorts qu’il peut lancer.
        </p>
        <ul>
          <li>
            <strong>Santé :</strong> 10 + votre Défense ou votre Athlétisme, le plus haut des deux.
          </li>
          <li>
            <strong>Magie :</strong> 4 + la somme de vos cinq écoles (Destruction, Guérison, Illusion, Conjuration, Altération). Sans aucune école, elle est à 0.
          </li>
        </ul>
        <p>
          Ces deux totaux sont des maximums. Vos points baissent et remontent pendant la partie sans jamais les dépasser, et les totaux augmentent avec vos compétences.
        </p>
        <RuleBox label="Exemple" title="Chloé compte ses points">
          <p>
            Pour la Magie, Chloé additionne ses écoles. Elle a 4, 4, 4 et 2, ce qui fait 14. Elle ajoute 4 et note 18.
          </p>
          <p>
            Pour la Santé, elle regarde Défense et Athlétisme. Elle a 0 dans les deux, donc elle note 10. « Et toi, Nadia, tu as combien ? »
          </p>
          <p>« J’ai +4 en Défense. Ça me fait 14. »</p>
          <p>« Voilà. Je reste derrière toi. »</p>
        </RuleBox>
      </BookSection>

      <BookSection title="4. Choisir ses affaires">
        <p>
          Tout est gratuit. Prenez une arme, une armure si vous en voulez une, et les outils de votre métier, comme des crochets de voleur ou des bandages. Ajoutez un souvenir sans valeur, une lettre ou un jouet d’enfant par exemple.
        </p>
        <p>
          Les gardes de la prison ont tout confisqué à votre arrivée. Notez ces affaires quand même, car elles sont rangées dans le bâtiment, et vous pourrez aller les chercher.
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
                  2 dégâts de moins par coup reçu, mais -2 en Furtivité, et l’esquive avec Athlétisme est impossible. Avec une Défense à 0, vous prenez aussi -2 en Athlétisme et à tous vos sorts
                </td>
              </tr>
              <tr>
                <td>Bouclier</td>
                <td>+1 à vos tests de Défense, avec une main occupée</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          L’armure lourde protège très bien, mais elle fait du bruit, et vous traverserez sûrement un jour un camp de soldats endormis. Le bouclier, lui, ne va ni avec un arc, ni avec une arbalète, ni avec une arme à deux mains.
        </p>
        <RuleBox label="Exemple" title="Chloé emporte une cuillère">
          <p>« Pas d’armure, dit Chloé. Une dague, des bandages, des sachets de plantes. Et une cuillère en bois. »</p>
          <p>« C’est ton arme ? » demande Bastien.</p>
          <p>« C’est la cuillère à doser de ma grand-mère. J’y tiens énormément. »</p>
          <p>« Les gardes te l’ont prise avec le reste », dit le MJ.</p>
          <p>Chloé pose son crayon. « Alors on ne part pas sans. »</p>
        </RuleBox>
      </BookSection>

      <BookSection title="5. Dire pourquoi il est en prison">
        <p>
          Racontez son crime en deux ou trois phrases. Il peut être coupable, innocent, ou un peu des deux, comme un voleur de chevaux accusé d’un meurtre commis par un autre. Donnez aussi au MJ un nom, celui de son dénonciateur ou d’un proche qui l’attend dehors. Cette personne pourra apparaître plus tard dans l’histoire.
        </p>
        <RuleBox label="Exemple" title="Chloé raconte son crime">
          <p>
            « Oriane a soigné un capitaine qui dormait mal, raconte Chloé. Il devait dormir une nuit. Il en a dormi six. Ses soldats ont cru qu’elle l’avait empoisonné. »
          </p>
          <p>« Et c’était vrai ? » demande Nadia.</p>
          <p>« Je me suis trompée de cuillère. »</p>
          <p>« Et lui, il s’est réveillé ? » demande le MJ.</p>
          <p>« Oui. En pleine forme, et très en colère. »</p>
          <p>Le MJ lui demande le nom du capitaine, et il le note sur son papier.</p>
        </RuleBox>
        <p>
          Quand toutes les fiches sont prêtes, faites un tour de table de cinq minutes avec ces trois questions. Vous saurez déjà un peu avec qui vous allez vous évader.
        </p>
        <ul>
          <li>Qui votre personnage connaît-il déjà dans le groupe, même à travers un mur ?</li>
          <li>Que fera-t-il en premier, une fois dehors ?</li>
          <li>Que refuse-t-il de faire, même pour sauver sa peau ?</li>
        </ul>
      </BookSection>

      <div id="prets-a-jouer">
        <BookSection title="Quatre personnages prêts à jouer">
          <p>
            Les calculs sont faits, et tout reste modifiable. Donnez à votre personnage un nom, un peuple, des affaires et un crime, et il est prêt.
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
      </div>

      <BookSection title="Si vous n’êtes pas quatre joueurs">
        <p>
          Ces réglages sont pour le MJ, car les combats de la campagne sont calculés pour quatre personnages.
        </p>
        <ul>
          <li>
            <strong>À deux ou trois joueurs :</strong> chacun reçoit une quatrième mineure à +2, à noter dans la partie « Progression » si vous utilisez l’assistant. Le groupe reçoit aussi un allié, avec les chiffres du vétéran. À chaque combat, confiez ses dés à un joueur, comme l’explique la page <Link href="/regles/combat">Combat et blessures</Link>.
          </li>
          <li>
            <strong>À cinq joueurs :</strong> les fiches ne changent pas. Ajoutez un garde ou un vétéran à chaque combat. Si l’ennemi est seul, augmentez plutôt sa Santé d’un quart. Tous les chiffres sont dans la page <Link href="/regles/adversaires">Bestiaire et adversaires</Link>, réservée au MJ.
          </li>
        </ul>
      </BookSection>
    </BookPage>
  )
}
