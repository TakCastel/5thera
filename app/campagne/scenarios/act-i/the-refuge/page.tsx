import type { Metadata } from 'next'
import { Adversaires } from '@/components/Adversaires'
import { ALire } from '@/components/ALire'
import { Bilan } from '@/components/Bilan'
import { BookHeading } from '@/components/BookHeading'
import { BookSection } from '@/components/BookSection'
import { EnJeu } from '@/components/EnJeu'
import { Pnj } from '@/components/Pnj'
import { RuleBox } from '@/components/RuleBox'
import { ScenarioPage } from '@/components/ScenarioPage'

export const metadata: Metadata = { title: 'Refuge au Seau percé' }

export default function Page() {
  return (
    <ScenarioPage id="act-i/the-refuge">
      <BookSection title="L’essentiel">
        <p>
          Les personnages se sont évadés de Fort Brisegrès pendant que le Thalmor l’attaquait. Le Thalmor est le parti de Hauts-Elfes qui gouverne le Domaine aldmeri, le grand ennemi de l’Empire. Il était venu reprendre un dossier qu’on lui avait volé et tuer tous ceux qui avaient pu le lire, si bien qu’il a poursuivi les évadés toute la nuit dans les collines. Au matin, ils arrivent épuisés à Puits-Maigre, un petit village de Lenclume. Ils y trouveront à manger et des soins, mais trois agents du Thalmor déguisés en marchands sont déjà en route pour les y chercher.
        </p>
        <p>
          Ce dossier contient trois feuilles : une liste de pièces de machines, la position d’une ruine et l’ordre de faire taire ceux qui savent. Les personnages l’ont peut-être encore sur eux, ou bien ils l’ont perdu en route. Le scénario fonctionne dans les deux cas, parce qu’une copie de la feuille la plus utile les attend au village.
        </p>
        <p>
          Le groupe a entre deux et trois heures devant lui. Il doit absolument apprendre une chose avant de repartir : le nom d’une personne capable de lire la feuille qui donne la position de la ruine, et la ville où elle habite. Tout le reste est un choix. Chaque demi-heure passée au village permet de se soigner, de s’armer ou de se faire un ami, mais elle rapproche les faux marchands. Les joueurs décident donc s’ils restent pour repartir plus forts ou s’ils s’en vont tôt pour ne pas être vus.
        </p>
        <p>
          Le scénario se termine sur la route, quand les personnages ont choisi entre les villes de Haltevoie et de Sentinelle. C’est aussi la fin de l’acte I.
        </p>
      </BookSection>

      <BookSection title="Un village autour d’un puits">
        <p>
          Puits-Maigre existe parce que les caravanes ont besoin d’eau, et qu’il n’y en a nulle part ailleurs à moins d’une journée de marche. Une soixantaine de personnes y vivent. Le village se trouve en Lenclume, le pays des Rougegardes, qui ont perdu des milliers des leurs pour chasser les armées du Domaine aldmeri. On y déteste donc le Thalmor. On n’y aime pas beaucoup l’Empire non plus, puisqu’il a abandonné la province aux elfes pour obtenir la paix.
        </p>
        <p>
          Cela ne veut pas dire que les habitants vont ouvrir les bras à des évadés. Ils ont déjà vu passer des fugitifs, et ils savent que ceux qui les cherchent arrivent en général peu après. Chaque personne qui aide le groupe a peur pour sa famille ou pour ses voisins. Gardez cette peur en tête quand vous jouez les villageois, car elle explique presque toutes leurs questions.
        </p>
        <p>
          Le village tient dans une seule rue, qui descend d’est en ouest. Les personnages arrivent par le haut, du côté des collines. À l’entrée se dresse un gros rocher, dans lequel on a creusé le sanctuaire de la guérisseuse, sœur Anara. À mi-pente, sur la gauche, on passe devant la forge de Hadring. Tout en bas, la rue s’élargit en une place avec le puits au milieu.
        </p>
        <p>
          L’auberge du Seau percé borde cette place au nord. Derrière elle se trouvent une cour pleine de chariots, une écurie et un corral, c’est-à-dire un enclos pour les bêtes. De l’autre côté du puits, en face de l’auberge, un panneau de bois sert à afficher les annonces. Les routes de Haltevoie et de Sentinelle partent toutes les deux de la place, ainsi qu’une piste qui s’en va vers le sud.
        </p>
        <RuleBox title="Le temps avant les faux marchands" label="Règle">
          <p>
            Dessinez une horloge, c’est-à-dire un cercle découpé en parts qu’on appelle des crans, et posez-la devant les joueurs. Chaque cran représente une demi-heure. Quand tous les crans sont cochés, les trois faux marchands entrent dans le village. Ils ne pouvaient pas arriver plus tôt, parce qu’ils ont dû repasser la frontière avant l’aube, changer de vêtements et revenir à cheval par la route du nord, qui fait un long détour autour des falaises.
          </p>
          <p>
            Le nombre de crans dépend de la Distance, l’avance que le groupe avait sur ses poursuivants à la fin du scénario 2. Dessinez six crans si elle était à 5, cinq crans si elle était à 3 ou 4, et quatre crans si elle était plus basse ou si le groupe a été capturé pendant la nuit.
          </p>
          <p>
            Quatre choses prennent un cran chacune : le repas à l’auberge, une visite à la guérisseuse, une visite à la forge et la recherche d’une mule perdue. Annoncez toujours ce prix avant que les joueurs se décident. S’ils inventent une autre occupation, comptez un cran par demi-heure. Discuter avec le guetteur, s’occuper de l’affiche ou apprendre les deux noms ne coûte rien.
          </p>
          <p>
            Le groupe a le droit de se séparer, et ce qui se fait en même temps ne coûte alors qu’un seul cran. En revanche, seuls les personnages présents profitent d’une visite : celui qui cherche la mule ne mange pas de soupe.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Le guetteur au bout du chemin">
        <p>
          Le groupe descend des collines au lever du jour. Le Thalmor a rappelé ses soldats avant l’aube, parce que les Rougegardes les tueraient s’ils les trouvaient chez eux. Pour la première fois depuis l’attaque du fort, personne ne court derrière les personnages. Laissez-les en profiter un instant, puis montrez-leur qu’on les a remarqués.
        </p>
        <ALire>
          <p>
            Vous sentez le village avant de le voir. Quelqu’un a sorti du pain d’un four, et vous vous rendez compte que vous n’avez rien mangé depuis hier midi. La route contourne un gros rocher et vous découvrez une rue de terre qui descend entre des maisons basses aux murs jaunes. Tout en bas, des femmes attendent leur tour autour d’un puits, une cruche sur la hanche.
          </p>
          <p>
            Une petite fille vous fait bonjour de la main, et sa mère la rattrape par le col. Un volet se ferme, puis celui de la maison d’à côté. Un homme sec, d’une cinquantaine d’années, se lève du banc où il était assis, près d’une cloche accrochée à un poteau. Il prend sa lance et vient se placer au milieu du chemin. Il regarde les marques que les fers ont laissées sur vos poignets, puis il regarde longtemps la route derrière vous.
          </p>
        </ALire>
        <p>
          Cet homme est le <Pnj slug="watchman-keld-orrin">guetteur Keld Orrin</Pnj>. Il a perdu deux frères pendant la guerre contre le Domaine aldmeri, et depuis son retour il surveille cette route. Il se moque de ce que les voyageurs ont fait ailleurs. Il veut seulement savoir s’ils amènent un danger jusqu’à ses voisins. Si certains personnages portent encore leurs fers, dites que c’est eux qu’il regarde, sous les manches tirées trop bas.
        </p>
        <p>
          « Vous venez du fort, là-haut, dit-il. Ne me répondez pas non, il n’y a rien d’autre par là. On a vu l’incendie d’ici, cette nuit. Ma sœur m’a tiré du lit, elle croyait que la forge brûlait. » Il regarde encore la route. « Ce que vous avez fait pour vous retrouver là-bas, c’est votre affaire. Mais est-ce qu’il y a des soldats derrière vous ? »
        </p>
        <p>
          Si les joueurs lui disent la vérité, Keld s’inquiète, pose deux ou trois questions sur ces soldats, puis laisse entrer le groupe. Il n’oubliera pas qu’on l’a prévenu. Quand les faux marchands seront là et que les personnages lui demanderont de les chasser, cette franchise donnera +2 au test s’il en faut un.
        </p>
        <p>
          Ils peuvent aussi lui mentir, par exemple en se faisant passer pour les gardes d’une caravane, ou l’éviter en prenant le sentier du nord, qui contourne les maisons et mène au corral de l’auberge. Keld ne les chassera pas, mais il finira par comprendre qu’on s’est moqué de lui et il ne les quittera plus des yeux. Leurs tests de Furtivité au village deviennent alors plus difficiles (+2 au DD, une seule fois, même s’il a plusieurs raisons de les surveiller).
        </p>

        <BookHeading>Le retour de Fenn</BookHeading>
        <p>
          Au scénario 2, les personnages ont pu trouver dans un buisson d’épines un jeune soldat blessé à la cheville. Il s’appelle Fenn, il a dix-sept ans, il s’était enfui du fort pendant l’attaque, et il est né à Puits-Maigre. Keld l’a vu grandir et lui avait déconseillé de s’engager. L’accueil du groupe dépend donc beaucoup de ce qu’il a fait du garçon.
        </p>
        <p>Si Fenn est avec eux, Keld le reconnaît de loin et baisse sa lance.</p>
        <p>« Ta mère te croit mort, dit-il. Elle a passé la nuit dehors à regarder le fort brûler. »</p>
        <p>« Ce sont eux qui m’ont porté », répond Fenn. Il essaie d’ajouter quelque chose et il se met à pleurer.</p>
        <p>
          « Bon. Viens, on va passer par derrière. Elle est au puits avec les autres, tu ne vas pas la retrouver comme ça devant tout le monde. » Keld fait signe au groupe d’entrer sans poser d’autre question. La mère de Fenn cachera son fils chez elle, puisqu’il est maintenant déserteur, et la nouvelle court de maison en maison. Le premier test de Discours des personnages au village reçoit +2.
        </p>
        <p>
          Si le groupe a abandonné Fenn ou l’a livré aux soldats, Keld pose la question avant de s’écarter : « On a un petit d’ici qui était soldat là-haut. Fenn. Vous ne l’auriez pas vu ? » Laissez les joueurs répondre ce qu’ils veulent. S’ils avouent, Keld ne dit rien pendant un moment, puis il va lui-même parler à la mère. Il les laisse entrer pour qu’ils ne meurent pas de soif, mais il ne leur accordera pas le +2 promis à ceux qui sont francs. S’ils mentent, une femme leur demandera la même chose une heure plus tard, au bord du puits, et ce sera la mère de Fenn.
        </p>
        <p>
          Si le groupe n’a jamais croisé Fenn, Keld pose la même question parce qu’il s’inquiète pour lui. Les joueurs répondent simplement qu’ils ne l’ont pas vu, et il les laisse passer.
        </p>

        <BookHeading>L’histoire de Quintus</BookHeading>
        <p>
          Une autre histoire est arrivée au village avant les personnages. Au scénario 1, un jeune soldat nommé Quintus était coincé sous une poutre dans l’infirmerie en feu. Quand des personnages sont entrés dans cette pièce, des soldats du fort qui fuyaient les ont vus faire. Ils ont raconté ce qu’ils avaient vu à un muletier qu’ils ont croisé sur la route, et ce muletier le répète depuis ce matin au comptoir de l’auberge.
        </p>
        <p>
          Si le groupe a dégagé Quintus, on raconte que des prisonniers sont entrés dans les flammes pour sauver un gamin. Mara-Lys, l’aubergiste, a elle-même un fils. Elle comprendra vite à qui elle a affaire, et elle aidera les personnages sans qu’ils aient besoin de la convaincre.
        </p>
        <p>
          S’ils l’ont laissé sous la poutre, on raconte que des évadés ont regardé brûler un garçon de dix-neuf ans, qui en est mort. Les habitants devinent que ce sont eux. Personne ne va les dénoncer, mais personne ne leur fait plus confiance : chaque service se paie d’avance, avec quelques pièces ou avec une demi-heure de travail, qui coûte un cran de plus.
        </p>
        <p>
          Si le groupe n’est jamais entré dans l’infirmerie, personne ne sait ce que Quintus est devenu et le village n’en parle pas. Le muletier raconte seulement que le fort a brûlé. L’accueil n’en est ni meilleur ni plus mauvais.
        </p>
      </BookSection>

      <BookSection title="Une soupe au Seau percé">
        <p>
          L’auberge est l’endroit où les personnages iront sans doute en premier, parce qu’ils ont faim et parce que la contrebandière S’rifa leur a peut-être donné rendez-vous là. Le repas y prend un cran. Il rend 1d6 de Santé et 2 de Magie à chacun, comme lorsqu’on souffle après un combat. Il décide surtout de la façon dont ils pourront fuir tout à l’heure, car l’auberge possède une sortie secrète et la patronne ne la montre pas à n’importe qui.
        </p>
        <p>
          On entre par la place dans une grande salle de cinq tables, avec un comptoir. Une porte mène à une petite salle au fond, réservée à ceux qui paient. Une trappe y descend à la cave, et la cave se prolonge par un passage qui ressort dans des buissons, derrière le corral, en dehors du village. Seuls la patronne, Keld et quelques vieux clients connaissent ce passage.
        </p>
        <p>
          <Pnj slug="mara-lys">Mara-Lys</Pnj> est une Bretonne solide d’une quarantaine d’années. Son mari, un caravanier, est mort de fièvre peu après leur arrivée ici, et elle élève seule leur garçon, Joss. Elle n’a jamais laissé personne tomber de faim chez elle, donc elle servira les personnages quoi qu’ils disent. Avant de les cacher, elle veut savoir ce que son fils risque.
        </p>
        <p>« Asseyez-vous. Non, pas là, vous allez me mettre de la boue sur le banc. » Elle les compte du doigt. « Vous venez du fort ? »</p>
        <p>« Maman, ils ont du sang », dit Joss.</p>
        <p>
          « Je vois bien qu’ils ont du sang. Va chercher de l’eau. » Elle attend que le garçon soit sorti pour reprendre, un peu plus bas. « Je veux bien vous nourrir. J’ai du pain, et il reste de la soupe d’hier. Mais si des soldats viennent vous prendre ici et que ça tourne mal, mon fils sera au milieu. Alors dites-moi qui vous cherche. »
        </p>
        <p>
          Les joueurs la rassurent avec un test de Discours DD 10 ou avec quelques pièces d’avance. Le test est inutile s’ils ont sauvé Quintus. Elle les installe alors dans la salle du fond, où personne ne les voit, et elle leur montre la trappe. « Si ça tape à la porte, vous descendez et vous tirez le tapis derrière vous. »
        </p>
        <p>
          S’ils n’y arrivent pas, elle leur sert la soupe à la table de la fenêtre, là où toute la place peut les voir. Elle espère qu’ils partiront vite. Elle envoie aussi Joss prévenir Keld, qui se met à les surveiller s’il ne le faisait pas déjà.
        </p>
        <p>
          Trois clients se trouvent dans la grande salle, et chacun aura son importance. Un Khajiit élégant, c’est-à-dire un homme-chat, boit du thé au comptoir. C’est <Pnj slug="caravan-master-razzir">Ra’zzir</Pnj>, le marchand à qui appartiennent les six chariots de la cour. À côté de lui, le muletier raconte l’incendie du fort à qui veut l’entendre. À la table du coin, un Breton d’allure ordinaire lit une lettre. Il s’appelle <Pnj slug="riven-sloane">Riven Sloane</Pnj>, il fabrique de faux papiers, et il ne perd pas un mot de ce que disent les personnages. Si S’rifa est restée en bons termes avec le groupe, ajoutez-la dans un coin de la salle, où elle fait semblant de dormir.
        </p>

        <BookHeading>Deux cents septims pour leur tête</BookHeading>
        <p>
          Ce passage se joue avant la soupe, au moment où le groupe traverse la place pour aller à l’auberge et passe devant le panneau d’affichage. Un avis de recherche y a été cloué au petit matin, avant leur arrivée, et il parle d’eux. Un test de Perception DD 10 permet de remarquer cette feuille plus blanche que les autres avant que les habitants viennent au marché. En cas d’échec, un enfant est déjà en train de la lire à voix haute.
        </p>
        <p>
          C’est la <Pnj slug="justiciar-larethil">justicière Larethil</Pnj> qui l’a fait poser par un cavalier. C’est un homme payé pour cela, et les habitants l’ont pris pour un messager ordinaire. Cette officière du Thalmor commandait l’attaque du fort, puis la poursuite de la nuit. Elle ne peut pas envoyer de soldats elfes en Lenclume en plein jour, alors elle compte sur la pauvreté des gens. L’avis se présente comme la prime d’un particulier qu’on aurait volé, et il ne nomme pas le Thalmor. Il promet deux cents septims, la monnaie de l’Empire, à qui aidera à retrouver des « voleurs et incendiaires ». Pour toucher l’argent, il suffit de laisser un mot à l’auberge, où « des marchands de passage » viendront le prendre. Personne n’a demandé son avis à Mara-Lys, la patronne, qui ignore que son auberge sert de boîte aux lettres.
        </p>
        <p>
          La qualité du portrait dépend de ce qui s’est passé avant. Il est très ressemblant si quelqu’un a pu décrire les personnages de près. C’est le cas si Brolin, le gardien des cachots, a été volé puis abandonné au fort, si Fenn a été laissé aux soldats, si l’espion Elyndor s’est battu avec eux ou les a surpris en train de le voler, ou encore s’ils ont été capturés pendant la nuit. Sinon, l’avis donne seulement leur nombre et parle de vêtements de prisonniers. Larethil elle-même ne les a vus que quelques instants dans la fumée. Quant à Elyndor, s’il a laissé partir le groupe en échange du dossier, il s’est bien gardé de le dire à sa cheffe.
        </p>
        <p>
          L’avis donne aussi leurs vrais noms, sauf si la <Pnj slug="sergeant-dalia-cassia">sergente Dalia Cassia</Pnj> les a inscrits parmi les morts sur le registre du fort, pour les remercier d’avoir porté ses blessés. Si leurs noms sont affichés, ils ne peuvent plus les utiliser au village.
        </p>
        <p>
          Au bas de la feuille, un cachet de cire montre trois plumes autour d’un œil. C’est le même que sur l’étui du dossier. Larethil a pris le seul cachet qu’elle avait sur elle, en pensant que personne ici ne le connaîtrait. Pour les joueurs, c’est une preuve que cet avis vient des gens qui ont attaqué le fort. Conseillez-leur de le garder. Il convaincra Keld tout à l’heure, et la personne qu’ils iront voir en ville, au scénario 4, reconnaîtra elle aussi ce cachet.
        </p>
        <p>
          Les joueurs peuvent d’abord arracher l’avis. Plus personne ne le lira et ils ont la preuve en main. Un enfant les a vus faire, cependant, et l’on se demande bientôt dans tout le village pourquoi ces étrangers ont enlevé une affiche.
        </p>
        <p>
          Ils peuvent aussi n’y pas toucher, pour ne pas attirer l’attention. L’avis reste alors sous les yeux de tout le monde, et le muletier finira par faire le rapprochement.
        </p>
        <p>
          La troisième idée vient de Riven Sloane, le faussaire de la table du coin, quand il entend parler de l’affiche. Il propose d’en écrire une autre, avec la description de gens différents qui seraient partis vers le sud. Il lui faut un quart d’heure, le temps que les personnages finissent leur soupe. En échange, ils lui devront une faveur, et il viendra la réclamer en ville à la fin du scénario 5. Il reste à changer les feuilles sans être vu, avec un test de Vol à la tire DD 12. Si cela réussit, les faux marchands partiront vers le sud chercher des gens qui n’existent pas, et le groupe garde l’original. En cas d’échec, quelqu’un a vu le geste, et il faudra lui donner dix septims pour qu’il n’en parle pas aux faux marchands.
        </p>

        <BookHeading>Le muletier aux poches vides</BookHeading>
        <p>
          Le muletier du comptoir n’est pas un méchant homme. Il doit de l’argent à la moitié des caravaniers de la région, et deux cents septims le tireraient d’affaire. S’il a lu ou entendu l’avis de recherche, il va regarder les étrangers d’un autre œil. Il les reconnaît dès le premier cran si le portrait est ressemblant, et au troisième cran s’il est vague. Si l’avis a disparu avant qu’il le voie, ou s’il n’a lu que le faux de Riven, il ne soupçonne rien.
        </p>
        <p>
          Une fois qu’il a compris, il suit le groupe de loin pour savoir où il se cache. Montrez-le aux joueurs : c’est l’homme du comptoir, il est derrière eux dans la rue, et il fait semblant de resserrer une sangle. Ils peuvent acheter son silence avec dix septims, lui expliquer pour qui il s’apprête à travailler, ou demander à Keld de le garder à l’œil. Il est assez honteux pour céder sans test. S’ils ne s’occupent pas de lui, il dira aux faux marchands dans quel bâtiment les chercher.
        </p>
      </BookSection>

      <BookSection title="De l’aide au village">
        <p>
          Une fois nourris, les personnages ont encore des plaies à soigner et presque rien pour se battre ni pour voyager. Une guérisseuse, un forgeron et un marchand peuvent les aider. Chaque visite prend un cran, et chacun demande quelque chose en retour. Regardez l’horloge avec les joueurs et laissez-les choisir qui va où.
        </p>

        <BookHeading>Le sanctuaire dans le rocher</BookHeading>
        <p>
          Le gros rocher à l’entrée du village abrite une petite pièce fraîche dédiée à Mara, la déesse de la compassion. On y trouve un autel au fond et quatre paillasses, dont deux sont occupées par des caravaniers fiévreux. <Pnj slug="sister-anara">Sœur Anara</Pnj> s’en occupe seule depuis onze jours. C’est une Impériale d’une soixantaine d’années, petite et ronde, qui a soigné des blessés pendant toute la guerre. Elle interdit qu’on sorte une arme chez elle.
        </p>
        <p>
          À chaque visite, elle s’occupe d’un seul personnage. Elle lui rend toute sa Santé ou soigne une Blessure, celle qu’on reçoit en tombant à 0 Santé et qui gêne tous les tests ensuite. En échange, elle demande qu’on lui monte deux seaux d’eau, parce que le puits est à l’autre bout de la rue et que sa hanche la fait souffrir. Pendant qu’elle travaille, elle bavarde. Elle a vu beaucoup de gens sortir de prison et y retourner, et elle finit par poser la question qui l’intéresse.
        </p>
        <p>
          « Vous étiez enfermés, n’est-ce pas ? Ce sont les fers qui font ces marques. Ne bougez pas, ça va piquer. » Elle serre le bandage. « Et maintenant que vous êtes dehors, qu’est-ce que vous allez faire ? Je ne parle pas de ce soir. Je vous demande ce que vous voulez devenir, maintenant que plus personne ne décide pour vous. »
        </p>
        <p>
          Elle attend vraiment la réponse. C’est l’occasion pour chaque joueur présent de dire qui est son personnage. Si l’un d’eux répond honnêtement, même pour avouer qu’il n’en sait rien, elle décide de lui faire confiance et pousse une dalle sous l’autel. Il y a dessous une cachette où six personnes tiennent en se serrant. Le groupe pourra s’y réfugier quand les trois agents du Thalmor déguisés en marchands arriveront au village.
        </p>

        <BookHeading>Les lances sous le charbon</BookHeading>
        <p>
          <Pnj slug="hadring">Hadring</Pnj>, le forgeron, est un grand Nordique aux bras couverts de vieilles brûlures. Il vivait autrefois en Bordeciel avec son frère, qui priait Talos, un dieu dont le Thalmor a fait interdire le culte. Un matin, des soldats elfes ont emmené ce frère et Hadring ne l’a jamais revu. Depuis, il cache une douzaine de lances sous son tas de charbon, pour le jour où les elfes viendraient jusqu’ici.
        </p>
        <p>
          Il fournit une arme et une armure légère à chaque personnage qui passe le voir. Il demande quelques pièces, ou une heure de travail au soufflet de la forge, ce qui prend un cran de plus. Si le groupe a rapporté des collines une cape ou une lame prise à un soldat du Thalmor, il l’accepte comme paiement pour tout le monde et il la cloue au-dessus de sa porte. Il a aussi les outils pour ouvrir les fers de ceux qui en portent encore aux poignets, et il le fait pendant la visite sans rien demander de plus.
        </p>
        <p>
          Hadring peut aussi éclairer un morceau du mystère. La première feuille du dossier est une longue liste de pièces de machines achetées par le Thalmor. Elles ont été fabriquées par les Dwemers, un peuple d’ingénieurs disparu depuis des milliers d’années. Si les personnages lui lisent cette liste, ou s’ils se souviennent des mesures, il s’arrête de travailler.
        </p>
        <p>
          « Relisez la taille des anneaux, demande-t-il. Non, les gros. » Il compte sur ses doigts, puis il recommence. « Des anneaux comme ça, on les met là où une machine se plie et porte du poids. J’ai travaillé dans les mines, j’ai vu de grosses machines. Aucune n’en aurait besoin. Il faudrait qu’elle soit plus grande que… je ne sais pas, moi. Plus grande que votre fort. »
        </p>
        <p>
          Il a raison. Le Thalmor reconstruit le Numidium, un colosse de métal capable d’écraser l’Empire, mais vous êtes seul à le savoir. Les joueurs retiendront qu’on fabrique quelque chose d’immense, et ils ne découvriront le géant qu’au scénario 10. S’ils n’ont ni la liste ni ses mesures, Hadring les équipe quand même et la suite ne change pas.
        </p>

        <BookHeading>Une mule dans la ravine</BookHeading>
        <p>
          Ra’zzir, le marchand khajiit qui boit du thé au comptoir, devrait déjà rouler vers Sentinelle. Il reste au village parce qu’une de ses mules s’est échappée pendant l’orage de la nuit. Elle est tombée dans une ravine à un quart d’heure de marche à l’est, au pied des collines. Il raconte à tout le monde qu’il adore cette bête. En réalité, elle portait ses livres de comptes, où figurent les noms de tous les fugitifs qu’il a aidés à passer, et il ne veut pas que quelqu’un d’autre les trouve.
        </p>
        <p>
          « Ra’zzir voit que vous venez des collines, dit-il en approchant un tabouret. Vous n’auriez pas croisé une mule grise, avec deux sacoches ? Elle s’appelle Perle. Ra’zzir donnerait beaucoup pour la revoir. Et les sacoches aussi, tant qu’à faire. »
        </p>
        <p>
          Perle est vivante, coincée sur un replat à mi-hauteur de la ravine, et de fort mauvaise humeur. Un test de Survie ou d’Athlétisme DD 10 permet de la remonter. Ra’zzir offre alors une place dans ses chariots jusqu’à Sentinelle. Si le groupe préfère l’autre ville, il lui donne de l’eau et des vivres pour la route.
        </p>
        <p>
          Il remercie aussi les personnages avec un renseignement, s’ils lui montrent le cachet aux trois plumes ou s’ils le lui décrivent. Il a vu le même dessin sur des caisses empilées le long des quais de Sentinelle. Le Thalmor fait donc passer ses achats par ce port, au milieu d’une ville où tout le monde le déteste.
        </p>
      </BookSection>

      <BookSection title="Deux noms pour percer le secret">
        <p>
          Cette conversation est la plus importante du scénario, parce que tout l’acte II en dépend. Les personnages savent qu’on veut les tuer à cause d’un dossier, mais ils ne savent ni ce qu’il annonce ni à qui le montrer. Quelqu’un va leur donner deux noms. Ils repartiront aussi avec la feuille qui indique où se trouve l’Airain creux, une ruine à laquelle le Thalmor s’intéresse sans qu’on sache encore pourquoi.
        </p>
        <p>
          Jouez-la dès que le groupe est au calme, dans la salle du fond de l’auberge ou dans le sanctuaire. Elle ne coûte aucun cran. Si l’horloge se remplit avant, elle aura lieu à voix basse dans la cachette, pendant qu’on fouille la rue, ou juste après la fuite, à l’endroit où l’on se retrouve hors du village. Celui qui parle dépend de votre partie. Prenez Ammar, le voleur du dossier, s’il s’est évadé avec le groupe. Sinon, prenez la contrebandière S’rifa, et le faussaire Riven Sloane si les deux manquent.
        </p>

        <BookHeading>Le récit d’Ammar</BookHeading>
        <p>
          <Pnj slug="ammar-al-rihad">Ammar al-Rihad</Pnj> est l’homme qui avait volé le dossier au Thalmor, et que les personnages ont arraché à ses gardiens dans la cour du fort. On lui a bandé les côtes, il a dormi un peu, et il estime qu’il leur doit une explication. Il tenait les écritures d’un négociant de Sentinelle. Pendant un an, il a recopié des factures où des Hauts-Elfes payaient de vieilles pièces dwemers au prix de l’or. Il a fini par voler trois feuilles et les porter à l’Empire. Mais accuser le Thalmor, c’était risquer une nouvelle guerre, alors l’Empire a caché le dossier et enfermé Ammar pour qu’il se taise.
        </p>
        <p>
          « Je croyais qu’ils me remercieraient, dit-il. J’avais mis ma belle veste. » Il secoue la tête et reprend. « Il y a deux personnes à qui je faisais confiance dans mon travail. Je ne les connais que par lettres. Celinne Fairmont est archiviste à Haltevoie, et Salim Jarin est courtier sur le port de Sentinelle. Montrez-leur les trois plumes. Si l’on vous répond qu’on n’a jamais vu ce dessin, partez, c’est qu’on les surveille. Si l’on ferme la porte pour vous parler, vous êtes au bon endroit. »
        </p>

        <BookHeading>Le marché de S’rifa</BookHeading>
        <p>
          Si Ammar est mort au fort ou prisonnier du Thalmor, c’est <Pnj slug="srifa">S’rifa</Pnj> qui prend la parole. Cette contrebandière khajiite s’est évadée du fort avec le groupe. Elle est arrivée au village un peu avant lui, pour vérifier qu’aucun soldat ne l’attendait, et elle fait semblant de dormir dans un coin de l’auberge. Autrefois, elle a transporté des caisses qui portaient les trois plumes. Elle ignorait à qui elles appartenaient, et elle l’a compris cette nuit en voyant qui attaquait le fort.
        </p>
        <p>
          « S’rifa se souvient de deux personnes qui posaient des questions sur ces caisses, dit-elle. Une dame des archives à Haltevoie, Celinne Fairmont. Et un gros monsieur du port de Sentinelle, Salim Jarin. S’ils posaient des questions, c’est qu’ils ne sont pas avec les elfes. » Elle tend la main, la paume ouverte. « S’rifa vous aide, alors vous aiderez S’rifa. Un service, plus tard. Dites oui à voix haute. »
        </p>
        <p>
          Une seule promesse suffit pour tout ce qu’elle donne, y compris si le groupe la lui a déjà faite à la fin du scénario 2. Elle réclamera ce service au scénario 8. Si les joueurs refusent, elle hausse les épaules et s’en va bouder près du puits. Riven Sloane, qui écoutait, vient alors s’asseoir à sa place et donne les mêmes noms.
        </p>

        <BookHeading>Le deuil de Riven Sloane</BookHeading>
        <p>
          Riven Sloane, le faussaire de la table du coin, parle si ni Ammar ni S’rifa ne peuvent le faire, par exemple parce que le groupe a abandonné S’rifa dans sa cellule ou lui a refusé sa promesse. Il ne demande rien en échange, car il a une raison personnelle d’aider les ennemis du Thalmor.
        </p>
        <p>
          « Je peux ? » Il s’assoit déjà. « Le dessin aux trois plumes, sur l’affiche de la place, je le connais. L’hiver dernier, on m’a payé pour livrer à Sentinelle six caisses qui portaient ce cachet, sans regarder dedans. Tobin, qui travaillait avec moi, a regardé quand même. On l’a retrouvé mort. C’est moi qui suis allé le dire à sa femme. » Il plie sa lettre en deux, puis en quatre. « Depuis, je cherche qui nous payait. Et j’ai appris que deux autres personnes cherchaient aussi. »
        </p>
        <p>
          Il donne alors les noms de Celinne Fairmont et de Salim Jarin, avec leur adresse.
        </p>

        <BookHeading>La carte cousue dans la veste</BookHeading>
        <p>
          Vérifiez maintenant si le groupe a toujours le dossier. S’il l’a perdu au fort ou pendant la nuit, il lui faut au moins la deuxième feuille, celle qui donne la position de la ruine. Il en existe une copie, que S’rifa avait faite trois semaines avant l’attaque, juste avant d’être arrêtée. En passant par les gaines du fort pour sa contrebande, elle était tombée sur l’étui du dossier dans la salle des affaires confisquées. Elle avait pris cette feuille pour une carte au trésor et l’avait recopiée, avec le dessin des trois plumes, avant de recoller le cachet. La copie est cousue dans la doublure de sa veste.
        </p>
        <p>
          Si elle ne l’a pas encore donnée au scénario 2, S’rifa l’avoue ici, un peu gênée, même quand c’est Ammar qui vient de donner les noms. Elle la cède contre la promesse de service dont on vient de parler. Si elle était déjà fâchée avec le groupe ou s’il l’a laissée derrière lui, elle est passée au village avant tout le monde et a vendu sa carte deux septims à Riven Sloane. Si elle vient seulement de se fâcher parce que les joueurs lui refusent sa promesse, elle la lui vend au même prix en sortant bouder. Dans tous les cas, Riven a reconnu les trois plumes, et il pose la carte sur la table sans rien réclamer.
        </p>
        <p>
          S’rifa a aussi lu les deux autres feuilles avant de refermer l’étui. Elle peut donc en dire le contenu, ou elle l’a raconté à Riven en lui vendant la sienne. L’une était une interminable liste de pièces de machines, avec des anneaux plus larges que des roues de chariot, livrées à un chantier près d’Alinor, la capitale des Hauts-Elfes. L’autre était un ordre d’un certain Vaelion Sul, qui veut faire taire tous ceux qui ont lu ces comptes.
        </p>
        <p>
          Dites clairement aux joueurs ce que vaut cette copie. Elle suffit pour trouver la ruine, mais elle ne prouve rien contre le Thalmor, puisque n’importe qui aurait pu la dessiner. Un groupe qui a encore les vraies feuilles et leur cachet se fera croire plus facilement.
        </p>

        <BookHeading>Deux villes à l’horizon</BookHeading>
        <p>
          La position de la ruine est écrite dans le langage des arpenteurs, ceux qui mesurent les terres et dessinent les cartes. Aucun personnage ne sait le lire. Celinne et Salim en sont tous les deux capables, donc une seule visite suffit et les joueurs choisissent la ville qui leur plaît. Donnez-leur de quoi décider.
        </p>
        <p>
          <Pnj slug="archivist-celinne-fairmont">Celinne Fairmont</Pnj> vit à Haltevoie, une grande ville de Hauteroche, au nord. Cette province appartient à l’Empire, qui est officiellement en paix avec le Thalmor. Les Hauts-Elfes s’y promènent donc en plein jour et la garde leur obéit. En revanche, Celinne a passé sa vie dans les registres, et elle saura qui d’autre s’intéresse aux Dwemers. C’est Riven Sloane qui connaît la piste pour y aller.
        </p>
        <p>
          <Pnj slug="factor-salim-jarin">Salim Jarin</Pnj> vit à Sentinelle, un grand port de Lenclume, à l’ouest. Le Thalmor n’a pas le droit d’y mettre les pieds et il s’y cache, si bien qu’on ne sait jamais qui travaille pour lui. Salim organise le passage des marchandises entre les caravanes et les bateaux, et il pourra dire par où sont passées les caisses. On s’y rend avec les chariots de Ra’zzir.
        </p>
      </BookSection>

      <BookSection title="Trois cavaliers sur la place">
        <p>
          Jouez cette scène quand tous les crans de l’horloge sont cochés, car c’est le moment où les trois agents du Thalmor déguisés en marchands arrivent pour retrouver les évadés. Si le groupe a quitté le village avant, il aperçoit seulement de loin trois cavaliers qui descendent la rue, et vous pouvez passer à la fin du scénario. Sinon, tout ce qu’il a préparé depuis ce matin va servir maintenant.
        </p>
        <p>
          À la fin du texte à lire, l’un des cavaliers cherche sur le panneau l’avis de recherche que Larethil, leur cheffe, y a fait clouer. Si les joueurs l’ont arraché, il pose le doigt sur la place vide. S’ils l’ont remplacé, il le pose sur le faux écrit par Riven Sloane.
        </p>
        <ALire>
          <p>
            Vous entendez d’abord les chevaux. Ils descendent la rue au pas, sans se presser, et les conversations s’arrêtent l’une après l’autre à mesure qu’ils passent devant les maisons. Trois cavaliers entrent sur la place et mettent pied à terre devant l’auberge. Ils portent de bons manteaux de marchands, à peine poussiéreux.
          </p>
          <p>
            Celui qui marche devant est un Haut-Elfe assez petit, au visage aimable. Il salue les femmes du puits et caresse le cou de son cheval. Pendant ce temps, les deux autres regardent les fenêtres, puis les portes, puis les gens, toujours dans le même ordre. L’un d’eux s’arrête devant le panneau d’affichage. Il cherche parmi les annonces, pose le doigt à un endroit et se retourne vers son chef.
          </p>
        </ALire>
        <p>
          Le chef est l’<Pnj slug="operative-elyndor">agent Elyndor</Pnj>, l’espion qui était venu prendre le dossier dans la salle des casiers du fort, au scénario 1. Les deux autres sont ses éclaireurs. Des marchands elfes sans lien avec le Thalmor passent quelquefois par ici, et il compte là-dessus pour ne pas se faire lyncher. Il s’est porté volontaire. S’il a laissé partir les personnages au fort, il veut les retrouver avant que Larethil l’apprenne. Sinon, il cherche à faire oublier que des prisonniers lui ont échappé. S’il est mort, remplacez-le par un vétéran du Thalmor qui joue beaucoup moins bien la comédie.
        </p>
        <p>
          Ce que veulent ces trois hommes dépend du dossier. Si le groupe l’a encore, ils viennent le reprendre. Si la justicière Larethil l’a déjà récupéré, elle a vu que le cachet avait été décollé puis recollé. Elle les envoie donc trouver la copie et tous ceux qui l’ont lue.
        </p>
        <p>
          Elyndor commence par l’auberge, puisque l’avis de recherche demande d’y laisser un message. Un groupe installé dans la salle du fond entend tout à travers la porte. S’il est assis à la table de la fenêtre, il a vu les cavaliers arriver et il a juste le temps de filer par la cour. S’il se trouve ailleurs dans le village, passez ce dialogue et montrez seulement les trois hommes qui ressortent de l’auberge.
        </p>
        <p>« Nous cherchons des amis, dit-il à Mara-Lys en posant une pièce sur le comptoir. Ils étaient près du fort cette nuit et nous sommes inquiets pour eux. Personne ne vous a laissé un mot pour nous ? »</p>
        <p>« Non, répond l’aubergiste. Et vous, vous êtes marchands ? »</p>
        <p>« Oui, tous les trois. »</p>
        <p>« Qu’est-ce que vous vendez ? Vos sacoches sont vides. »</p>
        <p>Il met un moment à répondre. « Du tissu. Nous avons presque tout vendu. »</p>
        <p>
          Mara-Lys a compris. Elle parle plus fort que d’habitude, pour prévenir ceux qui sont derrière la porte. Les faux marchands éviteront de tirer l’épée au milieu du village, où ils sont trois contre soixante, sauf si les personnages attaquent les premiers. Si le groupe a remplacé l’avis par le faux de Riven, ils le lisent, remontent à cheval et partent par la piste du sud. Il suffit alors de ne pas se montrer. Mais si l’avis n’a pas été remplacé, ou si quelqu’un a vu l’échange et le leur raconte, ils fouillent le village maison par maison, et les joueurs doivent réagir.
        </p>
        <p>
          Si personne ne s’est occupé du muletier qui avait reconnu les personnages, il s’approche d’Elyndor et lui montre du doigt le bâtiment où ils se trouvent. Les trois hommes y vont tout droit, et les joueurs doivent réagir avant qu’ils ouvrent la porte.
        </p>
        <p>
          Le groupe peut se cacher ou s’enfuir, demander au guetteur Keld de chasser les trois hommes, ou les combattre. Voici comment jouer chacune de ces idées.
        </p>

        <BookHeading>Les cachettes de Puits-Maigre</BookHeading>
        <p>
          Le plus simple est de disparaître. Si Mara-Lys a montré sa trappe, le groupe descend à la cave, suit le passage et ressort derrière le corral, hors du village. Aucun test n’est nécessaire. Le muletier ne connaît pas ce passage, donc cela marche même s’il a parlé.
        </p>
        <p>
          Si sœur Anara a montré sa cachette, le groupe peut attendre sous l’autel. Un éclaireur entre, regarde les malades, et la guérisseuse lui demande de tenir une bassine. Il ressort très vite, et les trois hommes finissent par quitter le village. Là non plus, il n’y a pas de test. En revanche, cette cachette n’a pas d’autre sortie. Si le muletier a désigné le sanctuaire, il faut en sortir avant que les éclaireurs arrivent et se glisser entre les maisons.
        </p>
        <p>
          Sans la cave ni la cachette, les personnages doivent quitter le village en passant d’une maison à l’autre. C’est un test de groupe en Furtivité DD 12, que la moitié d’entre eux doit réussir. S’ils échouent, un éclaireur les aperçoit au moment où ils sortent du village et il siffle ses compagnons. Ils peuvent se battre là, derrière le corral, ou courir. S’ils courent, ils s’en tirent, mais les trois hommes les ont vus et rapporteront leur description au Thalmor.
        </p>

        <BookHeading>La cloche de Puits-Maigre</BookHeading>
        <p>
          Les joueurs peuvent aussi demander de l’aide à Keld, le guetteur, qui est revenu près de sa cloche. Il faut lui prouver que ces marchands appartiennent au Thalmor. L’avis de recherche suffit, qu’il soit dans leurs mains ou encore sur le panneau, et il n’y a alors aucun test à faire. Keld connaît le sceau de l’Empire et celui de Sentinelle, et il voit que ces trois plumes ne sont ni l’un ni l’autre. Il voit aussi que l’avis donne rendez-vous à l’auberge, là même où ces trois hommes viennent de demander s’il y avait un mot pour eux. Ce sont donc eux qui l’ont fait poser.
        </p>
        <p>
          Si l’avis a été détruit ou si les joueurs ne l’ont jamais remarqué, ils n’ont que leur parole et doivent réussir un test de Discours DD 12. S’ils échouent, Keld n’est pas assez sûr de lui pour faire courir ce risque à ses voisins. Il leur laisse cinq minutes pour s’en aller, et il ne reste plus au groupe qu’à se cacher, à s’enfuir entre les maisons ou à se battre.
        </p>
        <p>
          Quand Keld est convaincu, il sonne la cloche. Les portes s’ouvrent, et une vingtaine de Rougegardes sortent avec des fourches. Hadring, le forgeron, distribue les douze lances qu’il cachait sous son charbon depuis des années. Elyndor lève les mains et parle de malentendu jusqu’à la sortie du village. Les habitants reconduisent les trois hommes à pied jusqu’à la frontière, et ils gardent les chevaux.
        </p>
        <p>
          Laissez les joueurs savourer ce moment, puis montrez-en le prix. Les trois hommes rentrent vivants chez eux. S’ils ont vu les personnages, ils les décriront. Ils raconteront aussi que Puits-Maigre protège les ennemis du Thalmor, et Keld réunit ses voisins le jour même pour organiser des tours de garde.
        </p>

        <BookHeading>Combat autour du puits</BookHeading>
        <p>
          Un groupe reposé et bien armé peut enfin choisir de se battre. Les habitants rentrent chez eux et ferment leurs volets. Il faut empêcher les ennemis de s’enfuir, car chacun d’eux part dès qu’il a perdu la moitié de sa Santé, pour aller décrire les personnages au Thalmor. Les chevaux sont attachés devant l’auberge, et un joueur malin pensera à les détacher avant de commencer.
        </p>
        <p>
          Si les personnages sont vaincus, l’histoire ne s’arrête pas là. Quand Keld voit des elfes frapper des gens à terre dans son village, il n’a plus besoin de preuve et il sonne la cloche. Les trois hommes s’enfuient devant la foule. Ils ont eu le temps d’emporter le dossier si le groupe l’avait, mais la copie de la carte leur échappe. Elle est encore chez S’rifa ou chez Riven, ou bien pliée en quatre dans une doublure que personne n’a pensé à fouiller. Sœur Anara remet tout le monde debout, et ceux qui sont tombés à 0 Santé repartent avec leur Blessure.
        </p>
      </BookSection>

      <EnJeu
        tests={[
          {
            situation: 'Gagner la confiance de Mara-Lys',
            competence: 'Discours',
            dd: '10 (aucun test si Quintus est sauvé)',
            reussite: 'Elle installe le groupe dans la salle du fond et lui montre la trappe de la cave.',
            echec: 'Elle place le groupe près de la fenêtre et fait prévenir Keld. Il surveille les personnages, et leurs tests de Furtivité au village deviennent plus difficiles (+2 au DD, une seule fois).'
          },
          {
            situation: 'Repérer l’avis de recherche avant les habitants',
            competence: 'Perception',
            dd: 10,
            reussite: 'Le marché n’a pas encore ouvert et le groupe a le temps de choisir quoi faire.',
            echec: 'Un enfant est déjà en train de le lire à voix haute, et le muletier l’entend. Il faudra arracher ou remplacer l’avis devant témoins.'
          },
          {
            situation: 'Échanger l’avis contre un faux',
            competence: 'Vol à la tire',
            dd: 12,
            reussite: 'Personne ne remarque rien, et les faux marchands suivront la mauvaise description vers le sud.',
            echec: 'Le faux est en place, mais quelqu’un a vu le geste. Il se tait si on lui donne dix septims. Sinon, il en parle aux faux marchands, qui restent et fouillent le village.'
          },
          {
            situation: 'Remonter la mule de Ra’zzir',
            competence: 'Survie ou Athlétisme',
            dd: 10,
            reussite: 'La mule et les livres sont saufs. Ra’zzir offre le voyage jusqu’à Sentinelle, ou des vivres pour Haltevoie.',
            echec: 'La mule remonte, mais un livre reste au fond et l’horloge avance d’un cran de plus. Ra’zzir n’emmène le groupe que s’il monte la garde une nuit pendant le voyage.'
          },
          {
            situation: 'Convaincre Keld de chasser les faux marchands',
            competence: 'Discours',
            dd: '12 (aucun test avec l’avis)',
            reussite: 'Keld sonne la cloche, et vingt habitants reconduisent les trois hommes à la frontière.',
            echec: 'Keld n’est pas sûr que ce soient des soldats et refuse d’agir. Il laisse cinq minutes au groupe pour quitter le village.'
          },
          {
            situation: 'Quitter le village sans la cave ni la cachette (test de groupe)',
            competence: 'Furtivité',
            dd: 12,
            reussite: 'Le groupe s’éloigne pendant que les faux marchands fouillent une autre maison.',
            echec: 'Un éclaireur aperçoit les personnages. Ils doivent le combattre avec ses compagnons, ou s’enfuir en laissant partir leur description.'
          }
        ]}
      />

      <Adversaires
        titre="Les trois faux marchands"
        liste={[
          { nom: 'Agent Elyndor, ou un vétéran', sante: 12, garde: 12, attaque: 13, degats: '1d8', note: 'Il fuit par les toits à la moitié de sa Santé, car il tient à rapporter au Thalmor ce qu’il a vu.' },
          { nom: 'Éclaireur déguisé', nombre: '2', sante: 8, garde: 11, attaque: 11, degats: '1d6', note: 'Il cache une dague sous son manteau et fuit à la moitié de sa Santé.' }
        ]}
      />

      <BookSection title="Adieux sous les palmiers">
        <p>
          Quelle que soit la façon dont le groupe a quitté le village, tout le monde se retrouve à un quart d’heure de marche à l’ouest, sous un bouquet de palmiers, entre les deux routes. Ra’zzir y rassemble ses chariots avant le départ. Ses conducteurs ont fini par remonter la mule eux-mêmes si personne ne l’a fait. Riven Sloane, qui servira de guide si l’on part pour Haltevoie, attend un peu plus loin avec son cheval. Gardez un quart d’heure pour cette scène, parce qu’elle termine l’acte I et qu’elle doit dire clairement où en est l’histoire.
        </p>
        <p>
          Si les joueurs n’ont pas encore appris les noms de Celinne Fairmont et de Salim Jarin, les deux personnes capables de lire la position de la ruine, donnez-les ici, avant la lecture. S’ils hésitent entre les deux villes, c’est aussi le moment de se décider.
        </p>
        <ALire>
          <p>
            Il fait déjà chaud. Sous les palmiers, des hommes serrent les dernières sangles et une mule grise refuse d’avancer. Derrière vous, Puits-Maigre a l’air tout petit. On voit la fumée du four, la place, et une silhouette avec une lance qui a repris sa garde en haut de la rue.
          </p>
          <p>
            Plus loin, il y a les collines que vous avez descendues dans le noir. Un filet de fumée monte encore du col, là où se trouvait le fort. Devant vous, deux routes s’éloignent l’une de l’autre entre les pierres. Hier soir encore, vous étiez dans une cellule. Personne ne vous a demandé si vous vouliez continuer ensemble, et pourtant vous êtes tous là, vos sacs à vos pieds, à attendre de savoir de quel côté on part.
          </p>
        </ALire>
        <p>
          Un compagnon résume alors la situation pour tout le monde. Choisissez Ammar, le voleur du dossier, s’il est libre. Sinon, prenez S’rifa la contrebandière, ou Riven Sloane si elle n’est pas là. Adaptez les mots à celui qui parle, mais faites passer chacune de ces idées.
        </p>
        <p>
          « Bon. Reprenons dans l’ordre, sinon on va s’y perdre. Le Thalmor a brûlé tout un fort pour trois feuilles de papier. Elles disent qu’il achète des pièces de machines partout, et qu’il construit quelque chose près d’Alinor. On ne sait pas quoi. Elles disent aussi qu’il s’intéresse à une ruine, l’Airain creux. On ne sait pas pourquoi. Et il y a un homme, Vaelion Sul, qui veut la mort de tous ceux qui ont lu ça. »
        </p>
        <p>
          On lui demandera sûrement s’il ne vaudrait pas mieux se cacher. « Vous cacher où ? L’Empire était au courant, et il a préféré enfermer celui qui l’avait prévenu. Tant que ce secret tient, ils vous chercheront. Le seul moyen que ça s’arrête, c’est de comprendre ce qu’ils préparent. » Si personne dans le groupe ne sait pourquoi Ammar était enfermé, remplacez la phrase sur l’Empire par celle-ci : « L’Empire ne croira jamais des évadés qui n’ont rien pour prouver ce qu’ils racontent. »
        </p>
        <p>
          Il montre ensuite la feuille de la ruine. « Vous avez l’endroit, là, sur ce papier. Seulement personne ici ne sait le lire. »
        </p>
        <p>
          Si le groupe a choisi Haltevoie, il conclut ainsi : « Celinne Fairmont saura. Elle travaille aux archives. Vous trouvez cette dame, elle vous dit où est la ruine, et vous saurez ce que le Thalmor cherche là-bas. »
        </p>
        <p>
          S’il a choisi Sentinelle : « Salim Jarin saura. Il est courtier sur le port. Vous trouvez cet homme, il vous dit où est la ruine, et vous saurez ce que le Thalmor cherche là-bas. »
        </p>

        <BookHeading>La moitié d’un bâtonnet d’os</BookHeading>
        <p>
          Si Ammar, l’homme qui avait volé le dossier, est arrivé au village avec le groupe, c’est ici qu’il le quitte. Trop d’agents du Thalmor connaissent son visage et il les ferait arrêter aux portes de la ville. Ra’zzir le cache sous ses tapis et le déposera avant Sentinelle, chez des cousins qui tiennent une halte de caravanes. Il ne le fait pas seulement par bonté : ses livres de comptes ont pris l’eau, et Ammar sait tenir des registres. Si le groupe voyage dans le même convoi, jouez quand même les adieux ici, puisque vous ne jouerez pas la route.
        </p>
        <p>
          « Je ne sais pas ce qu’on dit dans ces cas-là, commence-t-il. Vous n’étiez pas obligés de venir me chercher, au fort. » Il sort de sa manche la moitié d’un petit bâtonnet d’os fendu dans la longueur et la donne au personnage le plus proche. « Les caravaniers font ça pour se reconnaître. La personne que vous allez voir en ville a l’autre moitié, je la lui avais envoyée avec ma première lettre. Si les deux morceaux s’emboîtent, elle saura que vous venez de ma part. »
        </p>
        <p>
          Si Ammar a été emmené par le Thalmor ou s’il est mort au fort, le groupe a déjà ce bâtonnet, puisqu’il le leur a lancé avant de disparaître. Celui qui a donné les deux noms reconnaît l’objet et explique à quoi il sert. Dans les deux cas, l’autre moitié se trouve chez le contact de la ville choisie, et la montrer donnera +2 au premier test de Discours avec lui.
        </p>
        <p>
          S’rifa, la contrebandière khajiite, si elle est restée en bons termes avec le groupe, ne part avec personne. Elle a des affaires à reprendre après des semaines de prison. « Vous avez pris de l’eau ? demande-t-elle. Prenez-en plus. Non, plus que ça. » Elle finit par remplir une gourde elle-même, puis elle serre tout le monde dans ses bras, ce qui ne lui ressemble pas. Choisissez un petit objet appartenant à un personnage et notez-le sans rien dire. Elle vient de le lui voler, et elle le rendra au scénario 15.
        </p>

        <BookHeading>Dix jours sur la route</BookHeading>
        <p>
          Il faut une dizaine de jours pour atteindre l’une ou l’autre ville. Racontez ce voyage en quelques phrases. Les personnages dorment à l’abri et arrivent avec toute leur Santé et toute leur Magie. Ceux qui ont encore une Blessure ont eu dix nuits pour la faire soigner, donc considérez qu’elle est guérie.
        </p>
        <p>
          Vers Sentinelle, le groupe voyage dans les chariots de Ra’zzir. Le trajet est offert à ceux qui ont ramené la mule. Les autres paient leur place en montant la garde chaque nuit et en déchargeant les marchandises. Vers Haltevoie, Riven Sloane les guide par une piste qu’il connaît et leur fabrique de faux papiers en chemin. Ces papiers donneront +2 en Discours devant les gens de la ville. Il les quittera avant les portes.
        </p>
        <p>
          Si la sergente Dalia Cassia les a déclarés morts sur le registre du fort, pour les remercier d’avoir porté ses blessés, un messager à cheval les rattrape au bout d’une semaine. Dalia se doutait qu’ils passeraient par le seul point d’eau de la région, et Keld a indiqué leur route. Elle leur écrit ceci : « Vous êtes toujours morts sur mon registre, comme promis. On nous a ordonné de dire que le fort avait brûlé par accident. Un homme du Conseil des Anciens est venu vérifier la liste des prisonniers. Il cherchait un nom qui n’y était pas. Faites attention à vous. »
        </p>
        <p>
          Le Conseil des Anciens gouverne l’Empire avec l’empereur. L’homme dont parle Dalia travaille pour le conseiller Daro, celui qui avait fait enfermer Ammar en secret, et c’est Ammar qu’il cherchait. Les joueurs ne connaissent le nom de Daro que s’ils ont lu la lettre du Conseil dans le bureau du capitaine Varo, au scénario 1. Ils comprennent en tout cas que quelqu’un de haut placé, dans leur propre camp, a peur de ce dossier. Ils rencontreront ce conseiller au scénario 8.
        </p>
        <p>
          Le scénario 4 commence dix jours plus tard, dans la file d’attente devant la porte de la ville choisie.
        </p>
      </BookSection>

      <BookSection title="Ce qu’ils emportent de Puits-Maigre">
        <p>
          L’acte I est fini. Avant de ranger, assurez-vous que chaque joueur peut répondre à ces questions. Que sait le groupe ? Le Thalmor construit en secret quelque chose d’énorme près d’Alinor et s’intéresse à une ruine appelée l’Airain creux. Que cherche-t-il ? Il veut savoir où est cette ruine et ce qu’on espère y trouver. Pourquoi va-t-il en ville ? Celinne Fairmont ou Salim Jarin sait lire la feuille qui donne la position.
        </p>
        <p>
          Chaque personnage gagne +1 dans une compétence qu’il a utilisée quand quelque chose était en jeu, et un autre +1 pour la fin de l’acte. Gardez ensuite les lignes de cette liste qui correspondent à votre partie.
        </p>
        <Bilan
          lignes={[
            {
              fait: 'Le groupe part pour Haltevoie.',
              change: 'Il va voir l’archiviste Celinne Fairmont, dans une ville où le Thalmor circule librement. Les faux papiers de Riven Sloane donnent +2 en Discours face aux gens de la ville.',
              quand: 'Scénario 4'
            },
            {
              fait: 'Le groupe part pour Sentinelle.',
              change: 'Il va voir le courtier Salim Jarin, dans un port où le Thalmor se cache. S’il a parlé des trois plumes à Ra’zzir après avoir ramené sa mule, il sait déjà que des caisses au même cachet passent par les quais.',
              quand: 'Scénario 4'
            },
            {
              fait: 'Le groupe a encore les trois feuilles du dossier.',
              change: 'Il pourra prouver ce qu’il raconte à ses futurs alliés. Le Thalmor continue de le chercher pour les reprendre.',
              quand: 'Acte II'
            },
            {
              fait: 'Le groupe n’a que la copie faite par S’rifa.',
              change: 'Elle suffit pour trouver la ruine, mais elle ne prouve rien. Le Thalmor a vu que le cachet avait été recollé et cherche ceux qui ont lu les papiers.',
              quand: 'Acte II'
            },
            {
              fait: 'Le groupe a gardé l’avis de recherche.',
              change: 'Il porte les trois plumes, le même cachet que le dossier. Il aidera à convaincre le contact, surtout si le groupe n’a plus l’étui.',
              quand: 'Scénario 4'
            },
            {
              fait: 'Le portrait était ressemblant, ou un faux marchand qui a vu les personnages est rentré vivant.',
              change: 'Le Thalmor a une bonne description d’eux. Ils commencent l’acte II avec 1 point d’Attention, la jauge qui mesure ce que l’ennemi sait du groupe. Comptez un seul point, même si les deux choses sont arrivées.',
              quand: 'Scénario 4'
            },
            {
              fait: 'Les faux marchands n’ont vu personne et l’avis était vague.',
              change: 'Le Thalmor ne sait pas à quoi ressemblent les évadés. Ils commencent l’acte II avec 0 point d’Attention.',
              quand: 'Scénario 4'
            },
            {
              fait: 'Riven Sloane a écrit le faux avis.',
              change: 'Le groupe lui doit une faveur. Il viendra demander le nom de celui qui payait pour les caisses aux trois plumes, parce que son associé Tobin est mort d’avoir regardé dedans.',
              quand: 'Fin du scénario 5'
            },
            {
              fait: 'Le groupe a promis un service à S’rifa.',
              change: 'La contrebandière demandera qu’on fasse disparaître la feuille d’arrestation qui porte son nom. Elle ne réclame qu’un service, même si elle a donné la carte et les deux noms.',
              quand: 'Scénario 8'
            },
            {
              fait: 'Ammar est parti avec Ra’zzir.',
              change: 'Il est à l’abri et tient les comptes d’une halte de caravanes. Le groupe aura de ses nouvelles et le reverra à la fin de la campagne.',
              quand: 'Scénarios 5 et 15'
            },
            {
              fait: 'Keld a sonné la cloche, ou l’on s’est battu sur la place.',
              change: 'Le Thalmor sait que Puits-Maigre a aidé les évadés et voudra se venger. Les tours de garde de Keld et les lances de Hadring permettront au village de tenir. Le groupe l’apprendra par une lettre.',
              quand: 'Scénario 15'
            }
          ]}
        />
      </BookSection>
    </ScenarioPage>
  )
}
