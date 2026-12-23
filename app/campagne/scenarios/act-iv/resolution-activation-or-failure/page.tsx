import type { Metadata } from 'next'
import { ALire } from '@/components/ALire'
import { Autrement } from '@/components/Autrement'
import { Bilan } from '@/components/Bilan'
import { BookHeading } from '@/components/BookHeading'
import { BookSection } from '@/components/BookSection'
import { Choix } from '@/components/Choix'
import { Plan } from '@/components/Plan'
import { Pnj } from '@/components/Pnj'
import { RuleBox } from '@/components/RuleBox'
import { ScenarioPage } from '@/components/ScenarioPage'

export const metadata: Metadata = { title: 'Le Prix de l’aube' }

export default function Page() {
  return (
    <ScenarioPage id="act-iv/resolution-activation-or-failure">
      <BookSection title="L’essentiel">
        <p>
          Au milieu des plaines de Cyrodiil, le cœur de l’Empire, un géant de métal se tient immobile, un pied levé au-dessus d’un village. C’est le Numidium, l’arme de l’archimage Vaelion Sul. Vos joueurs viennent de l’arrêter depuis Masser, la grande lune rouge, grâce au Pylône, une très vieille machine enfouie sous la cendre.
        </p>
        <p>
          Vaelion est battu, mais le Pylône ne tiendra le géant que jusqu’au lever du jour. Le groupe a donc une nuit pour s’en débarrasser à jamais, et il a deux solutions. S’il détruit le Pylône, le géant se brise avec lui, et le monde entier en souffre pendant des années. S’il le règle pour démonter le géant, Nirn, leur monde, ne sent presque rien, mais un volontaire doit rester assis au pied de la machine, sur la lune, jusqu’à sa mort.
        </p>
        <p>
          Cette dernière séance se joue presque sans combat. Les personnages soignent leurs blessures, parlent avec leurs alliés et leurs ennemis, puis choisissent et rentrent chez eux. Vous sautez ensuite une année, et chaque joueur raconte la nouvelle vie de son personnage.
        </p>
      </BookSection>

      <BookSection title="Avant de commencer">
        <p>
          Le Pylône tire sa force du fragment, un petit cristal bleu trouvé au scénario 6 dans une ruine. Il se vide d’heure en heure, et à l’aube, il sera éteint. D’habitude, le géant s’arrête aussi quand Masser brille dans le ciel. Or la prochaine nuit est celle de la nouvelle lune : Masser disparaît pour trois jours, et rien ne retiendra plus le Numidium.
        </p>
        <p>Relisez vos notes et gardez trois choses sous la main.</p>
        <ul className="mb-4 list-disc space-y-2 pl-6">
          <li><strong>La Coque,</strong> la solidité du navire volant du groupe, l’Espoir de Cyrodiil. Il lui en faut au moins 2 pour rentrer.</li>
          <li><strong>L’ancre de chaque personnage,</strong> le lieu ou l’être cher qu’il a cherché des yeux au décollage, au scénario 12. La machine pourrait la lui faire oublier.</li>
          <li><strong>Les promesses du groupe</strong> aux puissants de la capitale, au scénario 8, et ses réponses sur l’avenir de la machine, au scénario 10. Vous en aurez besoin après la pause.</li>
        </ul>
        <Autrement titre="Si le Pylône n’a jamais arrêté le géant">
          <p>
            Le fragment a été détruit ou perdu au scénario 14, ou bien le groupe a refusé deux fois le voyage au scénario 10. Il ne reste aucun choix à faire. Passez directement à « L’aube sans réponse », plus bas sur cette page.
          </p>
        </Autrement>
      </BookSection>

      <BookSection title="Une nuit de repos après la bataille">
        <p>
          Vous reprenez dans la salle du Pylône, quelques minutes après la victoire. Lisez ce texte.
        </p>
        <ALire>
          <p>
            Vos oreilles sifflent encore. À côté de vous, quelqu’un s’est laissé glisser contre le mur. Il tire sur une boucle de son armure, et ses doigts tremblent trop pour l’ouvrir. Sous l’arche, le puits est vide et silencieux.
          </p>
          <p>
            Au-dessus de la colonne, Nirn tourne lentement. Au milieu d’une plaine brille un point de laiton : le géant, avec son pied en l’air. Juste en dessous, il y a des toits, et de minuscules lanternes s’éloignent sur la route, l’une derrière l’autre. Loin à l’est, sur la mer, une ligne claire avance vers elles.
          </p>
        </ALire>
        <Plan id="act-iv/resolution-activation-or-failure" cle="colonne" />
        <p>
          Les lanternes sont celles des villageois en fuite. Rassurez les joueurs inquiets : ils ont toute la nuit, et au matin, ils seront loin. La ligne claire est celle du jour.
        </p>
        <p>
          Montrez ensuite les deux objets de la soirée, côte à côte au pied de la colonne. À gauche, un siège de pierre aux accoudoirs usés, où repose toujours le squelette de Jazhira, la Khajiite, ou femme-chat, qui a gardé la machine jusqu’à sa mort. À droite, un étau, deux grosses mâchoires de métal sorties du sol au réveil du Pylône. Ses constructeurs craignaient qu’on s’en serve mal un jour. Il suffit d’y écraser le fragment pour détruire la machine.
        </p>
        <p>
          Rappelez aussi le pouvoir de cette salle : ses rayons dorés pâlissent à chaque mensonge. Cette nuit, ils jugeront Vaelion, les alliés et le futur gardien.
        </p>
        <RuleBox title="Les crans de la nuit" label="Règle">
          <p>
            Dessinez un cercle divisé en 6 crans. S’il a fallu relever tout le groupe après la bataille, il n’en a que 4.
          </p>
          <p>
            Coloriez un cran chaque fois que les personnages réparent le navire, se soignent, enterrent un mort ou ont une longue conversation. S’ils se séparent, toutes ces scènes simultanées ne prennent qu’un cran. À chaque cran, la ligne claire se rapproche de la plaine.
          </p>
          <p>
            Le débat sur la machine est gratuit. Au dernier cran, l’aube est là : laissez les joueurs terminer leur discussion, puis ils doivent agir.
          </p>
        </RuleBox>
        <p>
          Laissez-les maintenant se promener. Le Pylône réveillé remplit d’air le puits et l’observatoire, une grande salle ronde bâtie juste au-dessus, et les personnages peuvent ranger leur lanterne magique. L’observatoire donne sur un dortoir, sur une serre et sur le couloir du navire.
        </p>
        <Plan id="act-iv/resolution-activation-or-failure" cle="chemin" />
        <p>
          <Pnj slug="mananaut-savant-irius-quill">Irius Quill</Pnj>, le vieux savant à l’origine du voyage, les rejoint s’il est en vie. Il a la cheville foulée, mais sur la lune, on ne pèse presque rien, et il a descendu le puits à cloche-pied. Il vide ses poches, pleines de cailloux. « Gardez-m’en un de chaque couleur. Si je ne rentre pas, ils sont pour ma sœur. Si je rentre, vous me les rendez. »
        </p>
        <p>
          Vaelion, Larethil et Jazhira attendent peut-être eux aussi, chacun à l’endroit marqué sur le plan. Jouez leurs scènes dans l’ordre des visites. Pour lancer la soirée, choisissez deux personnages proches et demandez à leurs joueurs ce qu’ils ne se sont jamais dit.
        </p>
        <Choix
          options={[
            {
              quoi: 'Réparer l’Espoir de Cyrodiil',
              test: 'Savoir (Dwemers) DD 14',
              prix: '1 cran',
              suite: 'Le navire regagne 1 point de Coque. Helvion, son constructeur, y arrive sans jet s’il est en vie.',
              rate: 'le point est regagné quand même, mais la réparation prend 1 cran de plus.'
            },
            {
              quoi: 'Étudier la machine',
              test: 'Savoir (ciel et étoiles) ou Altération DD 15',
              prix: '1 cran',
              suite: 'Le joueur vous pose une question sur l’une des deux solutions, et vous répondez franchement. Tout le groupe gagne +2 aux jets de la fin de la nuit.',
              rate: 'vous répondez à la question, sans donner de bonus. Le personnage voit aussi une image de son ancre dans un an, après le choix qui lui fait le plus peur. Décrivez-la.'
            }
          ]}
        />
        <Autrement titre="Si les lames tournent encore dans le puits">
          <p>
            Ces grandes lames de pierre, un vieux piège contre les voleurs, tournent peut-être depuis le scénario 14. Irius les arrête au passage, avec le volant du premier palier. S’il est mort, la première personne à remonter doit atteindre ce volant : Athlétisme DD 14. En cas d’échec, elle y arrive aussi, mais une lame lui inflige 1d10 dégâts.
          </p>
        </Autrement>

        <BookHeading>Vaelion a perdu et il le sait</BookHeading>
        <p>
          <Pnj slug="archmage-vaelion-sul">Vaelion</Pnj>, s’il est vivant, est assis contre le mur de la salle. Ce très vieux Haut-Elfe enseignait la magie. Pendant la guerre contre l’Empire, il a envoyé soixante élèves au combat, et quatre sont revenus. Grâce au Pylône, il voulait donner au monde une autre histoire, sans Empire et sans guerre, pour les retrouver vivants.
        </p>
        <p>
          Ces quatre-là sont devenus ses gardes. Les survivants ont posé leurs armes et veulent rentrer avec le groupe. À l’arrivée des personnages, l’un d’eux lui parle.
        </p>
        <p>« Vous faisiez encore l’appel, professeur. Tous les matins, les soixante noms. »</p>
        <p>« Je ne voulais oublier personne. »</p>
        <p>« On était dans la pièce. Vous ne nous avez jamais demandé si on dormait. »</p>
        <p>
          Vaelion ne trouve rien à répondre, et le garde se tourne vers les personnages. « Il faut l’emmener. Seul ici, il va continuer l’appel. » Laissez les joueurs lui répondre. Vaelion, lui, parle à voix basse et ne ment pas. Il attend la fin de leurs discussions pour leur faire une proposition.
        </p>
        <Autrement titre="Si Vaelion est mort">
          <p>
            Il cachait dans sa manche un carnet, avec une page arrachée à un livre d’Irius : le prix de la machine. Il l’avait recopié de sa main, donc il connaissait tout ce que vous allez apprendre aux joueurs.
          </p>
        </Autrement>

        <BookHeading>Larethil demande une place à bord</BookHeading>
        <p>
          <Pnj slug="justiciar-larethil">Larethil</Pnj>, une officière des Hauts-Elfes, commandait le massacre de Fort Brisegrès, la prison des personnages. Si elle n’est jamais venue sur la lune, ou si elle est morte, passez cette scène.
        </p>
        <p>
          Si le groupe l’a retournée contre Vaelion, elle l’attend debout au milieu de l’observatoire, son épée à ses pieds. Le navire de Vaelion est cassé, et elle doit demander de l’aide à ses anciennes victimes.
        </p>
        <p>
          « Il me faut une place dans votre navire. Je ne vous demande pas d’oublier le fort. J’ai deux sœurs à Alinor, et je suis leur seule famille. »
        </p>
        <p>
          Les joueurs voudront savoir ce qu’elle offre en échange. Elle promet de raconter cette nuit-là devant un tribunal, et si on lui fait répéter sa promesse dans la salle du Pylône, les rayons restent clairs. À ceux qui préfèrent la ramener prisonnière, elle tend les poignets.
        </p>
        <p>
          Quelques mages survivants de Vaelion se rendent aussi. L’Espoir peut embarquer tout le monde, à condition de se serrer.
        </p>
        <Autrement titre="Si Larethil s’est battue jusqu’au bout">
          <p>
            Vivante, elle se cache dans l’épave du navire de Vaelion, à une heure de marche. Aller la chercher prend 1 cran. Elle n’a plus la force de lever son arme, et sa première question est pour son maître : « Il est vivant ? »
          </p>
        </Autrement>

        <BookHeading>Jazhira raconte sa vie dans le siège</BookHeading>
        <p>
          Il y a des siècles, des explorateurs de l’Empire et des Khajiits habitaient cet observatoire avec leurs enfants. Le Pylône leur donnait de l’air, à condition que le siège soit toujours occupé. Jazhira, la pilote de leur navire, s’y est assise pour deux mois et n’a jamais pu se relever. Son fantôme recoud encore des hamacs d’enfants dans le dortoir.
        </p>
        <p>
          Elle seule connaît la vie de gardien, et un joueur lui demandera sûrement si elle a regretté. Comme beaucoup de Khajiits, elle dit son nom au lieu de « je ».
        </p>
        <p>
          « Certains jours, Jazhira regrettait beaucoup. Elle entendait les petits courir là-haut, et ils ne descendaient pas. Et puis quelqu’un venait lui raconter sa journée. Qui s’était disputé, ce qu’on avait mangé. » Elle tire sur son fil et regarde les personnages l’un après l’autre. « Vous en laissez un en bas ? Lequel ? »
        </p>

        <BookHeading>Enterrer Jazhira</BookHeading>
        <p>
          Son squelette porte encore un châle bleu. Il faut le déplacer pour libérer le siège, et il reste une place au fond de la serre, parmi les tombes de ses voisins. L’enterrement prend 1 cran.
        </p>
        <p>
          Le fantôme suit la scène depuis l’arche. Si Jazhira se sait morte, elle donne ses consignes. « À côté de son fils, s’il vous plaît. Poussez-le un peu, il a toujours pris toute la place. »
        </p>
        <p>
          Sinon, elle s’étonne. « C’est à Jazhira, ce châle. » Elle touche celui de ses épaules, puis elle lit un par un les prénoms gravés sur les pierres. « Alors, ça fait plus de deux mois. » Notez qu’elle connaît désormais la vérité, car elle pourra tenir compagnie au gardien.
        </p>
      </BookSection>

      <BookSection title="Le prix des deux solutions">
        <p>
          Jouez cette scène à la première question sur la machine, ou dès qu’un personnage s’approche du siège ou de l’étau, et au plus tard à deux crans de l’aube. Elle ne prend aucun cran.
        </p>
        <p>
          De nouvelles lettres viennent de s’allumer sur la colonne. Irius appelle tout le monde, avec <Pnj slug="magister-calara-vorian">Calara Vorian</Pnj>, une magistère, c’est-à-dire une grande savante de la magie, spécialiste des cristaux bleus. Donnez une ligne à lire à trois joueurs différents, dans cet ordre.
        </p>
        <ul className="mb-4 list-disc space-y-2 pl-6">
          <li>« Je tiens le géant. Je tiens les lunes. »</li>
          <li>« Brisez-moi, et tout ce que je tiens reçoit le coup. »</li>
          <li>« Gardez-moi, et quelqu’un me garde. »</li>
        </ul>
        <p>
          Demandez aux joueurs ce qu’ils comprennent, et laissez-les chercher. Irius confirme ou corrige. À la deuxième ligne, Calara l’arrête d’un geste.
        </p>
        <p>
          « Si les lunes sont touchées, nos sorts le seront aussi. J’ai six cents malades à l’hospice de la Cité impériale. La magie les maintient en vie. »
        </p>
        <p>
          « Ma sœur travaille dans votre hospice, magistère. » Irius enlève ses lunettes. « J’ai fait le calcul trois fois. Vérifiez-le, s’il vous plaît. J’aimerais m’être trompé. »
        </p>
        <p>
          Annoncez ensuite tous les prix, même sans question des joueurs. S’ils en découvraient un après leur choix, ils se sentiraient piégés.
        </p>
        <RuleBox title="S’ils détruisent le Pylône" label="À dire aux joueurs">
          <ul className="mb-4 list-disc space-y-2 pl-6">
            <li>Le Numidium est brisé à jamais. Tout le groupe peut rentrer.</li>
            <li>Il s’écroule sur le village, déjà évacué. Les habitants perdent leurs maisons.</li>
            <li>Les lunes se dérèglent, et la mer avec elles. Elle noie des ports entiers, sans prévenir.</li>
            <li>Chez les Khajiits, la forme des lunes à la naissance décide du corps de l’enfant. Il deviendra plus grand qu’un cheval ou restera petit comme un chat. Les parents ne pourront plus le prévoir.</li>
            <li>La magie faiblit pendant des années. Des malades maintenus en vie par des sorts vont mourir.</li>
          </ul>
        </RuleBox>
        <RuleBox title="S’ils laissent un gardien dans le siège" label="À dire aux joueurs">
          <ul className="mb-4 list-disc space-y-2 pl-6">
            <li>Le Numidium se démonte pièce par pièce, sans dégâts sur Nirn.</li>
            <li>Un personnage ou un allié passe sa vie dans le siège. La machine le nourrit, mais il vieillit. Il voit Nirn de là-haut, et il peut recevoir des visiteurs.</li>
            <li>S’il se lève ou s’il meurt sans remplaçant, le géant se reconstruit.</li>
            <li>Pour le remplacer, il faut un cristal plein, qui garde la machine éveillée pendant l’échange. Le fragment sera vide à l’aube, et il mettra un an à se remplir.</li>
            <li>Le géant obéit au gardien, qui peut aussi le remonter et le faire marcher. Il faut donc une personne de confiance.</li>
          </ul>
        </RuleBox>
        <Autrement titre="Si Irius ou Calara n’est plus là">
          <p>
            Le survivant garde les deux rôles. Sans eux, Vaelion tend son carnet aux personnages, ou bien ils le trouvent sur son corps. Le prix y est écrit en entier.
          </p>
        </Autrement>
        <Autrement titre="Si le groupe n’a jamais rencontré Jazhira">
          <p>
            Le fantôme d’une vieille Khajiite apparaît près du siège, avec le même châle bleu que le squelette. Elle se présente et raconte ses années de garde. « Un soir, Jazhira s’est endormie et le pilier s’est arrêté. Depuis, ses mains passent à travers la pierre. Vous savez pourquoi, vous ? » Aux joueurs de décider s’ils lui disent la vérité.
          </p>
        </Autrement>

        <BookHeading>Les questions des joueurs</BookHeading>
        <p>
          <strong>La grosse pierre du navire peut-elle remplacer le fragment ?</strong> Non. Elle a la taille d’une tête, et l’encoche celle d’un pouce. Taillée, elle exploserait.
        </p>
        <p>
          <strong>Jazhira peut-elle se rasseoir ?</strong> Non, la machine a besoin d’un vivant.
        </p>
        <p>
          <strong>Peut-on y forcer un prisonnier ?</strong> Non, le siège n’accepte qu’un vrai volontaire. Larethil et les gardes de Vaelion refusent : en bas, on les attend.
        </p>
        <p>
          <strong>Peut-on casser la machine plus tard ?</strong> Oui, tant que quelqu’un occupe le siège, et le fragment vide suffit pour l’étau. Sans gardien, la machine lâche le géant à l’aube, et la casser ensuite n’abîmerait que les lunes.
        </p>
        <p>
          <strong>Combien de temps peut-on attendre ?</strong> Trois jours. Ensuite, la machine et son gardien sont liés pour toujours, et détruire l’une tue l’autre, même s’il a laissé sa place entre-temps.
        </p>
        <p>
          <strong>Peut-on fondre les morceaux du géant ?</strong> Ils reviendraient. Le Numidium est fait de pièces venues de plusieurs histoires du monde. Fondue ici, chacune existe encore ailleurs, et elle réapparaît dès que le siège est vide.
        </p>
        <p>
          <strong>Peut-on choisir une histoire sans Numidium ?</strong> Irius y a pensé toute la nuit. « On peut. C’était le plan de Vaelion. Seulement, il faut prendre l’histoire entière, avec d’autres gens dedans. Ma sœur n’y est peut-être pas. Vous non plus. » Si les joueurs insistent, prévenez-les que la campagne se terminera là, puis lisez « Un rocher sous la pluie », en bas de cette page.
        </p>
      </BookSection>

      <BookSection title="Le groupe doit choisir">
        <p>
          Toute la campagne mène à cette discussion, et elle se joue sans dés. Chaque allié donne son avis une fois, puis laisse parler les joueurs. Même en pleine dispute, n’intervenez que pour rappeler un fait oublié.
        </p>

        <BookHeading>Les alliés prêts à rester</BookHeading>
        <p>
          Irius, Calara, Vedran et Helvion peuvent prendre le siège, mais aucun ne se propose. Un joueur doit le leur demander en face. Annoncez-lui alors ce que le groupe perdrait.
        </p>
        <p>
          <strong>Irius</strong> dit oui avant la fin de la question. « Vingt ans que je rêve de vivre ici ! Personne ne me manquera. » Les rayons pâlissent, et il les regarde, vexé. « Ma sœur, un peu. » Il est aussi le seul à savoir calculer une traversée. Sans lui, il faudra former un autre savant avant de venir le relever.
        </p>
        <p>
          <strong>Calara</strong> accepte contre une promesse : veiller sur ses trois élèves, restés à bord. « Aude, Corvus et Tibère. Répétez, je vous prie. » Elle corrige la moindre erreur. Sans elle, les malades de l’hospice perdent leur meilleure mage.
        </p>
        <p>
          <strong>
            <Pnj slug="redoran-envoy-vedran-relas">Vedran Relas</Pnj>
          </strong>
          , l’envoyé d’une grande Maison des Elfes noirs, doit la vie au groupe, qui l’a rattrapé au-dessus d’un cratère au scénario 13. Chez lui, une dette pareille se paie. « Vous direz mon nom aux anciens de ma Maison. Ensuite, vous irez expliquer à ma fille pourquoi je ne suis pas rentré. Dans cet ordre. Après elle, vous n’aurez plus envie de voir personne. »
        </p>
        <p>
          <strong>
            <Pnj slug="master-artificer-helvion-sarn">Helvion Sarn</Pnj>
          </strong>
          , l’artificier du navire, a peur et l’avoue. « On peut bricoler, assis là-dedans ? On a les mains libres ? » Il accepte si on lui jure de venir le remplacer, et il surveille les rayons pendant la réponse. S’ils pâlissent, il refuse. S’il reste, il faudra trouver un autre constructeur pour venir le chercher.
        </p>

        <BookHeading>Silene veut détruire la machine</BookHeading>
        <p>
          <Pnj slug="whisper-agent-silene-noct">Silene Noct</Pnj>, l’espionne du voyage, a passé sa vie à cambrioler des lieux imprenables. À ses yeux, celui-ci le sera aussi un jour.
        </p>
        <p>
          « Vous mettrez des soldats devant la porte, et vous dormirez tranquilles. Moi, il me faudrait trois semaines pour connaître leurs prénoms, et une nuit pour entrer. »
        </p>
        <p>
          Si un joueur lui offre le siège, elle éclate de rire. « Six mois. Après, j’ouvre au premier venu pour avoir quelqu’un à qui parler. » Si elle est morte au scénario 14, rappelez vous-même son avis. Cette solution a besoin d’un défenseur.
        </p>

        <BookHeading>Vaelion propose de s’asseoir</BookHeading>
        <p>
          Vaelion parle le dernier. « Laissez-moi ce siège, et aucun de vous n’aura à vieillir ici. Je connais cette machine mieux que vous, et je n’ai plus personne à retrouver en bas. »
        </p>
        <p>
          Les rayons restent clairs, car chaque mot est vrai. Il cache pourtant l’essentiel, et vous devez le savoir : une fois assis, il commanderait le géant. Si un joueur lui demande ce qu’il en ferait, il ne se dérobe pas. « Je finirais. Il n’y aurait plus d’Empire, et mes élèves seraient en vie. »
        </p>
        <p>
          Si personne ne le lui demande, un allié s’étonne à voix haute de son silence. Les joueurs peuvent accepter son offre, mais ils doivent en connaître la conséquence.
        </p>

        <BookHeading>Deux autres plans possibles</BookHeading>
        <p>
          Vos joueurs auront leurs propres idées. Acceptez-les tant qu’il reste un prix à payer. Voici les deux plus probables.
        </p>
        <p>
          <strong>Se relayer.</strong> Le groupe jure au gardien de revenir dans un an, avec le cristal enfin plein. Il lui faudra un navire, un constructeur et un savant, alors que l’Empire rêve de confisquer les trois. Jazhira, si elle se sait morte, tiendra compagnie au gardien. Sinon, elle attend encore les siens dans le dortoir et ne pense pas à descendre.
        </p>
        <p>
          <strong>Prévenir les ports, puis détruire.</strong> Un gardien s’installe pour trois jours, avec un compagnon. Pendant ce temps, les autres rentrent sur Nirn, si l’Espoir vole encore. Chacun de ces joueurs choisit un port et a le temps de le faire évacuer. Au troisième jour, le gardien ouvre un portail vers Nirn, son compagnon serre l’étau, et ils sautent.
        </p>
        <p>
          Les autres ports sont noyés, et les lunes et la magie souffrent comme prévu. Le gardien, lui, tenait encore la machine au moment du choc. Un personnage y perd son ancre, un allié toute sa mémoire. Annoncez ces pertes avant le départ du navire.
        </p>

        <BookHeading>Si la discussion tourne en rond</BookHeading>
        <p>
          Demandez à chaque joueur de poser un jeton, côté siège ou côté étau. Ce vote n’engage à rien. Faites ensuite parler deux joueurs du même côté : ils ont rarement les mêmes raisons.
        </p>
        <Choix
          titre="Si quelqu’un décide pour les autres"
          options={[
            {
              quoi: 'Agir seul',
              test: 'Discours ou Athlétisme, contre le joueur qui veut le retenir',
              suite: 'Arrêtez l’image quand la main du personnage touche l’étau ou le siège, et rouvrez la discussion. Ne lancez les dés que si toute la table accepte de trancher ainsi. Un seul jet chacun : le plus haut l’emporte, et l’égalité profite à celui qui retient.',
              rate: 'l’autre lui attrape le bras à temps, et le débat reprend.'
            },
            {
              quoi: 'Donner le siège à Vaelion',
              suite: 'Il tient parole et laisse partir le groupe, au besoin par un portail. Puis il relève le géant, et un monde sans Empire remplace le leur. Lisez « Un rocher sous la pluie », en bas de cette page.'
            }
          ]}
        />

        <BookHeading>Que faire de Vaelion</BookHeading>
        <p>
          S’il est vivant, toute la table décide aussi de son sort. Ramené sur Nirn, il se laisse juger. Abandonné dans la salle pendant la destruction, il ne bouge pas et meurt sous les pierres.
        </p>
        <p>
          On peut aussi le laisser à l’observatoire avec le gardien, mais avertissez les joueurs du danger. Personne ne peut arracher un gardien à son siège. On peut par contre le tuer, et prendre sa place. S’ils courent ce risque, Vaelion descend chaque jour s’asseoir en face du gardien, et vous demanderez à son joueur, un an plus tard, comment ils passent leurs soirées.
        </p>
      </BookSection>

      <BookSection title="Le groupe passe à l’action">
        <p>
          Rassurez d’abord les joueurs : leur plan va réussir. Les dés ne décident que de son prix.
        </p>
        <p>
          Chaque joueur, sauf celui du futur gardien, décrit son aide et fait un seul jet. Il choisit la compétence la plus fidèle à son personnage d’aujourd’hui, et il dit pourquoi celle-là.
        </p>
        <Choix
          titre="Ce que chacun fait pour aider"
          options={[
            {
              quoi: 'S’ils détruisent le Pylône, protéger un endroit',
              test: 'Au choix du joueur, DD 15',
              suite: 'En se brisant, la machine lance des éclairs vers Nirn, et le personnage en détourne un. Son joueur nomme un port, un peuple ou un hospice, et le choc les épargne.',
              rate: 's’il manquait 1 à 4 points, l’endroit est sauvé, mais la machine prend quelque chose au personnage. S’il en manquait 5 ou plus, l’endroit est perdu, et la machine se sert quand même.'
            },
            {
              quoi: 'S’il y a un gardien, régler la machine',
              test: 'Au choix du joueur, DD 15',
              suite: 'Le personnage pousse un des anneaux de pierre de la colonne jusqu’à sa place, autour du siège. Il a aussi le temps d’offrir un cadeau au gardien : un livre, une plante, une chanson.',
              rate: 'l’anneau se met en place, mais la machine prend quelque chose au personnage.'
            }
          ]}
        />
        <RuleBox title="Ce que la machine prend" label="Règle">
          <p>
            Pour chaque jet raté, même d’un point, le joueur choisit une perte. Le groupe peut subir chacune deux fois au maximum.
          </p>
          <ul className="mb-4 list-disc space-y-2 pl-6">
            <li><strong>Le navire est abîmé.</strong> Il perd 1 point de Coque. Impossible s’il est déjà à 0.</li>
            <li><strong>Un allié est blessé.</strong> Il s’interpose devant un éclair. Il survit, avec une infirmité décrite par le joueur.</li>
            <li><strong>Le personnage oublie son ancre.</strong> Rayez-la de sa feuille. Ses compagnons s’en souviennent encore.</li>
          </ul>
        </RuleBox>

        <BookHeading>Si le groupe détruit le Pylône</BookHeading>
        <p>Demandez aux joueurs lequel ferme l’étau, puis lisez ce texte.</p>
        <ALire>
          <p>
            Les mâchoires se referment. Le cristal grince, puis il cède d’un coup et tombe en poussière bleue. La note de la colonne monte jusqu’à vous faire mal aux dents. Sur l’image de Nirn, le géant penche, se casse à la taille et s’abat sur le village dans un nuage de terre.
          </p>
          <p>
            L’image s’éteint, et la note aussi. Dans le noir, vous entendez la pierre craquer sous vos pieds. Une lumière bleue jaillit de la fissure, court sur le mur et gagne la voûte. Un premier bloc s’écrase à côté du siège.
          </p>
        </ALire>
        <p>
          La salle s’effondre. Demandez à chaque joueur qui ou quoi il emporte, Vaelion compris, puis racontez la fuite sans jet, car ils ont déjà payé. Prévenez celui qui voudrait rester en bas : il y mourrait.
        </p>
        <p>
          En haut du puits, la lourde porte ronde se referme. Jazhira la retient à bout de bras. Le réveil du Pylône lui a rendu un peu de force, et elle la met tout entière dans cette porte. « Passez, passez, c’est lourd ! »
        </p>
        <p>
          Si un joueur l’appelle à le suivre, elle secoue la tête. « Jazhira est chez elle, ici. » Attendez la réponse du groupe. Quand le dernier personnage est sorti, la pierre roule derrière lui et on n’entend plus la berceuse.
        </p>

        <BookHeading>Si quelqu’un devient gardien</BookHeading>
        <p>
          Les personnages libèrent le siège, si les os de Jazhira y sont encore, et les enveloppent dans son châle. Le gardien accepte ensuite à voix haute, sous les rayons, qui pâlissent s’il n’est pas sûr de lui. Laissez-lui tout son temps. Demandez-lui comment il s’assoit, puis lisez ce texte.
        </p>
        <ALire>
          <p>
            Un par un, les rayons quittent les murs et se posent sur la personne assise. Ses yeux se ferment. La colonne descend d’un ton, puis d’un autre, et trouve une note grave, qui dure.
          </p>
          <p>
            Sur l’image de Nirn, une plaque de laiton se détache du pied du géant, puis cent, puis tout le reste, et elles descendent vers les champs aussi lentement que des plumes. Les toits du village sont intacts. Sur la route, les petites lanternes se sont arrêtées. L’une d’elles fait demi-tour.
          </p>
        </ALire>
        <p>
          Le gardien rouvre les yeux. Il lui suffit maintenant de penser à un endroit de Nirn pour le voir d’en haut, comme un oiseau. Demandez à son joueur où il va en premier. Irius, lui, cherche la fenêtre de sa sœur à l’hospice, et Vedran la maison de sa fille.
        </p>
        <p>
          Vient l’heure des adieux. Si les joueurs hésitent, posez-leur deux questions. Quel objet le gardien veut-il garder ? Et qui, en bas, faut-il prévenir ?
        </p>

        <BookHeading>L’aube sans réponse</BookHeading>
        <p>
          Sans destruction ni volontaire, annoncez clairement aux joueurs que l’aube arrive et que cette fin est la pire de toutes. S’ils maintiennent leur choix, racontez-la. Les personnages y assistent sur l’image de Nirn, du pont de leur navire, ou de leurs propres yeux s’ils n’ont jamais quitté Nirn.
        </p>
        <p>
          La lumière touche la plaine, le géant finit son pas, et le village disparaît. Si rien ne l’avait arrêté, il a simplement continué sa route. La nuit suivante, il marche encore, sous un ciel sans lune. Derrière lui, les villes changent de nom, puis de rues, et des gens rentrent chez eux pour trouver une autre famille à table. Le troisième jour, le monde des personnages a disparu.
        </p>
        <p>
          Terminez par « Un rocher sous la pluie », en bas de cette page. Un groupe resté sur la lune peut aussi continuer à jouer : quelques survivants, une serre pleine d’air et un navire à réparer. Des textes écrits en marge des jeux Elder Scrolls racontent une catastrophe semblable, sous le nom de <em>Landfall</em>.
        </p>
      </BookSection>

      <BookSection title="Le voyage de retour">
        <p>
          La Coque du navire décide de la scène à jouer. Choisissez-en une seule parmi ces trois.
        </p>

        <BookHeading>Si le navire peut voler</BookHeading>
        <p>
          L’Espoir décolle avec 2 points de Coque ou plus. Pour monter, il avait fallu attendre l’alignement des deux lunes. Au retour, Nirn attire le navire, et il suffit de se laisser descendre.
        </p>
        <p>
          Avec un gardien sur Masser, la nuit de voyage est tranquille, et l’Espoir se pose dans un pré. Montrez aux joueurs un petit point bleu au pied du cratère, la lumière du Pylône, de plus en plus petit derrière eux.
        </p>
        <p>
          Après la destruction, la pierre du navire faiblit. Elle le portait encore sur la lune, où tout est léger, mais elle lâche près du sol, et il faut planer. Tout le groupe fait un jet d’Athlétisme ou de Survie DD 14. En cas de réussite, l’Espoir glisse sur un lac jusqu’aux roseaux. En cas d’échec, il laboure un champ et ne volera plus jamais. Chaque personnage reçoit alors 2d6 dégâts, jamais mortels.
        </p>

        <BookHeading>Si le navire est cassé et qu’il y a un gardien</BookHeading>
        <p>
          Avec 0 ou 1 point de Coque, l’Espoir reste au sol. Le gardien peut par contre ouvrir un portail vers Nirn, une seule fois. L’air se fend au milieu de la salle, et de l’autre côté apparaissent un pré mouillé et une vache étonnée.
        </p>
        <p>
          Les personnages passent un par un pendant que le gardien maintient l’ouverture. Il pourrait encore se lever et les suivre, et toute la table le sait. Après le dernier départ, taisez-vous jusqu’à la réponse de son joueur.
        </p>
        <p>
          L’Espoir est perdu. Pour revenir un jour, il faudra construire un autre navire.
        </p>

        <BookHeading>Si le navire est cassé et le Pylône détruit</BookHeading>
        <p>
          Avec 0 ou 1 point de Coque et sans gardien, le groupe est coincé sur la lune. À une heure de marche, à l’ouest, l’épave du navire de Vaelion offre du bois, du métal et des voiles. La reconstruction dure plusieurs mois. La pierre affaiblie suffit pour décoller, et l’on rentre en planant.
        </p>
        <p>
          Tout le monde dort dans la serre, la dernière pièce avec de l’air. Pour sortir, il faut une lanterne magique, et on se dispute son tour. Demandez à chaque joueur ce qui a aidé son personnage à tenir, et avec qui il s’est fâché.
        </p>
      </BookSection>

      <BookSection title="Dalia les attend devant le bastion">
        <p>
          Les personnages finissent leur route à pied. Un matin, ils arrivent au bastion, la forteresse où l’Espoir a été construit. Lisez ce texte.
        </p>
        <ALire>
          <p>
            Ça sent l’herbe mouillée. Là-haut, un saut vous portait par-dessus un mur. Ici, vos bottes pèsent, et vous vous arrêtez tous les cent pas pour souffler. Le ciel pâlit. Un coq chante quelque part, et un chien lui répond.
          </p>
          <p>
            Au bout du chemin, le bastion est toujours debout. Une lanterne brûle au-dessus de la porte, et une silhouette dort contre le battant, enroulée dans une couverture. Une pierre roule sous votre botte. La silhouette se lève d’un bond, cherche son épée, puis s’arrête. Ses lèvres bougent. Elle vous compte.
          </p>
        </ALire>
        <p>
          C’est la <Pnj slug="sergeant-dalia-cassia">sergente Dalia Cassia</Pnj>, l’ancienne responsable du registre des prisonniers à Fort Brisegrès. Elle connaît les personnages depuis leur première nuit, et elle avait promis de garder cette porte jusqu’à leur retour. Si elle est morte, le caporal Tarn, un pêcheur d’Anvil et un vieux camarade de bataille, a pris sa place.
        </p>
        <p>
          « Qui manque ? » Laissez les joueurs dire les noms. Dalia sort ensuite sa plume. Elle doit un rapport à la légate Serena, la générale responsable de toute l’affaire, et elle demande au groupe de le lui dicter.
        </p>
        <p>
          <strong>Si le Pylône est détruit,</strong> elle s’arrête au milieu d’une ligne. « Depuis hier, nos guérisseurs ratent un sort sur deux, et un cavalier dit que la mer est dans les rues d’un port. Vous le saviez, avant de le faire ? » Elle note leur réponse mot pour mot.
        </p>
        <p>
          <strong>S’il y a un gardien,</strong> elle écrit son nom et cherche Masser. C’est la nouvelle lune, et le ciel est vide. « Dans trois nuits, alors, on verra sa lumière. » Elle reprend sa plume. « Et j’ajoute qu’il faudra le relever. Sinon, ils diront qu’ils ne savaient pas. Qui signe avec moi ? »
        </p>
        <Autrement titre="Si l’armée ennemie entourait le bastion au départ">
          <p>
            Les champs sont couverts de tentes vides. À la nouvelle de la perte du géant, les Hauts-Elfes ont fui en pleine nuit, et le cuisinier du bastion a déjà récupéré leurs marmites.
          </p>
        </Autrement>
        <Autrement titre="Si le groupe est resté des mois sur la lune">
          <p>
            Tout le monde les croyait morts, sauf Dalia, fidèle à sa porte chaque nuit. Dans sa réplique, remplacez « depuis hier » par « depuis des mois ».
          </p>
        </Autrement>
        <p>
          Faites maintenant une vraie pause. Servez à boire, et choisissez les visiteurs de la dernière partie avec la liste de « Qui frappe à la porte ».
        </p>
      </BookSection>

      <BookSection title="Un an plus tard">
        <p>
          Il vous faut environ une heure. Décrivez le nouveau monde en deux minutes, puis jouez une petite scène avec chaque personnage.
        </p>

        <BookHeading>Le monde si le Pylône est détruit</BookHeading>
        <p>
          Une longue cicatrice bleue traverse Masser. Les Hauts-Elfes, privés de leur géant et de presque toute leur magie, ne peuvent plus faire la guerre. Les marées sont devenues folles, et les pêcheurs dorment dans leurs barques pour ne pas les perdre. Dans les temples, les guérisseurs rouvrent les vieux livres de plantes. Si vous rejouez dans ce monde, tous les sorts y coûtent le double pendant des années.
        </p>
        <p>
          On offre à boire aux personnages dans presque toutes les auberges. Dans un port noyé, dont vous donnez le nom, un aubergiste leur demande d’abord s’ils savaient. Montrez aussi les endroits protégés pendant la dernière nuit, avec leurs rues sèches et leur linge aux fenêtres.
        </p>

        <BookHeading>Le monde s’il y a un gardien</BookHeading>
        <p>
          Un point bleu brille sur Masser par nuit claire, et les enfants lui ont donné le nom du gardien. Les paysans de Cyrodiil déterrent des engrenages en labourant et s’en servent pour caler leurs portes. Les Hauts-Elfes ont signé une trêve, avec une armée intacte.
        </p>
        <p>
          La légate <Pnj slug="legate-serena-aquilios">Serena</Pnj> veut envoyer des soldats sur la lune, pour rester seule maîtresse du géant. Son secrétaire <Pnj slug="aide-caeso-vibius">Caeso</Pnj> aimerait enterrer l’affaire. Tous les deux ont écrit au groupe pour obtenir son soutien. Demandez aux joueurs qui a pensé à consulter le gardien.
        </p>

        <BookHeading>Une scène pour chaque personnage</BookHeading>
        <p>
          Prenez un joueur. C’est le soir, et son personnage lève les yeux vers Masser. Où est-il ? À quoi ressemblent ses journées ?
        </p>
        <p>
          Pour l’aider, relisez-lui ses propres mots. Au scénario 11, le fantôme d’un greffier lui a demandé la chose à réparer dans sa vie. L’a-t-il réparée ? Au scénario 14, Vaelion lui a peut-être offert une autre vie. Y pense-t-il encore ?
        </p>
        <p>
          Puis on frappe à la porte. C’est une vieille connaissance. Jouez sa visite pendant cinq ou dix minutes, et passez au joueur suivant.
        </p>
      </BookSection>

      <BookSection title="Qui frappe à la porte">
        <p>
          Prévoyez un visiteur par joueur, deux au maximum, et ne lisez que les fiches utiles. Vérifiez dans vos notes que chacun a rencontré le groupe, qu’il est vivant, libre et revenu de la lune.
        </p>
        <RuleBox title="Choisir en deux minutes" label="Conseil">
          <p>
            Pour chaque personnage, prenez la première ligne vraie.
          </p>
          <ul className="mb-4 list-disc space-y-2 pl-6">
            <li>Il a donné son nom au capitaine des démons : le démon.</li>
            <li>Il a promis à Jazhira de chercher les siens : la chanson de Jazhira.</li>
            <li>Il a promis à Vedran le récit du voyage : la fille de Vedran.</li>
            <li>Joss lui réclamait une histoire au scénario 3 : Joss.</li>
            <li>S’rifa l’a volé au scénario 3 : S’rifa.</li>
            <li>Il a négocié avec un puissant de la capitale : ce puissant.</li>
            <li>Il a épargné un ennemi, ou il lui en veut encore : cet ennemi.</li>
            <li>Rien de tout cela : Dalia, Livia ou Ammar.</li>
          </ul>
          <p>
            Gardez le petit Nilo pour la fin, avec toute la table.
          </p>
        </RuleBox>

        <BookHeading>Les visites les plus faciles à jouer</BookHeading>
        <p>
          <strong>Dalia, la sergente de Brisegrès,</strong> rend au personnage la feuille gardée dans son gant depuis le départ. Il y avait écrit le nom de la personne à prévenir s’il ne rentrait pas. « Je l’ai encore par cœur. Vous êtes allé la voir, au moins ? » Elle ouvre aussi le vieux registre de la prison à la page de son crime, et lui tend sa plume. « Corrigez. » Si elle est morte, Tarn apporte la feuille et le registre.
        </p>
        <p>
          <strong>
            <Pnj slug="srifa">S’rifa</Pnj>, la contrebandière khajiite,
          </strong>{' '}
          pose sur la table l’objet volé au scénario 3 et regarde ailleurs. « S’rifa allait le rendre. Et puis vous êtes partis sauver le monde, alors S’rifa l’a gardé au chaud. » Elle voudrait être pardonnée et invitée à dîner. Elle ne demande que le dîner.
        </p>
        <p>
          <strong>
            <Pnj slug="ammar-al-rihad">Ammar</Pnj>, le comptable à l’origine de toute l’affaire,
          </strong>{' '}
          vient réunir les deux moitiés de son petit bâton en os sur la nappe. Il veut savoir si ses trois feuilles volées ont servi à quelque chose. S’il était prisonnier des Hauts-Elfes, il sort de leurs cachots, et il n’a jamais livré le nom de son contact. S’il est mort, ce contact, Celinne ou Salim, apporte l’autre moitié et pose la question pour lui.
        </p>
        <p>
          <strong>Livia, la messagère du scénario 10,</strong> arrive avec Junia, cinq ans, qui la reconnaît maintenant de loin. Elle sort ses cartes, et la petite annonce à voix haute le jeu de sa mère. Livia cherche un compagnon de route pour son prochain courrier. Si elle est morte au fleuve, la grand-mère amène Junia, qui voudrait apprendre à jouer aux cartes comme sa maman.
        </p>
        <p>
          <strong>Joss, le fils de l’aubergiste de Puits-Maigre,</strong> a grandi d’une tête et apporte une miche écrasée par le voyage. Au scénario 3, il réclamait à un personnage une histoire promise la veille, alors que ce personnage était en prison. Cette promesse venait d’une autre histoire du monde, et Joss s’en souvient toujours. Il s’assoit et croise les bras. « Tu m’avais promis. J’ai le temps. » Laissez le joueur choisir sa première phrase.
        </p>
        <p>
          Si le village avait sonné la cloche ou si l’on s’était battu sur la place, les Hauts-Elfes sont revenus se venger cet hiver. Avec les lances du forgeron Hadring, les habitants les ont repoussés. Joss le raconte la bouche pleine.
        </p>
        <p>
          <strong>Nilo, le petit garçon d’Anvil,</strong> comptait les voiles ennemies à sept ans, au scénario 9. Il compte désormais jusqu’à mille et tient à le prouver. Sa grand-mère Odalie l’arrête vers soixante. Si elle est morte dans l’attaque, une voisine l’accompagne. Si la mer a noyé Anvil, ils habitent sur la colline.
        </p>
        <p>
          La veille de la bataille, il s’était endormi pendant le récit de l’évasion de Brisegrès, et il veut la fin. Les joueurs la racontent ensemble. Interrompez-les avec les questions de Nilo dès qu’ils oublient quelqu’un.
        </p>

        <BookHeading>Les autres visiteurs</BookHeading>
        <Autrement titre="Les compagnons de voyage (Irius, Helvion, la fille de Vedran)">
          <p>
            <strong>Irius</strong> porte les plateaux à l’hospice de sa sœur, et il sent la tisane. S’il y a un gardien, il déplie la date de la prochaine traversée. Il cherche une personne prudente pour vérifier ses calculs, et surtout pour convaincre sa sœur de le laisser partir.
          </p>
          <p>
            <strong>Helvion</strong> pousse les assiettes et déroule le plan d’un nouveau navire. « Dites-moi ce qui ne va pas. Les autres trouvent ça très bien. Ils n’ont jamais volé dedans. » Il lui faut un vrai défaut, et un volontaire pour l’essai.
          </p>
          <p>
            <strong>La fille de Vedran</strong> vient chercher le récit promis à son père, avec les erreurs et les morts. Elle le compare, debout, à la version des anciens de sa Maison. Puis elle demande au personnage un passage que les anciens ont coupé, et s’il viendra le lire devant eux.
          </p>
        </Autrement>
        <Autrement titre="Les puissants de la capitale (Serena, Daro, Calara, Silene, Vedran, Tullus)">
          <p>
            Ne prenez que les alliés du scénario 8. Serena et Silene voulaient la destruction du Pylône, Calara sa survie, et Vedran les restes du géant. Votre visiteur est donc sûrement déçu, et il le dit. Si le groupe avait été franc, on se fâche un peu et on finit la bouteille. S’il avait menti, le visiteur reste debout et veut savoir pourquoi.
          </p>
          <p>
            <strong>Serena, la légate,</strong> avait exigé un rapport par semaine. Son secrétaire Caeso arrive avec la liste des absents, celle des mensonges et une pile de papier blanc. Si le groupe a caché une jeune déserteuse au scénario 10, Serena vient en personne. Elle connaît toute l’histoire et parle du temps, en attendant un aveu.
          </p>
          <p>
            <strong>
              <Pnj slug="councilor-vicentius-daro">Daro</Pnj>, le vieux conseiller,
            </strong>{' '}
            rend dans un joli coffret l’objet gardé pour prix de son aide, la tablette de métal ou le journal des Dwemers. En échange, il demande qu’on taise son nom. Rappelez aux joueurs qu’il avait envoyé Ammar en prison.
          </p>
          <p>
            <strong>Calara, la magistère,</strong> envoie Aude, Corvus et Tibère, ou les survivants. Ils apportent son règlement, avec un signet pour chaque infraction du groupe, et ils espèrent une place sur le prochain navire. Si le groupe avait truqué l’essai du fragment, elle n’envoie personne.
          </p>
          <p>
            <strong>Silene, l’espionne,</strong> attend dans la cuisine, derrière une porte fermée à clé. Elle avait interdit d’écrire son nom. S’il figure quelque part, elle pose le papier sur la table et demande une explication avant de le brûler. Sinon, elle demande à dîner. Si elle est morte, un inconnu voudrait voir sa tombe.
          </p>
          <p>
            <strong>Vedran, l’envoyé des Elfes noirs,</strong> invite le personnage à l’essai d’une machine, construite d’après sa copie du journal des Dwemers. Si le groupe avait enlevé des pages, elle marche à reculons, et un ancien très digne court derrière en réclamant les pages.
          </p>
          <p>
            <strong>Tullus, le greffier,</strong> vendait des noms aux Hauts-Elfes pour soigner son petit garçon. Cette fois, le personnage frappe chez lui. Si le groupe a protégé l’enfant, il dévale l’escalier pour ouvrir, sans même être essoufflé. Sinon, Tullus ouvre seul, dans un appartement silencieux, et attend que le personnage parle.
          </p>
        </Autrement>
        <Autrement titre="Les anciens ennemis (Cassian, Larethil, Vaelor, Lucan, Syllandil, Elyndor)">
          <p>
            <strong>
              <Pnj slug="mercenary-captain-cassian-vel">Cassian</Pnj>, le mercenaire du scénario 7,
            </strong>{' '}
            tient une auberge avec Tomas et Linneve, ou avec le survivant des deux. Des torchons sèchent sur son épée. Il refuse l’argent du personnage, attend le départ des derniers clients et demande si on lui en veut encore.
          </p>
          <p>
            <strong>Larethil, l’officière du massacre de Brisegrès,</strong> arrive à pied avec ses deux sœurs. Elle va témoigner devant un tribunal, au procès de Vaelion s’il est vivant, et elle risque d’y être condamnée. Elle demande au personnage de venir raconter ce qu’il a vu.
          </p>
          <p>
            <strong>
              <Pnj slug="agent-vaelor">Vaelor</Pnj>, l’espion lancé à leurs trousses,
            </strong>{' '}
            envoie une adresse sans signature. Il n’a plus de maître et cherche du travail. Comme recommandation, il offre son carnet de filature. Le personnage se reconnaît dans plusieurs dessins des marges.
          </p>
          <p>
            <strong>
              <Pnj slug="saboteur-lucan-meroval">Lucan</Pnj>, le saboteur du navire,
            </strong>{' '}
            travaille dans un bureau de la ville, sous un faux nom. Le personnage reconnaît sa voix derrière une cloison : il aide patiemment une vieille dame à corriger sa lettre. Quand leurs regards se croisent, il demande une seule chose, qu’on le laisse finir la lettre.
          </p>
          <p>
            <strong>
              <Pnj slug="inquisitor-syllandil">Syllandil</Pnj>, l’inquisiteur,
            </strong>{' '}
            écrit une histoire de la guerre. Il soumet au personnage le chapitre sur le groupe, avec une erreur par page, toutes à son avantage. Il veut une signature au bas du texte, et il paierait cher pour l’avoir.
          </p>
          <p>
            <strong>
              <Pnj slug="operative-elyndor">Elyndor</Pnj>, l’espion des casiers de Brisegrès,
            </strong>{' '}
            est devenu acteur. Ce soir, il joue un prince en collants. Il aperçoit le personnage au troisième rang et oublie son texte. Toute la salle attend, et il supplie son ancien ennemi du regard de lui souffler la suite.
          </p>
        </Autrement>
        <Autrement titre="Le démon vient réclamer son dû">
          <p>
            C’est le kynreeve, le capitaine des Daedra monté à bord pendant la traversée. Un personnage lui a donné son nom, et chez les démons, un nom donné vaut un service. Il frappe trois coups, se baisse pour passer la porte et réclame son dû. Le joueur invente ce service, et décide s’il paie.
          </p>
          <p>
            S’il a plutôt gravé sa marque sur le navire et qu’elle y est encore, elle se rallume une nuit dans le hangar vide.
          </p>
        </Autrement>

        <BookHeading>La chanson de Jazhira</BookHeading>
        <p>
          Un personnage a promis à Jazhira de retrouver la trace des siens, partis chercher du grain sur Nirn il y a des siècles. Deux petites filles, Nisha et Zaïra, étaient à bord, et le navire n’est jamais revenu sur la lune.
        </p>
        <p>
          Le personnage voyage donc en Elsweyr, le pays des Khajiits, où l’on prie les deux lunes et où l’on sucre tous les plats. Il a pour seule piste la berceuse de Jazhira, et il la chante de village en village. On lui donne parfois une pièce pour qu’il arrête. Un jour, une très vieille femme, occupée à éplucher des fèves devant sa maison, lui coupe la parole.
        </p>
        <p>
          « Vous oubliez la fin. Il y a une tante restée dans la lune, et deux petites filles descendent du ciel avec du grain plein les poches. Ma grand-mère la tenait de sa grand-mère, et ça remonte à une Nisha. Vous la connaissez d’où, vous ? »
        </p>
        <p>
          Les deux petites sont donc arrivées vivantes. Laissez le joueur répondre à la vieille femme. Avec un gardien sur Masser, Jazhira apprendra la fin de sa chanson, car il l’entend et la lui répète. Après la destruction, le personnage peut toujours la chanter à la lune.
        </p>
      </BookSection>

      <BookSection title="Les personnages morts ou restés sur la lune">
        <p>Leurs joueurs méritent une scène, eux aussi.</p>
        <p>
          <strong>Un personnage est mort.</strong> Son joueur choisit un de ses proches et le joue. Un compagnon vient lui apprendre la nouvelle. Commencez devant la porte, avant qu’il frappe.
        </p>
        <p>
          <strong>Un personnage a oublié son ancre.</strong> Confiez à un autre joueur le rôle de la personne oubliée, ou d’un voisin si l’ancre était un lieu. Dans la rue, elle lui prend les mains et lui demande où il était passé. Laissez durer la gêne, puis demandez si un compagnon vient lui dire son nom.
        </p>
        <p>
          <strong>Vedran s’est perdu au-dessus du cratère.</strong> Il avait eu le temps, au scénario 13, de lancer sa bague au groupe. Un personnage la rapporte à sa fille, en Morrowind, le pays des Elfes noirs. Elle voit la bague avant de voir le visiteur. « Est-ce qu’il a eu peur ? » Le joueur choisit sa réponse.
        </p>

        <BookHeading>La visite au gardien</BookHeading>
        <p>
          Gardez-la pour la fin des visites. Depuis un an, le gardien grave un trait par jour à la suite de ceux de Jazhira. Il sait quel boulanger d’Anvil se lève en retard, et il a vu ses compagnons rentrer chez eux. Demandez à son joueur ce qu’il a envie de leur dire, et ce que sont devenus leurs cadeaux. S’il s’agit d’un allié, jouez-le vous-même.
        </p>
        <p>
          Des pas résonnent alors dans le puits. L’Espoir, ou un navire plus petit, a refait la traversée, et le cristal est de nouveau plein. Demandez à la table qui descend, puis s’il vient en visite ou pour prendre le relais. Laissez-les jouer la scène entre eux.
        </p>
        <RuleBox title="Une suite après cette campagne" label="Pour une autre campagne">
          <p>
            Tout Tamriel sait maintenant qu’on peut quitter Nirn. L’Empire et les Hauts-Elfes ressortent les plans de leurs vieux navires, et des Khajiits rêvent d’aller prier sur leurs lunes. Au Marais noir, les Argoniens, le peuple des hommes-lézards, cultivent un arbre en forme de coque.
          </p>
          <p>
            Une nouvelle campagne peut s’ouvrir sur cette époque, l’Âge du Vide, le jour où il faut remplacer le gardien ou réparer la lune.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="La dernière scène de la campagne">
        <p>
          Pour finir, revenez au point de départ. Bien des années ont passé, et Fort Brisegrès est de nouveau une prison. Une jeune détenue y passe sa première nuit, et un vieux gardien lui parle des personnages.
        </p>
        <p>
          Préparez leurs noms pour remplir les crochets. Si le groupe avait sauvé Quintus, le jeune soldat coincé sous une poutre au premier scénario, il est ce vieux gardien, et il boite depuis cette nuit-là. Donnez alors son nom dans le texte. Lisez lentement le début, la réponse correspondant au choix du groupe, puis la fin.
        </p>
        <ALire>
          <p>
            Il fait nuit, et il pleut sur Fort Brisegrès. Les murs sont neufs, mais en bas, dans les cachots, les vieilles pierres sont restées noires. Une jeune femme est assise sur sa paillasse, les genoux sous le menton. Dans l’escalier, elle entend un pas lourd, puis un pas qui traîne.
          </p>
          <p>
            Un vieux gardien descend avec une torche et du pain. Il s’arrête devant sa grille. « Ici, c’était la cellule de [nom]. Et en face, il y avait [nom]. Ils sont partis une nuit, et ils sont allés jusqu’à la lune. Mangez. »
          </p>
        </ALire>

        <BookHeading>La réponse si le Pylône est détruit</BookHeading>
        <ALire>
          <p>« C’est eux qui l’ont fendue ? »</p>
          <p>
            « C’est eux. Un colosse écrasait tout, et ils l’ont arrêté comme ils ont pu. Mon frère habitait un port. Il ne leur a jamais pardonné. » Le vieux passe le pain entre les barreaux. « Moi, j’habitais sur la route du colosse. »
          </p>
        </ALire>

        <BookHeading>La réponse s’il y a un gardien sur la lune</BookHeading>
        <ALire>
          <p>« C’est vrai, alors, le point bleu ? Il y a quelqu’un ? »</p>
          <p>
            « Il y a toujours quelqu’un. Le premier, c’était [nom du gardien de la lune]. De là-haut, il paraît qu’on nous voit. »
          </p>
          <p>
            Le cachot n’a pas de fenêtre. La jeune femme lève quand même la tête vers le plafond, et elle fait un petit signe de la main.
          </p>
        </ALire>

        <BookHeading>La fin</BookHeading>
        <p>Enchaînez avec ce dernier texte, quel que soit le choix du groupe.</p>
        <ALire>
          <p>
            Le vieux remonte. D’habitude, il emporte la torche. Cette nuit, il l’accroche au bout du couloir et la laisse brûler. Son pas lourd et son pas traînant s’éloignent dans l’escalier, et on n’entend plus que la pluie.
          </p>
          <p>
            La jeune femme rompt son pain. En face, dans la cellule qu’elle croyait vide, quelque chose bouge. Deux mains se posent sur la grille.
          </p>
          <p>Elle s’approche de la sienne et tend la moitié du pain. « Vous vous appelez comment ? »</p>
        </ALire>
        <p>Laissez un silence. Votre campagne est terminée.</p>

        <BookHeading>Un rocher sous la pluie</BookHeading>
        <p>
          Lisez cette fin à la place de toutes les scènes d’après le retour, si le monde des personnages a disparu : l’aube est venue sans décision, Vaelion a pris le siège, ou le groupe a choisi une autre histoire.
        </p>
        <p>
          Dans ce nouveau monde, Fort Brisegrès n’a jamais été construit, et les personnages sont des inconnus les uns pour les autres. Un seul garde un vague souvenir de l’ancien monde. Choisissez-le en secret.
        </p>
        <ALire>
          <p>
            Il pleut sur un col de montagne désert. Quelqu’un s’est abrité sous un rocher et ne dort pas. Il se rappelle un couloir, une torche, deux mains posées sur une grille en face de la sienne. Au village, en bas, il en a parlé une fois, et on lui a demandé s’il avait de la fièvre.
          </p>
          <p>
            Des pas montent sur le sentier. Quelqu’un glisse dans la boue et jure tout haut. Sous le rocher, l’autre connaît cette voix. Il se lève.
          </p>
        </ALire>
        <p>
          Si les joueurs demandent qui était sous le rocher, dites-le-leur. Et si l’un d’eux affirme que son personnage montait le sentier, il a raison. Arrêtez-vous là.
        </p>
      </BookSection>

      <BookSection title="Toutes les fins en résumé">
        <p>
          Ce tableau résume les conséquences du choix et vous renvoie à la bonne partie de cette page. Relisez-le pendant la pause.
        </p>
        <p>
          Pour rejouer un jour avec ces personnages, donnez à chacun +1 dans une compétence utilisée ce soir, et encore +1 pour la fin de l’acte.
        </p>
        <Bilan
          titre="Ce que les joueurs ont choisi et ce que ça change"
          lignes={[
            { fait: 'Le Pylône est détruit.', change: 'Le géant ne reviendra jamais. Les lunes sont déréglées, des ports sont noyés, et la magie coûte le double pendant des années.', quand: 'Un an plus tard' },
            { fait: 'Un gardien occupe le siège.', change: 'Le géant reste en morceaux. Il faudra remplacer le gardien avant sa mort, et le protéger de ses rivaux.', quand: 'Un an plus tard' },
            { fait: 'Le groupe a promis de relever le gardien.', change: 'Il lui faut un navire en état de voler. Le gardien l’attend, et de là-haut, il surveille le chantier.', quand: 'La visite au gardien' },
            { fait: 'Le groupe a prévenu des ports avant de détruire le Pylône.', change: 'Ces ports étaient vides à l’arrivée de la mer, et les autres sont noyés. Le gardien des trois jours a perdu son ancre, ou toute sa mémoire si c’est un allié.', quand: 'Un an plus tard' },
            { fait: 'Vaelion a pris le siège, le groupe a choisi une autre histoire, ou l’aube est venue sans décision.', change: 'Le monde des personnages a disparu, et l’année suivante ne se joue pas.', quand: 'Un rocher sous la pluie' }
          ]}
        />
      </BookSection>
    </ScenarioPage>
  )
}
