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
    note: 'Reste à distance, couvre les siens avec de la fumée.'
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
  { nom: 'Mort gardien', sante: 14, garde: 12, attaque: 14, degats: '1d8', note: 'Craint la Guérison : +1d6 dégâts.' },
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
        <ul>
          <li>
            <strong>Garde :</strong> ce qu’un joueur doit égaler ou dépasser pour toucher.
          </li>
          <li>
            <strong>Attaque :</strong> ce qu’un joueur doit égaler ou dépasser pour ne pas encaisser. Vous ne lancez pas le
            dé, sauf pour les dégâts.
          </li>
          <li>
            <strong>Armure :</strong> à retirer de chaque coup reçu, avec 1 dégât minimum.
          </li>
          <li>
            <strong>2 attaques :</strong> sur deux personnages différents, ou deux fois sur le même.
          </li>
        </ul>
        <p>
          Hors combat, le DD vaut 10 + la compétence du PNJ. Si sa fiche ne dit rien, comptez +1 pour un garde, +2 pour un
          vétéran, +3 pour un mage de bataille et +4 pour un officier, soit des DD de 11 à 14.
        </p>
      </BookSection>

      <Adversaires titre="Les mortels" liste={MORTELS} />
      <BookSection>
        <BookHeading>Garde ou bandit</BookHeading>
        <p>
          Il est là pour la solde ou le butin, et aucun des deux ne vaut sa vie. Il crie avant de frapper, appelle ses
          collègues et regarde souvent derrière lui. À la moitié de sa Santé, il part, sauf si on lui barre la route.
        </p>
        <BookHeading>Vétéran, soldat du Thalmor, archer</BookHeading>
        <p>
          Il ne parle pas pendant le combat. Il cherche qui porte le dossier, la tablette ou le blessé, et il s’en prend à
          cette personne. Les soldats du Thalmor travaillent par deux : l’un occupe la cible, l’autre la contourne. Un ordre de
          repli leur suffit pour décrocher proprement.
        </p>
        <BookHeading>Mage de bataille</BookHeading>
        <p>
          Il commence par gêner : une lumière dans les yeux, de la fumée sur le passage, un mur de givre entre le guerrier et
          sa cible. Il attaque ensuite de loin. Si quelqu’un arrive au contact, il consacre son
          tour à se dégager. Laissez aux joueurs le plaisir de l’atteindre.
        </p>
        <BookHeading>Officier</BookHeading>
        <p>
          Il veut quelque chose de précis et ne reste pas une minute de plus. <Pnj slug="mercenary-captain-cassian-vel">Cassian Vel</Pnj>{' '}
          négocie avant de dégainer et se retire à la moitié de sa Santé.{' '}
          <Pnj slug="justiciar-larethil">Larethil</Pnj> sacrifie ses hommes sans hausser la voix. Tant que l’officier est
          debout, ses gardes ne fuient pas.
        </p>
      </BookSection>

      <Adversaires titre="Les machines dwemers" liste={MACHINES} />
      <BookSection>
        <BookHeading>Araignée ou sphère</BookHeading>
        <p>
          Elle fait une ronde, toujours la même, et réagit au bruit, à la chaleur ou à une dalle déplacée. Un groupe qui
          observe un cycle complet avant d’avancer peut l’éviter. Une fois lancée, elle ne se rend pas et ne poursuit pas
          au-delà de sa salle.
        </p>
        <BookHeading>Centurion</BookHeading>
        <p>
          Annoncez-le : la vapeur, les plaques qui se déplient, le temps qu’il met à lever le bras. Il frappe le plus proche ou
          le plus bruyant. Placez toujours un conduit accessible, à trouver avec Perception DD 12 et à couper avec Crochetage
          ou un coup bien placé (Garde 13) ; le centurion perd alors un tour. Prévoyez aussi une porte trop basse pour lui. Il
          a le droit de gagner si le groupe reste au milieu de la salle.
        </p>
      </BookSection>

      <Adversaires titre="Les morts et les Daedra" liste={SURNATURELS} />
      <BookSection>
        <BookHeading>Mort gardien</BookHeading>
        <p>
          Il défend une salle, une porte ou une promesse faite de son vivant. Il répond à certaines choses : un nom, un ordre
          dans la bonne langue, une offrande. Quelqu’un qui possède le bon Savoir peut passer sans combattre (DD 13).
        </p>
        <BookHeading>Nuée de diablotins</BookHeading>
        <p>
          Une dizaine de petites bêtes comptées comme un seul adversaire. Elles s’intéressent d’abord aux protections : une
          coque, un cercle, la concentration d’un mage. Le vrai danger vient de ce qu’elles rongent pendant qu’on s’occupe
          d’autre chose.
        </p>
        <BookHeading>Drémora kynreeve</BookHeading>
        <p>
          Il est fier, il a un rang, et il se présente. Il accepte volontiers un duel et respecte une parole donnée à la
          lettre, ce qui laisse de la place aux joueurs malins. Il méprise ceux qui tirent de loin et les laisse pour la fin.
        </p>
      </BookSection>

      <Adversaires titre="L’archimage" liste={VAELION} />
      <BookSection>
        <p>
          <Pnj slug="archmage-vaelion-sul">Vaelion Sul</Pnj> n’apparaît en personne qu’au scénario{' '}
          <Link href="/campagne/scenarios/act-iv/the-aetherius-pylon">Le Pylône d’Aetherius</Link>. Il ignore les provocations, frappe ceux qui travaillent sur le Pylône et se sert des rayons de la salle comme couvert. Il explique volontiers ce
          qu’il fait, parce qu’il est certain d’avoir raison. Si deux personnages s’occupent du Pylône, donnez au groupe un ou
          deux alliés pour tenir la ligne.
        </p>
      </BookSection>

      <BookSection title="Doser une rencontre">
        <p>
          Ces repères viennent de combats simulés avec quatre personnages au niveau attendu pour l’acte, sans soins et sans
          décor. À table, un groupe qui prépare le terrain fait nettement mieux.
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
        <ul>
          <li>
            <strong>Le nombre compte plus que la force.</strong> Un vétéran de plus fait passer un combat difficile à un combat
            joué à pile ou face.
          </li>
          <li>
            <strong>À trois joueurs, retirez un adversaire</strong> ou confiez-leur un allié. À cinq, ajoutez un garde ou un vétéran. Un adversaire seul
            gagne environ un quart de Santé par joueur au-delà du quatrième.
          </li>
          <li>
            <strong>Enchaîner use.</strong> Deux combats faciles sans nuit entre les deux valent un combat difficile.
          </li>
          <li>
            <strong>Montrez le danger.</strong> Si une rencontre se fuit, comme Larethil et son escouade dans l’acte I, les
            joueurs doivent le comprendre avant le premier coup, et voir au moins une sortie.
          </li>
        </ul>
      </BookSection>

      <RuleBox label="Conseil" title="Trois questions avant chaque combat">
        <p>
          Que veulent les adversaires, à part tuer les PJ ? À quel moment s’arrêtent-ils ? Qu’est-ce qui, dans la salle, peut
          servir aux deux camps ? Avec ces trois réponses, un profil de quatre chiffres suffit.
        </p>
      </RuleBox>

      <BookSection title="Habiller un profil">
        <p>
          Dix profils couvrent toute la campagne. Pour un loup, prenez le garde et dites « crocs ». Pour un troll, prenez
          l’officier et ajoutez-lui la peur du feu. Pour un spectre de bibliothèque, prenez le mort gardien et faites-le parler
          à voix basse. Changez un seul chiffre à la fois, de 1 ou 2 points.
        </p>
      </BookSection>
    </BookPage>
  )
}
