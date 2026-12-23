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
          Avant la première partie, chaque joueur crée le personnage qu’il interprétera pendant la campagne. Cette page décrit la création en cinq étapes : le peuple, les compétences, la Santé et la Magie, l’équipement, puis le passé du personnage. Elle suppose que vous avez lu le début des <Link href="/regles">règles</Link>, qui explique les jets et le degré de difficulté (DD).
        </p>
        <p>
          La campagne commence dans une prison, où tous les personnages sont enfermés. Gardez cette situation à l’esprit au moment de choisir le métier et le passé du vôtre.
        </p>
        <p>
          Comptez un quart d’heure pour créer un personnage seul, et une demi-heure pour le faire en groupe. La création en groupe est préférable, car elle permet de répartir les rôles. Notez vos choix sur une feuille, ou utilisez l’<Link href="/creation-kit">assistant de création</Link>, qui suit les mêmes étapes et remplit la fiche. Pour jouer sans attendre, choisissez l’un des <a href="#prets-a-jouer">quatre personnages prêts à jouer</a>.
        </p>
        <p>
          Les exemples suivent la création d’Oriane, une mage.
        </p>
      </BookSection>

      <BookSection title="1. Choisir un peuple">
        <p>
          Dix grands peuples vivent en Tamriel, le continent où se déroule la campagne. La page <Link href="/univers/cultures">Peuples et cultures</Link> les présente en détail. Chacun donne à votre personnage un <strong>trait</strong>, un avantage qu’il conserve pendant toute la campagne. La plupart des traits prennent l’une des deux formes suivantes.
        </p>
        <ul>
          <li>
            <strong>Une relance.</strong> Une fois par séance, c’est-à-dire par soirée de jeu, vous pouvez relancer un jet dont le total est inférieur au DD, même d’un seul point. Vous devez garder le second résultat.
          </li>
          <li>
            <strong>Un bonus de +4.</strong> Il s’ajoute à celui de la compétence dans une situation précise. Les Khajiits, un peuple d’hommes-chats, ont par exemple +4 en Perception dans le noir. Un Khajiit dont la Perception est de +2 effectue donc ses jets avec +6 dans une cave obscure.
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
                    {r.trait.name} : {r.trait.rule}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <RuleBox label="Exemple" title="Le peuple d’Oriane">
          <p>
            Oriane sera une mage. Sa joueuse choisit les Bretons, un peuple humain doué pour la magie. Leur trait, Peau de dragon, donne +4 aux jets effectués pour éviter un sort. Il ne la protège pas contre les armes. La joueuse note « Bretonne » et le trait en haut de sa fiche.
          </p>
        </RuleBox>

        <BookHeading>Les peuples rares</BookHeading>
        <p>
          L’assistant de création propose aussi des origines peu communes, qui demandent l’accord du maître du jeu (MJ). Un Dreugh, par exemple, est une créature marine à carapace. Un tel personnage suscite l’étonnement ou la méfiance partout où il passe, et tout le groupe en subit les conséquences. Consultez les autres joueurs avant de faire ce choix.
        </p>
      </BookSection>

      <BookSection title="2. Choisir les compétences">
        <p>
          Les compétences représentent ce que votre personnage sait faire. Les quinze compétences et les domaines de Savoir sont décrits dans la page <Link href="/regles/mecaniques">Compétences</Link>. Choisissez-les en fonction du métier qu’il exerçait avant son arrestation, puis notez les bonus suivants.
        </p>
        <ul>
          <li><strong>Trois compétences majeures à +4.</strong> Elles correspondent à son métier et à son rôle dans le groupe.</li>
          <li><strong>Trois compétences mineures à +2.</strong> Il en maîtrise les bases.</li>
          <li><strong>Les neuf autres à 0.</strong> Il peut les utiliser sans bonus, à l’exception des sorts : un personnage à 0 dans une école de magie ne peut lancer aucun sort de cette école.</li>
          <li><strong>Un domaine de Savoir à +4.</strong> C’est le sujet qu’il connaît le mieux. Le fils d’une marchande peut choisir le commerce, qui lui permet de reconnaître un faux bijou.</li>
        </ul>
        <p>
          Toutes les combinaisons sont autorisées. Un érudit peut manier l’épée, et un soldat peut connaître la magie de guérison.
        </p>
        <RuleBox label="Exemple" title="Les compétences d’Oriane">
          <p>
            Oriane reçoit trois écoles de magie en compétences majeures : Destruction, Guérison et Altération. Ses compétences mineures sont Illusion, Perception et Discours. Elle a appris à soigner auprès de sa grand-mère, et sa joueuse choisit pour domaine de Savoir les plantes et les poisons.
          </p>
          <p>
            Oriane n’a ni Défense ni Athlétisme. Elle évitera donc difficilement les coups, et la guerrière Iszara devra la protéger en combat.
          </p>
        </RuleBox>
        <RuleBox label="Conseil" title="Composer un groupe équilibré">
          <p>
            Les combats sont fréquents. Donnez à votre personnage une compétence d’attaque (Combat au contact, Archerie ou Destruction) et une compétence de protection (Défense ou Athlétisme). S’il lui en manque une, prévenez les autres joueurs, dont les personnages devront le protéger.
          </p>
          <p>
            Comparez ensuite vos fiches. Le groupe a besoin d’au moins un personnage compétent en Perception, un en Discours, un en Guérison et un en Survie. Les premiers scénarios sont nettement plus difficiles si l’une de ces compétences manque.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="3. Calculer la Santé et la Magie">
        <p>
          La <strong>Santé</strong> indique combien de dégâts votre personnage peut subir avant de tomber à terre. La <strong>Magie</strong> est la réserve de points qu’il dépense pour lancer des sorts.
        </p>
        <ul>
          <li>
            <strong>Santé :</strong> 10 + le bonus de Défense ou d’Athlétisme, selon le plus élevé des deux.
          </li>
          <li>
            <strong>Magie :</strong> 4 + la somme des bonus dans les cinq écoles de magie (Destruction, Guérison, Illusion, Conjuration, Altération). Un personnage à 0 dans les cinq écoles a 0 point de Magie.
          </li>
        </ul>
        <p>
          Ces totaux sont des maximums. Les points baissent et remontent au cours de la partie, sans jamais les dépasser. Recalculez les totaux chaque fois qu’une des compétences concernées augmente.
        </p>
        <RuleBox label="Exemple" title="La Santé et la Magie d’Oriane">
          <p>
            Oriane a 0 en Défense et en Athlétisme, et sa Santé est donc de 10. Ses écoles de magie totalisent 14 (4 en Destruction, 4 en Guérison, 4 en Altération et 2 en Illusion). En ajoutant 4, elle obtient 18 points de Magie. Iszara, qui a +4 en Défense, commence avec 14 points de Santé.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="4. Choisir l’équipement">
        <p>
          L’équipement de départ est gratuit. Votre personnage possède une arme, une armure si vous le souhaitez, et les outils de son métier, comme des crochets de voleur ou des bandages. Ajoutez un objet personnel sans valeur marchande, par exemple une lettre ou un jouet d’enfant.
        </p>
        <p>
          Les gardes de la prison ont confisqué ces affaires à son arrivée. Notez-les tout de même sur la fiche : elles sont conservées dans le bâtiment et pourront être récupérées au cours du premier scénario.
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
                <td>Arme légère (dague, gourdin) ou poings</td>
                <td>1d6 dégâts</td>
              </tr>
              <tr>
                <td>Arme à une main, arc ou arbalète</td>
                <td>1d8 dégâts</td>
              </tr>
              <tr>
                <td>Arme à deux mains</td>
                <td>1d10 dégâts</td>
              </tr>
              <tr>
                <td>Armure légère</td>
                <td>1 dégât de moins par coup reçu</td>
              </tr>
              <tr>
                <td>Armure lourde</td>
                <td>
                  2 dégâts de moins par coup reçu, malus de -2 en Furtivité et esquive impossible. Si le bonus de Défense est de 0, malus de -2 en Athlétisme et à tous les sorts
                </td>
              </tr>
              <tr>
                <td>Bouclier</td>
                <td>+1 aux jets de Défense, occupe une main</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          L’armure lourde offre la meilleure protection, mais son malus gêne un groupe qui cherche à passer inaperçu. Le bouclier ne peut pas être utilisé avec un arc, une arbalète ou une arme à deux mains.
        </p>
        <RuleBox label="Exemple" title="L’équipement d’Oriane">
          <p>
            Oriane ne porte pas d’armure. Elle possède une dague (1d6 dégâts), des bandages et des sachets de plantes. Son objet personnel est une cuillère à doser en bois, héritée de sa grand-mère, qu’elle voudra retrouver avant de quitter la prison.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="5. Définir le passé du personnage">
        <p>
          Expliquez en deux ou trois phrases pourquoi votre personnage a été emprisonné. Il peut être coupable, innocent, ou coupable d’une partie seulement des faits, comme un voleur de chevaux accusé d’un meurtre commis par un autre.
        </p>
        <p>
          Donnez aussi au MJ le nom d’une personne liée à votre personnage, comme son dénonciateur ou un proche qui l’attend. Le MJ pourra la faire intervenir plus tard dans la campagne.
        </p>
        <RuleBox label="Exemple" title="Le crime d’Oriane">
          <p>
            Oriane a donné à un capitaine un remède pour dormir et s’est trompée de dose. Il est resté endormi six jours, et ses soldats ont accusé Oriane de l’avoir empoisonné. Le capitaine a survécu et lui en veut toujours. Sa joueuse donne son nom au MJ.
          </p>
        </RuleBox>

        <BookHeading>Présenter les personnages</BookHeading>
        <p>
          Lorsque toutes les fiches sont prêtes, prenez cinq minutes pour présenter les personnages les uns aux autres. Chaque joueur répond aux trois questions suivantes.
        </p>
        <ul>
          <li>Quel membre du groupe votre personnage connaît-il déjà, même s’il ne lui a parlé qu’à travers un mur ?</li>
          <li>Que veut-il faire en premier lorsqu’il sera libre ?</li>
          <li>Que refuse-t-il de faire, même pour sauver sa vie ?</li>
        </ul>
      </BookSection>

      <div id="prets-a-jouer">
        <BookSection title="Quatre personnages prêts à jouer">
          <p>
            Les compétences, la Santé et la Magie de ces quatre profils sont déjà calculées, et vous pouvez les modifier. Il reste à choisir un nom, un peuple, un équipement et la raison de l’emprisonnement.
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
                    <small>Savoir : guerre</small>
                  </td>
                  <td>Combat au contact, Défense, Athlétisme</td>
                  <td>Survie, Perception, Archerie</td>
                  <td>14</td>
                  <td>0</td>
                </tr>
                <tr>
                  <td>
                    <strong>Voleur</strong>
                    <small>Savoir : commerce</small>
                  </td>
                  <td>Furtivité, Crochetage, Combat au contact</td>
                  <td>Vol à la tire, Perception, Athlétisme</td>
                  <td>12</td>
                  <td>0</td>
                </tr>
                <tr>
                  <td>
                    <strong>Mage</strong>
                    <small>Savoir : Dwemers</small>
                  </td>
                  <td>Destruction, Guérison, Altération</td>
                  <td>Conjuration, Discours, Perception</td>
                  <td>10</td>
                  <td>18</td>
                </tr>
                <tr>
                  <td>
                    <strong>Négociateur</strong>
                    <small>Savoir : politique impériale</small>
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

      <BookSection title="Adapter la campagne au nombre de joueurs">
        <p>
          Cette section s’adresse au MJ. Les combats de la campagne sont conçus pour quatre personnages, et les ajustements suivants permettent de jouer avec un groupe plus petit ou plus grand.
        </p>
        <BookHeading>Deux ou trois joueurs</BookHeading>
        <p>
          Chaque personnage reçoit une quatrième compétence mineure à +2. Dans l’assistant de création, notez-la dans la partie « Progression ».
        </p>
        <p>
          Le groupe est également accompagné d’un allié, qui utilise les valeurs du vétéran. À chaque combat, confiez ses jets à un joueur, selon les règles de la page <Link href="/regles/combat">Combat et blessures</Link>.
        </p>
        <BookHeading>Cinq joueurs</BookHeading>
        <p>
          Les personnages sont créés normalement. Ajoutez un garde ou un vétéran à chaque combat. Si le groupe affronte un adversaire seul, augmentez plutôt la Santé de celui-ci d’un quart. Les valeurs du garde et du vétéran se trouvent dans la page <Link href="/regles/adversaires">Bestiaire et adversaires</Link>, réservée au MJ.
        </p>
      </BookSection>
    </BookPage>
  )
}
