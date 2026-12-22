import { Adversaires } from '@/components/Adversaires'
import { ALire } from '@/components/ALire'
import { BookHeading } from '@/components/BookHeading'
import { BookSection } from '@/components/BookSection'
import { EnJeu } from '@/components/EnJeu'
import { Pnj } from '@/components/Pnj'
import { Replique } from '@/components/Replique'
import { RuleBox } from '@/components/RuleBox'
import { ScenarioPage } from '@/components/ScenarioPage'

export const metadata = { title: 'La Politesse de l’acier' }

export default function Page() {
  return (
    <ScenarioPage id="act-ii/courtesy-of-steel">
      <BookSection title="Situation">
        <p>
          <Pnj slug="mercenary-captain-cassian-vel">Cassian Vel</Pnj> attend à la sortie de l’Airain creux avec une
          petite équipe. Il est payé pour rapporter la tablette et l’éthérium avant une date précise. Il a reçu un ordre
          de plus, qu’il n’a pas montré à ses gens : aucun témoin. Les PJ peuvent se battre, marchander ou filer. En parlant assez longtemps, ils découvriront que le capitaine a lui aussi un problème avec son employeur.
        </p>
      </BookSection>

      <ALire>
        <p>
          L’air froid vous pique les yeux après la chaleur de la ruine. Le sentier descend devant vous entre deux parois,
          vide, avec une seule pierre fraîchement retournée. À trente pas, un homme sort de l’ombre, les mains bien
          visibles. Il attend poliment que vous ayez fini de le regarder.
        </p>
      </ALire>

      <BookSection title="Avant de jouer">
        <ul>
          <li>
            <strong>L’Avance</strong> fixe la taille de l’équipe. À 2 ou plus, Cassian n’a que{' '}
            <Pnj slug="mercenary-mage-linneve">Linneve</Pnj> et{' '}
            <Pnj slug="mercenary-archer-tomas-rell">Tomas Rell</Pnj>. À 1, ajoutez un homme de main. À 0 ou moins,
            ajoutez-en deux. Avec trois joueurs, retirez un homme de main ou, s’il n’y en a pas, Linneve.
          </li>
          <li>
            <strong>Le visage.</strong> Les PJ qui ont espionné la réunion du scénario 4 reconnaissent le foulard et la
            chevalière. Laissez-les s’en vanter : Cassian déteste qu’on connaisse son client, et ils gagnent +2 à leur
            premier test de Discours.
          </li>
          <li>
            <strong>La fatigue.</strong> Les PJ peuvent souffler avant de sortir, s’ils ne l’ont pas fait depuis leur
            dernier combat.
          </li>
          <li>
            <strong>Le fragment laissé dans la ruine.</strong> Jouez la rencontre dans l’autre sens : Cassian ressort avec
            lui, et ce sont les PJ qui tiennent le sentier. </li> <li> <strong>Les gens du col.</strong> S’ils ont eu une réponse honnête sur leurs trois guides, un berger veille au-dessus du goulet. Il agit une fois : il fait rouler des pierres (1d8 dégâts à deux cibles), ou il conduit les PJ au relais par l’arrière, et le test de Furtivité pour l’écurie devient inutile. S’ils ont été trompés, personne ne prévient les PJ et le raccourci de l’éboulis est barré : le test de descente passe à DD 14. Un guide vivant, montré à Cassian, donne +2 pour lui dire la vérité sur son client. </li>
        </ul>
      </BookSection>

      <RuleBox title="Ce que gagnent les PJ prudents" label="Règle">
        <p>Trois signes peuvent trahir l’embuscade. Chacun donne un avantage réel.</p>
        <ul>
          <li>
            <strong>La corde bleue coupée.</strong> Les PJ savent qu’on les attend au puits et peuvent choisir une autre
            sortie. Pas de surprise : Perception DD 12 au lieu de 15 pour l’initiative.
          </li>
          <li>
            <strong>Une empreinte de botte dans la poussière du puits</strong> (Perception DD 12). On peut compter les
            adversaires.
          </li>
          <li>
            <strong>Un jeton de laiton aux trois plumes, coincé sous une pierre.</strong> C’est le repère de tir de
            Tomas. Qui le déplace le fait rater sa première flèche.
          </li>
        </ul>
      </RuleBox>

      <BookSection title="Lieux">
        <ul>
          <li>
            <strong>Le puits.</strong> On en sort un par un, les mains occupées. Le pire endroit pour discuter.
          </li>
          <li>
            <strong>Le goulet.</strong> Vingt pas de long, deux de large. À Haltevoie, boue et brouillard : au-delà de
            dix pas, on tire au jugé. À Sentinelle, pierre sèche et soleil bas : qui tourne le dos à l’ouest éblouit
            l’autre.
          </li>
          <li>
            <strong>Le perchoir de Tomas.</strong> Une corniche à six mètres, un seul accès, des cailloux qui roulent.
          </li>
          <li>
            <strong>La grande porte.</strong> Elle débouche au-dessus du perchoir. Cassian la croit condamnée.
          </li>
          <li>
            <strong>Le relais du col.</strong> À deux heures en contrebas : une écurie, trois chambres, un veilleur
            sourd.
          </li>
        </ul>
      </BookSection>

      <BookSection title="Scènes">
        <BookHeading>1. Choisir sa sortie</BookHeading>
        <ul>
          <li>
            <strong>Par le puits.</strong> Le face-à-face prévu par Cassian. Il parle d’abord, l’arme au fourreau.
          </li>
          <li>
            <strong>Par la grande porte.</strong> Les PJ dominent Tomas. Une Furtivité DD 12 réussie leur donne la
            première attaque et +1d6 dégâts, ou une position de force pour parler (+2 en Discours).
          </li>
          <li>
            <strong>En restant dedans.</strong> Au bout d’une heure, Cassian descend. Si la ruine est encore sous
            pression, les Lames et les iris travaillent pour les PJ : chaque piège réarmé met un homme de main hors de
            combat, ou inflige 1d8 dégâts à l’un des trois autres. Si elle est éteinte, il ne reste que le noir.
          </li>
        </ul>
        <p>
          Si <Pnj slug="guide-yara-stonepath">Yara</Pnj> guettait et que l’Avance était de 0 ou moins, elle est assise
          près des mules, sous bonne garde. On lui a donné de l’eau et une couverture. Cassian ne la menace pas. Il
          mentionne seulement qu’elle est là.
        </p>

        <BookHeading>2. Les conditions</BookHeading>
        <Replique de="Cassian Vel">
          « Cet endroit mange des gens bien. Vous en sortez avec quelque chose : posez-le et rentrez chez vous. On ne me
          paie pas le sang en supplément. »
        </Replique>
        <p>
          Il veut la tablette et l’éthérium. Il ignore l’existence du journal. Il est pressé : il doit être au relais
          avant l’aube, où un courrier l’attend avec le solde. Il écoute tant que personne ne bouge, et propose de
          fouiller les sacs « pour gagner du temps ». Ce qu’il peut accepter :
        </p>
        <ul>
          <li>
            <strong>Un leurre</strong> (Discours DD 14). Un cristal, un morceau de laiton, une bonne histoire. Linneve
            entend le bourdon de l’éthérium à moins de dix pas : tenez le fragment loin d’elle, ou occupez-la.
          </li>
          <li>
            <strong>Une copie de la tablette.</strong> Une demi-heure de fusain, sans test. Il jurera que l’original était en morceaux. Le Thalmor
            connaîtra la route de Masser.
          </li>
          <li>
            <strong>Le fragment contre la vie, la tablette gardée.</strong> Sans test. Il empoche et part. Les PJ peuvent le
            reprendre au relais.
          </li>
          <li>
            <strong>La vérité sur son client</strong> (Discours DD 14). Montrer l’ordre de Vaelion Sul, le feuillet (c),
            ou raconter ce qu’on a fait des trois guides. Il comprend que sa propre équipe figure parmi les témoins. Il
            demande une minute, et il la passe à regarder Tomas et Linneve.
          </li>
        </ul>
        <p>
          <strong>L’ordre caché.</strong> Quand le mot « témoin » est prononcé, Cassian touche la poche de sa veste
          (Perception DD 13). La lettre peut être volée pendant la fouille. Lue à voix haute, elle met fin à la
          discussion : Tomas baisse son arc, Linneve recule d’un pas, et Cassian se retrouve seul avec eux tous.
        </p>
        <Replique de="L’ordre, sous le cachet aux trois plumes">
          « Reprenez la tablette. Préservez l’éthérium. Ne laissez aucun témoin capable de parler. Le ciel n’attend pas
          les empires. V. S. »
        </Replique>

        <BookHeading>3. Ce qui casse la discussion</BookHeading>
        <p>
          Un PJ dégaine, Linneve reconnaît la note, un homme de main avance trop vite, ou le soleil touche la crête et
          Cassian n’a plus le temps. Il prévient toujours, d’un mot : « Dommage. »
        </p>
        <p>
          <strong>Leur plan.</strong> Tomas tire sur celui qui porte la tablette, dans les jambes. Il a pour consigne de
          ne tuer personne, sauf si le porteur s’enfuit. Linneve lance un rideau de fumée au premier tour : -2 aux
          attaques à distance pour tout le monde, Tomas compris. Cassian traverse la fumée et va droit au sac.
        </p>

        <BookHeading>4. Tenir, passer ou disparaître</BookHeading>
        <ul>
          <li>
            <strong>Se battre.</strong> Dans le goulet, deux personnes tiennent de front. Rejoindre Tomas demande un tour
            et un Athlétisme DD 12 ; au contact, il jette son arc et se rend. Une pierre poussée du haut inflige 1d8
            dégâts à deux cibles. Cassian siffle la retraite quand il tombe à 11 de Santé ou moins, ou quand Linneve et
            Tomas sont hors de combat. Il repart avec ses blessés. Qui le poursuit doit abandonner les siens.
          </li>
          <li>
            <strong>Fuir.</strong> Par l’éboulis, tout droit : test de groupe, un seul jet par PJ. On passe, et on paie
            si l’on échoue. Yara, si elle est libre, connaît la descente (+2).
          </li>
          <li>
            <strong>Se rendre.</strong> C’est aussi ce qui arrive si tous les PJ tombent. Cassian prend ce qu’il est venu chercher, fait ligoter les PJ fait panser ceux qui sont à terre et laisse un couteau planté dans le sol, à dix minutes de contorsions. Tomas demande pourquoi tant de soin. « Parce que je
            sais compter les jours », répond le capitaine.
          </li>
        </ul>

        <BookHeading>5. Le relais avant l’aube (si quelque chose a été perdu)</BookHeading>
        <p>
          Cassian y attend le courrier du Thalmor, un jeune Altmer aux gants neufs. L’objet est dans une sacoche, sur la
          table entre eux. Le courrier demande des nouvelles des témoins. Cassian demande d’abord son argent. Les PJ
          disposent de l’heure qui précède l’aube.
        </p>
        <ul>
          <li>
            <strong>Voler la sacoche</strong> par l’écurie (Furtivité DD 13, ou Vol à la tire DD 14 dans la salle).
          </li>
          <li>
            <strong>Racheter le contrat.</strong> Cassian accepte cent septims, ou un service qu’il réclamera un jour. Il
            pose son verre et sort prendre l’air. Le courrier reste seul, avec deux soldats.
          </li>
          <li>
            <strong>Attendre et suivre le courrier.</strong> Il rejoint une escorte de quatre soldats au matin. On
            apprend où partent les caisses, l’objet s’en va.
          </li>
        </ul>
      </BookSection>

      <RuleBox title="Cassian, un adversaire à garder en vie" label="Conseil">
        <p>
          Il respecte les conditions qu’il annonce et ne garde pas de rancune. Il n’a pas exécuté la
          dernière ligne de l’ordre, et son employeur finira par le savoir. S’il survit, il reparaît à Anvil, au scénario 9 : aux côtés des PJ s’ils l’ont épargné ou lui ont dit la vérité, avec la troupe qui vise l’entrepôt s’ils l’ont humilié.
        </p>
      </RuleBox>

      <EnJeu
        tests={[
          {
            situation: 'Flairer l’embuscade à la sortie',
            competence: 'Perception',
            dd: '15 (12 si prévenus)',
            reussite: 'Le PJ voit l’arc avant que l’archer ne le voie et agit avant l’ennemi.',
            echec: 'Il agit après lui, en terrain découvert.'
          },
          {
            situation: 'Vendre un leurre à Cassian',
            competence: 'Discours',
            dd: 14,
            reussite: 'Il paie le prix de sa hâte : un jour complet avant qu’il ne comprenne.',
            echec: 'De 1 à 4 points, il prend le leurre et exige une page des plans en plus. Au-delà, il sourit, et Linneve lève la main.'
          },
          {
            situation: 'Subtiliser l’ordre pendant la fouille',
            competence: 'Vol à la tire',
            dd: 14,
            reussite: 'La lettre change de poche. À vous de choisir quand la lire.',
            echec: 'De 1 à 4 points, le PJ n’en arrache que la signature et le cachet. Au-delà, Cassian lui tient le poignet.'
          },
          {
            situation: 'Dévaler l’éboulis',
            competence: 'Athlétisme ou Survie (test de groupe)',
            dd: 12,
            reussite: 'Les mercenaires renoncent au premier virage.',
            echec: 'Ils passent aussi. Chaque PJ qui a raté choisit : 1d6 dégâts, ou son sac resté là-haut. La tablette et le fragment sont dans un sac.'
          },
          {
            situation: 'Retourner Tomas ou Linneve',
            competence: 'Discours',
            dd: '13 (sans test avec l’ordre en main)',
            reussite: 'L’un des deux refuse de continuer et quitte le goulet.',
            echec: 'Il hésite un tour, puis fait son travail. Cassian a noté l’hésitation.'
          }
        ]}
      />

      <Adversaires
        liste={[
          {
            nom: 'Cassian Vel',
            sante: 22,
            garde: 14,
            attaque: 14,
            degats: '1d8',
            note: '2 attaques. Se retire à 11 de Santé ou moins.'
          },
          {
            nom: 'Linneve',
            sante: 12,
            garde: 13,
            attaque: 14,
            degats: '1d10',
            note: 'Fumée au premier tour, puis éclairs à distance. Se rend si on l’atteint au contact.'
          },
          {
            nom: 'Tomas Rell',
            sante: 12,
            garde: 12,
            attaque: 13,
            degats: '1d8',
            note: 'Sur la corniche, +2 en Garde contre les tirs. Vise les jambes du porteur.'
          },
          {
            nom: 'Homme de main',
            nombre: '0 à 2, selon l’Avance',
            sante: 8,
            garde: 11,
            attaque: 11,
            degats: '1d6',
            note: 'Fuit à la moitié de sa Santé.'
          },
          {
            nom: 'Soldat du Thalmor',
            nombre: '2, au relais',
            sante: 12,
            garde: 12,
            attaque: 13,
            degats: '1d8',
            note: 'Escorte du courrier. Ne négocie pas.'
          }
        ]}
      />

      <BookSection title="Fin et suites">
        <Replique de="Cassian Vel, s’il est en état de parler">
          « Fuyez si vous voulez. Ça me confirme juste que vous savez ce que ça vaut. »
        </Replique>
        <ul>
          <li>
            <strong>Victoire.</strong> Les PJ gardent tout et trouvent l’ordre signé V. S., preuve utile à la Cité
            impériale. S’il a dû filer, Cassian a laissé tomber sa veste, et la lettre avec.
          </li>
          <li>
            <strong>Marché conclu.</strong> Les PJ sont libres et le Thalmor sait une partie de la vérité. Si la tablette ou sa copie est partie, l’archimage connaît la route : au scénario 14, il agit avant les PJ au premier tour.
          </li>
          <li>
            <strong>Fuite.</strong> Cassian n’a pas l’air fâché. Il note leur direction sur une ardoise. L’ordre reste dans sa poche. Pour que la formule de Vaelion soit connue quand même, le message du contact, plus bas, cite un billet saisi en ville : « Le ciel n’attend pas les empires. » </li>
          <li>
            <strong>Tout est perdu, même après le relais.</strong> Le journal est toujours là, puisque Cassian ne le
            cherchait pas. Le fragment voyage avec les convois du Thalmor et reparaît au port d’Anvil, au scénario 9. La tablette est perdue : le journal et les archives la remplaceront, au prix d’une vérification plus difficile au scénario 10.
          </li>
        </ul>
        <p>
          Dans la vallée, le contact envoie son dernier conseil : personne ici ne sait lire ces plans jusqu’au bout. Le
          Synode et le Collège des Murmures en sont peut-être capables, et tous deux ont leur siège à la Cité impériale.
          C’est la fin de l’acte II : chaque PJ gagne +1 à une compétence utilisée avec enjeu, puis un +1 de plus.
        </p>
      </BookSection>
    </ScenarioPage>
  )
}
