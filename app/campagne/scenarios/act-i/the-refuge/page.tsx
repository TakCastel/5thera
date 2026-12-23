import type { Metadata } from 'next'
import { Adversaires } from '@/components/Adversaires'
import { ALire } from '@/components/ALire'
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
          Les personnages se sont évadés de Fort Brisegrès pendant une attaque du Thalmor, le parti de Hauts-Elfes qui gouverne le Domaine aldmeri et qui veut la perte de l’Empire. Ils ont fui toute la nuit dans les collines et arrivent au matin à Puits-Maigre, un petit village de Lenclume. Ils sont blessés, mal équipés, et leur description est affichée sur la place avec une récompense. Trois soldats du Thalmor déguisés en marchands sont en route pour les retrouver.
        </p>
        <p>
          Avant leur arrivée, le groupe a deux ou trois heures pour se soigner, s’équiper, comprendre le dossier secret volé au Thalmor et apprendre le nom d’une personne capable de l’aider dans une grande ville. Il devra ensuite échapper aux faux marchands, les faire chasser par les habitants ou les combattre. Le scénario et l’acte I se terminent quand les personnages quittent le village pour l’une des deux villes possibles, Haltevoie ou Sentinelle.
        </p>
      </BookSection>

      <BookSection title="Une rue autour d’un puits">
        <p>
          Puits-Maigre existe parce que les caravanes ont besoin d’eau. Une soixantaine de personnes y vivent, et il n’y a rien d’autre à une journée de marche. Le village se trouve en Lenclume, le pays des Rougegardes. On y a perdu des pères et des fils pendant la guerre contre le Domaine aldmeri, et l’on y déteste le Thalmor. On n’aime pas beaucoup l’Empire non plus, puisqu’il a abandonné la province pour obtenir la paix. Les gens d’ici sont pourtant prudents. Ils ont vu passer beaucoup de fugitifs, et ils savent que ceux qui les cherchent arrivent en général peu après.
        </p>
        <p>
          Le village tient dans une seule rue, qui descend d’est en ouest. Les personnages arrivent par le haut, du côté des collines. À l’entrée se dresse un gros rocher, dans lequel on a creusé le sanctuaire de sœur Anara, la guérisseuse. À mi-pente, sur la gauche, on passe devant la forge de Hadring. Tout en bas, la rue s’élargit en une petite place avec le puits au milieu. L’auberge du Seau percé borde cette place au nord, avec derrière elle une cour pleine de chariots, une écurie et un corral, c’est-à-dire un enclos pour les bêtes. En face de l’auberge, de l’autre côté du puits, se trouve le panneau d’affichage. Les routes de Haltevoie et de Sentinelle partent toutes les deux de la place, et une petite piste s’en va vers le sud.
        </p>
        <p>
          Chaque habitant qui aide les personnages prend un risque, car le Thalmor pourrait se venger sur le village. La plupart voudront donc être sûrs que les ennuis repartiront en même temps qu’eux.
        </p>
        <p>
          Après deux scénarios passés à courir, celui-ci repose sur des rencontres. Les joueurs vont où ils veulent, mais ils n’auront pas le temps de voir tout le monde.
        </p>
        <RuleBox title="Trois heures au mieux" label="Règle">
          <p>
            Dessinez une horloge, c’est-à-dire un cercle découpé en parts qu’on appelle des crans, et montrez-la aux joueurs. Ici, chaque cran représente une demi-heure. L’horloge en compte six si la Distance (l’avance du groupe sur ses poursuivants) était à 5 à la fin du scénario 2, cinq si elle était à 3 ou 4, et quatre si elle était plus basse ou si le groupe a été capturé.
          </p>
          <p>
            Chaque visite et chaque affaire à régler prend un cran. Cochez-le devant tout le monde à la fin de la scène, pour que les joueurs sachent ce que leur coûte une conversation. Le groupe a le droit de se séparer, et ce qui se fait en même temps ne coûte alors qu’un seul cran. Quand tous les crans sont cochés, les trois faux marchands entrent dans le village.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="La route du matin">
        <ALire>
          <p>
            Vous sentez le village avant de le voir. Du pain, d’abord, et vous vous rendez compte que vous n’avez rien mangé depuis hier midi. Puis une odeur de bête mouillée et de cendre froide. La route tourne autour d’un gros rocher et vous y êtes : une rue de terre qui descend, des maisons basses aux murs jaunes, et un puits tout en bas avec des femmes qui attendent leur tour, une cruche sur la hanche.
          </p>
          <p>
            On vous a vus. Un volet se ferme, puis celui de la maison d’à côté. Un palefrenier qui sortait du foin s’est arrêté, la fourche en l’air. Il regarde vos vêtements, il regarde les marques des fers à vos poignets, et ensuite il regarde longtemps la route derrière vous, pour voir si quelqu’un vous suit. Une petite fille vous fait bonjour de la main et sa mère la rattrape par le col.
          </p>
        </ALire>
        <p>
          Le <Pnj slug="watchman-keld-orrin">guetteur Keld Orrin</Pnj> les attend au début de la rue. C’est un Rougegarde d’une cinquantaine d’années, sec et lent, qui surveille cette route depuis si longtemps qu’il reconnaît la plupart des voyageurs à leur façon de marcher. Il tient sa lance en travers, sans menacer personne.
        </p>
        <p>
          « Vous venez du fort, là-haut, dit-il. Ne me répondez pas non, il n’y a rien d’autre par là. » Il laisse passer un moment. « On a vu l’incendie d’ici, cette nuit. Ma sœur m’a tiré du lit, elle croyait que la forge brûlait. » Il regarde encore la route. « Ce que vous avez fait au fort, c’est votre affaire. Mais est-ce qu’il y a des soldats derrière vous ? »
        </p>
        <p>
          Les joueurs peuvent lui dire la vérité. Elle l’inquiète, il pose deux ou trois questions, puis il les laisse entrer. Il se souviendra de leur franchise quand les faux marchands arriveront, et il sera prêt à écouter les personnages contre eux.
        </p>
        <p>
          Ils peuvent aussi mentir, par exemple en se faisant passer pour les gardes d’une caravane, ou l’éviter en contournant les maisons par le nord et en entrant par le corral de l’auberge. S’il découvre qu’on l’a trompé, il ne les chassera pas mais il ne les quittera plus des yeux. Cette rencontre ne prend pas de temps sur l’horloge.
        </p>
        <p>
          Si les personnages ont aidé Fenn, le jeune déserteur blessé qu’ils ont trouvé dans les collines au scénario 2, il est avec eux et tout se passe mieux. Fenn est né ici, et Keld l’a vu grandir. Le guetteur reconnaît le garçon, voit sa tunique de soldat et sa cheville bandée, et il baisse sa lance.
        </p>
        <p>« Ta mère te croit au fort, dit-il. Elle a passé la nuit à regarder l’incendie. »</p>
        <p>« J’y étais », répond Fenn. Il essaie d’ajouter quelque chose et il se met à pleurer.</p>
        <p>
          « Bon. Viens. Viens, on va passer par derrière, elle est au puits avec les autres, tu ne vas pas la retrouver comme ça devant tout le monde. » Keld fait signe au groupe d’entrer. Comme les personnages ont ramené un enfant du village, leur premier test de Discours à Puits-Maigre reçoit +2.
        </p>
        <p>
          Au contraire, si au scénario 1 ils ont laissé Quintus, le jeune soldat coincé sous une poutre, dans l’infirmerie en feu, l’histoire est arrivée avant eux. Des soldats en fuite l’ont racontée pendant la nuit à un muletier, qui la répète maintenant au comptoir de l’auberge : des prisonniers évadés ont abandonné un gamin dans les flammes. Il ne sait pas encore que ce sont eux. Dès que les habitants feront le lien, ils deviendront froids et ne rendront plus aucun service sans être payés d’avance.
        </p>
      </BookSection>

      <BookSection title="Au Seau percé">
        <p>
          L’auberge est la plus grande maison du village. On y entre par la place. La grande salle compte cinq tables et un comptoir, et une porte au fond mène à une petite salle réservée à ceux qui paient. C’est là que se trouve la trappe de la cave. Presque personne ne sait que cette cave a une deuxième sortie, derrière le corral, qui permet de quitter le village sans repasser par la rue. <Pnj slug="mara-lys">Mara-Lys</Pnj>, la patronne, est une Bretonne solide d’une quarantaine d’années. Son mari, un caravanier, est mort peu après leur arrivée ici, et elle élève seule leur fils Joss.
        </p>
        <p>
          Elle leur donnera à manger quoi qu’ils disent, car elle n’a jamais laissé quelqu’un tomber de faim chez elle. Mais elle doit décider si elle les cache ou non. Elle a peur que des soldats viennent les chercher et s’en prennent à son garçon. Voici à peu près comment cela commence, si vous voulez un exemple.
        </p>
        <p>« Asseyez-vous. Non, pas là, vous allez me mettre de la boue sur le banc. Là. » Elle les compte. « Vous venez du fort ? »</p>
        <p>« Maman, ils ont du sang », dit Joss.</p>
        <p>« Je vois bien qu’ils ont du sang. Va chercher de l’eau. » Le garçon ne bouge pas. « Joss. De l’eau. » Elle attend qu’il soit sorti pour reprendre, un peu plus bas. « Moi, je veux bien vous servir. J’ai du pain, il reste de la soupe d’hier. Mais si des soldats viennent vous chercher ici et que ça tourne mal, mon fils sera au milieu. Alors dites-moi qui vous poursuit. »</p>
        <p>
          Si le groupe la convainc, avec un test de Discours DD 10 ou en lui donnant quelques pièces d’avance, elle l’installe dans la salle du fond, à l’abri des regards, et lui montre la trappe de la cave. Il pourra s’enfuir par là quand les faux marchands arriveront.
        </p>
        <p>
          S’il ne la convainc pas, elle les place à la table près de la fenêtre, là où tout le monde les voit de la place, et elle envoie son fils prévenir Keld. Avant la fin du repas, tout le village connaît leurs visages.
        </p>
        <p>
          Dans les deux cas, ce repas au calme compte comme un repos : il rend 1d6 de Santé et 2 de Magie à chacun.
        </p>
        <p>
          Deux autres personnes importantes se trouvent dans la grande salle. Au comptoir, un Khajiit, un homme-chat, élégant et poussiéreux, boit du thé en examinant leurs armes. C’est <Pnj slug="caravan-master-razzir">Ra’zzir</Pnj>, un marchand à qui appartiennent les six chariots garés dans la cour. Comme beaucoup de Khajiits, il dit son nom au lieu de dire « je ». À la table du coin, un Breton très ordinaire lit une lettre et paraît ne s’intéresser à rien. Il s’appelle <Pnj slug="riven-sloane">Riven Sloane</Pnj>, il fabrique des faux papiers, et il a écouté tout ce que les personnages ont dit.
        </p>

        <BookHeading>La feuille près du puits</BookHeading>
        <p>
          De l’autre côté du puits se dresse un panneau où l’on affiche les départs de caravanes et les bêtes perdues. Tous les habitants y passent le matin. Un test de Perception DD 10 permet aux personnages d’y repérer, avant l’ouverture du marché, une feuille plus blanche que les autres, dont l’encre brille encore.
        </p>
        <p>
          C’est un avis de recherche, et il parle d’eux. Un cavalier envoyé par Larethil, l’officière du Thalmor qui les poursuit, l’a cloué avant l’aube. Il promet deux cents septims, la monnaie de l’Empire, à qui aidera à retrouver des « voleurs et incendiaires ». Pour toucher la prime, il suffit de laisser un mot à l’auberge : les faux marchands viendront le lire.
        </p>
        <p>
          Ce que contient l’avis dépend du scénario 1. Si <Pnj slug="warden-brolin">Brolin</Pnj>, le gardien des cachots, a décrit les personnages au Thalmor, ou si Fenn a été pris dans les collines, leur portrait est très ressemblant. Sinon, l’avis reste vague, avec leur nombre et des vêtements de prisonniers. Si la <Pnj slug="sergeant-dalia-cassia">sergente Dalia Cassia</Pnj> les a inscrits parmi les morts sur le registre du fort, le Thalmor n’a pas pu relever leurs noms et l’avis n’en donne aucun. Autrement, leurs noms y figurent.
        </p>
        <p>
          Dans un coin, un cachet de cire montre trois plumes autour d’un œil. C’est le même que sur le dossier. L’avis vient donc de ceux qui ont attaqué le fort, même s’il se fait passer pour une recherche officielle.
        </p>
        <p>
          Si l’on montre la feuille à Keld, il remarque qu’aucun officier ne l’a signée. Il connaît le sceau de la Légion et celui des autorités de Sentinelle, et il n’a jamais vu ces trois plumes. Les joueurs ont intérêt à garder cette preuve : elle servira à convaincre le guetteur quand les faux marchands seront là.
        </p>
        <p>
          Les joueurs auront sans doute l’une de ces trois idées, et elles se valent.
        </p>
        <p>
          Ils peuvent arracher l’avis. Plus personne ne risque de les reconnaître en le lisant, et ils ont la preuve en main. Mais un gamin les a vus faire, il le raconte, et l’on commence à se demander pourquoi ces étrangers ont enlevé une affiche.
        </p>
        <p>
          Ils peuvent le laisser en place pour ne pas attirer l’attention. Cela marche jusqu’au troisième cran de l’horloge. À ce moment-là, un muletier couvert de dettes, assis au comptoir de l’auberge depuis le matin et qui voudrait bien toucher la prime, comprend que l’avis parle d’eux et se met à les suivre pour savoir où ils se cachent. S’ils ne s’en occupent pas, il dira aux faux marchands où les trouver.
        </p>
        <p>
          Ils peuvent enfin remplacer l’avis par un faux qui décrit d’autres gens, partis vers le sud. Riven Sloane, le faussaire de l’auberge, en écrit un très convaincant en un quart d’heure. En échange, le groupe lui devra une faveur, c’est-à-dire un service qu’il viendra réclamer plus tard. Il reste à changer la feuille sans être vu (Vol à la tire DD 12). Si cela réussit, les faux marchands chercheront les mauvaises personnes pendant une journée entière, et le groupe garde l’original.
        </p>
      </BookSection>

      <BookSection title="Ce qu’on peut trouver au village">
        <p>
          Une guérisseuse, un forgeron et un marchand peuvent vraiment aider les personnages. Chaque visite prend un cran, et chacun demande quelque chose en retour.
        </p>

        <BookHeading>Chez sœur Anara, pour se soigner</BookHeading>
        <p>
          Le sanctuaire de Mara, la déesse de l’amour et de la compassion, est une petite pièce fraîche creusée dans le gros rocher, en haut de la rue. On y trouve un autel au fond et quatre paillasses le long des murs. Deux caravaniers fiévreux occupent les premières. <Pnj slug="sister-anara">Sœur Anara</Pnj> s’en occupe seule depuis onze jours. C’est une Impériale d’une soixantaine d’années, petite et ronde, toujours debout. Elle interdit qu’on sorte une arme chez elle.
        </p>
        <p>
          Elle rend toute sa Santé à un personnage, ou soigne une Blessure, celle qu’on reçoit quand on tombe à 0 Santé et qui gêne tous les tests ensuite. En échange, elle voudrait qu’on lui rapporte de l’eau, parce que le puits est à l’autre bout de la rue et qu’elle a du mal à remonter deux seaux pleins. Pendant qu’elle travaille, elle bavarde, puis elle finit par poser la question qui l’intéresse.
        </p>
        <p>
          « Vous étiez en prison, n’est-ce pas ? Ce sont les fers qui font ces marques aux poignets. Ne bougez pas, ça va piquer. » Elle serre le bandage. « Et maintenant que vous êtes dehors, qu’est-ce que vous allez faire ? Je ne parle pas de ce soir. Je veux dire, quel genre de personne vous voulez être, maintenant que plus personne ne décide pour vous ? »
        </p>
        <p>
          Elle attend vraiment la réponse, en rinçant son linge. C’est l’occasion pour chaque joueur de dire qui est son personnage. À ceux qui répondent honnêtement, y compris pour dire qu’ils n’en savent rien, elle montre une cachette creusée sous l’autel, assez grande pour six personnes. Le groupe pourra s’y cacher quand les faux marchands arriveront.
        </p>

        <BookHeading>À la forge, pour s’équiper</BookHeading>
        <p>
          <Pnj slug="hadring">Hadring</Pnj>, le forgeron, est un grand Nordique aux bras couverts de vieilles brûlures. Il hait le Thalmor, qui a arrêté son frère en Bordeciel parce qu’il priait Talos, un dieu dont les Hauts-Elfes ont fait interdire le culte. Il ne l’a jamais revu. Depuis, il cache une douzaine de lances sous son tas de charbon, pour le jour où les elfes viendraient jusqu’ici.
        </p>
        <p>
          Il peut donner à chaque personnage une arme et une armure légère. Il demande des pièces, ou une heure de travail au soufflet de la forge, ce qui prend un cran de plus. Si on lui apporte une cape ou une lame prise à un soldat du Thalmor, il l’accepte comme paiement pour tout le monde.
        </p>
        <p>
          Il peut aussi aider le groupe à comprendre le dossier. Le premier feuillet est une liste de pièces de machines achetées par le Thalmor. Elles ont été fabriquées par les Dwemers, un peuple disparu qui construisait des automates. Si les personnages la lui lisent, Hadring s’arrête de travailler. « Relisez les tailles, demande-t-il. Non, celles des anneaux. Combien de pouces ? » Il compte sur ses doigts, il recommence. « Des anneaux pareils, ça sert à porter du poids. Beaucoup de poids. Je n’ai jamais vu une machine qui en aurait besoin, et j’ai travaillé dans les mines. Il faudrait que ce soit plus grand que… je ne sais pas, moi. Plus grand que le fort. »
        </p>
        <p>
          Il a raison : le Thalmor reconstruit un colosse de métal, le Numidium. Mais ni lui ni les joueurs ne le savent encore. Ils comprennent seulement qu’on fabrique quelque chose d’immense.
        </p>

        <BookHeading>La mule de Ra’zzir, pour voyager</BookHeading>
        <p>
          Ra’zzir, le marchand khajiit, devrait déjà être parti pour Sentinelle. Mais une de ses mules s’est échappée pendant l’orage et elle est tombée dans une ravine, au pied des collines, à un quart d’heure de marche à l’est du village. Elle portait ses livres de comptes. Il raconte à tout le monde qu’il est très attaché à la mule. En réalité, il s’inquiète surtout pour les livres, car ils contiennent les noms de fugitifs et de contrebandiers qu’il a aidés à passer.
        </p>
        <p>
          « Ra’zzir voit que vous avez beaucoup marché, dit-il en approchant un tabouret. Ra’zzir n’est pas curieux. Il se demande seulement si vous avez croisé, dans les collines, une mule grise avec deux sacoches. Très douce. Elle répond au nom de Perle. »
        </p>
        <p>
          La bête est vivante. Elle est coincée sur un replat, à mi-hauteur de la ravine, et de fort mauvaise humeur. Il faut un test de Survie ou d’Athlétisme DD 10 pour la remonter. À ceux qui la ramènent, Ra’zzir offre le voyage jusqu’à Sentinelle dans ses chariots. Il leur donne aussi un indice : il a vu le cachet du dossier, avec les trois plumes, sur des caisses empilées le long des quais de Sentinelle. Le Thalmor fait donc passer ses pièces dwemers par ce port.
        </p>
      </BookSection>

      <BookSection title="Les deux noms">
        <p>
          Cette conversation doit absolument avoir lieu avant la fin du scénario, puisqu’elle ouvre l’acte II. Les personnages y apprennent qui peut les aider à comprendre le dossier et dans quelle ville aller. Placez-la quand vous voulez, dans la salle du fond, à l’écurie ou dans le sanctuaire d’Anara. Trois personnes peuvent leur parler, selon ce qui s’est passé avant : Ammar s’il est là, sinon S’rifa, sinon Riven Sloane.
        </p>
        <p>
          Si <Pnj slug="ammar-al-rihad">Ammar</Pnj>, le prisonnier que les personnages ont arraché au Thalmor dans la cour du fort, est avec le groupe, il a dormi une heure, on lui a bandé les côtes, et il se décide à tout raconter. Il tenait les écritures d’un négociant de Sentinelle. Pendant un an, il a recopié des factures étranges : des Hauts-Elfes achetaient de vieilles pièces de machines dwemers et les payaient au prix de l’or. Il a fini par voler une partie de ces papiers, le fameux dossier, pour prévenir l’Empire. Mais l’Empire a eu peur de déclencher une guerre en accusant le Thalmor. Il a confisqué les papiers et enfermé Ammar en secret à Brisegrès pour qu’il se taise.
        </p>
        <p>
          « Je croyais qu’ils me remercieraient, dit-il. J’avais mis ma belle veste. » Il s’arrête, il cherche où il en était. « Il y a deux personnes qui pourraient vous aider. Je ne les connais pas bien, je leur ai surtout écrit. Montrez-leur le cachet du dossier et regardez leur réaction. Si elles vous disent qu’elles n’ont jamais vu ça, remerciez et allez-vous-en, c’est qu’elles ont peur ou qu’on les surveille. Si elles ferment la porte pour vous parler, vous pouvez rester, elles vous aideront. »
        </p>
        <p>
          Si Ammar est mort ou prisonnier, c’est <Pnj slug="srifa">S’rifa</Pnj>, la contrebandière khajiite évadée avec le groupe, qui donne les noms. Elle est à l’auberge, endormie dans un coin, ou faisant semblant de l’être. Par le passé, elle a transporté des caisses qui portaient ce cachet, et elle a remarqué que deux personnes s’y intéressaient de près. Elle les nomme en échange d’une faveur. Si elle a sauvé pendant l’évasion le feuillet qui donne la position de la ruine, et qu’elle ne l’a pas encore dit, elle l’avoue maintenant et le rend, un peu gênée.
        </p>
        <p>
          Si S’rifa n’est plus là, ou si le groupe l’a trahie, c’est Riven Sloane, le faussaire, qui replie sa lettre et vient s’asseoir à leur table. Lui aussi a transporté les caisses du Thalmor sans savoir pour qui il travaillait.
        </p>
        <p>
          « Je peux ? » Il s’assoit déjà. « Ce cachet avec les plumes, je le connais. L’hiver dernier, on m’a payé pour livrer six caisses qui le portaient à Sentinelle. On m’avait dit de ne pas regarder dedans. J’ai un gars qui a regardé quand même, Tobin. On l’a retrouvé mort. Il avait une femme à Haltevoie, c’est moi qui suis allé lui dire. » Il se tait un moment. « Je veux savoir qui nous payait. Vous cherchez les mêmes gens que moi, je crois. »
        </p>
        <p>
          Dans tous les cas, les personnages reçoivent les deux mêmes noms, et ils doivent choisir vers lequel aller. <Pnj slug="archivist-celinne-fairmont">Celinne Fairmont</Pnj> est archiviste à Haltevoie, une grande ville de Hauteroche, au nord. Elle saura lire les repères d’arpenteur du deuxième feuillet, qui indiquent où se trouve la ruine de l’Airain creux, et dire qui d’autre a demandé à les consulter. <Pnj slug="factor-salim-jarin">Salim Jarin</Pnj> est courtier sur le port de Sentinelle, une grande ville de Lenclume, à l’ouest. Il sait par quels entrepôts passent les caisses du Thalmor.
        </p>
        <p>
          Si le feuillet de la ruine a été perdu, celui qui parle en a gardé une copie et la leur donne. Enfin, pensez au bâtonnet d’os d’Ammar. Il est fendu en deux, et deux amis en gardent chacun une moitié pour se faire reconnaître. L’autre moitié est chez le contact que les joueurs vont voir, quelle que soit la ville choisie. Le personnage qui lui montrera celle d’Ammar aura +2 à son premier test de Discours avec lui. Si Ammar est libre, il la donnera au moment du départ.
        </p>
      </BookSection>

      <BookSection title="Trois marchands de passage">
        <p>
          Quand tous les crans de l’horloge sont cochés, trois hommes descendent de cheval sur la place, devant le Seau percé. Ils ont de bons manteaux, des sacoches presque vides, et ils offrent une tournée à toute la salle. Ce sont les éclaireurs du Thalmor. Leur chef est l’<Pnj slug="operative-elyndor">agent Elyndor</Pnj>, l’espion que les personnages ont pu croiser dans la salle des casiers du fort. S’il est mort, prenez un vétéran qui joue moins bien la comédie.
        </p>
        <p>« Nous cherchons des amis, dit-il à Mara-Lys en posant une pièce sur le comptoir. Ils ont dû passer ce matin. Nous sommes inquiets pour eux, avec cet incendie au fort. »</p>
        <p>« Il passe du monde », répond-elle.</p>
        <p>« Bien sûr. Ceux-là devaient être à pied. »</p>
        <p>« Et vous, vous êtes marchands ? »</p>
        <p>« Oui, tous les trois. »</p>
        <p>« Qu’est-ce que vous vendez ? Vos sacoches sont vides. »</p>
        <p>Il met un moment à répondre. « Du tissu, dit-il. Nous avons presque tout vendu. »</p>
        <p>
          Ils éviteront de tirer l’épée au milieu du village, où ils sont trois contre soixante, sauf si les personnages commencent. Si le groupe a remplacé l’avis de recherche par un faux, ils le lisent et partent vers le sud à la poursuite de gens qui n’existent pas. Cela ne marche plus si Elyndor aperçoit un personnage dont il a vu le visage au fort. Dans les autres cas, ils fouilleront le village maison par maison, et les joueurs ont trois façons de s’en sortir.
        </p>
        <p>
          Le plus simple est de s’en aller sans se faire voir. La cave de Mara-Lys mène derrière le corral, hors du village, et la cachette d’Anara permet d’attendre sous l’autel que les éclaireurs soient partis. Avec l’une ou l’autre, aucun test n’est nécessaire. Sans elles, il faut un test de Furtivité DD 12 pour tout le groupe, que la moitié des personnages doit réussir.
        </p>
        <p>
          Les joueurs peuvent aussi révéler à Keld que ces marchands sont des soldats du Thalmor. S’il les croit, il sonne la cloche du village, et une vingtaine de Rougegardes armés de fourches ramènent les trois hommes jusqu’à la frontière. L’avis de recherche suffit à le convaincre sans aucun test, puisque personne ici ne connaît ce sceau. Si les joueurs ne l’ont pas, il faut un test de Discours DD 12. Ils vont savourer ce moment, mais il a un prix pour les habitants. Le Thalmor sait maintenant que Puits-Maigre protège ses ennemis et pourrait revenir se venger. Keld le comprend très bien, et il réunit ses voisins le soir même pour organiser des tours de garde.
        </p>
        <p>
          Reste le combat, qu’un groupe reposé peut gagner. Il faudra n’en laisser partir aucun. Si un seul éclaireur s’échappe, il donnera la description des personnages au Thalmor, et ses agents la connaîtront déjà quand le groupe arrivera en ville, à l’acte II.
        </p>
      </BookSection>

      <EnJeu
        tests={[
          {
            situation: 'Gagner la confiance de Mara-Lys',
            competence: 'Discours',
            dd: 10,
            reussite: 'Elle les installe dans la salle du fond et leur montre la trappe de la cave.',
            echec: 'Elle les met près de la fenêtre et fait prévenir Keld. Il les surveille, et tous leurs tests de Furtivité au village deviennent plus difficiles (+2 au DD).'
          },
          {
            situation: 'Repérer l’avis de recherche avant les habitants',
            competence: 'Perception',
            dd: 10,
            reussite: 'Le marché n’a pas encore ouvert et le groupe a le temps de choisir quoi faire.',
            echec: 'Un enfant est déjà en train de le lire à voix haute. Il faudra l’arracher ou le remplacer devant témoins.'
          },
          {
            situation: 'Échanger l’avis contre un faux',
            competence: 'Vol à la tire',
            dd: 12,
            reussite: 'Personne ne remarque rien, et les faux marchands suivront la mauvaise description vers le sud.',
            echec: 'Quelqu’un a vu le geste. Il se tait si on lui donne dix septims. Sinon, il en parle aux trois faux marchands.'
          },
          {
            situation: 'Remonter la mule de Ra’zzir',
            competence: 'Survie ou Athlétisme',
            dd: 10,
            reussite: 'La mule et les livres sont saufs, et Ra’zzir offre le voyage.',
            echec: 'La mule remonte mais un livre reste au fond. Ra’zzir accepte de les emmener s’ils montent la garde une nuit pendant le voyage, et l’horloge avance d’un cran de plus.'
          },
          {
            situation: 'Convaincre Keld de chasser les faux marchands',
            competence: 'Discours',
            dd: '12 (aucun test avec l’avis)',
            reussite: 'Keld sonne la cloche et vingt habitants ramènent les éclaireurs à la frontière.',
            echec: 'Keld n’est pas sûr que ce soient des soldats et refuse d’agir. Il laisse cinq minutes au groupe pour quitter le village.'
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

      <BookSection title="Quitter Puits-Maigre">
        <p>
          L’acte se termine quand le groupe reprend la route. S’il a choisi Sentinelle, il voyage avec les chariots de Ra’zzir. S’il a choisi Haltevoie, c’est Riven Sloane qui connaît la piste et qui fournit de faux papiers. Il faut compter une dizaine de jours dans les deux cas.
        </p>
        <p>
          Ammar, s’il est là, quitte les personnages ici. Trop de gens connaissent son visage, et il les ferait repérer. Il part se mettre à l’abri, caché sous les tapis d’un chariot de Ra’zzir, et ne les accompagnera pas dans leur enquête, même s’ils vont à Sentinelle avec la même caravane. Il serre la main de chacun, maladroitement, en se trompant dans un des noms.
        </p>
        <p>
          « Je ne sais pas ce qu’on dit dans ces cas-là. Vous n’étiez pas obligés de venir me chercher, au fort. » Il cherche dans sa manche, il en tire sa moitié de bâtonnet d’os et la donne au plus proche. « Tenez, montrez ça à la personne que vous allez voir. C’est elle qui a l’autre moitié, elle saura que vous venez de ma part. Et si vous passez à Sentinelle, ma sœur habite derrière le marché aux grains… enfin, non. Non, il ne faut pas aller la voir, on la surveille peut-être. Je lui écrirai. »
        </p>
        <p>
          S’rifa ne part avec personne et retourne à ses affaires. Elle regarde le groupe charger ses sacs, assise sur la margelle du puits, en mangeant un pain qu’elle n’a sûrement pas payé. « Vous avez pris de l’eau ? demande-t-elle. Prenez-en plus. Non, plus que ça. » Elle finit par se lever et par remplir une gourde elle-même.
        </p>
        <p>
          Pour l’acte II, notez dans quelle ville va le groupe et qui possède quels feuillets. Il a au moins celui de la ruine, et il sait désormais que le Thalmor rassemble des pièces dwemers sur un chantier près d’Alinor, la capitale des Hauts-Elfes.
        </p>
        <p>
          Notez aussi si un éclaireur est reparti avec la description des personnages. Dans ce cas, ils commenceront le scénario 4 avec un point d’Attention. C’est une jauge qui mesure, pendant l’acte II, ce que le Thalmor sait d’eux : plus elle monte, plus il est près de les arrêter. Notez enfin à qui ils doivent une faveur, S’rifa ou Riven, car l’un comme l’autre viendra réclamer son service.
        </p>
        <p>
          Il reste un message à leur donner si la sergente Dalia a survécu et qu’elle les a déclarés morts, au scénario 1, pour les remercier d’avoir porté ses blessés. Un messager les rejoint en chemin avec un billet écrit à la hâte : « Vous êtes toujours morts sur mon registre, comme promis. Mais un homme du Conseil des Anciens est venu vérifier la liste hier. Il avait l’air de chercher quelqu’un. Faites attention à vous. »
        </p>
        <p>
          Le Conseil des Anciens gouverne l’Empire avec l’empereur, et c’est lui qui avait fait enfermer Ammar en secret. Les joueurs comprennent ainsi que quelqu’un de haut placé, dans leur propre camp, surveille aussi ce qu’est devenu ce dossier. Cela leur servira au scénario 8, quand ils auront affaire à ce Conseil.
        </p>
        <p>
          Chaque personnage gagne +1 dans une compétence qu’il a utilisée quand quelque chose était en jeu, et un autre +1 pour la fin de l’acte.
        </p>
      </BookSection>
    </ScenarioPage>
  )
}
