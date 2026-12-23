import Link from 'next/link'
import { Adversaires, type Adversaire } from '@/components/Adversaires'
import { BookHeading } from '@/components/BookHeading'
import { BookPage } from '@/components/BookPage'
import { BookSection } from '@/components/BookSection'
import { Pnj } from '@/components/Pnj'
import { RuleBox } from '@/components/RuleBox'

export const metadata = { title: 'Bestiaire et adversaires' }

const MORTELS: readonly Adversaire[] = [
  { nom: 'Garde ou bandit', sante: 8, garde: 11, attaque: 11, degats: '1d6', note: 'S’enfuit ou se rend quand il a perdu la moitié de sa Santé.' },
  {
    nom: 'Vétéran, soldat du Thalmor, archer',
    sante: 12,
    garde: 12,
    attaque: 13,
    degats: '1d8',
    note: 'Attaque en priorité le porteur de l’objet convoité.'
  },
  {
    nom: 'Mage de bataille',
    sante: 12,
    garde: 13,
    attaque: 14,
    degats: '1d10',
    note: 'Reste loin et cache ses alliés dans la fumée.'
  },
  { nom: 'Officier', sante: 22, garde: 14, attaque: 14, degats: '1d8', note: '2 attaques par tour.' }
]

const MACHINES: readonly Adversaire[] = [
  { nom: 'Araignée ou sphère dwemer', sante: 10, garde: 13, attaque: 13, degats: '1d6', note: 'Armure 1. Ne sort jamais de sa salle.' },
  {
    nom: 'Centurion dwemer',
    sante: 36,
    garde: 13,
    attaque: 16,
    degats: '2d6',
    note: 'Armure 2. Perd un tour si on coupe son tuyau de vapeur.'
  }
]

const SURNATURELS: readonly Adversaire[] = [
  { nom: 'Mort gardien', sante: 14, garde: 12, attaque: 14, degats: '1d8', note: 'Les sorts de Guérison le blessent. Ils lui font leurs dégâts habituels, plus 1d6.' },
  {
    nom: 'Nuée de diablotins',
    sante: 8,
    garde: 12,
    attaque: 12,
    degats: '1d4',
    note: 'Si on la laisse faire, elle ronge l’abri du groupe au lieu d’attaquer les personnages.'
  },
  { nom: 'Drémora kynreeve', sante: 40, garde: 15, attaque: 16, degats: '1d10', note: '2 attaques par tour, armure 1.' }
]

const VAELION: readonly Adversaire[] = [
  { nom: 'Vaelion Sul', sante: 36, garde: 15, attaque: 16, degats: '1d10', note: '2 attaques par tour.' }
]

export default function Page() {
  return (
    <BookPage>
      <h1 className="page-title">Bestiaire et adversaires</h1>
      <p className="gm-note">Réservé au maître du jeu.</p>

      <BookSection>
        <p>
          Sur les routes de Tamriel, on se fait surtout attaquer par des affamés. Sous les montagnes, des machines gardent encore les salles d’un peuple disparu, et dans certaines tombes, un mort attend debout, une hache à la main. Voici qui ils sont, ce qu’ils veulent et comment ils se battent.
        </p>
        <p>
          Prenez-les tels quels pour la campagne, ou pour vos propres combats. Si vous débutez, commencez par la page <Link href="/regles/combat">Combat et blessures</Link>, qui raconte une bagarre entière.
        </p>
      </BookSection>

      <BookSection title="Comment lire les chiffres d’un ennemi">
        <p>
          Les joueurs lancent le dé à vingt faces pour attaquer et pour se défendre. Vous ne lancez que les dégâts, et quatre chiffres suffisent.
        </p>
        <ul>
          <li><strong>Santé</strong> : ses points de vie. À 0, il est hors de combat.</li>
          <li><strong>Garde</strong> : le total à atteindre pour le toucher.</li>
          <li><strong>Attaque</strong> : le total à atteindre pour éviter ses coups.</li>
          <li><strong>Dégâts</strong> : vos dés quand il touche.</li>
        </ul>
        <p>
          Un bandit a 11 en Garde et 11 en Attaque. Vous dites au joueur : « Il saute du chariot, une hachette à la main. Fais 11 ou plus pour l’éviter. » Le joueur fait 8. Vous lancez 1d6, vous obtenez 4, et son personnage perd 4 points de Santé.
        </p>
        <p>
          « Armure 2 » retire 2 dégâts à chaque coup reçu, sans jamais descendre sous 1. Une épée qui fait 5 n’enlève donc que 3 points de Santé. « 2 attaques par tour » permet de frapper deux personnages, ou deux fois le même.
        </p>
        <BookHeading>Qui il attaque</BookHeading>
        <p>
          Pensez à ce qu’il veut. Un voleur va vers le sac, un garde vers le fuyard. Sans meilleure idée, il choisit le personnage le plus proche, et il ne frappe jamais un personnage à terre.
        </p>
        <p>
          Il se déplace comme les joueurs : près de sa cible, il court et frappe dans le même tour, et de loin, il passe son tour à courir. Les archers et les mages n’ont pas besoin de bouger.
        </p>
        <BookHeading>Quand les joueurs veulent le tromper</BookHeading>
        <p>
          « On vient relever la garde », annonce une joueuse, un casque trop grand sur la tête. Pour un mensonge ou un passage en douce, le DD est de 10 + la compétence de l’ennemi. Si le scénario ne la donne pas, prenez celle-ci :
        </p>
        <ul>
          <li>+1 pour un garde ;</li>
          <li>+2 pour un vétéran ;</li>
          <li>+3 pour un mage de bataille ;</li>
          <li>+4 pour un officier.</li>
        </ul>
        <p>
          Il lui faut donc 11 en Discours pour convaincre le garde, et 14 si l’officier passe par là.
        </p>
      </BookSection>

      <Adversaires titre="Les soldats et les bandits" liste={MORTELS} />
      <BookSection>
        <BookHeading>Garde ou bandit</BookHeading>
        <p>
          Il a pris une lance parce que la récolte était mauvaise, ou parce que son cousin lui a trouvé la place. Il est mal payé, il a froid aux pieds et il n’a aucune envie de mourir. Il crie en attaquant, pour se donner du courage et pour appeler ses camarades.
        </p>
        <p>
          À la moitié de sa Santé, il s’enfuit. Si on lui barre la route, il jette son arme, et contre la vie sauve, il raconte tout. « Le coffre, je sais où il est ! C’est moi qui l’ai porté ! » Glissez dans sa bouche le renseignement qui manque aux joueurs.
        </p>
        <BookHeading>Vétéran, soldat du Thalmor ou archer</BookHeading>
        <p>
          Celui-là a déjà fait la guerre, et il se tait. Il observe le groupe, puis il choisit le porteur de l’objet convoité par ses chefs. À défaut, il s’en prend au plus encombré, comme le porteur d’un blessé.
        </p>
        <p>
          Vos joueurs croiseront souvent les soldats du Thalmor, le parti au pouvoir chez les Hauts-Elfes et le grand ennemi de la campagne. Ils se battent par deux. Pendant que l’un attaque de face, l’autre passe derrière. Annoncez-le, pour que les joueurs puissent réagir : « Celui de gauche recule sans te quitter des yeux. Et l’autre, tu ne le vois plus. »
        </p>
        <p>
          Sur un ordre de leur officier, ils se replient en bon ordre avec leurs blessés. Ils reviendront plus nombreux.
        </p>
        <BookHeading>Mage de bataille</BookHeading>
        <p>
          Une armée le paie très cher, et il laisse les autres se battre devant lui. Il passe en général son premier tour à gêner le groupe. Il éblouit l’archer, enfume un couloir ou dresse un mur de glace devant le guerrier, puis il lance ses sorts de loin.
        </p>
        <p>
          Le corps à corps le terrifie. Dès qu’un personnage arrive à côté de lui, il perd son tour à se dégager. Montrez cette peur dès le début en le faisant reculer à chaque pas des joueurs, et ils sauront quoi faire.
        </p>
        <BookHeading>Officier</BookHeading>
        <p>
          Il commande, et ses gardes ne s’enfuient pas tant qu’il tient debout. Il est venu chercher une chose précise, et il repart dès qu’il l’a. Le sort Apaisement ne lui fait baisser son arme qu’un tour. La campagne en compte deux, avec les mêmes chiffres et deux caractères opposés.
        </p>
        <p>
          <Pnj slug="mercenary-captain-cassian-vel">Cassian Vel</Pnj> est un capitaine de mercenaires. Au scénario 7, les Hauts-Elfes le paient pour dépouiller le groupe à la sortie d’une ruine. Il veut ramener tous ses gens vivants, donc il négocie longtemps. S’il échoue, il dit « Dommage » et tire son épée. À la moitié de sa Santé, il la pose et demande à partir avec les siens.
        </p>
        <p>
          <Pnj slug="justiciar-larethil">Larethil</Pnj> est une justicière du Thalmor, une officière chargée d’éliminer les témoins. Elle traque le groupe dès le scénario 1. Elle vouvoie tout le monde et n’élève jamais la voix. « Reculez, s’il vous plaît. » Elle continue d’avancer pendant que ses soldats tombent.
        </p>
      </BookSection>

      <Adversaires titre="Les machines dwemers" liste={MACHINES} />
      <BookSection>
        <p>
          Les Dwemers, un peuple d’inventeurs, ont tous disparu le même jour, il y a des milliers d’années, et personne ne sait vraiment pourquoi. Leurs villes souterraines ont gardé leurs lampes allumées et la vapeur dans leurs tuyaux. Leurs machines aussi continuent, et elles attaquent les visiteurs.
        </p>
        <BookHeading>Araignée ou sphère</BookHeading>
        <p>
          L’araignée est grosse comme un chien, et on entend ses pattes de métal sur la pierre avant de la voir. La sphère arrive en roulant, puis se déplie devant vous, avec un bras en lame. Les unes patrouillent dans leur salle, toujours par le même chemin. Les autres dorment jusqu’à ce qu’un bruit, une source de chaleur ou une dalle mobile les réveille.
        </p>
        <p>
          Des joueurs patients peuvent les éviter. Il suffit d’observer une ronde entière, puis de se glisser derrière la machine.
        </p>
        <p>
          Elle ne parle pas, ne se rend pas et ne fuit pas. Mais elle ne quitte jamais sa salle, et un groupe mal en point sera à l’abri de l’autre côté de la porte.
        </p>
        <BookHeading>Centurion</BookHeading>
        <p>
          C’est la plus dangereuse de ces machines, un géant à vapeur haut comme deux hommes. Prenez votre temps quand il se réveille. Un sifflement d’abord. Des plaques de métal bougent dans le noir, et de l’eau chaude goutte sur les dalles. Puis un bras énorme se lève lentement, et des siècles de poussière tombent de son épaule.
        </p>
        <p>
          Il frappe le personnage le plus proche ou le plus bruyant. Un groupe qui échange des coups avec lui sans bouger risque de perdre. Montrez-le avant le combat, par exemple avec une vieille armure aplatie contre le mur.
        </p>
        <p>
          Donnez aussi une issue aux joueurs. Un gros tuyau alimente le géant en vapeur, et un test de Perception DD 12 suffit pour le remarquer. On le coupe avec un test de Crochetage DD 13, ou en le frappant, avec 13 aussi. La vapeur s’échappe en hurlant, et le centurion perd un tour. Prévoyez également une porte trop basse pour lui, si le groupe préfère courir.
        </p>
      </BookSection>

      <Adversaires titre="Les morts et les démons" liste={SURNATURELS} />
      <BookSection>
        <BookHeading>Mort gardien</BookHeading>
        <p>
          De son vivant, il a juré de garder une porte ou une salle, et il tient parole. Quand quelqu’un approche, il tourne lentement la tête, décroche sa hache du mur et se place devant le passage.
        </p>
        <p>
          On peut le convaincre au lieu de le combattre, avec le bon nom, une offrande ou un ordre dans sa langue. Pour les trouver, il faut un personnage dont c’est le domaine de Savoir, et un test de Savoir DD 13.
        </p>
        <p>
          Le mort garde par exemple le tombeau d’un roi, et l’historien du groupe réussit son test. Il prononce le nom de ce roi, que personne n’avait dit dans cette salle depuis des siècles. Le mort pose sa hache et s’écarte.
        </p>
        <BookHeading>Nuée de diablotins</BookHeading>
        <p>
          Ce sont de petits démons ailés, avec beaucoup de dents. Ils arrivent à dix en se bousculant, et vous les jouez comme un seul ennemi. À 0 Santé, toute la nuée s’est dispersée.
        </p>
        <p>
          Leurs griffes font peu de mal. Ils préfèrent ronger l’abri du groupe, une porte barricadée ou la coque d’un navire, jusqu’à ce qu’il cède. Prévenez les joueurs : « Ça gratte sous la coque, et une planche vient de craquer. » Puis demandez-leur qui descend voir.
        </p>
        <BookHeading>Drémora kynreeve</BookHeading>
        <p>
          Les Drémoras sont des guerriers démons cornus, à la peau noire et rouge. Ils viennent de l’Oblivion, le monde des Daedra. Un kynreeve est à peu près un capitaine de leur armée, très fier de son grade. Il veut un adversaire digne de lui, et il se présente avant de frapper. « J’ai dit mon nom. J’attends le tien. »
        </p>
        <p>
          Il ne refuse jamais un duel, et il oublie alors tout le reste. Si un ami du duelliste s’en mêle, même d’une seule flèche, le duel est rompu et il se retourne contre le groupe entier. Il méprise les archers et se réserve le plaisir de les tuer en dernier.
        </p>
        <p>
          Il tient ses promesses au mot près. Si les joueurs lui font jurer de repartir en cas de défaite, il repartira. S’ils ont oublié ses soldats, les soldats resteront.
        </p>
      </BookSection>

      <Adversaires titre="Le grand méchant de la campagne" liste={VAELION} />
      <BookSection>
        <p>
          <Pnj slug="archmage-vaelion-sul">Vaelion Sul</Pnj> est un archimage haut-elfe, et le maître de tous les ennemis de la campagne. Il a fait reconstruire le Numidium, un géant de métal qui écrase une ville en marchant dessus. Là où ce géant passe, plusieurs histoires du monde se mélangent. Il lui manque le Pylône d’Aetherius, une machine cachée sur Masser, la grande lune rouge, pour choisir une de ces histoires et la garder.
        </p>
        <p>
          Il était professeur. Pendant la guerre contre l’Empire, il a envoyé soixante élèves au combat, et quatre sont revenus. Il veut un monde où l’Empire n’a jamais existé, où cette guerre n’a pas eu lieu et où ses élèves vivent encore. Des millions de gens n’y naîtraient jamais, et il évite d’y penser.
        </p>
        <p>
          Vos joueurs le rencontrent au scénario 14, <Link href="/campagne/scenarios/act-iv/the-aetherius-pylon">La Lumière du Pylône</Link>. Jouez-le poli et attentif. Il explique volontiers son idée, il répond aux insultes sans s’énerver, et il croit vraiment pouvoir convaincre.
        </p>
        <p>
          Quand il se bat, il attaque d’abord les personnages qui touchent au Pylône, à l’abri derrière des rayons de lumière brûlants. Comptez donc vos combattants. Si deux joueurs sur quatre travaillent sur la machine, il n’en reste que deux contre lui et ses gardes, et il leur faut un ou deux alliés.
        </p>
      </BookSection>

      <BookSection title="Combien d’ennemis mettre dans un combat">
        <p>
          Ces résultats viennent de combats simulés un grand nombre de fois, avec quatre personnages au niveau de l’acte indiqué. Ils se battaient sans se soigner ni se servir du décor, donc vos joueurs feront nettement mieux.
        </p>
        <div className="table-wrap">
          <table className="stat-table">
            <thead>
              <tr>
                <th>Adversaires</th>
                <th>Durée</th>
                <th>Personnages à terre</th>
                <th>Victoire du groupe</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>4 gardes (acte I)</td>
                <td>3 tours</td>
                <td>Rarement</td>
                <td>99 %</td>
              </tr>
              <tr>
                <td>1 centurion</td>
                <td>5 tours</td>
                <td>0 ou 1</td>
                <td>98 %</td>
              </tr>
              <tr>
                <td>1 kynreeve</td>
                <td>4 tours</td>
                <td>1</td>
                <td>95 %</td>
              </tr>
              <tr>
                <td>1 officier, 1 mage, 1 archer</td>
                <td>5 tours</td>
                <td>1</td>
                <td>87 %</td>
              </tr>
              <tr>
                <td>Vaelion et ses 3 gardes (vétérans)</td>
                <td>7 tours</td>
                <td>2</td>
                <td>74 %</td>
              </tr>
              <tr>
                <td>1 officier, 1 mage, 2 vétérans</td>
                <td>7 tours</td>
                <td>2 ou 3</td>
                <td>59 %</td>
              </tr>
              <tr>
                <td>1 officier et 4 vétérans (acte I)</td>
                <td>7 tours</td>
                <td>3 ou 4</td>
                <td>22 %</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          Méfiez-vous surtout du nombre. Un officier, un mage et un archer perdent presque neuf fois sur dix. Remplacez l’archer par deux vétérans, et le groupe ne gagne plus que six fois sur dix.
        </p>
        <BookHeading>Si vous n’avez pas quatre joueurs</BookHeading>
        <p>
          À deux ou trois joueurs, ajoutez un allié, ou retirez un ennemi si vous préférez. La page <Link href="/regles/creation-personnage">Création de personnage</Link> leur donne aussi une compétence de plus. À cinq, ajoutez un garde ou un vétéran.
        </p>
        <p>
          Contre un ennemi seul, augmentez plutôt sa Santé d’environ un quart par joueur au-dessus de quatre. Le centurion passe ainsi de 36 à 45 points pour cinq joueurs.
        </p>
        <BookHeading>Si le groupe est déjà fatigué</BookHeading>
        <p>
          Deux combats faciles sans nuit de repos valent un combat difficile. Regardez la Santé et les Blessures de chacun avant d’en lancer un autre.
        </p>
        <BookHeading>Si l’ennemi est trop fort</BookHeading>
        <p>
          Certains combats sont perdus d’avance, comme la rencontre avec Larethil et quatre soldats au premier scénario. Avant le premier coup, montrez le danger et au moins une issue. « Cinq elfes tiennent la cour, et les gardes sont déjà par terre. À côté de vous, personne ne surveille l’égout. »
        </p>
        <p>
          Si les joueurs s’entêtent, parlez franchement : « Si vous restez, vous allez mourir. » Ils ont le droit de rester, en sachant ce qu’ils risquent.
        </p>
      </BookSection>

      <RuleBox label="Conseil" title="Trois questions à se poser avant chaque combat">
        <ul>
          <li>Que veulent les ennemis, à part tuer les personnages ?</li>
          <li>À quel moment vont-ils s’arrêter ?</li>
          <li>Que peut-on utiliser dans le décor ?</li>
        </ul>
        <p>
          Trois bandits attendent le groupe sur un sentier de montagne. Ils veulent la mule et son chargement. Si leur chef tombe, les deux autres s’en iront. Derrière eux, un pont de corde traverse un torrent. Ajoutez les chiffres du bandit, et vous pouvez jouer.
        </p>
      </RuleBox>

      <BookSection title="Inventer un ennemi sans tout calculer">
        <p>
          Pour une bête inconnue, empruntez les chiffres d’un ennemi qui lui ressemble et changez la description.
        </p>
        <ul>
          <li><strong>Un loup</strong> se joue comme un garde. Décrivez deux yeux jaunes entre les arbres, puis les crocs.</li>
          <li><strong>Un troll</strong> se joue comme un officier. Il pue la viande pourrie, frappe avec ses deux bras et craint le feu.</li>
          <li><strong>Un fantôme de bibliothèque</strong> se joue comme un mort gardien. Il parle tout bas, et il veut qu’on repose le livre.</li>
        </ul>
        <p>
          Si vous tenez à modifier les chiffres, n’en changez qu’un, de 1 ou 2 points.
        </p>
      </BookSection>
    </BookPage>
  )
}
