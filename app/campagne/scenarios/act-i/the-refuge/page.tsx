import type { Metadata } from 'next'
import { Adversaires } from '@/components/Adversaires'
import { ALire } from '@/components/ALire'
import { BookHeading } from '@/components/BookHeading'
import { BookSection } from '@/components/BookSection'
import { EnJeu } from '@/components/EnJeu'
import { Pnj } from '@/components/Pnj'
import { RuleBox } from '@/components/RuleBox'
import { ScenarioPage } from '@/components/ScenarioPage'

export const metadata: Metadata = { title: 'Le Maigre Refuge' }

export default function Page() {
  return (
    <ScenarioPage id="act-i/the-refuge">
      <BookSection title="Une rue autour d’un puits">
        <p>
          Puits-Maigre existe parce que les caravanes ont besoin d’eau. Il y a un puits, une rue qui y descend, une soixantaine d’habitants, et rien d’autre à une journée de marche. Le village se trouve du côté de Lenclume. On y a perdu des pères et des fils pendant la guerre et l’on y déteste le Thalmor. On n’y attend pas grand-chose de l’Empire, qui a abandonné la province pour obtenir la paix. Les gens d’ici sont pourtant prudents. Ils ont vu passer beaucoup de fugitifs, et ils savent que ceux qui les cherchent arrivent en général peu après.
        </p>
        <p>
          Les personnages y entrent au petit matin, sales, épuisés et déjà recherchés. Trois éclaireurs du Thalmor les suivent, déguisés en marchands, avec trois heures de retard dans le meilleur des cas. D’ici là, le groupe doit se soigner, retrouver un peu d’équipement, comprendre ce que vaut le dossier et savoir où aller. Tout cela se trouve dans le village. Mais chaque habitant qui les aide prend un risque, et la plupart voudront être sûrs que les ennuis repartiront en même temps qu’eux.
        </p>
        <p>
          Après deux scénarios passés à courir, celui-ci repose sur des rencontres. Cochez l’horloge devant tout le monde à la fin de chaque visite, pour que les joueurs sachent ce que leur coûte une conversation.
        </p>
        <RuleBox title="Trois heures au mieux" label="Règle">
          <p>
            Dessinez une horloge et montrez-la aux joueurs. Elle compte six demi-heures, ou cinq, ou quatre, selon la Distance à la fin du scénario 2. Chaque visite et chaque affaire à régler en prend une. Le groupe a le droit de se séparer, et ce qui se fait en même temps ne coûte alors qu’un seul cran. Quand il n’en reste plus, les trois marchands entrent dans le village.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="La route du matin">
        <ALire>
          <p>
            Vous sentez le village avant de le voir. Du pain, d’abord, et vous vous rendez compte que vous n’avez rien mangé depuis hier midi. Puis une odeur de bête mouillée et de cendre froide. La route tourne autour d’un gros rocher et vous y êtes : une rue de terre, des maisons basses aux murs jaunes, et un puits tout en bas avec des femmes qui attendent leur tour, une cruche sur la hanche.
          </p>
          <p>
            On vous a vus. Un volet se ferme, puis celui de la maison d’à côté. Un palefrenier qui sortait du foin s’est arrêté, la fourche en l’air. Il regarde vos vêtements, il regarde vos poignets, et ensuite il regarde longtemps la route par laquelle vous êtes arrivés. Une petite fille vous fait bonjour de la main et sa mère la rattrape par le col.
          </p>
        </ALire>
        <p>
          Le <Pnj slug="watchman-keld-orrin">guetteur Keld Orrin</Pnj> les attend au début de la rue. C’est un Rougegarde d’une cinquantaine d’années, sec et lent, qui surveille cette route depuis si longtemps qu’il reconnaît la plupart des voyageurs à leur façon de marcher. Il tient sa lance en travers, sans menacer personne.
        </p>
        <p>
          « Vous venez du col, dit-il. Ne me répondez pas non, il n’y a que le col par là. » Il laisse passer un moment. « On a vu la lueur d’ici, cette nuit. Ma sœur m’a tiré du lit, elle croyait que ça brûlait chez Hadring. » Il regarde encore la route. « Ce que vous avez fait là-haut, c’est votre affaire. Est-ce qu’il y a quelqu’un derrière vous ? »
        </p>
        <p>
          Les joueurs peuvent lui dire la vérité, se faire passer pour les gardes d’une caravane, ou l’éviter en contournant par le corral. La vérité l’inquiète, il pose deux ou trois questions, puis il les laisse entrer, et il se souviendra de leur franchise quand les marchands arriveront. S’il découvre un mensonge, il ne les chassera pas mais il ne les quittera plus des yeux. Cette rencontre ne prend pas de temps sur l’horloge.
        </p>
        <p>
          Si Fenn est avec eux, tout change. Keld a appris à ce garçon à lancer des pierres. Il voit la tunique, la cheville bandée, et il baisse sa lance. </p> <p>« Ta mère te croit au fort », dit-il.</p> <p>« J’y étais », répond Fenn. Il essaie d’ajouter quelque chose et il se met à pleurer.</p> <p>« Bon. Viens. Viens, on va passer par derrière, elle est au puits. » Keld fait signe aux autres d’avancer. Le premier test de Discours du groupe dans le village reçoit +2.
        </p>
        <p>
          Au contraire, si les personnages ont enjambé Quintus dans l’infirmerie en feu, l’histoire est arrivée avant eux. Un muletier a croisé pendant la nuit des soldats en fuite, qui la lui ont racontée, et il la répète au comptoir de l’auberge. Il ne sait pas encore de qui il parle.
        </p>
      </BookSection>

      <BookSection title="Au Seau percé">
        <p>
          L’auberge est la plus grande maison de la rue. On y trouve cinq tables, une salle au fond pour ceux qui paient, et une cave dont la trappe débouche derrière le corral, ce que presque personne ne sait. <Pnj slug="mara-lys">Mara-Lys</Pnj>, la patronne, est une Bretonne solide d’une quarantaine d’années. Elle est arrivée ici avec un mari caravanier, elle y est restée sans lui, et elle élève son fils Joss entre la cuisine et l’écurie.
        </p>
        <p>
          Elle leur donnera à manger quoi qu’ils disent, car elle n’a jamais laissé quelqu’un tomber de faim chez elle. Il lui reste à décider où elle les installe. Voici à peu près comment cela commence, si vous voulez un exemple.
        </p>
        <p>« Asseyez-vous. Non, pas là, vous allez me mettre de la boue sur le banc. Là. » Elle les compte. « Vous venez du fort ? »</p>
        <p>« Maman, ils ont du sang », dit Joss.</p>
        <p>« Je vois bien qu’ils ont du sang. Va chercher de l’eau. » Le garçon ne bouge pas. « Joss. De l’eau. » Elle attend qu’il soit sorti pour reprendre, un peu plus bas. « Moi, je veux bien vous servir. J’ai du pain, il reste de la soupe d’hier. Mais si des gens viennent vous chercher ici, c’est lui qui sera dans la salle. Alors dites-moi ce qui se passe. »</p>
        <p>
          Avec un test de Discours DD 10, ou une avance en pièces, elle leur ouvre la salle du fond et leur montre la trappe de la cave. Si le groupe ne la convainc pas, elle les place à la table près de la fenêtre et envoie son fils prévenir Keld. Avant la fin du repas, tout le village connaît leurs visages. De toute façon, ce repas au calme vaut un souffle et rend 1d6 de Santé et 2 de Magie à chacun.
        </p>
        <p>
          Deux autres personnes importantes se trouvent dans la salle. Au comptoir, un Khajiit élégant et poussiéreux boit du thé en examinant leurs armes. C’est <Pnj slug="caravan-master-razzir">Ra’zzir</Pnj>, le maître des six chariots qui encombrent la cour. À la table du coin, un Breton très ordinaire lit une lettre et paraît ne s’intéresser à rien. Il s’appelle <Pnj slug="riven-sloane">Riven Sloane</Pnj>, il fabrique des faux papiers, et il a écouté tout ce qu’ils ont dit.
        </p>

        <BookHeading>La feuille près du puits</BookHeading>
        <p>
          En face du puits se dresse un panneau où l’on affiche les départs de caravanes et les bêtes perdues. Chacun y passe le matin. Un test de Perception DD 10 permet aux personnages de repérer avant l’ouverture du marché une feuille plus blanche que les autres, dont l’encre brille encore.
        </p>
        <p>
          C’est l’avis de recherche. Un cavalier l’a cloué avant l’aube. Il promet deux cents septims pour des « voleurs et incendiaires », avec un mot à laisser à l’auberge pour toucher la prime. Si <Pnj slug="warden-brolin">Brolin</Pnj> a parlé, la description est très ressemblante. Si la <Pnj slug="sergeant-dalia-cassia">sergente Dalia Cassia</Pnj> a tenu sa promesse et les a comptés parmi les morts, l’avis ne donne aucun nom. Dans un coin, un cachet de cire montre trois plumes autour d’un œil. C’est le même que sur le dossier.
        </p>
        <p>
          Aucun officier n’a signé. Keld le fera remarquer si on l’amène devant la feuille : il connaît le sceau de la Légion et celui des gens de Sentinelle, et il n’a jamais vu celui-ci. C’est une information utile, qu’il vaut mieux garder pour plus tard.
        </p>
        <p>
          Les joueurs auront sans doute l’une de ces trois idées, et elles se valent. Ils peuvent arracher l’avis. Le danger immédiat disparaît et ils ont une preuve en main, mais un gamin les a vus et l’on commence à poser des questions. Ils peuvent aussi le laisser en place pour ne pas attirer l’attention, ce qui marche jusqu’au troisième cran écoulé. À ce moment-là, un muletier couvert de dettes fait le rapprochement et se met à les suivre.
        </p>
        <p>
          Ils peuvent enfin remplacer l’avis par un faux. Riven Sloane en écrit un très convaincant en un quart d’heure et demande une faveur en échange. Il restera à faire l’échange sans témoin (Vol à la tire DD 12). Les éclaireurs chercheront alors de mauvaises personnes pendant une journée entière, et le groupe garde l’original.
        </p>
      </BookSection>

      <BookSection title="Ce qu’on peut trouver au village">
        <p>
          Trois habitants peuvent vraiment aider les personnages. Chaque visite prend un cran, et chacun demande quelque chose en retour.
        </p>

        <BookHeading>Chez sœur Anara</BookHeading>
        <p>
          Le sanctuaire de Mara est une petite pièce fraîche creusée au bout de la rue, avec un autel et quatre paillasses. Deux caravaniers fiévreux occupent les premières. <Pnj slug="sister-anara">Sœur Anara</Pnj> s’en occupe seule depuis onze jours. C’est une Impériale d’une soixantaine d’années, petite et ronde, qui a perdu l’habitude de s’asseoir. Elle interdit qu’on sorte une arme chez elle.
        </p>
        <p>
          Elle rend toute sa Santé à un personnage, ou soigne une Blessure. Elle voudrait en échange qu’on lui rapporte de l’eau, parce que le puits est loin quand on porte deux seaux. Pendant qu’elle travaille, elle bavarde, puis elle finit par poser la question qui l’intéresse.
        </p>
        <p>
          « Vous étiez en prison, n’est-ce pas ? Ce sont les fers qui font ces marques. Ne bougez pas, ça va piquer. » Elle serre le bandage. « Et maintenant, qu’est-ce que vous allez faire ? Je ne parle pas de ce soir. Je veux dire, vous voulez être qui, maintenant que plus personne ne vous garde ? »
        </p>
        <p>
          Elle attend vraiment la réponse, en rinçant son linge. À ceux qui répondent honnêtement, y compris pour dire qu’ils n’en savent rien, elle montre la cachette qui se trouve sous l’autel.
        </p>

        <BookHeading>À la forge</BookHeading>
        <p>
          <Pnj slug="hadring">Hadring</Pnj>, le forgeron, est un grand Nordique aux bras couverts de vieilles brûlures. Il a quitté Bordeciel après l’arrestation de son frère, que le Thalmor a emmené parce qu’il priait Talos, et il cache toujours une douzaine de lances sous son tas de charbon. Il peut donner à chaque personnage une arme et une armure légère, contre des pièces ou contre une heure passée au soufflet. Si on lui apporte une cape ou une lame elfique, il ne voudra rien d’autre.
        </p>
        <p>
          Il n’est pas bavard. Lisez-lui pourtant la liste d’achats, le premier feuillet du dossier, et il s’arrête de travailler. « Relisez les tailles, demande-t-il. Non, les anneaux. Combien de pouces ? » Il compte sur ses doigts, il recommence. « Ça, c’est pour porter du poids. Beaucoup de poids. Je n’ai jamais vu une machine qui en aurait besoin, et j’ai travaillé dans les mines. Il faudrait que ce soit plus grand que… je ne sais pas, moi. Plus grand que le fort. »
        </p>

        <BookHeading>La mule de Ra’zzir</BookHeading>
        <p>
          Ra’zzir devrait déjà être parti pour Sentinelle. Mais une de ses mules est tombée dans la ravine pendant l’orage, avec ses livres de comptes sur le dos, et il refuse de s’en aller sans eux. Il explique à qui veut l’entendre que c’est à cause de la mule, à laquelle il est très attaché. C’est surtout que ses livres contiennent des noms.
        </p>
        <p>
          « Ra’zzir voit que vous avez beaucoup marché, dit-il en approchant un tabouret. Il n’est pas curieux. Il se demande seulement si vous avez croisé, sur votre chemin, une mule grise. Très douce. Elle répond au nom de Perle. »
        </p>
        <p>
          La bête est vivante, coincée sur un replat, et de fort mauvaise humeur. Il faut un test de Survie ou d’Athlétisme DD 10 pour la remonter. Ra’zzir offrira le voyage à ceux qui la ramènent. Il leur racontera aussi une chose qu’il garde d’habitude pour ses amis : il a vu le même cachet, avec les trois plumes, sur des caisses empilées le long des quais de Sentinelle.
        </p>
      </BookSection>

      <BookSection title="Les deux noms">
        <p>
          Cette conversation doit absolument avoir lieu avant la fin du scénario, puisqu’elle ouvre l’acte II. Placez-la quand vous voulez, dans la salle du fond, à l’écurie ou sous l’autel d’Anara. Celui qui parle dépend de ce qui s’est passé au fort.
        </p>
        <p>
          Si <Pnj slug="ammar-al-rihad">Ammar</Pnj> est avec le groupe, il a dormi une heure, on lui a bandé les côtes, et il se décide à tout raconter. Il tenait les écritures d’un négociant de Sentinelle. Pendant un an, il a noté des achats de ferraille dwemer payés au prix de l’or, puis il a volé les ordres qui allaient avec et les a portés à l’Empire. On lui a pris ses papiers et on l’a enfermé à Brisegrès sans l’inscrire, pour ne pas avoir à s’en servir.
        </p>
        <p>
          « Je croyais qu’ils me remercieraient, dit-il. J’avais mis ma belle veste. » Il s’arrête, il cherche où il en était. « Je connais deux personnes. Je ne les connais pas bien, je leur ai surtout écrit. Montrez-leur le cachet, et regardez leur tête. Si elles vous disent qu’elles n’ont jamais vu ça, remerciez et allez-vous-en, c’est qu’elles ont peur ou qu’on les surveille. Si elles ferment la porte pour vous parler, restez. »
        </p>
        <p>
          Si Ammar est mort ou prisonnier, c’est <Pnj slug="srifa">S’rifa</Pnj> qui prend la suite. Le groupe la retrouve à l’auberge, endormie dans un coin, ou faisant semblant de l’être. Elle a déjà transporté des caisses qui portaient ce cachet et elle sait à qui il fait dresser l’oreille. Elle donne les noms contre une faveur. Si elle a encore le feuillet de la ruine, elle le rend en même temps, un peu gênée.
        </p>
        <p>
          Et si S’rifa n’est plus là, ou si le groupe l’a trahie, Riven Sloane replie sa lettre et vient s’asseoir à leur table. « Je peux ? » Il s’assoit déjà. « Ces plumes, j’en ai livré six caisses à Sentinelle, l’hiver dernier. On m’avait dit de ne pas regarder dedans. J’ai un gars qui a regardé quand même. Il s’appelait Tobin, il avait une femme à Haltevoie. C’est moi qui suis allé lui dire. » Il se tait un moment. « Je voudrais bien savoir qui payait. Vous aussi, je suppose. »
        </p>
        <p>
          Dans tous les cas, on leur donne deux noms et c’est à eux de choisir leur route. <Pnj slug="archivist-celinne-fairmont">Celinne Fairmont</Pnj> est archiviste à Haltevoie. Elle saura lire les repères de la ruine et dire qui d’autre a demandé à les voir. <Pnj slug="factor-salim-jarin">Salim Jarin</Pnj> est courtier sur le port de Sentinelle, et il sait par quels entrepôts passent les caisses. Si le feuillet de la ruine a été perdu, celui qui parle en a gardé une copie. Enfin, le personnage qui porte la taille d’os d’Ammar aura +2 à son premier test de Discours face au contact, quel qu’il soit.
        </p>
      </BookSection>

      <BookSection title="Trois marchands de passage">
        <p>
          Quand l’horloge est pleine, trois hommes descendent de cheval devant le Seau percé. Ils ont de bons manteaux, des sacoches presque vides, et ils offrent une tournée à toute la salle. Leur chef est l’<Pnj slug="operative-elyndor">agent Elyndor</Pnj>, s’il a survécu au fort, ou un vétéran qui joue moins bien la comédie.
        </p>
        <p>« Nous cherchons des amis, dit-il à Mara-Lys en posant une pièce sur le comptoir. Ils ont dû passer ce matin. Nous étions inquiets, avec cet incendie. »</p>
        <p>« Il passe du monde », répond-elle.</p>
        <p>« Bien sûr. Ceux-là devaient être à pied. »</p>
        <p>« Vous leur vendez quoi, à vos amis ? »</p>
        <p>« Pardon ? »</p>
        <p>« Vous êtes marchands. Qu’est-ce que vous vendez ? »</p>
        <p>Il met un moment à répondre. « Du tissu, dit-il. Du tissu, principalement. »</p>
        <p>
          Ils éviteront de tirer l’épée au milieu du village, où ils sont trois contre soixante, sauf si les personnages commencent. S’ils tombent sur le faux avis, ils partiront vers le sud en suivant la mauvaise description, à condition qu’Elyndor n’aperçoive pas lui-même un visage qu’il connaît.
        </p>
        <p>
          Le plus simple est de s’en aller, avant ou pendant leur visite. La cave de Mara-Lys et la cachette d’Anara permettent de disparaître sans aucun test. Sans l’une ou l’autre, il faut un test de Furtivité DD 12 pour tout le groupe.
        </p>
        <p>
          Les joueurs peuvent aussi retourner le village contre ces hommes. Si Keld apprend que le Thalmor est chez lui, il ira sonner la cloche, et une vingtaine de Rougegardes armés de fourches raccompagneront les marchands jusqu’à la frontière. L’avis arraché suffit à le convaincre, avec ce sceau que personne ne connaît ; sinon, il faut un test de Discours DD 12. Les joueurs vont savourer ce moment. Puits-Maigre vient pourtant de se faire un ennemi, et Keld, qui le sait, réunira ses voisins le soir même pour décider qui montera la garde.
        </p>
        <p>
          Reste le combat, qu’un groupe reposé peut gagner. Il faudra n’en laisser partir aucun : si un seul éclaireur s’échappe, leur signalement arrivera en ville avant eux.
        </p>
      </BookSection>

      <EnJeu
        tests={[
          {
            situation: 'Gagner la confiance de Mara-Lys',
            competence: 'Discours',
            dd: 10,
            reussite: 'Elle les installe dans la salle du fond et leur montre la trappe de la cave.',
            echec: 'Elle les met près de la fenêtre et fait prévenir Keld. Il les surveille, et les tests de Furtivité au village prennent +2 au DD.'
          },
          {
            situation: 'Repérer l’avis avant les autres',
            competence: 'Perception',
            dd: 10,
            reussite: 'Le marché n’a pas encore ouvert et le groupe a le temps de choisir quoi faire.',
            echec: 'Un enfant est déjà en train de le lire à voix haute. Il faudra l’arracher ou le remplacer devant témoins.'
          },
          {
            situation: 'Échanger l’avis contre un faux',
            competence: 'Vol à la tire',
            dd: 12,
            reussite: 'Personne ne remarque rien, et les éclaireurs partiront vers le sud.',
            echec: 'Quelqu’un a vu le geste. Il se tait contre dix septims, ou il en parle aux trois marchands.'
          },
          {
            situation: 'Remonter la mule de Ra’zzir',
            competence: 'Survie ou Athlétisme',
            dd: 10,
            reussite: 'La mule et les livres sont saufs, et Ra’zzir offre le voyage.',
            echec: 'La mule remonte mais un livre reste au fond. Le voyage coûtera une nuit de garde, et l’horloge avance d’un cran de plus.'
          },
          {
            situation: 'Dresser le village contre les éclaireurs',
            competence: 'Discours',
            dd: '12 (sans test avec l’avis)',
            reussite: 'Keld sonne la cloche et les éclaireurs repartent sous bonne escorte.',
            echec: 'Keld n’est pas sûr de lui. Il donne cinq minutes au groupe pour disparaître.'
          }
        ]}
      />

      <Adversaires
        titre="Les trois marchands"
        liste={[
          { nom: 'Agent Elyndor, ou un vétéran', sante: 12, garde: 12, attaque: 13, degats: '1d8', note: 'Il fuit par les toits à la moitié de sa Santé, car il tient à rapporter ce qu’il a vu.' },
          { nom: 'Éclaireur déguisé', nombre: '2', sante: 8, garde: 11, attaque: 11, degats: '1d6', note: 'Il cache une dague sous son manteau et fuit à la moitié de sa Santé.' }
        ]}
      />

      <BookSection title="Quitter Puits-Maigre">
        <p>
          L’acte se termine quand le groupe reprend la route. Vers Sentinelle, il voyage avec les chariots de Ra’zzir. Vers Haltevoie, c’est Riven Sloane qui connaît la piste et qui fournit les papiers. Il faut compter une dizaine de jours dans les deux cas. Ammar, s’il est là, part caché sous les tapis de Ra’zzir et n’accompagnera pas les personnages dans leur enquête, parce que trop de gens connaissent son visage. Il serre la main de chacun, maladroitement, en se trompant dans un des noms.</p> <p>« Je ne sais pas ce qu’on dit dans ces cas-là. Vous n’étiez pas obligés, au fort. » Il cherche dans sa manche, il en tire un morceau d’os fendu et le donne au plus proche. « Tenez, montrez-leur ça, ils ont l’autre moitié. Et si vous passez à Sentinelle, ma sœur habite derrière le marché aux grains… enfin, non. Non, il ne faut pas aller la voir. Je lui écrirai. »
        </p>
        <p>
          S’rifa, elle, ne part avec personne. Elle les regarde charger leurs affaires, assise sur la margelle du puits, en mangeant un pain qu’elle n’a sûrement pas payé. « Vous avez pris de l’eau ? demande-t-elle. Prenez-en plus. Non, plus que ça. » Elle finit par se lever et par remplir une gourde elle-même.
        </p>
        <p>
          Pour l’acte II, il faut savoir où va le groupe et qui possède quels feuillets. Il a au moins celui de la ruine, et il sait désormais qu’un chantier avale des pièces dwemers du côté d’Alinor. Si un éclaireur est reparti avec leur signalement, le scénario 4 commencera avec un point d’Attention. Notez également à qui ils doivent une faveur, S’rifa ou Riven, car l’un comme l’autre viendra la réclamer.
        </p>
        <p>
          Si Dalia a survécu et qu’elle leur doit quelque chose, un billet les rejoint en chemin, écrit à la hâte : « Vous êtes sur ma liste des morts, comme promis. Un homme du Conseil est venu la vérifier hier. Il avait l’air de chercher quelqu’un. Faites attention à vous. »
        </p>
        <p>
          Chaque personnage gagne +1 dans une compétence qu’il a utilisée quand quelque chose était en jeu, et un autre +1 pour la fin de l’acte.
        </p>
      </BookSection>
    </ScenarioPage>
  )
}
