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
    note: 'Vise celui qui porte l’objet important.'
  },
  {
    nom: 'Mage de bataille',
    sante: 12,
    garde: 13,
    attaque: 14,
    degats: '1d10',
    note: 'Reste à distance et couvre les siens avec de la fumée.'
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
  { nom: 'Mort gardien', sante: 14, garde: 12, attaque: 14, degats: '1d8', note: 'Craint la Guérison, qui lui inflige +1d6 dégâts.' },
  {
    nom: 'Nuée de diablotins',
    sante: 8,
    garde: 12,
    attaque: 12,
    degats: '1d4',
    note: 'Ronge une protection au lieu d’attaquer, si on la laisse faire.'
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
          Un adversaire tient en quelques chiffres. Sa Garde est le total qu’un joueur doit atteindre pour le toucher, et son
          Attaque celui qu’un joueur doit atteindre pour éviter ses coups. Vous n’avez donc jamais à lancer le dé, sauf pour les
          dégâts, et vous pouvez garder toute votre attention pour la scène.
        </p>
        <p>
          Certains ont une armure. Retirez alors ce chiffre de chaque coup qu’ils reçoivent, en laissant toujours passer au
          moins 1 dégât. Ceux qui ont deux attaques peuvent viser deux personnages différents, ou frapper deux fois le même.
        </p>
        <p>
          En dehors des combats, le DD vaut 10 + la compétence du PNJ. Si sa fiche ne dit rien, comptez +1 pour un garde, +2
          pour un vétéran, +3 pour un mage de bataille et +4 pour un officier, ce qui donne des DD de 11 à 14.
        </p>
      </BookSection>

      <Adversaires titre="Les mortels" liste={MORTELS} />
      <BookSection>
        <BookHeading>Garde ou bandit</BookHeading>
        <p>
          C’est quelqu’un d’ordinaire qui fait un travail dangereux pour un peu d’argent. Il n’a aucune envie d’y laisser la
          vie. Avant de frapper, il crie pour se donner du courage et pour que ses collègues arrivent. Dès qu’il a perdu la
          moitié de sa Santé, il s’en va, à moins que quelqu’un ne lui barre la route. S’il est capturé, il parlera volontiers
          en échange de la vie sauve.
        </p>
        <BookHeading>Vétéran, soldat du Thalmor, archer</BookHeading>
        <p>
          Lui a déjà connu la guerre. Il garde son calme. Il repère le personnage qui compte le plus dans la scène, par exemple celui qui porte l’objet que tout le monde cherche ou celui qui soutient un blessé, et il concentre ses coups sur lui. Les soldats du Thalmor, le parti qui dirige les Hauts-Elfes, travaillent par deux. Le premier occupe la cible pendant que le second la contourne, et vous pouvez le décrire à voix haute pour que les joueurs aient une chance de réagir. Si leur chef ordonne le repli, ils se retirent en bon ordre et reviendront plus nombreux.
        </p>
        <BookHeading>Mage de bataille</BookHeading>
        <p>
          Il commence rarement par attaquer. Il lance d’abord une lumière dans les yeux des archers, il met de la fumée sur le
          passage ou il dresse un mur de givre entre le guerrier et sa cible. Ensuite seulement, il frappe de loin. Si quelqu’un
          parvient à son contact, il perd son sang-froid et consacre son tour à se dégager. Laissez cette satisfaction au joueur
          qui a traversé toute la salle pour l’atteindre.
        </p>
        <BookHeading>Officier</BookHeading>
        <p>
          Un officier est venu chercher quelque chose, et il s’en ira dès qu’il l’aura obtenu. Tant qu’il est debout, ses gardes ne s’enfuient pas. Pour le reste, tout dépend de la personne. <Pnj slug="mercenary-captain-cassian-vel">Cassian Vel</Pnj>, le capitaine mercenaire du scénario 7, essaie toujours de négocier avant de dégainer. Il se retire quand il a perdu la moitié de sa Santé, car il doit rester en vie pour payer ses hommes. <Pnj slug="justiciar-larethil">Larethil</Pnj>, la justicière du Thalmor qui poursuit le groupe dès le scénario 1, sacrifie au contraire tous ses soldats si la mission l’exige, sans élever la voix.
        </p>
      </BookSection>

      <Adversaires titre="Les machines dwemers" liste={MACHINES} />
      <BookSection>
        <BookHeading>Araignée ou sphère</BookHeading>
        <p>
          Les Dwemers, un peuple d’ingénieurs disparu, ont laissé dans leurs ruines des gardiens mécaniques qui font la même ronde depuis des milliers d’années. Ces machines réagissent au bruit, à la chaleur et aux dalles que l’on déplace. Un groupe patient peut les regarder passer une fois, repérer le trajet et se faufiler derrière elles. Une fois lancées, elles ne se rendent pas, mais elles ne poursuivent personne en dehors de leur salle. Il suffit donc parfois de franchir la porte.
        </p>
        <BookHeading>Centurion</BookHeading>
        <p>
          C’est un géant de métal animé par la vapeur, le plus dangereux des gardiens dwemers. Prenez le temps de l’annoncer. On entend d’abord la vapeur, puis on voit les plaques se déplier dans l’ombre, et il lui faut plusieurs secondes pour lever le bras. Il frappe le personnage le plus proche ou celui qui fait le plus de bruit. Un groupe qui reste au milieu de la salle à échanger des coups peut tout à fait perdre, et il faut que les joueurs le comprennent avant de commencer.
        </p>
        <p>
          Donnez-leur aussi de quoi s’en sortir. Placez toujours un conduit accessible, que l’on trouve avec Perception DD 12 et
          que l’on coupe avec Crochetage ou avec un coup bien placé contre une Garde de 13. Le centurion perd alors un tour.
          Prévoyez également une porte trop basse pour lui, au cas où ils préféreraient courir.
        </p>
      </BookSection>

      <Adversaires titre="Les morts et les Daedra" liste={SURNATURELS} />
      <BookSection>
        <BookHeading>Mort gardien</BookHeading>
        <p>
          C’est un mort qui avait promis, de son vivant, de garder une salle ou une porte, et qui continue. On peut parfois se faire reconnaître de lui en prononçant un nom, en donnant un ordre dans la bonne langue ou en déposant une offrande. Un personnage qui possède le Savoir approprié peut ainsi faire passer tout le groupe sans combattre, avec un test DD 13.
        </p>
        <BookHeading>Nuée de diablotins</BookHeading>
        <p>
          Les diablotins sont de petits démons ailés. Une nuée en compte une dizaine, que l’on traite comme un seul adversaire. Ils font peu de mal, mais ils s’attaquent d’abord à ce qui protège le groupe, comme la coque d’un navire, un cercle magique ou la concentration d’un mage. Prévenez les joueurs de ce que la nuée est en train de ronger. S’ils ne s’en occupent pas, la protection finira par céder.
        </p>
        <BookHeading>Drémora kynreeve</BookHeading>
        <p>
          Les Drémoras sont des guerriers d’Oblivion, le monde des Daedra, et le kynreeve est l’un de leurs officiers. Il est fier de son rang et il se présente avant de combattre. Si quelqu’un le provoque en duel, il accepte, et il ne s’occupe plus des autres tant que ce duel dure. Il respecte aussi à la lettre toute parole donnée, et des joueurs malins peuvent donc lui faire promettre quelque chose d’utile. Il méprise ceux qui lui tirent dessus de loin et les garde pour la fin.
        </p>
      </BookSection>

      <Adversaires titre="L’archimage" liste={VAELION} />
      <BookSection>
        <p>
          <Pnj slug="archmage-vaelion-sul">Vaelion Sul</Pnj> est le grand adversaire de la campagne. Il n’apparaît en personne qu’au scénario 14, <Link href="/campagne/scenarios/act-iv/the-aetherius-pylon">Le Pylône d’Aetherius</Link>, quand les personnages essaient de mettre en marche la machine qui peut arrêter son colosse. Il est convaincu d’avoir raison et il explique volontiers ce qu’il fait à ceux qui veulent l’écouter. Les provocations ne l’atteignent pas.
        </p>
        <p>
          Il frappe en priorité ceux qui travaillent sur le Pylône. De dangereux rayons de lumière traversent la salle, et il se place derrière eux pour qu’on ait du mal à l’approcher. Si deux personnages sont occupés par la machine, il n’en reste que deux pour se battre. Donnez alors au groupe un ou deux alliés pour les aider.
        </p>
      </BookSection>

      <BookSection title="Doser une rencontre">
        <p>
          Pour établir ce tableau, nous avons simulé des combats avec quatre personnages au niveau attendu pour l’acte, sans
          soins et sans décor. À votre table, un groupe qui prépare le terrain s’en sortira nettement mieux. Prenez donc ces
          chiffres comme une indication du danger.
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
          Vous remarquerez que le nombre d’adversaires compte plus que leur force. Il suffit d’ajouter un vétéran à un combat
          difficile pour que l’issue se joue à pile ou face. Si vous n’avez que trois joueurs, retirez un adversaire ou
          confiez-leur un allié. À cinq, ajoutez un garde ou un vétéran. Quand l’adversaire est seul, donnez-lui plutôt environ
          un quart de Santé en plus par joueur au-delà du quatrième.
        </p>
        <p>
          Tenez compte aussi de la fatigue. Deux combats faciles, sans une nuit de repos entre les deux, valent un combat
          difficile.
        </p>
        <p>
          Enfin, certaines rencontres sont faites pour être fuies, comme Larethil et son escouade au premier scénario. Les joueurs doivent le comprendre avant le premier coup, et ils doivent voir au moins une sortie. Dites-le franchement s’il le faut. Un groupe qui meurt parce qu’il n’avait pas compris la situation vous en voudra, et il aura raison.
        </p>
      </BookSection>

      <RuleBox label="Conseil" title="Trois questions avant chaque combat">
        <p>
          Avant de sortir les dés, demandez-vous ce que veulent les adversaires, en dehors de tuer les personnages. Demandez-vous
          ensuite à quel moment ils s’arrêteront. Cherchez enfin ce qui, dans la salle, pourrait servir aux deux camps. Une fois
          que vous avez ces trois réponses, les quatre chiffres du profil vous suffiront pour mener la scène.
        </p>
      </RuleBox>

      <BookSection title="Habiller un profil">
        <p>
          Dix profils suffisent pour toute la campagne, parce que l’on peut les habiller de bien des façons. Pour un loup, prenez
          le garde et décrivez des crocs. Pour un troll, prenez l’officier et donnez-lui peur du feu. Pour le spectre d’une
          bibliothèque, partez du mort gardien et faites-le parler à voix basse. Si vous touchez aux chiffres, n’en changez
          qu’un à la fois, de 1 ou 2 points.
        </p>
      </BookSection>
    </BookPage>
  )
}
