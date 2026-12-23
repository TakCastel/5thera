import type { Metadata } from 'next'
import { Adversaires } from '@/components/Adversaires'
import { ALire } from '@/components/ALire'
import { Autrement } from '@/components/Autrement'
import { Bilan } from '@/components/Bilan'
import { BookHeading } from '@/components/BookHeading'
import { BookSection } from '@/components/BookSection'
import { Choix } from '@/components/Choix'
import { Pnj } from '@/components/Pnj'
import { RuleBox } from '@/components/RuleBox'
import { ScenarioPage } from '@/components/ScenarioPage'

export const metadata: Metadata = { title: 'L’Espoir de Cyrodiil' }

export default function Page() {
  return (
    <ScenarioPage id="act-iii/dawn-of-cyrodiil">
      <BookSection title="L’essentiel">
        <p>
          Au bastion, la forteresse du groupe, on répare un vieux navire volant. Dans un peu plus de deux semaines, il partira
          pour Masser, la grande lune rouge. Une très vieille machine y attend, et elle seule peut arrêter le
          Numidium, le géant de métal que les Hauts-Elfes ont lancé contre l’Empire.
        </p>
        <p>
          Il manque trois pièces au navire, et les joueurs vont les chercher dans l’ordre qu’ils veulent. À chacune de leurs
          absences, quelqu’un du chantier abîme le navire en cachette. Il faudra trouver qui.
        </p>
        <p>
          Le départ aura lieu quoi qu’il arrive. En se dépêchant, le groupe décollera avant l’arrivée de l’armée ennemie, dans un
          navire fragile. En prenant le temps d’aider les gens et de surveiller le chantier, il aura un navire solide et des
          archers à sa porte. À lui de choisir.
        </p>
      </BookSection>

      <BookSection title="Un navire volant sous la cour">
        <p>
          Quatre jours ont passé depuis le conseil du scénario 10. Dans la cale sèche, une immense cave creusée sous la cour, une
          quarantaine d’ouvriers travaillent jour et nuit sur une coque fabriquée par les Dwemers, un peuple d’ingénieurs
          disparu. L’Empire la gardait depuis deux siècles dans un hangar, sans savoir ce que c’était.
        </p>
        <p>
          <Pnj slug="aide-caeso-vibius">Caeso Vibius</Pnj>, l’assistant de la légate Serena, s’occupe des embauches, du courrier
          et des vivres. Il lui fallait un nom pour ses papiers, alors il a écrit « l’Espoir de Cyrodiil ». Les charpentiers en
          ont ri pendant deux jours. Maintenant, ils disent « l’Espoir », comme tout le monde.
        </p>
        <p>
          Les mages des deux assemblées rivales sont là aussi. La <Pnj slug="magister-calara-vorian">magistère Calara Vorian</Pnj>{' '}
          est venue pour le Synode, et l’espionne <Pnj slug="whisper-agent-silene-noct">Silene Noct</Pnj> pour le Collège des
          Murmures. Elles se détestent. Le Numidium les a obligées à faire une trêve, et elles se parlent par ouvriers
          interposés.
        </p>

        <BookHeading>Deux pierres qui chantent ensemble</BookHeading>
        <p>
          Il y a deux morceaux d’éthérium au bastion, et les joueurs vont les mélanger. La grosse pierre bleue vient du port
          d’Anvil. Elle fera voler le navire, et les ouvriers l’appellent le cœur. Le fragment, gros comme le pouce, vient de la
          ruine de l’Airain creux. C’est la clé de la machine de la lune.
        </p>
        <p>
          Calara garde le fragment sur elle, dans un coffret de plomb, et il ne quittera pas le bastion avant le départ. En début de séance, faites-la passer devant le cœur avec le coffret ouvert. Les deux pierres se mettent à
          chanter, la petite plus aigu que la grosse. Plus personne ne les confondra, et les joueurs reconnaîtront ce chant sur
          la lune.
        </p>
      </BookSection>

      <BookSection title="Une course contre l’armée ennemie">
        <p>
          Deux compteurs restent au milieu de la table jusqu’au départ. L’un montre l’armée qui approche, l’autre l’état du
          navire. Les joueurs passeront la soirée à sacrifier un peu de l’un pour sauver l’autre.
        </p>
        <RuleBox title="L’horloge de l’armée ennemie" label="Règle">
          <p>
            Reprenez l’horloge du scénario 10 avec ses cases déjà cochées. Elle en a huit, ou neuf si le groupe a gardé la
            dépêche de la messagère Livia. Une case vaut environ deux jours. Annoncez toujours le prix avant que les joueurs
            décident.
          </p>
          <p>
            <strong>Avant de commencer.</strong> Effacez une case si le groupe a encore au moins deux alliés du scénario 8.
            Cochez-en une s’il s’est fâché avec celui qui lui prêtait le bastion.
          </p>
          <p>
            <strong>Les voyages.</strong> Vilverin coche une case, la bibliothèque une, le Marais noir trois.
          </p>
          <p>
            <strong>Le temps perdu.</strong> Deux jours de repos ou une grande fouille du chantier cochent une case.
          </p>
          <p>
            <strong>L’horloge pleine.</strong> L’armée encercle le bastion. Le navire subit une avarie et décollera sous les
            flèches. Les voyages continuent quand même, de nuit, par un passage que Silene a trouvé. Les cases suivantes ne
            comptent plus.
          </p>
          <p>
            <strong>L’attaque d’Alinor.</strong> Le groupe a pu envoyer la flotte contre la capitale des Hauts-Elfes au scénario
            10. Dans ce cas, l’armée est rentrée la défendre et l’horloge pleine n’a aucun effet.
          </p>
        </RuleBox>
        <RuleBox title="La Coque du navire" label="Règle">
          <p>
            La Coque commence à 6. Chaque avarie lui enlève 1 point, sans jamais la faire descendre sous 2 avant le décollage.
            Il en faut 2 à l’arrivée pour se poser sans casse.
          </p>
          <p>
            <strong>Avant de commencer.</strong> Comptez une avarie pour chacun de ces malheurs : le groupe a refusé tous les
            alliés du scénario 8, la pierre d’Anvil s’est fêlée au scénario 9, des artisans sont partis avec la flotte au
            scénario 10.
          </p>
          <p>
            <strong>En secret.</strong> Écrivez la Coque devant tout le monde. Notez à part les avaries que personne n’a
            remarquées, elles se révéleront au décollage.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="La liste d’Irius Quill">
        <ALire>
          <p>
            On vous avait dit que la cale était grande. Le navire est suspendu à ses chaînes au milieu des échafaudages, avec sa
            vieille coque couleur de miel et des plaques neuves là où il y avait des trous. On cogne, on s’engueule en trois
            langues, et ça sent l’huile chaude jusque dans l’escalier.
          </p>
          <p>
            Une lumière bleue sort par une trappe ouverte. Les ouvriers font un détour pour ne pas passer trop près. Sur le mur
            du fond, quelqu’un a peint deux lunes et tracé à la craie les jours qui restent. Il en a déjà effacé quatre.
          </p>
        </ALire>
        <p>
          <Pnj slug="mananaut-savant-irius-quill">Irius Quill</Pnj> arrive avec un rouleau de plans sous chaque bras. Il étudie
          depuis vingt ans les explorateurs que l’Empire envoyait vers les lunes, et on lui a confié le chantier. Il n’a jamais
          commandé personne et ça se voit. Les ouvriers l’aiment bien quand même. Il leur dit merci.
        </p>
        <p>
          Il fait monter le groupe dans le navire et referme la trappe. Depuis qu’on a trouvé une lettre de l’ennemi au bastion,
          il se méfie des oreilles qui traînent.
        </p>
        <p>
          « Il tiendra. Je crois qu’il tiendra. Seulement, il me manque trois choses. » Il cherche où poser ses plans et les
          donne à la personne la plus proche.
        </p>
        <p>
          « D’abord une bride. C’est un anneau dwemer, ça se referme autour du cœur et ça le
          calme. Il y en a une à Vilverin, dans un dépôt de l’Empire. Caeso a déjà écrit au gardien. »
        </p>
        <p>
          « Ensuite, une carte du ciel. Masser, d’ici, je sais où elle est. Là-haut, je ne saurai plus. Il y en a une dans la
          vieille bibliothèque, sous la Cité impériale. »
        </p>
        <p>
          Il baisse la voix. « Et six plaques de verre de garde. C’est un verre enchanté qui retient l’air. Le Synode en a caché
          autrefois au Marais noir. Trois jours pour y aller, trois pour revenir, je suis désolé. Celui-là, je n’en ai parlé
          qu’à vous. »
        </p>
        <Autrement titre="Si le groupe refuse un voyage">
          <p>
            Caeso envoie quelqu’un à sa place. Les cases se cochent quand même et la pièce revient en mauvais état. Une avarie.
          </p>
        </Autrement>

        <BookHeading>Trois suspects dans la cale</BookHeading>
        <p>
          Avant le premier départ, laissez le groupe se promener sur le chantier. Faites-lui croiser ces trois personnes. Le
          saboteur est la troisième, et un détail le trahira : il est gaucher et il le cache.
        </p>
        <p>
          <Pnj slug="master-artificer-helvion-sarn">Helvion Sarn</Pnj> est le maître artificier du Synode. Il a les mains noires
          et le caractère assorti. La nuit, il revient seul démonter ce qu’on a monté le jour, et il refuse de dire pourquoi.
          Faites-lui signer un papier devant les joueurs. Il est droitier.
        </p>
        <p>
          Silene Noct traîne dans la cale à des heures bizarres et ne signe jamais le registre des entrées. Elle a compris qu’il y
          avait un traître et elle le cherche toute seule. Elle soupçonne tout le monde, le groupe compris.
        </p>
        <p>
          <Pnj slug="saboteur-lucan-meroval">Lucan Meroval</Pnj> vient d’être embauché par Caeso. Il reçoit le courrier et
          contrôle les pièces à leur arrivée. C’est un homme d’une quarantaine d’années, toujours propre au milieu des gens
          pleins d’huile, qui connaît le prénom de tout le monde.
        </p>
        <p>
          Il signe de la main droite. Quand on lui lance un outil, il l’attrape de la gauche. Montrez ce geste une fois et passez à autre chose.
        </p>
        <p>
          « Vous devez être épuisés, dit-il. J’ai fait mettre des draps propres dans vos chambres. Et quand vous aurez vos
          pièces, donnez-les-moi, je les inscrirai, vous n’aurez plus à y penser. »
        </p>
        <p>
          « J’aimerais bien les voir avant qu’on les inscrive », grogne Helvion.
        </p>
        <p>
          « Bien sûr, maître Sarn. Je vous les mettrai de côté. »
        </p>

        <BookHeading>Le secret de Lucan Meroval</BookHeading>
        <p>
          Lucan travaille pour <Pnj slug="agent-vaelor">Vaelor</Pnj>, l’agent du Thalmor qui suit les personnages depuis la grande
          ville. Au scénario 8, c’était déjà lui qui achetait des noms au greffier Tullus et lui rendait ses listes avec les
          fautes corrigées. Il a gardé cette manie et corrige les étiquettes du chantier. Tullus le reconnaîtrait tout de suite.
        </p>
        <p>
          Il lit le courrier de Caeso et prévient l’agent Vaelor de tout ce qu’il y trouve. Il sait pour Vilverin. Il ne sait
          rien du Marais noir.
        </p>
        <p>
          Ne mélangez pas l’agent Vaelor et son maître, l’archimage Vaelion Sul, qui a lancé le géant. L’archimage veut que le
          groupe arrive sur la lune avec le fragment, dans un navire trop abîmé pour repartir. Là-haut, il n’aura plus qu’à se
          servir. Son armée ne vient que pour presser les ouvriers.
        </p>
        <p>
          Lucan, lui, espère que le navire se perdra en route. Il croit que le Numidium le suivra dans le ciel et laissera enfin
          les gens tranquilles. Il n’en a parlé à personne.
        </p>
        <RuleBox title="Un sabotage à chaque retour" label="Règle">
          <p>
            À chaque retour au bastion, un seul personnage tente un jet de Perception. Lancez le dé vous-même, derrière votre
            main.
          </p>
          <p>
            <strong>Réussi.</strong> Le sabotage est réparé à temps et le groupe trouve un indice.
          </p>
          <p>
            <strong>Raté de moins de 5.</strong> Une avarie secrète. Le personnage sent que quelque chose cloche, sans trouver
            quoi.
          </p>
          <p>
            <strong>Raté de 5 ou plus.</strong> Une avarie secrète. Dites que tout a l’air normal.
          </p>
          <p>
            <strong>Fouiller tout le chantier.</strong> Pour une case, le groupe trouve le sabotage et son indice sans lancer de
            dé.
          </p>
          <p>
            Les sabotages s’arrêtent quand Lucan est pris, mort ou en fuite.
          </p>
        </RuleBox>
        <p>
          La suite présente les voyages dans l’ordre le plus courant. Vos joueurs en choisiront peut-être un autre. Gardez alors
          les retours dans l’ordre du livre, avec leurs nouvelles et leurs DD. Une seule exception, la carte du ciel ne peut être
          sabotée qu’une fois au bastion. En attendant, prenez le sabotage du retour suivant.
        </p>
      </BookSection>

      <BookSection title="Les deux lettres de Vilverin">
        <p>
          Une case. Vilverin est une ruine au bord du lac Rumare, construite par les Ayléides, des elfes d’autrefois. L’Empire y
          range les objets dangereux, puis il les oublie. Un escalier descend au poste de garde. Derrière, une grille ferme la
          réserve, et la bride attend tout au fond, dans l’annexe.
        </p>

        <BookHeading>Un vieux gardien dans l’embarras</BookHeading>
        <p>
          <Pnj slug="vault-warden-hestor-valens">Hestor Valens</Pnj> garde l’endroit depuis dix-neuf ans avec deux jeunes recrues.
          À soixante ans, il se tient droit et note tout dans son registre. Il fait asseoir le groupe et pose deux feuilles
          bien alignées sur la table.
        </p>
        <p>
          « Vous venez pour la caisse quarante et un. J’ai reçu deux lettres. Celle-ci me dit de vous la donner. Celle-là me dit
          de prendre vos noms et de vous renvoyer. Elles ont toutes les deux un sceau officiel. J’ai relu le règlement hier soir,
          il ne prévoit pas ce cas. Vous feriez quoi, à ma place ? »
        </p>
        <p>
          Il pose vraiment la question. La première lettre est de Caeso. La seconde est un faux de l’agent Vaelor.
        </p>
        <Choix
          options={[
            {
              quoi: 'Convaincre Hestor',
              test: 'Discours DD 14',
              suite: 'Il ouvre la grille, soulagé, et montre son registre. L’ordre de mission du capitaine Olvar donne +2. La signature de la légate Serena aussi, si elle est une alliée.',
              rate: 'il ouvre, mais il tient à les accompagner jusqu’à la bride. Il ne sait pas se battre. Il montrera son registre au retour.'
            },
            {
              quoi: 'Prouver que la seconde lettre est fausse',
              test: 'Savoir (politique) ou Perception DD 13',
              suite: 'Hestor ouvre la grille, montre son registre et donne la fausse lettre. L’ordre d’Olvar donne +2 ici aussi.',
              rate: 'il envoie une recrue vérifier à la Cité. 1 case, puis il ouvre et montre son registre.'
            },
            {
              quoi: 'Entrer par la galerie noyée',
              suite: 'En faisant le tour de la ruine, on trouve une galerie inondée qui part du lac et ressort dans un puits de la réserve. Pas de jet. Mais le groupe ne verra pas le registre, et Hestor y écrira leurs noms en découvrant la caisse vide.'
            },
            {
              quoi: 'Prendre les clés de force',
              suite: 'Hestor et ses recrues ne savent pas se battre. Il se laisse faire, puis il écrit tout.'
            }
          ]}
        />
        <p>
          Dans le registre, Hestor montre une page vieille de quelques jours. Un homme est venu examiner la caisse avec un
          laissez-passer du bastion. Il a regardé, il n’a touché à rien et il est reparti. C’était Lucan, sous un faux nom. Sa
          signature penche vers la gauche. Hestor laisse recopier la page.
        </p>
        <p>
          « Qui savait que vous viendriez ? » demande-t-il en refermant le livre. Laissez les joueurs y réfléchir. Seuls des gens
          du bastion étaient au courant.
        </p>
        <Autrement titre="Si Hestor a écrit leurs noms">
          <p>
            L’agent Vaelor lira cette page. Il devinera que le groupe cherche aussi du verre et enverra deux soldats de plus au
            Marais noir. Oubliez ces renforts si le groupe est déjà passé là-bas, ou si le scénario 10 les a déjà envoyés.
          </p>
        </Autrement>

        <BookHeading>Les dormeurs de la salle blanche</BookHeading>
        <p>
          L’annexe est une longue salle de pierre blanche, éclairée par des cristaux. Entre les cristaux, des morts sont couchés
          dans des niches, un par personnage. Au fond, un coffret dwemer est posé sur un socle. Des fils de cuivre le relient aux
          lumières.
        </p>
        <p>
          Quelqu’un frôle un fil. La lumière baisse, et l’un des morts bouge la main. Voilà les joueurs prévenus. Ces
          gardiens dorment tant qu’il fait clair.
        </p>
        <Choix
          options={[
            {
              quoi: 'Débrancher les fils dans le bon ordre',
              test: 'Savoir (Ayléides ou Dwemers) ou Altération DD 14',
              suite: 'Les cristaux restent allumés et tout le monde repart sur la pointe des pieds avec la bride.',
              rate: 'la salle s’éteint et les morts se lèvent entre le groupe et la sortie.'
            },
            {
              quoi: 'Remplacer la lumière',
              prix: '3 de Magie',
              suite: 'Une lumière magique éclaire la salle pendant dix minutes. C’est assez pour prendre le coffret et sortir.'
            },
            {
              quoi: 'Arracher le coffret et courir',
              suite: 'La lumière s’éteint, les morts se lèvent. Ils ne franchissent pas l’arche de la réserve. Il suffit de passer.'
            }
          ]}
        />
        <Autrement titre="Si tout le groupe tombe">
          <p>
            Les cristaux se rallument et les morts retournent se coucher. Hestor et ses recrues traînent les personnages dehors
            et les soignent. Quelqu’un tenait encore la bride. 1 case.
          </p>
        </Autrement>
      </BookSection>

      <BookSection title="Une pince fendue près du cœur">
        <p>
          Premier retour. Le groupe passe la nuit au bastion pendant qu’on installe la pièce. Caeso a des nouvelles du géant, qui
          marche vers la Cité impériale et embrouille le monde sur son passage.
        </p>
        <p>
          « Il a écrasé un bourg de la Côte d’Or. La moitié des habitants jurent que le bourg est toujours debout, et ils
          continuent d’y dormir. » Il regarde ses deux colonnes. « Je les inscris où, moi ? Avec les morts ou avec les vivants ? »
        </p>
        <p>
          Pendant leur absence, Lucan a fendu une des pinces qui tiennent le cœur. Elle a l’air solide. Elle lâchera dans les
          secousses du vol.
        </p>
        <Choix
          titre="Le premier sabotage"
          options={[
            {
              quoi: 'Inspecter le navire',
              test: 'Perception DD 12',
              suite: 'Le personnage voit la fente. Au tableau des outils, la lime a été raccrochée à l’envers, comme par un gaucher. La sacoche de l’agent Vaelor, prise au scénario 10, contenait la même écriture penchée et donne +2. Des ouvriers épuisés par un troisième retard donnent -2.',
              rate: 'une avarie, en secret.'
            }
          ]}
        />
        <p>
          Dans la nuit, du bruit monte de la cale. Helvion démonte tout seul une pièce posée l’après-midi. « Elle était de
          travers. Allez dormir. » Il dit la vérité, et il ne dira rien de plus.
        </p>
      </BookSection>

      <BookSection title="Le fantôme de la bibliothèque">
        <p>
          Une case. Sous la Cité impériale, une porte au fond d’une cave mène à une bibliothèque si grande que les archivistes
          n’y descendent plus. Irius s’est toujours arrêté à l’escalier. En bas, il y a un comptoir, puis des allées de
          rayonnages qui s’enfoncent dans le noir. La carte du ciel est au bout, dans un meuble fermé à clé.
        </p>

        <BookHeading>Trois questions pour les visiteurs</BookHeading>
        <p>
          Le greffier du comptoir est mort depuis des siècles et personne ne l’a prévenu que le service était fini. C’est un
          petit fantôme au col boutonné. En entendant des pas, il attrape sa plume avec un enthousiasme touchant.
        </p>
        <p>
          « Votre nom, je vous prie. Votre métier. » Il écrit, puis il penche la tête. « Et qu’est-ce que vous êtes venu réparer
          dans votre vie ? Une faute, une dispute, un regret. C’est la troisième ligne du formulaire, je ne peux pas la laisser en
          blanc. »
        </p>
        <p>
          Posez la question à chaque joueur, pour de vrai, et notez les réponses pour l’épilogue. Quand tout le monde est
          inscrit, le greffier ouvre le meuble.
        </p>
        <Choix
          options={[
            {
              quoi: 'Dire la vérité',
              suite: 'Le personnage repart plus léger. Sur la lune, il aura +2 à un jet de Sang-froid de son choix.'
            },
            {
              quoi: 'Mentir',
              test: 'Discours DD 14',
              suite: 'Le greffier écrit sans lever les yeux.',
              rate: 'il inscrit quand même le menteur, mais il lui prend sa voix. Le personnage reste muet jusqu’au lendemain.'
            },
            {
              quoi: 'Ne pas répondre',
              suite: 'Le personnage remonte attendre en haut de l’escalier. Le greffier s’occupe des autres.'
            },
            {
              quoi: 'Casser la serrure',
              suite: 'C’est la seule solution si tout le groupe se tait. Des morts gardiens sortent des allées, un par personnage, et la carte se déchire dans la bousculade. Au scénario 12, tenir la route sera plus difficile.'
            }
          ]}
        />
        <Autrement titre="Si les morts gagnent">
          <p>
            Ils défendent les livres et ne dépassent pas le comptoir. Un groupe battu se réveille sur l’escalier, avec la carte
            déchirée. Le greffier l’a inscrit à la page des dégradations.
          </p>
        </Autrement>

        <BookHeading>Le vrai nom de la machine</BookHeading>
        <p>
          Sur la carte, Masser est dessinée avec tous ses cratères. Un trait doré en entoure un, à l’endroit exact où Irius
          plaçait la machine. Lui l’appelle la Clé du Treillis. La carte l’appelle le Pylône d’Aetherius. C’est la même, et tout
          le monde utilisera les deux noms.
        </p>
        <p>
          Cette carte remplace aussi la tablette du scénario 6. Le groupe qui l’avait perdue retrouve sa route.
        </p>
      </BookSection>

      <BookSection title="Une étoile à la mauvaise place">
        <p>
          Deuxième retour. Caeso lit les nouvelles sans lever les yeux. « Le géant a pris Kvatch. Cette fois, tous les témoins
          racontent la même chose. La ville est détruite. » Dans la cale, on parle moins fort et on travaille plus vite.
        </p>
        <p>
          On accroche la carte du ciel près de la barre. Lucan attend que la cale se vide et la décale d’un cheveu, juste assez
          pour que le navire passe à côté de la lune. Puis il réécrit une ligne du registre, où l’on voyait qu’il était parti le
          dernier.
        </p>
        <Choix
          titre="Le deuxième sabotage"
          options={[
            {
              quoi: 'Inspecter le navire',
              test: 'Perception DD 13',
              suite: 'Une étoile n’est plus en face de son repère. Dans le registre, l’encre de la dernière ligne a bavé, comme sous la main d’un gaucher.',
              rate: 'une avarie, en secret.'
            }
          ]}
        />
        <p>
          Le même soir, un personnage qui ne dort pas trouve Silene assise dans le noir, derrière une pile de planches. Elle
          surveille le navire. « Je digère, dit-elle. La cuisinière met trop de chou. » Et elle n’a pas signé le registre.
        </p>
      </BookSection>

      <BookSection title="Les prisonniers du Marais noir">
        <p>
          Trois cases. On descend le fleuve en bateau, puis on continue à pied avec un pêcheur argonien qui rentre chez lui. Les
          Argoniens sont des hommes-lézards et ils respirent sous l’eau. Autrefois, le Synode a caché six plaques de verre dans
          un abri de pierre, tout près de son village. Il n’a pas pensé à prévenir les habitants.
        </p>
        <ALire>
          <p>
            Depuis hier, vous marchez dans l’eau. Il fait lourd, et des insectes gros comme le pouce se posent sur vous dès que
            vous vous arrêtez. Votre guide vous fait signe de vous baisser. Derrière les roseaux, vous voyez son village sur
            pilotis. C’est l’heure du repas et aucun toit ne fume.
          </p>
          <p>
            Les habitants sont plus loin, dans la tourbe jusqu’à la taille. Ils se passent des paniers de boue qui sortent d’une
            porte de pierre. Des soldats en armure dorée les regardent depuis une passerelle. L’un d’eux s’ennuie et jette des
            cailloux dans l’eau.
          </p>
        </ALire>
        <p>
          Ces soldats veulent le même verre. L’archimage Vaelion a son propre navire, l’Oiseau du soleil. Avec ces plaques, il
          pourrait rester longtemps au-dessus de la lune et tirer plus d’une fois. Deux plaques sont déjà sur la passerelle, les
          quatre autres encore dans l’abri.
        </p>

        <BookHeading>Le masque de cuivre</BookHeading>
        <p>
          L’officière porte un masque de cuivre contre les insectes. Elle donne un ordre, et les joueurs reconnaissent peut-être
          cette voix calme. C’est la <Pnj slug="justiciar-larethil">justicière Larethil</Pnj>, celle de Fort Brisegrès. Elle ne
          devait laisser aucun témoin cette nuit-là. Le groupe s’est enfui, et ses chefs l’ont punie en l’envoyant ici.
        </p>
        <p>
          Elle n’a plus très envie de mourir pour eux. Dès qu’elle voit les personnages, elle propose un marché.
        </p>
        <p>
          « Je me demandais si ce serait vous. J’ai lu tellement de rapports à votre sujet. » Elle regarde l’eau noire. « Il y a
          six plaques. Trois pour vous, trois pour moi, et personne ne se bat. J’ai deux sœurs à Alinor qui vivent de ma solde.
          Je ne peux pas rentrer les mains vides. Décidez-vous avant la pluie. »
        </p>
        <Choix
          options={[
            {
              quoi: 'Partager le verre',
              suite: 'Larethil tient parole. Elle libère les pêcheurs et chacun repart avec ses trois plaques, sans jet de transport. Il en manque trois au navire et l’archimage en a trois.'
            },
            {
              quoi: 'Attaquer tout de suite',
              suite: 'Larethil ordonne la retraite dès qu’elle a perdu la moitié de sa Santé. Les soldats encore debout emportent les deux plaques de la passerelle, à moins qu’un personnage leur barre la route.'
            },
            {
              quoi: 'Tendre une embuscade',
              test: 'Furtivité DD 14',
              suite: 'Le groupe attend que les soldats partent les bras chargés et les surprend. Quand un porteur tombe, ses plaques se brisent. Un personnage à côté de lui peut perdre son tour pour les rattraper.',
              rate: 'quelqu’un accroche un fil enchanté dans les roseaux. Les soldats sont prévenus, des nuages d’insectes s’envolent (-2 en Archerie pour tous) et Larethil propose son marché.'
            },
            {
              quoi: 'Libérer d’abord les pêcheurs',
              test: 'Furtivité DD 14',
              suite: 'La doyenne Wuleen comprend tout de suite. Les pêcheurs se passent les plaques sous l’eau, même celles de la passerelle, puis ils plongent tous ensemble. Les six arrivent intactes dans les pirogues. Larethil n’a plus rien à garder et s’en va.',
              rate: 'le même fil, les mêmes insectes et le même marché.'
            }
          ]}
        />

        <BookHeading>Un village en danger</BookHeading>
        <p>
          Si le groupe a pris le verre sans l’accord de Larethil, Wuleen le retient avant son départ. « Et nous ? Les
          soldats vont revenir. Ils ne vous trouveront pas, alors ils brûleront ce qu’ils trouveront. »
        </p>
        <Choix
          options={[
            {
              quoi: 'Déplacer le village',
              prix: '1 case',
              suite: 'On démonte les maisons et on les remonte plus loin dans le marais. Wuleen prête ses pirogues, et le verre voyage sans jet.'
            },
            {
              quoi: 'Repartir tout de suite',
              suite: 'Le Domaine brûlera le village. Le guide viendra l’annoncer au bastion, le dernier soir.'
            }
          ]}
        />

        <BookHeading>Du verre à dos d’homme</BookHeading>
        <p>
          Sans pirogues, il faut porter les plaques dans la vase jusqu’au bateau. Tout le groupe fait un jet de Survie ou
          d’Athlétisme DD 14, avec +2 si Vedran Relas est un allié et prête ses passeurs. Raté, une plaque se fêle.
        </p>
        <RuleBox title="Le compte des plaques" label="Règle">
          <p>
            <strong>Six plaques intactes.</strong> Tout va bien.
          </p>
          <p>
            <strong>Il en manque, ou l’une est fêlée.</strong> Une seule avarie, quel que soit le nombre.
          </p>
          <p>
            <strong>Les soldats en ont emporté au moins une.</strong> L’Oiseau du soleil tirera deux fois au scénario 14, au lieu
            d’une.
          </p>
          <p>
            <strong>Le groupe n’en a aucune.</strong> Calara fait fondre les vitres de sa serre. L’avarie reste la même, mais la
            lanterne qui sert à respirer aura un cran de moins au scénario 13.
          </p>
        </RuleBox>
        <p>
          Libre, Larethil rentre à Alinor, et l’archimage la reprend dans sa garde. Le groupe la reverra sur la lune.
          Prisonnière, elle finit dans une cellule de la légate.
        </p>
        <Autrement titre="Si tout le groupe tombe">
          <p>
            La pluie arrive. Larethil part en hâte avec quatre plaques. Les pêcheurs tirent les blessés de l’eau et plongent
            chercher les deux dernières.
          </p>
        </Autrement>
        <Autrement titre="Si Larethil est morte plus tôt">
          <p>Une autre officière commande ici. Elle a le même profil et fait la même offre.</p>
        </Autrement>
      </BookSection>

      <BookSection title="Un signe tracé à l’envers">
        <p>
          Troisième retour. Le navire a toutes ses pièces et il ne reste que quelques traits de craie au mur. « Le géant s’arrête
          encore quand on voit la grande lune, dit Caeso. Mais elle se montre de moins en moins longtemps. Depuis les collines,
          on aperçoit ses feux. »
        </p>
        <p>
          Lucan a eu le temps de s’appliquer. Des signes magiques protègent la coque du froid et du Vide, l’espace noir qui
          sépare Nirn de la lune. Il en a effacé un et l’a redessiné à l’envers. Il a aussi mis de l’eau dans le tonique des
          mages.
        </p>
        <Choix
          titre="Le troisième sabotage"
          options={[
            {
              quoi: 'Inspecter le navire',
              test: 'Perception DD 14',
              suite: 'On trouve le signe et le tonique trop fade. Le trait de peinture part de la droite, comme chez un gaucher. Si Calara est une alliée, ses élèves relisent les signes et donnent +2.',
              rate: 'une seule avarie pour les deux, en secret.'
            }
          ]}
        />
        <p>
          Donnez ensuite une dernière chance aux joueurs. Lucan vient décharger les caisses, tout sourire. Un ouvrier lui lance
          une corde, et il l’attrape de la main gauche.
        </p>
      </BookSection>

      <BookSection title="Un traître sur le chantier">
        <p>
          Jouez cette scène quand les joueurs accusent quelqu’un, après n’importe quel retour. S’ils n’accusent personne,
          sautez-la. Helvion découvrira le coupable au scénario 12, en plein décollage.
        </p>
        <Choix
          titre="Qui les joueurs accusent"
          options={[
            {
              quoi: 'Accuser Helvion',
              prix: '1 case',
              suite: 'Il rougit et pose ses outils. Il y a douze ans, il a signé une pompe de mine sans la vérifier, et deux hommes sont morts dessous. Depuis, il ne dort pas tant qu’il n’a pas tout contrôlé. Des excuses, et il ajoute que quelqu’un range les outils du mauvais côté depuis dix jours.'
            },
            {
              quoi: 'Accuser Silene',
              prix: '1 case',
              suite: 'Elle éclate de rire, puis elle ferme la porte. Elle cherche le même homme. Avec des excuses, elle donne sa piste : quelqu’un ouvre les lettres de Caeso et les recachette. Or c’est Lucan qui reçoit le courrier.'
            },
            {
              quoi: 'Accuser Lucan',
              suite: 'Prévenu à temps, Caeso fait fermer les portes de la cale. Sinon, Lucan a une chance de s’enfuir.'
            }
          ]}
        />

        <BookHeading>Les aveux de Lucan Meroval</BookHeading>
        <p>
          Caeso est livide. Il a embauché cet homme lui-même, et il avait fait les choses dans les règles.
        </p>
        <p>
          « J’ai écrit à Skingrad pour vérifier vos lettres de recommandation, dit-il. J’ai même écrit deux fois. »
        </p>
        <p>
          « Je sais. Je recevais votre courrier, alors je vous ai répondu. » Lucan a l’air sincèrement gêné. « Je le regrette,
          Caeso. Vous avez toujours été correct avec moi. »
        </p>
        <p>
          Il ne nie rien. Il avait onze ans quand l’armée des Hauts-Elfes a pillé la Cité impériale, et il a vu mourir son
          quartier. Il en a gardé une idée fixe : quand l’Empire résiste, les pauvres paient l’addition.
        </p>
        <p>
          « Le géant ira où vous irez. S’il vous suit, il y aura une dizaine de morts là-haut. S’il reste, ce seront des villes
          entières ici. Dites-moi que vous n’y avez jamais pensé. »
        </p>
        <p>
          Il se trompe. Le géant obéit à l’archimage et ne quittera pas le sol. L’agent Vaelor le savait et l’a laissé y croire. Quand
          Irius le lui explique, Lucan cherche une réponse et n’en trouve pas.
        </p>

        <BookHeading>Fuite dans les échafaudages</BookHeading>
        <p>
          Si les portes sont fermées et qu’on lui parle avant de frapper, Lucan se rend. Sinon, il court. Il lui faut trois tours
          pour atteindre l’escalier à travers les échafaudages. On peut le combattre ou lui barrer la route. 
        </p>
        <p>
          Prévenez les mages. Si près du cœur, un sort qui le manque crève une conduite et inflige 1d6 dégâts à tout le monde
          autour.
        </p>
        <RuleBox title="Ce que devient Lucan" label="Pour le MJ">
          <p>
            <strong>Pris vivant.</strong> Il montre tout ce qu’il a abîmé, et Helvion répare une avarie au choix du groupe. Ses
            papiers parlent de l’Oiseau du soleil. Le groupe sait qu’il ne sera pas seul sur la lune et prépare de quoi barrer la
            route à l’archimage. Il aura un tour d’avance au scénario 14.
          </p>
          <p>
            <strong>Mort.</strong> On trouve ses papiers dans sa chambre. Rien n’est réparé et il n’y a pas de tour d’avance.
          </p>
          <p>
            <strong>En fuite.</strong> Il a brûlé ses papiers. Les joueurs le reverront à l’épilogue, sous un autre nom, devenu un
            fonctionnaire que tout le monde apprécie.
          </p>
        </RuleBox>
        <Choix
          titre="Une fois Lucan arrêté"
          options={[
            {
              quoi: 'Le faire parler',
              test: 'Discours DD 15',
              suite: 'Il décrit le navire de l’archimage et prévient qu’il partira le même soir, quelques heures après l’Espoir.',
              rate: 'il répète une phrase qu’on lui a apprise : « Le ciel n’attend pas les empires. »'
            }
          ]}
        />
        <p>
          Qu’il ait parlé ou non, il lâche une chose étrange au sujet de l’agent Vaelor. « Il tenait beaucoup à ce que vous
          arriviez. Il ne voulait pas que vous puissiez revenir, c’est tout. »
        </p>
        <p>
          Irius n’aime pas ça du tout. « Et si l’archimage voulait se servir de la machine, lui aussi ? » Il a raison. Personne
          ne peut encore le vérifier.
        </p>
      </BookSection>

      <BookSection title="Irius et la lumière brûlante">
        <p>
          Les trois pièces sont montées. Il reste à allumer le cœur à pleine puissance, avec la bride autour, tant qu’on est
          encore au sol et qu’on peut réparer. Tout le chantier vient regarder. Irius attend ce jour depuis vingt ans.
        </p>
        <p>
          Pendant une minute, tout marche si bien que les ouvriers applaudissent. Puis une vieille conduite éclate au-dessus de
          la bride. Une lumière brûlante jaillit du cœur. Irius y plonge les deux mains et tient l’anneau fermé. S’il lâche,
          toute la cale prend feu.
        </p>
        <p>
          « Ne me touchez pas ! Je le tiens, je le tiens. Est-ce que quelqu’un peut… Non. Je ne crois pas que je le tienne. »
        </p>
        <p>
          Donnez les choix et leurs prix, puis comptez jusqu’à dix.
        </p>
        <Choix
          options={[
            {
              quoi: 'Prendre sa place',
              test: 'Athlétisme DD 14',
              suite: 'Le personnage tire Irius en arrière et referme la bride. Irius a les mains brûlées, et elles trembleront chaque fois que le navire vibrera.',
              rate: 'la chaleur repousse le personnage. Irius tient jusqu’au bout et il en meurt.'
            },
            {
              quoi: 'Se mettre entre la lumière et lui',
              prix: '2d6 dégâts',
              suite: 'L’anneau a le temps de se verrouiller. Irius n’a rien.'
            },
            {
              quoi: 'Baisser le levier d’arrêt',
              prix: '1 avarie',
              suite: 'Le cœur s’éteint d’un coup. Irius est sauvé, et le choc a tordu le navire.'
            },
            {
              quoi: 'Ne rien faire',
              suite: 'Irius tient la bride jusqu’à ce qu’elle se verrouille. Il en meurt.'
            }
          ]}
        />
        <Autrement titre="Si le groupe a faussé l’essai de Calara au scénario 8">
          <p>
            Calara s’est fiée à cette mesure et a prévu des protections trop légères. Prendre la place d’Irius passe à DD 16.
            Elle comprend ce soir-là d’où venait l’erreur. Elle regarde les personnages un long moment et ne dit rien. Elle s’en
            souviendra à l’épilogue.
          </p>
        </Autrement>
        <Autrement titre="Si Irius meurt">
          <p>
            Jouez une courte veillée. Les ouvriers qu’il remerciait toujours viennent dire un mot chacun. Calara ramasse ses
            notes, elle les lira pendant la traversée.
          </p>
        </Autrement>
      </BookSection>

      <Adversaires
        liste={[
          { nom: 'Mort gardien', nombre: 'un par personnage', sante: 14, garde: 12, attaque: 14, degats: '1d8', note: 'Un sort de Guérison lui inflige 1d6 dégâts de plus. Ne passe ni l’arche de Vilverin, ni le comptoir de la bibliothèque.' },
          { nom: 'Soldat du Thalmor', nombre: '3 au Marais noir, 5 avec les renforts', sante: 12, garde: 12, attaque: 13, degats: '1d8', note: 'Vise celui qui porte les plaques. Si Tullus ment pour le groupe, certains sont partis au mauvais endroit : 2 au lieu de 3, ou 3 au lieu de 5.' },
          { nom: 'Justicière Larethil', sante: 22, garde: 14, attaque: 14, degats: '1d8', note: 'Deux attaques par tour. Se replie à 11 de Santé.' },
          { nom: 'Lucan Meroval', sante: 10, garde: 12, attaque: 12, degats: '1d6', note: 'Cherche l’escalier plutôt que le combat.' }
        ]}
      />

      <BookSection title="Dernière nuit sur la terre ferme">
        <p>
          Le navire est prêt et les lunes s’aligneront demain soir. Gardez une demi-heure pour cette veillée.
        </p>
        <ALire>
          <p>
            Pour la première fois depuis des semaines, personne ne tape sur rien. Les ouvriers se sont assis sur les
            échafaudages, les jambes dans le vide. L’Espoir flotte à un pied du sol. On a détaché ses chaînes ce matin et il est
            resté là, tout seul, avec sa lumière bleue qui bouge sur les murs.
          </p>
          <p>
            Il n’y a plus qu’un trait de craie sous les deux lunes. Une femme en manteau de voyage descend l’escalier, et les
            soldats de garde se redressent.
          </p>
        </ALire>
        <p>
          La <Pnj slug="legate-serena-aquilios">légate Serena Aquilios</Pnj> commande les troupes impériales de la région. Elle
          vient donner l’ordre de départ elle-même, y compris à un groupe qui l’a envoyée promener au scénario 8. L’Empire n’a
          rien d’autre contre le Numidium.
        </p>
        <p>
          « Le géant a pris Kvatch et il marche sur la Cité impériale. Mes soldats ne peuvent pas le blesser. Il s’arrête quand la
          grande lune se montre, et dans trois jours elle ne se montrera plus. »
        </p>
        <p>
          « Sur Masser, il y a une machine qui peut le tenir.
          Vous avez la petite pierre qui la met en marche. Vous partez demain soir, vous la réveillez et vous revenez. »
        </p>
        <p>
          « Et si le Thalmor y va aussi ? » demande Calara, la main sur son coffret.
        </p>
        <p>
          « Alors arrivez avant lui. » Serena regarde le navire. Elle voudrait ajouter quelque chose et ne trouve pas quoi. « Vous
          avez assez de couvertures ? »
        </p>

        <BookHeading>L’appel des voyageurs</BookHeading>
        <p>
          Caeso lit la liste des partants et chacun répond à son nom. D’abord les personnages, puis Helvion. Il lit « la dame »
          pour Silene, qui n’a jamais voulu signer un registre. Calara répond avec ses trois élèves, Aude, Corvus et Tibère. Il
          faut leur magie pour porter le navire. L’envoyé <Pnj slug="redoran-envoy-vedran-relas">Vedran Relas</Pnj> embarque
          aussi s’il est encore un allié.
        </p>
        <p>
          Puis vient Irius. S’il est mort, Caeso lit son nom quand même. Il y a un silence, et Helvion répond « présent ».
        </p>

        <BookHeading>Une lettre à garder</BookHeading>
        <p>
          Demandez à chaque joueur à qui son personnage dit au revoir. Un ouvrier, la cuisinière, quelqu’un de très loin à qui il
          écrit. Quelques phrases suffisent. Si le groupe a abrité Tomas et Linneve, les compagnons du mercenaire Cassian, ils
          descendent de l’écurie avec un sac de pommes pour le voyage.
        </p>
        <p>
          La <Pnj slug="sergeant-dalia-cassia">sergente Dalia Cassia</Pnj> vient en dernier. Elle était à Fort Brisegrès la nuit
          où tout a commencé, et Caeso l’a fait venir pour garder la porte du bastion. Elle va voir le personnage qu’elle connaît
          le mieux. Elle a du papier, une plume, et elle regarde surtout la plume.
        </p>
        <p>
          « Je garde la porte jusqu’à ce que vous rentriez. J’ai des vivres pour l’hiver. » Elle tend la feuille. « Il me faudrait
          un nom. Quelqu’un à qui écrire, si jamais. Je n’enverrai rien avant d’être sûre. »
        </p>
        <p>
          Arrêtez la séance sur la réponse du personnage. Le scénario 12 reprend le lendemain, au coucher du soleil, quand on ouvre
          les panneaux de la cour sur la tempête.
        </p>
        <Autrement titre="Si l’horloge est pleine">
          <p>
            Montrez ce soir les feux de camp de l’armée ennemie tout autour du bastion. Serena est entrée par le passage de
            Silene.
          </p>
        </Autrement>
        <Autrement titre="Si le village du marais a été abandonné">
          <p>
            Le guide arrive au milieu des adieux. Les soldats ont brûlé les maisons. Il le dit simplement, puis il demande si le
            verre a servi à quelque chose.
          </p>
        </Autrement>
        <Autrement titre="Si Dalia est morte">
          <p>Le caporal Tarn, qui l’a remplacée à la bataille d’Anvil, apporte le papier et la plume.</p>
        </Autrement>
      </BookSection>

      <BookSection title="Ce que le navire emporte avec lui">
        <p>
          Notez la Coque et les avaries secrètes, puis cochez ce qui s’est passé à votre table. Chaque personnage gagne aussi +1
          dans une compétence qu’il a utilisée.
        </p>
        <Bilan
          lignes={[
            { fait: 'L’horloge est pleine et Alinor n’a pas été attaquée.', change: 'L’armée entoure le bastion. Ses archers tireront au décollage, et le jet du pont passe à DD 15.', quand: 'Scénario 12' },
            { fait: 'Des sabotages sont passés inaperçus.', change: 'Chacun a coûté 1 point de Coque. Révélez-les quand les machines s’allument.', quand: 'Scénario 12' },
            { fait: 'Lucan a été pris vivant.', change: 'Une avarie est réparée. Le groupe sait que l’archimage Vaelion viendra et pourra lui barrer la route. Un tour d’avance.', quand: 'Scénarios 13 et 14' },
            { fait: 'Lucan est mort.', change: 'Ses papiers ont révélé le navire de l’archimage. Pas de tour d’avance.', quand: 'Scénario 14' },
            { fait: 'Lucan s’est enfui.', change: 'Le groupe ne sait pas que l’archimage a un navire. Lucan refait sa vie sous un autre nom.', quand: 'Scénarios 14 et 15' },
            { fait: 'Lucan n’a jamais été démasqué.', change: 'Helvion trouve sa signature sur le bon d’une pièce abîmée, en plein décollage. Trop tard pour réparer.', quand: 'Scénario 12' },
            { fait: 'Un personnage a dit la vérité au greffier fantôme.', change: '+2 à un jet de Sang-froid de son choix, une fois. Gardez son aveu pour l’épilogue.', quand: 'Scénarios 13 à 15' },
            { fait: 'La carte du ciel est déchirée.', change: 'En pleine traversée, le jet de barre passe de DD 14 à DD 16.', quand: 'Scénario 12' },
            { fait: 'Les soldats ont emporté du verre de garde.', change: 'Le navire de l’archimage tirera deux fois au lieu d’une.', quand: 'Scénario 14' },
            { fait: 'Le groupe n’a rapporté aucune plaque.', change: 'La lanterne qui sert à respirer sur la lune commence avec un cran de moins.', quand: 'Scénario 13' },
            { fait: 'Les pêcheurs ont été laissés sans protection.', change: 'Le Domaine a brûlé leur village. Leur guide l’annonce au bastion.', quand: 'Dernier soir' },
            { fait: 'Larethil est vivante et libre.', change: 'Elle sera sur Masser, parmi les gardes de l’archimage. On pourra essayer de la faire changer de camp.', quand: 'Scénario 14' },
            { fait: 'Irius est vivant.', change: 'Il guide le navire et aidera à comprendre ce que coûte la machine. Notez s’il a les mains brûlées.', quand: 'Scénarios 12 à 15' },
            { fait: 'Irius est mort.', change: 'Calara lit ses notes à voix haute et le remplace chaque fois qu’il faut un savant.', quand: 'Scénarios 12 à 15' }
          ]}
        />
      </BookSection>
    </ScenarioPage>
  )
}
