import type { Metadata } from 'next'
import { Adversaires } from '@/components/Adversaires'
import { ALire } from '@/components/ALire'
import { BookHeading } from '@/components/BookHeading'
import { BookSection } from '@/components/BookSection'
import { EnJeu } from '@/components/EnJeu'
import { Pnj } from '@/components/Pnj'
import { RuleBox } from '@/components/RuleBox'
import { ScenarioPage } from '@/components/ScenarioPage'

export const metadata: Metadata = { title: 'Cap sur les étoiles' }

export default function Page() {
  return (
    <ScenarioPage id="act-iii/course-to-the-stars">
      <BookSection title="Quitter le monde">
        <p>
          Cette séance raconte un voyage, du bastion jusqu’à la lune rouge. L’Espoir de Cyrodiil décolle en pleine
          tempête, au-dessus d’une bataille, avec à son bord une dizaine de personnes dont aucune n’a jamais fait
          cela. Les derniers qui ont essayé sont morts depuis des siècles et leurs notes ne disent presque rien du trajet.
        </p>
        <p>
          Entre Nirn et Masser s’étend ce que les savants appellent le Vide. L’Oblivion y est si proche qu’il touche
          presque la coque, et des Daedra vont remarquer ce petit navire qui traverse leur voisinage. Vos joueurs
          devront donc tenir la barre et se battre. Ils devront aussi choisir ce qu’ils acceptent de perdre en
          route, car le vaisseau s’use et tout le monde ne finira peut-être pas la traversée. Entre deux dangers, il
          y a de longues heures où l’on ne fait que regarder dehors et parler. Ne les sautez pas pour arriver plus
          vite aux Daedra.
        </p>
      </BookSection>

      <BookSection title="Les gens à bord">
        <p>
          Commencez par annoncer la Coque de départ, puis révélez les avaries que vous aviez gardées secrètes au
          scénario 11. Une pince se met à chanter, le cap répond avec un temps de retard, un glyphe s’éteint tout
          seul. Si Lucan n’a jamais été démasqué, <Pnj slug="master-artificer-helvion-sarn">Helvion Sarn</Pnj> passe
          la main sur la pince fendue, reconnaît une signature sur le bon de contrôle et devient très pâle.
        </p>
        <p>
          Outre Helvion, l’équipage compte la <Pnj slug="magister-calara-vorian">magistère Calara Vorian</Pnj>,{' '}
          <Pnj slug="whisper-agent-silene-noct">Silene Noct</Pnj>, trois jeunes mages du Synode nommés Aude, Corvus et
          Tibère, et <Pnj slug="redoran-envoy-vedran-relas">Vedran Relas</Pnj> s’il s’est joint à eux.{' '}
          <Pnj slug="mananaut-savant-irius-quill">Irius Quill</Pnj> est là s’il a survécu au dernier essai. S’il est
          mort, Calara lit ses notes à voix haute au moment du départ. Elle bute sur son écriture, revient en arrière
          et finit par avouer qu’il lui manque.
        </p>
        <p>
          Si ces notes ont été vérifiées au scénario 10, le premier test de barre gagne +2, peu importe qui les lit.
          Si elles contiennent une erreur, le navire se posera loin du cratère.
        </p>
        <RuleBox title="Trois postes à tenir" label="Règle">
          <p>
            Deux scènes de ce voyage sont des manœuvres. Il faut alors tenir trois postes, chacun par un personnage
            différent. À la barre, on teste Savoir (ciel et étoiles) ou Perception. Au tissage, auprès des mages qui
            persuadent le monde de laisser passer le navire, on teste Altération ou Sang-froid. Sur le pont, au milieu
            des cordes et des écoutilles, on teste Athlétisme. Un poste vacant peut être confié à un allié, qui
            réussit sur 11 ou plus au d20.
          </p>
          <p>
            Quand un poste est raté, de peu ou de beaucoup, la Coque perd 1 point, à moins que le personnage ne
            préfère encaisser 1d6 dégâts pour l’éviter. C’est au joueur de choisir. À 0, le navire reste entier, mais
            il ira s’écraser sur Masser.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="À travers la tempête">
        <p>
          Ouvrez directement sur la première manœuvre, sans préambule. Le toit de la cale est ouvert, la pluie entre à
          flots, et les ennuis arrivent tous en même temps. Une amarre casse et fouette le pont pendant qu’une
          écoutille refuse de se fermer. À l’intérieur, l’un des sceaux qui protègent le cœur se met à clignoter. Les
          trois tests sont à DD 13. Si l’horloge du scénario 11 était pleine et que personne n’a attaqué Alinor au
          scénario 10, des archers du Domaine tirent depuis la falaise et celui du pont passe à DD 15.
        </p>
        <ALire>
          <p>
            Pendant un long moment, il n’y a que la pluie, les cris, et cette coque énorme qui tremble sous vos
            pieds en cherchant à monter. Puis les secousses s’espacent. Le bruit de la bataille, que vous entendiez
            encore à travers le plancher, s’éloigne peu à peu, et vous ne sauriez pas dire à quel moment il s’est
            arrêté. Le navire sort des nuages.
          </p>
          <p>
            Il fait beau, là-haut. Le soleil se couche. Sous vous, il y a tout ce que vous connaissez, et cela tient
            entre les deux montants du bastingage. On voit la Cité impériale, grande comme une pièce de monnaie, et
            les fumées de la guerre qui penchent toutes du même côté. Au milieu de la plaine, une tache couleur de
            laiton avance lentement, et la campagne se plisse autour d’elle à la façon d’une nappe qu’on tire.
            Derrière vous, l’un des jeunes mages demande si c’est bien Anvil, là, au bord de l’eau. Personne ne lui
            répond.
          </p>
        </ALire>
        <p>
          Faites une pause à cet endroit et demandez à chaque joueur quel lieu ou quelle personne son personnage
          cherche des yeux. S’ils hésitent, donnez l’exemple avec l’équipage. Corvus, le plus jeune des mages,
          montre une vallée du doigt. Sa mère y tient une auberge. Il ne lui a pas dit où il partait, et il demande
          si l’on croit qu’elle a pu voir passer le navire.
        </p>
        <p>
          Notez chaque réponse. C’est l’ancre du personnage. Désormais, quand il perd son Sang-froid, un allié qui
          prononce son ancre le ramène aussitôt, sans dépenser d’action. Elle aura aussi son importance au dernier
          scénario, mais n’en dites rien pour le moment.
        </p>
      </BookSection>

      <BookSection title="Là où l’air s’arrête">
        <p>
          Le verre de garde retient l’air autour du navire, et pourtant on sent bien, en approchant du bastingage,
          qu’il n’y en a plus de l’autre côté. Le givre couvre le laiton. Une goutte d’eau échappée d’une gourde
          flotte devant le visage de Tibère, qui n’ose plus bouger. L’horizon se courbe, et tout le monde teste son
          Sang-froid, DD 12.
        </p>
        <p>
          Il ne se passe rien d’autre pendant plusieurs heures, et ce répit est précieux. On distribue du pain et l’on
          se pousse pour faire de la place, car les coursives sont si étroites qu’on ne s’y croise pas de front.
          Quelqu’un en armure lourde avec un bouclier doit même reculer jusqu’à la dernière porte. Dans la chambre du
          cœur, où il fait plus froid qu’ailleurs, les mages se relaient assis en cercle. L’un d’eux saigne du nez et
          assure que tout va bien. C’est le moment des confidences, et Helvion a la sienne.
        </p>
        <p>
          « Il y a des choses dans les marges, finit-il par dire. Sur les plans des Dwemers. Des avertissements. Il
          y en a onze, et je n’en ai parlé à personne. »
        </p>
        <p>« Quel genre d’avertissements ? » demande Calara, qui a posé son pain.</p>
        <p>
          « Que le cœur appelle. Et qu’on peut l’entendre de loin. Normalement, c’est pour les grands modèles, le
          nôtre est plus petit. Mais je n’ai pas vérifié, parce que si je vérifiais, il fallait que je vous le dise,
          et on ne partait plus. »
        </p>
        <p>« Vous auriez dû nous laisser choisir. »</p>
        <p>« Oui, magistère. »</p>
        <p>
          Il n’attend pas qu’on le rassure. Aux joueurs de voir s’ils lui en veulent, et s’ils doublent la garde.
          Vedran, s’il est du voyage, leur demande ensuite ce qu’ils comptent faire du navire au retour. Il voudrait
          aussi que l’un d’entre eux écrive un jour ce que cette histoire a coûté. « Mes anciens feront noter que
          tout était prévu depuis le début, dit-il. J’aimerais qu’il existe une autre version. »
        </p>
      </BookSection>

      <BookSection title="Les Daedra">
        <p>
          Aude est la première à remarquer que l’une des étoiles grossit. Ce n’est pas vraiment une étoile, puisqu’il
          en tombe des centaines de petites créatures ailées qui piaillent et se bousculent. On les trouverait presque
          drôles si elles ne se mettaient pas, en touchant la coque, à ronger les sceaux avec leurs dents. À la fin de
          chaque tour, s’il reste au moins une nuée de diablotins sur le navire, la Coque perd 1 point.
        </p>
        <p>
          Le groupe doit choisir où se battre. Les sceaux se défendent dehors, sur le pont, à un endroit où une chute
          dure très longtemps. Mais les nuées cherchent aussi à entrer dans la chambre du cœur pour s’en prendre aux
          mages, et là, on se bat à l’étroit. Si personne n’y va, un mage tombe à la fin du deuxième tour et tous les
          tests de tissage suivants voient leur DD augmenter de 2. Il existe un troisième moyen, puisque ces bêtes
          sont attirées par l’éthérium. Si un personnage sort le fragment de son coffret, elles se jettent toutes sur
          lui et laissent la coque tranquille. Celui qui les commande saura alors qui le porte.
        </p>

        <BookHeading>L’officier</BookHeading>
        <p>
          La déchirure s’élargit, et un Drémora en descend. Il est grand, en armure noire, et il marche sur le vide
          aussi tranquillement que dans un escalier. Il a le grade de kynreeve et on l’a envoyé marquer ce navire.
          S’il parvient à graver un glyphe sur la porte de la chambre du cœur, les siens pourront le retrouver où
          qu’il aille. Il atteint cette porte au troisième tour si personne ne l’en empêche, et il lui faut ensuite un
          tour complet pour terminer.
        </p>
        <p>
          « Qui commande ici ? » Il n’attend pas longtemps la réponse. « Vous traversez un domaine qui a un maître
          et vous n’avez pas demandé le passage. Je marquerai cette porte. Ceux qui se tiennent à l’écart ne seront
          pas touchés. »
        </p>
        <p>
          Il pense ce qu’il dit et ignore ceux qui s’écartent. On peut le combattre, bien sûr. Il est redoutable, mais
          si un seul personnage le défie à voix haute, son honneur l’oblige à l’affronter en premier. Deux personnages
          qui coopèrent peuvent essayer de le repousser dans la déchirure, avec une corde et un bon angle. Et l’on
          peut marchander avec lui. Il accepte de repartir sans rien graver si quelqu’un lui donne son nom complet, de
          son plein gré, et il tiendra parole. Dites bien au joueur que ce nom vaut une dette et qu’on viendra la
          réclamer. Ce sera dans son épilogue.
        </p>
        <p>
          Si le glyphe est gravé, on peut encore l’effacer après le combat, avec un test d’Altération ou de Savoir
          (Daedra) DD 15. Celui qui s’en charge y laisse 3 de Magie ou 1d6 de Santé. S’il reste sur la porte,
          l’archimage Vaelion Sul suivra la même marque et arrivera un tour plus tôt au scénario 14.
        </p>
      </BookSection>

      <BookSection title="La corde d’Helvion">
        <p>
          La déchirure s’est refermée. On compte les blessés, on ramasse des bouts d’ailes dans les coins, et Calara
          s’aperçoit que le navire a dérivé pendant la bataille. Il file vers une étoile qui n’est pas la bonne. Il
          faut le réaligner sur Masser, et pour cela redresser une tôle tordue qui se trouve à l’extérieur de la
          coque, à la main, pendant la manœuvre. Quand les personnages arrivent sur le pont, Helvion a déjà une corde
          autour de la taille et il essaie de faire un nœud.
        </p>
        <p>
          « C’est la septième en partant de l’arrière, dit-il avant qu’on lui pose la question. C’est moi qui l’ai
          posée, c’est à moi d’y aller. » Ses doigts tremblent et le nœud ne vient pas. « Deux coups sur la corde,
          vous me ramenez. Trois coups, vous coupez, parce que ça veut dire qu’elle vous entraîne aussi. »
        </p>
        <p>« Personne ne coupera rien, répond Calara. Montrez-moi ce nœud, il est mal fait. »</p>
        <p>Elle le refait elle-même. Il la remercie, et il descend.</p>
        <p>
          C’est la deuxième manœuvre. La barre et le tissage se jouent à DD 14, mais la barre passe à DD 16 si le
          schéma a été abîmé à la bibliothèque. Le poste du pont consiste à tenir la corde. Si ce test est réussi,
          la tôle se redresse et l’artificier remonte, blême, en réclamant qu’on aille vérifier derrière lui. S’il
          est raté, sa botte glisse, la corde file entre les doigts du personnage, et vous laissez le joueur décider
          de la suite.
        </p>
        <p>
          Il peut ramener Helvion tout de suite. L’homme est sauf, la tôle reste tordue et la Coque perd 1 point. Il
          peut aussi le laisser finir, car Helvion fait signe qu’il y est presque. La tôle est alors remise en
          place, et la corde casse. Quelqu’un peut encore sauter pour le rattraper, avec un test d’Athlétisme DD 15.
          En cas d’échec, on ramène le sauteur avec une Blessure, et Helvion s’éloigne. Il part lentement, assez
          lentement pour qu’on voie son visage. Il tend d’abord la main vers la rambarde, puis il comprend et il
          s’en sert pour montrer la tôle. Il veut qu’on aille voir si elle tient.
        </p>
        <p>
          Elle tient. Son compas de mesure est resté accroché à la rambarde, et vous pourrez le rappeler aux joueurs
          quand il faudra réparer le navire sans lui.
        </p>
      </BookSection>

      <EnJeu
        tests={[
          {
            situation: 'Regarder le Vide sans s’y perdre',
            competence: 'Sang-froid',
            dd: 12,
            reussite: 'Le personnage comprend que les étoiles sont des ouvertures. Il gagne +2 à son prochain test de barre.',
            echec: 'Il subit -2 à tous ses jets jusqu’à ce qu’un allié prononce son ancre.'
          },
          {
            situation: 'Repousser le kynreeve dans la déchirure',
            competence: 'Athlétisme, avec l’aide d’un second personnage',
            dd: 16,
            reussite: 'Il bascule vers le haut et la déchirure se referme sur lui.',
            echec: 'Il attrape un poignet. Celui qui poussait encaisse 1d10 dégâts et le glyphe avance d’un tour.'
          },
          {
            situation: 'Tenir la corde d’Helvion',
            competence: 'Athlétisme ou Survie',
            dd: 14,
            reussite: 'La tôle est redressée et l’artificier remonte sain et sauf.',
            echec: 'La corde file. Il faut choisir entre l’homme et la tôle.'
          },
          {
            situation: 'Aligner le navire sur Masser',
            competence: 'Savoir (ciel et étoiles) ou Perception',
            dd: '14 (16 si le schéma est abîmé)',
            reussite: 'Les oreilles se débouchent d’un coup. Le navire est de nouveau attiré par quelque chose.',
            echec: 'La Coque perd 1 point ou le barreur encaisse 1d6 dégâts, comme à tout poste raté. Le vaisseau se posera loin du cratère et l’air du scénario 13 commencera à 5.'
          }
        ]}
      />

      <Adversaires
        liste={[
          { nom: 'Nuée de diablotins', nombre: 'une pour deux personnages, plus une au troisième tour', sante: 8, garde: 12, attaque: 12, degats: '1d4', note: 'Ronge les protections. Les dégâts de zone la touchent au maximum.' },
          { nom: 'Drémora kynreeve', sante: 40, garde: 15, attaque: 16, degats: '1d10', note: 'Deux attaques, armure 1. Il ignore ceux qui ne lui barrent pas la route.' }
        ]}
      />

      <BookSection title="Masser">
        <ALire>
          <p>
            La lune rouge grandit pendant des heures. Au début, c’est encore celle que vous connaissez, celle des
            chansons et des mauvais présages. Puis elle déborde de la vitre et cesse d’être une lune. Vous distinguez
            des cratères, des collines, une longue plaine grise où personne n’a laissé de chemin. Une petite tache
            sombre court sur la cendre et se rapproche de vous. C’est l’ombre de votre navire.
          </p>
          <p>
            Votre poids revient, d’abord dans les genoux, puis dans l’estomac. Une gourde qui flottait depuis des
            heures tombe et roule jusqu’à la cloison. La coque se met à trembler, on crie dans la coursive que tout
            le monde doit s’attacher, et vous cherchez une courroie des deux mains.
          </p>
        </ALire>
        <p>
          Avec une Coque de 2 ou plus, l’Espoir se pose dans un grand nuage de cendre et pourra repartir un jour. Avec
          0 ou 1, l’atterrissage est brutal. Chacun encaisse 1d6 dégâts, et sans réparation il n’y aura pas de retour
          par ce chemin.
        </p>
        <p>
          Arrêtez-vous là, dans la coque qui craque en refroidissant, avec la cendre qui retombe derrière les vitres
          et tout le monde qui parle à voix basse. L’acte III est terminé. Chaque personnage gagne +1 dans une
          compétence utilisée quand quelque chose était en jeu, et un +1 supplémentaire pour la fin de l’acte.
        </p>
        <p>
          Reportez la Coque, l’ancre de chacun, la présence ou non du glyphe et, s’il y a lieu, le nom donné au
          kynreeve. Si Helvion est perdu, plus personne ne sait vraiment réparer le navire. Les réparations
          demanderont un test au scénario 15, et le groupe devra apprendre à s’en sortir sans lui.
        </p>
      </BookSection>
    </ScenarioPage>
  )
}
