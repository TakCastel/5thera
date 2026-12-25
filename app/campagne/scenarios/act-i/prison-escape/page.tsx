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
          Ce scénario ouvre la campagne. Les personnages sont enfermés depuis plusieurs semaines à Fort Brisegrès, une prison impériale perdue dans la montagne. Cette nuit, des soldats elfes attaquent le fort. Un incendie se déclare, et le bâtiment menace de s’effondrer. Les personnages doivent sortir avant qu’il soit trop tard.
        </p>
        <p>
          Ils peuvent chercher la sortie tout de suite. Mais leurs affaires sont enfermées à l’étage, un soldat blessé appelle à l’aide, et les documents que cherchent les elfes sont encore dans le fort. Les joueurs décident de ce qu’ils prennent le temps de sauver. Leurs choix auront des conséquences pendant toute la campagne.
        </p>

        <BookHeading>Contexte</BookHeading>
        <p>
          <Pnj slug="ammar-al-rihad">Ammar al-Rihad</Pnj> était le comptable d’un riche marchand. En tenant ses registres, il a découvert que les Hauts-Elfes achetaient en secret des centaines de pièces de vieilles machines. Il a volé trois documents qui le prouvaient, puis il les a remis à l’Empire.
        </p>
        <p>
          L’Empire a surtout peur d’une nouvelle guerre contre les Hauts-Elfes. Il a donc étouffé l’affaire. Il a enfermé Ammar à Fort Brisegrès, dans une pièce isolée au-dessus des cachots. Ses trois documents sont rangés à l’étage, dans un étui de cuir. Dans cette campagne, on appelle cet étui <strong>le dossier</strong>.
        </p>
        <p>
          Le Thalmor, la faction qui gouverne les Hauts-Elfes, a fini par retrouver Ammar. Il a envoyé une douzaine de soldats au fort, sous les ordres de la justicière <Pnj slug="justiciar-larethil">Larethil</Pnj>. Elle doit reprendre Ammar et le dossier, puis éliminer tous les témoins.
        </p>
        <p>
          Le mois dernier, le gardien des cachots a vendu un plan du fort à un marchand elfe. Ce marchand était un espion du Thalmor. Grâce à ce plan, quelques soldats sont entrés par l’égout. Ce conduit relie la cour à la poterne, une petite porte à l’arrière du fort. Ils ont refermé la grille derrière eux, puis ils ont tué les sentinelles et ouvert la grande porte au reste de la troupe.
        </p>
        <p>
          Le Thalmor achète ces pièces pour reconstruire le Numidium, un géant de métal capable de raser une ville. Personne au fort ne le sait. Les personnages le découvriront au scénario 10.
        </p>
      </BookSection>

      <BookSection title="Préparer la partie">
        <p>
          Avant de commencer, posez deux questions à chaque joueur : pourquoi son personnage est-il en prison, et quel objet lui a-t-on confisqué à son arrivée ? Si vous avez joué l’arrivée au fort décrite dans l’<Link href="/campagne/scenarios/act-i">acte I</Link>, vous avez déjà les réponses. Les objets confisqués se trouvent dans la salle des casiers (zone 2).
        </p>
        <Plan id="act-i/prison-escape" cle="fort" />

        <RuleBox title="L’horloge du fort" label="Règle">
          <p>
            Une horloge de six crans mesure le temps qu’il reste aux personnages. Quand ils sortent de leur cellule, dessinez un cercle divisé en six parts et posez-le au milieu de la table. Chaque fois que le groupe perd du temps, cochez un cran. L’horloge s’arrête pendant les combats.
          </p>
          <p>
            Avant qu’un joueur ne se décide, dites-lui toujours combien de crans son action va coûter. Voici ce qui se passe à mesure que l’horloge avance.
          </p>
          <ul className="mb-4 list-disc space-y-2 pl-6">
            <li><strong>2 crans.</strong> La fumée envahit les couloirs. Les personnages ont un malus de -2 à leurs jets de Perception.</li>
            <li><strong>4 crans.</strong> La tour sud s’effondre, et la zone 4 n’est plus accessible. Si les personnages n’ont pas pris le dossier, l’espion Elyndor s’enfuit avec.</li>
            <li><strong>5 crans.</strong> Larethil quitte le fort avec Ammar.</li>
            <li><strong>6 crans.</strong> L’égout s’effondre, et on ne peut plus sortir par là. Des pierres tombent sur les personnages. Chacun doit réussir un jet d’Athlétisme DD 12 ou subir 1d6 dégâts.</li>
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
          Les cachots se trouvent sous le bâtiment principal. Les personnages y partagent la même cellule. S’ils sont nombreux, ils en occupent deux, l’une à côté de l’autre. Ils portent des fers aux poignets, qui leur donnent un malus de -2 aux jets d’Athlétisme. Ils n’ont pas d’armes, mais ils peuvent se battre avec une chaîne ou un barreau descellé, qui inflige 1d6 dégâts.
        </p>
        <p>
          Quand les joueurs sont prêts, lisez ou paraphrasez le texte suivant.
        </p>
        <ALire>
          <p>
            Un choc sourd vous réveille. De la poussière tombe du plafond, et la torche du couloir vacille. Dans la cellule d’en face, quelqu’un s’est réveillé aussi. Deux mains serrent les barreaux de la grille.
          </p>
          <p>
            Des hommes crient à l’étage. Vous entendez des épées qui s’entrechoquent, puis les voix se taisent, l’une après l’autre. Un deuxième choc fait trembler les murs. En face, la grille s’arrache de la pierre et tombe sur les dalles.
          </p>
        </ALire>
        <Plan id="act-i/prison-escape" cle="cachots" />
        <p>
          La cellule d’en face est celle de <Pnj slug="srifa">S’rifa</Pnj>, une contrebandière khajiite arrêtée il y a peu. Comme beaucoup de Khajiits, elle parle d’elle à la troisième personne. S’rifa est libre, mais elle a trop peur pour monter seule. Elle propose donc un marché aux personnages. Elle crochète leur serrure, et ils passent devant. « S’rifa ouvre, et vous marchez les premiers. S’rifa est petite. Les elfes viseront les gros. »
        </p>
        <p>
          Si les personnages acceptent, S’rifa ouvre leur grille sans jet. Elle les accompagne ensuite dans le fort, qu’elle connaît par cœur. Au moment de traverser la cour, elle leur montre la grille de l’égout, dans l’angle nord-est. « S’rifa passe entre les barreaux. Vous, non. Trouvez la clé, ou forcez la serrure. S’rifa n’attend pas ici. » Puis elle disparaît dans la fumée. Les personnages la retrouvent dehors à la fin du scénario.
        </p>
        <p>
          Les personnages peuvent aussi sortir sans elle. Ils forcent la grille avec un jet d’Athlétisme DD 10, ou crochètent la serrure avec un jet de Crochetage DD 10. En cas d’échec, la grille cède quand même, mais elle fait un vacarme terrible. Cochez 1 cran. Le bruit attire un garde du fort. Il est seul et paniqué, et les personnages peuvent aussi bien le calmer que le combattre. De son côté, S’rifa s’enfuit sans eux et leur en veut.
        </p>

        <BookHeading>Les autres prisonniers</BookHeading>
        <p>
          Quatre autres prisonniers appellent à l’aide. L’un d’eux est un homme très grand, à l’oreille mutilée. Au scénario 2, un de ses amis demandera de ses nouvelles. Libérer les quatre prisonniers coûte 1 cran. Ils s’enfuient dans tous les sens et attirent l’attention des soldats. Le groupe obtient donc un bonus de +2 à son prochain jet de Furtivité.
        </p>

        <BookHeading>Le gardien</BookHeading>
        <p>
          Juste après l’ouverture de la cellule, <Pnj slug="warden-brolin">Brolin</Pnj>, le gardien des cachots, dévale l’escalier pour se cacher. Il vient de voir mourir un camarade, et il n’a aucune envie de se battre. Il voit la cellule ouverte et pointe un doigt tremblant vers les personnages. « Vous, vous retournez là-dedans ! » Un cri retentit à l’étage. Brolin se retourne vers l’escalier, puis vers eux. « Non, attendez. Me laissez pas tout seul ici. »
        </p>
        <p>
          Si S’rifa est là, elle l’accuse aussitôt. Elle le payait pour qu’il se taise, et il l’a quand même dénoncée au capitaine.
        </p>
        <p>
          Si les personnages promettent de protéger Brolin, il leur enlève leurs fers et les suit. Il a les clés de toutes les portes du fort. En chemin, il avoue sa faute. Le mois dernier, il a vendu un plan du fort à un marchand elfe. Ce plan montrait les deux chemins des contrebandiers. Le premier est l’égout, qui va de la poterne à la cour. Le second est un passage secret, caché dans l’épaisseur des murs, qui monte de l’arcade à la salle des casiers (zone 2).
        </p>
        <p>
          Les personnages peuvent aussi prendre les clés de Brolin. Il faut réussir un jet de Discours ou de Vol à la tire DD 10. En cas d’échec, Brolin laisse tomber les clés dans une rigole, et il faut 1 cran pour les repêcher. Ces clés ouvrent les fers et toutes les serrures du fort. Si les personnages laissent Brolin sur place, les elfes le capturent, et il leur décrit le groupe en détail.
        </p>

        <BookHeading>Quitter les cachots</BookHeading>
        <p>
          L’escalier des cachots monte jusqu’à une arcade, au bord de la cour (zone 5). La cour est pleine de soldats elfes, mais une épaisse fumée cache les personnages. Sous l’arcade, un deuxième escalier mène à l’étage. C’est là que se trouvent la salle des casiers (zone 2), l’infirmerie (zone 3) et le bureau du capitaine (zone 4).
        </p>
        <p>
          Un garde est étendu sur les dernières marches de l’escalier des cachots. Il s’appelait Marcus. Il n’a pas eu le temps de sortir son épée du fourreau, et un sort a laissé une brûlure bleue sur sa poitrine. Au scénario 2, on accusera les personnages de l’avoir tué. S’ils ont remarqué la brûlure, ils pourront prouver leur innocence.
        </p>
      </BookSection>

      <BookSection title="2. La salle des casiers">
        <Plan id="act-i/prison-escape" cle="etage" />
        <ALire>
          <p>
            Un banc renversé bloque l’entrée d’une longue salle remplie d’étagères et de casiers. Derrière le banc, une femme en armure tient son épée à deux mains. Deux soldats blessés sont assis contre le mur, à ses pieds. Il y a beaucoup de sang par terre.
          </p>
        </ALire>
        <p>
          La femme est la <Pnj slug="sergeant-dalia-cassia">sergente Dalia Cassia</Pnj>. Elle commande la garde de nuit. Elle refuse d’abandonner ses deux hommes, mais elle ne peut pas les porter seule. Elle propose donc un échange aux personnages. « Prenez celui-ci par les épaules. Aidez-moi à les descendre, et vos affaires sont à vous. »
        </p>
        <p>
          Si les personnages l’aident, Dalia les laisse ouvrir leurs casiers. Elle inscrit aussi leurs noms sur la liste des morts. Les elfes ne sauront donc pas comment ils s’appellent.
        </p>
        <p>
          Descendre les blessés coûte 1 cran. Dalia les cache sous l’arcade, au bas de l’escalier, dans la fumée. Elle attendra que les soldats partent à la poursuite des personnages, puis elle fera sortir ses hommes par la grande porte.
        </p>
        <p>
          Si les personnages refusent de l’aider et forcent le passage, Dalia s’écarte sans se battre. Mais elle n’inscrit pas leurs noms sur la liste, et les elfes les trouveront dans le registre du fort.
        </p>

        <BookHeading>Trésor</BookHeading>
        <p>
          Chaque personnage retrouve son équipement dans son casier, avec l’objet qu’on lui a confisqué. La clé des fers est accrochée près de la porte.
        </p>

        <BookHeading>L’espion</BookHeading>
        <p>
          <Pnj slug="operative-elyndor">Elyndor</Pnj>, un espion du Thalmor, se cache au fond de la salle, derrière les étagères. Il est entré par le passage secret, et il vient de trouver le dossier. Dalia l’a entendu fouiller, mais elle n’ose pas quitter ses blessés. Si les personnages acceptent de l’aider, elle les prévient. Sinon, ils doivent réussir un jet de Perception DD 12 pour apercevoir la lueur de la lampe d’Elyndor.
        </p>
        <p>
          Si personne ne va voir, Elyndor emporte le dossier. Il redescend par le passage secret, sort sous l’arcade et rejoint Larethil dans la cour (zone 5).
        </p>
        <p>
          Elyndor est seul contre plusieurs adversaires, et il préfère négocier. « Laissez-moi cet étui, et je vous indique une sortie que personne ne garde. » Si les personnages acceptent, il leur parle d’une vieille porte, au nord de la cour, cachée derrière des tonneaux. Il l’a découverte pendant l’attaque. Il dit la vérité, mais il profite de la discussion pour retenir leurs visages.
        </p>
        <p>
          Les personnages peuvent aussi lui voler le dossier. Il faut réussir un jet de Vol à la tire ou de Furtivité DD 13. En cas d’échec, Elyndor s’enfuit avec le dossier par le passage secret.
        </p>
        <p>
          Si les personnages l’attaquent, Elyndor recule vers le passage sans rendre les coups. S’il perd la moitié de sa Santé, il lâche le dossier. S’il est encore debout à la fin du deuxième tour, il s’échappe avec le dossier.
        </p>

        <RuleBox title="Le dossier" label="Document">
          <p>
            Le dossier est un étui de cuir, fermé par un cachet de cire. Le cachet représente trois plumes autour d’un œil. C’est l’emblème secret du Thalmor. L’étui contient trois documents.
          </p>
          <p>
            <strong>Une liste d’achats.</strong> Elle énumère des centaines de pièces de vieilles machines. Toutes ont été livrées sur un chantier près d’Alinor, la capitale des Hauts-Elfes.
          </p>
          <p>
            <strong>Une carte.</strong> Elle montre où se trouve une ruine appelée l’Airain creux. Elle est couverte de notes que seul un érudit peut comprendre.
          </p>
          <p>
            <strong>Un ordre.</strong> « Terminez les achats avant l’hiver. Faites taire tous ceux qui ont lu ces comptes. » L’ordre est signé Vaelion Sul. C’est un archimage haut-elfe, et l’adversaire principal de la campagne.
          </p>
          <p>
            Trois semaines avant l’attaque, S’rifa est tombée sur cette carte et l’a recopiée. Elle a cousu sa copie dans la doublure de sa veste. Elle n’en parle pas cette nuit. Si les personnages perdent le dossier, cette copie leur permettra de continuer la campagne.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="3. L’infirmerie">
        <ALire>
          <p>
            Les lits brûlent, et les flammes touchent déjà le plafond. Un très jeune soldat est allongé au milieu de la pièce, une jambe coincée sous une poutre. Il essaie de la soulever avec un manche à balai.
          </p>
        </ALire>
        <p>
          Le soldat s’appelle Quintus et il a dix-neuf ans. Chaque matin, il apportait de l’eau aux prisonniers. « J’ai la clé de la poterne, là, à mon cou. C’est la petite porte de derrière. Sortez-moi de là et je vous la donne. » De l’autre côté du couloir, Dalia l’entend appeler, mais elle ne peut pas quitter ses deux blessés.
        </p>
        <p>
          Soulever la poutre coûte 1 cran et demande un jet d’Athlétisme DD 12. En cas d’échec, Quintus se dégage quand même, mais la poutre retombe. Le personnage qui la tenait subit 1d6 dégâts, et le groupe perd 1 cran de plus. Une fois libre, Quintus donne sa clé aux personnages et les suit en boitant.
        </p>
        <p>
          Les personnages peuvent aussi prendre la clé et laisser Quintus sous la poutre. Dans les deux cas, des soldats en fuite ont tout vu depuis le couloir, sans s’arrêter. Ils raconteront la scène, et l’histoire arrivera au village de Puits-Maigre avant les personnages. L’accueil des villageois en dépendra au scénario 3.
        </p>
      </BookSection>

      <BookSection title="4. Le bureau du capitaine">
        <p>
          Le bureau du capitaine se trouve dans la tour sud, au bout du couloir. La tour s’effondre quand l’horloge atteint 4 crans.
        </p>
        <ALire>
          <p>
            Vous entrez dans un bureau rond. De grandes fissures courent sur les murs. Un homme aux cheveux gris porte une cuirasse par-dessus sa chemise de nuit. Il jette des paquets de papiers dans un poêle. Il ne reste qu’une lettre sur la table.
          </p>
        </ALire>
        <p>
          L’homme est le <Pnj slug="captain-rorik-varo">capitaine Rorik Varo</Pnj>. Il commande le fort et brûle ses archives pour que les elfes ne les trouvent pas. Quand il voit les personnages, il les soupçonne d’avoir aidé les elfes à entrer. « Dehors ! Non. Restez là. Qui leur a ouvert ? C’est vous ? »
        </p>
        <p>
          Varo ne sait pas pourquoi Ammar est en prison. Il sait seulement qu’il a reçu l’ordre de le cacher, même à ses propres hommes.
        </p>
        <p>
          Un personnage peut convaincre Varo que le groupe est innocent. Il doit réussir un jet de Discours DD 12. S’il montre à Varo le cachet du dossier, il a un bonus de +2.
        </p>
        <p>
          En cas de réussite, Varo se penche à la fenêtre. Ses derniers archers tiennent encore les remparts. Il leur crie de laisser passer le groupe et de le couvrir. Puis il donne aux personnages la lettre restée sur sa table. Dans cette lettre, le conseiller Daro lui ordonnait de cacher Ammar (voir ci-dessous).
        </p>
        <p>
          En cas d’échec, Varo crie à ses hommes d’arrêter le groupe. Ils sont trop occupés à se défendre pour obéir tout de suite, mais ils poursuivront les personnages au scénario 2.
        </p>
        <p>
          Les personnages peuvent aussi voler Varo pendant que l’un d’eux détourne son attention. Aucun jet n’est nécessaire. Ils prennent la lettre et une carte des collines, qui donne un bonus de +2 au premier jet du scénario 2. Varo s’aperçoit vite du vol et envoie ses soldats à leur poursuite.
        </p>
        <p>
          Dans tous les cas, Varo quitte la tour juste avant qu’elle ne s’effondre. Il survit à la nuit.
        </p>

        <BookHeading>La lettre</BookHeading>
        <p>
          La lettre est signée par le conseiller Daro, un homme influent de la Cité impériale. Il ordonne à Varo de garder Ammar en prison et de n’en parler à personne. Cette lettre prouve que l’Empire savait ce que faisait le Thalmor. Elle sera utile au scénario 8.
        </p>
      </BookSection>

      <BookSection title="5. La cour">
        <p>
          La grande porte, l’escalier des remparts et la grille de l’égout se trouvent de l’autre côté de la cour. Pour les atteindre, les personnages doivent passer devant les elfes. Il existe aussi une porte au nord, à quelques pas de l’arcade. Seuls les personnages qui ont accepté le marché d’Elyndor savent où elle est (voir « Quitter le fort »).
        </p>
        <p>
          Quand les personnages décident de traverser la cour, lisez ou paraphrasez le texte suivant. Si l’horloge a atteint 5 crans, passez plutôt à « Si les personnages arrivent trop tard ».
        </p>
        <ALire>
          <p>
            Le vent chasse la fumée, et vous voyez toute la cour. Les écuries brûlent. Au centre, un mage elfe garde les bras levés. Au-dessus de lui, la pluie ne tombe plus. Des milliers de gouttes restent suspendues en l’air, rouges dans la lumière du feu.
          </p>
          <p>
            Un homme est à genoux, les mains liées. Quatre soldats en armure dorée l’entourent. Une grande femme en robe claire se tient à côté d’eux. Il n’y a pas une tache de boue sur sa robe. Elle tourne la tête et vous regarde.
          </p>
        </ALire>
        <Plan id="act-i/prison-escape" cle="cour" />
        <p>
          La femme est Larethil, et l’homme à genoux est Ammar. Larethil a son prisonnier, mais il lui manque encore le dossier. Elle attend qu’Elyndor le lui rapporte. Même après le retour d’Elyndor, elle reste dans la cour jusqu’à ce que l’horloge atteigne 5 crans, car ses soldats n’ont pas fini de fouiller le fort. Si les personnages portent le dossier bien en vue, elle le remarque aussitôt.
        </p>
        <p>
          Les personnages sont couverts de suie, et la fumée est épaisse. Larethil voit combien ils sont, mais elle ne distingue pas leurs visages. Les portraits des avis de recherche ne seront ressemblants que si quelqu’un d’autre a vu les personnages de plus près.
        </p>
        <p>
          Larethil a reçu l’ordre de ne laisser aucun témoin. Mais elle ne veut pas se battre. L’incendie va effacer les traces de l’attaque. En revanche, si l’on retrouvait un seul de ses soldats mort dans les ruines, tout le monde saurait que le Thalmor est coupable.
        </p>
        <p>
          Elle demande donc aux personnages de redescendre dans les cachots. « Retournez en bas, s’il vous plaît. Mes soldats ne vous feront aucun mal. Vous avez ma parole. » Elle ne ment pas. Mais elle sait que le fort va s’effondrer sur eux.
        </p>
        <p>
          Si les personnages refusent, Larethil ajuste ses gants. Elle ordonne à deux soldats de les ramener de force dans les cachots. Les deux autres restent près d’Ammar. Les personnages ont un tour pour agir avant que les soldats n’arrivent sur eux.
        </p>
        <p>
          Ammar a compris que Larethil envoie les personnages à la mort. Il se met à crier. « N’y allez pas, tout va s’écrouler ! Je m’appelle Ammar al-Rihad. J’ai volé leurs comptes. Ils construisent quelque chose d’énorme, à Alinor. Aidez-moi ! » Un soldat le fait taire d’un coup de gantelet.
        </p>
        <p>
          Les soldats du Thalmor sont trop forts pour des personnages débutants. Dites-le clairement aux joueurs. Pour sauver Ammar, il faudra être malin ou rapide.
        </p>

        <BookHeading>Délivrer Ammar</BookHeading>
        <p>
          Pour arracher Ammar à ses gardes, un personnage doit réussir un jet d’Athlétisme, de Discours ou d’Illusion DD 15. Le DD passe à 13 si le groupe crée une diversion, par exemple en lâchant les chevaux des écuries. Il passe aussi à 13 si les archers de Varo aident le groupe.
        </p>
        <p>
          En cas de réussite, les personnages atteignent la sortie de leur choix avec Ammar. En cas d’échec, les soldats reprennent leur prisonnier, et les personnages doivent s’enfuir sans lui (voir « Fuir sans Ammar »).
        </p>
        <p>
          Larethil accepte aussi d’échanger Ammar contre le dossier. Elle laisse alors les personnages quitter la cour, comme promis. Mais dès qu’ils sont sortis, elle envoie ses soldats à leur poursuite.
        </p>
        <p>
          Ammar a deux côtes cassées, et il ne peut pas s’enfuir seul. Si les personnages le délivrent puis l’abandonnent, il meurt quand le fort s’effondre. Avant leur départ, il leur donne la moitié d’un petit bâton en os (voir ci-dessous).
        </p>

        <BookHeading>Fuir sans Ammar</BookHeading>
        <p>
          Les personnages peuvent aussi courir vers une sortie en laissant Ammar. Ils font un jet de groupe d’Athlétisme ou de Furtivité DD 12. Il faut qu’au moins la moitié d’entre eux réussissent. En cas d’échec, ils passent quand même, mais les soldats les frappent au passage. Chaque personnage subit 1d6 dégâts.
        </p>
        <p>
          Quand les personnages passent devant lui, Ammar jette quelque chose à leurs pieds. C’est la moitié d’un petit bâton en os, fendu dans la longueur. Un ami d’Ammar possède l’autre moitié. Le bâton lui servira à reconnaître les personnages, qui l’apprendront au scénario 3. Larethil quitte ensuite le fort avec son prisonnier.
        </p>
        <p>
          Si les personnages obéissent à Larethil et redescendent, le plafond des cachots commence à se fissurer. Ils ont le temps de remonter, mais Larethil a déjà quitté la cour. Placez l’horloge à 5 crans et passez au paragraphe suivant.
        </p>

        <BookHeading>Si les personnages arrivent trop tard</BookHeading>
        <p>
          À partir de 5 crans, Larethil a quitté la cour avec presque tous ses soldats. Les personnages voient les derniers pousser Ammar vers la grande porte. En passant, Ammar laisse tomber dans la boue la moitié d’un petit bâton en os (voir « Fuir sans Ammar »).
        </p>

        <BookHeading>Reprendre le dossier</BookHeading>
        <p>
          Si Elyndor s’est enfui avec le dossier avant que l’horloge n’atteigne 5 crans, il traverse la cour pour le donner à Larethil. Les personnages ont une dernière chance de le lui prendre. Il faut réussir un jet de Vol à la tire ou de Furtivité DD 13.
        </p>

        <BookHeading>En cas de défaite</BookHeading>
        <p>
          Si les personnages sont vaincus, Larethil arrête ses soldats. Des prisonniers tués par des épées elfes accuseraient le Thalmor. S’ils meurent sous les ruines, on croira à un accident. Larethil fait donc prendre le dossier, si les personnages l’avaient, et les abandonne dans la cour. Elle est sûre qu’ils vont mourir, et elle ne cherche pas à voir leurs visages sous la suie. Puis elle emmène Ammar.
        </p>
        <p>
          Placez l’horloge à 5 crans. Les personnages se réveillent quelques minutes plus tard, avec 1 point de Santé et une Blessure. La moitié du bâton en os est tombée près d’eux. Quand ils quittent le fort, une sentinelle les aperçoit et donne l’alerte.
        </p>
      </BookSection>

      <BookSection title="Quitter le fort">
        <p>
          Des soldats de Larethil gardent la grande porte, même après son départ. Les personnages doivent donc sortir par ailleurs. Chaque sortie leur donne une avance différente sur leurs poursuivants. Cette avance s’appelle la <strong>Distance</strong>. Notez-la, car elle sert dès le début du scénario 2.
        </p>
        <p>
          <strong>Les remparts (Distance 2).</strong> L’escalier se trouve dans l’angle sud-est de la cour. Les personnages montent sur le mur et redescendent de l’autre côté, pendant que des archers elfes leur tirent dessus. Chaque personnage fait un jet d’Athlétisme DD 11, ou DD 9 si les archers de Varo le couvrent. En cas d’échec, une flèche le touche et lui inflige 1d8 dégâts.
        </p>
        <p>
          <strong>L’égout (Distance 3).</strong> La grille se trouve dans l’angle nord-est de la cour. Derrière, un conduit mène à la poterne. Les elfes sont entrés par là, mais ils ne surveillent plus ce chemin. La traversée ne demande aucun jet et coûte 1 cran. La clé de Quintus et celles de Brolin ouvrent la grille et la poterne.
        </p>
        <p>
          Sans clé, il faut réussir un jet de Crochetage DD 12. En cas d’échec, la grille finit par céder, mais le groupe perd 1 cran de plus. Si l’horloge atteint 6 crans pendant la traversée, le conduit s’effondre juste derrière les personnages. Ils peuvent sortir, mais ils subissent la chute de pierres.
        </p>
        <p>
          <strong>La porte du nord (Distance 3).</strong> Seuls les personnages qui ont accepté le marché d’Elyndor connaissent cette porte, à quelques pas de l’arcade. Ils longent le mur dans la fumée et sortent sans jet et sans croiser Larethil. Mais ils doivent laisser Ammar derrière eux.
        </p>
        <p>
          Ammar les aperçoit et se tait pour ne pas les trahir. Il attend que ses gardes tournent la tête. Puis il fait rouler vers les personnages la moitié d’un petit bâton en os (voir « Fuir sans Ammar »).
        </p>
        <p>
          Le passage secret va seulement de l’arcade à la salle des casiers. Il ne permet pas de sortir du fort.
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
          Quand les personnages sont sortis du fort, lisez ou paraphrasez le texte suivant.
        </p>
        <ALire>
          <p>
            Vous courez jusqu’aux premiers rochers et vous vous mettez à couvert. Derrière vous, un mur entier du fort bascule et s’écrase dans la cour. Des étincelles montent dans la nuit.
          </p>
          <p>
            Devant vous, la montagne descend dans le noir. Il n’y a plus ni mur ni grille. Mais des torches font déjà le tour des remparts. Des soldats cherchent vos traces dans la boue.
          </p>
        </ALire>
        <p>
          Si S’rifa s’est évadée avec le groupe, elle l’attend derrière les rochers. Elle explique la situation aux personnages. Les Hauts-Elfes sont officiellement en paix avec l’Empire, et un seul témoin de l’attaque pourrait déclencher une guerre. Les soldats ne les laisseront donc pas partir.
        </p>
        <p>
          S’rifa propose d’aller à Puits-Maigre, un village à l’ouest, de l’autre côté de la frontière. Ce village se trouve en Lenclume, et les gens de Lenclume détestent les Hauts-Elfes.
        </p>
        <p>
          Si S’rifa n’est pas là, Ammar, Brolin ou Quintus donne ces explications à sa place. Si les personnages sont seuls, dites aux joueurs que leurs personnages savent déjà tout cela.
        </p>
        <p>
          Le scénario se termine quand les soldats trouvent les traces du groupe. Le scénario 2 commence à cet instant.
        </p>

        <RuleBox title="Une vision du fort" label="Événement étrange">
          <p>
            Au moment de partir, un personnage de votre choix se retourne vers le fort. Il le voit intact, sans une seule flamme. La vision disparaît aussitôt.
          </p>
          <p>
            Ce n’est pas une illusion, et les elfes du fort n’y sont pour rien. Très loin de là, à Alinor, le Thalmor fait un essai avec le Numidium. Ce géant de métal dérègle le temps. À chaque essai, on aperçoit un instant le monde tel qu’il aurait pu être. Le personnage a donc vu un monde où personne n’a attaqué le fort.
          </p>
          <p>
            Le vrai fort est toujours en ruine. Si les personnages y retournent, ils ne trouvent que des flammes et des soldats qui les cherchent. Ils perdent 1 point de Distance.
          </p>
          <p>
            N’expliquez pas la vision aux joueurs. Il y en aura d’autres dans les scénarios suivants, et leur origine sera expliquée au scénario 10.
          </p>
        </RuleBox>

        <BookHeading>Progression</BookHeading>
        <p>
          Chaque personnage gagne +1 dans une compétence qu’il a utilisée pendant ce scénario.
        </p>

        <BookHeading>Conséquences</BookHeading>
        <p>
          Notez ce qui s’est passé pendant la partie. Le tableau suivant indique ce que chaque événement change dans la suite de la campagne.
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
