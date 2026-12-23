import type { Metadata } from 'next'
import { Adversaires } from '@/components/Adversaires'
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

export const metadata: Metadata = { title: 'Les Ombres de la Lanterne sourde' }

export default function Page() {
  return (
    <ScenarioPage id="act-ii/quiet-work-and-sharp-teeth">
      <BookSection title="L’essentiel">
        <p>
          Dans la montagne, sous des pâturages où l’on mène encore les chèvres, il y a une ruine qu’on appelle l’Airain creux. Elle a été bâtie par les Dwemers, un peuple d’ingénieurs qui a disparu il y a des milliers d’années. Le Thalmor, le parti qui gouverne les Hauts-Elfes, prépare une expédition pour la vider, et vos joueurs veulent y descendre avant lui.
        </p>
        <p>
          Ils ont une carte. Seulement, le chemin y commence à une vieille borne de pierre qui porte le numéro sept, et plus personne en ville ne sait où elle se trouve. Ceux qui pourraient les renseigner ont d’autres soucis. Un hameau se fait piller toutes les nuits, un aubergiste ne comprend pas comment on vole ses clients derrière des portes fermées, et des bergers barrent une route de montagne parce que trois des leurs ont disparu.
        </p>
        <p>
          Le Thalmor est mêlé aux trois affaires, et chacune permet de trouver la borne. Il suffit donc d’en régler une pour partir. Si les joueurs veulent aussi aider les autres, ils y gagneront de l’argent, un objet utile ou des amis, mais ils perdront des jours pendant que l’ennemi se prépare. Donnez envie de secourir ces gens, rappelez combien de jours il reste, et laissez les joueurs se disputer.
        </p>
      </BookSection>

      <BookSection title="Ce que les joueurs ne savent pas">
        <p>
          La borne sept n’a jamais bougé. Elle se dresse au bord d’un ancien chemin de mines, un peu au-dessus du hameau et de la route bloquée, et les gens du coin passent devant tous les jours. La mousse a recouvert le numéro, ils y attachent leurs bêtes, et ils l’appellent « la pierre aux chèvres ».
        </p>
        <p>
          Le Thalmor, lui, l’a retrouvée. Depuis des mois, il achète en secret des morceaux de machines dwemers dans toute la région, et on commençait à parler de ses caisses en ville. Il les fait maintenant déposer près de la borne, à l’abri des regards. Quand l’expédition aura fini de fouiller l’Airain creux, un seul convoi emportera le tout chez les Hauts-Elfes.
        </p>
        <p>
          Ce trafic est à l’origine des trois lettres que les personnages vont recevoir. Les pillards du hameau cherchent un coffret de pièces dwemers, et le Thalmor les paie pour ça. La voleuse de l’auberge fouille les voyageurs pour lui, parce qu’il a racheté les dettes de son père. Et les trois bergers disparus sont descendus dans la ruine à sa demande, il y a une dizaine de jours. Il voulait savoir si l’endroit était dangereux avant d’y envoyer ses propres hommes.
        </p>
        <p>
          Au fond de cette ruine, il cherche surtout une tablette de métal. Elle parle d’un « vaisseau éthernautique », un navire que les Dwemers construisaient pour voyager entre les étoiles. Les joueurs vont tomber plusieurs fois sur ces mots sans les comprendre. S’ils vous demandent ce que ça veut dire, répondez que leurs personnages n’en ont aucune idée. On le leur expliquera à la fin du chapitre.
        </p>
      </BookSection>

      <BookSection title="Trois lettres sur la table">
        <p>
          Au scénario 4, les personnages ont trouvé en ville quelqu’un qui sait lire leur carte. S’ils sont à Haltevoie, la grande ville des Bretons, c’est <Pnj slug="archivist-celinne-fairmont">Celinne Fairmont</Pnj>, une archiviste. S’ils sont à Sentinelle, le port des Rougegardes, c’est <Pnj slug="factor-salim-jarin">Salim Jarin</Pnj>, un marchand. Comme le chapitre se joue dans l’une ou l’autre ville, on dira « le contact » pour les deux.
        </p>
        <p>
          La veille au soir, il a promis de leur montrer trois lettres. Il leur a donné rendez-vous au petit matin à la Lanterne sourde, l’auberge de la place du marché.
        </p>
        <ALire>
          <p>
            Les volets de l’auberge sont encore fermés et la moitié des bancs sont retournés sur les tables. Le patron lave le sol à grande eau. Il a allumé pour vous une seule lanterne, en fer, et tout le fond de la salle reste dans le noir. Là-bas, sur une petite table, vous apercevez un verre de vin plein.
          </p>
          <p>
            Votre contact est arrivé avant vous. Il a les yeux rouges et il a posé un bol sur chacune de ses trois lettres, pour les tenir à plat. La première est écrite sur du papier d’emballage. La deuxième sent le ragoût. La troisième a pris la pluie et l’encre a coulé.
          </p>
          <p>« Tous ces gens ont demandé de l’aide à la garde, dit-il. La garde a répondu qu’elle verrait. Lisez. »</p>
        </ALire>
        <p>
          Donnez une lettre à lire à trois joueurs différents, ou lisez-les vous-même en changeant de voix. La première vient de Mira Tilsen, la doyenne d’un hameau.
        </p>
        <ALire titre="La lettre sur du papier d’emballage">
          <p>
            « Des morts viennent chez nous la nuit. Ils ont la figure grise et ils ont tué les Orsel dans leur lit. Mais ils ont laissé le grain, et ils ont pris les poulies de la grange. J’ai soixante-treize ans et je n’ai jamais vu un mort voler une poulie. Venez, s’il vous plaît, et venez avant le soir. Mira Tilsen, à Val-aux-Gerbes. »
          </p>
        </ALire>
        <p>La deuxième est de Bren Kastor, le patron de l’auberge, qui est justement en train de laver le sol à trois pas d’eux.</p>
        <ALire titre="La lettre qui sent le ragoût">
          <p>
            « On vole mes clients pendant qu’ils dorment. Je ferme la porte de derrière moi-même tous les soirs, et le matin elle est ouverte. On leur prend leur bourse, et on ouvre aussi leur courrier. La moitié sont déjà partis. Si vous venez, ne venez pas avec des soldats, l’autre moitié partirait. Bren Kastor. »
          </p>
        </ALire>
        <p>
          La troisième vient de Ra’zzir, un marchand que le groupe a rencontré au scénario 3. C’est un Khajiit, un homme-chat, et il dit « Ra’zzir » au lieu de dire « je ».
        </p>
        <ALire titre="La lettre mouillée">
          <p>
            « Ra’zzir a trois chariots arrêtés sous un col. Des bergers bloquent la route. Ils racontent que des étrangers très polis ont emmené trois hommes de leur village, et qu’on ne les a jamais revus. Ra’zzir est poli lui aussi, et maintenant on pointe des arcs sur lui. Il paiera ceux qui le feront passer. »
          </p>
        </ALire>
        <p>
          Quand les lettres ont fait le tour de la table, le contact se penche vers les personnages et baisse la voix, parce que Bren a cessé de frotter pour écouter.
        </p>
        <p>
          « Des poulies, du courrier ouvert, des étrangers très polis. Pour moi, c’est le Thalmor à chaque fois. Il fait monter des caisses quelque part dans la montagne, et je crois qu’il passe par votre borne. L’un de ces gens a forcément vu où. »
        </p>
        <p>
          Si on lui demande par laquelle commencer, il écarte les mains. « J’ai passé la nuit à me le demander. Le hameau et le col, c’est à moins d’une journée d’ici. L’auberge, vous y êtes déjà. »
        </p>
        <p>
          Dites clairement aux joueurs que les trois affaires mènent à la borne et qu’une seule suffit, puis donnez-leur le prix de chacune, comme l’explique la règle ci-dessous. Une affaire se joue en une heure ou deux, donc avec deux vous avez déjà une longue soirée.
        </p>
        <p>
          Quant au verre de vin, il appartient à la voleuse de l’auberge. Si un joueur s’y intéresse, Bren répond qu’il l’a servi hier soir et qu’il a oublié à qui.
        </p>
        <RuleBox title="Combien de jours d’avance a le groupe" label="Règle">
          <p>
            Le Thalmor enverra des éclaireurs vers la ruine dans quatre jours, et le reste de l’expédition dans huit. Le groupe a donc quatre jours devant lui. On les compte en points, et on appelle ça l’Avance.
          </p>
          <p>
            L’Avance commence à 4. Elle commence à 3 si, au scénario 4, les personnages n’ont pas entendu la date du départ pendant la réunion secrète, parce que le contact a perdu une journée à la chercher.
          </p>
          <p>
            Chaque affaire fait baisser l’Avance, retour en ville compris. Annoncez le prix avant que les joueurs choisissent.
          </p>
          <p>
            <strong>Le hameau</strong> coûte 2 points, <strong>l’auberge</strong> 1 point et <strong>le col</strong> 2 points. Se reposer une journée ou faire un détour coûte 1 point.
          </p>
          <p>
            Si le groupe se sépare pour régler deux affaires en même temps, comptez seulement la plus longue. Prévenez quand même les joueurs qu’il y a cinq hommes armés au hameau et cinq archers au col.
          </p>
          <p>
            L’Avance servira à la sortie de la ruine, à la fin du scénario 6. Des mercenaires payés par le Thalmor y attendront le groupe, et plus il restera de points, moins ils seront nombreux.
          </p>
        </RuleBox>
        <RuleBox title="Est-ce que le Thalmor les cherche" label="Règle">
          <p>
            L’Attention est le compteur de 0 à 6 qui montre à quel point le Thalmor est sur les traces du groupe. Reprenez-le au chiffre où il était à la fin du scénario 4.
          </p>
          <p>
            En ville, chaque jet raté fait monter l’Attention de 1. S’il manque de 1 à 4 points, le personnage réussit quand même et ce point est son petit ennui. Au hameau et au col, un jet raté ne fait pas monter l’Attention, sauf si le texte le dit.
          </p>
          <p>
            Si elle arrive à 6, trois soldats du Thalmor attaquent le groupe la nuit suivante. La scène est décrite plus bas, dans « La nuit avant le départ ». Après l’attaque, l’Attention redescend à 3.
          </p>
        </RuleBox>
        <Autrement titre="Si les joueurs refusent les trois affaires">
          <p>
            Le contact finit par trouver la borne tout seul dans de vieilles cartes de mines, mais il y passe deux jours et l’Avance baisse de 2. Allez directement à « La dernière soirée en ville ».
          </p>
        </Autrement>
        <Autrement titre="Si le contact a été arrêté au scénario 4">
          <p>
            <Pnj slug="bookseller-nahla-bint-sahir">Nahla bint-Sahir</Pnj>, la libraire qui avait organisé leur première rencontre, apporte les lettres à sa place, et elle le remplacera jusqu’au scénario 8. Comme elle risque la prison, elle demande vingt septims, les pièces d’or de l’Empire. Si le groupe ne les a pas, elle attendra la fin de la première affaire.
          </p>
        </Autrement>
        <Autrement titre="Si Ra’zzir est mort ou fâché avec le groupe">
          <p>
            Sa nièce Zahrasha conduit les chariots à sa place et c’est elle qui a écrit la troisième lettre. Elle propose le même marché, et dans toute la suite elle fait les mêmes choses que lui.
          </p>
        </Autrement>
      </BookSection>

      <BookSection title="Le hameau pillé la nuit">
        <p>
          Val-aux-Gerbes compte onze familles et se trouve à moins d’une journée de marche de la ville. Depuis une semaine, des visiteurs au visage gris y viennent chaque nuit. La quatrième nuit, un couple a été étranglé dans son lit, les Orsel. Tout le monde est persuadé d’avoir affaire à des draugr, les morts-vivants des vieux tombeaux, et personne n’ose se défendre. Plusieurs familles du hameau sont rougegardes, et chez elles, frapper un mort est un sacrilège.
        </p>
        <p>
          Ce sont en fait cinq hommes bien vivants, qui se sont frotté la figure avec de la cendre. L’an dernier, un acheteur du Thalmor est passé au hameau en demandant de la ferraille des Nains, et un enfant lui a montré un joli morceau de machine dwemer. Le Thalmor sait donc qu’il y en a dans une de ces maisons, sans savoir laquelle, et il paie ces pillards pour les fouiller toutes.
        </p>
        <p>
          Les pièces sont chez un fermier qui s’appelle Odran Sel, dans un coffret. Les Orsel étaient ses voisins et ils ne possédaient rien de tel, mais les pillards sont entrés chez eux d’abord. Odran l’a compris et n’en a parlé à personne. Si le groupe ne vient pas, ils finiront par sa maison à lui, où dorment sa femme et ses enfants.
        </p>

        <BookHeading>L’arrivée à Val-aux-Gerbes</BookHeading>
        <p>
          Le groupe arrive dans l’après-midi par le chemin du sud et débouche sur une petite place, autour d’un puits. À l’ouest, au bord des champs, il y a la maison d’Odran, avec son toit plat et son étable, puis celle des Orsel, et une grange. Les pillards viennent d’un petit bois, de l’autre côté des champs.
        </p>
        <Plan id="act-ii/quiet-work-and-sharp-teeth" cle="hameau" />
        <p>
          Près de Haltevoie, le blé est haut et trempé, et il pourrit sur pied parce que plus personne n’ose le moissonner. On peut s’y cacher facilement. Près de Sentinelle, on cultive de l’orge, trop basse pour ça, mais un canal passe au nord, avec une vanne. Si les personnages l’ouvrent avant la nuit, l’eau inonde le champ, les pillards pataugent dans la boue et le groupe joue avant eux pendant tout le combat.
        </p>
        <p>
          <Pnj slug="elder-mira-tilsen">Mira Tilsen</Pnj> les reçoit dans sa cuisine, où il faut enjamber des couvertures, parce que ses voisins ont trop peur pour dormir chez eux. Elle dégage un coin de table et y vide une bourse, trente septims, presque tous en petites pièces.
        </p>
        <p>
          « Tout le monde a donné. Comptez, si vous voulez, moi j’ai compté deux fois. » Elle pousse le tas vers eux. « Vous avez mangé ? Les Orsel, c’est moi qui les ai mariés, et c’est moi qui les ai trouvés. Le prêtre d’Arkay ne veut pas monter tant que ça dure. Alors ils attendent, et ce n’est pas bien, de faire attendre des morts. »
        </p>
        <p>
          Arkay est le dieu qui veille sur les morts, et les Rougegardes le prient sous le nom de Tu’whacca. On dit qu’un corps enterré avec sa bénédiction ne pourra plus jamais se relever. Au hameau, depuis trois jours, on passe donc très vite devant la porte des Orsel, et Mira voudrait que ça cesse.
        </p>

        <BookHeading>Des morts qui volent des poulies</BookHeading>
        <p>
          Il reste quelques heures de jour pour faire le tour du hameau. Même sans jet, on voit vite que cette histoire de morts-vivants ne tient pas debout.
        </p>
        <p>
          Le cadenas de la grange a été ouvert proprement, sans être cassé. On a laissé le grain et emporté de la corde, de l’huile et deux poulies, qui serviront à descendre dans la ruine. Chez les Orsel, le plancher est arraché, et les voisins l’ont entendu craquer la nuit d’après le meurtre. Quelqu’un est donc revenu dans la maison vide pour y chercher quelque chose.
        </p>
        <Choix
          options={[
            {
              quoi: 'Lire les traces dans les champs',
              test: 'Survie ou Perception DD 11',
              suite: 'Cinq hommes en bottes sont venus tout droit du petit bois. Ils fouillent les maisons l’une après l’autre, et il n’en reste qu’une à faire, celle d’Odran. Ils y seront cette nuit.',
              rate: 'le groupe comprend seulement qu’ils vont revenir. Cette nuit, les pillards arriveront avant qu’il soit prêt à leur tendre une embuscade.'
            },
            {
              quoi: 'Parler avec Odran',
              test: 'Discours DD 12',
              suite: 'Il avoue que le coffret est chez lui et il le montre. Il parle aussi d’un ravin qui passe derrière le petit bois. Si le groupe s’y cache, il a +2 à la Furtivité cette nuit.',
              rate: 'Odran parle du temps qu’il fait et rentre chez lui. Mais il a peur, et pendant la nuit il sort changer le coffret de cachette. Les personnages le voient traverser la cour, et les pillards aussi.'
            }
          ]}
        />

        <BookHeading>Le fermier qui a entendu du bruit</BookHeading>
        <p>
          <Pnj slug="farmer-hadrin-sel">Odran Sel</Pnj> est un Rougegarde d’une quarantaine d’années, grand et maigre. L’an dernier, il a ramassé dans le ravin de petites roues de métal jaune, parce que ses enfants les faisaient tourner comme des toupies. Quand les pillages ont commencé, il les a rangées dans un coffret et il l’a caché dans son étable, sous la mangeoire. Une petite cour sépare l’étable de la maison, et une échelle posée contre le mur permet de monter sur le toit.
        </p>
        <Plan id="act-ii/quiet-work-and-sharp-teeth" cle="odran" />
        <p>
          La nuit du meurtre, il a entendu du bruit à travers le mur et il est resté couché. Depuis, il fait un détour pour ne pas croiser Mira. Il a très envie d’en parler à quelqu’un, et si les joueurs réussissent leur jet, il commence par parler du temps et il finit par tout dire.
        </p>
        <p>
          « Il va pleuvoir, je crois. Enfin, peut-être pas. » Il regarde ses bottes. « C’est moi qui l’ai, ce qu’ils cherchent. Les Orsel, je les ai entendus, cette nuit-là. Je me suis dit, c’est leur chien. Et je me suis rendormi. Enfin non, je ne me suis pas rendormi. Ils n’ont pas de chien. »
        </p>
        <p>
          Si on lui demande pourquoi il ne donne pas simplement le coffret aux pillards, il y a pensé. « Et je le pose où ? Devant ma porte ? Mira le verrait avant eux. Prenez-le, vous. Demain, quand ils seront partis. Mais ne lui dites pas. »
        </p>
        <p>
          Si les pillards repartent sans le coffret, Odran le donne au groupe le lendemain matin, même s’il n’avait rien avoué la veille. Au milieu des petites roues, il y a une tige d’airain, une barre de métal jaune faite pour entrer dans les machines des Dwemers. Elle donnera +2 à un seul jet sur un mécanisme, dans la ruine du scénario 6.
        </p>

        <BookHeading>Les pillards traversent le champ</BookHeading>
        <p>
          Au milieu de la nuit, cinq silhouettes au visage gris sortent du petit bois et marchent vers la maison d’Odran.
        </p>
        <p>
          Leur chef s’appelle <Pnj slug="bandit-captain-ronvek">Ronvek</Pnj>. Il a servi dix ans dans la Légion, l’armée de l’Empire, jusqu’au jour où elle a cessé de le payer, et il pille maintenant avec quatre anciens camarades. La cendre, c’est son idée. Il pensait que les habitants resteraient enfermés chez eux et que personne ne serait blessé. Mais l’un de ses hommes, Skerr, a étranglé les Orsel. Ronvek en a honte et il a peur de lui.
        </p>
        <p>Si des personnages sont cachés près du champ, ils entendent les pillards parler à voix basse en passant.</p>
        <p>« Cette nuit, on ne touche à personne. Skerr, tu m’écoutes ? »</p>
        <p>« Je vous écoute, chef. »</p>
        <p>« Tu m’écoutais aussi, l’autre fois. »</p>
        <Choix
          options={[
            {
              quoi: 'Tendre une embuscade',
              test: 'Furtivité DD 12, en groupe',
              suite: 'On peut se cacher sur le toit d’Odran, dans la grange, ou au milieu du blé près de Haltevoie. Si les joueurs ont préparé un piège ou posé le coffret bien en vue pour attirer les pillards, ils ont +2. La première attaque de chacun fait 1d6 dégâts de plus. Dès que deux pillards sont à terre, Ronvek crie à ses hommes de s’enfuir. Si on lui coupe la route, il se rend.',
              rate: 'les pillards aperçoivent quelqu’un. Le combat commence quand même, mais sans les dégâts en plus.'
            },
            {
              quoi: 'Crier à Ronvek qu’on veut parler',
              test: 'Discours DD 13',
              suite: 'Il lève la main, ses hommes s’arrêtent et il écoute. Accuser Skerr du meurtre par son nom donne +2 au jet.',
              rate: 'Skerr n’attend pas la fin de la discussion. Il saute sur le personnage le plus proche et le combat commence.'
            },
            {
              quoi: 'Les laisser faire et les suivre',
              test: 'Furtivité DD 12',
              suite: 'Prévenez les joueurs qu’il faut d’abord envoyer Odran et sa famille dormir chez Mira. Un seul personnage lance le dé. Les pillards trouvent le coffret et repartent avec vers la montagne. Continuez avec « Suivre les pillards jusqu’à la borne ».',
              rate: 'les pillards entendent quelqu’un derrière eux à mi-chemin. Il faut se battre ou leur parler.'
            }
          ]}
        />
        <Autrement titre="Si le groupe perd le combat">
          <p>
            Ronvek retient ses hommes et ne tue personne. Il prend le coffret et il s’en va. Mira soigne les blessés dans sa cuisine, et le lendemain matin, les traces des pillards mènent tout droit à la borne.
          </p>
        </Autrement>

        <BookHeading>Que faire de Ronvek et de Skerr</BookHeading>
        <p>
          Jouez cette scène si Ronvek s’est rendu ou s’il a accepté de parler. Il s’essuie la figure avec sa manche, la cendre s’en va par plaques, et les personnages découvrent un homme de cinquante ans qui a l’air épuisé. Il se tourne vers Skerr.
        </p>
        <p>« J’avais dit qu’on ne touchait à personne. »</p>
        <p>
          « Elle était réveillée, répond Skerr. Elle allait crier et tout le hameau serait sorti. Vous étiez dehors, chef. Vous m’avez demandé si c’était réglé, et j’ai dit oui. »
        </p>
        <p>
          Si les joueurs demandent à Ronvek pourquoi il l’a gardé avec lui après ça, il répond sans baisser la voix. « Parce que je dors à côté de lui. » Ensuite, il propose un marché. Il leur laisse Skerr, et eux le laissent partir.
        </p>
        <Choix
          options={[
            {
              quoi: 'Laisser partir Ronvek',
              suite: 'Il leur livre Skerr et le billet que lui a envoyé l’homme qui le paie. Ensuite, il s’en va avec ses trois autres hommes.'
            },
            {
              quoi: 'Vouloir les arrêter tous',
              suite: 'Ronvek sait que la garde le pendra à côté de Skerr. Il n’a plus rien à perdre et il se bat.'
            }
          ]}
        />
        <p>
          Si Ronvek livre Skerr, les habitants l’attachent au puits. La moitié du hameau veut le pendre tout de suite, l’autre moitié veut l’amener à la garde, et on commence à se bousculer. Mira demande alors aux personnages de décider devant tout le monde. « Si c’est moi, je le pends, dit-elle. Et après, il faut que je vive ici avec ceux qui ne voulaient pas. » Le hameau fera ce que le groupe dira.
        </p>

        <BookHeading>Suivre les pillards jusqu’à la borne</BookHeading>
        <p>
          Jouez cette scène si le groupe a laissé les pillards prendre le coffret et les a suivis. Ils marchent une bonne heure dans le noir, jusqu’à une grande pierre dressée au bord d’un chemin, où les attend un homme habillé en gris. Il travaille pour Vaelor, le jeune espion du Thalmor qui recherche les personnages. Il ouvre le coffret, compte les morceaux de métal un par un et paie Ronvek.
        </p>
        <p>
          « Il ne manque plus que la tablette du vaisseau, dit-il. Celle-là, elle est au fond du grand puits. » Ronvek demande de quel vaisseau il parle, puisqu’on est en pleine montagne. L’homme en gris referme le coffret sans répondre et repart avec vers la ville.
        </p>
        <p>
          La pierre dressée, c’est la borne sept. Le groupe l’a trouvée sans se battre, mais il a perdu le coffret et la tige d’airain qui s’y trouvait.
        </p>
        <Autrement titre="Si le groupe attaque l’homme en gris">
          <p>
            S’il attend que les pillards soient partis, l’homme est seul sur le chemin. C’est un soldat du Thalmor en civil. Le groupe récupère le coffret, mais Vaelor ne voit pas revenir son messager et l’Attention monte de 1. Si le groupe attaque tout de suite, les cinq pillards se battent aussi.
          </p>
        </Autrement>

        <BookHeading>L’enterrement des Orsel</BookHeading>
        <p>
          Quoi qu’il se soit passé, les pillards ne reviendront pas. Au lever du jour, le groupe peut remonter leurs traces jusqu’à la pierre que les habitants appellent « la pierre aux chèvres ». En grattant la mousse, on trouve un sept.
        </p>
        <p>
          Si Ronvek a parlé, s’il a été pris ou s’il est mort, le groupe a aussi son billet. Il porte le même cachet que le dossier, les papiers volés au Thalmor pour lesquels on pourchasse les personnages : trois plumes autour d’un œil. Le billet montre le chemin des mines, depuis la borne jusqu’à un « grand puits ». Au dos, Ronvek a noté des mots qu’il ne comprenait pas : « Tablette. Vaisseau éthernautique. » Le contact saura peut-être ce qu’ils veulent dire.
        </p>
        <p>
          Quand les personnages reviennent, le prêtre d’Arkay est enfin monté et tout le hameau est dehors. Odran a voulu creuser la tombe lui-même. Mira remercie le groupe, puis elle pose la question qui la travaille depuis des jours. « Pourquoi eux ? Ils n’avaient rien, chez eux. » Juste derrière elle, la pelle d’Odran s’arrête.
        </p>
        <p>
          Si les joueurs savent que le coffret était chez lui, laissez-leur le temps de se regarder et de décider quoi répondre.
        </p>
        <Choix
          options={[
            {
              quoi: 'Garder le secret d’Odran',
              suite: 'Ils répondent à Mira qu’ils ne savent pas. Elle hoche la tête et retourne auprès des autres. Odran recommence à creuser, et il ne regarde plus personne jusqu’à la fin.'
            },
            {
              quoi: 'Dire la vérité à Mira',
              suite: 'Tout le monde comprend que les Orsel sont morts à la place d’Odran. Les voisins s’écartent de lui, et il doit partir le jour même avec sa famille. Il demande au groupe de les accompagner en ville, où le contact lui trouvera du travail dans une écurie.'
            }
          ]}
        />
        <RuleBox title="Un bol de trop" label="Quelque chose cloche">
          <p>
            Après l’enterrement, Mira sert à manger à tout le monde. Quand chacun est assis, elle reste debout avec un bol dans la main et elle recompte les gens autour de la table.
          </p>
          <p>
            « C’est drôle, dit-elle. J’ai sorti celui de mon fils. » Elle fronce les sourcils. « Je n’ai pas eu de fils. » Le bol est petit, avec un poisson bleu peint au fond, et le bord est usé d’avoir beaucoup servi. Elle le range tout en haut du buffet, derrière les autres. Si on lui en reparle, elle demande quel bol.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Le voleur de l’auberge">
        <p>
          <Pnj slug="innkeeper-bren-kastor">Bren Kastor</Pnj>, le patron de la Lanterne sourde, est un ancien soldat de presque soixante ans. Il a mis toute sa solde dans cette auberge, et depuis qu’on vole les voyageurs, ses clients s’en vont les uns après les autres. Il offre la chambre, les repas et cinquante septims à ceux qui trouveront le coupable. Il ne veut pas voir de gardes chez lui, et il demande autre chose, en essuyant une table déjà propre.
        </p>
        <p>
          « Quand vous saurez qui c’est, vous me le dites à moi d’abord. J’ai mes habitués. Il y en a que je nourris depuis des années. » Il essuie encore. « Prenez du ragoût, il est bon, ce soir. »
        </p>
        <RuleBox title="La voleuse mange la soupe de Bren" label="Pour le MJ">
          <p>
            La voleuse s’appelle <Pnj slug="thief-kesta-rook">Kesta Rook</Pnj>. Elle a vingt-deux ans et elle dort dans un réduit caché sous l’escalier de l’auberge. Elle porte une broche magique : dès qu’on tourne la tête, on oublie à quoi elle ressemble. Bren met chaque soir une soupe de côté pour une jeune fille timide, et il serait incapable de la décrire.
          </p>
          <p>
            Le Thalmor cherche les trois feuilles du dossier et ceux qui les ont lues, et il pense que des voyageurs les transportent. Kesta fouille donc les sacs et ouvre les lettres pour lui. Elle prend aussi les bourses, pour qu’on croie à des vols ordinaires. Si personne ne l’arrête, elle finira par arriver aux bagages du groupe.
          </p>
        </RuleBox>

        <BookHeading>Une soirée dans la salle</BookHeading>
        <p>
          L’enquête prend une soirée et se passe entièrement ici. Quand on entre dans l’auberge, le comptoir est à droite. Tout au fond, il y a la porte de derrière, avec une petite table juste à côté. L’escalier qui monte aux chambres est collé au mur de gauche et finit au-dessus de cette porte.
        </p>
        <Plan id="act-ii/quiet-work-and-sharp-teeth" cle="auberge" />
        <p>
          Laissez les joueurs bavarder avec les clients et avec Pip, le garçon de treize ans qui fait les courses de l’auberge. Ils apprennent sans jet que toutes les victimes venaient d’arriver en ville et qu’on avait ouvert leurs lettres. Trois clients ont croisé le voleur dans le couloir. Le premier a vu un grand barbu et le deuxième une vieille dame. Le troisième commence sa phrase et s’aperçoit qu’il ne sait plus.
        </p>
        <p>
          Sur la petite table du fond, un verre de vin vient d’être servi, au même endroit que l’autre matin.
        </p>
        <Choix
          options={[
            {
              quoi: 'Observer la salle',
              test: 'Perception DD 13',
              suite: 'Les gens font tous un détour pour éviter la petite table, sans jamais la regarder. Une jeune femme en capuche y mange sa soupe.',
              rate: 'un personnage remarque la jeune femme trop tard, quand elle a la main dans un sac. Elle a déjà volé au groupe un objet ou une feuille du dossier.'
            },
            {
              quoi: 'Examiner la porte de derrière',
              test: 'Perception ou Crochetage DD 12',
              suite: 'Un petit loquet, caché dans le cadre, ouvre un panneau de bois juste à côté. Derrière, sous l’escalier, il y a un réduit et une couverture trop courte. Si les personnages attendent là, Kesta vient se coucher et ils la trouvent sans autre jet.',
              rate: 'ils ne trouvent rien, à part des traces de pas mouillés qui s’arrêtent devant un mur de bois.'
            },
            {
              quoi: 'Tendre un piège au voleur',
              prix: 'Attention +1',
              suite: 'Ils laissent dépasser une lettre d’un sac et parlent un peu fort d’Ammar, l’homme qui a volé les trois feuilles au Thalmor. Kesta s’approche, et ils ont +2 pour la repérer en observant la salle. Mais d’autres clients ont entendu ce nom, et l’un d’eux le répétera.'
            }
          ]}
        />
        <p>
          Si le groupe a lu la liste de paiements du Thalmor au scénario 4, il reconnaît les dates de trois vols. Il a +2 à tous les jets de cette enquête.
        </p>
        <Autrement titre="Si personne ne trouve la voleuse">
          <p>
            Elle vient fouiller leurs affaires. Au milieu de la nuit, une lame du plancher craque dans la chambre des personnages, et l’un d’eux la voit en ouvrant les yeux, debout au pied de son lit avec une botte à la main.
          </p>
        </Autrement>

        <BookHeading>Kesta raconte tout</BookHeading>
        <p>
          Kesta est morte de peur et elle cherche des yeux par où sortir. Si les personnages essaient de l’attraper, elle s’enfuit par les toits, et il faut réussir un jet d’Athlétisme DD 14 pour la rattraper. S’ils lui parlent gentiment et laissent la porte libre, elle reste.
        </p>
        <p>
          « Je sais rien, moi. J’ai rien pris. Enfin si, mais je l’ai plus. » Elle attend qu’on la frappe, et comme personne ne le fait, elle s’assoit sur une marche. « Il le sait, Bren, que c’est moi ? Parce qu’il me met du pain avec la soupe, maintenant. Je lui ai jamais demandé de pain. »
        </p>
        <p>
          Si on lui demande pourquoi elle vole, elle parle si vite qu’il faut la faire répéter. « Mon père devait de l’argent. Il est mort, et un Haut-Elfe a racheté la dette. Syllandil, il s’appelle. Il est très gentil, il me demande toujours si j’ai mangé. Quand je lui rapporte quelque chose, il raye une ligne dans son carnet. J’ai regardé, une fois. Il en rajoute en bas. »
        </p>
        <p>
          Syllandil est un inquisiteur du Thalmor, le Haut-Elfe aux cheveux blancs qui dirigeait la réunion du scénario 4. Si les joueurs veulent savoir ce qu’il cherche, Kesta les regarde l’un après l’autre.
        </p>
        <p>
          « Des gens qui ont lu un dossier. C’est vous, non ? J’étais sous l’escalier, l’autre matin, quand on vous a donné les lettres. Je lui ai rien dit. Le jour où il vous trouve, il a plus besoin de moi, et je sais ce qu’il fait des gens dont il a plus besoin. »
        </p>
        <p>
          Elle lui a volé une page, en se disant qu’elle pourrait s’en servir contre lui. Elle va la chercher sous sa couverture et elle la donne au groupe, avec ce qu’elle avait pris dans leurs sacs. C’est une liste d’objets que le Thalmor veut trouver. Une ligne est entourée : « Tablette, dite du vaisseau éthernautique. Grand puits, au nord de la borne sept, par le vieux chemin des mines. » Avec le nom du chemin, le contact pourra retrouver la borne sur ses cartes.
        </p>
        <p>
          Le groupe récupère cette page quoi qu’il arrive. Si Kesta s’est enfuie, Bren trouve le panneau du réduit ouvert le lendemain matin. La page est restée sous la couverture, avec tout ce qu’elle avait volé aux personnages.
        </p>

        <BookHeading>Que faire de Kesta</BookHeading>
        <p>
          Kesta voudrait disparaître, mais elle n’a pas d’argent et elle ne connaît personne chez qui aller. Elle demande au groupe ce qu’il compte faire d’elle.
        </p>
        <Choix
          options={[
            {
              quoi: 'La cacher',
              prix: 'Attention +1',
              suite: (
                <>
                  <Pnj slug="healer-maren-dusk">Maren Dusk</Pnj>, la guérisseuse du quartier, la loge gratuitement dans son dispensaire. Kesta garde sa broche et promet de rendre un service au groupe avant son départ. Mais Syllandil remarque que son espionne a disparu et il la fait chercher.
                </>
              )
            },
            {
              quoi: 'La convaincre de mentir à Syllandil',
              test: 'Discours DD 13',
              suite: 'Elle reste à l’auberge, elle arrête de voler et elle décrit à Syllandil des voyageurs qui n’existent pas. L’Attention baisse de 2, ou seulement de 1 s’il manquait de 1 à 4 points.',
              rate: 'elle prend peur et elle s’enfuit. Pour une fois, ce jet raté ne fait pas monter l’Attention.'
            },
            {
              quoi: 'La livrer à la garde',
              prix: 'Attention +2',
              suite: 'En cellule, elle racontera tout ce qu’elle sait du groupe. Bren ne voulait pas de soldats chez lui. Il est fâché, il ne paie que vingt-cinq septims et il ne veut plus loger les personnages.'
            }
          ]}
        />
        <p>
          Si Kesta est cachée ou si elle ment à Syllandil, les vols s’arrêtent et Bren paie les cinquante septims. Il demande quand même qui c’était. Si les personnages le lui disent, il se tourne vers sa marmite et la remue un bon moment. « Elle aurait pu m’en parler, de cette dette. » Puis il remplit un bol, coupe du pain et demande où il faut le porter.
        </p>
        <Autrement titre="Si Kesta s’est enfuie">
          <p>
            Elle se cache de Syllandil autant que du groupe, et elle ne raconte rien à personne. Les vols s’arrêtent, mais Bren ne sait pas pourquoi et il ne paie que vingt-cinq septims.
          </p>
        </Autrement>
        <Autrement titre="Si Maren cache déjà quelqu’un">
          <p>
            Le dispensaire n’a qu’une place. Si le groupe y a caché la jeune apprentie Sera Linne au scénario 4, c’est la libraire Nahla qui loge Kesta dans son arrière-boutique, et elle demande vingt septims.
          </p>
        </Autrement>
      </BookSection>

      <BookSection title="Les bergers qui bloquent la route">
        <p>
          Le groupe a rencontré <Pnj slug="caravan-master-razzir">Ra’zzir</Pnj> au scénario 3, au village de Puits-Maigre, où il cherchait sa mule. Si vous jouez à Sentinelle, il a même fait toute la route avec lui. Si vous jouez à Haltevoie, c’est un nouveau client qui l’a fait venir par ici.
        </p>
        <p>
          Il attend les personnages dans la cour de l’auberge, en veste brodée, couvert de poussière. Ses trois chariots sont restés au pied du col, à moins d’une journée de la ville, et il veut une escorte pour arriver de l’autre côté. Il commence par leur demander s’ils ont bien dormi et s’ils ont déjeuné, puis il en vient à l’argent.
        </p>
        <p>
          « Trente septims ce matin et trente de l’autre côté. Ra’zzir trouve ça honnête. À Puits-Maigre, il a vu un avis de recherche avec des visages dessus, et il n’en a parlé à personne. Alors vous, mes amis, vous ne demanderez pas à Ra’zzir pourquoi il est pressé. »
        </p>
        <p>
          Il est pressé parce qu’un client lui a confié une caisse à déposer dans la montagne, et l’a très bien payé pour ne pas regarder dedans. Elle est dans le troisième chariot, sous des sacs d’épices, et elle appartient au Thalmor. En chemin, faites aussi remarquer que la roue du deuxième chariot grince. Elle cassera si le groupe prend le sentier de nuit et rate son jet.
        </p>

        <BookHeading>Un tas de rochers en travers de la route</BookHeading>
        <p>Le groupe monte vers le col avec les chariots. Lisez ce texte quand il arrive en haut.</p>
        <ALire>
          <p>
            Vous montez depuis le matin entre deux pentes raides, au pas des mules. La route tourne une dernière fois et s’arrête devant un tas de rochers plus haut qu’un homme. On y voit des coups de pioche tout frais. Derrière vous, les cochers serrent les freins en jurant.
          </p>
          <p>
            « Pas plus loin ! » La voix est enrouée. Cinq personnes sont assises sur la pente de droite, sous des couvertures, autour d’un feu éteint. Une femme se lève, un arc à la main. Elle a les lèvres gercées par le froid. « Dites à votre marchand de descendre. Et vous, montrez-moi vos visages. »
          </p>
        </ALire>
        <Plan id="act-ii/quiet-work-and-sharp-teeth" cle="col" />
        <p>
          La femme à l’arc est la meneuse des bergers. Près de Haltevoie, elle s’appelle Ysolde, et le brouillard couvre la bruyère autour d’elle. Près de Sentinelle, elle s’appelle Hajar, et un vent sec porte les voix très loin. Sa famille garde ce passage depuis toujours.
        </p>
        <p>
          Il y a une dizaine de jours, des étrangers bien habillés sont venus dans son village et ont payé trois hommes pour descendre dans l’Airain creux. Aucun n’est revenu. Au village, personne n’ose aller les chercher, et elle non plus. Alors elle a fait tomber des rochers sur la route, et elle attend que ces étrangers repassent pour leur demander où sont les trois hommes.
        </p>
        <p>Elle descend de quelques pas et s’adresse à Ra’zzir. « Vous êtes avec ceux qui ont emmené les nôtres ? »</p>
        <p>« Ra’zzir n’est avec personne. Ra’zzir transporte du poivre. »</p>
        <p>« Eux, c’était du safran. » Elle fait signe aux autres de se lever. « Ouvrez les chariots. »</p>

        <BookHeading>La caisse cachée sous les épices</BookHeading>
        <p>
          Ra’zzir se place devant le troisième chariot en souriant beaucoup trop. Pendant que la meneuse finit de descendre sa pente, les personnages ont juste le temps de regarder dedans.
        </p>
        <p>
          Sous les sacs de poivre, une caisse porte le cachet du Thalmor, trois plumes autour d’un œil. Elle contient des pièces de machines dwemers emballées dans de la laine. Le marchand avoue à voix basse, sans quitter la pente des yeux.
        </p>
        <p>
          « Ra’zzir a senti l’huile, oui. On le payait bien pour ne pas regarder, alors il n’a pas regardé. » Si on lui reproche de n’avoir rien dit, il a l’air sincèrement surpris. « Vous auriez demandé plus cher. »
        </p>
        <p>
          Une étiquette est clouée sous le couvercle : « À déposer borne sept, vieux chemin des mines, après le col. À compléter par la tablette du vaisseau éthernautique, au grand puits. Puis Alinor. » Alinor est la capitale des Hauts-Elfes. Le groupe sait donc que la borne se trouve sur ce chemin, juste après le col.
        </p>
        <Choix
          titre="Avant que la meneuse arrive"
          options={[
            {
              quoi: 'Examiner les pièces de machine',
              test: 'Savoir (Dwemers) DD 13',
              suite: 'On dirait des genoux et des coudes. Une fois montée, la machine aurait la forme d’un homme et la taille d’une tour.',
              rate: 'une pièce se met à bourdonner et les mules s’affolent. Là-haut, tous les bergers ont compris qu’il y a quelque chose dans ce chariot.'
            }
          ]}
        />

        <BookHeading>À qui laisser la caisse</BookHeading>
        <p>
          La meneuse a vu ce même cachet sur les papiers des étrangers. Si elle le découvre dans un chariot que les personnages escortent, elle les prendra pour leurs complices. Ils ont quelques instants pour décider ce qu’ils font de la caisse, pendant que Ra’zzir les supplie du regard de la recouvrir.
        </p>
        <Choix
          options={[
            {
              quoi: 'Donner la caisse à la meneuse',
              prix: 'Attention +1',
              suite: 'Elle ouvre la route et elle conduit elle-même le groupe jusqu’à la borne. Ra’zzir vient de perdre un gros client, et il refuse de payer les trente derniers septims. L’Attention monte parce que le Thalmor va chercher qui a pris sa caisse.'
            },
            {
              quoi: 'Promettre de chercher ses trois hommes',
              test: 'Discours DD 13',
              suite: 'Elle garde la caisse jusqu’à ce qu’ils reviennent, et elle laisse passer les chariots. Ra’zzir paie tout. S’il manque de 1 à 4 points, elle accepte aussi, mais personne n’aide le groupe à enlever les rochers et il y passe la nuit.',
              rate: 'elle laisse passer les deux premiers chariots et garde le troisième avec tout ce qu’il y a dedans. Ra’zzir ne paie plus que quinze septims à l’arrivée.'
            },
            {
              quoi: 'Cacher la caisse et contourner les bergers',
              test: 'Survie DD 12, en groupe',
              suite: 'Ils font semblant de repartir et passent de nuit par un sentier. Continuez avec « Passer par le sentier des chèvres ».'
            },
            {
              quoi: 'Passer de force',
              suite: 'Les cinq bergers tirent sur le groupe, cachés derrière de gros blocs, dix mètres au-dessus de la route. Pour les frapper au corps à corps, il faut d’abord passer un tour à grimper. Ils arrêtent de se battre au premier mort, dans un camp ou dans l’autre.'
            }
          ]}
        />
        <p>
          Si les personnages disent qu’ils vont à l’Airain creux, la meneuse baisse son arc. « Alors vous descendrez, vous. Moi, je suis allée jusqu’au bord du puits. J’ai appelé, et je suis rentrée. » Elle range sa flèche. « Revenez me dire ce qu’ils sont devenus. Même s’ils sont morts. J’ai trois mères qui me le demandent tous les matins. » Si le groupe promet, notez-le.
        </p>

        <BookHeading>Passer par le sentier des chèvres</BookHeading>
        <p>
          Un peu avant les rochers, un sentier part sur la gauche, longe un ravin et rejoint la route plus loin. Le groupe attend la nuit, puis pousse les chariots à la main et sans lumière, avec les bergers qui toussent juste au-dessus. C’est là que tout le monde fait le jet de Survie DD 12.
        </p>
        <p>
          Si c’est raté, la roue qui grinçait casse et le deuxième chariot tombe dans le ravin. Le groupe passe quand même, mais Ra’zzir ne paie plus que quinze septims à l’arrivée.
        </p>
        <p>
          De l’autre côté, Ra’zzir dépose la caisse à la borne sept et écrit à son client que tout est livré. Le Thalmor prend les personnages pour une simple escorte, et l’Attention baisse de 1. Par contre, les pièces de machine partiront pour Alinor.
        </p>
        <Autrement titre="Si un berger meurt">
          <p>
            Les autres ramassent leur compagnon et s’écartent sans dire un mot. Ra’zzir livre la caisse à la borne, comme s’il était passé par le sentier. Mais les gens du col refuseront d’aider le groupe aux scénarios 6 et 7.
          </p>
        </Autrement>
        <Autrement titre="Si les bergers gagnent le combat">
          <p>
            La meneuse prend la caisse, fait soigner les personnages et les renvoie vers la ville. Ra’zzir a eu le temps d’arracher l’étiquette et il la leur donne, donc ils savent où est la borne. Il ne paie pas les trente derniers septims.
          </p>
        </Autrement>
        <Autrement titre="Si personne n’a ouvert la caisse">
          <p>
            Au moment de se quitter, Ra’zzir donne au groupe l’étiquette du couvercle, où le chemin de la borne est écrit. Il a peur qu’on la trouve sur lui.
          </p>
        </Autrement>
      </BookSection>

      <Adversaires
        liste={[
          { nom: 'Ronvek', sante: 12, garde: 12, attaque: 13, degats: '1d8', note: 'Le chef des pillards du hameau. Il se rend si on lui coupe la route.' },
          { nom: 'Pillard', nombre: '4, dont Skerr', sante: 8, garde: 11, attaque: 11, degats: '1d6', note: 'Au hameau. Fuit à la moitié de sa Santé, sauf Skerr qui se bat jusqu’au bout.' },
          { nom: 'Berger du col', nombre: '4', sante: 8, garde: 11, attaque: 11, degats: '1d6', note: 'Tire caché derrière un rocher, plus haut que la route.' },
          { nom: 'La meneuse des bergers', sante: 12, garde: 12, attaque: 13, degats: '1d8', note: 'Se bat à l’arc, au même endroit.' },
          { nom: 'Soldat du Thalmor en civil', nombre: '3', sante: 12, garde: 12, attaque: 13, degats: '1d8', note: 'Attaque à l’auberge, seulement si l’Attention arrive à 6. S’en va dès qu’il a les papiers.' }
        ]}
      />

      <BookSection title="La dernière soirée en ville">
        <p>
          Les personnages ont trouvé de quoi situer la borne. Ils retrouvent leur contact à la Lanterne sourde, à la même table que le premier matin, pour préparer le départ. Si Bren ne veut plus d’eux dans son auberge, tout se passe chez la libraire Nahla, entre les piles de livres.
        </p>
        <Autrement titre="Si le groupe veut aller à la ruine sans repasser par la ville">
          <p>
            Au hameau ou au col, les personnages sont déjà tout près de la borne. Prévenez-les que le contact leur prépare des affaires pour le voyage. S’ils continuent quand même, sautez toute cette soirée et rendez-leur 1 point d’Avance. Ils n’ont pas le cadeau du contact, et Riven ne vient pas les voir.
          </p>
          <p>
            Mira ou la meneuse des bergers leur trouve la même guide, Yara, et fait prévenir le contact. C’est Yara qui leur dit que la grande porte est bouchée et qu’il faut descendre par le puits. Personne ne peut leur expliquer les mots « vaisseau éthernautique », ils comprendront au fond de la ruine. Si Salim gardait le dossier, il le leur apportera à la fin du scénario 7.
          </p>
        </Autrement>
        <ALire>
          <p>
            Les derniers clients sont montés se coucher. Sous la lanterne de fer, une grande carte a remplacé les lettres. Elle est couverte de traits de crayon, et quelqu’un a renversé du thé sur la mer. Votre contact pose le doigt sur la ville, suit un chemin presque effacé, et s’arrête au pied des montagnes.
          </p>
          <p>
            Il pose un petit caillou à cet endroit. « Votre borne est là, à moins d’une journée d’ici. J’ai retourné toutes les archives de la ville, et les gens y attachent leurs chèvres. » Il garde le doigt sur le caillou. « Maintenant, il faut que je vous dise ce qu’il y a au bout du chemin. »
          </p>
        </ALire>
        <p>
          C’est ici que les joueurs apprennent ce que cherche le Thalmor. Le contact a fini par trouver dans ses livres ce qu’est un « vaisseau éthernautique », et il a encore du mal à y croire.
        </p>
        <p>
          « C’est un navire, et il ne va pas sur la mer. Il va dans le Vide, le grand noir qu’il y a entre notre monde et les autres. L’Empire en a eu, autrefois. Si les Dwemers en construisaient un aussi, la tablette dit sûrement comment. Je ne sais pas ce que le Thalmor veut en faire. Mais il a déjà fait tuer des gens pour l’avoir, et j’aimerais autant que vous arriviez les premiers. »
        </p>
        <p>
          Il montre le trajet sur la carte. « Vous allez jusqu’à la borne, puis au nord par le chemin des mines. Comptez deux jours de marche en tout. La grande porte de la ruine est bouchée, il faudra descendre par le grand puits. Trois bergers l’ont fait avant vous, et personne ne les a revus. »
        </p>
        <p>
          Il a aussi trouvé quelqu’un pour les conduire. « Elle s’appelle Yara, elle passe là-haut depuis qu’elle est petite. Partez demain avant le jour. Et ne vous attendez pas à de la conversation. »
        </p>
        <p>
          Si le groupe lui décrit les pièces de la caisse de Ra’zzir, il ne comprend pas. Des genoux et des coudes n’ont rien à faire sur un navire, et il pense plutôt au grand chantier près d’Alinor. Il a raison, car le Thalmor y reconstruit un géant de métal, mais gardez-le pour vous.
        </p>

        <BookHeading>Le cadeau du contact</BookHeading>
        <p>
          <strong>À Haltevoie,</strong> Celinne a passé ses soirées à traduire une notice écrite par les Dwemers. Elle donne +2 à un seul jet de Savoir dans la ruine. « S’il y a des inscriptions sur les murs, recopiez-les, même les petites. Surtout les petites. » Elle rougit. « Et revenez, bien sûr. J’aurais dû commencer par là. »
        </p>
        <p>
          <strong>À Sentinelle,</strong> Salim a préparé deux mules, des cordes et des vivres. Grâce à ça, le voyage se fera sans aucun jet. Il glisse un sac de dattes dans les bagages, et s’il gardait le dossier du groupe, il l’a caché dessous. « Mangez les dattes en premier, elles supportent mal la montagne. Moi aussi, mes amis, sinon je venais. »
        </p>
        <Autrement titre="Si Nahla remplace le contact">
          <p>
            Elle leur prête son vieux relevé de mines, qui donne +2 à un seul jet de Savoir dans la ruine. Si Salim avait caché le dossier dans son chargement de sel, elle l’en a sorti avant que le Thalmor vienne fouiller, et elle le rend au groupe.
          </p>
        </Autrement>

        <BookHeading>Riven Sloane vient réclamer son dû</BookHeading>
        <p>
          <Pnj slug="riven-sloane">Riven Sloane</Pnj> est un faussaire que le groupe a rencontré à Puits-Maigre, au scénario 3. Jouez cette visite seulement si les personnages lui doivent un service, parce qu’il leur a fabriqué un faux avis de recherche.
        </p>
        <p>
          L’hiver dernier, on l’a payé pour livrer des caisses marquées de trois plumes, sans lui dire qu’elles étaient au Thalmor. Son associé, Tobin, en a ouvert une par curiosité, et on l’a tué pour ça. Depuis, Riven cherche qui a donné l’ordre. Ce soir, il tire une chaise et s’assoit à la table du groupe comme s’il était attendu.
        </p>
        <p>
          « Vous me devez un service. Je ne veux pas d’argent, je veux un nom. Vous avez approché ces gens-là de plus près que moi. Lequel paie les autres ? » Il lisse un pli de la nappe. « Tobin, c’était… enfin, il travaillait avec moi. J’ai promis à sa femme de lui dire qui. »
        </p>
        <p>
          La réponse est Syllandil, l’inquisiteur aux cheveux blancs. Si les joueurs lui demandent ce qu’il fera de ce nom, il répond qu’il n’en sait rien encore, et c’est vrai. S’ils donnent un autre nom, il voit bien qu’ils mentent, et vous faites comme s’ils avaient refusé.
        </p>
        <Choix
          options={[
            {
              quoi: 'Donner le nom de Syllandil',
              prix: 'Attention +1',
              suite: 'Ils ne lui doivent plus rien. Mais Riven va poser des questions beaucoup trop directes en ville, et le Thalmor finit par se demander qui lui a parlé.'
            },
            {
              quoi: 'Refuser',
              prix: 'Avance -1',
              suite: 'Riven veut ce nom plus que tout, alors il va le demander à un homme de l’espion Vaelor. En échange, il lui donne l’heure de leur départ, et les mercenaires partent plus tôt. La dette est réglée quand même.'
            }
          ]}
        />
        <p>
          Si le groupe doit aussi un service à S’rifa, la contrebandière évadée avec eux au scénario 1, elle viendra le réclamer au scénario 8.
        </p>

        <BookHeading>Kesta rend service</BookHeading>
        <p>
          Jouez cette petite scène si le groupe a caché Kesta, la voleuse de l’auberge. Quelqu’un tend la main vers le pain, et elle est là, debout contre la table, sans que personne l’ait vue entrer. Elle pose une feuille devant eux. Syllandil y a décrit chaque personnage pour ses soldats, et elle vient de la voler sur son bureau.
        </p>
        <p>
          Laissez les joueurs demander ce qu’il a écrit sur eux, et inventez une ligne pour chacun. Kesta donne son avis. « Pour toi, il a mis “l’air fatigué”. C’est vrai, remarque. » L’Attention baisse de 1.
        </p>

        <BookHeading>La nuit avant le départ</BookHeading>
        <p>
          Tout le monde monte se coucher. Regardez maintenant le compteur d’Attention.
        </p>
        <p>
          <strong>À 2 ou moins,</strong> Pip, le garçon de courses, vient leur dire au revoir et refuse la pièce qu’on lui tend. « On m’a déjà payé. Un monsieur voulait savoir par quelle porte vous partiez. J’ai dit celle du nord. Alors sortez par le sud et faites le tour. » Grâce à lui, le groupe quitte la ville sans être vu.
        </p>
        <p>
          <strong>De 3 à 5,</strong> un personnage reconnaît sous la fenêtre un homme qu’il a déjà croisé le matin. L’homme lève les yeux vers lui, s’en va sans se presser et va prévenir Vaelor de leur départ.
        </p>
        <p>
          <strong>À 6,</strong> trois soldats du Thalmor habillés comme tout le monde montent l’escalier en pleine nuit et défoncent la porte de la chambre. Ils veulent les feuilles du dossier, ou la copie de la carte si le Thalmor a déjà les feuilles. Si le groupe dort chez Nahla, jouez la même scène dans son arrière-boutique.
        </p>
        <Plan id="act-ii/quiet-work-and-sharp-teeth" cle="chambre" />
        <p>
          Si Celinne avait recopié le dossier au scénario 4, d’autres soldats fouillent sa maison au même moment et emportent sa copie.
        </p>
        <Choix
          titre="Comment finit l’attaque"
          options={[
            {
              quoi: 'Le groupe repousse les soldats',
              suite: 'Il garde ses papiers et il part avant le jour.'
            },
            {
              quoi: 'Le groupe perd le combat',
              prix: 'Avance -1',
              suite: 'Les soldats prennent les papiers. Quelqu’un avait noté le jour du départ dans la marge, et Vaelor presse ses hommes de partir. S’il n’y a pas de papiers à prendre, les soldats emmènent un personnage. Syllandil l’interroge, puis il le relâche le lendemain pour le faire suivre.'
            }
          ]}
        />
        <Autrement titre="Si l’Attention arrive à 6 avant la dernière soirée">
          <p>
            Jouez la même attaque la nuit suivante. Si les soldats prennent les papiers, l’Avance ne baisse pas, parce que le jour du départ n’est pas encore écrit dessus. Le contact se souvient de la carte et le groupe peut continuer.
          </p>
        </Autrement>

        <BookHeading>Le départ</BookHeading>
        <p>Il ne reste plus qu’à partir. Lisez ce texte pour finir la séance.</p>
        <ALire>
          <p>
            Il fait encore nuit et les rues sont vides. Derrière les remparts, une petite femme sèche vous attend, une corde bleue en travers de l’épaule. Sur votre gauche, Masser, la grande lune rouge, touche presque l’horizon. Devant vous, les montagnes sont toutes noires. Quelque part là-haut, il y a une pierre avec un sept dessus, et un trou où trois hommes sont descendus.
          </p>
          <p>
            La femme vous compte du bout du doigt. Puis elle baisse les yeux vers vos pieds et elle y reste un long moment. « Vous n’avez que ça, comme chaussures ? »
          </p>
        </ALire>
        <p>
          C’est <Pnj slug="guide-yara-stonepath">Yara Stonepath</Pnj>, la guide. Laissez les joueurs lui répondre, puis elle se met en marche sans vérifier qu’ils suivent. Le scénario 6 commence le soir même, autour d’un feu, quand il ne reste qu’une demi-journée de marche jusqu’au puits.
        </p>
      </BookSection>

      <BookSection title="Ce qu’il faut noter pour la suite">
        <p>
          Chaque personnage gagne +1 dans une compétence dont il s’est servi pendant ce chapitre.
        </p>
        <p>
          Calculez ensuite l’Avance qui reste. Partez de 4 points, ou de 3 si le groupe n’avait pas entendu la date. Enlevez 1 pour l’auberge, 2 pour le hameau et 2 pour le col, puis les points perdus en chemin. Si vous tombez en dessous de 0, comptez 0. Cochez enfin ce qui s’est passé à votre table.
        </p>
        <Bilan
          lignes={[
            { fait: 'Il reste au moins 2 points d’Avance.', change: 'Trois mercenaires attendront le groupe à la sortie de la ruine.', quand: 'Scénarios 6 et 7' },
            { fait: 'Il reste 1 point d’Avance.', change: 'Les mercenaires seront quatre.', quand: 'Scénarios 6 et 7' },
            { fait: 'Il ne reste plus d’Avance.', change: 'Les mercenaires seront cinq, et des éclaireurs cachés dans les rochers regarderont le groupe descendre dans le puits.', quand: 'Scénarios 6 et 7' },
            { fait: 'Le fermier Odran a donné son coffret.', change: 'Le groupe a la tige d’airain. Elle donne +2 à un seul jet sur un mécanisme de la ruine.', quand: 'Scénario 6' },
            { fait: 'Le groupe a dit à Mira pourquoi les Orsel sont morts.', change: 'Odran et sa famille ont quitté le hameau. Il travaille dans une écurie en ville.' },
            { fait: 'Le hameau est débarrassé des pillards.', change: 'On moissonne enfin. La légate Serena, qui commande l’armée de l’Empire dans la région, l’apprendra et écoutera mieux le groupe.', quand: 'Scénario 8' },
            { fait: 'La voleuse Kesta est cachée, ou elle ment à Syllandil.', change: 'Le Thalmor n’a plus d’espion à l’auberge. Silene Noct, une espionne que le groupe rencontrera plus tard, lui fera plus facilement confiance.', quand: 'Scénario 8' },
            { fait: 'Aucun berger n’est mort au col.', change: 'Un berger attendra le groupe à la sortie de la ruine pour avoir des nouvelles des trois autres, même si personne n’a rien promis. Si le groupe lui dit la vérité, les gens du col l’aideront contre les mercenaires.', quand: 'Scénarios 6 et 7' },
            { fait: 'Un berger est mort à cause du groupe.', change: 'Aucun berger ne viendra leur parler. Si le groupe s’enfuit par la pente de cailloux près de la ruine, ce sera plus difficile.', quand: 'Scénarios 6 et 7' },
            { fait: 'Le Thalmor a reçu la caisse de Ra’zzir ou le coffret d’Odran.', change: 'Vedran Relas, un envoyé de la province de Morrowind, verra cette livraison dans une liste. Il demandera au groupe s’il savait ce que c’était.', quand: 'Scénario 8' },
            { fait: 'Le contact, ou Nahla, a fait son cadeau.', change: 'La notice de Celinne ou le relevé de Nahla donne +2 à un seul jet de Savoir. Avec les mules de Salim, le voyage se fait sans jet.', quand: 'Scénario 6' },
            { fait: 'Les soldats du Thalmor ont pris les papiers.', change: 'Le groupe connaît le chemin par cœur, mais il a perdu ses preuves contre le Thalmor.', quand: 'Scénario 8' }
          ]}
        />
      </BookSection>
    </ScenarioPage>
  )
}
