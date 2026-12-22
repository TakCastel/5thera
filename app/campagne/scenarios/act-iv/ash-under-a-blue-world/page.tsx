import { Adversaires } from '@/components/Adversaires'
import { ALire } from '@/components/ALire'
import { BookHeading } from '@/components/BookHeading'
import { BookSection } from '@/components/BookSection'
import { EnJeu } from '@/components/EnJeu'
import { Pnj } from '@/components/Pnj'
import { Replique } from '@/components/Replique'
import { RuleBox } from '@/components/RuleBox'
import { ScenarioPage } from '@/components/ScenarioPage'

export const metadata = { title: 'Cendres sous un monde bleu' }

export default function Page() {
  return (
    <ScenarioPage id="act-iv/ash-under-a-blue-world">
      <BookSection title="Situation">
        <p>
          Les PJ marchent sur Masser. Sous le bord d’un cratère dort un observatoire bâti par des mages de l’Ère mérethique,
          occupé plus tard par des Mananautes, puis abandonné. Il faut le trouver, le traverser et comprendre ce qu’est la
          Clé du Treillis. L’air est compté, un autre navire vient de quitter Nirn, et la seule personne capable d’expliquer
          la machine est morte ici il y a des siècles.
        </p>
      </BookSection>

      <ALire>
        <p>
          La passerelle s’abaisse et vos bottes s’enfoncent dans une cendre qui n’a jamais connu la pluie. Le premier pas
          vous emporte trop loin. Vous vous retournez pour rire, et Nirn est là, énorme et bleue, posée sur l’horizon.
          Quelque part sous ces nuages, il y a la cellule où tout a commencé.
        </p>
      </ALire>

      <BookSection title="Avant de jouer">
        <ul>
          <li>
            Reprenez la Coque. Avec 0 ou 1, l’Espoir de Cyrodiil est couché sur le flanc et ne repartira qu’une fois réparé.
          </li>
          <li>
            <Pnj slug="mananaut-savant-irius-quill">Irius Quill</Pnj> reste à bord avec les mages.{' '}
            <Pnj slug="magister-calara-vorian">Calara Vorian</Pnj>, <Pnj slug="whisper-agent-silene-noct">Silene Noct</Pnj>,{' '}
            <Pnj slug="redoran-envoy-vedran-relas">Vedran Relas</Pnj> et{' '}
            <Pnj slug="master-artificer-helvion-sarn">Helvion Sarn</Pnj>, s’ils sont en vie, peuvent sortir. Emmener tout le
            monde use l’air plus vite : 1 cran de moins au départ.
          </li>
          <li>Le fragment de l’Airain creux doit descendre avec les PJ. Il vibre depuis l’atterrissage.</li>
        </ul>
        <RuleBox title="L’air et la pesanteur" label="Règle">
          <p>
            <strong>Air, 6 crans</strong> (5 si le navire s’est posé loin du cratère). Une lanterne en verre de garde maintient une bulle respirable de dix pas autour de
            son porteur. Elle perd 1 cran par scène et 1 cran par long détour. À 0, chacun perd 1d6 Santé par scène.
            Retourner au vaisseau la recharge.
          </p>
          <p>
            <strong>Pesanteur.</strong> On saute trois fois plus haut et on ne corrige rien en l’air. Tout déplacement risqué
            est un test d’Athlétisme DD 13. En cas d’échec, on dérive hors de la bulle : une corde rattrape, sinon il faut
            retenir son souffle et attendre de redescendre (1d6). Les chutes sont longues, et rarement mortelles.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Lieux">
        <ul>
          <li>
            <strong>La plaine de cendre.</strong> Les empreintes n’y disparaissent jamais. Certaines ne sont pas celles des
            PJ.
          </li>
          <li>
            <strong>Le bord du cratère.</strong> Une ligne trop droite, où la poussière refuse de se poser.
          </li>
          <li>
            <strong>La salle de l’observatoire.</strong> Une coupole et un grand instrument de pierre et de laiton, figé au
            milieu d’une mesure.
          </li>
          <li>
            <strong>Le dortoir.</strong> Des hamacs, des traits gravés par une main d’enfant, une fresque de caravanes qui
            montent au ciel.
          </li>
          <li>
            <strong>La serre.</strong> Une salle couverte de cristaux de sucrelune. Ils ont gardé l’air prisonnier.
          </li>
        </ul>
        <RuleBox title="Qui a vécu ici ?" label="Invention de campagne">
          <p>
            Dans les jeux, les Mananautes impériaux ont bien exploré le Vide, et les Khajiits tiennent les lunes pour sacrées.
            L’observatoire de Masser et l’expédition commune décrite ici sont inventés pour la campagne.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Scènes">
        <BookHeading>1. Les premiers pas</BookHeading>
        <p>
          Laissez les joueurs sauter, lancer des cailloux, tomber avec lenteur. Puis Vedran, vexé par une glissade, repousse
          la main qu’on lui tend et part en longue dérive vers le bord du cratère. Il a le temps de comprendre.
        </p>
        <ul>
          <li>
            <strong>Lui lancer une corde</strong> : test ci-dessous. Sauvé, il n’oubliera pas ce moment, et ce qu’il dira du
            sacrifice au scénario 15 aura du poids.
          </li>
          <li>
            <strong>Sauter derrière lui</strong> avec la lanterne : réussite automatique, 2 crans d’air, et les autres
            retiennent leur souffle.
          </li>
          <li>
            <strong>Ne rien faire</strong> : il ne crie pas. Il confie sa bague à la main la plus proche, déjà hors de
            portée.
          </li>
        </ul>
        <p>S’il n’est pas du voyage, c’est Helvion ou l’un des mages qui glisse.</p>

        <BookHeading>2. La couture</BookHeading>
        <p>
          Trouver l’entrée demande de l’attention, et l’ouvrir un geste. Approcher le fragment allume la couture : c’est
          rapide, mais la lueur se voit de loin dans le ciel. Balayer la cendre en suivant le dessin des lunes prend un cran
          d’air et reste discret. Dans le premier cas, l’Oiseau du soleil saura exactement où se poser, et ses occupants
          auront l’initiative au scénario 14.
        </p>

        <BookHeading>3. La ronde</BookHeading>
        <p>
          Le couloir descend en pente douce, coupé de fosses qu’il faut franchir d’un saut mesuré. Deux silhouettes en casque
          de verre y font leur ronde. Leurs visières sont vides. Elles demandent le mot de veille, dans une langue impériale très ancienne.
        </p>
        <ul>
          <li>
            <strong>Saluer et répondre.</strong> Le mot est gravé sur leurs propres plastrons, à demi effacé : « Relève ».
            Entendu ainsi, il leur permet enfin de s’asseoir. Les PJ peuvent prendre un casque (un porteur ignore une perte
            d’air).
          </li>
          <li>
            <strong>Les contourner.</strong> Un test de groupe de Furtivité, DD 14, et une fosse à franchir dans le noir.
          </li>
          <li>
            <strong>Combattre.</strong> Le bruit réveille les lames du puits : elles seront actives au scénario 14.
          </li>
        </ul>

        <BookHeading>4. L’observatoire</BookHeading>
        <p>
          L’instrument attend qu’on termine sa mesure. Le remettre en marche allume une image de Nirn sous la coupole. Un
          point de laiton y rampe. Autour de lui, des villes existent deux fois, puis une seule, et ce n’est pas toujours la
          bonne. Une seconde lumière, dorée, vient de quitter Alinor et monte vers la lune.
        </p>
        <p>
          Les inscriptions livrent quelques mots : « ancre », « treillis », « porter ». Le sens apparaît en les rapprochant du schéma céleste. Les lunes retiennent le monde dans une seule histoire, et le Pylône permet de tirer sur cette corde. </p> <p> On peut aussi laisser l’instrument éteint. Personne ne risque d’être ébloui, mais les PJ n’auront ni l’image de Nirn, ni l’avantage du scénario 14, ni l’heure d’arrivée de l’ennemi à la scène 7. </p>

        <BookHeading>5. Jazhira</BookHeading>
        <p>
          Dans le dortoir, une Khajiite translucide en veste de Mananaute raccommode un hamac. Elle pilotait la dernière
          expédition. Elle reprend la conversation là où elle s’était arrêtée, il y a des siècles, et veut savoir une chose :
          la caravane est-elle rentrée ?
        </p>
        <Replique de="Jazhira">
          « Les lunes nous avaient promis un chemin. Celle-ci a attendu qu’il s’ouvre. Elle attend encore, et les enfants ont
          faim. »
        </Replique>
        <p>
          Personne n’est rentré. La vérité la fait taire un long moment, puis elle parle franchement. Un mensonge gentil
          (Discours DD 14) la rassure, mais elle ne répond ensuite qu’à une seule question. Un PJ khajiit est reconnu à sa
          forme : elle devine sous quelles lunes il est né, et il gagne +2 avec elle.
        </p>
        <RuleBox title="La première moitié du prix" label="À ne pas manquer">
          <p>Jazhira doit dire ceci, quoi qu’il arrive. Si les PJ l’évitent, elle viendra à eux au scénario 15.</p>
          <p>
            « On peut accorder le pilier. Mais il ne tient pas tout seul, il lui faut quelqu’un. Celle-ci est restée. Les
            autres sont venus la voir tant qu’ils ont pu. Quand son corps a lâché, le pilier s’est rendormi. »
          </p>
          <p>
            Assurez-vous que la table a compris : <strong>pour se servir longtemps du Pylône, quelqu’un doit rester sur
            Masser jusqu’à sa mort.</strong>
          </p>
        </RuleBox>

        <BookHeading>6. La serre</BookHeading>
        <p>
          Souffler sur les cristaux libère l’air qu’ils retiennent : +2 crans. Il est chargé de sucrelune, et ceux qui
          respirent là testent leur Sang-froid, DD 13. En cas d’échec, le PJ voit une vie où il n’a jamais été arrêté.
          Demandez au joueur de la décrire en deux phrases et gardez-la : Vaelion Sul la lui proposera.
        </p>

        <BookHeading>7. La porte aux anneaux</BookHeading>
        <p>
          Sous l’instrument, une porte ronde porte des anneaux gravés, à la fois serrure et calendrier. Derrière, un air froid
          et ancien ne demande qu’à remonter. La lumière dorée sera là dans une dizaine d’heures. Les joueurs choisissent.
        </p>
        <ul>
          <li>
            <strong>Entrer maintenant.</strong> Fatigués, sans nuit de repos, mais avec de l’avance : un tour de plus avant
            l’arrivée de l’ennemi au scénario 14.
          </li>
          <li>
            <strong>Dormir au vaisseau.</strong> Santé et Magie remontent au maximum, et Helvion rend 1 point de Coque.
            L’ennemi les suivra de près dans le puits.
          </li>
          <li>
            <strong>Forcer la porte.</strong> Aucun test, mais les anneaux se brisent. On ne pourra plus la refermer derrière
            soi au scénario 14.
          </li>
        </ul>
      </BookSection>

      <EnJeu
        tests={[
          {
            situation: 'Rattraper Vedran',
            competence: 'Athlétisme ou Survie',
            dd: 13,
            reussite: 'La corde s’enroule à son poignet. Il revient, furieux contre lui-même.',
            echec: 'Il s’accroche trop loin. Quelqu’un doit sortir de la bulle (1d6), ou le laisser partir.'
          },
          {
            situation: 'Repérer la couture du cratère',
            competence: 'Perception ou Savoir (ciel et étoiles)',
            dd: 13,
            reussite: 'L’entrée est là, sous une main de cendre.',
            echec: 'On la trouve aussi, après avoir tourné en rond : 1 cran d’air.'
          },
          {
            situation: 'Terminer la mesure de l’observatoire',
            competence: 'Savoir (ciel et étoiles) ou Altération',
            dd: 15,
            reussite: 'L’image de Nirn s’allume. Un PJ de votre choix gagne +2 aux tests de résonance du scénario 14.',
            echec: 'L’image s’allume trop fort. L’opérateur est ébloui : -2 en Perception jusqu’au prochain repos.'
          },
          {
            situation: 'Dire la vérité à Jazhira',
            competence: 'Discours',
            dd: 13,
            reussite: 'Elle confie le geste qui calme le Pylône : une relance de Sang-froid au scénario 14, pour un PJ.',
            echec: 'Elle pleure, donne le prix, puis se tait et retourne à son hamac.'
          },
          {
            situation: 'Aligner les anneaux de la porte',
            competence: 'Savoir (ciel et étoiles) ou Crochetage',
            dd: 14,
            reussite: 'Elle s’ouvre et pourra se refermer sur l’ennemi.',
            echec: 'Elle s’ouvre après une heure de travail : 1 cran d’air, et l’avance d’un tour est perdue.'
          }
        ]}
      />

      <Adversaires
        titre="Si l’on en vient aux armes"
        liste={[
          {
            nom: 'Veilleur au casque vide',
            nombre: 'deux',
            sante: 14,
            garde: 12,
            attaque: 14,
            degats: '1d8',
            note: 'Mort gardien. La Guérison lui inflige +1d6. Il s’arrête si on prononce le mot « Relève ».'
          }
        ]}
      />

      <BookSection title="Fin et suites">
        <p>
          Les anneaux tournent, d’abord d’un doigt, puis d’un tour entier. Un souffle froid remonte du puits : le complexe
          respire de nouveau, et l’on n’aura plus besoin de la lanterne en bas. Terminez sur la porte ouverte, et sur la lueur
          dorée qui grandit entre les étoiles.
        </p>
        <ul>
          <li>Notez l’avance gagnée, l’état de la porte et celui des lames du puits.</li>
          <li>
            Si Vedran est mort, gardez sa bague. Quelqu’un la réclamera en Morrowind, dans un épilogue.
          </li>
          <li>
            Si les PJ ont promis à Jazhira de ramener des nouvelles de la caravane, écrivez cette promesse. Elle se paie au scénario 15. </li> </ul> <p>Chaque PJ gagne +1 dans une compétence utilisée avec enjeu.</p>
      </BookSection>
    </ScenarioPage>
  )
}
