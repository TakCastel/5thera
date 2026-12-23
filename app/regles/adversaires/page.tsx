import Link from 'next/link'
import { Adversaires, type Adversaire } from '@/components/Adversaires'
import { BookHeading } from '@/components/BookHeading'
import { BookPage } from '@/components/BookPage'
import { BookSection } from '@/components/BookSection'
import { Pnj } from '@/components/Pnj'
import { RuleBox } from '@/components/RuleBox'

export const metadata = { title: 'Bestiaire et adversaires' }

const MORTELS: readonly Adversaire[] = [
  { nom: 'Garde ou bandit', sante: 8, garde: 11, attaque: 11, degats: '1d6', note: 'Fuit ou se rend à la moitié de sa Santé.' },
  {
    nom: 'Vétéran, soldat du Thalmor, archer',
    sante: 12,
    garde: 12,
    attaque: 13,
    degats: '1d8',
    note: 'Vise le personnage qui porte l’objet important.'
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
  { nom: 'Araignée ou sphère dwemer', sante: 10, garde: 13, attaque: 13, degats: '1d6', note: 'Armure 1. Ne quitte pas sa salle.' },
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
  { nom: 'Mort gardien', sante: 14, garde: 12, attaque: 14, degats: '1d8', note: 'Les sorts de Guérison le blessent, avec 1d6 dégâts de plus.' },
  {
    nom: 'Nuée de diablotins',
    sante: 8,
    garde: 12,
    attaque: 12,
    degats: '1d4',
    note: 'Si on la laisse faire, ronge ce qui protège le groupe au lieu d’attaquer.'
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

      <BookSection title="Lire un profil">
        <p>
          Un adversaire tient en quelques chiffres. La Garde est le total que le joueur doit atteindre pour le toucher. L’Attaque est le total qu’il doit atteindre pour éviter ses coups. Les joueurs lancent le dé dans les deux cas, et vous lancez seulement les dégâts.
        </p>
        <p>
          Un bandit a 11 en Garde et 11 en Attaque. Vous dites : « Il te saute dessus, fais 11 ou plus pour l’éviter. » Si le joueur rate, vous lancez 1d6 et son personnage perd autant de points de Santé.
        </p>
        <p>
          « Armure 2 » veut dire que l’adversaire retire 2 dégâts à chaque coup reçu. Une épée qui fait 5 dégâts à un centurion lui enlève 3 points de Santé. Il en perd toujours au moins 1. « 2 attaques par tour » veut dire qu’il peut frapper deux personnages, ou deux fois le même.
        </p>
        <p>
          Pour lui mentir ou passer dans son dos, le DD est de 10 + sa compétence. Si le scénario ne la donne pas, comptez +1 pour un garde, +2 pour un vétéran, +3 pour un mage de bataille et +4 pour un officier. Pour baratiner un garde, il faut donc faire 11.
        </p>
      </BookSection>

      <Adversaires titre="Les mortels" liste={MORTELS} />
      <BookSection>
        <BookHeading>Garde ou bandit</BookHeading>
        <p>
          C’est un type ordinaire, mal payé, et il n’a aucune envie de mourir ici. Il crie avant de frapper, pour se donner du courage et pour appeler ses camarades.
        </p>
        <p>
          Dès qu’il a perdu la moitié de sa Santé, il s’enfuit. Si on lui barre la route, il se rend. Et si les joueurs lui promettent la vie sauve, il raconte tout ce qu’il sait.
        </p>
        <BookHeading>Vétéran, soldat du Thalmor, archer</BookHeading>
        <p>
          Il en a vu d’autres et il garde son calme. Il cherche des yeux le personnage qui porte l’objet volé, ou celui qui soutient un blessé, et tous ses coups sont pour lui.
        </p>
        <p>
          Les soldats du Thalmor, le parti qui dirige les Hauts-Elfes, travaillent par deux. Le premier attaque de face pendant que le second passe derrière. Décrivez-le à voix haute, pour que les joueurs aient une chance de réagir. Si leur chef ordonne le repli, ils reculent en bon ordre et reviennent plus nombreux.
        </p>
        <BookHeading>Mage de bataille</BookHeading>
        <p>
          Il attaque rarement tout de suite. Il éblouit les archers, remplit le passage de fumée ou dresse un mur de givre devant le guerrier. Puis il frappe de loin.
        </p>
        <p>
          Si quelqu’un arrive jusqu’à lui, il panique et passe son tour à se dégager. Le joueur a traversé toute la salle pour ça, laissez-le en profiter.
        </p>
        <BookHeading>Officier</BookHeading>
        <p>
          Il est venu chercher quelque chose, et il s’en ira dès qu’il l’aura. Tant qu’il est debout, ses gardes ne s’enfuient pas. Voici deux officiers de la campagne, et ils ne se ressemblent pas du tout.
        </p>
        <p>
          <Pnj slug="mercenary-captain-cassian-vel">Cassian Vel</Pnj>, le capitaine mercenaire du scénario 7, essaie toujours de négocier avant de dégainer. Quand il a perdu la moitié de sa Santé, il se retire. Il a des hommes à payer, et il ne pourra pas le faire s’il est mort.
        </p>
        <p>
          <Pnj slug="justiciar-larethil">Larethil</Pnj> est la justicière du Thalmor qui poursuit le groupe dès le scénario 1. S’il le faut, elle sacrifie tous ses soldats sans élever la voix.
        </p>
      </BookSection>

      <Adversaires titre="Les machines dwemers" liste={MACHINES} />
      <BookSection>
        <BookHeading>Araignée ou sphère</BookHeading>
        <p>
          Les Dwemers étaient un peuple d’ingénieurs. Ils ont disparu il y a des milliers d’années, mais leurs gardiens de métal font toujours la même ronde dans les ruines. Certains dorment. Le bruit, la chaleur ou une dalle qui bouge les réveillent.
        </p>
        <p>
          Un groupe patient peut les regarder passer une fois, repérer leur trajet et se faufiler derrière. Ces machines ne se rendent jamais. Mais elles ne quittent pas leur salle, et il suffit parfois de passer la porte en courant.
        </p>
        <BookHeading>Centurion</BookHeading>
        <p>
          C’est un géant de métal qui marche à la vapeur, le plus dangereux des gardiens dwemers. Faites durer son réveil. On entend un sifflement, puis des plaques se déplient dans l’ombre et un bras énorme se lève lentement. Il frappe le personnage le plus proche ou le plus bruyant.
        </p>
        <p>
          Si le groupe reste planté au milieu de la salle à échanger des coups, il peut perdre. Les joueurs doivent le comprendre avant de commencer.
        </p>
        <p>
          Donnez-leur aussi de quoi s’en sortir. Un tuyau envoie sa vapeur au centurion, et on peut l’atteindre. Un joueur le repère avec Perception DD 12, puis le coupe avec Crochetage ou en le frappant (Garde 13). Le centurion perd alors un tour. Prévoyez aussi une porte trop basse pour lui, si les joueurs préfèrent courir.
        </p>
      </BookSection>

      <Adversaires titre="Les morts et les Daedra" liste={SURNATURELS} />
      <BookSection>
        <BookHeading>Mort gardien</BookHeading>
        <p>
          De son vivant, il avait promis de garder une porte ou une salle. Il est mort, et personne ne lui a dit d’arrêter.
        </p>
        <p>
          On peut parfois le convaincre avec un nom, une offrande ou un ordre dans la bonne langue. Si un personnage a le bon domaine de Savoir et réussit un test DD 13, tout le groupe passe sans combattre. Il murmure le nom du vieux roi, et le mort s’écarte.
        </p>
        <BookHeading>Nuée de diablotins</BookHeading>
        <p>
          Une dizaine de petits démons ailés, que vous jouez comme un seul adversaire. Leurs griffes font peu de mal, mais ils s’en prennent d’abord à ce qui protège le groupe, comme la coque d’un navire ou un cercle magique.
        </p>
        <p>
          Dites aux joueurs ce que la nuée est en train de ronger. « Ça gratte sous la coque, et une planche vient de craquer. » S’ils ne font rien, la protection finira par céder.
        </p>
        <BookHeading>Drémora kynreeve</BookHeading>
        <p>
          Les Drémoras sont des guerriers d’Oblivion, le monde des Daedra, et le kynreeve est l’un de leurs officiers. Il est fier de son rang et se présente avant de combattre. Si quelqu’un le provoque en duel, il accepte et ne s’occupe plus des autres tant que le duel dure.
        </p>
        <p>
          Il tient toujours parole, au mot près, et des joueurs malins lui feront promettre quelque chose d’utile. Il méprise les gens qui lui tirent dessus de loin et les garde pour la fin.
        </p>
      </BookSection>

      <Adversaires titre="L’archimage" liste={VAELION} />
      <BookSection>
        <p>
          <Pnj slug="archmage-vaelion-sul">Vaelion Sul</Pnj> est le grand ennemi de la campagne. On ne le rencontre en personne qu’au scénario 14, <Link href="/campagne/scenarios/act-iv/the-aetherius-pylon">La Lumière du Pylône</Link>. Les personnages essaient alors de mettre en marche la machine qui peut arrêter son colosse.
        </p>
        <p>
          Il est sûr d’avoir raison et il explique volontiers pourquoi. Les insultes glissent sur lui.
        </p>
        <p>
          Il frappe d’abord les personnages qui travaillent sur le Pylône. Des rayons de lumière dangereux traversent la salle, et il reste derrière pour qu’on ait du mal à l’approcher. Si deux joueurs sur quatre s’occupent de la machine, il n’en reste que deux pour se battre. Donnez-leur un ou deux alliés.
        </p>
      </BookSection>

      <BookSection title="Un combat à la bonne taille">
        <p>
          Nous avons fait jouer ces combats par un ordinateur, avec quatre personnages du niveau de l’acte. Ils ne se soignaient pas et ne se servaient pas du décor. À votre table, un groupe un peu malin s’en sortira nettement mieux. Ces chiffres donnent seulement une idée du danger.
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
          Le nombre d’adversaires compte plus que leur force. Contre l’officier, le mage et l’archer, le groupe gagne presque neuf fois sur dix. Avec un adversaire de plus, il ne gagne plus que six fois sur dix.
        </p>
        <p>
          Avec trois joueurs, retirez un adversaire ou donnez-leur un allié. Avec cinq, ajoutez un garde ou un vétéran. Si l’adversaire se bat seul, augmentez plutôt sa Santé d’environ un quart pour chaque joueur après le quatrième. Contre cinq joueurs, le centurion passe de 36 à 45.
        </p>
        <p>
          Pensez aussi à la fatigue. Deux combats faciles à la suite, sans une nuit de repos, valent un combat difficile.
        </p>
        <p>
          Enfin, il y a des combats qu’il faut fuir, comme celui contre Larethil et ses soldats au premier scénario. Montrez le danger avant le premier coup, et montrez au moins une sortie.
        </p>
        <p>
          Dites-le franchement s’il le faut : « Si vous restez, vous allez mourir. » Si les personnages meurent sans que les joueurs aient compris le danger, ils vous en voudront, et ils auront raison.
        </p>
      </BookSection>

      <RuleBox label="Conseil" title="Trois questions avant chaque combat">
        <p>
          Que veulent les adversaires, à part tuer les personnages ? Quand vont-ils s’arrêter ? Qu’y a-t-il autour d’eux dont tout le monde peut se servir ?
        </p>
        <p>
          Par exemple, trois bandits veulent la mule et son chargement. Ils partiront si leur chef tombe, et il y a un pont de corde derrière eux. Avec ça et les chiffres du profil, votre scène est prête.
        </p>
      </RuleBox>

      <BookSection title="Un loup sous l’armure du garde">
        <p>
          Dix profils suffisent pour presque toute la campagne, il faut juste les déguiser. Pour un loup, prenez les chiffres du garde et décrivez des crocs. Pour un troll, prenez l’officier et donnez-lui peur du feu. Pour le spectre d’une bibliothèque, prenez le mort gardien et faites-le parler tout bas.
        </p>
        <p>
          Si vous touchez aux chiffres, n’en changez qu’un à la fois, de 1 ou 2 points.
        </p>
      </BookSection>
    </BookPage>
  )
}
