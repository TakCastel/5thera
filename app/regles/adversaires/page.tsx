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
    note: 'Attaque en priorité le personnage qui porte l’objet important.'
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
    note: 'Armure 2. Perd un tour si on coupe le tuyau qui lui amène sa vapeur.'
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
    note: 'Si on la laisse faire, elle ronge ce qui protège le groupe au lieu d’attaquer les personnages.'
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
          Cette page rassemble les ennemis de la campagne. Pour chacun, vous trouverez ses chiffres, comment il se bat et comment le jouer. Vous pouvez aussi vous en servir pour inventer vos propres combats.
        </p>
        <p>
          Si vous ne savez pas encore comment se passe un combat, lisez d’abord la page <Link href="/regles/combat">Combat et blessures</Link>. Elle en raconte un du début à la fin.
        </p>
      </BookSection>

      <BookSection title="Comment lire les chiffres d’un ennemi">
        <p>
          Dans ce jeu, ce sont les joueurs qui lancent le dé à vingt faces, pour toucher un ennemi et aussi pour éviter ses coups. Vous, vous lancez seulement les dégâts. Un ennemi n’a donc besoin que de quatre chiffres.
        </p>
        <ul>
          <li><strong>La Santé</strong>, ce sont ses points de vie. À 0, il ne se bat plus.</li>
          <li><strong>La Garde</strong> est le total qu’un joueur doit faire pour le toucher.</li>
          <li><strong>L’Attaque</strong> est le total qu’un joueur doit faire pour éviter ses coups.</li>
          <li><strong>Les dégâts</strong> sont les dés que vous lancez quand il touche quelqu’un.</li>
        </ul>
        <p>
          Par exemple, un bandit a 11 en Garde et 11 en Attaque. Vous dites au joueur : « Il te saute dessus, fais 11 ou plus pour l’éviter. » Si le joueur rate, vous lancez 1d6, et son personnage perd autant de points de Santé.
        </p>
        <p>
          Certains ennemis ont une armure. « Armure 2 » veut dire que chaque coup leur fait 2 dégâts de moins. Si une épée fait 5 dégâts à un ennemi qui a une armure 2, il perd 3 points de Santé. Un coup qui touche fait quand même toujours au moins 1 dégât.
        </p>
        <p>
          « 2 attaques par tour » veut dire que l’ennemi frappe deux fois à son tour. Il peut frapper deux personnages différents, ou deux fois le même.
        </p>
        <p>
          Un ennemi se déplace comme un personnage. S’il est près de quelqu’un, il peut courir jusqu’à lui et le frapper dans le même tour. S’il est loin, il passe tout son tour à courir. Les archers et les mages attaquent de loin sans bouger.
        </p>
        <p>
          Choisissez qui il attaque en vous demandant ce qu’il veut. Si vous n’avez pas d’idée, il attaque le personnage le plus proche. Il ne frappe pas ceux qui sont déjà à terre.
        </p>
        <BookHeading>Quand les joueurs veulent le tromper</BookHeading>
        <p>
          Les joueurs vont parfois essayer de mentir à un ennemi, ou de passer dans son dos. Le chiffre qu’ils doivent atteindre, le DD, est de 10 + la compétence de l’ennemi. Si le scénario ne donne pas cette compétence, prenez celle-ci :
        </p>
        <ul>
          <li>+1 pour un garde ;</li>
          <li>+2 pour un vétéran ;</li>
          <li>+3 pour un mage de bataille ;</li>
          <li>+4 pour un officier.</li>
        </ul>
        <p>
          Pour mentir à un garde, un joueur doit donc faire 11 avec son Discours.
        </p>
      </BookSection>

      <Adversaires titre="Les soldats et les bandits" liste={MORTELS} />
      <BookSection>
        <BookHeading>Garde ou bandit</BookHeading>
        <p>
          C’est quelqu’un d’ordinaire. Il est mal payé et il n’a aucune envie de mourir aujourd’hui. Quand il attaque, il crie, pour se donner du courage et pour appeler ses camarades.
        </p>
        <p>
          Dès qu’il a perdu la moitié de sa Santé, il s’enfuit. Si les personnages lui barrent la route, il se rend. Et s’ils promettent de le laisser en vie, il leur raconte tout ce qu’il sait. C’est un bon moyen de donner des informations aux joueurs.
        </p>
        <BookHeading>Vétéran, soldat du Thalmor ou archer</BookHeading>
        <p>
          C’est un soldat d’expérience, et il garde son calme. Il réfléchit avant de frapper. Si un personnage porte un objet que ses chefs veulent récupérer, il attaque celui-là. Il s’en prend aussi à ceux qui sont gênés, par exemple parce qu’ils soutiennent un blessé.
        </p>
        <p>
          Vous croiserez souvent des soldats du Thalmor. C’est le parti qui gouverne les Hauts-Elfes, et ce sont les grands ennemis de la campagne. Leurs soldats se battent par deux. Le premier attaque de face, et pendant ce temps le second passe derrière. Dites-le aux joueurs quand ça arrive, pour qu’ils aient une chance de réagir.
        </p>
        <p>
          Si leur officier leur ordonne de reculer, ils obéissent sans paniquer. Ils reviendront plus tard, et ils seront plus nombreux.
        </p>
        <BookHeading>Mage de bataille</BookHeading>
        <p>
          C’est un mage qui se bat pour une armée. À son premier tour, il attaque rarement. Il préfère gêner le groupe. Il peut éblouir l’archer, remplir un couloir de fumée, ou faire pousser un mur de glace devant le guerrier. Ensuite, il lance ses sorts de loin.
        </p>
        <p>
          Il a très peur qu’on s’approche de lui. Si un personnage arrive à côté de lui, le mage panique et il passe tout son tour à se dégager. Le joueur a traversé toute la salle pour en arriver là, il l’a bien mérité.
        </p>
        <BookHeading>Officier</BookHeading>
        <p>
          C’est celui qui commande. Tant qu’il est debout, ses gardes ne s’enfuient pas. Il est venu chercher quelque chose de précis, et il s’en va dès qu’il l’a.
        </p>
        <p>
          Il y a deux officiers importants dans la campagne. Ils ont les mêmes chiffres, mais ils ne se jouent pas du tout de la même façon.
        </p>
        <p>
          <Pnj slug="mercenary-captain-cassian-vel">Cassian Vel</Pnj> est un capitaine de mercenaires. Au scénario 7, le groupe sort d’une ruine avec deux objets précieux, et les Hauts-Elfes ont payé Cassian pour les lui prendre. Il essaie toujours de discuter avant de se battre. Quand il a perdu la moitié de sa Santé, il abandonne. Il a des gens à payer, et il ne pourra pas le faire s’il est mort.
        </p>
        <p>
          <Pnj slug="justiciar-larethil">Larethil</Pnj> travaille pour le Thalmor. Elle porte le titre de justicière, et son travail consiste à faire disparaître ceux qui en savent trop. Elle poursuit le groupe dès le scénario 1. Elle reste toujours très calme, et elle est prête à sacrifier tous ses soldats s’il le faut.
        </p>
      </BookSection>

      <Adversaires titre="Les machines dwemers" liste={MACHINES} />
      <BookSection>
        <p>
          Les Dwemers étaient un peuple d’inventeurs. Ils ont disparu il y a des milliers d’années, et personne ne sait vraiment pourquoi. Mais ils ont laissé des ruines sous la terre, et des machines y montent toujours la garde. Les personnages en rencontreront quand ils exploreront l’une de ces ruines.
        </p>
        <BookHeading>Araignée ou sphère</BookHeading>
        <p>
          Ce sont de petits gardiens de métal. Certains font le tour de leur salle, toujours par le même chemin. D’autres dorment, et ils se réveillent s’ils sentent du bruit, de la chaleur ou une dalle qui bouge.
        </p>
        <p>
          On peut les éviter. Si les joueurs prennent le temps de regarder passer la machine une fois, ils connaissent son chemin et ils peuvent se glisser derrière elle.
        </p>
        <p>
          Une machine ne se rend jamais et ne s’enfuit jamais. Par contre, elle ne sort pas de sa salle. Si le combat tourne mal, les personnages peuvent donc courir jusqu’à la porte, et ils seront tranquilles de l’autre côté.
        </p>
        <BookHeading>Centurion</BookHeading>
        <p>
          C’est un géant de métal qui marche à la vapeur, et la plus dangereuse de ces machines. Prenez votre temps quand il se réveille. On entend d’abord un sifflement. Ensuite, des plaques de métal bougent dans le noir. Puis un bras énorme se lève, tout doucement.
        </p>
        <p>
          Il frappe le personnage le plus proche, ou celui qui fait le plus de bruit. Si le groupe reste devant lui à échanger des coups, il risque de perdre. Faites-le comprendre aux joueurs avant que le combat commence.
        </p>
        <p>
          Donnez-leur aussi de quoi s’en sortir. Un gros tuyau lui amène sa vapeur. Un joueur peut le remarquer avec un test de Perception DD 12. Ensuite, il peut le couper avec un test de Crochetage ou en tapant dessus. S’il tape dessus, il doit faire 13, comme pour toucher le centurion. Une fois le tuyau coupé, le centurion perd un tour.
        </p>
        <p>
          Et s’ils préfèrent s’enfuir, prévoyez une porte trop basse pour lui.
        </p>
      </BookSection>

      <Adversaires titre="Les morts et les démons" liste={SURNATURELS} />
      <BookSection>
        <BookHeading>Mort gardien</BookHeading>
        <p>
          Quand il était vivant, il avait promis de garder une porte ou une salle. Il est mort depuis longtemps, mais personne ne lui a dit d’arrêter. Il continue donc, et il attaque ceux qui veulent passer.
        </p>
        <p>
          On n’est pas toujours obligé de le combattre. Il laisse parfois passer ceux qui lui disent le bon nom, qui lui font un cadeau ou qui lui donnent un ordre dans sa langue. Pour trouver ce qu’il faut dire, un personnage doit connaître le sujet et réussir un test de Savoir DD 13.
        </p>
        <p>
          Par exemple, le mort garde le tombeau d’un roi, et un des personnages connaît très bien l’histoire. Son joueur réussit le test. Le personnage prononce le nom du roi, le mort s’écarte, et tout le groupe passe sans se battre.
        </p>
        <BookHeading>Nuée de diablotins</BookHeading>
        <p>
          Les diablotins sont de petits démons avec des ailes. Ils attaquent à une dizaine, et vous les jouez comme si c’était un seul ennemi. Quand la nuée n’a plus de Santé, ils sont tous partis.
        </p>
        <p>
          Leurs griffes font peu de mal. Le vrai problème, c’est qu’ils s’attaquent d’abord à ce qui protège le groupe, par exemple la coque du navire où il se trouve. Si personne ne les arrête, cette protection finit par céder.
        </p>
        <p>
          Prévenez donc les joueurs de ce qui est en train de se passer. « Ça gratte sous la coque, et une planche vient de craquer. »
        </p>
        <BookHeading>Drémora kynreeve</BookHeading>
        <p>
          Les Drémoras sont des guerriers démons. Ils viennent d’un autre monde, l’Oblivion, où vivent les Daedra. « Kynreeve », c’est un grade dans leur armée, à peu près comme un capitaine. Celui-ci en est très fier. Il se présente avant de se battre et il attend qu’on fasse pareil.
        </p>
        <p>
          Si un personnage le provoque en duel, il accepte toujours. Tant que le duel dure, il ne s’occupe plus des autres. Par contre, il méprise les gens qui lui tirent dessus de loin, et il se garde le plaisir de les tuer en dernier.
        </p>
        <p>
          Il tient toujours ses promesses, mais il respecte exactement les mots qu’il a dits, et rien de plus. Les joueurs malins peuvent s’en servir. S’ils arrivent à lui faire promettre quelque chose avant le duel, il le fera.
        </p>
      </BookSection>

      <Adversaires titre="Le grand méchant de la campagne" liste={VAELION} />
      <BookSection>
        <p>
          <Pnj slug="archmage-vaelion-sul">Vaelion Sul</Pnj> est un archimage, c’est-à-dire un très grand mage, et c’est un Haut-Elfe. Depuis le début de la campagne, c’est lui qui donne les ordres. Il a reconstruit une vieille machine de guerre, le Numidium, un géant de métal capable d’écraser une ville en marchant dessus.
        </p>
        <p>
          Les joueurs le rencontrent en personne seulement au scénario 14, <Link href="/campagne/scenarios/act-iv/the-aetherius-pylon">La Lumière du Pylône</Link>. Ils sont alors sur la lune, devant une autre machine, le Pylône, qui peut arrêter le géant. Pendant le combat, une partie du groupe essaie de la mettre en marche, et Vaelion essaie de les en empêcher.
        </p>
        <p>
          Il était professeur, et presque tous ses élèves sont morts à la guerre contre l’Empire. Avec le géant et le Pylône, il veut changer le passé. Si l’Empire n’a jamais existé, il n’y a pas eu de guerre, et ses élèves sont toujours en vie. Il est persuadé d’avoir raison, et il l’explique volontiers à ceux qui l’écoutent. Si on l’insulte, il ne s’énerve pas.
        </p>
        <p>
          Il attaque d’abord les personnages qui travaillent sur le Pylône. Des rayons de lumière brûlants traversent la salle, et il reste derrière ces rayons pour qu’on ait du mal à l’approcher.
        </p>
        <p>
          Faites attention au nombre de personnages qui se battent vraiment. Si deux joueurs sur quatre s’occupent de la machine, il n’en reste que deux contre Vaelion et ses gardes. Donnez-leur un ou deux alliés pour les aider.
        </p>
      </BookSection>

      <BookSection title="Combien d’ennemis mettre dans un combat">
        <p>
          Pour savoir si un combat est dangereux, nous l’avons fait jouer un grand nombre de fois par un ordinateur, avec quatre personnages. Leur niveau était celui de l’acte où le combat a lieu.
        </p>
        <p>
          L’ordinateur ne joue pas très bien. Ses personnages ne se soignent pas et ils ne se servent pas de ce qu’il y a autour d’eux. Vos joueurs s’en sortiront nettement mieux. Prenez donc ces chiffres comme une idée du danger, et rien de plus.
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
          Ce qui compte le plus, c’est le nombre d’ennemis. Regardez le tableau. Contre un officier, un mage et un archer, le groupe gagne presque neuf fois sur dix. Contre un officier, un mage et deux vétérans, il y a un seul ennemi de plus, et le groupe ne gagne plus que six fois sur dix.
        </p>
        <BookHeading>Si vous n’avez pas quatre joueurs</BookHeading>
        <p>
          Avec deux ou trois joueurs, donnez un allié au groupe, ou retirez un ennemi si vous ne voulez pas jouer d’allié. Avec cinq joueurs, ajoutez un garde ou un vétéran.
        </p>
        <p>
          Quand l’ennemi se bat tout seul, comme le centurion, augmentez plutôt sa Santé. Ajoutez à peu près un quart pour chaque joueur au-dessus de quatre. Le centurion a 36 points de Santé. Contre cinq joueurs, il en aura donc 45.
        </p>
        <BookHeading>Si le groupe est déjà fatigué</BookHeading>
        <p>
          Pensez aussi à ce qui s’est passé juste avant. Si le groupe fait deux combats faciles à la suite, sans une nuit de repos entre les deux, c’est aussi dur qu’un seul combat difficile.
        </p>
        <BookHeading>Si l’ennemi est trop fort</BookHeading>
        <p>
          Il y a des combats que les personnages ne peuvent pas gagner. Au premier scénario, par exemple, ils tombent sur Larethil et quatre de ses soldats, et la bonne idée est de s’enfuir. Dans ces cas-là, montrez aux joueurs que c’est dangereux avant le premier coup. Montrez-leur aussi au moins une sortie.
        </p>
        <p>
          S’ils n’ont pas l’air de comprendre, dites-le franchement : « Si vous restez, vous allez mourir. » Si leurs personnages meurent alors que personne ne les avait prévenus, ils vous en voudront, et ils auront raison.
        </p>
      </BookSection>

      <RuleBox label="Conseil" title="Trois questions à se poser avant chaque combat">
        <p>
          Quand vous préparez un combat, répondez à ces trois questions.
        </p>
        <ul>
          <li>Qu’est-ce que les ennemis veulent, à part tuer les personnages ?</li>
          <li>À quel moment est-ce qu’ils vont s’arrêter ?</li>
          <li>Qu’est-ce qu’il y a autour d’eux dont tout le monde peut se servir ?</li>
        </ul>
        <p>
          Par exemple, trois bandits attaquent le groupe sur un sentier. Ils veulent voler la mule et ce qu’elle porte. Si leur chef tombe, les deux autres s’en iront. Et derrière eux, il y a un pont de corde, que les joueurs auront sûrement envie de couper. Avec ça et les chiffres du bandit, votre combat est prêt.
        </p>
      </RuleBox>

      <BookSection title="Inventer un ennemi sans tout calculer">
        <p>
          Un jour, vos joueurs tomberont sur une bête qui n’est pas dans cette page. Vous n’avez pas besoin de lui inventer des chiffres. Prenez un ennemi qui lui ressemble et changez seulement la description. Les joueurs n’en sauront rien.
        </p>
        <ul>
          <li><strong>Pour un loup</strong>, prenez les chiffres du garde, et décrivez des crocs à la place de l’épée.</li>
          <li><strong>Pour un troll</strong>, prenez ceux de l’officier, et décidez qu’il a peur du feu.</li>
          <li><strong>Pour un fantôme dans une bibliothèque</strong>, prenez ceux du mort gardien, et faites-le parler tout bas.</li>
        </ul>
        <p>
          Si vous voulez quand même modifier les chiffres, n’en changez qu’un seul, de 1 ou 2 points.
        </p>
      </BookSection>
    </BookPage>
  )
}
