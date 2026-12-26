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

export const metadata: Metadata = { title: 'Chasse dans les collines' }

export default function Page() {
  return (
    <ScenarioPage id="act-i/the-pursuit">
      <BookSection title="Introduction">
        <p>
          Les personnages viennent de s’évader de Fort Brisegrès, et les soldats du Thalmor les traquent de nuit dans la montagne. Ils doivent franchir la frontière de Lenclume, puis conserver leur avance jusqu’au lever du soleil. Puits-Maigre, le premier village de l’autre côté, n’est plus alors qu’à une courte marche.
        </p>
        <p>
          Quatre heures les séparent de l’aube. En chemin, ils découvrent Fenn, un jeune soldat blessé, et doivent décider s’ils prennent le temps de le secourir. Une capture ne met pas fin à la campagne : les personnages y perdent leurs documents, puis tentent de s’évader au petit matin.
        </p>

        <BookHeading>Contexte</BookHeading>
        <p>
          La justicière <Pnj slug="justiciar-larethil">Larethil</Pnj>, qui a dirigé l’attaque du fort, mène la poursuite en personne. Elle était venue reprendre le dossier, les trois documents volés par le comptable <Pnj slug="ammar-al-rihad">Ammar al-Rihad</Pnj>, qui prouvent que le Thalmor achète en secret des machines anciennes. Selon l’issue du scénario 1, le dossier est entre ses mains ou dans celles des personnages.
        </p>
        <p>
          Dans les deux cas, ses ordres ont changé. Avant d’éliminer les témoins, elle veut savoir ce qu’ils ont lu et à qui ils en ont parlé. Ses soldats cherchent donc à capturer les personnages vivants.
        </p>
        <p>
          Lenclume est le pays des Rougegardes. Lorsque l’Empire a signé la paix avec les Hauts-Elfes, il y a une soixantaine d’années, les Rougegardes ont rejeté le traité et se sont battus seuls, cinq ans durant, jusqu’à repousser l’envahisseur. Leur haine est restée vive, et une troupe elfique surprise en plein jour sur leurs terres risquerait le massacre. Larethil accepte de franchir la frontière dans l’obscurité, mais elle devra se retirer avant l’aube.
        </p>
      </BookSection>

      <BookSection title="Préparer la partie">
        <p>
          Reprenez vos notes du scénario 1. Vous devez savoir par quelle issue le groupe a quitté le fort, qui l’accompagne, qui détient le dossier et si le <Pnj slug="captain-rorik-varo">capitaine Varo</Pnj>, qui commandait le fort, croit à l’innocence des personnages.
        </p>
        <p>
          Le groupe marche vers l’ouest. Il lui faut deux heures pour atteindre la frontière (zone 2), puis une heure pour traverser un champ de hautes herbes (zones 3 et 4). Au bout du champ se dresse une falaise. À pied, on ne la franchit que par un étroit couloir, le goulet (zone 5). De l’autre côté, un creux abrité du vent permet d’attendre le jour (zone 6).
        </p>
        <Plan id="act-i/the-pursuit" cle="collines" />

        <RuleBox title="La Distance" label="Règle">
          <p>
            La Distance mesure l’avance du groupe sur ses poursuivants, de 0 à 5. Inscrivez-la sur une feuille visible de tous et modifiez-la au fil de la partie. Comme les soldats communiquent au sifflet, vous pouvez en indiquer les variations en décrivant des signaux plus proches ou plus lointains.
          </p>
          <ul className="mb-4 list-disc space-y-2 pl-6">
            <li><strong>Valeur de départ.</strong> Si le groupe est sorti par les remparts, la Distance est de 2. S’il est sorti par l’égout ou par la porte du nord, elle est de 3. Si Varo croit à l’innocence des personnages, ajoutez 1, car ses hommes entraînent les elfes sur une fausse piste.</li>
            <li><strong>Maximum.</strong> Avant le goulet (zone 5), la Distance ne peut pas dépasser 4. Chaque point gagné au-delà est perdu, mais rend 1d6 points de Santé à chaque personnage. À partir du goulet, la Distance peut atteindre 5.</li>
            <li><strong>Distance 0.</strong> Les poursuivants rejoignent aussitôt le groupe. Reportez-vous à « Si les soldats rattrapent le groupe », une section à lire avant la partie.</li>
          </ul>
        </RuleBox>
        <RuleBox title="Réussites et échecs" label="Règle">
          <p>
            Sauf indication contraire, un seul joueur lance le dé au nom de tout le groupe. Un jet est un échec s’il manque au moins 5 points pour atteindre le DD. S’il en manque de 1 à 4, l’action réussit, mais la Distance n’augmente pas et le groupe subit une complication mineure, comme la perte d’une botte dans la boue. Le détail se trouve dans <Link href="/regles">les règles</Link>.
          </p>
        </RuleBox>
        <RuleBox title="Avantages et entraves" label="Règle">
          <p>
            Si S’rifa accompagne les personnages, elle peut leur donner un bonus de +2 à un jet, une seule fois pendant la nuit et à leur demande. La carte des collines volée à Varo donne un bonus de +2 au premier jet du scénario (zone 1). Ces deux bonus ne se cumulent pas.
          </p>
          <p>
            Tant qu’un personnage porte des fers ou que le groupe soutient Ammar, tous les jets d’Athlétisme subissent un malus de -2. Il reste de -2 même si le groupe est dans les deux cas à la fois. S’rifa sait crocheter les fers, mais il lui faut dix minutes par personne, un luxe que le groupe ne peut pas s’offrir avant l’aube.
          </p>
        </RuleBox>

        <BookHeading>Les compagnons du groupe</BookHeading>
        <p>
          <Pnj slug="srifa">S’rifa</Pnj>, la contrebandière khajiite des cachots, est présente si elle s’est évadée avec les personnages. Elle a souvent traversé ces collines de nuit avec sa marchandise et ne pense qu’à une chose, atteindre Puits-Maigre au plus vite.
        </p>
        <p>
          Ammar est présent si le groupe l’a délivré. Avec ses deux côtes cassées, il ne peut marcher qu’appuyé sur quelqu’un. Il refuse d’être porté et s’excuse sans cesse de ralentir tout le monde.
        </p>
        <p>
          Quintus, le jeune soldat de l’infirmerie, et <Pnj slug="warden-brolin">Brolin</Pnj>, le gardien des cachots, quittent le groupe dès le début de la nuit. Quintus veut rejoindre ses parents dans la vallée, du côté impérial de la frontière. Brolin propose de l’escorter, trop heureux de s’éloigner de S’rifa, qu’il a dénoncée. S’il est seul, il prend la même direction. Les elfes ne fouillent pas la vallée, et les deux hommes arrivent sains et saufs.
        </p>
      </BookSection>

      <BookSection title="1. La descente">
        <p>
          Le scénario débute là où le précédent s’est achevé, derrière les rochers proches du fort. Lisez ou paraphrasez le texte suivant.
        </p>
        <ALire>
          <p>
            L’incendie du fort colore les nuages en orange. La pluie s’est arrêtée. Sur la pente, une colonne de torches avance dans votre direction. Un sifflet retentit, un second lui répond, et la colonne se divise en trois groupes.
          </p>
          <p>
            Trois passages descendent dans l’obscurité. À gauche s’étire une crête rocheuse, entièrement à découvert. Au centre, une ravine disparaît sous les ronces. À droite, le lit de sable pâle d’une rivière asséchée s’éloigne en larges courbes.
          </p>
        </ALire>
        <Plan id="act-i/the-pursuit" cle="chemins" />
        <p>
          Rappelez leur objectif aux joueurs : passer en Lenclume et garder leur avance jusqu’au lever du soleil, qui obligera les elfes à se retirer. Les trois passages mènent à la frontière (zone 2), et le groupe doit en choisir un.
        </p>
        <p>
          Si S’rifa est présente, elle décrit les avantages et les dangers de chacun, et recommande la ravine si on lui demande son avis. En son absence, donnez vous-même ces informations.
        </p>

        <BookHeading>La crête</BookHeading>
        <p>
          La crête est le passage le plus rapide, et de loin le plus exposé. La parcourir demande un jet d’Athlétisme DD 12. En cas de réussite, la Distance augmente de 2. En cas d’échec, une flèche inflige 1d8 dégâts au personnage qui ferme la marche, et la Distance diminue de 1.
        </p>
        <p>
          Quel que soit le résultat, les soldats ont repéré les silhouettes du groupe et savent où concentrer leurs recherches. Le DD du jet pour se cacher dans les hautes herbes (zone 3) passe de 12 à 13.
        </p>

        <BookHeading>La ravine</BookHeading>
        <p>
          La ravine cache les personnages, mais les épines gênent leur progression. La traverser sans être repéré demande un jet de Furtivité DD 12. En cas de réussite, la Distance augmente de 1, et le groupe surprend à mi-parcours Larethil en pleine discussion avec son espion, sur un rocher en surplomb. Reportez-vous à « La conversation de Larethil » (zone 3).
        </p>
        <p>
          En cas d’échec, un talus s’éboule et l’un des sacs reste accroché aux ronces, où les soldats le trouvent. La Distance diminue de 1.
        </p>

        <BookHeading>La rivière asséchée</BookHeading>
        <p>
          Dans le lit de la rivière, le terrain est plat et le sable étouffe le bruit des pas, mais le détour est long. Le suivre demande un jet de Survie DD 10. En cas de réussite, la Distance augmente de 1. En cas d’échec, le groupe s’engage dans un bras sans issue et doit revenir en arrière. La Distance diminue de 1.
        </p>
        <p>
          Que le jet soit réussi ou non, ce détour fait perdre du temps. Jusqu’à l’aube, les personnages ne peuvent plus prendre les dix minutes de repos qui suivent normalement un combat.
        </p>
      </BookSection>

      <BookSection title="2. Les pierres rouges">
        <p>
          Une longue rangée de pierres peintes en rouge marque la frontière entre l’Empire et Lenclume. Chacune porte le nom d’un Rougegarde tué pendant la guerre contre les Hauts-Elfes. Les familles des villages voisins les repeignent à chaque printemps, et l’on dit chez elles que les morts surveillent la montagne.
        </p>
        <p>
          Le groupe est rejoint peu avant d’atteindre les pierres. Si Varo croit les personnages coupables, ou s’ils ne l’ont pas rencontré, ses soldats les interpellent : jouez « Les soldats de Varo ». S’il croit à leur innocence, jouez « Les éclaireurs du Thalmor ».
        </p>

        <BookHeading>Les soldats de Varo</BookHeading>
        <p>
          Quatre soldats impériaux épuisés dévalent la pente derrière le groupe. Leur chef, le caporal Decius, a trouvé le corps de son ami Marcus dans l’escalier des cachots, près des cellules ouvertes. Persuadé que les évadés l’ont tué, il exige qu’ils le suivent au fort. « Vous avez tué Marcus ! Il vous apportait vos repas. Qu’est-ce qu’il vous avait fait ? »
        </p>
        <p>
          Le vrai coupable est le mage de bataille elfe, comme le prouve la brûlure bleutée sur la poitrine de Marcus. Decius l’a vue sans comprendre qu’elle venait d’un sort. Laissez aux joueurs le temps de se souvenir de ce détail avant de le leur rappeler.
        </p>
        <p>
          Un personnage peut convaincre Decius en réussissant un jet de Discours DD 12. Si un joueur mentionne la brûlure, aucun jet n’est nécessaire. Le caporal fait alors demi-tour avec ses hommes pour attaquer les elfes, et ce combat augmente la Distance de 1.
        </p>
        <p>
          En cas d’échec, les cris de Decius attirent les elfes. La Distance diminue de 1, et le groupe doit se réfugier en Lenclume.
        </p>
        <p>
          Les personnages peuvent aussi courir jusqu’aux pierres, sans jet et sans modifier la Distance. Les soldats impériaux n’ont pas le droit d’entrer en Lenclume. Decius s’arrête à la frontière et jure de les retrouver.
        </p>
        <p>
          Si les personnages choisissent de combattre, le bruit parvient aux elfes et la Distance diminue de 1. Les quatre soldats se rendent dès que l’un d’eux est vaincu.
        </p>

        <BookHeading>Les éclaireurs du Thalmor</BookHeading>
        <p>
          Les hommes de Varo entraînent les elfes sur une fausse piste, mais deux éclaireurs avaient déjà devancé leur troupe pour relever les traces des fugitifs. Ils approchent sans avoir encore vu les personnages, et la frontière ne les arrêtera pas. Prévenez les joueurs qu’une fuite en courant donnerait l’alerte et diminuerait la Distance de 1.
        </p>
        <p>
          Une pierre lancée au loin, une fausse trace ou un bruit magique peut entraîner les éclaireurs dans une autre direction. Selon le moyen employé, cela demande un jet d’Athlétisme, de Furtivité ou d’Illusion DD 10. En cas de réussite, la Distance augmente de 1. En cas d’échec, l’un des éclaireurs découvre la cachette du groupe et siffle. La Distance diminue de 1.
        </p>
        <p>
          Le groupe peut également leur tendre une embuscade. Le combat prend du temps et diminue la Distance de 1, mais l’un des éclaireurs porte une cape elfique de grande valeur, que le forgeron de Puits-Maigre acceptera en échange d’armes. Si la Distance est de 1, avertissez les joueurs que le reste de la troupe surgira juste après le combat.
        </p>
      </BookSection>

      <BookSection title="3. Les hautes herbes">
        <p>
          Le groupe est désormais en Lenclume, et il reste deux heures avant l’aube. Larethil a déployé ses soldats en deux lignes, de part et d’autre d’un grand champ. Elles marchent l’une vers l’autre en fouillant les herbes.
        </p>
        <ALire>
          <p>
            Vous êtes au milieu d’un champ d’herbes trempées, qui vous arrivent à la taille. Les grillons se taisent d’un coup. Sur votre gauche, cinq torches s’allument à la lisière du champ. Sur votre droite, cinq autres leur font face.
          </p>
          <p>
            Les deux lignes progressent lentement. Par moments, une torche s’abaisse vers le sol, puis se redresse. Le froissement des herbes écartées à la pointe de l’épée se rapproche des deux côtés.
          </p>
        </ALire>
        <Plan id="act-i/the-pursuit" cle="herbes" />
        <p>
          Les personnages sont encerclés et ne peuvent plus fuir en courant. Dites clairement aux joueurs qu’affronter dix soldats et Larethil serait un suicide.
        </p>

        <BookHeading>Se cacher</BookHeading>
        <p>
          Demandez à chaque joueur où se dissimule son personnage, puis faites effectuer un jet de groupe de Furtivité ou de Survie DD 12, ou DD 13 si le groupe est passé par la crête. Un personnage qui détourne l’attention des soldats, avec un caillou ou un sort par exemple, donne un bonus de +2 au compagnon de son choix.
        </p>
        <p>
          Chaque joueur lance le dé. Si au moins la moitié des personnages réussissent, les soldats passent sans les voir et la Distance augmente de 1.
        </p>
        <p>
          Dans le cas contraire, comptez aussi comme des réussites les jets auxquels il manque de 1 à 4 points. Si la moitié est alors atteinte, personne n’est découvert, mais la Distance ne change pas.
        </p>
        <p>
          Si moins de la moitié des personnages réussissent malgré cela, un éclaireur marche sur la main d’un personnage. Le groupe dispose de deux tours pour l’assommer. Passé ce délai, l’éclaireur donne l’alerte et la Distance diminue de 1.
        </p>

        <BookHeading>Suivre Larethil</BookHeading>
        <p>
          Larethil traverse le champ sans hâte, son espion à ses côtés. Les personnages peuvent ramper derrière eux pour les écouter, ce qui remplace le jet de groupe et ne demande aucun jet. Ce détour diminue la Distance de 1. Si elle est déjà de 1, avertissez les joueurs que les soldats les rattraperont juste après.
        </p>

        <BookHeading>La conversation de Larethil</BookHeading>
        <p>
          Les personnages peuvent surprendre cette conversation dans la ravine (zone 1) ou dans les hautes herbes. Larethil donne ses instructions à <Pnj slug="operative-elyndor">Elyndor</Pnj>, l’espion qui fouillait la salle des casiers, un ancien comédien qui adore se déguiser. S’il est mort au scénario 1, un officier prend sa place.
        </p>
        <p>
          Un cavalier partira avant l’aube afficher des avis de recherche dans les villages voisins. C’est un Breton payé par le Thalmor, dont personne ne se méfiera en Lenclume. Larethil interdit que le nom du Thalmor figure sur les avis, car les Rougegardes les arracheraient.
        </p>
        <p>
          Si personne ne livre les fugitifs, Elyndor ira les capturer avec deux hommes, tous trois déguisés en marchands. Il se réjouit déjà de ce rôle et se voit bien en marchand de tissu, un détail à omettre si un officier le remplace. Larethil lui rappelle qu’elle veut interroger les témoins avant leur mort.
        </p>
        <p>
          La suite dépend du scénario 1. Si Larethil a récupéré le dossier, elle a remarqué que le cachet avait été recollé. Elle en déduit qu’il existe une copie et ordonne de la retrouver. S’rifa, qui en est l’auteure, resserre sa veste si elle est présente, mais n’avoue rien.
        </p>
        <p>
          Si le dossier lui échappe encore, Larethil exige qu’on le lui rapporte sans le lire.
        </p>
        <p>
          Si Elyndor a rencontré les personnages au fort, il décrit leurs visages avec une précision qui étonne Larethil. Il prétend les avoir seulement observés de loin. S’il a négocié avec eux, il se garde bien de le dire, et les personnages pourront se servir de ce mensonge au scénario 3.
        </p>
        <p>
          La fin de l’échange ne s’entend que dans les hautes herbes. Elyndor demande qui annoncera à l’archimage que des témoins sont en fuite. Larethil répond qu’elle s’en chargera, et sa voix trahit sa peur. « Vaelion Sul n’élève jamais la voix. C’est bien ce qui m’inquiète. » L’archimage Vaelion Sul est l’adversaire principal de la campagne.
        </p>
        <p>
          Si le groupe a déjà surpris la conversation dans la ravine, ne la répétez pas. Larethil passe simplement à un mètre des personnages cachés. S’ils la suivent malgré tout, ils n’entendent que l’échange au sujet de Vaelion Sul.
        </p>
      </BookSection>

      <BookSection title="4. Le buisson d’épines">
        <p>
          Les deux lignes de soldats se croisent, puis s’éloignent vers les bords du champ. Lorsque le groupe se remet en route, lisez ou paraphrasez le texte suivant.
        </p>
        <ALire>
          <p>
            Un épais buisson d’épines se dresse au milieu des herbes. Une respiration rapide s’en échappe. Entre les branches se cache un garçon maigre, le visage couvert d’égratignures, vêtu d’une tunique de soldat impérial bien trop large.
          </p>
          <p>
            Son pied gauche forme un angle anormal. Il étouffe ses gémissements contre son poing et se recroqueville à votre approche. Une petite clé brille dans son autre main.
          </p>
        </ALire>
        <p>
          Fenn a dix-sept ans et vient de Puits-Maigre. Au printemps, il s’est engagé dans l’armée impériale pour la solde, et on l’a affecté à la garde de Fort Brisegrès. Il s’y est lié d’amitié avec un prisonnier, l’homme à l’oreille mutilée que les personnages ont vu dans les cachots.
        </p>
        <p>
          Pendant l’attaque, Fenn a voulu le délivrer, mais il s’est trompé de clé et n’a emporté qu’un double de celle des fers. Arrivé en haut de l’escalier, il a pris peur et s’est enfui.
        </p>
        <p>
          Aux marques sur leurs poignets, Fenn reconnaît les personnages. « Vous étiez dans les cachots ! Et le grand, celui à l’oreille abîmée, il a pu sortir ? » Ils peuvent lui dire la vérité ou lui mentir. Fenn se détend s’il croit son ami libre. S’il apprend que les personnages ont abandonné son ami, il baisse les yeux et avoue qu’il n’a pas fait mieux.
        </p>
        <p>
          Un coup de sifflet retentit alors à deux cents pas, et l’une des lignes de torches revient vers le buisson. Annoncez aux joueurs ce qui les attend. Soigner la cheville de Fenn prendra plusieurs minutes et risque de le faire crier. Partir aussitôt avec sa clé augmentera la Distance de 1. Laissez-les en débattre, et rapprochez les torches s’ils tardent.
        </p>

        <BookHeading>Secourir Fenn</BookHeading>
        <p>
          Remettre la cheville en place demande un jet de Guérison ou de Survie DD 10. En cas d’échec, Fenn pousse un hurlement qui attire les soldats, et la Distance diminue de 1. Dans tous les cas, il peut de nouveau marcher. Il ouvre les fers de tous les personnages, puis les guide jusqu’au goulet (zone 5). Puits-Maigre saura se montrer reconnaissant envers ceux qui l’auront ramené.
        </p>

        <BookHeading>Abandonner Fenn</BookHeading>
        <p>
          Si les personnages prennent la clé et s’en vont malgré ses supplications, ils retirent leurs fers en marchant et la Distance augmente de 1. S’ils lui laissent la clé, la Distance ne change pas.
        </p>
        <p>
          Dans les deux cas, la ligne de soldats qui revient fouille cette fois chaque buisson, et Fenn est découvert. Terrorisé, il décrit les personnages, dont les portraits seront ressemblants sur les avis de recherche.
        </p>
        <p>
          Les personnages peuvent aussi se servir de Fenn comme appât. Ne suggérez jamais cette possibilité aux joueurs. S’ils le font crier, tous les soldats convergent vers lui et la Distance augmente de 2. Fenn est capturé et décrit les personnages, avec les mêmes conséquences pour leurs portraits. S’rifa, qui a elle-même été livrée à des soldats, quitte le groupe sans un mot et ne lui pardonnera pas.
        </p>
      </BookSection>

      <BookSection title="5. Le goulet">
        <p>
          Le groupe atteint la falaise une heure avant l’aube. Deux grands rochers inclinés l’un vers l’autre encadrent l’entrée du goulet, un couloir long de vingt pas où l’on ne passe qu’en file. Au-dessus de l’ouverture, un bloc de la taille d’une charrette repose en équilibre instable. Juste à côté, une tour de guet en ruine offre une vue dégagée sur le champ et sur les torches qui le remontent.
        </p>
        <Plan id="act-i/the-pursuit" cle="goulet" />
        <p>
          Une route contourne la falaise par le nord. Un cavalier au galop la parcourt en deux heures, mais elle demande toute une matinée à une troupe à pied. Si les personnages retardent les elfes ici, le soleil se lèvera donc avant que ceux-ci n’atteignent l’autre côté. Si S’rifa est présente, elle leur signale le bloc, sous lequel elle passe en courant depuis dix ans.
        </p>

        <BookHeading>Retarder les poursuivants</BookHeading>
        <p>
          Le groupe choisit un seul plan et effectue un seul jet DD 12. En cas de réussite, la Distance augmente de 2. En cas d’échec, elle diminue de 1, et le personnage qui exécute le plan subit 1d6 dégâts. Les trois plans suivants sont les plus évidents, mais toute autre bonne idée suit les mêmes règles.
        </p>
        <p>
          <strong>Faire tomber le bloc (Athlétisme).</strong> Pendant que ses compagnons s’engagent dans le couloir, un personnage grimpe sur les rochers, pousse le bloc et saute dans le passage. L’entrée se trouve obstruée derrière lui. En cas d’échec, le bloc part trop tôt, renverse le personnage et roule au bas de la pente.
        </p>
        <p>
          <strong>Laisser une fausse piste (Survie).</strong> Un personnage imprime des traces le long de la falaise, puis revient en marchant sur les pierres. Les soldats suivent la piste vers le nord. En cas d’échec, il glisse sur des cailloux, et le bruit de sa chute révèle sa position.
        </p>
        <p>
          <strong>Créer de faux fugitifs (Illusion).</strong> Des silhouettes magiques s’enfuient sur une crête voisine et entraînent les soldats derrière elles. En cas d’échec, l’illusion se dissipe trop vite, et un archer blesse le lanceur du sort.
        </p>

        <BookHeading>Défendre l’entrée</BookHeading>
        <p>
          Un vétéran du Thalmor a pris de l’avance sur sa troupe. Un volontaire peut l’affronter en duel devant l’entrée pendant que les autres préparent leur plan. S’il tient trois tours, le jet du plan bénéficie d’un bonus de +2. S’il tombe à 0 point de Santé, ses compagnons le tirent à l’abri : il survit, mais reçoit une Blessure.
        </p>

        <BookHeading>Quitter le goulet</BookHeading>
        <p>
          Quel que soit le résultat du plan, le groupe a le temps de traverser le couloir. Si la Distance est d’au moins 1, la poursuite prend fin et les personnages atteignent le creux abrité (zone 6). Si elle est de 0, jouez la section suivante.
        </p>
      </BookSection>

      <BookSection title="Si les soldats rattrapent le groupe">
        <p>
          Cette rencontre se produit dès que la Distance tombe à 0, où que se trouvent les personnages. Un vétéran du Thalmor les attaque avec deux éclaireurs, ou trois si le groupe compte cinq joueurs. Il siffle dès le premier tour pour appeler des renforts, et deux éclaireurs supplémentaires arrivent au quatrième.
        </p>
        <p>
          Les assaillants sont munis de cordes et cherchent à immobiliser leurs adversaires sans les tuer. Décrivez-le clairement, afin que les joueurs comprennent que Larethil les veut vivants.
        </p>
        <p>
          Pour l’emporter, les personnages doivent vaincre leurs adversaires en trois tours, avant l’arrivée des renforts. Ils peuvent alors s’emparer d’une cape elfique, que le forgeron de Puits-Maigre échangera contre des armes.
        </p>
        <p>
          Ils peuvent aussi s’enfuir en réussissant un jet de groupe d’Athlétisme ou de Furtivité DD 13. En cas d’échec, le combat reprend, et ils peuvent retenter leur chance au tour suivant.
        </p>
        <p>
          Après une victoire ou une fuite, la Distance passe à 2. Reprenez la scène interrompue sans faire recommencer le jet qui avait échoué. Si les personnages sont vaincus ou se rendent, reportez-vous à « Si le groupe est capturé ».
        </p>
      </BookSection>

      <BookSection title="Si le groupe est capturé">
        <p>
          Cette section remplace la suite de la nuit si les personnages ont été vaincus ou se sont rendus. Tous sont vivants. Les elfes les ramènent du côté impérial des pierres rouges et les enchaînent. S’rifa et Fenn, s’ils les accompagnaient, se sont cachés dans les herbes dès la première alerte.
        </p>
        <p>
          Larethil fouille elle-même les sacs. Elle confisque le dossier, ainsi que la lettre par laquelle le conseiller Daro ordonnait au capitaine Varo de cacher Ammar. Ces documents sont définitivement perdus.
        </p>
        <p>
          Si Ammar est avec le groupe, deux soldats l’emmènent vers un navire qui attend sur la côte. En passant, il laisse tomber près des personnages la moitié d’un petit bâton en os, dont l’un de ses amis, en ville, possède l’autre moitié. Si le groupe détenait déjà cet objet depuis le scénario 1, le soldat qui le fouille le lui laisse, persuadé qu’il ne vaut rien.
        </p>

        <BookHeading>L’interrogatoire</BookHeading>
        <p>
          Larethil sait que quelqu’un a ouvert le dossier au fort, et elle demande aux personnages, qui partageaient les cachots avec les autres détenus, de lui livrer un nom. En échange, elle promet que personne ne les touchera avant l’aube. S’ils refusent, elle leur laisse le même délai pour réfléchir.
        </p>
        <p>
          Larethil tient toujours parole, mais à la lettre. Si un joueur l’interroge sur ce qui se passera ensuite, elle se contente de le féliciter pour son attention.
        </p>
        <p>
          La coupable est S’rifa. Si elle voyageait avec le groupe, elle écoute la scène, tapie dans l’herbe à dix pas. Avant de laisser les joueurs répondre, dites-leur qu’ils aperçoivent la pointe d’une oreille grise. S’ils la dénoncent, elle s’enfuit et ne leur viendra pas en aide. S’ils se taisent ou mentent, elle s’en souviendra aussi.
        </p>
        <p>
          Larethil a décidé de faire exécuter les prisonniers au lever du jour. Certaine qu’ils ne parleront plus à personne, elle donne ses ordres devant eux. Un cavalier breton, payé par le Thalmor, affichera leurs portraits dans les villages, avec une prime. Des soldats déguisés en marchands arrêteront ensuite quiconque viendra la réclamer, car Larethil verra en lui un complice des personnages.
        </p>

        <BookHeading>L’évasion</BookHeading>
        <p>
          Peu avant l’aube, les elfes lèvent le camp et vont attendre plus haut sur la pente, à portée de sifflet. Un seul garde reste auprès des prisonniers, avec l’ordre de les tuer au lever du soleil et de cacher leurs corps.
        </p>
        <p>
          Si le groupe a secouru Fenn, celui-ci revient en rampant avec sa clé. À défaut, S’rifa vient crocheter les fers, à condition qu’elle ait voyagé avec les personnages et qu’ils ne l’aient pas dénoncée. Un personnage resté libre peut aussi s’en charger.
        </p>
        <p>
          La serrure grince. Demandez à chaque joueur comment son personnage couvre le bruit ou occupe le garde, par exemple en toussant ou en déclenchant une dispute. Aucun jet n’est nécessaire, et toute idée raisonnable réussit.
        </p>
        <p>
          Une fois libres, les personnages peuvent assommer le garde, récupérer leurs sacs et s’enfuir. Précisez aux joueurs que le dossier et la lettre sont hors d’atteinte, car Larethil les garde auprès d’elle, au milieu de ses soldats.
        </p>
        <p>
          Si personne ne leur vient en aide, un personnage peut ouvrir les fers avec une longue épine en réussissant un jet de Crochetage DD 12, pendant que ses compagnons occupent le garde. En cas d’échec, la serrure s’ouvre, mais le garde se retourne, et il faut l’assommer avant qu’il ne siffle. S’il donne l’alerte, chaque personnage subit 1d6 dégâts sous les flèches et doit abandonner ses armes et son sac.
        </p>

        <BookHeading>Développement</BookHeading>
        <p>
          Du haut de la pente, les elfes aperçoivent les fugitifs et les poursuivent jusqu’aux pierres rouges, où Larethil leur ordonne de s’arrêter. Le soleil éclaire déjà le champ, et un berger observe la troupe depuis l’autre côté de la frontière. Larethil a eu tout le temps de mémoriser les visages des personnages, et leurs portraits seront ressemblants.
        </p>
        <p>
          Le groupe traverse ensuite le champ et le goulet sans être inquiété. S’il n’avait pas encore rencontré Fenn, il le découvre à ce moment : jouez la zone 4 sans soldats et sans modifier la Distance. Le soigner ne présente plus aucun risque. Les personnages atteignent le creux abrité (zone 6) en plein jour, et vous n’avez pas à lire son texte d’introduction.
        </p>
      </BookSection>

      <BookSection title="6. Le creux abrité">
        <p>
          Derrière la falaise, un creux protégé du vent offre aux personnages leur premier moment de répit. Lisez ou paraphrasez le texte suivant.
        </p>
        <ALire>
          <p>
            Un sifflet résonne derrière la falaise. La réponse vient de très loin. Aucun autre signal ne suit, et le chant d’un oiseau s’élève des rochers.
          </p>
          <p>
            L’aube blanchit peu à peu le ciel, puis le teinte de rose. Entre les nuages, les deux lunes s’estompent, l’une grande et rouge, l’autre petite et blanche. La lumière révèle vos vêtements boueux et vos visages griffés.
          </p>
        </ALire>
        <p>
          Les personnages peuvent se reposer et discuter. Demandez aux joueurs qui monte la garde et qui s’endort, puis invitez chacun à poser une question au personnage de son voisin. S’rifa profite de la halte pour crocheter les fers restants. En son absence, il faudra les dissimuler sous les manches jusqu’à la forge du village.
        </p>

        <BookHeading>Examiner le dossier</BookHeading>
        <p>
          Si le groupe possède encore le dossier, il peut enfin l’étudier. L’étui contient la liste de machines achetées à prix d’or et livrées près d’Alinor, la capitale des Hauts-Elfes, ainsi que la carte d’une ruine nommée l’Airain creux, couverte d’annotations indéchiffrables. Le troisième document est un ordre de Vaelion Sul, qui condamne à mort quiconque a lu les deux autres.
        </p>
        <p>
          Les personnages comprennent alors pourquoi on les poursuit, mais pas à quoi servent ces machines. Elles sont destinées au Numidium, un géant de métal capable de raser une ville. N’en dites rien aux joueurs, qui le découvriront au scénario 10. Ammar, s’il est présent, respire trop difficilement pour parler longtemps et promet de tout expliquer au village, une fois soigné.
        </p>

        <BookHeading>La copie de S’rifa</BookHeading>
        <p>
          Jouez cette scène si le groupe n’a pas le dossier et que S’rifa l’accompagne encore. Elle porte une copie de la carte, cousue dans la doublure de sa veste. Elle aimerait la montrer aux personnages, mais craint d’être trahie une fois de plus. Un personnage qui réussit un jet de Perception DD 12 remarque qu’elle touche sans cesse la même couture.
        </p>
        <p>
          Pour peu qu’on insiste, S’rifa sort la copie et raconte son histoire. Trois semaines plus tôt, avant son arrestation, elle a ouvert l’étui au fort et recopié la carte, persuadée qu’elle menait à un trésor. Puis elle a recollé le cachet. Elle résume aussi les deux autres documents : la liste de machines et l’ordre d’exécution signé Vaelion Sul.
        </p>
        <p>
          Elle cède la carte aux personnages s’ils promettent, à voix haute, de lui rendre un service plus tard. Elle ne sait pas encore lequel. Notez cette promesse, que S’rifa leur rappellera au scénario 8. S’ils refusent ou ne remarquent rien, ils pourront obtenir la copie à l’auberge, au scénario 3.
        </p>

        <RuleBox title="Les lunes des Khajiits" label="Légende">
          <p>
            Si S’rifa est présente, elle peut raconter cette légende de son peuple en regardant les lunes s’effacer. Sinon, réservez-la pour une autre occasion.
          </p>
          <p>
            Les Khajiits nomment Jode la grande lune et Jone la petite. À la naissance, tous leurs enfants se ressemblent et tiennent dans deux mains, mais la position des lunes a déjà décidé de leur forme adulte. Certains deviennent plus grands qu’un cheval. La sœur de S’rifa a gardé la taille d’un chat, et dormait dans une botte de leur père sans que personne n’ose l’en déloger.
          </p>
        </RuleBox>
      </BookSection>

      <Adversaires
        liste={[
          { nom: 'Vétéran du Thalmor', nombre: '1', sante: 12, garde: 12, attaque: 13, degats: '1d8', note: 'Siffle au premier tour. Deux éclaireurs le rejoignent au quatrième.' },
          { nom: 'Éclaireur du Thalmor', nombre: '2, ou 3 avec cinq joueurs', sante: 8, garde: 11, attaque: 11, degats: '1d6', note: 'Cherche à capturer ses adversaires. Fuit à la moitié de sa Santé.' },
          { nom: 'Soldat impérial', nombre: '4, sauf si Varo est un allié', sante: 8, garde: 11, attaque: 11, degats: '1d6', note: 'Ne franchit pas la frontière. Se rend dès qu’un des siens est vaincu. Decius a le même profil.' }
        ]}
      />

      <BookSection title="Conclusion">
        <p>
          La faim et la soif finissent par pousser les personnages à reprendre la route. Lisez ou paraphrasez le texte suivant.
        </p>
        <ALire>
          <p>
            Le soleil dépasse la falaise et réchauffe les pierres. Un sentier descend parmi des collines jaunes, sous le regard d’une chèvre perchée sur un rocher. À l’horizon, une bande claire annonce le désert.
          </p>
          <p>
            Plus bas, le sentier contourne une butte. Un mince filet de fumée s’élève derrière elle, droit dans l’air immobile.
          </p>
        </ALire>
        <p>
          La fumée vient de Puits-Maigre. S’rifa, si elle est présente, part devant pour s’assurer que personne n’y attend le groupe. Elle conseille aux personnages de lui laisser un peu d’avance, de demander l’auberge du Seau percé et de s’inventer des noms, car les habitants interrogent tous les nouveaux venus.
        </p>
        <p>
          En son absence, Fenn leur indique le village et l’auberge, et Ammar leur recommande de cacher leur identité. Si les personnages sont seuls, montrez-leur la fumée et demandez à chaque joueur quel nom donnera le sien.
        </p>
        <p>
          Si on l’interroge sur ce que vont faire les elfes, et que le groupe n’a pas surpris la conversation de Larethil, S’rifa suppose qu’ils enverront quelqu’un sans armure. Elle n’en sait pas davantage. Seuls des personnages qui ont entendu les ordres de Larethil peuvent se préparer à l’arrivée des faux marchands. Dans le cas contraire, n’en dites rien aux joueurs.
        </p>
        <p>
          Le scénario s’achève lorsque chaque joueur a choisi un faux nom. Le suivant commence un peu moins d’une heure plus tard, à l’entrée du village, devant un guetteur armé d’une lance.
        </p>

        <RuleBox title="Une trace de botte" label="Événement étrange">
          <p>
            Un personnage de votre choix remarque sur le sentier une vieille empreinte de botte, durcie dans la terre. Elle correspond exactement à sa propre semelle, jusqu’au clou qui manque au talon. Il n’est pourtant jamais venu ici.
          </p>
          <p>
            Comme la vision du fort au scénario 1, ce phénomène est causé par le Numidium, dont chaque activation laisse entrevoir le monde tel qu’il aurait pu être. Dans ce monde-là, le personnage a déjà suivi ce sentier. N’en donnez pas l’explication aux joueurs, qui la découvriront au scénario 10.
          </p>
        </RuleBox>

        <BookHeading>Progression</BookHeading>
        <p>
          Chaque personnage gagne +1 dans une compétence qu’il a utilisée pendant ce scénario.
        </p>

        <BookHeading>Conséquences</BookHeading>
        <p>
          Notez la Distance finale. Au scénario 3, elle détermine le temps dont dispose le groupe avant l’arrivée des faux marchands, mesuré en crans d’une demi-heure. Le tableau suivant indique les effets des autres événements sur la suite de la campagne.
        </p>
        <Bilan
          lignes={[
            { fait: 'La Distance finale est de 5.', change: 'Les soldats ont perdu la trace du groupe, qui dispose de six crans au village.', quand: 'Scénario 3' },
            { fait: 'La Distance finale est de 3 ou 4.', change: 'Les éclaireurs connaissent la direction du groupe, qui dispose de cinq crans au village.', quand: 'Scénario 3' },
            { fait: 'La Distance finale est de 1 ou 2, ou le groupe a été capturé.', change: 'Les Hauts-Elfes connaissent la destination du groupe, qui dispose de quatre crans au village.', quand: 'Scénario 3' },
            { fait: 'Fenn accompagne le groupe.', change: 'Keld, le guetteur du village, le connaît depuis l’enfance et laisse entrer les personnages. Leur premier jet de Discours à Puits-Maigre bénéficie d’un bonus de +2.', quand: 'Scénario 3' },
            { fait: 'Fenn a été abandonné aux Hauts-Elfes, ou le groupe a été capturé.', change: 'Les portraits des avis de recherche sont ressemblants, et le Thalmor reconnaît plus facilement les personnages en ville.', quand: 'Scénarios 3 et 4' },
            { fait: 'Le groupe possède une cape elfique.', change: 'Le forgeron Hadring l’échange contre une arme et une armure légère par personnage.', quand: 'Scénario 3' },
            { fait: 'Le groupe a conservé le dossier.', change: 'Il détient la carte de la ruine et la preuve des achats secrets du Thalmor.', quand: 'Scénarios 3 et 4' },
            { fait: 'S’rifa a donné sa copie au groupe.', change: 'Il possède la carte, sans la preuve des achats, et doit un service à S’rifa.', quand: 'Acte II et scénario 8' },
            { fait: 'Fenn a servi d’appât, ou S’rifa a été dénoncée à Larethil.', change: 'S’rifa se fâche avec le groupe. Elle gagne seule le village et vend sa copie de la carte à Riven Sloane, un faussaire.', quand: 'Scénario 3' },
            { fait: 'Le groupe n’a ni le dossier ni la copie.', change: 'Il peut obtenir la copie de la carte à l’auberge.', quand: 'Scénario 3' },
            { fait: 'Ammar est avec le groupe à l’aube.', change: 'Une fois soigné, il révèle toute l’affaire et donne les noms de deux personnes capables de lire la carte.', quand: 'Scénario 3' },
            { fait: 'Ammar a été repris pendant la nuit.', change: 'Le groupe possède la moitié d’un petit bâton en os, qu’un ami d’Ammar reconnaîtra en ville.', quand: 'Scénarios 3 et 4' },
            { fait: 'Larethil a confisqué la lettre de Varo.', change: 'Le groupe perd le bonus de +2 qu’elle donnait face au conseiller Daro ou à la légate Serena.', quand: 'Scénario 8' }
          ]}
        />
      </BookSection>
    </ScenarioPage>
  )
}
