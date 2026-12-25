import type { Metadata } from 'next'
import Link from 'next/link'
import { Adversaires } from '@/components/Adversaires'
import { ALire } from '@/components/ALire'
import { Bilan } from '@/components/Bilan'
import { BookHeading } from '@/components/BookHeading'
import { BookSection } from '@/components/BookSection'
import { Plan } from '@/components/Plan'
import { Pnj } from '@/components/Pnj'
import { RuleBox } from '@/components/RuleBox'
import { ScenarioPage } from '@/components/ScenarioPage'

export const metadata: Metadata = { title: 'La Nuit où Brisegrès brûla' }

export default function Page() {
  return (
    <ScenarioPage id="act-i/prison-escape">
      <BookSection title="Introduction">
        <p>
          Ce scénario ouvre la campagne. Les personnages y sont prisonniers de Fort Brisegrès, une forteresse impériale isolée dans les montagnes, la nuit où des soldats hauts-elfes la prennent d’assaut. Les personnages doivent s’en échapper avant que l’incendie ne la fasse s’effondrer.
        </p>
        <p>
          La sortie est à leur portée dès les premières minutes, mais le fort leur offre plusieurs raisons de s’attarder. Leurs affaires sont enfermées à l’étage, un soldat blessé appelle à l’aide, et les documents que recherchent les assaillants se trouvent encore dans le bâtiment. Ce que les personnages choisissent de sauver cette nuit-là aura des conséquences pendant toute la campagne.
        </p>

        <BookHeading>Contexte</BookHeading>
        <p>
          <Pnj slug="ammar-al-rihad">Ammar al-Rihad</Pnj> était le comptable d’un riche marchand. En tenant ses registres, il a découvert que les Hauts-Elfes achetaient en secret des centaines de pièces de machines anciennes. Il a volé trois documents qui le prouvaient et les a remis à l’Empire. Celui-ci, qui craint par-dessus tout une nouvelle guerre contre les Hauts-Elfes, a étouffé l’affaire. Il a enfermé Ammar à Fort Brisegrès, dans une pièce isolée au-dessus des cachots, et entreposé ses documents à l’étage, dans un étui de cuir que cette campagne appelle <strong>le dossier</strong>.
        </p>
        <p>
          Le Thalmor, la faction qui gouverne les Hauts-Elfes, a fini par retrouver sa trace. Il a envoyé la justicière <Pnj slug="justiciar-larethil">Larethil</Pnj> à la tête d’une douzaine de soldats, avec l’ordre de récupérer Ammar et le dossier, puis d’éliminer tous les témoins.
        </p>
        <p>
          Les Hauts-Elfes connaissent le bâtiment grâce à un plan vendu par le gardien des cachots. Ils se sont introduits par l’égout, un conduit qui relie la cour à la poterne, la petite porte située à l’arrière du fort. Ils en ont refermé la grille derrière eux, puis ont tué les sentinelles et ouvert la grande porte au reste de la troupe.
        </p>
        <p>
          Les pièces achetées servent à reconstruire le Numidium, un géant de métal capable de raser une ville. Personne au fort ne le sait, et les personnages ne le découvriront qu’au scénario 10.
        </p>
      </BookSection>

      <BookSection title="Préparer la partie">
        <p>
          Avant de commencer, demandez à chaque joueur pourquoi son personnage a été emprisonné et quel objet lui a été confisqué à son arrivée. Si vous avez joué l’arrivée au fort décrite dans l’<Link href="/campagne/scenarios/act-i">acte I</Link>, vous connaissez déjà ces réponses. Les objets confisqués se trouvent dans la salle des casiers (zone 2).
        </p>
        <Plan id="act-i/prison-escape" cle="fort" />

        <RuleBox title="L’horloge du fort" label="Règle">
          <p>
            Le temps dont disposent les personnages est représenté par une horloge de six crans. Lorsqu’ils sortent de leur cellule, dessinez un cercle divisé en six parts et placez-le à la vue de tous. Chaque fois que le groupe perd du temps, cochez un cran. L’horloge s’arrête pendant les combats.
          </p>
          <p>
            Annoncez toujours aux joueurs le coût d’une action avant qu’ils ne se décident. Les effets suivants se produisent lorsque l’horloge atteint le nombre de crans indiqué.
          </p>
          <ul className="mb-4 list-disc space-y-2 pl-6">
            <li><strong>2 crans.</strong> La fumée envahit les couloirs. Les personnages subissent un malus de -2 aux jets de Perception.</li>
            <li><strong>4 crans.</strong> La tour sud s’effondre et la zone 4 devient inaccessible. Si les personnages n’ont pas pris le dossier, l’espion Elyndor s’enfuit avec.</li>
            <li><strong>5 crans.</strong> Larethil quitte le fort avec Ammar.</li>
            <li><strong>6 crans.</strong> L’égout s’effondre et ne peut plus servir d’issue. Chaque personnage doit réussir un jet d’Athlétisme DD 12 ou subir 1d6 dégâts, causés par la chute de pierres.</li>
          </ul>
        </RuleBox>
        <RuleBox title="Réussites et échecs" label="Règle">
          <p>
            Dans ce scénario, un jet n’est un échec que s’il manque au moins 5 points pour atteindre le DD. S’il en manque de 1 à 4, l’action réussit malgré tout, mais entraîne une complication mineure de votre choix. Sauf indication contraire, un échec coûte 1 cran. Le détail se trouve dans <Link href="/regles">les règles</Link>.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="1. Les cachots">
        <p>
          L’aventure commence dans les cachots, sous le bâtiment principal. Les personnages y sont détenus depuis plusieurs semaines. Ils partagent la même cellule, ou deux cellules voisines s’ils sont nombreux. Ils portent aux poignets des fers qui leur imposent un malus de -2 aux jets d’Athlétisme, et n’ont pour toute arme qu’une chaîne ou un barreau descellé, qui inflige 1d6 dégâts.
        </p>
        <p>Lorsque les joueurs sont prêts, lisez ou paraphrasez le texte suivant.</p>
        <ALire>
          <p>
            Un choc sourd vous tire du sommeil. De la poussière tombe du plafond, et la torche du couloir vacille. En face de votre cellule, deux mains sont posées sur une grille. Vous n’êtes pas seuls à vous être réveillés.
          </p>
          <p>
            À l’étage, des hommes crient et des lames s’entrechoquent, puis les voix se taisent les unes après les autres. Un second choc ébranle les murs. De l’autre côté du couloir, la grille s’arrache de la pierre et s’abat sur les dalles.
          </p>
        </ALire>
        <Plan id="act-i/prison-escape" cle="cachots" />
        <p>
          La cellule d’en face est celle de <Pnj slug="srifa">S’rifa</Pnj>, une contrebandière khajiite arrêtée il y a peu. Comme beaucoup de Khajiits, elle parle d’elle-même à la troisième personne. Libre, mais terrifiée à l’idée de monter seule, elle propose aux personnages de crocheter leur serrure s’ils acceptent de passer devant. « S’rifa ouvre, et vous marchez les premiers. S’rifa est petite. Les elfes viseront les gros. »
        </p>
        <p>
          S’ils concluent ce marché, S’rifa ouvre la grille sans jet. Elle accompagne ensuite le groupe dans le fort, dont elle connaît chaque pièce. Au moment de traverser la cour, elle leur montre la grille de l’égout, dans l’angle nord-est. « S’rifa passe entre les barreaux. Vous, non. Trouvez la clé, ou forcez la serrure. S’rifa n’attend pas ici. » Elle se faufile alors dans la fumée et attend les personnages à l’extérieur du fort.
        </p>
        <p>
          Les personnages peuvent aussi s’échapper sans son aide. Forcer la grille ou crocheter la serrure demande un jet d’Athlétisme ou de Crochetage DD 10. En cas d’échec, la grille cède dans un grand fracas qui coûte 1 cran et attire un garde du fort. L’homme est seul et paniqué, et les personnages peuvent aussi bien le convaincre que le combattre. S’rifa, de son côté, s’enfuit sans eux et leur en garde rancune.
        </p>

        <BookHeading>Les autres prisonniers</BookHeading>
        <p>
          Quatre autres détenus appellent à l’aide, dont un homme de grande taille à l’oreille mutilée. Un de ses amis demandera de ses nouvelles au scénario 2. Libérer les quatre prisonniers coûte 1 cran. Ils se dispersent dans le fort et attirent l’attention des soldats, ce qui donne au groupe un bonus de +2 à son prochain jet de Furtivité.
        </p>

        <BookHeading>Le gardien</BookHeading>
        <p>
          Peu après l’ouverture de la cellule, <Pnj slug="warden-brolin">Brolin</Pnj>, le gardien des cachots, dévale l’escalier pour se cacher. Il vient de voir mourir un camarade et n’a aucune intention de se battre. Lorsqu’il découvre la cellule ouverte, il pointe un doigt tremblant vers les personnages. « Vous, vous retournez là-dedans ! » Un cri retentit à l’étage. Il se retourne vers l’escalier, puis vers eux. « Non, attendez. Me laissez pas tout seul ici. » Si S’rifa est présente, elle l’accuse de l’avoir dénoncée au capitaine alors qu’elle le payait pour son silence.
        </p>
        <p>
          Si les personnages promettent de le protéger, Brolin leur retire leurs fers, les suit et ouvre toutes les portes du fort. En chemin, il avoue avoir vendu le mois dernier un plan du bâtiment à un marchand elfe. Ce plan indiquait les deux chemins qu’empruntaient les contrebandiers : l’égout, qui mène de la poterne à la cour, et un passage secret aménagé dans l’épaisseur des murs, qui monte de l’arcade à la salle des casiers (zone 2).
        </p>
        <p>
          Les personnages peuvent également s’emparer de ses clés, qui ouvrent les fers et toutes les serrures du fort, en réussissant un jet de Discours ou de Vol à la tire DD 10. En cas d’échec, Brolin laisse tomber le trousseau dans une rigole, et il faut 1 cran pour l’y repêcher. S’il est abandonné sur place, Brolin est capturé par les Hauts-Elfes et leur décrit les personnages avec précision.
        </p>

        <BookHeading>Quitter les cachots</BookHeading>
        <p>
          L’escalier débouche sous une arcade, au bord de la cour (zone 5). Un second escalier monte à l’étage, où se trouvent la salle des casiers (zone 2), l’infirmerie (zone 3) et le bureau du capitaine (zone 4). Une épaisse fumée dissimule les personnages aux soldats qui occupent la cour.
        </p>
        <p>
          Le corps d’un garde nommé Marcus repose sur les dernières marches. Son épée est restée au fourreau et sa poitrine porte une brûlure bleutée, laissée par un sort. Au scénario 2, les personnages seront accusés de ce meurtre. S’ils ont remarqué la blessure, ils pourront prouver leur innocence.
        </p>
      </BookSection>

      <BookSection title="2. La salle des casiers">
        <Plan id="act-i/prison-escape" cle="etage" />
        <ALire>
          <p>
            Un banc renversé barre l’entrée d’une longue salle garnie d’étagères et de casiers. Derrière, une femme en armure tient son épée à deux mains. À ses pieds, deux soldats blessés sont adossés au mur, dans une mare de sang.
          </p>
        </ALire>
        <p>
          La <Pnj slug="sergeant-dalia-cassia">sergente Dalia Cassia</Pnj>, qui commande la garde de nuit, refuse d’abandonner ses deux hommes et ne peut pas les porter seule. « Prenez celui-ci par les épaules. Aidez-moi à les descendre, et vos affaires sont à vous. » En échange, elle laisse les personnages ouvrir leurs casiers et inscrit leurs noms sur la liste des morts, de sorte que les Hauts-Elfes ignoreront leur identité.
        </p>
        <p>
          Descendre les blessés coûte 1 cran. Dalia les cache sous l’arcade, au bas de l’escalier, où la fumée les dissimule. Elle les fera sortir par la grande porte lorsque les soldats se lanceront à la poursuite des personnages. Si les personnages refusent et forcent le passage, Dalia s’écarte sans combattre, mais les Hauts-Elfes trouveront leurs noms dans le registre du fort.
        </p>

        <BookHeading>Trésor</BookHeading>
        <p>
          Chaque personnage retrouve dans son casier l’objet qui lui a été confisqué ainsi que son équipement. La clé des fers est suspendue près de la porte.
        </p>

        <BookHeading>L’espion</BookHeading>
        <p>
          Un espion du Thalmor, <Pnj slug="operative-elyndor">Elyndor</Pnj>, est entré dans la salle par le passage secret, qui s’ouvre derrière les dernières étagères. Il vient de trouver le dossier. Dalia a entendu quelqu’un fouiller au fond de la salle, mais n’ose pas laisser ses blessés sans défense. Elle en avertit les personnages s’ils acceptent de l’aider. Dans le cas contraire, il faut réussir un jet de Perception DD 12 pour apercevoir la lueur d’une lampe derrière les étagères. Si personne ne va voir, Elyndor repart avec le dossier par le passage secret, qui débouche sous l’arcade, et rejoint Larethil dans la cour (zone 5).
        </p>
        <p>
          Seul contre plusieurs adversaires, Elyndor préfère négocier. « Laissez-moi cet étui, et je vous indique une sortie que personne ne garde. » Si les personnages acceptent, il leur révèle l’existence d’une porte oubliée au nord de la cour, cachée derrière de vieux tonneaux, qu’il a découverte pendant l’assaut. L’information est exacte, mais il profite de la discussion pour mémoriser leurs visages.
        </p>
        <p>
          Les personnages peuvent lui dérober le dossier en réussissant un jet de Vol à la tire ou de Furtivité DD 13. En cas d’échec, il s’enfuit par le passage secret en l’emportant. S’il est attaqué, Elyndor recule vers le passage sans riposter. Il abandonne le dossier s’il perd la moitié de sa Santé, et parvient à s’échapper avec s’il est encore debout à la fin du deuxième tour.
        </p>

        <RuleBox title="Le dossier" label="Document">
          <p>
            Cet étui de cuir est fermé par un cachet de cire représentant trois plumes autour d’un œil, l’emblème secret du Thalmor. Il contient trois documents.
          </p>
          <p>
            <strong>Une liste d’achats.</strong> Elle recense des centaines de pièces de machines anciennes, toutes livrées sur un chantier proche d’Alinor, la capitale des Hauts-Elfes.
          </p>
          <p>
            <strong>Une carte.</strong> Elle indique l’emplacement d’une ruine appelée l’Airain creux. Ses annotations sont incompréhensibles sans l’aide d’un érudit.
          </p>
          <p>
            <strong>Un ordre.</strong> « Terminez les achats avant l’hiver. Faites taire tous ceux qui ont lu ces comptes. » Il est signé Vaelion Sul, un archimage haut-elfe qui est l’adversaire principal de la campagne.
          </p>
          <p>
            S’rifa a découvert cette carte trois semaines plus tôt et en a cousu une copie dans la doublure de sa veste. Elle n’en parle pas cette nuit, mais cette copie permet de poursuivre la campagne si les personnages perdent le dossier.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="3. L’infirmerie">
        <ALire>
          <p>
            Les flammes courent le long des lits et lèchent déjà le plafond. Au milieu de la pièce, un très jeune soldat est étendu sur le dos, la jambe prise sous une poutre. Il essaie de la soulever avec un manche à balai.
          </p>
        </ALire>
        <p>
          Quintus, un soldat de dix-neuf ans, apportait chaque matin de l’eau aux prisonniers. Il porte autour du cou la clé de la poterne, une petite porte à l’arrière du fort, et la promet aux personnages s’ils le dégagent. « J’ai la clé de la poterne, là, à mon cou. C’est la petite porte de derrière. Sortez-moi de là et je vous la donne. » Dalia, de l’autre côté du couloir, l’entend appeler, mais ne peut pas quitter ses deux blessés.
        </p>
        <p>
          Soulever la poutre coûte 1 cran et demande un jet d’Athlétisme DD 12. En cas d’échec, Quintus est libéré malgré tout, mais la poutre retombe : le personnage subit 1d6 dégâts et le groupe perd 1 cran supplémentaire. Quintus remet alors sa clé et suit le groupe en boitant.
        </p>
        <p>
          Les personnages peuvent aussi prendre la clé et abandonner Quintus. Dans les deux cas, des soldats en fuite ont vu la scène depuis le couloir, sans s’arrêter. Leur récit parviendra au village de Puits-Maigre avant les personnages et déterminera l’accueil qui leur sera réservé au scénario 3.
        </p>
      </BookSection>

      <BookSection title="4. Le bureau du capitaine">
        <p>
          Cette pièce occupe la tour sud, au bout du couloir. Elle est détruite lorsque l’horloge atteint 4 crans.
        </p>
        <ALire>
          <p>
            De larges fissures parcourent les murs de ce bureau rond. Un homme aux cheveux gris, une cuirasse passée sur sa chemise de nuit, jette des brassées de papiers dans un poêle. Une seule lettre est restée sur la table.
          </p>
        </ALire>
        <p>
          Le <Pnj slug="captain-rorik-varo">capitaine Rorik Varo</Pnj> commande le fort. Il brûle ses archives pour qu’elles ne tombent pas aux mains des Hauts-Elfes et soupçonne d’abord les personnages d’avoir aidé ces derniers à entrer. « Dehors ! Non. Restez là. Qui leur a ouvert ? C’est vous ? » Il ignore pourquoi Ammar est détenu, mais sait qu’on lui a ordonné de le cacher, même à ses propres hommes.
        </p>
        <p>
          Un personnage peut le convaincre de leur innocence en réussissant un jet de Discours DD 12, avec un bonus de +2 s’il lui montre le cachet du dossier. Varo se penche alors à la fenêtre et crie à ses derniers archers, retranchés sur les remparts, de laisser passer le groupe et de le couvrir. Il confie ensuite aux personnages la lettre restée sur sa table, dans laquelle le conseiller Daro lui ordonnait de cacher Ammar (voir ci-dessous). En cas d’échec, il crie par la même fenêtre qu’on les arrête. Ses hommes sont trop occupés à se défendre pour intervenir aussitôt, mais ils poursuivront le groupe au scénario 2.
        </p>
        <p>
          Il est également possible de le voler pendant qu’un personnage détourne son attention. Aucun jet n’est nécessaire. Le groupe obtient la lettre et une carte des collines, qui donne un bonus de +2 au premier jet du scénario 2. Varo découvre rapidement le vol et lance ses soldats à leur poursuite.
        </p>
        <p>
          Quelle que soit l’issue de la rencontre, Varo quitte la tour juste avant son effondrement et survit à la nuit.
        </p>

        <BookHeading>La lettre</BookHeading>
        <p>
          Ce courrier porte la signature du conseiller Daro, un homme influent de la Cité impériale. Il ordonne à Varo de détenir Ammar dans le plus grand secret. La lettre prouve que l’Empire connaissait les agissements du Thalmor, et sera utile au scénario 8.
        </p>
      </BookSection>

      <BookSection title="5. La cour">
        <p>
          La grande porte, l’escalier des remparts et la grille de l’égout se trouvent tous de l’autre côté de la cour. Seule la porte du nord, que connaissent les personnages qui ont accepté le marché d’Elyndor, s’ouvre à quelques pas de l’arcade (voir « Quitter le fort »). Lorsque le groupe décide de traverser la cour, lisez ou paraphrasez le texte suivant. Si l’horloge a atteint 5 crans, reportez-vous plutôt à « Si les personnages arrivent trop tard ».
        </p>
        <ALire>
          <p>
            Le vent chasse la fumée et découvre la cour, éclairée par l’incendie des écuries. Au centre, un mage elfe garde les bras levés. Au-dessus de lui, la pluie s’est arrêtée. Des milliers de gouttes rougies par le feu restent suspendues dans les airs.
          </p>
          <p>
            Quatre soldats en armure dorée encadrent un homme à genoux, les mains liées. Près d’eux se tient une grande femme vêtue d’une robe claire, sans une tache de boue. Elle tourne la tête et vous regarde.
          </p>
        </ALire>
        <Plan id="act-i/prison-escape" cle="cour" />
        <p>
          La femme est Larethil, et le prisonnier est Ammar. Larethil tient son prisonnier, mais il lui manque encore le dossier. Elle attend qu’Elyndor le lui rapporte. Même après son retour, elle reste dans la cour jusqu’à ce que l’horloge atteigne 5 crans, le temps que ses soldats finissent de fouiller le fort. Si les personnages portent l’étui à la vue de tous, elle le remarque aussitôt.
        </p>
        <p>
          La suie et la fumée masquent les visages des personnages. Larethil voit combien ils sont, mais ne pourrait pas les décrire. Leurs portraits ne seront ressemblants que si un autre témoin les a vus de plus près.
        </p>
        <p>
          Elle a l’ordre de ne laisser aucun témoin, mais préfère éviter le combat. L’incendie et l’effondrement du fort effaceront les traces de l’attaque, alors que le corps d’un seul de ses soldats, retrouvé dans les ruines, suffirait à accuser le Thalmor. Elle demande donc poliment aux personnages de redescendre dans les cachots. « Retournez en bas, s’il vous plaît. Mes soldats ne vous feront aucun mal. Vous avez ma parole. » Elle ne ment pas, mais elle sait que le bâtiment va s’effondrer sur eux.
        </p>
        <p>
          S’ils refusent, Larethil ajuste ses gants et ordonne à deux soldats de les ramener de force dans les cachots, tandis que les deux autres gardent Ammar. Les personnages disposent d’un tour pour agir avant que les soldats ne les atteignent.
        </p>
        <p>
          Ammar comprend que Larethil les envoie à la mort. « N’y allez pas, tout va s’écrouler ! Je m’appelle Ammar al-Rihad. J’ai volé leurs comptes. Ils construisent quelque chose d’énorme, à Alinor. Aidez-moi ! » Un soldat le fait taire d’un coup de gantelet.
        </p>
        <p>
          Les soldats du Thalmor sont trop puissants pour des personnages débutants. Prévenez clairement les joueurs que seules la ruse ou la rapidité leur permettront de sauver Ammar.
        </p>

        <BookHeading>Délivrer Ammar</BookHeading>
        <p>
          Les personnages peuvent arracher Ammar à ses gardes et atteindre l’issue de leur choix en réussissant un jet d’Athlétisme, de Discours ou d’Illusion DD 15. Le DD passe à 13 s’ils provoquent une diversion, par exemple en libérant les chevaux des écuries, ou si les archers de Varo les soutiennent. En cas d’échec, les soldats reprennent leur prisonnier. Les personnages doivent alors gagner une issue sans lui (voir « Fuir sans Ammar »).
        </p>
        <p>
          Larethil accepte aussi d’échanger Ammar contre le dossier. Elle laisse les personnages quitter la cour, conformément à sa promesse, puis envoie ses soldats à leur poursuite dès qu’ils en sont sortis.
        </p>
        <p>
          Ammar a deux côtes cassées et ne peut pas s’enfuir seul. Si le groupe le délivre puis l’abandonne, il meurt dans l’effondrement du fort, après avoir remis aux personnages le bâton décrit ci-dessous.
        </p>

        <BookHeading>Fuir sans Ammar</BookHeading>
        <p>
          Les personnages peuvent aussi gagner une issue sans secourir Ammar. Ils effectuent un jet de groupe d’Athlétisme ou de Furtivité DD 12, que la moitié d’entre eux au moins doit réussir. En cas d’échec, ils passent malgré tout, mais les soldats les frappent au passage et chacun subit 1d6 dégâts.
        </p>
        <p>
          Lorsqu’ils courent devant lui, Ammar jette à leurs pieds la moitié d’un petit bâton en os, fendu dans la longueur. Larethil quitte ensuite le fort avec son prisonnier. Le bâton est un signe de reconnaissance : l’un de ses amis possède l’autre moitié. Les personnages l’apprendront au scénario 3.
        </p>
        <p>
          S’ils obéissent à Larethil et redescendent, le plafond des cachots se fissure peu après. Ils ont le temps de remonter, mais Larethil est déjà partie. Placez l’horloge à 5 crans et reportez-vous au paragraphe suivant.
        </p>

        <BookHeading>Si les personnages arrivent trop tard</BookHeading>
        <p>
          À partir de 5 crans, Larethil et le gros de ses troupes ont quitté la cour. Les personnages aperçoivent les derniers soldats qui poussent Ammar vers la grande porte, et celui-ci laisse tomber dans la boue la moitié d’un petit bâton en os (voir « Fuir sans Ammar »).
        </p>

        <BookHeading>Reprendre le dossier</BookHeading>
        <p>
          Si Elyndor s’est enfui avec le dossier avant que l’horloge n’atteigne 5 crans, il traverse la cour pour le remettre à Larethil. Les personnages ont alors une dernière occasion de s’en emparer, avec un jet de Vol à la tire ou de Furtivité DD 13.
        </p>

        <BookHeading>En cas de défaite</BookHeading>
        <p>
          Si les personnages sont vaincus, Larethil retient ses soldats. Des prisonniers achevés par des lames elfes accuseraient le Thalmor, alors que l’effondrement du fort passera pour la cause de leur mort. Elle les abandonne donc dans la cour, fait reprendre le dossier s’ils le portaient et emmène Ammar. Certaine qu’ils vont mourir, elle ne cherche pas à voir leurs visages sous la suie. Placez l’horloge à 5 crans. Les personnages reprennent connaissance quelques minutes plus tard avec 1 point de Santé et une Blessure, et trouvent près d’eux la moitié du bâton en os. Une sentinelle les aperçoit lorsqu’ils quittent le fort et donne l’alerte.
        </p>
      </BookSection>

      <BookSection title="Quitter le fort">
        <p>
          Les soldats de Larethil surveillent la grande porte, même après son départ. Les personnages doivent donc emprunter l’une des issues suivantes. Chacune leur donne une certaine avance sur leurs poursuivants, appelée <strong>Distance</strong>. Notez sa valeur, car elle servira dès le début du scénario 2.
        </p>
        <p>
          <strong>Les remparts (Distance 2).</strong> L’escalier se trouve dans l’angle sud-est de la cour. Les personnages montent sur le mur d’enceinte et redescendent de l’autre côté, sous le tir des archers elfes. Chacun effectue un jet d’Athlétisme DD 11, ou DD 9 si les archers de Varo les couvrent. En cas d’échec, le personnage est touché par une flèche et subit 1d8 dégâts.
        </p>
        <p>
          <strong>L’égout (Distance 3).</strong> Ce conduit part d’une grille située dans l’angle nord-est de la cour et mène à la poterne. Les Hauts-Elfes, qui l’ont emprunté pour entrer, ne le surveillent plus. La traversée ne demande pas de jet, mais coûte 1 cran. La clé de Quintus et celles de Brolin ouvrent la grille et la poterne. Sans clé, il faut réussir un jet de Crochetage DD 12. En cas d’échec, la grille finit par céder et le groupe perd 1 cran supplémentaire. Si l’horloge atteint 6 crans pendant la traversée, le conduit s’effondre juste derrière les personnages, qui subissent les effets de la chute de pierres.
        </p>
        <p>
          <strong>La porte du nord (Distance 3).</strong> Seuls les personnages qui ont accepté le marché d’Elyndor connaissent cette issue, située à quelques pas de l’arcade. Ils peuvent longer le mur dans la fumée et l’atteindre sans jet et sans affronter Larethil, à condition de renoncer à Ammar. Celui-ci les aperçoit, mais se tait pour ne pas les trahir. Il attend que ses gardes tournent la tête et fait rouler vers eux la moitié d’un petit bâton en os (voir « Fuir sans Ammar »).
        </p>
        <p>
          Le passage secret relie seulement l’arcade à la salle des casiers et ne permet pas de sortir du fort.
        </p>
      </BookSection>

      <Adversaires
        liste={[
          { nom: 'Garde du fort', nombre: '1 ou 2', sante: 8, garde: 11, attaque: 11, degats: '1d6', note: 'Fuit à la moitié de sa Santé. Brolin a le même profil.' },
          { nom: 'Vétéran du Thalmor', nombre: '4 dans la cour', sante: 12, garde: 12, attaque: 13, degats: '1d8', note: 'Vise le porteur du dossier. Mêmes chiffres pour Elyndor, qui fuit à la moitié de sa Santé.' },
          { nom: 'Mage de bataille', nombre: '1 dans la cour', sante: 12, garde: 13, attaque: 14, degats: '1d10', note: 'Se tient à distance et bouche les issues avec de la fumée.' },
          { nom: 'Justicière Larethil', sante: 22, garde: 14, attaque: 14, degats: '1d8', note: 'Deux attaques par tour. Si le groupe recule, elle s’en va.' }
        ]}
      />

      <BookSection title="Conclusion">
        <p>Lorsque les personnages ont quitté l’enceinte du fort, lisez ou paraphrasez le texte suivant.</p>
        <ALire>
          <p>
            Vous atteignez les premiers rochers et vous vous jetez à couvert. Derrière vous, un mur entier du fort bascule et s’écrase dans la cour que vous venez de traverser. Une gerbe d’étincelles monte dans la nuit.
          </p>
          <p>
            Devant vous, il n’y a plus ni mur ni grille, seulement la montagne qui descend dans l’obscurité. Mais des torches contournent déjà les remparts, et des soldats cherchent vos traces dans la boue.
          </p>
        </ALire>
        <p>
          S’rifa attend les personnages derrière les rochers, à moins qu’ils ne soient partis sans elle. Elle leur explique que les Hauts-Elfes sont officiellement en paix avec l’Empire : un seul témoin de l’attaque suffirait à déclencher une guerre. Elle propose de rejoindre Puits-Maigre, un village situé à l’ouest, de l’autre côté de la frontière. Il se trouve en Lenclume, une province dont les habitants détestent les Hauts-Elfes.
        </p>
        <p>
          En l’absence de S’rifa, Ammar, Brolin ou Quintus fournit ces informations. Si les personnages sont seuls, considérez qu’ils les connaissent déjà.
        </p>
        <p>
          Le scénario s’achève lorsque les soldats découvrent leurs traces. Le scénario 2 commence à cet instant.
        </p>

        <RuleBox title="Une vision du fort" label="Événement étrange">
          <p>
            Au moment de s’éloigner, un personnage de votre choix se retourne et voit le fort intact, sans la moindre flamme. La vision disparaît aussitôt.
          </p>
          <p>
            Il ne s’agit pas d’une illusion, et les Hauts-Elfes du fort n’y sont pour rien. Très loin de là, à Alinor, le Thalmor essaie le Numidium, un géant de bronze capable de dérégler le temps. À chaque essai, le monde tel qu’il aurait pu être devient visible un instant. Le personnage a donc vu un monde où l’attaque n’a jamais eu lieu.
          </p>
          <p>
            Le vrai fort reste détruit. Si les personnages y retournent, ils ne trouvent que des ruines en flammes et des soldats qui les cherchent, et perdent 1 point de Distance.
          </p>
          <p>
            N’en révélez pas la cause aux joueurs. D’autres visions se produiront dans les scénarios suivants, et leur origine sera expliquée au scénario 10.
          </p>
        </RuleBox>

        <BookHeading>Progression</BookHeading>
        <p>
          Chaque personnage gagne +1 dans une compétence qu’il a utilisée pendant ce scénario.
        </p>

        <BookHeading>Conséquences</BookHeading>
        <p>
          Notez les événements qui se sont produits pendant la partie. Le tableau suivant indique leurs effets sur la suite de la campagne.
        </p>
        <Bilan
          lignes={[
            { fait: 'Le groupe a le dossier.', change: 'Il détient la preuve des achats secrets du Thalmor, et Larethil cherche à la récupérer.', quand: 'Scénarios 2 à 4' },
            { fait: 'Le Thalmor a repris le dossier.', change: 'Le groupe peut encore obtenir la copie de la carte que possède S’rifa.', quand: 'Scénario 2 ou 3' },
            { fait: 'Ammar est libre.', change: 'Il accompagne le groupe et lui révèle toute l’affaire une fois au village.', quand: 'Scénarios 2 et 3' },
            { fait: 'Ammar est prisonnier ou mort.', change: 'Le groupe possède la moitié d’un petit bâton en os, qu’un ami d’Ammar reconnaîtra en ville.', quand: 'Scénarios 3 et 4' },
            { fait: 'Dalia a inscrit les personnages sur la liste des morts.', change: 'Les avis de recherche ne mentionnent pas leurs noms.', quand: 'Scénario 3' },
            { fait: 'Quintus est sauvé.', change: 'Le village leur réserve un accueil chaleureux.', quand: 'Scénario 3' },
            { fait: 'Quintus a été abandonné.', change: 'Le village se montre hostile.', quand: 'Scénario 3' },
            { fait: 'Le groupe a la lettre du capitaine Varo.', change: 'Elle donne un bonus de +2 pour convaincre le conseiller Daro, son auteur, ou la légate Serena, à qui il avait dissimulé l’affaire.', quand: 'Scénario 8' },
            { fait: 'Varo croit à l’innocence des personnages.', change: 'Il égare les poursuivants. Distance +1.', quand: 'Scénario 2' },
            { fait: 'Varo les croit coupables, ou ils ne l’ont pas rencontré.', change: 'Des soldats impériaux les poursuivent également.', quand: 'Scénario 2' },
            { fait: 'Brolin a été volé et abandonné, ou Elyndor a vu leurs visages.', change: 'Les portraits des avis de recherche sont ressemblants.', quand: 'Scénario 3' },
            { fait: 'S’rifa accompagne le groupe.', change: 'Elle sert de guide dans les collines et donne un bonus de +2 à un jet.', quand: 'Scénario 2' },
            { fait: 'Le groupe est parti sans S’rifa.', change: 'Elle atteint le village avant eux et vend sa copie de la carte à un faussaire.', quand: 'Scénario 3' }
          ]}
        />
      </BookSection>
    </ScenarioPage>
  )
}
