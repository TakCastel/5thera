import type { Metadata } from 'next'
import { Adversaires } from '@/components/Adversaires'
import { ALire } from '@/components/ALire'
import { BookHeading } from '@/components/BookHeading'
import { BookSection } from '@/components/BookSection'
import { EnJeu } from '@/components/EnJeu'
import { Pnj } from '@/components/Pnj'
import { Replique } from '@/components/Replique'
import { RuleBox } from '@/components/RuleBox'
import { ScenarioPage } from '@/components/ScenarioPage'

export const metadata: Metadata = { title: 'La Nuit sans témoins' }

export default function Page() {
  return (
    <ScenarioPage id="act-i/prison-escape">
      <BookSection title="Situation">
        <p>
          Fort Brisegrès garde un col entre Cyrodiil et Lenclume, avec trente légionnaires et quatre mois de solde en
          retard. Les PJ y sont prisonniers. Cette nuit, sous l’orage, une douzaine d’agents du Thalmor attaquent le
          fort. La <Pnj slug="justiciar-larethil">justicière Larethil</Pnj> veut un dossier scellé, puis l’homme qui
          l’a volé : <Pnj slug="ammar-al-rihad">Ammar al-Rihad</Pnj>, un détenu qui ne figure sur aucun registre. Une
          telle attaque viole le Traité de l’Or Blanc, et personne ne doit pouvoir la raconter. Les PJ ont donc jusqu’à l’effondrement du fort pour sortir. S’ils s’y prennent bien, ils emportent aussi le dossier.
        </p>
      </BookSection>

      <ALire>
        <p>
          Vous êtes enchaînés dans le noir depuis assez longtemps pour reconnaître chaque garde à son pas. Au-dessus de
          vous, une lourde porte claque, et la goutte qui tombe au fond du couloir se remet à compter. Puis une seule
          détonation secoue la voûte. Quelqu’un crie à l’étage, et le cri s’arrête net.
        </p>
      </ALire>

      <BookSection title="Avant de jouer">
        <p>Posez deux questions à chaque joueur, et notez les réponses :</p>
        <ul>
          <li>Pourquoi êtes-vous en prison ? Vous pouvez être coupable.</li>
          <li>Quel objet vous a-t-on confisqué ? Il attend dans les casiers, avec votre équipement.</li>
        </ul>
        <p>
          D’ici là, les PJ n’ont ni armure ni arme. Une chaîne ou un barreau descellé compte comme une arme légère
          (1d6).
        </p>
        <RuleBox title="L’horloge du fort, six crans" label="Règle">
          <p>
            Cochez un cran à chaque test raté, et chaque fois que les PJ s’attardent. Si un test est raté de 1 à 4
            points, ils réussissent et ce cran est leur prix, à moins que vous n’en trouviez un meilleur.
          </p>
          <ul>
            <li>Cran 2 : la fumée envahit les couloirs. Tests de Perception à -2.</li>
            <li>Cran 4 : la tour sud tombe. Le bureau du capitaine est perdu, et le dossier a quitté les casiers.</li>
            <li>Cran 5 : Larethil quitte la cour avec ce qu’elle a pris.</li>
            <li>
              Cran 6 : la poterne s’écroule. Il reste les remparts, et chacun encaisse 1d6 dégâts sauf avec Athlétisme
              DD 12.
            </li>
          </ul>
        </RuleBox>
      </BookSection>

      <BookSection title="Lieux">
        <ul>
          <li>
            <strong>Les cachots.</strong> Quatre autres détenus tapent sur leurs barreaux. Les gonds sont rouillés côté
            mur.
          </li>
          <li>
            <strong>Les gaines d’entretien.</strong> On y rampe d’un étage à l’autre. Tout ce qui s’y dit s’entend dans
            le couloir.
          </li>
          <li>
            <strong>Les casiers.</strong> Une porte épaisse, une serrure capricieuse, et la vie confisquée de chacun
            sur des étagères étiquetées.
          </li>
          <li>
            <strong>L’infirmerie.</strong> Des bandages déjà servis, et un autel dont on a brûlé les bancs pour se
            chauffer.
          </li>
          <li>
            <strong>Le bureau du capitaine.</strong> Des cartes clouées au mur, et un poêle bourré de papiers qui
            brûlent mal.
          </li>
          <li>
            <strong>La poterne.</strong> Un ancien égout à moitié bouché, fermé par une grille dont peu de gens ont la
            clé.
          </li>
        </ul>
      </BookSection>

      <BookSection title="Scènes">
        <BookHeading>1. La secousse</BookHeading>
        <p>
          Les cellules ont bougé, et les gonds avec. On peut arracher la grille ou crocheter la serrure. Dans la
          cellule d’en face, <Pnj slug="srifa">S’rifa</Pnj> fait tourner une épingle en os entre ses griffes. Elle la
          lance à qui promet de lui ouvrir ensuite, et elle connaît les gaines d’entretien.
        </p>
        <Replique de={<Pnj slug="srifa">S’rifa</Pnj>}>
          « Celle-ci a vu des hommes mourir pour moins qu’une erreur. Quand ça criera plus près, vous bougez. Pas
          avant. »
        </Replique>
        <p>
          Les autres détenus supplient. Les libérer coûte un cran, mais leur fuite attire les soldats : le prochain
          test de Furtivité du groupe reçoit +2. Les laisser ne coûte rien ce soir, sauf qu’ils ont vu les visages des
          PJ.
        </p>

        <BookHeading>2. Les clés de Brolin</BookHeading>
        <p>
          Le <Pnj slug="warden-brolin">geôlier Brolin</Pnj> dévale l’escalier, le trousseau serré contre le ventre. Il
          cherche une escorte et refuse de le dire.
        </p>
        <Replique de={<Pnj slug="warden-brolin">Brolin</Pnj>}>
          « Restez où vous êtes. Sans moi, ces portes ne s’ouvrent pas, et je ne vais pas mourir pour… » Une lueur bleue
          court au plafond. Il ne finit pas sa phrase.
        </Replique>
        <ul>
          <li>
            <strong>L’emmener.</strong> Il ouvre toutes les portes jusqu’à la poterne et se plaint à chaque marche.
            Rassuré, il avoue avoir vendu le plan des gaines, il y a un mois, à un marchand elfe très poli.
          </li>
          <li>
            <strong>Lui prendre les clés.</strong> Vol à la tire, menace ou coup de chaîne : il cède vite. Volé ou
            humilié et vivant, il décrira les PJ au Thalmor avant l’aube, et l’avis de recherche du scénario 3 sera
            ressemblant.
          </li>
        </ul>

        <BookHeading>3. Les casiers</BookHeading>
        <p>
          La <Pnj slug="sergeant-dalia-cassia">sergente Dalia Cassia</Pnj> barricade la porte avec deux blessés. Elle a
          compris que le fort est perdu et veut sauver ces deux-là.
        </p>
        <Replique de={<Pnj slug="sergeant-dalia-cassia">Dalia Cassia</Pnj>}>
          « Vous êtes des prisonniers, je ne suis pas aveugle. Mais si vous savez porter un homme et tenir votre langue,
          je peux ne vous avoir jamais vus. »
        </Replique>
        <p>
          Si les PJ portent les blessés à l’infirmerie (un cran), elle ouvre et les inscrira au registre des morts : l’avis de
          recherche ne portera pas leurs noms. S’ils passent en force, elle recule pour protéger ses hommes et n’inscrit
          rien.
        </p>
        <p>
          Chacun retrouve ses affaires. Au fond, l’<Pnj slug="operative-elyndor">agent Elyndor</Pnj> tient déjà le
          dossier, sa lampe voilée d’un gant (Perception DD 12 pour le voir avant qu’il ne la souffle). Il fuit dès
          qu’il perd la moitié de sa Santé. Il préfère négocier : qu’on le laisse partir avec l’étui,
          et il indique une porte ouverte au nord. L’offre est honnête et donne une sortie sans test à la scène 7. En
          échange, il aura vu leurs visages.
        </p>
        <RuleBox title="Le dossier scellé" label="Invention de campagne">
          <p>Un étui de cuir plat, fermé par un cachet de cire : trois plumes autour d’un œil. Dedans, trois feuillets.</p>
          <ul>
            <li>
              <strong>Des achats.</strong> Des centaines de pièces dwemers, payées trop cher, livrées à un chantier sur
              la côte d’Alinor.
            </li>
            <li>
              <strong>Une ruine.</strong> Son nom, l’Airain creux, et sa position en repères d’arpenteur. Il faudra les
              archives ou un caravanier du métier pour la reporter sur une carte.
            </li>
            <li>
              <strong>Un ordre.</strong> « Achevez les achats avant l’hiver. Quiconque a lu ces comptes ne doit plus
              pouvoir en parler. » Signé : Vaelion Sul, archimage.
            </li>
          </ul>
          <p>
            Si les PJ repartent sans le dossier, S’rifa a tiré le deuxième feuillet par le bas de l’étui, sans toucher
            à la cire. Elle le garde pour elle jusqu’au scénario 2 ou 3. Dites aux joueurs de garder le cachet, même
            brisé.
          </p>
        </RuleBox>

        <BookHeading>4. L’infirmerie</BookHeading>
        <p>
          Quintus Arle, légionnaire de dix-neuf ans, a la jambe sous une poutre et le feu à trois pas. Le dégager peut
          coûter un cran. Il a la clé de la poterne autour du cou et la donne à qui le sort de là. On peut aussi prendre
          la clé et partir. Il survivra peut-être, et on racontera à Puits-Maigre que des évadés ont enjambé les
          mourants.
        </p>

        <BookHeading>5. Le bureau du capitaine</BookHeading>
        <p>
          Cette scène est facultative. Le <Pnj slug="captain-rorik-varo">capitaine Rorik Varo</Pnj> brûle ses papiers,
          l’épée à portée de main. Une lettre du Conseil des Anciens a échappé au feu : elle lui ordonne de garder al-Rihad
          « non inscrit », sans dire pourquoi. Quelqu’un à la Cité impériale a eu le dossier en main et a préféré le
          cacher plutôt que d’accuser le Domaine.
        </p>
        <Replique de={<Pnj slug="captain-rorik-varo">Rorik Varo</Pnj>}>
          « Si c’est vous, je vous pends moi-même. Sinon, dites-moi contre quoi on se bat. »
        </Replique>
        <ul>
          <li>
            <strong>Le convaincre</strong> (+2 si on lui montre le cachet). Ses derniers archers couvrent la cour, et
            aucun légionnaire ne poursuivra les PJ.
          </li>
          <li>
            <strong>Le voler.</strong> La lettre et une carte des collines (+2 au premier test du scénario 2) sont sur
            la table. Varo lancera ses hommes derrière eux.
          </li>
        </ul>

        <BookHeading>6. La cour</BookHeading>
        <ALire>
          <p>
            La cour est éclairée par les écuries qui brûlent. Quatre soldats en armure dorée encadrent un Rougegarde aux
            poignets liés, et la pluie s’évapore autour d’eux. Une Haut-Elfe se tourne vers vous comme on consulte une
            horloge.
          </p>
        </ALire>
        <Replique de={<Pnj slug="justiciar-larethil">Larethil</Pnj>}>
          « Écartez-vous. Je n’ai pas de temps à perdre avec des gens que l’Empire a déjà jetés. »
        </Replique>
        <Replique de={<Pnj slug="ammar-al-rihad">Ammar al-Rihad</Pnj>}>
          « Vous avez dix secondes pour décider qui vous êtes. Après, vous serez ce qui aura survécu. »
        </Replique>
        <p>
          Larethil et son escorte écraseraient le groupe dans un combat loyal. Dites-le franchement si un joueur
          s’apprête à charger. Il reste quatre possibilités :
        </p>
        <ul>
          <li>
            <strong>Arracher Ammar.</strong> DD 15, ou 13 si les archers de Varo tirent ou si les chevaux des écuries
            sont lâchés. Chaque tour passé dans la cour expose tout le monde à un vétéran de plus.
          </li>
          <li>
            <strong>Échanger.</strong> Si les PJ ont le dossier, Larethil accepte de rendre Ammar contre l’étui. Elle
            tient parole jusqu’à la porte du fort. S’rifa, si elle est là, tire le feuillet de la ruine avant la remise.
          </li>
          <li>
            <strong>Voler le dossier.</strong> Si Elyndor l’a emporté, il traverse la cour pour le remettre à sa
            supérieure. C’est la dernière occasion.
          </li>
          <li>
            <strong>Partir.</strong> Ammar fait rouler vers eux une taille de caravanier, un bâtonnet d’os fendu dont un
            inconnu possède l’autre moitié. Elle servira de preuve au contact de l’acte II.
          </li>
        </ul>
        <p>Larethil le veut vivant, pour savoir à qui il a parlé. Libéré puis
          abandonné sur place, il meurt au cran 6.</p>

        <BookHeading>7. La dernière porte</BookHeading>
        <p>
          <strong>Les remparts</strong> sont rapides et visibles : Athlétisme DD 11, ou 1d8 dégâts de flèche. On sort
          avec une Distance de 2 pour le scénario suivant. <strong>La poterne</strong> demande une clé ou Crochetage
          DD 12, puis une longue reptation : un cran de plus, et une Distance de 3. La porte nord d’Elyndor compte comme
          la poterne, sans test ni cran.
        </p>
        <Replique de={<Pnj slug="srifa">S’rifa</Pnj>}>« Courez. Soyez braves un autre jour. »</Replique>
      </BookSection>

      <EnJeu
        tests={[
          {
            situation: 'Sortir de la cellule',
            competence: 'Athlétisme ou Crochetage',
            dd: 10,
            reussite: 'La grille cède sans bruit. Les PJ choisissent le moment de leur sortie.',
            echec: 'La grille cède à grand fracas. Un cran, et Brolin arrive accompagné d’un garde.'
          },
          {
            situation: 'Obtenir les clés de Brolin',
            competence: 'Discours ou Vol à la tire',
            dd: 10,
            reussite: 'Il suit, ou ne sent rien. Toutes les portes des cachots s’ouvrent.',
            echec: 'Il jette le trousseau dans la grille d’égout pour garder sa valeur. Un cran pour le repêcher.'
          },
          {
            situation: 'Subtiliser le dossier à Elyndor',
            competence: 'Vol à la tire ou Furtivité',
            dd: 13,
            reussite: 'L’étui change de main, le cachet est intact.',
            echec: 'Elyndor s’échappe avec l’étui et connaît désormais un visage. S’rifa a sauvé un feuillet.'
          },
          {
            situation: 'Dégager Quintus',
            competence: 'Athlétisme',
            dd: 12,
            reussite: 'Il marche en s’appuyant sur quelqu’un et donne la clé de la poterne.',
            echec: 'La poutre roule. Il est libre, mais celui qui la tenait prend 1d6 dégâts, et l’horloge avance.'
          },
          {
            situation: 'Rallier Varo',
            competence: 'Discours',
            dd: 12,
            reussite: 'Ses archers couvrent la cour, et il retient ses hommes au col.',
            echec: 'Il appelle la garde. Deux soldats entrent, et la Légion poursuivra les PJ.'
          },
          {
            situation: 'Arracher Ammar à son escorte',
            competence: 'Athlétisme, Discours ou Illusion',
            dd: '15 (13 avec de l’aide)',
            reussite: 'Ammar est avec les PJ, les poignets encore liés.',
            echec: 'Larethil l’emmène vivant. Il a le temps de lancer la taille d’os au PJ le plus proche.'
          }
        ]}
      />

      <Adversaires
        liste={[
          { nom: 'Garde du fort', nombre: '1 ou 2', sante: 8, garde: 11, attaque: 11, degats: '1d6', note: 'Fuit à la moitié de sa Santé. Brolin a le même profil.' },
          { nom: 'Vétéran du Thalmor', nombre: '4 dans la cour', sante: 12, garde: 12, attaque: 13, degats: '1d8', note: 'Vise en priorité celui qui porte le dossier. Elyndor a le même profil et fuit à la moitié de sa Santé.' },
          { nom: 'Mage de bataille', nombre: '1 dans la cour', sante: 12, garde: 13, attaque: 14, degats: '1d10', note: 'Reste à distance et ferme les issues avec de la fumée.' },
          { nom: 'Justicière Larethil', sante: 22, garde: 14, attaque: 14, degats: '1d8', note: 'Deux attaques. On ne la bat pas ce soir : elle se retire au cran 5.' }
        ]}
      />

      <BookSection title="Fin et suites">
        <p>
          Arrêtez la partie quand les PJ sont dehors, sous la pluie, avec le fort en feu derrière eux et plusieurs
          heures de nuit devant. Notez :
        </p>
        <ul>
          <li>
            <strong>Le dossier.</strong> Aux PJ, ils ont les trois feuillets. Au Thalmor, S’rifa cache celui de la
            ruine.
          </li>
          <li>
            <strong>Ammar.</strong> Libre, il suit le groupe avec deux côtes cassées. Pris, il part vers Alinor. Mort,
            il ne reste que le cachet pour remonter la piste.
          </li>
          <li>
            <strong>Les témoins.</strong> Brolin peut les décrire, Dalia peut les déclarer morts, Varo peut les
            poursuivre.
          </li>
          <li>
            <strong>La Distance</strong> de départ : 2 par les remparts, 3 par la poterne, et 1 de plus si Varo est
            rallié.
          </li>
        </ul>
        <p>Chaque PJ gagne +1 dans une compétence utilisée avec enjeu.</p>
      </BookSection>
    </ScenarioPage>
  )
}
