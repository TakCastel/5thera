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

export const metadata: Metadata = { title: 'Au cœur de l’Airain creux' }

export default function Page() {
  return (
    <ScenarioPage id="act-ii/the-hollow-brass">
      <BookSection title="Introduction">
        <p>
          Dans ce scénario, les personnages explorent l’Airain creux, la ruine indiquée sur la carte volée au Thalmor. Ce chantier souterrain a été construit par les Dwemers, un peuple d’ingénieurs disparu en un seul jour il y a des milliers d’années. Ses machines fonctionnent toujours, et des énigmes protègent la plupart de ses salles.
        </p>
        <p>
          Au fond de la ruine, un atelier abrite un navire inachevé, conçu pour voyager jusqu’à la lune. Les personnages peuvent en rapporter les plans, gravés sur une tablette de métal, ainsi que le journal des constructeurs et un petit cristal bleu. Un groupe qui résout les énigmes traverse la ruine sans dommage. Celui qui force le passage gagne du temps, mais le bruit réveille les gardiens mécaniques, dont le plus redoutable barre l’accès à l’atelier.
        </p>

        <BookHeading>Contexte</BookHeading>
        <p>
          Les Dwemers croyaient que le monde reposait sur quelques notes de musique et cherchaient à les reproduire pour le commander. Leurs machines obéissent donc aux sons. À l’Airain creux, les murs jouent en permanence une suite de trois notes. Répétée devant la première porte, elle l’ouvre. Jouée à l’envers dans l’atelier, elle arrête toute la ruine.
        </p>
        <p>
          Les ingénieurs du chantier voulaient atteindre Masser, la grande lune rouge, où se trouve le Pylône d’Aetherius, une machine plus ancienne qu’eux qui commande les deux lunes. Leur navire exigeait deux cristaux d’éthérium, une pierre magique très rare. Le plus gros, qu’ils appelaient le cœur, devait soulever la coque et n’a jamais été installé. Le plus petit est la clé du Pylône, et cette campagne l’appelle <strong>le fragment</strong>. Il se trouve encore dans l’atelier, où il alimente toutes les machines, et c’est lui qui produit la chanson des murs.
        </p>
        <p>
          Vaelion Sul est l’archimage du Thalmor, la faction qui gouverne les Hauts-Elfes. Il possède déjà un navire volant, mais il lui manque le fragment et la route de Masser, gravée sur la tablette. Il compte se servir du Pylône pour donner au monde une autre histoire, dans laquelle l’Empire n’a jamais existé. Pendant ce scénario, les personnages apprennent seulement que le Thalmor veut se rendre sur la lune. Rien dans la ruine n’explique pourquoi.
        </p>
        <p>
          Il y a dix jours, le Thalmor a payé trois bergers du col voisin pour explorer la ruine, sans leur dire qu’ils serviraient à en éprouver les pièges. La chanson s’entend dans la roche de tout le plateau, et les bergers la connaissaient assez bien pour ouvrir l’entrée. Le premier est mort dans le couloir de dalles (zone 3) et le deuxième dans la Garde (zone 7). Le troisième est vivant, enfermé dans la salle du Veilleur (zone 6). Les deux corps fournissent des indices sur les pièges, et le survivant connaît une seconde sortie.
        </p>
      </BookSection>

      <BookSection title="Préparer la partie">
        <p>
          Le grand puits (zone 1) descend au Seuil (zone 2), d’où un couloir piégé (zone 3) conduit au carrefour (zone 4). Deux chemins mènent ensuite à la galerie du géant (zone 8), dernière étape avant l’atelier (zone 9) : le boyau (zone 5) et la Garde (zone 7). La salle du Veilleur (zone 6) est un cul-de-sac. Un escalier caché (zone 10) relie enfin le carrefour à la falaise et offre une seconde sortie.
        </p>
        <Plan id="act-ii/the-hollow-brass" cle="ruine" />
        <p>
          Reprenez aussi la valeur finale de l’<strong>Avance</strong>, qui mesure les jours gagnés sur le Thalmor au scénario 5. Elle détermine ce que les personnages découvrent sur le plateau et le nombre de mercenaires qui les attendront à leur sortie.
        </p>

        <RuleBox title="Le Bruit" label="Règle">
          <p>
            Le <strong>Bruit</strong> mesure l’agitation des machines, de 0 à 3. Il commence à 0. Présentez-le aux joueurs à la première erreur commise, ou au plus tard à l’ouverture de la porte du Seuil (zone 2), lorsqu’un cliquetis retentit au loin dans la ruine. Indiquez sa valeur avec un dé placé au milieu de la table, et dites seulement que le vacarme finira par réveiller quelque chose.
          </p>
          <p>
            Le Bruit augmente de 1 chaque fois que les personnages commettent une erreur dans une énigme, forcent une porte ou livrent un combat de plus de deux tours. Dans une même salle, seule la première erreur compte. Une porte forcée compte toujours. Les effets suivants se produisent lorsque le Bruit atteint la valeur indiquée.
          </p>
          <ul className="mb-4 list-disc space-y-2 pl-6">
            <li><strong>Bruit 1.</strong> L’araignée mécanique de la zone 6 se réveille.</li>
            <li><strong>Bruit 2.</strong> Le centurion de la zone 8, un soldat mécanique géant, se réveille.</li>
            <li><strong>Bruit 3.</strong> Un second centurion rejoint le premier, et leurs pas résonnent dans toute la ruine. Prévenez clairement les joueurs que leurs personnages ne peuvent pas vaincre deux centurions et devront courir. Les centurions ne quittent jamais la zone 8.</li>
          </ul>
        </RuleBox>
        <RuleBox title="Les énigmes" label="Règle">
          <p>
            Chaque énigme est accompagnée d’indices. Si les joueurs sont bloqués, donnez-les un par un, dans l’ordre du texte. Lorsque le dernier ne suffit pas, un personnage finit par trouver la solution à force d’essais, et le Bruit augmente de 1. La plupart des obstacles peuvent aussi être forcés, au prix indiqué.
          </p>
        </RuleBox>
        <RuleBox title="Réussites et échecs" label="Règle">
          <p>
            Comme dans les scénarios précédents, un jet n’est un échec que s’il manque au moins 5 points pour atteindre le DD. S’il en manque de 1 à 4, l’action réussit avec une complication mineure, par exemple une égratignure ou un outil cassé. Le détail se trouve dans <Link href="/regles">les règles</Link>.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="La veille de la descente">
        <p>
          Le scénario commence le soir, au bord de l’ancien chemin des mines, à une demi-journée de marche du puits. Les personnages y campent avec leur guide, <Pnj slug="guide-yara-stonepath">Yara Stonepath</Pnj>, une montagnarde d’une cinquantaine d’années, petite et sèche, qui porte à l’épaule une longue corde bleue. Yara parle peu, mais son silence d’aujourd’hui est inhabituel, même pour elle.
        </p>
        <p>
          Si les personnages l’interrogent, Yara avoue que des elfes très polis lui ont offert une somme excessive pour les conduire à la ruine. Elle s’est méfiée et a refusé. Le lendemain, trois bergers acceptaient à sa place. Elle l’a su, n’a prévenu personne et se le reproche depuis.
        </p>
        <p>
          Si le groupe est parti pour la ruine sans repasser par la ville, il ignore encore ce que cherche le Thalmor. Yara le lui apprend : les elfes voulaient une tablette gravée portant les plans d’un navire.
        </p>

        <BookHeading>Les deux lunes</BookHeading>
        <p>
          Plus tard dans la soirée, les deux lunes se lèvent ensemble, et Secunda, la petite lune pâle, passe exactement devant Masser. Yara le fait remarquer. Sa mère rentrait toujours les chèvres ces soirs-là, sans avoir jamais su pourquoi, et Yara a gardé cette habitude.
        </p>
        <p>
          Dessinez deux cercles l’un devant l’autre sur une feuille et laissez-la sur la table. Cet alignement est la solution de l’énigme des sphères, dans l’atelier (zone 9).
        </p>

        <RuleBox title="La montagne qui répond" label="Événement étrange">
          <p>
            Si un personnage siffle ou demande une histoire, Yara explique que personne ne siffle sur le plateau de la ruine. Son grand-père l’a fait à six ans pour appeler son chien, et la montagne lui a répondu par trois notes. On l’a retrouvé le soir, l’oreille contre le sol, attendant qu’elles recommencent.
          </p>
          <p>
            L’enfant avait entendu la chanson du fragment. Si un personnage siffle ces trois notes une fois arrivé sur le plateau, le lendemain, le puits les reprend plus fort. Le phénomène est sans danger et fait connaître aux joueurs l’air qui ouvre le Seuil (zone 2).
          </p>
        </RuleBox>

        <BookHeading>L’aide reçue au scénario 5</BookHeading>
        <p>
          Rappelez aux joueurs les objets que leurs personnages ont pu recevoir avant le départ. Le bonus de chacun ne s’applique qu’une seule fois.
        </p>
        <ul className="mb-4 list-disc space-y-2 pl-6">
          <li><strong>La tige d’airain.</strong> Cet outil dwemer, offert par le fermier Odran, donne un bonus de +2 à un jet pour ouvrir ou bloquer une machine.</li>
          <li><strong>La notice dwemer.</strong> Traduite par Celinne, l’archiviste de Haltevoie, elle donne un bonus de +2 à un jet de Savoir.</li>
          <li><strong>Le relevé de mines.</strong> Prêté par la libraire Nahla si elle a remplacé le contact du groupe en ville, il donne un bonus de +2 à un jet de Savoir.</li>
        </ul>
      </BookSection>

      <BookSection title="1. Le grand puits">
        <p>
          Les personnages atteignent le plateau le lendemain à midi. Lisez ou paraphrasez le texte suivant.
        </p>
        <ALire>
          <p>
            Le sentier se faufile dans un goulet où l’on tient à peine à deux de front, puis débouche sur un plateau de pierre nue, au pied d’une falaise. Le vent, qui soufflait depuis le matin, est tombé d’un coup. Le sol rend un son creux sous vos pas.
          </p>
          <p>
            Un puits assez large pour une charrette s’ouvre au centre du plateau. Ses parois de métal jaune brillent sans une trace de rouille, et une rangée d’échelons s’enfonce dans l’obscurité. Un air tiède en remonte, chargé d’une odeur d’huile. Tout au fond, une voix semble fredonner trois notes, s’interrompt, puis reprend les trois mêmes notes.
          </p>
        </ALire>
        <p>
          Il n’y a personne au fond du puits : ce sont les murs qui chantent. Fredonnez cet air aux joueurs pendant la descente, car ils en auront besoin pour ouvrir la première porte.
        </p>

        <BookHeading>Les traces du Thalmor</BookHeading>
        <p>
          Les mercenaires engagés par le Thalmor arriveront dans la soirée. Leur nombre et les signes de leur approche dépendent de l’Avance.
        </p>
        <ul className="mb-4 list-disc space-y-2 pl-6">
          <li><strong>Avance 2 ou plus.</strong> La montagne est déserte. Les mercenaires seront trois.</li>
          <li><strong>Avance 1.</strong> Des feux de camp fument au loin dans la vallée. Les mercenaires seront quatre.</li>
          <li><strong>Avance 0.</strong> Des cordes neuves pendent déjà dans le puits, et des éclaireurs observent le groupe depuis les rochers. Un personnage qui réussit un jet de Perception DD 15 les surprend. Ils s’enfuient sans pouvoir être rattrapés et abandonnent un sac qui contient cinq gobelets, un pour chacun des mercenaires attendus.</li>
        </ul>

        <BookHeading>La corde de Yara</BookHeading>
        <p>
          Yara attache sa corde bleue à l’anneau du puits pour assurer les personnages, mais refuse de descendre avec eux. Elle rappelle que trois hommes sont entrés dans la ruine et qu’aucun n’en est ressorti.
        </p>
        <p>
          Contre 30 septims ou une bonne arme, elle accepte de surveiller le chemin. Si quelqu’un approche, elle coupera la corde avant de s’enfuir. Les personnages la trouveront alors au fond du puits et sauront qu’ils sont attendus. Ils pourront toujours remonter par les échelons. S’ils ne la paient pas, Yara rentre chez elle, soulagée. Précisez aux joueurs que, dans ce cas, la corde restera en place même si des ennemis occupent le plateau.
        </p>

        <BookHeading>La descente</BookHeading>
        <p>
          Le puits est profond de trente mètres, et un échelon sur cinq tourne sous la main. Chaque personnage effectue un jet d’Athlétisme DD 10, avec un bonus de +2 si le groupe a entendu parler du puits au scénario 4 et apporté ses propres cordes. Celui qui réussit signale les mauvais échelons aux suivants. En cas d’échec, le personnage lâche prise et la corde l’arrête brutalement. Il subit 1d6 dégâts, et un objet tombé de son sac se brise au fond.
        </p>
      </BookSection>

      <BookSection title="2. Le Seuil">
        <ALire>
          <p>
            Le sol est tiède. Au plafond, une lampe s’allume sans flamme ni bruit et éclaire une salle ronde, entièrement revêtue de métal jaune. Il n’y a pas un grain de poussière. De l’eau circule dans des tuyaux derrière les parois.
          </p>
          <p>
            En face de vous se dresse une porte lisse, sans poignée ni serrure. À sa droite, cinq barres de métal sont fixées au mur, rangées de la plus longue à la plus courte sous une grille d’où s’échappe un peu de vapeur. Un maillet au manche creusé par l’usage pend à une chaîne. Les murs font entendre leurs trois notes, puis se taisent.
          </p>
        </ALire>
        <Plan id="act-ii/the-hollow-brass" cle="barres" />
        <p>
          Les ouvriers dwemers entraient chaque matin par cette porte en répétant la chanson des murs. Elle est trop épaisse pour être enfoncée. Du côté du couloir, elle s’ouvre avec une simple poignée, et les personnages n’auront donc pas à rejouer la chanson au retour.
        </p>
        <RuleBox title="La chanson de la porte" label="Énigme">
          <p>
            Les murs jouent une note grave, une note aiguë et une note moyenne, suivies d’un silence de deux respirations. Reproduisez cette suite en boucle sur la table, avec trois sons bien distincts. Chaque barre produit une note, d’autant plus grave que la barre est longue. Il faut répéter la chanson entière, silence compris.
          </p>
          <p>
            La porte s’ouvre lorsqu’un personnage frappe la barre la plus longue, la plus courte, puis celle du milieu, et ne touche plus à rien pendant deux respirations.
          </p>
          <p>
            Une fausse note, ou un coup donné pendant le silence, déclenche un jet de vapeur. Le personnage qui tient le maillet subit 2 dégâts et le Bruit augmente de 1. Il peut recommencer dès que la chanson reprend.
          </p>
          <p>
            Un examen des barres révèle que la première, la troisième et la cinquième sont plus usées que les autres. Un personnage qui réussit un jet de Savoir (Dwemers) DD 10 se souvient également que ce peuple comptait les silences comme des notes.
          </p>
        </RuleBox>
        <p>
          Les personnages peuvent contourner la porte en passant par la grille. La dévisser demande un jet de Crochetage DD 12. L’un d’eux rampe ensuite dans le conduit brûlant, subit 1 dégât, ressort dans le couloir et ouvre la porte aux autres. En cas d’échec, les vis se brisent, la vapeur envahit la salle et le Bruit augmente de 1.
        </p>
      </BookSection>

      <BookSection title="3. Le couloir de dalles">
        <ALire>
          <p>
            De petites lampes s’allument l’une après l’autre et dévoilent un long couloir. De grandes dalles en couvrent le sol, disposées en rangées régulières. Une bande de cuivre traverse le passage à mi-chemin, et trois rangées portent une croix tracée à la craie.
          </p>
          <p>
            Vers le fond, un homme en veste verte est étendu en travers du passage, un bras tendu vers la sortie, au milieu d’une tache de sang séché. Un bâton de berger dépasse de son sac. Deux entailles en marquent le bois.
          </p>
        </ALire>
        <Plan id="act-ii/the-hollow-brass" cle="dalles" />
        <p>
          Le couloir compte seize rangées, numérotées de 1, devant les personnages, à 16, au bord de la sortie. Montrez le dessin aux joueurs. Quatre rangées sont piégées : des lames jaillissent des murs à hauteur de jambes lorsqu’on y pose le pied.
        </p>
        <RuleBox title="Les rangées piégées" label="Énigme">
          <p>
            Les croix marquent les rangées 3, 6 et 9. La bande de cuivre passe entre les rangées 8 et 9, et le corps repose sur la rangée 11. Insistez sur la bande de cuivre dans votre description. Une rangée sur trois est piégée, mais le compte recommence à zéro après cette bande.
          </p>
          <p>
            Il faut donc enjamber les rangées 3, 6, 11 et 14. La rangée 9 est sans danger malgré sa croix. Les personnages qui connaissent ces quatre numéros traversent le couloir sans jet, à l’aller comme au retour.
          </p>
          <p>
            Un personnage qui marche sur une rangée piégée subit 1d8 dégâts, et le Bruit augmente de 1. Les lames se rétractent aussitôt et restent prêtes à frapper. S’il préfère sonder les dalles avec un bâton, les lames ne touchent que le bois, mais leur premier claquement augmente aussi le Bruit de 1.
          </p>
          <p>
            Pour aider les joueurs, demandez-leur pourquoi l’homme est mort sur la rangée 11 alors qu’il marquait une rangée sur trois, puis faites-leur compter les rangées à partir de la bande de cuivre. Enfin, un jet de Perception DD 12 permet de remarquer que les dalles piégées dépassent très légèrement des autres.
          </p>
        </RuleBox>
        <p>
          Il est également possible de traverser en courant. Chaque personnage effectue alors un jet d’Athlétisme DD 14. En cas d’échec, les lames le repoussent jusqu’à l’entrée, lui infligent 1d8 dégâts et le Bruit augmente de 1.
        </p>
        <p>
          Une petite trappe de métal est visible dans le mur de droite, près de la rangée 1. Un jet de Crochetage DD 12 permet de l’ouvrir et d’atteindre un levier qui arrête les lames ou les remet en marche. Ce levier pourra servir contre les mercenaires au scénario 7. En cas d’échec, il se bloque dans un grincement strident et le Bruit augmente de 1.
        </p>

        <BookHeading>Le berger à la veste verte</BookHeading>
        <p>
          Le mort, un berger d’une trentaine d’années, ouvrait la marche. Son bâton a déclenché les lames à la rangée 3, puis à la rangée 6, et il a tracé une croix sur chacune pour ses deux compagnons. Croyant avoir compris le piège, il a rangé son bâton, marqué la rangée 9 et enjambé celle-ci avec confiance. Les lames l’ont tué deux rangées plus loin.
        </p>
        <p>
          Sa veste est trop grande pour lui, et il en a retourné deux fois les manches. Signalez ce détail aux joueurs : la veste appartient à son frère, que les personnages rencontreront à la fin du scénario.
        </p>
      </BookSection>

      <BookSection title="4. Le carrefour">
        <ALire>
          <p>
            Le couloir s’achève dans une salle ronde. Un bourdonnement y enfle jusqu’à faire vibrer vos dents, retombe presque au silence, puis remonte. Les murs sont percés de trois portes rondes, fermées par des lamelles de métal imbriquées : une à gauche, une devant vous, une à droite. Un tambour de métal est posé sur un pupitre au centre de la salle.
          </p>
          <p>
            Chaque fois que le bourdonnement s’affaiblit, des coups résonnent sur un tuyau derrière la porte de droite. Trois coups, une pause, puis trois coups.
          </p>
        </ALire>
        <Plan id="act-ii/the-hollow-brass" cle="carrefour" />
        <p>
          Le bourdonnement s’élève et retombe toutes les dix secondes environ. Les coups viennent du berger enfermé dans la zone 6, qui frappe quand on a une chance de l’entendre.
        </p>
        <RuleBox title="Le tambour et les trois portes" label="Énigme">
          <p>
            Une vague est gravée sur le bord du pupitre. Elle porte un point sur sa pente montante, un rond plein à son sommet et un rond vide dans son creux. Les mêmes marques figurent à côté des portes : le point à gauche, le rond plein en face, le rond vide à droite. La vague représente le bourdonnement, et la marque d’une porte indique à quel moment frapper le tambour, d’un seul coup, pour l’ouvrir.
          </p>
          <p>
            La porte de gauche s’ouvre donc si l’on frappe pendant que le son monte, celle d’en face lorsqu’il est au plus fort et celle de droite lorsqu’il est au plus bas. Pour jouer la scène, levez et abaissez lentement la main au rythme du son et demandez à un joueur de taper sur la table au moment voulu. Accordez-lui une seconde d’écart.
          </p>
          <p>
            Si un personnage frappe plusieurs fois, ou pendant que le son descend, le pupitre claque, aucune porte ne s’ouvre et le Bruit augmente de 1. S’il frappe au moment qui correspond à une autre porte, c’est elle qui s’ouvre, sans autre conséquence.
          </p>
          <p>
            Si les joueurs ne font pas le lien, suivez du doigt la vague du dessin pendant que votre autre main accompagne le bourdonnement.
          </p>
        </RuleBox>
        <Plan id="act-ii/the-hollow-brass" cle="tambour" />

        <BookHeading>Les portes</BookHeading>
        <p>
          La porte de gauche donne sur le boyau (zone 5), celle d’en face sur la Garde (zone 7) et celle de droite sur la salle du Veilleur (zone 6). Une seule peut rester ouverte à la fois, et chaque ouverture referme la précédente. Derrière celles de gauche et d’en face, un levier permet de les rouvrir de l’intérieur. La porte de droite n’en possède pas, et c’est ainsi que le berger s’est retrouvé prisonnier. Avertissez les joueurs, afin qu’ils puissent laisser quelqu’un près du tambour.
        </p>
        <p>
          Un personnage peut aussi écarter les lamelles de force avec un jet d’Athlétisme DD 14. Cette tentative augmente le Bruit de 1. En cas de réussite, la porte est définitivement brisée et reste ouverte, y compris pour les mercenaires au scénario 7. En cas d’échec, les lamelles se resserrent sur les bras du personnage, qui subit 1d6 dégâts, et la porte demeure fermée.
        </p>

        <BookHeading>Le passage secret</BookHeading>
        <p>
          Une plaque pivotante dissimule un escalier (zone 10). Elle se trouve dans le mur du carrefour, juste à gauche de l’endroit où débouche le couloir de dalles. Les personnages la découvrent s’ils consacrent 1 heure à fouiller les murs, ou si le berger de la zone 6 la leur montre.
        </p>
      </BookSection>

      <BookSection title="5. Le boyau">
        <p>
          Ce tunnel en pente contourne la Garde (zone 7) et rejoint la passerelle de la galerie (zone 8), en hauteur. Il est si bas qu’il faut y ramper. Un personnage en armure lourde doit la retirer et la traîner derrière lui.
        </p>
      </BookSection>

      <BookSection title="6. La salle du Veilleur">
        <p>
          La porte de droite s’ouvre sur l’atelier d’un réparateur. Un tabouret y est renversé, et une pince posée sur l’établi du fond serre encore une vis. La salle n’a pas d’autre issue.
        </p>
        <Plan id="act-ii/the-hollow-brass" cle="veilleur" />
        <p>
          Le Veilleur des plans, une araignée de métal de la taille d’un chien, se tient dans le coin gauche de l’entrée. S’il y a cinq joueurs ou plus, une seconde araignée est accrochée au plafond, juste au-dessus. Elles dorment tant que le Bruit est à 0. À partir de 1, elles attaquent toute personne debout, mais prennent pour une machine quiconque se déplace à quatre pattes.
        </p>
        <p>
          Le berger survivant est caché sous l’établi. Le jour de son arrivée, le vacarme provoqué par ses compagnons a réveillé l’araignée, et il a dû rester à plat ventre toute une nuit avant qu’elle ne se rendorme. Ses coups réguliers sur le tuyau se confondent avec les bruits de la ruine et ne la dérangent pas. Lorsque les personnages entrent, il leur fait signe des deux mains de se baisser.
        </p>
        <p>
          Les personnages qui avancent à quatre pattes le rejoignent sans jet. Si l’araignée est réveillée, elle palpe l’un d’eux du bout d’une patte, puis regagne son coin. Il est possible de la combattre, mais le Bruit augmente de 1 si l’affrontement dure plus de deux tours.
        </p>

        <BookHeading>Trésor</BookHeading>
        <p>
          La carcasse d’une araignée détruite contient une fiole d’huile, qui donne un bonus de +2 à un jet pour ouvrir ou bloquer une machine.
        </p>
        <p>
          Trois mots dwemers sont gravés sur l’établi, chacun accompagné d’un petit dessin. Un apprenti s’y exerçait à écrire. Les dessins permettent de lire « pousse », « porte » et « retient », les trois mots inscrits sur la porte de la Garde (zone 7).
        </p>

        <BookHeading>Le survivant</BookHeading>
        <p>
          Le berger s’appelle Tamsin si le groupe vient de Haltevoie, et Iddar s’il vient de Sentinelle. Il s’était engagé pour gagner de quoi acheter son propre troupeau. Il craint que les personnages ne soient envoyés par les elfes qui l’ont payé, et il scrute leurs oreilles sans quitter l’abri de l’établi. Laissez les joueurs trouver les mots pour le rassurer, surtout si l’un des personnages est un elfe.
        </p>
        <p>
          Une fois rassuré, il fond en larmes. Il sait que l’homme à la veste verte est mort, mais ignore le sort de son second compagnon, qu’il a appelé pendant deux jours. « Il est parti par la porte d’en face. Je l’ai appelé, il n’a jamais répondu. Vous l’avez vu ? » Cet homme est mort dans la zone 7. Laissez les joueurs décider de ce que leurs personnages lui répondent.
        </p>
        <p>
          Le survivant demande ensuite à manger, car il n’a eu depuis dix jours que l’eau qui coule sur les tuyaux. Il raconte qu’après la mort de l’homme à la veste verte, son compagnon et lui ont fini le couloir en courant. Pendant qu’il fouillait cette salle, l’autre essayait le tambour. La porte d’en face s’est ouverte, et la sienne s’est refermée.
        </p>
        <p>
          Il révèle également l’existence du passage secret du carrefour (zone 4), qu’il a découvert en s’adossant au mur pour reprendre son souffle. Il avait gravi tout l’escalier et n’avait plus que deux verrous à tirer pour sortir. Il est redescendu parce que la moitié de leur salaire ne devait être versée qu’à la fin du travail.
        </p>
        <p>
          Affaibli, il a besoin d’une épaule pour marcher. Les personnages peuvent l’emmener ou le laisser attendre au carrefour (zone 4). Au scénario 7, son témoignage fera hésiter les mercenaires. Il accepte aussi de rester dans la salle si le groupe promet de revenir et lui laisse une gourde d’eau. Il demande alors leurs noms, afin de savoir qui appeler. Sa porte se refermera dès qu’une autre s’ouvrira, et il faudra frapper le tambour au bon moment pour le délivrer.
        </p>
      </BookSection>

      <BookSection title="7. La Garde">
        <ALire>
          <p>
            Trois cubes de métal reposent sur trois socles au milieu d’une grande salle carrée. L’un d’eux siffle doucement. Au fond, une lourde porte sans poignée est percée de trois trous carrés, à hauteur de poitrine.
          </p>
          <p>
            Un homme est étendu devant le trou du milieu. Une brûlure carrée lui marque la poitrine, et sa veste sent encore la laine roussie.
          </p>
        </ALire>
        <Plan id="act-ii/the-hollow-brass" cle="garde" />
        <p>
          Le corps est celui du deuxième berger. Il a placé le cube à vapeur dans le trou du milieu, et la porte le lui a rejeté en pleine poitrine.
        </p>
        <RuleBox title="Les trois cubes" label="Énigme">
          <p>
            Un mot dwemer est gravé sous chaque trou : « pousse » à gauche, « porte » au milieu et « retient » à droite. Les personnages peuvent les lire s’ils ont examiné l’établi de la zone 6 ou s’ils réussissent un jet de Savoir (Dwemers) DD 12. Précisez aux joueurs que « porte » signifie ici soutenir un poids.
          </p>
          <p>
            Les cubes se distinguent au toucher. Le premier pèse autant qu’un homme, et il faut deux personnes pour le soulever. Le deuxième est un aimant, auquel l’arme de son porteur reste collée jusqu’à ce qu’il soit en place. Le troisième crache de la vapeur et inflige 2 dégâts à celui qui le prend sans l’envelopper d’un tissu mouillé. Le mot inscrit sous un trou décrit le rôle du cube qui lui correspond.
          </p>
          <p>
            Le cube à vapeur, qui pousse, va à gauche. Le cube lourd va au milieu, où son poids appuie sur un pilier et porte la grande porte. L’aimant, qui retient le métal, va à droite. Un déclic confirme chaque bonne réponse. Au troisième, la porte se lève et reste ouverte.
          </p>
          <p>
            Un cube mal placé est rejeté sur son porteur, qui subit 1d6 dégâts, et le Bruit augmente de 1. Un bras mécanique descend ensuite du plafond et replace le cube sur son socle.
          </p>
          <p>
            Si les joueurs hésitent, proposez-leur de regarder dans les trous. Celui de gauche contient l’extrémité d’un tuyau, celui du milieu le sommet d’un pilier et celui de droite de la limaille de fer collée aux parois. Rappelez-leur ensuite la brûlure du mort, qui indique où le cube à vapeur ne va pas.
          </p>
        </RuleBox>
        <Plan id="act-ii/the-hollow-brass" cle="cubes" />
        <p>
          Avec une barre solide, les personnages peuvent aussi soulever la porte, ce qui demande un jet d’Athlétisme DD 15 et augmente le Bruit de 1. En cas de réussite, elle monte de la largeur de deux mains, et ils la calent pour se glisser dessous. En cas d’échec, la barre se tord et la porte retombe. Le groupe peut enfin revenir au carrefour (zone 4) et contourner la salle par le boyau (zone 5).
        </p>
      </BookSection>

      <BookSection title="8. La galerie du géant">
        <p>
          Cette longue galerie est la dernière salle avant l’atelier. Il faut deux tours de course pour la traverser. Un centurion dwemer, haut comme deux hommes, occupe la première niche de gauche. Trois gros tuyaux de vapeur le relient au mur, assez longs pour le suivre dans toute la salle.
        </p>
        <Plan id="act-ii/the-hollow-brass" cle="galerie" />
        <p>
          Les personnages qui viennent de la Garde (zone 7) entrent au niveau du sol. Ceux qui ont emprunté le boyau (zone 5) arrivent quatre mètres plus haut, sur une passerelle fixée au mur de gauche. À l’autre extrémité, une échelle permet d’en descendre. Au milieu de la salle, un lourd portail de fer est suspendu au plafond par une chaîne attachée au mur de droite. Il peut tomber sans toucher la passerelle.
        </p>
        <p>
          Au fond, près de l’échelle, une petite porte haute d’un mètre cinquante s’ouvre d’elle-même à l’approche du groupe et donne accès à l’atelier (zone 9). Décrivez-la aux joueurs dès leur entrée et précisez que le centurion est trop grand pour la franchir.
        </p>

        <BookHeading>Le centurion endormi (Bruit 0 ou 1)</BookHeading>
        <p>
          Un filet de vapeur s’échappe régulièrement du casque du centurion. Avertissez les joueurs qu’une course ou une lumière vive le réveillera. Pour passer inaperçu, tout le groupe effectue un jet de Furtivité DD 13, au sol comme sur la passerelle. Si au moins la moitié des personnages réussissent, la tête du centurion pivote pour les suivre, puis reprend sa position. Dans le cas contraire, il sort de sa niche, et les personnages qui ont réussi leur jet agissent avant lui. Le jet est à refaire au retour.
        </p>

        <BookHeading>Le centurion réveillé (Bruit 2)</BookHeading>
        <p>
          Le centurion marche vers l’intrus le plus proche, sans jamais courir. Son bras peut atteindre la passerelle. Il est possible de le vaincre, mais il est très résistant, et le groupe a intérêt à le ralentir pour gagner la petite porte.
        </p>
        <p>
          Couper l’un de ses tuyaux demande un jet de Crochetage ou d’Athlétisme DD 13 et lui fait perdre son prochain tour. Cette action peut réussir trois fois, une par tuyau. S’il manque de 1 à 4 points au jet, le tuyau cède malgré tout, mais la vapeur inflige 1d6 dégâts au personnage. En cas d’échec, le tuyau tient bon.
        </p>
        <p>
          Les personnages peuvent aussi faire tomber le portail sur le centurion. L’un d’eux l’attire dessous pendant qu’un autre décroche la chaîne. Aucun jet n’est nécessaire. Le centurion subit 2d6 dégâts et reste immobilisé pendant deux tours. Le portail coupe ensuite la salle en deux, et il faudra emprunter le boyau et la passerelle pour passer d’un côté à l’autre, y compris au retour. Annoncez cette conséquence aux joueurs avant qu’ils n’agissent.
        </p>
        <p>
          Enfin, ils peuvent courir jusqu’à la petite porte. Au sol, le centurion attaque un personnage à chacun des deux tours de course. Sur la passerelle, il ne peut atteindre que ceux qui s’arrêtent. Il abandonne la poursuite dès qu’ils sont dans l’atelier.
        </p>

        <BookHeading>Les deux centurions (Bruit 3)</BookHeading>
        <p>
          Si le Bruit atteint 3 pendant la traversée, des pas pesants résonnent dans un tunnel, au fond à droite. Le second centurion entre dans la galerie deux tours plus tard. Il n’a pas de tuyau à couper et arrive trop loin du portail pour y être piégé. Les personnages doivent atteindre la petite porte avant lui.
        </p>
        <p>
          Si le Bruit était déjà à 3, les personnages entendent les deux centurions marcher dès la Garde. Conseillez aux joueurs de passer par le boyau et de longer la passerelle sans s’arrêter. L’un des personnages peut alors rebrousser chemin en courant et en faisant du vacarme, pour attirer les centurions à l’autre bout de la salle. Il ne risque rien tant qu’il ne s’arrête pas. Pendant ce temps, les autres descendent l’échelle, et il les rejoint ensuite.
        </p>

        <BookHeading>En cas de défaite</BookHeading>
        <p>
          Les machines de la ruine ne s’en prennent qu’aux intrus debout. Si tous les personnages sont à terre, l’araignée regagne son coin et les centurions retournent à leur place. Le groupe reprend connaissance une heure plus tard, à l’endroit où il est tombé, avec 1 point de Santé par personnage. Il a conservé son équipement et ses découvertes.
        </p>
        <p>
          Cette heure perdue profite aux mercenaires, et l’Avance diminue de 1. Si elle était déjà à 0, des voix résonnent dans le puits et les personnages doivent repartir sans prendre de court repos.
        </p>
        <p>
          Tant qu’ils restent allongés, ils peuvent ramper sans jet jusqu’à la sortie de leur choix, sous les pas des machines. Le Bruit redescend à 1, et le centurion de la galerie se rendort. Si les personnages ont arraché le fragment (zone 9), les machines restent au contraire éveillées, et le groupe doit ramper jusqu’au boyau (zone 5).
        </p>
      </BookSection>

      <BookSection title="9. L’atelier">
        <ALire>
          <p>
            Il faut se courber pour franchir la petite porte. De l’autre côté, le plafond se perd dans l’obscurité. Un navire de métal grand comme une auberge repose sur des tréteaux, sans mât ni voile. De longs bras de cuivre soutiennent trois sphères au-dessus de sa coque. Des outils triés par taille couvrent les établis, et quelqu’un a laissé une tasse à côté.
          </p>
          <p>
            Contre le mur du fond, une petite lumière bleue palpite dans le noir. Elle lance trois éclats, s’éteint, puis recommence, au rythme de la chanson. Les notes viennent de là.
          </p>
        </ALire>
        <Plan id="act-ii/the-hollow-brass" cle="atelier" />
        <p>
          Les machines n’entrent pas dans l’atelier. Les personnages peuvent s’y reposer dix minutes, ce qui rend à chacun 1d6 points de Santé et 2 points de Magie. Au fond de la tasse, il ne reste qu’un dépôt brun et sec qui ressemble à du thé.
        </p>

        <BookHeading>Le journal des constructeurs</BookHeading>
        <p>
          Le carnet de travail des ingénieurs est resté ouvert sur un pupitre, au pied de la coque. Ses pages sont en métal, et rien n’empêche de l’emporter. Trois dessins se comprennent sans connaître la langue des Dwemers. Décrivez-les un par un.
        </p>
        <ul className="mb-4 list-disc space-y-2 pl-6">
          <li><strong>Deux cercles l’un devant l’autre, au-dessus d’un navire.</strong> « Départ quand les deux lunes n’en font qu’une. »</li>
          <li><strong>Un petit cristal enfoncé dans une serrure.</strong> « Le petit cristal est la clé de la vieille machine, là-haut. »</li>
          <li><strong>Un énorme cristal au milieu de la coque.</strong> « Pour soulever la coque, il faut une pierre beaucoup plus grosse, le cœur. »</li>
        </ul>
        <p>
          Un personnage dont le Savoir porte sur les Dwemers lit ces phrases sans jet, de même que les groupes qui possèdent la notice ou le relevé de mines. Dans les autres cas, ne donnez que les dessins. Le contact des personnages en ville traduira le texte à la fin du scénario 7.
        </p>

        <BookHeading>Le navire</BookHeading>
        <p>
          Un personnage qui étudie la coque et les dessins peut effectuer un jet de Savoir (Dwemers ou étoiles) DD 13. S’il réussit, il découvre dans la coque un logement vide, assez grand pour s’y asseoir, et comprend que le navire exige deux cristaux : la petite clé et un cœur énorme. Cette découverte lui donnera un bonus de +2 pour convaincre un savant au scénario 8. En cas d’échec, il repère les bonnes pages, mais en tire une théorie entièrement fausse, qu’un savant corrigera plus tard.
        </p>

        <BookHeading>La tablette</BookHeading>
        <p>
          À côté du journal, un cadre verrouillé protège la tablette, sur laquelle sont gravés les plans du navire et la route de Masser. C’est, avec le fragment, ce que les mercenaires sont chargés de rapporter au Thalmor. Le cadre est relié aux trois sphères suspendues au-dessus du navire, que l’on atteint en montant sur les tréteaux.
        </p>
        <RuleBox title="Les trois sphères" label="Énigme">
          <p>
            La plus grosse sphère, au centre, représente Nirn, le monde des personnages. Les deux autres figurent les lunes et glissent à la main sur des rails circulaires, Secunda sur le petit et Masser sur le grand. Nommez-les clairement aux joueurs. Il faut replacer les lunes dans la position du jour du départ, l’une devant l’autre, comme dans le ciel de la veille.
          </p>
          <p>
            Un personnage qui tourne le dos à la petite porte doit pousser les deux lunes tout à droite, chacune contre la butée de son rail. Nirn, Secunda et Masser forment alors une ligne droite. Le cadre s’ouvre, et une aiguille de cuivre désigne sur Masser le point où le navire devait se poser.
          </p>
          <p>
            Une erreur n’a aucune conséquence et n’augmente pas le Bruit. Si les lunes sont alignées ailleurs que contre les butées, le cadre tremble sans s’ouvrir. Dites alors aux joueurs qu’ils approchent de la solution.
          </p>
          <p>
            Trois indices sont disponibles : le premier dessin du journal, la feuille dessinée la veille, puis les deux butées, situées du même côté. Chez les Khajiits, un peuple d’hommes-chats, la position des lunes à la naissance détermine la forme adulte. Si l’un des personnages est khajiit, donnez la solution à son joueur et laissez-le l’expliquer aux autres.
          </p>
        </RuleBox>
        <Plan id="act-ii/the-hollow-brass" cle="spheres" />
        <p>
          Forcer le cadre demande un jet de Crochetage DD 14. En cas de réussite, la tablette est intacte. En cas d’échec, un coin se brise et reste dans le cadre avec une partie de la route de Masser, ce qui compliquera le calcul de cette route au scénario 10.
        </p>

        <BookHeading>Le fragment</BookHeading>
        <p>
          Le fragment est serti dans un support de métal, contre le mur du fond. Il est froid et vibre sous les doigts. Cinq petites barres et un maillet, semblables à ceux du Seuil (zone 2), sont installés juste en dessous. Signalez-les aux joueurs.
        </p>
        <p>
          Avant que quelqu’un ne touche au fragment, avertissez les joueurs qu’il alimente toute la ruine et que celle-ci réagira s’il est arraché, même si un autre objet le remplace. Conseillez-leur de prendre d’abord la tablette. Les personnages ont ensuite trois possibilités.
        </p>
        <p>
          Ils peuvent arrêter la ruine en jouant la chanson à l’envers. Le fragment se retire alors sans danger, mais les pièges cessent de fonctionner et ne pourront plus servir contre les mercenaires.
        </p>
        <p>
          Ils peuvent aussi l’arracher et s’enfuir, comme l’explique « Arracher le fragment ». Le Bruit passe aussitôt à 3. Prévenez les joueurs qu’il sera impossible de traîner une armure lourde dans le boyau pendant la fuite et que toutes devront être abandonnées. Les pièges restent actifs jusqu’à l’aube.
        </p>
        <p>
          Ils peuvent enfin le laisser en place et repartir avec la tablette et le journal. La ruine continue de fonctionner. Les mercenaires descendront s’emparer du fragment, et il faudra le leur reprendre au scénario 7. Si un centurion est réveillé dans la galerie, le groupe peut l’éviter par les échelons et la trappe décrits dans « Arracher le fragment », puis par la passerelle et le boyau. Aucun jet n’est nécessaire tant que personne ne s’arrête.
        </p>

        <RuleBox title="La chanson à l’envers" label="Énigme">
          <p>
            Une page du journal montre deux suites de barres. La première, dessinée à côté d’une porte, est la chanson du Seuil. La seconde, à côté d’un centurion couché, est la même suite inversée. Jouée sur les petites barres, la chanson met la ruine en marche à l’endroit et l’arrête à l’envers. Les joueurs qui consultent le journal ont donc la réponse sous les yeux.
          </p>
          <p>
            Il faut frapper la barre du milieu, la plus courte, puis la plus longue, et respecter un silence de deux respirations.
          </p>
          <p>
            En cas d’erreur, un jet de vapeur inflige 2 dégâts au personnage qui joue, et le Bruit augmente de 1.
          </p>
          <p>
            Si les joueurs n’ont pas vu la page du journal, montrez-la-leur. Demandez-leur ensuite ce qui a pu arriver au centurion couché.
          </p>
        </RuleBox>
        <Plan id="act-ii/the-hollow-brass" cle="berceuse" />

        <BookHeading>Arrêter la ruine</BookHeading>
        <p>
          À la fin de la chanson inversée, le fredonnement cesse pour la première fois depuis des milliers d’années. Les lampes faiblissent, les machines s’immobilisent et toutes les portes qu’elles commandent s’ouvrent. Le groupe peut regagner le carrefour (zone 4) sans danger.
        </p>
        <p>
          S’il lui reste au moins 1 point d’Avance, le groupe peut passer la nuit dans la ruine éteinte. L’Avance diminue de 1, ce qui peut ajouter un mercenaire à la troupe. Celle-ci arrive dans la soirée, n’ose pas descendre et campe sur le chemin. Le scénario 7 commence alors au matin. Si l’Avance est à 0, des voix résonnent déjà dans le puits et tout repos est impossible.
        </p>

        <BookHeading>Arracher le fragment</BookHeading>
        <p>
          La chanson se change en hurlement, et les outils tombent des établis. Les deux centurions sont debout dans la galerie (zone 8). L’un d’eux s’agenouille devant la petite porte et y enfonce le bras jusqu’à l’épaule pour saisir les intrus à tâtons. Si les personnages ont détruit le premier centurion, le second se réveille seul et tient les deux rôles, à la porte puis sous la passerelle.
        </p>
        <p>
          Indiquez immédiatement aux joueurs les échelons fixés au mur de l’atelier, au-dessus de la petite porte, hors de portée du bras. Ils mènent à une trappe qui s’ouvre sur la passerelle de la galerie. La traversée dure deux tours, avec les centurions juste en dessous. À mi-parcours, un poing de métal frappe la passerelle et la tord. Chaque personnage effectue un jet d’Athlétisme DD 12. En cas d’échec, le choc interrompt sa course et il subit une attaque avant d’avoir pu repartir.
        </p>
        <p>
          Les armures lourdes sont abandonnées au bout de la passerelle, devant le boyau (zone 5), que les personnages remontent en rampant jusqu’au carrefour (zone 4). La secousse y a bloqué les trois portes en position ouverte. L’araignée est réveillée, mais ne quitte pas la zone 6. Les rangées 3, 6, 11 et 14 du couloir (zone 3) sont toujours piégées.
        </p>
      </BookSection>

      <BookSection title="10. L’escalier caché">
        <p>
          Cet escalier part de la plaque pivotante du carrefour (zone 4) et monte jusqu’à une grande porte percée dans la falaise, au-dessus du goulet. Deux verrous la ferment de l’intérieur. Les mercenaires la croient condamnée et ne la surveillent pas.
        </p>
      </BookSection>

      <BookSection title="Quitter la ruine">
        <p>
          Les personnages peuvent souffler un moment au carrefour (zone 4). S’ils ont promis au survivant de revenir le chercher, rappelez-le aux joueurs.
        </p>
        <p>
          Si le survivant est avec eux, il demande à voir ce qu’ils ont trouvé, car il veut comprendre pourquoi on les a envoyés là, ses compagnons et lui. Il examine la tablette, ou le journal à défaut, et attend une explication. Laissez les joueurs la lui donner. Il en conclut que les elfes se sont servis d’eux pour éprouver les pièges, et il doute qu’ils laissent les personnages repartir avec un tel objet.
        </p>
        <p>
          Avant de poursuivre, assurez-vous que les joueurs ont compris trois points : le Thalmor veut se rendre sur Masser, le fragment est la clé d’une machine qui s’y trouve, et le navire ne peut pas voler sans un cristal beaucoup plus gros. En l’absence du berger, récapitulez ces informations avec eux.
        </p>
        <p>
          À la tombée du jour, les mercenaires prennent position dans le goulet, à l’ouest du plateau, sur le seul sentier qui descend vers la vallée. Demandez aux joueurs par où leurs personnages comptent sortir.
        </p>
        <Plan id="act-ii/the-hollow-brass" cle="plateau" />
        <p>
          <strong>Le puits (zone 1).</strong> Si Yara a été payée, sa corde bleue gît au fond du puits, et le groupe se sait attendu. Sinon, la corde est toujours en place, ce qui ne garantit pas que le plateau soit désert.
        </p>
        <p>
          <strong>L’escalier caché (zone 10).</strong> Si le survivant leur montre la plaque pivotante, les personnages l’empruntent aussitôt. Sans lui, il leur faut 1 heure pour la trouver, à moins qu’ils ne la connaissent déjà.
        </p>
        <p>
          <strong>Attendre dans la ruine.</strong> Les personnages peuvent laisser les mercenaires venir à eux. Ce choix leur est surtout favorable si la ruine fonctionne encore, car le levier du couloir (zone 3) permet alors de déclencher les lames au moment voulu.
        </p>
      </BookSection>

      <Adversaires
        liste={[
          {
            nom: 'Araignée dwemer',
            nombre: '1, ou 2 à cinq joueurs et plus',
            sante: 10,
            garde: 13,
            attaque: 13,
            degats: '1d6',
            note: 'Armure 1. Le Veilleur des plans. Ne quitte pas la zone 6.'
          },
          {
            nom: 'Centurion dwemer',
            nombre: '1, et un second si le Bruit est à 3',
            sante: 36,
            garde: 13,
            attaque: 16,
            degats: '2d6',
            note: 'Armure 2. Le premier perd un tour par tuyau coupé. Ne quitte pas la zone 8.'
          }
        ]}
      />

      <BookSection title="Conclusion">
        <p>
          Lorsque les personnages sortent du puits, lisez ou paraphrasez le texte suivant.
        </p>
        <ALire>
          <p>
            L’air glacé pique les yeux après la tiédeur de la ruine. Le vent s’est remis à souffler, et rien ne bouge sur le plateau.
          </p>
          <p>
            Un caillou roule jusqu’à vos pieds. Derrière un rocher, un homme coiffé d’un bonnet de laine est couché à plat ventre et vous fait signe de vous baisser. Il vous compte du doigt, recommence, puis regarde longuement l’ouverture du puits.
          </p>
        </ALire>

        <BookHeading>Le berger au bonnet</BookHeading>
        <p>
          Cet homme est le frère du berger à la veste verte. Depuis dix jours, il grimpe chaque soir jusqu’au plateau par une paroi qu’il est seul à connaître et surveille le puits jusqu’au matin, sans oser y descendre. Il s’adresse aux personnages à voix basse. « Un homme avec une veste verte, trop grande pour lui, vous l’avez vu en bas ? C’est ma veste. Je la lui ai prêtée pour qu’il n’ait pas froid. »
        </p>
        <p>
          Si les personnages lui disent la vérité, il veut savoir si son frère a souffert et pour quoi il est mort. Il les avertit ensuite que des gens armés les attendent dans le goulet. Au scénario 7, le DD du jet de Perception pour repérer l’embuscade passe de 15 à 12, et le berger aidera le groupe une fois depuis les hauteurs.
        </p>
        <p>
          S’ils mentent ou gardent le silence, il lit la réponse sur leurs visages. Il jette un regard vers le goulet et disparaît dans les rochers sans les prévenir de ce qui les attend. Au scénario 7, il tentera de gêner leur fuite.
        </p>
        <p>
          Si le survivant accompagne le groupe, il annonce lui-même la nouvelle au frère. Trop faible pour descendre la paroi, il suivra les personnages jusqu’à la vallée. S’il est resté dans la zone 6, les personnages doivent en informer le berger au bonnet pour que les gens du col aillent le chercher. Sans cela, il meurt de faim.
        </p>
        <p>
          Les personnages ne peuvent pas emprunter la paroi. Le berger leur explique qu’on ne s’y tient que du bout des doigts et qu’ils tomberaient avec leur chargement.
        </p>

        <BookHeading>Si le groupe ne sort pas par le puits</BookHeading>
        <p>
          Si les personnages passent par la porte de la falaise, ne lisez pas le texte ci-dessus. Le berger les a vus l’ouvrir et les rejoint à l’extérieur, sur la rampe qui en descend. Il leur fait signe de se taire, leur montre un archer couché en contrebas et pose sa question à voix basse. S’ils attendent dans la ruine, il se penche au-dessus du puits et la chuchote dans l’obscurité. Les murs portent sa voix jusqu’au groupe. Le reste de la rencontre est inchangé.
        </p>

        <BookHeading>Si un berger est mort au col</BookHeading>
        <p>
          Si les personnages ont causé la mort d’un berger au scénario 5, les gens du col leur en veulent. Personne ne les attend à la sortie ni ne les avertit de l’embuscade, et nul n’ira chercher un survivant laissé dans la ruine.
        </p>

        <BookHeading>Fin du scénario</BookHeading>
        <p>
          Les personnages doivent rapporter leurs découvertes à leur contact en ville, et le seul sentier traverse le goulet. Le scénario s’achève lorsqu’ils se mettent en route sur le plateau ou descendent la rampe de la falaise. S’ils sont restés dans la ruine, il s’achève lorsqu’ils éteignent leurs lampes pour attendre les mercenaires. Le scénario 7 commence à cet instant.
        </p>

        <BookHeading>Progression</BookHeading>
        <p>
          Chaque personnage gagne +1 dans une compétence qu’il a utilisée pendant ce scénario.
        </p>

        <BookHeading>Conséquences</BookHeading>
        <p>
          Notez l’Avance restante et les événements qui se sont produits pendant la partie. Les personnages conservent le journal quoi qu’il arrive, même après une fuite désastreuse, car il est indispensable à l’acte III. Le tableau suivant indique les effets des autres événements sur la suite de la campagne.
        </p>
        <Bilan
          lignes={[
            { fait: 'Le groupe a la tablette entière.', change: 'Il possède les plans du navire et la route de Masser, que les mercenaires ont pour ordre de lui prendre.', quand: 'Scénarios 7 à 10' },
            { fait: 'La tablette a perdu un coin.', change: 'Une partie de la route manque, et le calcul du point d’arrivée sera plus difficile.', quand: 'Scénario 10' },
            { fait: 'Le groupe a arrêté la ruine et pris le fragment.', change: 'Il détient la clé du Pylône. Les pièges ne fonctionnent plus.', quand: 'Scénario 7' },
            { fait: 'Le groupe a arraché le fragment.', change: 'Il détient la clé du Pylône. Les pièges restent actifs jusqu’à l’aube, et le levier du couloir commande les lames.', quand: 'Scénario 7' },
            { fait: 'Le groupe a laissé le fragment.', change: 'Les mercenaires descendent s’en emparer, et il faudra le leur reprendre.', quand: 'Scénario 7' },
            { fait: 'Une porte du carrefour a été forcée.', change: 'Elle reste ouverte, y compris pour les mercenaires.', quand: 'Scénario 7' },
            { fait: 'Yara a été payée pour monter la garde.', change: 'Sa corde coupée avertit le groupe. Si l’Avance était à 0 à l’arrivée au puits, les mercenaires ont capturé Yara. Sinon, elle est cachée en haut de l’éboulis, une pente de cailloux dans le goulet.', quand: 'Scénario 7' },
            { fait: 'Le survivant, Tamsin ou Iddar, est sorti avec le groupe.', change: 'Il raconte au capitaine des mercenaires ce que valent les promesses du Thalmor, ce qui donne un bonus de +2 pour convaincre ce dernier.', quand: 'Scénario 7' },
            { fait: 'Le groupe a dit la vérité au berger au bonnet.', change: 'Le berger l’aide depuis les hauteurs. Si les personnages avaient promis aux gens du col, au scénario 5, de chercher les trois bergers, cette promesse est tenue.', quand: 'Scénario 7' },
            { fait: 'Le groupe a menti au berger au bonnet, ou un berger est mort au col au scénario 5.', change: 'Des pierres tombent sur les personnages s’ils fuient par l’éboulis.', quand: 'Scénario 7' },
            { fait: 'Un personnage a compris que le navire exige deux cristaux.', change: 'Il reçoit un bonus de +2 pour convaincre un savant d’aider le groupe.', quand: 'Scénario 8' }
          ]}
        />
      </BookSection>
    </ScenarioPage>
  )
}
