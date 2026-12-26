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
          Les personnages sont enfermés depuis plusieurs semaines à Fort Brisegrès, une prison impériale perdue dans la montagne. Cette nuit, des soldats elfes prennent le fort d’assaut. Un incendie se déclare, le bâtiment menace de s’effondrer, et les personnages doivent en sortir avant qu’il ne soit trop tard.
        </p>
        <p>
          Rien ne les empêche de chercher la sortie tout de suite. Mais leurs affaires sont enfermées à l’étage, un soldat blessé appelle à l’aide, et les documents que veulent les elfes sont encore dans le fort. Ce que les personnages prennent le temps de sauver cette nuit-là aura des conséquences pendant toute la campagne.
        </p>

        <BookHeading>Contexte</BookHeading>
        <p>
          <Pnj slug="ammar-al-rihad">Ammar al-Rihad</Pnj> était le comptable d’un riche marchand. En tenant ses registres, il a découvert que les Hauts-Elfes achetaient en secret des centaines de pièces de machines anciennes. Il a volé trois documents qui le prouvaient et les a remis à l’Empire.
        </p>
        <p>
          Mais l’Empire craint par-dessus tout une nouvelle guerre contre les Hauts-Elfes, et il a étouffé l’affaire. Ammar a été enfermé à Fort Brisegrès, dans une pièce isolée au-dessus des cachots. Ses preuves dorment à l’étage, dans un étui de cuir que cette campagne appelle <strong>le dossier</strong>.
        </p>
        <p>
          Le Thalmor, la faction qui gouverne les Hauts-Elfes, a fini par retrouver Ammar. Il envoie la justicière <Pnj slug="justiciar-larethil">Larethil</Pnj> au fort, à la tête d’une douzaine de soldats. Elle doit reprendre le comptable et le dossier, puis éliminer tous les témoins.
        </p>
        <p>
          Le mois dernier, le gardien des cachots a vendu un plan du fort à un marchand elfe, qui était en réalité un espion du Thalmor. Grâce à ce plan, quelques soldats se sont introduits par l’égout, un conduit qui relie la cour à la poterne, une petite porte à l’arrière du fort. Ils ont refermé la grille derrière eux, égorgé les sentinelles et ouvert la grande porte au reste de la troupe.
        </p>
        <p>
          Les pièces achetées servent à reconstruire le Numidium, un géant de métal capable de raser une ville. Personne au fort ne s’en doute, et les personnages ne le découvriront qu’au scénario 10.
        </p>
      </BookSection>

      <BookSection title="Préparer la partie">
        <p>
          Avant de commencer, demandez à chaque joueur pourquoi son personnage est en prison et quel objet on lui a confisqué à son arrivée. Si vous avez joué l’arrivée au fort décrite dans l’<Link href="/campagne/scenarios/act-i">acte I</Link>, vous connaissez déjà les réponses. Les objets confisqués se trouvent dans la salle des casiers (zone 2).
        </p>
        <Plan id="act-i/prison-escape" cle="fort" />

        <RuleBox title="L’horloge du fort" label="Règle">
          <p>
            Une horloge de six crans représente le temps qu’il reste aux personnages. Lorsqu’ils sortent de leur cellule, dessinez un cercle divisé en six parts et posez-le à la vue de tous. Chaque fois que le groupe perd du temps, cochez un cran. L’horloge s’arrête pendant les combats.
          </p>
          <p>
            Annoncez toujours le coût d’une action avant que les joueurs ne se décident. Voici ce qui se produit à mesure que l’horloge avance.
          </p>
          <ul className="mb-4 list-disc space-y-2 pl-6">
            <li><strong>2 crans.</strong> La fumée envahit les couloirs. Les personnages ont un malus de -2 à leurs jets de Perception.</li>
            <li><strong>4 crans.</strong> La tour sud s’effondre, et la zone 4 n’est plus accessible. Si les personnages n’ont pas pris le dossier, l’espion Elyndor s’enfuit avec.</li>
            <li><strong>5 crans.</strong> Larethil quitte le fort avec Ammar.</li>
            <li><strong>6 crans.</strong> L’égout s’effondre et ne peut plus servir d’issue. Chaque personnage doit réussir un jet d’Athlétisme DD 12 ou subir 1d6 dégâts sous une pluie de pierres.</li>
          </ul>
        </RuleBox>
        <RuleBox title="Réussites et échecs" label="Règle">
          <p>
            Dans ce scénario, un jet est un échec s’il manque au moins 5 points pour atteindre le DD. S’il manque de 1 à 4 points, l’action réussit quand même, mais vous ajoutez une petite complication de votre choix. Sauf indication contraire, un échec coûte 1 cran. Le détail se trouve dans <Link href="/regles">les règles</Link>.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="1. Les cachots">
        <p>
          Les cachots se trouvent sous le bâtiment principal. Les personnages y partagent la même cellule, ou deux cellules voisines s’ils sont nombreux. Les fers qu’ils portent aux poignets leur imposent un malus de -2 aux jets d’Athlétisme. Pour toute arme, ils n’ont qu’une chaîne ou un barreau descellé, qui inflige 1d6 dégâts.
        </p>
        <p>
          Lorsque les joueurs sont prêts, lisez ou paraphrasez le texte suivant.
        </p>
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
          La cellule d’en face est celle de <Pnj slug="srifa">S’rifa</Pnj>, une contrebandière khajiite arrêtée il y a peu. Comme beaucoup de Khajiits, elle parle d’elle-même à la troisième personne. La voilà libre, mais l’idée de monter seule la terrifie. Elle propose donc un marché aux personnages : elle crochète leur serrure, et ils passent devant. « S’rifa ouvre, et vous marchez les premiers. S’rifa est petite. Les elfes viseront les gros. »
        </p>
        <p>
          Si les personnages acceptent, S’rifa ouvre leur grille sans jet et les accompagne dans le fort, dont elle connaît chaque recoin. Au moment de traverser la cour, elle leur montre la grille de l’égout, dans l’angle nord-est. « S’rifa passe entre les barreaux. Vous, non. Trouvez la clé, ou forcez la serrure. S’rifa n’attend pas ici. » Puis elle disparaît dans la fumée. Les personnages la retrouveront dehors, à la fin du scénario.
        </p>
        <p>
          Les personnages peuvent aussi se passer d’elle, en forçant la grille (Athlétisme DD 10) ou en crochetant la serrure (Crochetage DD 10). En cas d’échec, la grille cède dans un vacarme terrible qui coûte 1 cran et attire un garde du fort. L’homme est seul, paniqué, et se laisse aussi bien raisonner que combattre. S’rifa, de son côté, s’enfuit sans les personnages et leur en garde rancune.
        </p>

        <BookHeading>Les autres prisonniers</BookHeading>
        <p>
          Quatre autres détenus appellent à l’aide, dont un colosse à l’oreille mutilée. Au scénario 2, un de ses amis demandera de ses nouvelles. Libérer les quatre prisonniers coûte 1 cran. Ils s’égaillent dans le fort et attirent l’attention des soldats, ce qui donne au groupe un bonus de +2 à son prochain jet de Furtivité.
        </p>

        <BookHeading>Le gardien</BookHeading>
        <p>
          À peine la cellule ouverte, <Pnj slug="warden-brolin">Brolin</Pnj>, le gardien des cachots, dévale l’escalier pour se cacher. Il vient de voir mourir un camarade et n’a aucune envie de se battre. En découvrant la cellule ouverte, il pointe un doigt tremblant vers les personnages. « Vous, vous retournez là-dedans ! » Un cri retentit à l’étage. Brolin se retourne vers l’escalier, puis vers eux. « Non, attendez. Me laissez pas tout seul ici. »
        </p>
        <p>
          Si S’rifa est présente, elle l’accuse aussitôt : elle payait son silence, et il l’a quand même dénoncée au capitaine.
        </p>
        <p>
          Si les personnages promettent de le protéger, Brolin leur retire leurs fers et les suit, avec les clés de toutes les portes du fort. En chemin, il finit par avouer qu’il a vendu un plan du bâtiment à un marchand elfe, le mois dernier. Ce plan montrait les deux chemins des contrebandiers. L’égout mène de la poterne à la cour. Un passage secret, caché dans l’épaisseur des murs, monte ensuite de l’arcade à la salle des casiers (zone 2).
        </p>
        <p>
          Les personnages peuvent aussi s’emparer de ses clés, qui ouvrent les fers et toutes les serrures du fort, en réussissant un jet de Discours ou de Vol à la tire DD 10. En cas d’échec, Brolin laisse tomber le trousseau dans une rigole, et il faut 1 cran pour l’y repêcher. Si les personnages abandonnent Brolin sur place, il tombe aux mains des elfes et leur décrit le groupe avec précision.
        </p>

        <BookHeading>Quitter les cachots</BookHeading>
        <p>
          L’escalier des cachots débouche sous une arcade, au bord de la cour (zone 5). La cour grouille de soldats elfes, mais une épaisse fumée dissimule les personnages. Sous l’arcade, un second escalier monte à l’étage, vers la salle des casiers (zone 2), l’infirmerie (zone 3) et le bureau du capitaine (zone 4).
        </p>
        <p>
          Le corps d’un garde nommé Marcus gît en travers des dernières marches. Son épée n’a pas quitté le fourreau, et sa poitrine porte une brûlure bleutée, laissée par un sort. Au scénario 2, on accusera les personnages de l’avoir tué. S’ils ont remarqué la brûlure, ils pourront prouver leur innocence.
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
          La <Pnj slug="sergeant-dalia-cassia">sergente Dalia Cassia</Pnj> commande la garde de nuit. Elle refuse d’abandonner ses deux blessés, mais elle est incapable de les porter seule, et les seuls bras disponibles sont ceux de prisonniers évadés. Elle ravale donc sa fierté et propose un marché : « Prenez celui-ci par les épaules. Aidez-moi à les descendre, et vos affaires sont à vous. »
        </p>
        <p>
          Si les personnages acceptent, Dalia les laisse ouvrir leurs casiers. Elle inscrit aussi leurs noms sur la liste des morts, de sorte que les elfes ignoreront leur identité.
        </p>
        <p>
          Descendre les blessés coûte 1 cran. Dalia les cache sous l’arcade, au bas de l’escalier, où la fumée les dissimule. Elle attendra que les soldats se lancent à la poursuite des personnages pour faire sortir ses hommes par la grande porte.
        </p>
        <p>
          Si les personnages refusent et forcent le passage, Dalia s’écarte sans combattre. Les elfes trouveront alors leurs noms dans le registre du fort.
        </p>

        <BookHeading>Trésor</BookHeading>
        <p>
          Chaque personnage retrouve dans son casier son équipement et l’objet qu’on lui a confisqué. La clé des fers est accrochée près de la porte.
        </p>

        <BookHeading>L’espion</BookHeading>
        <p>
          <Pnj slug="operative-elyndor">Elyndor</Pnj>, un espion du Thalmor, est entré par le passage secret, qui s’ouvre derrière les dernières étagères. Il vient de mettre la main sur le dossier. Dalia l’a entendu fouiller, mais n’ose pas laisser ses blessés sans défense, et elle prévient les personnages s’ils acceptent de l’aider. Dans le cas contraire, il leur faut réussir un jet de Perception DD 12 pour apercevoir la lueur d’une lampe au fond de la salle.
        </p>
        <p>
          Si personne ne va voir, Elyndor repart avec le dossier par le passage secret, débouche sous l’arcade et rejoint Larethil dans la cour (zone 5).
        </p>
        <p>
          Seul contre plusieurs adversaires, Elyndor préfère négocier. « Laissez-moi cet étui, et je vous indique une sortie que personne ne garde. » Si les personnages acceptent, il leur révèle l’existence d’une porte oubliée au nord de la cour, cachée derrière de vieux tonneaux, qu’il a repérée pendant l’assaut. Il dit vrai, mais il profite de la discussion pour graver leurs visages dans sa mémoire.
        </p>
        <p>
          Les personnages peuvent lui dérober le dossier en réussissant un jet de Vol à la tire ou de Furtivité DD 13. En cas d’échec, Elyndor s’enfuit avec l’étui par le passage secret.
        </p>
        <p>
          S’il est attaqué, il recule vers le passage sans rendre les coups. Il lâche le dossier dès qu’il a perdu la moitié de sa Santé. S’il l’a encore en main à la fin du deuxième tour, il s’échappe avec l’étui.
        </p>

        <RuleBox title="Le dossier" label="Document">
          <p>
            Cet étui de cuir est fermé par un cachet de cire qui représente trois plumes d’aigle, l’emblème des complices de Vaelion Sul au sein du Thalmor. Il contient trois documents.
          </p>
          <p>
            <strong>Une liste d’achats.</strong> Elle recense des centaines de pièces de machines anciennes, toutes livrées sur un chantier proche d’Alinor, la capitale des Hauts-Elfes.
          </p>
          <p>
            <strong>Une carte.</strong> Elle indique l’emplacement d’une ruine appelée l’Airain creux. Ses annotations sont incompréhensibles sans l’aide d’un érudit.
          </p>
          <p>
            <strong>Un ordre.</strong> « Terminez les achats avant l’hiver. Faites taire tous ceux qui ont lu ces comptes. » Il est signé Vaelion Sul, un archimage haut-elfe et l’adversaire principal de la campagne.
          </p>
          <p>
            S’rifa est tombée sur cette carte trois semaines plus tôt et en a cousu une copie dans la doublure de sa veste. Elle n’en souffle pas un mot cette nuit. Si les personnages perdent le dossier, cette copie permettra à la campagne de continuer.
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
          Quintus, dix-neuf ans, apportait chaque matin de l’eau aux prisonniers. Il reconnaît les personnages et leur montre une clé, pendue à une ficelle. « J’ai la clé de la poterne, là, à mon cou. C’est la petite porte de derrière. Sortez-moi de là et je vous la donne. » De l’autre côté du couloir, Dalia l’entend appeler, mais elle ne peut pas quitter ses deux blessés.
        </p>
        <p>
          Soulever la poutre coûte 1 cran et demande un jet d’Athlétisme DD 12. En cas d’échec, Quintus parvient à se dégager, mais la poutre retombe : le personnage qui la soulevait subit 1d6 dégâts, et le groupe perd 1 cran supplémentaire. Une fois libre, quel que soit le résultat du jet, Quintus remet sa clé aux personnages et les suit en boitant.
        </p>
        <p>
          Les personnages peuvent aussi prendre la clé et laisser Quintus sous sa poutre. Quel que soit leur choix, des soldats en fuite ont vu la scène depuis le couloir, sans s’arrêter. Leur récit atteindra le village de Puits-Maigre avant le groupe et décidera de l’accueil qu’il y recevra au scénario 3.
        </p>
      </BookSection>

      <BookSection title="4. Le bureau du capitaine">
        <p>
          Cette pièce occupe la tour sud, au bout du couloir. La tour s’effondre lorsque l’horloge atteint 4 crans.
        </p>
        <ALire>
          <p>
            De larges fissures parcourent les murs de ce bureau rond. Un homme aux cheveux gris, une cuirasse passée sur sa chemise de nuit, jette des brassées de papiers dans un poêle. Une seule lettre est restée sur la table.
          </p>
        </ALire>
        <p>
          Le <Pnj slug="captain-rorik-varo">capitaine Rorik Varo</Pnj> commande le fort et brûle ses archives pour qu’elles ne tombent pas aux mains des elfes. Son premier réflexe est de soupçonner les personnages de les avoir fait entrer. « Dehors ! Non. Restez là. Qui leur a ouvert ? C’est vous ? »
        </p>
        <p>
          Varo ignore pourquoi Ammar est détenu. Il sait seulement qu’il a reçu l’ordre de le cacher, même à ses propres hommes.
        </p>
        <p>
          Un personnage peut le convaincre de leur innocence en réussissant un jet de Discours DD 12, avec un bonus de +2 s’il lui montre le cachet du dossier.
        </p>
        <p>
          En cas de réussite, Varo se penche à la fenêtre et crie à ses derniers archers, retranchés sur les remparts, de laisser passer le groupe et de le couvrir. Il confie ensuite aux personnages la lettre restée sur sa table, celle du conseiller Daro qui lui ordonnait de cacher Ammar (voir ci-dessous).
        </p>
        <p>
          En cas d’échec, Varo hurle à ses hommes d’arrêter le groupe. Ses hommes ont trop à faire pour obéir sur-le-champ, mais ils se lanceront à sa poursuite au scénario 2.
        </p>
        <p>
          Les personnages peuvent aussi le voler pendant que l’un d’eux détourne son attention, sans qu’aucun jet soit nécessaire. Ils obtiennent la lettre et une carte des collines, qui donne un bonus de +2 au premier jet du scénario 2. Varo s’en aperçoit rapidement et lance ses soldats à leurs trousses.
        </p>
        <p>
          Quelle que soit l’issue de la rencontre, Varo quitte la tour juste avant qu’elle ne s’effondre et survit à la nuit.
        </p>

        <BookHeading>La lettre</BookHeading>
        <p>
          Ce courrier est signé du conseiller Daro, un homme influent de la Cité impériale, qui ordonne à Varo de détenir Ammar dans le plus grand secret. Il prouve que l’Empire connaissait les agissements du Thalmor et sera utile au scénario 8.
        </p>
      </BookSection>

      <BookSection title="5. La cour">
        <p>
          La grande porte, l’escalier des remparts et la grille de l’égout se trouvent de l’autre côté de la cour, au-delà des soldats elfes. Une seule issue est plus proche : la porte du nord, à quelques pas de l’arcade, que seuls connaissent les personnages qui ont accepté le marché d’Elyndor (voir « Quitter le fort »).
        </p>
        <p>
          Lorsque le groupe décide de traverser la cour, lisez ou paraphrasez le texte suivant. Si l’horloge a atteint 5 crans, reportez-vous plutôt à « Si les personnages arrivent trop tard ».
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
          La femme est Larethil, et l’homme à genoux est Ammar. Larethil tient son prisonnier, mais il lui manque encore le dossier, qu’Elyndor est chargé de lui rapporter. Même après le retour de l’espion, elle reste dans la cour jusqu’à ce que l’horloge atteigne 5 crans, le temps que ses soldats finissent de fouiller le fort. Si les personnages portent l’étui bien en vue, elle le remarque aussitôt.
        </p>
        <p>
          Entre la fumée et la suie qui couvre leurs visages, Larethil voit combien ils sont, mais serait incapable de les décrire. Les portraits des avis de recherche ne seront ressemblants que si un autre témoin a vu les personnages de plus près.
        </p>
        <p>
          Larethil a l’ordre de ne laisser aucun témoin, mais elle évitera le combat si elle le peut. L’incendie effacera les traces de l’attaque, alors qu’un seul soldat elfe retrouvé mort dans les ruines suffirait à accuser le Thalmor.
        </p>
        <p>
          Elle demande donc aux personnages de redescendre dans les cachots, avec une politesse parfaite : « Retournez en bas, s’il vous plaît. Mes soldats ne vous feront aucun mal. Vous avez ma parole. » Elle dit la vérité. Elle sait simplement que le plafond va s’effondrer sur eux.
        </p>
        <p>
          Si les personnages refusent, Larethil ajuste ses gants et ordonne à deux soldats de les ramener de force dans les cachots, tandis que les deux autres gardent Ammar. Le groupe dispose d’un tour pour agir avant que les soldats ne soient sur lui.
        </p>
        <p>
          Ammar, lui, a compris que Larethil les envoie à la mort. « N’y allez pas, tout va s’écrouler ! Je m’appelle Ammar al-Rihad. J’ai volé leurs comptes. Ils construisent quelque chose d’énorme, à Alinor. Aidez-moi ! » Un soldat le fait taire d’un coup de gantelet.
        </p>
        <p>
          Les soldats du Thalmor sont trop puissants pour des personnages débutants. Prévenez clairement les joueurs : seules la ruse ou la rapidité leur permettront de sauver Ammar.
        </p>

        <BookHeading>Délivrer Ammar</BookHeading>
        <p>
          Arracher Ammar à ses gardes demande un jet d’Athlétisme, de Discours ou d’Illusion DD 15. Le DD passe à 13 si le groupe provoque une diversion, par exemple en lâchant les chevaux des écuries, ou si les archers de Varo le soutiennent.
        </p>
        <p>
          En cas de réussite, les personnages atteignent l’issue de leur choix avec Ammar. En cas d’échec, les soldats reprennent leur prisonnier, et il ne reste plus au groupe qu’à s’enfuir sans lui (voir « Fuir sans Ammar »).
        </p>
        <p>
          Larethil accepte aussi d’échanger Ammar contre le dossier. Elle laisse les personnages quitter la cour, conformément à sa promesse, puis lance ses soldats à leur poursuite dès qu’ils en sont sortis.
        </p>
        <p>
          Avec deux côtes cassées, Ammar est incapable de s’enfuir seul. Si les personnages le délivrent puis l’abandonnent, il meurt dans l’effondrement du fort. Il a juste le temps de leur remettre la moitié d’un petit bâton en os (voir ci-dessous).
        </p>

        <BookHeading>Fuir sans Ammar</BookHeading>
        <p>
          Les personnages peuvent aussi filer vers une issue en laissant Ammar derrière eux. Ils effectuent un jet de groupe d’Athlétisme ou de Furtivité DD 12, que la moitié d’entre eux au moins doit réussir. En cas d’échec, ils passent malgré tout, mais les soldats les frappent au passage et chacun subit 1d6 dégâts.
        </p>
        <p>
          Lorsqu’ils courent devant lui, Ammar jette à leurs pieds la moitié d’un petit bâton en os, fendu dans la longueur. C’est un signe de reconnaissance, dont l’un de ses amis possède l’autre moitié. Les personnages l’apprendront au scénario 3. Larethil quitte ensuite le fort avec son prisonnier.
        </p>
        <p>
          Si les personnages obéissent à Larethil et redescendent, le plafond des cachots se fissure peu après. Ils ont le temps de remonter, mais Larethil a déjà quitté la cour. Placez l’horloge à 5 crans et reportez-vous au paragraphe suivant.
        </p>

        <BookHeading>Si les personnages arrivent trop tard</BookHeading>
        <p>
          À partir de 5 crans, Larethil et le gros de sa troupe ont quitté la cour. Les personnages aperçoivent les derniers soldats qui poussent Ammar vers la grande porte. En chemin, le prisonnier laisse tomber dans la boue la moitié d’un petit bâton en os (voir « Fuir sans Ammar »).
        </p>

        <BookHeading>Reprendre le dossier</BookHeading>
        <p>
          Si Elyndor s’est enfui avec le dossier avant que l’horloge n’atteigne 5 crans, il traverse la cour pour le remettre à Larethil. Les personnages ont là une dernière occasion de s’en emparer, avec un jet de Vol à la tire ou de Furtivité DD 13.
        </p>

        <BookHeading>En cas de défaite</BookHeading>
        <p>
          Si les personnages sont vaincus, Larethil retient ses soldats. Des prisonniers achevés à l’épée accuseraient le Thalmor, alors que des corps écrasés sous les ruines n’accusent personne. Elle fait reprendre le dossier s’ils le portaient, les abandonne dans la cour et emmène Ammar. Certaine qu’ils vont mourir, elle ne prend pas la peine de regarder leurs visages sous la suie.
        </p>
        <p>
          Placez l’horloge à 5 crans. Les personnages reviennent à eux quelques minutes plus tard, avec 1 point de Santé et une Blessure, et trouvent près d’eux la moitié du bâton en os. Une sentinelle les aperçoit au moment où ils quittent le fort et donne l’alerte.
        </p>
      </BookSection>

      <BookSection title="Quitter le fort">
        <p>
          Des soldats de Larethil surveillent la grande porte, même après son départ. Les personnages doivent donc emprunter l’une des issues suivantes. Chacune leur donne une certaine avance sur leurs poursuivants, appelée <strong>Distance</strong>. Notez sa valeur, car elle servira dès le début du scénario 2.
        </p>
        <p>
          <strong>Les remparts (Distance 2).</strong> L’escalier se trouve dans l’angle sud-est de la cour. Les personnages montent sur le mur d’enceinte et redescendent de l’autre côté, sous le tir des archers elfes. Chacun effectue un jet d’Athlétisme DD 11, ou DD 9 si les archers de Varo le couvrent. En cas d’échec, une flèche lui inflige 1d8 dégâts.
        </p>
        <p>
          <strong>L’égout (Distance 3).</strong> Ce conduit part d’une grille située dans l’angle nord-est de la cour et mène à la poterne. Les elfes, qui l’ont emprunté pour entrer, ne le surveillent plus. La traversée ne demande aucun jet, mais coûte 1 cran. La clé de Quintus et celles de Brolin ouvrent la grille et la poterne.
        </p>
        <p>
          Sans clé, il faut réussir un jet de Crochetage DD 12. En cas d’échec, la grille finit par céder et le groupe perd 1 cran supplémentaire. Si l’horloge atteint 6 crans pendant la traversée, le conduit s’effondre juste derrière les personnages : ils sortent, mais subissent la chute de pierres.
        </p>
        <p>
          <strong>La porte du nord (Distance 3).</strong> Seuls les personnages qui ont accepté le marché d’Elyndor connaissent cette porte, située à quelques pas de l’arcade. Ils l’atteignent en longeant le mur dans la fumée, sans jet et sans affronter Larethil, à condition de renoncer à Ammar.
        </p>
        <p>
          Le prisonnier les aperçoit, mais se tait pour ne pas les trahir. Il attend que ses gardes tournent la tête et fait rouler vers eux la moitié d’un petit bâton en os (voir « Fuir sans Ammar »).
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
        <p>
          Lorsque les personnages ont quitté l’enceinte du fort, lisez ou paraphrasez le texte suivant.
        </p>
        <ALire>
          <p>
            Vous atteignez les premiers rochers et vous vous jetez à couvert. Derrière vous, un mur entier du fort bascule et s’écrase dans la cour. Une gerbe d’étincelles monte dans la nuit.
          </p>
          <p>
            Devant vous, il n’y a plus ni mur ni grille, seulement la montagne qui descend dans l’obscurité. Mais des torches contournent déjà les remparts, et des soldats cherchent vos traces dans la boue.
          </p>
        </ALire>
        <p>
          Si elle s’est évadée avec le groupe, S’rifa l’attend derrière les rochers et lui explique la situation. Les Hauts-Elfes sont officiellement en paix avec l’Empire, et un seul témoin de l’attaque suffirait à rallumer la guerre. Les soldats ne laisseront donc jamais partir les personnages.
        </p>
        <p>
          Elle propose de rejoindre Puits-Maigre, un village situé à l’ouest, de l’autre côté de la frontière. Là-bas, en Lenclume, on déteste les Hauts-Elfes.
        </p>
        <p>
          Si S’rifa n’est pas là, ces explications viennent d’Ammar, de Brolin ou de Quintus. Si les personnages sont seuls, considérez qu’ils savent déjà tout cela.
        </p>
        <p>
          Le scénario s’achève lorsque les soldats découvrent leurs traces. Le scénario 2 commence à cet instant.
        </p>

        <RuleBox title="Une vision du fort" label="Événement étrange">
          <p>
            Au moment de s’éloigner, un personnage de votre choix se retourne et voit le fort intact, sans la moindre flamme. La vision disparaît aussitôt.
          </p>
          <p>
            Ce n’est pas une illusion, et les elfes du fort n’y sont pour rien. Très loin de là, à Alinor, le Thalmor met à l’essai le Numidium, un géant de métal qui dérègle le temps. À chaque essai, on entrevoit un instant le monde tel qu’il aurait pu être. Le personnage a donc vu un monde où personne n’a jamais attaqué Fort Brisegrès.
          </p>
          <p>
            Le vrai fort, lui, est bel et bien détruit. Si les personnages y retournent, ils ne trouvent que des ruines en flammes et des soldats qui les cherchent, et perdent 1 point de Distance.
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
