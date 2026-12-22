import { Adversaires } from '@/components/Adversaires'
import { ALire } from '@/components/ALire'
import { BookHeading } from '@/components/BookHeading'
import { BookSection } from '@/components/BookSection'
import { EnJeu } from '@/components/EnJeu'
import { Pnj } from '@/components/Pnj'
import { Replique } from '@/components/Replique'
import { RuleBox } from '@/components/RuleBox'
import { ScenarioPage } from '@/components/ScenarioPage'

export const metadata = { title: 'La Rumeur de Marche-Airain' }

export default function Page() {
  return (
    <ScenarioPage id="act-iii/the-rumor-of-walk-brass">
      <BookSection title="Situation">
        <p>
          Les PJ quittent la côte avec le cœur de leur vaisseau et rentrent au bastion. Sur la route, les soldats parlent
          d’un géant de laiton. Aucun récit ne concorde : il est apparu au sud, à l’est, la veille, la semaine d’avant.
          Tous sont vrais. Le Numidium marche, par à-coups, et chaque pas laisse derrière lui un morceau de monde qui
          s’est passé de deux façons. Le groupe va en faire l’expérience, puis devoir convaincre ses alliés que la réponse
          se trouve sur Masser, avant la nouvelle lune.
        </p>
        <ALire>
          <p>
            À la halte, un vétéran raconte ce qu’il a vu, et personne ne rit. Il montre la hauteur avec la main, renonce,
            puis désigne une colline. Son voisin jure que la chose est passée de l’autre côté de la rivière. Ils étaient
            dans la même tranchée.
          </p>
        </ALire>
      </BookSection>

      <BookSection title="Avant de jouer">
        <p>
          L’échéance est la prochaine nouvelle lune, dans trois semaines environ. Tracez une{' '}
          <strong>horloge de huit cases</strong>. Elle servira surtout au scénario suivant. Ici, les fautes, les détours et une éventuelle attaque sur Alinor cochent des cases, et jamais plus de trois en tout.
        </p>
        <p>
          Relisez les accords du scénario 8. Les commanditaires encore liés au groupe seront présents au bastion, y compris
          ceux que les PJ ont trompés. Sans commanditaire, le chantier clandestin a tout de même attiré un curieux :{' '}
          <Pnj slug="mananaut-savant-irius-quill">Irius Quill</Pnj>, venu à pied avec une malle de livres.
        </p>
        <RuleBox title="Pourquoi le colosse est revenu" label="Canon et invention de campagne">
          <p>
            <strong>Canon.</strong> En 417 de la Troisième Ère, l’activation du Numidium a provoqué une Cassure du Dragon,
            la Distorsion de l’Ouest. Des victoires incompatibles ont toutes eu lieu, puis le monde s’est recousu.
          </p>
          <p>
            <strong>Invention de campagne.</strong> Chacune de ces réalités a gardé un éclat du colosse. Le Thalmor les a
            récoltés et réunis sur la côte d’Alinor. L’ensemble tient mal : le Numidium existe par intermittence.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Lieux">
        <ul>
          <li>
            <strong>L’auberge du pont, sur la Strid.</strong> Une salle basse, une cloche pour appeler le passeur, et la
            rivière en crue à dix pas de la porte.
          </li>
          <li>
            <strong>L’empreinte.</strong> Un champ enfoncé de deux mètres, rempli d’eau de pluie. Au crépuscule, le champ
            est plat et l’orge debout.
          </li>
          <li>
            <strong>Le bastion.</strong> Reprenez les détails inventés par les joueurs. Dans la cale repose
            une carcasse de dirigeable dwemer, dénichée par les alliés du groupe.
          </li>
        </ul>
      </BookSection>

      <BookSection title="Scènes">
        <BookHeading>1. La même nuit, deux fois</BookHeading>
        <p>
          Le groupe s’arrête à l’auberge du pont. La courrière Livia Cento y dîne avec eux. Elle porte une dépêche
          urgente, triche mal aux cartes et parle de sa fille. Jouez le repas avec toute la table, jusqu’au premier coup
          sourd dans le sol. Les verres glissent tous du même côté.
        </p>
        <ALire>
          <p>
            La brume s’ouvre au-dessus de la rivière. Pendant une respiration, vous voyez un genou de laiton, haut comme un
            beffroi, avec de l’eau qui en ruisselle. La lune rouge se lève derrière. Le genou s’arrête net. Vous clignez
            des yeux.
          </p>
        </ALire>
        <p>Séparez alors les joueurs en deux moitiés et racontez à chacune sa version, à l’écart.</p>
        <ul>
          <li>
            <strong>Première version.</strong> Le pont a tenu quelques minutes. Livia a retenu la corde pour faire traverser
            une famille. Elle a mis la dépêche dans la main d’un PJ, et la crue l’a emportée.
          </li>
          <li>
            <strong>Seconde version.</strong> Le pont était déjà tombé. Livia est restée au sec avec les PJ, à jouer aux
            cartes jusqu’à l’aube. La dépêche n’a jamais quitté sa sacoche.
          </li>
        </ul>
        <p>
          Réunissez la table et laissez les joueurs se contredire. Puis donnez les preuves : la dépêche est dans la poche du
          PJ, encore humide. Et Livia descend l’escalier en demandant qui a pris sa sacoche. Chaque PJ teste son
          Sang-froid.
        </p>
        <p>
          Les deux nuits ne peuvent pas durer ensemble. Déjà, l’encre pâlit quand Livia approche, et Livia pâlit quand on
          lit l’encre. Le groupe doit se mettre d’accord sur ce qui s’est passé.
        </p>
        <ul>
          <li>
            <strong>Garder la dépêche.</strong> C’est la liste des quarantaines ordonnées par le Thalmor, avec les
            lieux et les dates. Le groupe sait quelles routes éviter : ajoutez une neuvième case à l’horloge. Une assiette
            de trop reste sur la table et l’aubergiste ne sait plus pour qui.
          </li>
          <li>
            <strong>Garder Livia.</strong> La feuille est blanche. La courrière accompagne les PJ au bastion et leur offre
            un point fixe : une fois, face à une distorsion, l’un d’eux relancera un test de Sang-froid en pensant à elle.
          </li>
          <li>
            <strong>Refuser de choisir.</strong> À midi, le monde tranche. Lancez un dé : pair, la dépêche ; impair, Livia. Les PJ
            se souviennent des deux. Aucun n’obtient l’avantage.
          </li>
        </ul>

        <BookHeading>2. Des regards sur la route</BookHeading>
        <p>
          Trois personnes suivent le groupe et se relaient : un colporteur, une nonne, un garçon d’écurie. Ils notent où les
          PJ dorment et à qui ils parlent, pour le compte de{' '}
          <Pnj slug="agent-vaelor">Vaelor</Pnj>. Les PJ peuvent les semer par les vignes de Skingrad ou capturer le colporteur, qui connaît un
          point de dépôt et rien d’autre. Ils peuvent aussi les laisser suivre une fausse piste jusqu’à un fort vide. Cette ruse demande un volontaire et un test de Discours ou d’Illusion DD 13. Si elle échoue, elle coûte une case. </p> <p> Le point de dépôt est un tronc d’aumônes, dans une chapelle de Skingrad. Vaelor vient le relever lui-même à la nuit tombée, et c’est la seule fois de l’acte où l’on peut le voir. </p> <ul> <li> <strong>L’aborder.</strong> Il s’assoit et propose un échange : l’emplacement du bastion contre les deux routes que l’armée aldmeri fermera ce mois-ci. Si les PJ acceptent, il tient parole. Décochez une case, mais il sait désormais où les trouver. </li> <li> <strong>Le surprendre</strong> (Furtivité DD 14, puis combat). Il fuit au premier coup reçu et abandonne sa sacoche. Elle contient un laissez-passer du bastion, rempli de l’intérieur par une main qui penche à gauche : +2 au premier test du scénario 11 pour repérer le saboteur. </li> <li> <strong>Remplacer le pli</strong> par un faux avant son arrivée, sans test si le colporteur a parlé. Même si la filature a réussi, Vaelor ne connaîtra pas l’emplacement du bastion. </li> </ul>

        <BookHeading>3. Trois témoins, un détail</BookHeading>
        <p>
          Au bastion, <Pnj slug="mananaut-savant-irius-quill">Irius Quill</Pnj> pose deux livres de comptes devant les PJ. Même marchand
          de Sentinelle, même mois de l’an 417, même écriture. Dans l’un, le marchand est ruiné. Dans l’autre, il marie sa
          fille. Les deux sont authentiques. Irius a réuni des témoins et demande aux PJ de les interroger, parce que son
          propre avis est déjà fait et qu’il s’en méfie.
        </p>
        <ul>
          <li>
            <strong>Un guetteur de la côte</strong> a vu le géant se refléter dans l’eau noire. La mer a cuit et s’est
            changée en verre jusqu’au moment où « la rouge » a éclairé la baie.
          </li>
          <li>
            <strong>Une déserteuse</strong> a perdu une nuit entière sur la route. Le rayon était froid, dit-elle, alors que
            son camarade brûlé dit le contraire. Quand elle a repris conscience, Masser était à son plus haut. La Légion la recherche. La couvrir irrite Serena, si elle est alliée ; la livrer fait taire le guetteur de la côte, qui a lui aussi quitté son poste. </li>
          <li>
            <strong><Pnj slug="caravan-master-razzir">Ra’zzir</Pnj></strong>, s’il est en vie, ou un caravanier khajiit, a
            observé le colosse debout dans la plaine, immobile, le temps qu’il finisse sa prière à la lune.
          </li>
        </ul>
        <p>
          Laissez les joueurs trouver le point commun : <strong>chaque fois que Masser se lève, le Numidium s’arrête</strong>.
          S’ils ne le voient pas, Irius finit par le dire, après une nuit de calculs qui coche une case. À la
          nouvelle lune, plus rien ne le retiendra.
        </p>
        <Replique de="Irius Quill">
          « Une épée ne coupe pas une contradiction. Il nous faut quelque chose qui oblige le monde à être d’accord avec
          lui-même. Il est possible que nos ancêtres l’aient laissé là-haut. »
        </Replique>
        <p>
          Les Khajiits enseignent que les lunes forment un Treillis qui protège le monde du Vide. Les Mananautes, ces
          voyageurs impériaux du ciel, avaient tiré de cette idée un ouvrage bâti sur Masser. Leurs notes l’appellent{' '}
          <strong>la Clé du Treillis</strong>. Un folio porte sa position. Un autre, arraché, parlait de son prix. Irius le signale lui-même. Si la tablette est perdue, ou s’il lui manque le coin qui porte la route, il n’a rien pour contrôler le folio : la vérification passe de DD 14 à DD 16.
        </p>

        <BookHeading>4. Le conseil du bastion</BookHeading>
        <p>
          Les alliés présents se disputent trois plans.{' '}
          <Pnj slug="legate-serena-aquilios">Serena</Pnj> ou l’officier du bastion veut lancer la flotte sur Alinor.{' '}
          <Pnj slug="councilor-vicentius-daro">Daro</Pnj>, par lettre, veut nier l’existence du colosse pour éviter
          l’émeute. Irius veut Masser. Demandez aux joueurs de défendre leur choix à voix haute. On peut aussi attaquer Alinor en plus. Cela coûte des vies et deux cases. En échange, la flotte du Domaine reste chez elle : le jour du départ, personne ne tirera sur le vaisseau, même si l’horloge est pleine. Notez cette diversion pour les scénarios 11 et 12.
        </p>
        <p>
          Vient la vraie question : que fera-t-on de la Clé, une fois là-haut ? Serena veut la voir détruite dès qu’elle aura
          servi. <Pnj slug="magister-calara-vorian">Calara</Pnj> veut la conserver et l’étudier.{' '}
          <Pnj slug="whisper-agent-silene-noct">Silene</Pnj> préfère que personne n’en revienne avec les plans.{' '}
          <Pnj slug="redoran-envoy-vedran-relas">Vedran</Pnj> réclame les restes du colosse pour Morrowind. Les PJ peuvent
          promettre, mentir, ou exiger de décider seuls. Notez leurs mots, car ces alliés s’en souviendront au scénario 15. </p> <p> Si Vedran a reçu une copie tronquée au scénario 8, il pose la page manquante devant tout le monde. Les PJ la complètent, ou il retire ses spécialistes : cochez une case. </p>
      </BookSection>

      <EnJeu
        tests={[
          {
            situation: 'Garder pied entre deux souvenirs',
            competence: 'Sang-froid',
            dd: 13,
            reussite: 'Le PJ remarque l’encre et le visage qui pâlissent tour à tour.',
            echec: '-2 à tous les jets jusqu’à ce qu’un compagnon raconte avec lui un souvenir ancien, sans désaccord.'
          },
          {
            situation: 'Repérer la filature',
            competence: 'Perception',
            dd: 13,
            reussite: 'Les PJ choisissent l’heure et le lieu de la rencontre.',
            echec: 'Cochez une case. Vaelor connaîtra l’emplacement du bastion, à moins que le pli ne soit remplacé.'
          },
          {
            situation: 'Faire parler les témoins',
            competence: 'Discours ou Guérison',
            dd: 12,
            reussite: 'Le témoin se souvient de la couleur de la lune et de l’arrêt du géant.',
            echec: 'Il s’effondre avant la fin. Il faut combler le trou avec le récit des deux autres.'
          },
          {
            situation: 'Vérifier les notes des Mananautes',
            competence: 'Savoir (ciel et étoiles, Dwemers ou histoire)',
            dd: '14 (16 sans la route de la tablette)', reussite: 'La position est sûre : +2 au premier test de barre du scénario 12.',
            echec: 'La position est juste à quelques lieues près. Le vaisseau se posera loin du cratère, et l’air du scénario 13 commencera à 5.'
          },
          {
            situation: 'Garder les alliés autour de la table',
            competence: 'Discours',
            dd: 14,
            reussite: 'Tous restent et acceptent que les PJ commandent le navire.',
            echec: 'L’un d’eux se retire avec ses ouvriers. Cochez une case, à moins que les PJ ne cèdent sur sa demande.'
          }
        ]}
      >
        <p>
          La distorsion frappe tout le monde de la même façon. Un PJ qui réussit son Sang-froid peut aussitôt ramener un
          compagnon.
        </p>
      </EnJeu>

      <Adversaires
        titre="Si la filature tourne mal" liste={[ { nom: 'Agent Vaelor', nombre: 'à la chapelle', sante: 22, garde: 14, attaque: 14, degats: '1d8', note: '2 attaques. Se retire dès qu’il est touché.' },
          { nom: 'Guetteur de Vaelor', nombre: '3', sante: 8, garde: 11, attaque: 11, degats: '1d6', note: 'Fuit dès qu’il est blessé à moitié. Porte toujours une fausse lettre de recommandation.' },
          { nom: 'Escorte du Thalmor', nombre: '2', sante: 12, garde: 12, attaque: 13, degats: '1d8', note: 'Arrive au troisième tour si le bruit porte jusqu’à la route.' }
        ]}
      />
      <RuleBox title="Combattre le Numidium" label="Règle du scénario">
        <p>
          Il n’a pas de profil. Une attaque contre lui touche un endroit où il n’est déjà plus. Un PJ qui s’en approche
          teste son Sang-froid (DD 15) à chaque tour pour rester dans la même histoire que ses compagnons. Laissez toujours
          une issue : le lever de Masser, une ravine, un ami qui l’appelle par son nom.
        </p>
      </RuleBox>

      <BookSection title="Fin et suites">
        <p>
          Le cap est fixé : Masser, avant la nouvelle lune. Irius dresse la liste de ce qui manque au vaisseau. Trois pièces,
          trois expéditions. C’est le point de départ du scénario suivant.
        </p>
        <p>
          Le soir, une enveloppe attend les PJ. Si Vaelor connaît le bastion, elle se trouve sur le bureau fermé d’Irius, et
          rien n’a été forcé. Sinon, elle arrive par un relais postal, adressée à un nom d’emprunt que le groupe croyait sûr.
        </p>
        <Replique de={<Pnj slug="agent-vaelor">Vaelor</Pnj>}>
          « Votre prochain voyage sera plus court que vous ne l’espérez. »
        </Replique>
        <ul>
          <li>
            <strong>Vaelor connaît le bastion.</strong> Les PJ peuvent déménager une partie du chantier, ce qui coûte une case. Sinon, le Domaine sait quand ils partent en mission : il aura deux soldats de plus au Marais noir.
          </li>
          <li>
            <strong>Il l’ignore encore.</strong> Il lui faut quelqu’un à l’intérieur. Décrivez, parmi les nouveaux venus, un
            employé très poli qui corrige une étiquette mal écrite.
          </li>
          <li>
            <strong>Les PJ ont tout promis à tout le monde.</strong> Le chantier démarre fort. Les comptes se feront au scénario 15. </li> </ul> <p>Chaque PJ gagne +1 dans une compétence utilisée avec enjeu.</p>
      </BookSection>
    </ScenarioPage>
  )
}
