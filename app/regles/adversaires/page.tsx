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
    note: 'Vise le porteur de l’objet important.'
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
  { nom: 'Araignée ou sphère dwemer', sante: 10, garde: 13, attaque: 13, degats: '1d6', note: 'Armure 1.' },
  {
    nom: 'Centurion dwemer',
    sante: 36,
    garde: 13,
    attaque: 16,
    degats: '2d6',
    note: 'Armure 2. Perd un tour si son conduit est coupé.'
  }
]

const SURNATURELS: readonly Adversaire[] = [
  { nom: 'Mort gardien', sante: 14, garde: 12, attaque: 14, degats: '1d8', note: 'Craint la Guérison, +1d6 dégâts.' },
  {
    nom: 'Nuée de diablotins',
    sante: 8,
    garde: 12,
    attaque: 12,
    degats: '1d4',
    note: 'Si on la laisse faire, ronge une protection au lieu d’attaquer.'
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
          Un adversaire tient en quelques chiffres. Pour le toucher, un joueur doit atteindre sa Garde. Pour éviter ses coups, il doit atteindre son Attaque. Les joueurs lancent le dé dans les deux cas, et vous ne lancez que les dégâts.
        </p>
        <p>
          Un bandit a 11 en Garde et 11 en Attaque. Vous dites : « Il te saute dessus, fais 11 ou plus pour l’éviter. » Le joueur rate, vous lancez 1d6, il perd autant de Santé.
        </p>
        <p>
          Certains ont une armure. Retirez ce chiffre à chaque coup reçu, en laissant toujours passer au moins 1 dégât. Une épée qui fait 5 à un centurion (armure 2) lui enlève 3. Avec deux attaques par tour, un adversaire peut frapper deux personnages ou deux fois le même.
        </p>
        <p>
          Hors combat, pour lui mentir ou passer dans son dos, le DD est 10 + sa compétence. Si sa fiche ne dit rien, comptez +1 pour un garde, +2 pour un vétéran, +3 pour un mage de bataille et +4 pour un officier. Baratiner un garde demande donc 11.
        </p>
      </BookSection>

      <Adversaires titre="Les mortels" liste={MORTELS} />
      <BookSection>
        <BookHeading>Garde ou bandit</BookHeading>
        <p>
          Un type ordinaire, un travail dangereux et une paie de misère. Il n’a aucune envie de mourir ici. Il crie avant de frapper, pour se donner du courage et pour appeler ses collègues.
        </p>
        <p>
          À la moitié de sa Santé, il s’enfuit. Si on lui barre la route, il se rend. Promettez-lui la vie sauve et il racontera tout ce qu’il sait.
        </p>
        <BookHeading>Vétéran, soldat du Thalmor, archer</BookHeading>
        <p>
          Il a fait la guerre et il garde son calme. Il cherche des yeux le personnage le plus important, celui de l’objet volé ou celui du blessé à soutenir, et il concentre ses coups sur lui.
        </p>
        <p>
          Les soldats du Thalmor, le parti qui dirige les Hauts-Elfes, travaillent par deux. Le premier occupe la cible, le second la contourne. Décrivez-le à voix haute pour laisser aux joueurs une chance de réagir. Si leur chef ordonne le repli, ils reculent en bon ordre et reviennent plus nombreux.
        </p>
        <BookHeading>Mage de bataille</BookHeading>
        <p>
          Il attaque rarement tout de suite. Il éblouit les archers, remplit le passage de fumée ou dresse un mur de givre devant le guerrier. Puis il frappe de loin.
        </p>
        <p>
          Si quelqu’un arrive au contact, il panique et passe son tour à se dégager. Le joueur a traversé toute la salle pour ça, laissez-le en profiter.
        </p>
        <BookHeading>Officier</BookHeading>
        <p>
          Il est venu chercher quelque chose et s’en ira dès qu’il l’aura. Tant qu’il est debout, ses gardes ne s’enfuient pas. Le reste dépend de son caractère.
        </p>
        <p>
          <Pnj slug="mercenary-captain-cassian-vel">Cassian Vel</Pnj>, le capitaine mercenaire du scénario 7, essaie toujours de négocier avant de dégainer. À la moitié de sa Santé, il se retire. Un mort ne paie pas ses hommes.
        </p>
        <p>
          <Pnj slug="justiciar-larethil">Larethil</Pnj> est la justicière du Thalmor qui poursuit le groupe dès le scénario 1. Si la mission l’exige, elle sacrifie tous ses soldats sans élever la voix.
        </p>
      </BookSection>

      <Adversaires titre="Les machines dwemers" liste={MACHINES} />
      <BookSection>
        <BookHeading>Araignée ou sphère</BookHeading>
        <p>
          Les Dwemers étaient un peuple d’ingénieurs. Ils ont disparu, et leurs gardiens mécaniques font toujours la même ronde dans les ruines depuis des milliers d’années. Le bruit, la chaleur ou une dalle qui bouge les réveillent.
        </p>
        <p>
          Un groupe patient peut les regarder passer une fois, repérer le trajet et se faufiler derrière. Une fois lancées, ces machines ne se rendent jamais. Mais elles ne quittent pas leur salle, et il suffit parfois de passer la porte en courant.
        </p>
        <BookHeading>Centurion</BookHeading>
        <p>
          Un géant de métal qui marche à la vapeur, le plus dangereux des gardiens dwemers. Faites-le attendre. On entend d’abord un sifflement, puis des plaques se déplient dans l’ombre, et il met plusieurs secondes à lever le bras. Il frappe le personnage le plus proche ou le plus bruyant.
        </p>
        <p>
          Un groupe planté au milieu de la salle à échanger des coups peut perdre. Les joueurs doivent le comprendre avant de commencer.
        </p>
        <p>
          Donnez-leur aussi de quoi s’en sortir. Placez toujours un conduit de vapeur accessible. On le repère avec Perception DD 12, puis on le coupe avec Crochetage ou d’un coup contre une Garde de 13. Le centurion perd alors un tour. Prévoyez aussi une porte trop basse pour lui, s’ils préfèrent courir.
        </p>
      </BookSection>

      <Adversaires titre="Les morts et les Daedra" liste={SURNATURELS} />
      <BookSection>
        <BookHeading>Mort gardien</BookHeading>
        <p>
          De son vivant, il avait promis de garder une porte ou une salle. Personne ne lui a dit d’arrêter.
        </p>
        <p>
          On peut parfois se faire reconnaître de lui, avec un nom, un ordre dans la bonne langue ou une offrande. Un personnage qui a le bon Savoir fait passer tout le groupe sans combattre avec un test DD 13. Il murmure le nom du vieux roi, et le mort s’écarte.
        </p>
        <BookHeading>Nuée de diablotins</BookHeading>
        <p>
          Une dizaine de petits démons ailés, à jouer comme un seul adversaire. Ils font peu de mal. Ils s’en prennent d’abord à ce qui protège le groupe, comme la coque d’un navire, un cercle magique ou la concentration d’un mage.
        </p>
        <p>
          Dites aux joueurs ce que la nuée est en train de ronger. « Ça gratte sous la coque, et une planche vient de craquer. » S’ils ne font rien, la protection finira par céder.
        </p>
        <BookHeading>Drémora kynreeve</BookHeading>
        <p>
          Les Drémoras sont des guerriers d’Oblivion, le monde des Daedra, et le kynreeve est l’un de leurs officiers. Il est fier de son rang et se présente avant de combattre. Provoqué en duel, il accepte et oublie tous les autres jusqu’à la fin du duel.
        </p>
        <p>
          Il respecte sa parole à la lettre, et des joueurs malins lui feront promettre quelque chose d’utile. Il méprise les gens qui lui tirent dessus de loin. Il les garde pour la fin.
        </p>
      </BookSection>

      <Adversaires titre="L’archimage" liste={VAELION} />
      <BookSection>
        <p>
          <Pnj slug="archmage-vaelion-sul">Vaelion Sul</Pnj> est le grand ennemi de la campagne. On ne le rencontre en personne qu’au scénario 14, <Link href="/campagne/scenarios/act-iv/the-aetherius-pylon">La Lumière du Pylône</Link>. Les personnages essaient alors de mettre en marche la machine qui peut arrêter son colosse.
        </p>
        <p>
          Il est sûr d’avoir raison et il explique volontiers ses projets à qui veut l’écouter. Les insultes glissent sur lui.
        </p>
        <p>
          Il frappe d’abord les personnages qui travaillent sur le Pylône. Des rayons de lumière dangereux traversent la salle, et il reste derrière pour qu’on ait du mal à l’approcher. Dans un groupe de quatre, si deux s’occupent de la machine, il n’en reste que deux pour se battre. Donnez-leur un ou deux alliés.
        </p>
      </BookSection>

      <BookSection title="Doser une rencontre">
        <p>
          Nous avons simulé ces combats avec quatre personnages (les PJ du tableau) au niveau attendu pour l’acte, sans soins et sans décor. À votre table, un groupe qui prépare le terrain s’en sortira nettement mieux. Lisez ces chiffres comme une idée du danger.
        </p>
        <div className="table-wrap">
          <table className="stat-table">
            <thead>
              <tr>
                <th>Rencontre pour 4 PJ</th>
                <th>Durée</th>
                <th>PJ à terre</th>
                <th>Victoire</th>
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
          Le nombre d’adversaires compte plus que leur force. Regardez l’officier, le mage et l’archer : le groupe gagne presque neuf fois sur dix. Ajoutez un seul vétéran, et il ne gagne plus que six fois sur dix.
        </p>
        <p>
          Avec trois joueurs, retirez un adversaire ou donnez-leur un allié. Avec cinq, ajoutez un garde ou un vétéran. Si l’adversaire est seul, augmentez plutôt sa Santé d’environ un quart pour chaque joueur après le quatrième. À cinq contre un centurion, il passe de 36 à 45.
        </p>
        <p>
          Pensez à la fatigue. Deux combats faciles sans une nuit de repos entre les deux valent un combat difficile.
        </p>
        <p>
          Enfin, certaines rencontres sont faites pour être fuies, comme Larethil et son escouade au premier scénario. Montrez le danger avant le premier coup, et montrez au moins une sortie. Dites-le franchement s’il le faut : « Si vous restez, vous allez mourir. » Un groupe tué sans avoir compris vous en voudra, et il aura raison.
        </p>
      </BookSection>

      <RuleBox label="Conseil" title="Trois questions avant chaque combat">
        <p>
          Que veulent les adversaires, à part tuer les personnages ? Quand vont-ils s’arrêter ? Qu’est-ce qui peut servir aux deux camps dans la salle ?
        </p>
        <p>
          Trois bandits veulent la mule et son chargement. Ils partiront si leur chef tombe. Il y a un pont de corde derrière eux. Avec ça et les chiffres du profil, votre scène est prête.
        </p>
      </RuleBox>

      <BookSection title="Habiller un profil">
        <p>
          Dix profils suffisent pour toute la campagne, il faut juste les déguiser. Pour un loup, prenez le garde et décrivez des crocs. Pour un troll, prenez l’officier et donnez-lui peur du feu. Pour le spectre d’une bibliothèque, prenez le mort gardien et faites-le parler tout bas.
        </p>
        <p>
          Si vous touchez aux chiffres, n’en changez qu’un à la fois, de 1 ou 2 points.
        </p>
      </BookSection>
    </BookPage>
  )
}
