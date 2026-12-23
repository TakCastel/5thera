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
      <BookSection title="L’essentiel">
        <p>
          Le vaisseau est prêt. À bord de l’Espoir de Cyrodiil, les personnages et une dizaine de compagnons
          quittent Nirn, leur monde, pour rejoindre Masser, la grande lune rouge. Ils y cherchent une machine
          ancienne, la seule qui puisse arrêter le Numidium, le géant de laiton lancé par les Hauts-Elfes contre
          l’Empire.
        </p>
        <p>
          La séance raconte ce voyage, en quatre moments. Il faut d’abord décoller dans une tempête. Ensuite,
          des Daedra, les créatures démoniaques de l’Oblivion, attaquent le navire. Puis il faut corriger la
          direction, pendant qu’un ami risque sa vie à l’extérieur de la coque. Enfin, on se pose sur la lune.
          Entre ces dangers, il y a des heures calmes où l’équipage parle et regarde dehors.
        </p>
        <p>
          Le vaisseau arrivera toujours sur Masser. L’enjeu est de savoir dans quel état, et qui sera encore
          vivant.
        </p>
      </BookSection>

      <BookSection title="Quitter le monde">
        <p>
          Personne à bord n’a jamais fait un tel voyage. Les derniers à l’avoir tenté sont les Mananautes, les
          explorateurs de l’ancien Empire. Ils sont morts depuis des siècles, et leurs carnets ne disent presque
          rien du trajet.
        </p>
        <p>
          Entre Nirn et Masser s’étend un espace noir et glacé que les savants appellent le Vide. L’Oblivion, le
          monde des Daedra, en est tout proche, et ceux qui y vivent vont remarquer ce petit navire. Ne sautez
          pas les heures calmes pour arriver plus vite à cette attaque. C’est là que les joueurs s’attacheront à
          l’équipage, et la suite n’en sera que plus forte.
        </p>
      </BookSection>

      <BookSection title="Les gens à bord">
        <p>
          Commencez par annoncer la Coque, le chiffre qui mesure la solidité du navire. Elle était de 6 au
          départ, et chaque avarie lui a retiré 1 point. Révélez ensuite les avaries que vous aviez gardées
          secrètes au scénario 11, celles que les joueurs n’avaient pas remarquées. Au moment où l’on allume les
          machines, une pince vibre, le navire répond avec un temps de retard, un signe magique s’éteint tout
          seul.
        </p>
        <p>
          Si le saboteur n’a jamais été démasqué, c’est maintenant qu’on découvre son
          nom. <Pnj slug="master-artificer-helvion-sarn">Helvion Sarn</Pnj>, l’artificier qui a construit le
          navire, passe la main sur la pince et voit qu’on l’a fendue exprès. Il cherche qui l’avait contrôlée.
          Le bon est signé Lucan Meroval, l’employé si serviable du chantier. Helvion devient très pâle, mais il
          est trop tard pour faire demi-tour.
        </p>
        <p>
          Voici qui se trouve à bord avec Helvion.
          La <Pnj slug="magister-calara-vorian">magistère Calara Vorian</Pnj>, du Synode, dirige trois jeunes
          mages, Aude, Corvus et Tibère. <Pnj slug="whisper-agent-silene-noct">Silene Noct</Pnj> est l’espionne
          du Collège des Murmures. <Pnj slug="redoran-envoy-vedran-relas">Vedran Relas</Pnj>, l’envoyé des Elfes
          noirs, est là s’il s’est allié au groupe.
        </p>
        <p>
          <Pnj slug="mananaut-savant-irius-quill">Irius Quill</Pnj>, le savant qui a préparé le voyage, est
          présent s’il a survécu à l’accident du scénario 11. S’il est mort, Calara lit ses notes à voix haute
          au moment du départ. Elle a du mal à déchiffrer son écriture, revient en arrière et finit par avouer
          qu’il lui manque.
        </p>
        <p>
          Au scénario 10, un personnage avait peut-être vérifié les calculs d’Irius. Si le test avait réussi, le
          premier test de barre gagne +2, que ce soit Irius ou Calara qui lise les notes. S’il avait échoué, les
          calculs contiennent une erreur, et le navire se posera loin du cratère où se trouve la machine.
        </p>
        <p>
          Vos joueurs voudront savoir où est quoi. L’Espoir est un navire volant dwemer long d’une quarantaine de
          pas, avec deux niveaux. En haut, il y a le pont, à ciel ouvert, bordé d’une rambarde. À l’avant du
          pont se trouve le poste de barre, une petite cabine vitrée. Au milieu, une trappe fermée donne juste
          au-dessus du cœur. Deux écoutilles, une à l’avant et une à l’arrière, mènent en bas par une échelle.
          En bas, un couloir étroit, la coursive, va d’un bout à l’autre. On y trouve les couchettes à l’avant,
          la chambre du cœur au milieu et la réserve à l’arrière. La chambre du cœur contient la grosse pierre
          d’éthérium qui fait voler le navire. Elle n’a qu’une seule porte.
        </p>
        <RuleBox title="Trois postes à tenir" label="Règle">
          <p>
            Deux fois pendant ce voyage, il faut manœuvrer le navire dans un moment difficile. Trois postes
            doivent alors être tenus en même temps, chacun par un personnage différent. À la barre, dans la
            cabine avant, on dirige le vaisseau, avec Savoir (ciel et étoiles) ou Perception. Au tissage, dans
            la chambre du cœur, on aide les mages à maintenir le sort qui porte le navire, avec Altération ou
            Sang-froid. Sur le pont, on s’occupe des cordes et des écoutilles, avec Athlétisme. S’il n’y a pas
            assez de personnages, un allié peut tenir un poste. Il réussit sur 11 ou plus au d20.
          </p>
          <p>
            Quand un poste est raté, de peu ou de beaucoup, le navire est abîmé et la Coque perd 1 point. Le
            joueur peut choisir de l’éviter, et c’est alors son personnage qui encaisse 1d6 dégâts. Si la Coque
            tombe à 0, le vaisseau continue quand même jusqu’à la lune, mais il s’y écrasera.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="À travers la tempête">
        <p>
          Commencez tout de suite par la première manœuvre, le décollage. On a écarté les grands panneaux de
          bois qui fermaient la cale, au milieu de la cour du bastion, et la pluie entre à flots. Trois ennuis
          arrivent en même temps, un par poste. À la barre, il faut sortir le navire de la cale sans heurter la
          falaise. Au tissage, l’un des signes magiques qui protègent le cœur se met à clignoter. Sur le pont,
          une amarre casse et fouette l’air, pendant qu’une écoutille refuse de se fermer.
        </p>
        <p>
          Les trois tests sont à DD 13. Si l’horloge du scénario 11 était pleine, l’armée ennemie est arrivée et
          ses archers tirent depuis le haut de la falaise. Le test du pont passe alors à DD 15. Il n’y a pas
          d’archers si le groupe a fait attaquer Alinor, la capitale ennemie, au scénario 10.
        </p>
        <ALire>
          <p>
            Pendant un long moment, il n’y a que la pluie, les cris, et cette coque énorme qui tremble sous vos
            pieds en cherchant à monter. Puis les secousses s’espacent. Le bruit de la bataille, que vous entendiez
            encore à travers le plancher, s’éloigne peu à peu, et vous ne sauriez pas dire à quel moment il s’est
            arrêté. Le navire sort des nuages.
          </p>
          <p>
            Il fait beau, là-haut. Le soleil se couche. Sous vous, il y a tout ce que vous connaissez, et cela
            tient entre les deux montants de la rambarde. On voit la Cité impériale, grande comme une pièce de
            monnaie, et les fumées de la guerre qui penchent toutes du même côté. Au milieu de la plaine, une
            tache couleur de laiton avance lentement, et la campagne se plisse autour d’elle à la façon d’une
            nappe qu’on tire. C’est le Numidium. Derrière vous, l’un des jeunes mages demande si c’est bien
            Anvil, là, au bord de l’eau. Personne ne lui répond.
          </p>
        </ALire>
        <p>
          Faites une pause à cet endroit et demandez à chaque joueur quel lieu ou quelle personne son personnage
          cherche des yeux en bas. S’ils hésitent, donnez l’exemple avec l’équipage. Corvus, le plus jeune des
          mages, montre une vallée du doigt. Sa mère y tient une auberge. Il ne lui a pas dit où il partait, et
          il demande aux autres s’ils croient qu’elle a pu voir passer le navire.
        </p>
        <p>
          Notez chaque réponse. Ce lieu ou cette personne devient l’ancre du personnage, la chose qui le
          rattache à la maison. À partir de maintenant, quand il rate un test de Sang-froid et subit -2, il
          suffit qu’un allié prononce son ancre pour que le malus disparaisse aussitôt, sans dépenser d’action.
          L’ancre aura une autre importance au dernier scénario, où un personnage pourra devoir y renoncer. N’en
          dites rien pour le moment.
        </p>
      </BookSection>

      <BookSection title="Là où l’air s’arrête">
        <p>
          Le navire est maintenant dans le Vide. Les plaques de verre de garde rapportées du Marais noir sont
          fixées tout autour du pont. Elles retiennent l’air par magie, et l’on peut donc respirer dehors. Mais
          on sent bien, en approchant de la rambarde, qu’il n’y a plus rien de l’autre côté. Le métal se couvre
          de givre. On ne pèse presque plus rien. Une goutte d’eau échappée d’une gourde flotte devant le visage
          de Tibère, qui n’ose plus bouger. En bas, on voit que Nirn est ronde. Tout le monde teste son
          Sang-froid, DD 12, devant ce spectacle.
        </p>
        <p>
          Il ne se passe rien d’autre pendant plusieurs heures, et ce répit est précieux. On distribue du pain
          dans la coursive, et l’on se pousse pour faire de la place, car deux personnes ne peuvent pas s’y
          croiser. Retenez ce détail, il comptera quand on s’y battra. Quelqu’un en armure lourde, avec un
          bouclier, doit même reculer jusqu’à la réserve pour laisser passer les autres.
        </p>
        <p>
          Dans la chambre du cœur, où il fait plus froid qu’ailleurs, les mages assis en cercle se relaient pour
          maintenir leur sort. L’un d’eux saigne du nez et assure que tout va bien. C’est le moment des
          confidences. Helvion a caché quelque chose à tout le monde, et il se décide à l’avouer.
        </p>
        <p>
          « Il y a des choses dans les marges, finit-il par dire. Sur les plans des Dwemers. Des avertissements
          écrits à la main. Il y en a onze, je les ai lus avant le départ, et je n’en ai parlé à personne. »
        </p>
        <p>« Quel genre d’avertissements ? » demande Calara, qui a posé son pain.</p>
        <p>
          « Que le cœur appelle. La pierre fait un bruit, et ce qui vit dans le Vide peut l’entendre de loin.
          Normalement, c’est pour les grands modèles, le nôtre est plus petit. Mais je n’ai pas vérifié, parce
          que si je vérifiais, il fallait que je vous le dise, et on ne partait plus. »
        </p>
        <p>« Vous auriez dû nous laisser choisir. »</p>
        <p>« Oui, magistère. »</p>
        <p>
          Il n’attend pas qu’on le rassure. Les joueurs savent maintenant que quelque chose risque d’arriver. À
          eux de voir s’ils en veulent à Helvion, et s’ils mettent plus de monde à surveiller le pont.
        </p>
        <p>
          Vedran, s’il est du voyage, leur demande ensuite ce qu’ils comptent faire du navire au retour. Il
          voudrait aussi que l’un d’entre eux écrive un jour toute cette histoire, avec les erreurs et les
          morts. « Mes anciens feront noter que tout était prévu depuis le début et que tout s’est bien passé,
          dit-il. J’aimerais qu’il existe une version plus honnête. »
        </p>
      </BookSection>

      <BookSection title="Les Daedra">
        <p>
          Helvion avait raison de s’inquiéter. Aude, l’une des jeunes mages, remarque qu’une étoile grossit à
          l’arrière du navire. C’est en réalité une déchirure, un trou qui s’ouvre sur l’Oblivion. Il en tombe
          des centaines de diablotins, de petites créatures ailées qui piaillent et se bousculent. On les
          trouverait presque drôles si elles ne se mettaient pas, en touchant la coque, à ronger avec leurs
          dents les signes magiques qui la protègent.
        </p>
        <p>
          Ces créatures attaquent en groupes qu’on appelle des nuées, et chaque nuée se joue comme un seul
          adversaire. À la fin de chaque tour, s’il en reste au moins une sur le navire, la Coque perd 1 point.
        </p>
        <p>Les diablotins vont à deux endroits à la fois, et le groupe doit décider qui se bat où.</p>
        <p>
          Dehors, sur le pont, ils rongent la coque. C’est là qu’on les combat le plus facilement, mais celui
          qui passe par-dessus la rambarde s’éloigne dans le Vide, et il vaut mieux être attaché.
        </p>
        <p>
          En bas, ils essaient d’entrer dans la chambre du cœur pour s’en prendre aux mages. On s’y bat à
          l’étroit, dans la coursive. Si personne n’y va, l’un des mages est mis hors de combat à la fin du
          deuxième tour. Les tests de tissage suivants auront alors un DD augmenté de 2.
        </p>
        <p>
          Il existe un troisième moyen. Ces bêtes sont attirées par l’éthérium. Si un personnage sort de son
          coffret le fragment de l’Airain creux, le petit cristal qui sert de clé, elles se jettent toutes sur
          lui et laissent la coque tranquille. L’inconvénient est que leur chef, qui arrive juste après, saura
          qui porte ce cristal.
        </p>

        <BookHeading>L’officier</BookHeading>
        <p>
          La déchirure s’élargit, et un Drémora en descend. Les Drémoras sont les soldats de l’Oblivion.
          Celui-là est grand, en armure noire, et il marche dans le Vide aussi tranquillement que dans un
          escalier. Il a le grade de kynreeve, c’est-à-dire d’officier. On l’a envoyé tracer un signe magique,
          un glyphe, sur la porte de la chambre du cœur. Avec cette marque, les siens pourront retrouver le
          navire où qu’il aille.
        </p>
        <p>
          Il se pose sur l’arrière du pont, descend par l’écoutille arrière et suit la coursive. Si personne ne
          l’arrête, il atteint la porte au troisième tour. Il lui faut ensuite un tour complet pour graver son
          glyphe.
        </p>
        <p>
          « Qui commande ici ? » Il n’attend pas longtemps la réponse. « Vous traversez un domaine qui
          appartient à mon maître et vous n’avez pas demandé le passage. Je vais marquer la porte de la chambre
          où brûle votre pierre. Ceux qui ne se mettent pas sur mon chemin ne seront pas touchés. »
        </p>
        <p>
          Il dit la vérité et ignore ceux qui s’écartent. Les joueurs peuvent l’arrêter de trois façons, en plus
          de le combattre à plusieurs, ce qui est difficile.
        </p>
        <p>
          Un personnage peut le défier seul à voix haute. Son honneur l’oblige à accepter, et il se bat contre
          ce personnage avant de continuer vers la porte. Cela fait gagner du temps aux autres.
        </p>
        <p>
          Deux personnages qui coopèrent peuvent essayer de le pousser dans la déchirure par laquelle il est
          venu, tant qu’il est encore sur le pont. L’un passe une corde autour de lui, l’autre pousse. C’est un
          test d’Athlétisme DD 16.
        </p>
        <p>
          Enfin, on peut négocier. Il accepte de repartir sans rien graver si quelqu’un lui donne son nom
          complet, de son plein gré, et il tiendra parole. Prévenez le joueur de ce que cela signifie. Donner
          son nom à un Daedra, c’est lui devoir un service, et il viendra le réclamer un jour. Dans l’épilogue
          du scénario 15, il frappera à la porte de ce personnage.
        </p>
        <p>
          Si le glyphe est gravé, on peut encore l’effacer après le combat, avec un test d’Altération ou de
          Savoir (Daedra) DD 15. Celui qui s’en charge perd 3 de Magie ou 1d6 de Santé. Si on le laisse sur la
          porte, elle servira aussi à l’archimage Vaelion Sul, le grand ennemi de la campagne, qui va partir pour la lune à son tour avec son propre vaisseau. La marque se voit de loin et le guidera jusqu’à eux. Il arrivera un tour plus tôt au scénario 14.
        </p>
      </BookSection>

      <BookSection title="La corde d’Helvion">
        <p>
          La déchirure s’est refermée. On compte les blessés, on ramasse des bouts d’ailes dans les coins, et
          Calara s’aperçoit que le navire a dérivé pendant la bataille. Il ne va plus vers Masser. Il faut
          corriger sa direction, et c’est la deuxième manœuvre du voyage.
        </p>
        <p>
          Il y a un problème de plus. Une plaque de métal de la coque a été tordue pendant l’attaque, à
          l’extérieur, sur le flanc droit, et elle fait dévier le navire. Quelqu’un doit descendre le long de la
          coque au bout d’une corde et la redresser à la main, pendant que les autres manœuvrent. Quand les
          personnages arrivent sur le pont, Helvion a déjà la corde autour de la taille et il essaie de faire un
          nœud.
        </p>
        <p>
          « C’est la septième plaque en partant de l’arrière, dit-il avant qu’on lui pose la question. C’est moi
          qui l’ai posée, c’est à moi d’y aller. » Ses doigts tremblent et le nœud ne vient pas. « Si je tire
          deux coups sur la corde, vous me ramenez. Si je tire trois coups, vous coupez, parce que ça veut dire
          que je tombe et que je vais vous entraîner aussi. »
        </p>
        <p>« Personne ne coupera rien, répond Calara. Montrez-moi ce nœud, il est mal fait. »</p>
        <p>Elle le refait elle-même. Il la remercie, il enjambe la rambarde et il descend.</p>
        <p>
          Les trois postes sont à tenir, comme au décollage. La barre et le tissage se jouent à DD 14. La barre
          passe à DD 16 si la carte du ciel a été déchirée à la bibliothèque, au scénario 11. Cette fois, celui
          qui est sur le pont tient la corde d’Helvion, avec un test d’Athlétisme ou de Survie DD 14.
        </p>
        <p>
          Si ce test est réussi, Helvion redresse la plaque et remonte, blême, en réclamant qu’on aille vérifier
          derrière lui.
        </p>
        <p>
          S’il est raté, la botte d’Helvion glisse et la corde file entre les doigts du personnage. Il la
          rattrape de justesse, mais elle est en train de s’user contre le bord. Le joueur doit décider tout de
          suite, et vous lui expliquez les deux possibilités.
        </p>
        <p>
          Il peut remonter Helvion immédiatement. L’artificier est sauvé, mais la plaque reste tordue et la
          Coque perd 1 point.
        </p>
        <p>
          Il peut aussi le laisser finir, car Helvion fait signe qu’il y est presque. La plaque est redressée et
          la Coque ne perd rien, mais la corde casse. Quelqu’un peut encore sauter pour rattraper l’artificier,
          en étant lui-même attaché, avec un test d’Athlétisme DD 15. S’il réussit, on les ramène tous les deux.
          S’il échoue, on ramène le sauteur avec une Blessure, et Helvion s’éloigne dans le Vide, où personne ne
          peut aller le chercher.
        </p>
        <p>
          Dans ce cas, prenez le temps de raconter la scène. Il part lentement, assez lentement pour qu’on voie
          son visage. Il tend d’abord la main vers la rambarde. Puis il comprend, et il montre du doigt la
          plaque qu’il vient de réparer. Il veut qu’on aille voir si elle tient.
        </p>
        <p>
          Elle tient. Helvion a laissé son compas de mesure accroché à la rambarde. Vous pourrez le rappeler aux
          joueurs quand il faudra réparer le navire sans lui, au scénario 15.
        </p>
      </BookSection>

      <EnJeu
        tests={[
          {
            situation: 'Garder son calme devant le Vide',
            competence: 'Sang-froid',
            dd: 12,
            reussite: 'Le personnage regarde longtemps les étoiles et apprend à s’y repérer. Il gagne +2 à son prochain test de barre.',
            echec: 'Il subit -2 à tous ses jets jusqu’à ce qu’un allié prononce son ancre.'
          },
          {
            situation: 'Repousser le kynreeve dans la déchirure',
            competence: 'Athlétisme, avec l’aide d’un second personnage',
            dd: 16,
            reussite: 'Il bascule dans la déchirure, qui se referme derrière lui. Il n’a rien gravé.',
            echec: 'Il attrape le poignet de celui qui le poussait et lui inflige 1d10 dégâts. Il atteindra la porte un tour plus tôt.'
          },
          {
            situation: 'Tenir la corde d’Helvion',
            competence: 'Athlétisme ou Survie',
            dd: 14,
            reussite: 'La plaque est redressée et l’artificier remonte sain et sauf.',
            echec: 'La corde glisse. Il faut choisir entre remonter Helvion et le laisser finir la réparation.'
          },
          {
            situation: 'Remettre le navire en direction de Masser',
            competence: 'Savoir (ciel et étoiles) ou Perception',
            dd: '14 (16 si le schéma est abîmé)',
            reussite: 'Le navire est de nouveau dans la bonne direction, et l’on sent bientôt que la lune l’attire.',
            echec: 'La Coque perd 1 point ou le barreur encaisse 1d6 dégâts, comme à tout poste raté. Le vaisseau se posera loin du cratère, et le groupe commencera le scénario 13 avec une réserve d’air plus faible, 5 au lieu de 6.'
          }
        ]}
      />

      <Adversaires
        liste={[
          { nom: 'Nuée de diablotins', nombre: 'une pour deux personnages, plus une au troisième tour', sante: 8, garde: 12, attaque: 12, degats: '1d4', note: 'Tant qu’il en reste une, la Coque perd 1 point par tour. Un sort de zone lui inflige toujours le maximum de dégâts.' },
          { nom: 'Drémora kynreeve', sante: 40, garde: 15, attaque: 16, degats: '1d10', note: 'Deux attaques, armure 1. Il ignore ceux qui ne lui barrent pas la route.' }
        ]}
      />

      <BookSection title="Masser">
        <ALire>
          <p>
            La lune rouge grandit pendant des heures. Au début, c’est encore celle que vous connaissez, celle
            des chansons et des mauvais présages. Puis elle remplit toute la vitre du poste de barre et vous
            voyez que c’est un pays. Vous distinguez des cratères, des collines, une longue plaine grise où
            personne n’a laissé de chemin. Une petite tache sombre court sur la cendre et se rapproche de vous.
            C’est l’ombre de votre navire.
          </p>
          <p>
            Votre poids revient, d’abord dans les genoux, puis dans l’estomac. Une gourde qui flottait depuis des
            heures tombe et roule jusqu’à la cloison. La coque se met à trembler, on crie dans la coursive que tout
            le monde doit s’attacher, et vous cherchez une courroie des deux mains.
          </p>
        </ALire>
        <p>
          Regardez la Coque pour savoir comment se passe l’atterrissage. Avec 2 ou plus, l’Espoir se pose dans
          un grand nuage de cendre et pourra repartir un jour. Avec 0 ou 1, il s’écrase. Chacun encaisse 1d6
          dégâts, et il faudra réparer le navire si l’on veut rentrer.
        </p>
        <p>
          Regardez aussi s’il se pose au bon endroit. Il atterrit près du cratère où se trouve la machine, sauf
          si les calculs d’Irius étaient faux ou si le test de barre a été raté pendant la deuxième manœuvre. Le
          groupe devra alors marcher plus longtemps au scénario 13.
        </p>
        <p>
          Arrêtez-vous là, dans la coque qui craque en refroidissant, avec la cendre qui retombe derrière les vitres
          et tout le monde qui parle à voix basse. L’acte III est terminé. Chaque personnage gagne +1 dans une
          compétence utilisée quand quelque chose était en jeu, et un +1 supplémentaire pour la fin de l’acte.
        </p>
        <p>
          Notez ce qui servira à l’acte suivant : la Coque, l’ancre de chaque personnage, si le glyphe est resté
          sur la porte, et qui a donné son nom au kynreeve. Si Helvion est mort, plus personne ne sait vraiment
          réparer le navire. Au scénario 15, les réparations demanderont un test que lui aurait réussi d’office.
        </p>
      </BookSection>
    </ScenarioPage>
  )
}
