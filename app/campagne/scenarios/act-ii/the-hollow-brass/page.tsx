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

export const metadata: Metadata = { title: 'Au cœur de l’Airain creux' }

export default function Page() {
  return (
    <ScenarioPage id="act-ii/the-hollow-brass">
      <BookSection title="L’essentiel">
        <p>
          Ce scénario se passe dans un donjon. C’est une ruine enterrée sous une montagne, et on l’appelle l’Airain creux. Elle a été construite par les Dwemers, un peuple d’ingénieurs qui a disparu il y a des milliers d’années. Leurs machines marchent encore toutes seules.
        </p>
        <p>
          Les personnages doivent aller jusqu’à la dernière salle. Ils y trouveront trois choses : une tablette de métal avec les plans d’un navire, le journal des gens qui le construisaient, et un petit cristal bleu.
        </p>
        <p>
          Presque chaque salle est fermée par une énigme. Si les joueurs prennent le temps de comprendre comment elle marche, ils passent sans danger. Ils peuvent aussi forcer le passage, mais ça fait du bruit, et le bruit réveille un géant de métal qui dort juste avant la dernière salle.
        </p>
        <p>
          Pendant qu’ils sont sous terre, des mercenaires arrivent dehors. Ils sont payés par les Hauts-Elfes pour prendre ce que le groupe aura trouvé. Les personnages tomberont sur eux au scénario 7.
        </p>
      </BookSection>

      <BookSection title="Ce que les joueurs ne savent pas">
        <p>
          Dans ce monde, il y a deux lunes. La plus grande est rouge et s’appelle Masser. Les Dwemers voulaient y aller, et ils construisaient ici un navire capable de voler jusque là-haut.
        </p>
        <p>
          Sur Masser, il y a une machine encore plus vieille qu’eux, et il faut une clé pour la mettre en marche. Les Dwemers ont taillé cette clé dans l’éthérium, une pierre magique très rare. C’est le petit cristal bleu. Dans la suite de la campagne, on l’appelle aussi « le fragment ».
        </p>
        <p>
          Puis tous les Dwemers ont disparu d’un seul coup, en plein travail. Personne ne sait pourquoi. Le cristal est resté à sa place, dans la dernière salle, et c’est lui qui donne encore de la force à toutes les machines de la ruine.
        </p>
        <p>
          Aujourd’hui, les Hauts-Elfes veulent les plans et le cristal. Ils sont gouvernés par un parti, le Thalmor, qui poursuit les personnages depuis le début de la campagne. En lisant le journal, les joueurs vont comprendre que le Thalmor veut aller sur la lune. Ils ne sauront pas encore ce qu’il veut y faire. Ils l’apprendront à l’acte III.
        </p>

        <BookHeading>Les trois bergers envoyés dans la ruine</BookHeading>
        <p>
          Le Thalmor savait que la ruine était pleine de pièges. Il y a dix jours, il a donc payé trois bergers des environs pour descendre les premiers, et voir ce qui leur arriverait. Aucun n’est remonté.
        </p>
        <p>
          Ils ont ouvert la première porte sans difficulté. Il faut jouer une chanson que les murs fredonnent, et les bergers du coin l’entendent depuis qu’ils sont petits quand ils gardent leurs bêtes sur le plateau. Les ennuis ont commencé juste après.
        </p>
        <p>
          Le premier est mort dans un couloir et le deuxième devant une porte. Le troisième est vivant, mais il est enfermé dans une salle. Les personnages vont les trouver un par un. Chaque fois, ce qui est arrivé au berger aide à comprendre un piège ou à trouver son chemin.
        </p>

        <BookHeading>Le chemin dans la ruine</BookHeading>
        <p>
          On entre par un grand puits. En bas, une porte s’ouvre avec une chanson. Derrière, il y a un couloir piégé, puis une salle ronde avec trois portes, le carrefour.
        </p>
        <p>
          La porte d’en face mène à une salle qu’on appelle la Garde, puis à une longue galerie où dort le géant de métal. L’atelier du navire est juste après. C’est là que sont la tablette, le journal et le cristal.
        </p>
        <p>
          La porte de gauche mène au même endroit par un tunnel très étroit, le boyau. Celle de droite donne sur une petite salle sans autre issue, où le troisième berger est enfermé. Gardez ce plan sous la main pendant toute la partie.
        </p>
        <Plan id="act-ii/the-hollow-brass" cle="ruine" />
      </BookSection>

      <BookSection title="La veille au soir autour du feu">
        <p>
          Au scénario 5, les personnages ont trouvé le vieux chemin des mines qui monte vers la ruine. Il part d’une borne de pierre, la borne sept. Ils l’ont passée aujourd’hui à midi, et ils arriveront au puits demain à midi. Commencez la partie ce soir, pendant qu’ils campent au bord du chemin.
        </p>
        <p>
          Une guide les accompagne. Elle s’appelle <Pnj slug="guide-yara-stonepath">Yara Stonepath</Pnj>. C’est une petite femme sèche d’une cinquantaine d’années, qui connaît la montagne depuis toujours. Elle parle peu d’habitude, mais aujourd’hui elle n’a presque rien dit.
        </p>
        <p>
          Quelque chose la travaille. Avant de payer les trois bergers, les hommes du Thalmor étaient venus la voir pour lui proposer le même travail. Elle a eu peur et elle a refusé. Mais elle n’a prévenu personne, et depuis elle s’en veut. Si un personnage lui demande ce qui ne va pas, elle finit par le raconter.
        </p>
        <p>
          Pendant qu’ils parlent, les deux lunes se lèvent ensemble. La petite, Secunda, est toute pâle. Elle passe juste devant Masser, la grande lune rouge. Yara les montre du menton.
        </p>
        <p>
          « Regardez ça. La petite est pile devant la grande. On dirait qu’il n’y en a plus qu’une. Ma mère rentrait les chèvres, ces nuits-là. » Elle hausse les épaules. « Ne me demandez pas pourquoi. Je les rentre aussi. »
        </p>
        <p>
          Prenez une feuille, dessinez les deux ronds l’un devant l’autre et laissez-la sur la table. C’est la solution d’une énigme de la dernière salle. Ne le dites pas aux joueurs, ils seront contents de le trouver tout seuls.
        </p>

        <BookHeading>Les cadeaux reçus au scénario 5</BookHeading>
        <p>
          Avant leur départ, plusieurs personnes ont pu donner quelque chose au groupe pour l’aider dans la ruine. Regardez dans vos notes ce qu’il a reçu. Chaque cadeau sert une seule fois.
        </p>
        <p>
          <strong>La tige d’airain.</strong> Elle vient d’Odran, un fermier que le groupe a pu aider. C’est un outil dwemer. Elle donne +2 à un jet pour ouvrir ou bloquer une machine.
        </p>
        <p>
          <strong>La notice dwemer.</strong> Celinne, l’archiviste de la ville de Haltevoie, l’a traduite pour eux. Elle donne +2 à un jet de Savoir.
        </p>
        <p>
          <strong>Le relevé de mines.</strong> Si Nahla, une libraire, a remplacé leur contact en ville, elle leur a prêté ce vieux plan annoté. Il donne aussi +2 à un jet de Savoir.
        </p>

        <BookHeading>Combien de temps d’avance a le groupe</BookHeading>
        <p>
          Les personnages font la course avec le Thalmor pour arriver ici les premiers. À la fin du scénario 5, vous avez noté combien de jours ils ont gagnés sur lui. On appelle ce chiffre l’Avance. Il change ce que le groupe voit en arrivant demain, et le nombre de mercenaires qui l’attendront à la sortie.
        </p>
        <RuleBox title="Ce que change l’Avance" label="Règle">
          <p>
            <strong>Si l’Avance est de 2 ou plus,</strong> il n’y a personne dans la montagne. Trois mercenaires arriveront en fin de journée, pendant que le groupe est sous terre.
          </p>
          <p>
            <strong>Si l’Avance est de 1,</strong> les personnages voient des feux de camp au loin, dans la vallée. Il y aura quatre mercenaires.
          </p>
          <p>
            <strong>Si l’Avance est de 0 ou moins,</strong> des cordes toutes neuves pendent déjà au bord du puits. Les éclaireurs qui les ont posées sont cachés dans les rochers et regardent le groupe descendre. Si les joueurs fouillent les alentours, demandez un jet de Perception DD 15. S’ils réussissent, ils voient deux hommes détaler vers la vallée, trop loin pour les rattraper. Il y aura cinq mercenaires.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="La descente dans le grand puits">
        <p>
          Le lendemain à midi, le groupe arrive au-dessus de la ruine. Lisez ce texte.
        </p>
        <ALire>
          <p>
            Vous montez contre le vent depuis ce matin. Le sentier se glisse entre deux murs de roche, si serrés que vous marchez deux par deux, et le vent s’arrête d’un coup. Vous débouchez sur un plateau de pierre grise, sans un arbre, au pied d’une falaise. Vos pas sonnent creux, comme sur le plancher d’un grenier.
          </p>
          <p>
            Au milieu du plateau, il y a un puits si large qu’on pourrait y descendre un bœuf. Ses parois sont en métal jaune, sans une trace de rouille. Des échelons s’enfoncent dans le noir.
          </p>
          <p>
            Un air tiède vous monte au visage, avec une odeur d’huile. Tout en bas, on dirait que quelqu’un fredonne. Trois notes, puis plus rien. Et ça recommence.
          </p>
        </ALire>
        <p>
          Retenez ce passage étroit. Il n’y a pas d’autre chemin pour redescendre, et c’est là que les mercenaires attendront le groupe au scénario 7.
        </p>
        <p>
          Il n’y a personne au fond du puits. Ce sont les murs de la ruine qui fredonnent, et cette chanson va servir dès la première porte. Ne l’expliquez pas aux joueurs, mais rappelez-leur de temps en temps qu’ils l’entendent.
        </p>
        <p>
          Le puits fait trente mètres de profondeur. Yara attache une corde bleue à l’anneau du bord, pour retenir ceux qui glisseraient. Elle vérifie son nœud deux fois. Elle ne veut pas descendre, mais elle propose de monter la garde contre un peu d’argent.
        </p>
        <p>
          « Moi, je m’arrête là. On avait dit jusqu’au puits. Ou alors vous me payez et je surveille le chemin. S’il vient du monde, je coupe la corde et je file me cacher. Si vous la trouvez par terre en revenant, c’est qu’on vous attend là-haut. »
        </p>
        <Choix
          options={[
            {
              quoi: 'Payer Yara pour qu’elle monte la garde',
              prix: '30 septims ou une bonne arme',
              suite: 'Les septims sont les pièces d’or de l’Empire. Quand les mercenaires arriveront, Yara coupera sa corde. Au retour, les personnages la trouveront par terre et ils sauront qu’on les attend. Ils pourront quand même remonter par les échelons.'
            },
            {
              quoi: 'Laisser partir Yara',
              suite: 'Elle rentre chez elle, plutôt soulagée. Prévenez les joueurs que personne ne les avertira. La corde restera accrochée, même s’il y a dix ennemis là-haut.'
            },
            {
              quoi: 'Descendre les échelons',
              test: 'Athlétisme DD 10',
              suite: 'Un échelon sur cinq tourne quand on s’y accroche. Le personnage repère les mauvais et il prévient les autres.',
              rate: 'il tombe et la corde le retient. Il reçoit 1d6 dégâts, et un objet de son sac va se casser tout en bas.'
            }
          ]}
        />
        <Autrement titre="Si le groupe avait entendu parler du puits au scénario 4">
          <p>
            Dans ce cas, les personnages savaient qu’il faudrait descendre et ils ont apporté des cordes. Ils ont +2 à leur jet de descente. Les autres n’ont que la corde de Yara et font le jet normalement.
          </p>
        </Autrement>

        <BookHeading>Le bruit réveille les machines</BookHeading>
        <p>
          Expliquez cette règle aux joueurs pendant la descente, avant la première énigme.
        </p>
        <p>
          Pour chaque énigme, vous trouverez des indices à leur donner s’ils ne trouvent pas. Donnez-les un par un, dans l’ordre. S’ils sont toujours bloqués après le dernier, ne laissez pas la soirée s’arrêter là : un personnage finit par trouver à force d’essayer, et le Bruit monte de 1.
        </p>
        <RuleBox title="Comment on compte le Bruit" label="Règle">
          <p>
            Posez un dé à six faces au milieu de la table. Il montre combien de bruit le groupe a fait depuis son arrivée. On commence à 0, donc sans dé, et on s’arrête à 3.
          </p>
          <p>
            Le Bruit monte de 1 quand le groupe se trompe dans une énigme, quand il force une porte, ou quand un combat dure plus de deux tours. Une même salle ne peut le faire monter qu’une fois.
          </p>
          <p>
            Dans les choix, « Raté » veut dire qu’il manque 5 points ou plus. S’il manque de 1 à 4 points, le personnage y arrive quand même avec un petit ennui, par exemple une égratignure ou un outil cassé.
          </p>
          <p>
            Dites aux joueurs que le bruit réveille des choses. Ce qui suit est seulement pour vous.
          </p>
          <p>
            <strong>À 1,</strong> une araignée de métal se réveille dans la salle de droite du carrefour, là où est enfermé le troisième berger.
          </p>
          <p>
            <strong>À 2,</strong> le géant de métal de la galerie se réveille aussi. On appelle ces géants des centurions.
          </p>
          <p>
            <strong>À 3,</strong> un second centurion entre dans la galerie. Où qu’ils soient dans la ruine, les joueurs entendent ses pas. Dites-leur franchement qu’on ne gagne pas contre deux géants et qu’il faudra courir. Heureusement, ils ne sortent jamais de la galerie.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="La porte qui s’ouvre avec une chanson">
        <p>
          Au pied des échelons, le groupe arrive dans une petite salle ronde, le Seuil. Il y fait chaud. On entend mieux la chanson, et on comprend qu’elle sort des murs. Une seule porte mène plus loin. Elle est fermée, et elle est bien trop épaisse pour qu’on l’enfonce.
        </p>
        <RuleBox title="Les cinq barres de métal" label="Énigme">
          <p>
            <strong>Ce que les joueurs voient.</strong> Devant eux, il y a une porte en métal lisse, sans poignée ni serrure. À droite de la porte, cinq barres de métal sont accrochées au mur, de la plus longue à la plus courte. Un petit maillet pend au bout d’une chaîne. Au-dessus des barres, un peu de vapeur sort d’un trou grillagé.
          </p>
          <p>
            <strong>Ce qu’ils entendent.</strong> Les murs jouent une note grave, une note aiguë, une note moyenne, puis ils se taisent un moment. Et ils recommencent. Jouez-le sur la table : un coup de poing, un verre qui tinte, le plat de la main. Attendez le temps de deux respirations, puis refaites-le.
          </p>
          <p>
            <strong>Comment ça marche.</strong> Quand on tape sur une barre avec le maillet, elle fait une note. La plus longue est la plus grave et la plus courte est la plus aiguë. Il faut rejouer la chanson des murs, avec le silence à la fin.
          </p>
          <p>
            <strong>La solution.</strong> On frappe d’abord la barre la plus longue, puis la plus courte, puis celle du milieu. Ensuite, on ne touche plus à rien pendant deux respirations. La porte glisse alors dans le mur.
          </p>
          <p>
            <strong>S’ils se trompent.</strong> S’ils jouent une mauvaise note, ou s’ils frappent encore pendant le silence, un jet de vapeur sort de la grille. La personne la plus proche reçoit 2 dégâts et le Bruit monte de 1. Ils peuvent recommencer dès que la chanson repart.
          </p>
          <p>
            <strong>S’ils ne trouvent pas.</strong> Faites-leur remarquer que trois barres brillent, parce qu’on les a souvent frappées : la première, la troisième et la cinquième. Les deux autres sont ternes. Avec un jet de Savoir (Dwemers) DD 10, un personnage se rappelle aussi que pour ce peuple, un silence compte comme une note.
          </p>
        </RuleBox>
        <Plan id="act-ii/the-hollow-brass" cle="barres" />
        <Choix
          titre="Si les joueurs en ont assez de chercher"
          options={[
            {
              quoi: 'Passer par le trou de la vapeur',
              test: 'Crochetage DD 12',
              prix: '1 dégât',
              suite: 'On dévisse la grille, et un personnage rampe dans le tuyau brûlant. Il ressort derrière la porte et il l’ouvre aux autres.',
              rate: 'les vis cassent et la vapeur siffle dans toute la salle. Le Bruit monte de 1.'
            }
          ]}
        />
        <p>
          De l’autre côté, cette porte a une poignée toute simple. Le groupe n’aura donc pas à rejouer la chanson pour ressortir.
        </p>
      </BookSection>

      <BookSection title="Le couloir aux dalles piégées">
        <ALire>
          <p>
            La porte s’ouvre sur un couloir droit. Le sol est fait de grandes dalles, une rangée après l’autre, jusqu’à une lueur tout au bout. Quelqu’un a tracé des croix à la craie sur certaines dalles.
          </p>
          <p>
            Plus loin, un homme est couché en travers du passage. Il porte une veste verte. Il y a du sang par terre, sec depuis longtemps.
          </p>
        </ALire>
        <p>
          Quatre rangées de dalles sont piégées. Si on marche dessus, des lames sortent des murs. Il y a seize rangées en tout. Montrez le dessin aux joueurs, ou dessinez seize cases l’une au-dessus de l’autre. La rangée 1 est devant eux et la rangée 16 touche la sortie.
        </p>
        <Plan id="act-ii/the-hollow-brass" cle="dalles" />
        <RuleBox title="Quelles dalles sont piégées" label="Énigme">
          <p>
            <strong>Ce que les joueurs voient.</strong> Il y a une croix à la craie sur les rangées 3, 6 et 9. Une bande de cuivre traverse le sol entre la 8 et la 9. Le mort est couché sur la 11. Dans le mur de droite, à côté de la rangée 1, il y a aussi une petite trappe en métal. Parlez bien de la bande de cuivre dès le début, parce que tout dépend d’elle.
          </p>
          <p>
            <strong>Comment ça marche.</strong> On avance en comptant « un, deux, trois », et on recommence. Chaque fois qu’on dit « trois », la rangée est piégée. Mais quand on passe la bande de cuivre, on repart à « un ».
          </p>
          <p>
            <strong>La solution.</strong> Les rangées piégées sont la 3, la 6, la 11 et la 14. Il suffit de les enjamber. La 9 n’est pas dangereuse, même si elle porte une croix.
          </p>
          <p>
            <strong>S’ils se trompent.</strong> Celui qui marche sur une rangée piégée reçoit un coup de lame dans les jambes. Il subit 1d8 dégâts et le Bruit monte de 1. Les lames rentrent aussitôt dans les murs et le piège peut resservir.
          </p>
          <p>
            <strong>S’ils tapent les dalles avec un bâton.</strong> C’est une bonne idée et elle marche. Quand on appuie fort sur une rangée piégée, les lames sortent et ne touchent que le bâton. Personne n’est blessé, mais le premier claquement fait monter le Bruit de 1.
          </p>
          <p>
            <strong>S’ils ne trouvent pas.</strong> Demandez-leur pourquoi l’homme est mort sur la 11, alors qu’il avait marqué une rangée sur trois. Si ça ne suffit pas, faites-leur compter les rangées depuis la bande de cuivre. La 11 est la troisième. Enfin, avec un jet de Perception DD 12, un personnage voit que les dalles piégées dépassent un tout petit peu des autres.
          </p>
        </RuleBox>
        <p>
          Quand les joueurs ont les quatre bons numéros, ils traversent sans lancer de dé. Ce sera pareil au retour.
        </p>
        <Choix
          titre="Si les joueurs en ont assez de chercher"
          options={[
            {
              quoi: 'Traverser en courant',
              test: 'Athlétisme DD 14',
              suite: 'Le personnage passe entre les coups de lame. Chacun fait son jet.',
              rate: 'les lames le touchent et il doit reculer jusqu’à l’entrée. Il reçoit 1d8 dégâts et le Bruit monte de 1.'
            },
            {
              quoi: 'Ouvrir la trappe dans le mur de droite',
              test: 'Crochetage DD 12',
              suite: 'Derrière la trappe, il y a un levier qui arrête les lames, ou qui les remet en marche. Le groupe pourra s’en servir contre les mercenaires au scénario 7.',
              rate: 'le levier reste coincé et grince très fort. Le Bruit monte de 1.'
            }
          ]}
        />

        <BookHeading>L’homme à la veste verte</BookHeading>
        <p>
          Le mort est le premier des trois bergers. Il avançait lentement, en tapant chaque dalle avec son bâton. La 3 a bougé, puis la 6. Il s’est dit que c’était une rangée sur trois, et il a tracé une croix sur la 3, la 6 et la 9 pour prévenir ses copains. Après ça, il était si sûr de lui qu’il a arrêté de taper, et il n’a pas fait attention à la bande de cuivre.
        </p>
        <p>
          Les personnages peuvent s’approcher de lui sans danger s’ils ne marchent pas sur la rangée 11. Il avait une trentaine d’années et des mains abîmées par le travail. Sa veste est un peu trop grande pour lui, comme si on la lui avait prêtée. Décrivez-la bien aux joueurs. Quand ils sortiront de la ruine, un homme leur demandera s’ils l’ont vue.
        </p>
      </BookSection>

      <BookSection title="Le carrefour aux trois portes">
        <p>
          Le couloir débouche dans une salle ronde. Un gros bourdonnement y couvre presque la chanson, et on le sent jusque dans les dents. Il devient de plus en plus fort, puis il redescend presque à rien, et il repart. Ça dure une dizaine de secondes à chaque fois, et ça ne s’arrête jamais. Quand il est au plus bas, on entend autre chose : quelqu’un tape sur un tuyau, derrière la porte de droite.
        </p>
        <p>
          Il y a trois portes rondes : une à gauche, une en face et une à droite. Elles sont fermées par des lamelles de métal, un peu comme la pupille d’un œil. Au milieu de la salle, un tambour de métal est posé sur un pupitre. C’est lui qui ouvre les portes.
        </p>
        <Plan id="act-ii/the-hollow-brass" cle="carrefour" />
        <RuleBox title="Le tambour qui ouvre les portes" label="Énigme">
          <p>
            <strong>Ce que les joueurs voient.</strong> Chaque porte a une marque gravée à côté d’elle. Pour celle de gauche, c’est un point. Pour celle d’en face, c’est un rond plein. Pour celle de droite, c’est un rond vide. Sur le bord du pupitre, on a aussi gravé une vague. Le point est sur la pente qui monte, le rond plein est tout en haut, et le rond vide est tout en bas.
          </p>
          <p>
            <strong>Comment ça marche.</strong> La vague représente le bourdonnement. Quand il devient plus fort, la vague monte. Quand il faiblit, elle descend. Il faut frapper le tambour une seule fois, au moment où se trouve la marque de la porte qu’on veut ouvrir.
          </p>
          <p>
            <strong>La solution.</strong> Pour ouvrir à gauche, on frappe pendant que le son monte. Pour ouvrir en face, on frappe quand il est au plus fort. Pour ouvrir à droite, on frappe quand il est au plus bas.
          </p>
          <p>
            <strong>Comment le jouer.</strong> Levez et baissez lentement la main pour montrer le bourdonnement. Un joueur tape sur la table quand il pense que c’est le bon moment. Soyez gentil, à une seconde près, ça passe.
          </p>
          <p>
            <strong>S’ils se trompent.</strong> S’ils frappent plusieurs fois, ou pendant que le son redescend, le pupitre claque. Rien ne s’ouvre et le Bruit monte de 1. S’ils frappent au moment d’une autre marque, c’est simplement une autre porte qui s’ouvre.
          </p>
          <p>
            <strong>S’ils ne trouvent pas.</strong> Suivez la vague du doigt, au même rythme que votre main qui monte et qui descend.
          </p>
        </RuleBox>
        <Plan id="act-ii/the-hollow-brass" cle="tambour" />
        <p>
          Une seule porte peut rester ouverte. Quand on en ouvre une, celle d’avant se referme. À gauche et en face, on trouve un levier de l’autre côté pour rouvrir. À droite, il n’y en a pas, et c’est comme ça que le troisième berger s’est retrouvé enfermé. Prévenez les joueurs qu’un personnage peut rester près du tambour pour rouvrir aux autres.
        </p>
        <Choix
          titre="Où les joueurs peuvent aller"
          options={[
            {
              quoi: 'Prendre la porte de gauche',
              suite: 'Elle donne sur le boyau, un tunnel où il faut ramper. Celui qui porte une armure lourde doit l’enlever et la traîner derrière lui avec une corde. Le boyau contourne la Garde et son énigme, et il arrive directement dans la galerie du géant, sur une passerelle en hauteur. Continuez avec « La galerie du géant de métal ».'
            },
            {
              quoi: 'Prendre la porte d’en face',
              suite: 'C’est le chemin normal. Il mène à la Garde. Continuez avec « La porte aux trois cubes ».'
            },
            {
              quoi: 'Prendre la porte de droite',
              suite: 'Elle mène à la salle du Veilleur, où est enfermé le troisième berger. C’est lui qui tape sur le tuyau. Continuez avec « Un berger caché sous l’établi ».'
            },
            {
              quoi: 'Écarter les lamelles d’une porte de force',
              test: 'Athlétisme DD 14',
              prix: 'Bruit +1',
              suite: 'La porte cède, mais elle est cassée et elle ne se refermera plus. Au scénario 7, les mercenaires pourront y passer aussi.',
              rate: 'les lamelles se resserrent d’un coup. Le personnage reçoit 1d6 dégâts et la porte reste fermée.'
            },
            {
              quoi: 'Fouiller les murs',
              prix: '1 heure',
              suite: 'Tout près du couloir par où ils sont arrivés, les personnages trouvent une plaque qui tourne. Derrière, un escalier caché monte jusqu’à une grande porte, dans la falaise, au-dessus du passage étroit. Deux verrous la ferment de l’intérieur et on les tire à la main. C’est une deuxième sortie, et personne dehors ne la surveille. L’heure perdue n’a pas d’autre conséquence.'
            }
          ]}
        />
      </BookSection>

      <BookSection title="Un berger caché sous l’établi">
        <p>
          La porte de droite s’ouvre sur l’atelier d’un réparateur dwemer. Un tabouret est renversé. Au fond, sur l’établi, une pince serre encore une vis, comme si le réparateur venait de sortir. À côté, on voit trois mots gravés dans le métal, avec de petits dessins.
        </p>
        <p>
          Il a laissé une machine derrière lui. C’est une araignée de métal, grosse comme un chien, tapie dans le coin à gauche de l’entrée. Elle garde la salle depuis tout ce temps, et on l’appelle le Veilleur. Si vous avez cinq joueurs ou plus, il y en a une deuxième accrochée au plafond, juste au-dessus, et elle fait tout comme la première.
        </p>
        <p>
          Regardez le Bruit. S’il est à 0, l’araignée dort. S’il est à 1 ou plus, elle est réveillée et elle attaque les gens qui se tiennent debout. Elle ne fait rien à ceux qui marchent à quatre pattes, parce qu’elle les prend pour des machines comme elle.
        </p>
        <p>
          Un homme est caché sous l’établi. Il l’a compris depuis longtemps, et il fait de grands gestes vers le sol pour dire aux personnages de se baisser.
        </p>
        <Plan id="act-ii/the-hollow-brass" cle="veilleur" />
        <Choix
          options={[
            {
              quoi: 'Avancer à quatre pattes jusqu’à lui',
              suite: 'Il n’y a pas de jet à faire. Si l’araignée est réveillée, elle tourne la tête vers eux, elle écoute, puis elle les laisse tranquilles.'
            },
            {
              quoi: 'Se battre contre l’araignée',
              suite: 'Ses chiffres sont dans l’encadré des adversaires, plus bas. Si le combat dure plus de deux tours, le Bruit monte de 1. Une fois l’araignée détruite, on trouve dedans une petite bouteille d’huile. Elle donne +2 à un jet pour ouvrir ou bloquer une machine.'
            }
          ]}
        />

        <BookHeading>Ce que raconte le berger</BookHeading>
        <p>
          C’est le troisième berger. Il s’appelle Tamsin si votre groupe est passé par la ville de Haltevoie, et Iddar s’il est passé par celle de Sentinelle. Il voulait s’acheter des bêtes avec l’argent du Thalmor.
        </p>
        <p>
          Il y a dix jours, il fouillait cette salle pendant qu’un de ses amis essayait le tambour. L’ami a ouvert la porte d’en face, donc celle d’ici s’est refermée. Depuis, il est coincé. Il boit les gouttes d’eau qui se forment sur les tuyaux.
        </p>
        <p>
          « Vous êtes avec les elfes ? » Quand on lui dit que non, il se met à pleurer, et il s’excuse de pleurer. « Celui à la veste verte, je sais qu’il est mort, j’étais derrière lui. On a fini le couloir en courant. Mais l’autre ? Il est parti par la porte d’en face. Je l’ai appelé longtemps. Vous l’avez vu ? »
        </p>
        <p>
          Cet autre ami est mort lui aussi, dans la Garde. Le groupe le sait peut-être déjà, s’il est passé par là. Le berger regarde ensuite leurs sacs. « Vous n’auriez pas du pain ? »
        </p>
        <p>
          Il connaît l’escalier caché du carrefour, et il en parle si on lui demande comment sortir. « Il y a une plaque qui tourne dans la salle ronde, près du couloir. J’étais monté jusqu’en haut, il n’y a que deux verrous. J’aurais dû sortir tout de suite. Mais on n’était payés qu’à la fin, alors je suis redescendu. »
        </p>
        <Choix
          options={[
            {
              quoi: 'L’emmener avec eux',
              suite: 'Il est très faible et quelqu’un doit le soutenir pour marcher. Au scénario 7, il pourra raconter aux mercenaires ce que le Thalmor lui a fait.'
            },
            {
              quoi: 'Le laisser ici et promettre de revenir',
              suite: 'Il accepte si on lui laisse de l’eau, et il demande son nom à chacun. Sa porte se refermera dès que le groupe en ouvrira une autre. Pour revenir le chercher, il faudra frapper le tambour quand le son est au plus bas.'
            },
            {
              quoi: 'Regarder les mots gravés sur l’établi',
              suite: 'Un apprenti dwemer y a gravé trois mots, chacun avec un petit dessin qui montre ce qu’il veut dire. Les personnages apprennent à lire « pousse », « porte » et « retient ». Ces trois mots servent à ouvrir la porte de la Garde.'
            }
          ]}
        />
      </BookSection>

      <BookSection title="La porte aux trois cubes">
        <p>
          La porte d’en face mène à la Garde, une grande salle carrée. Au milieu, il y a trois cubes de métal posés sur trois socles. Au fond, une grande porte est fermée. Elle n’a pas de poignée, mais elle est percée de trois trous carrés, juste à la taille des cubes.
        </p>
        <p>
          Un homme est mort au pied de cette porte, devant le trou du milieu. C’est le deuxième berger. Il a sur la poitrine une brûlure carrée, large comme une tête.
        </p>
        <Plan id="act-ii/the-hollow-brass" cle="garde" />
        <RuleBox title="Quel cube va dans quel trou" label="Énigme">
          <p>
            <strong>Ce que les joueurs voient.</strong> Les trois trous sont à hauteur de poitrine. Sous chaque trou, un mot est gravé en dwemer. Les trois cubes se ressemblent, et il faut les toucher pour voir la différence.
          </p>
          <p>
            <strong>Les cubes.</strong> Le premier est aussi lourd qu’un homme. Le deuxième est un aimant, et les épées viennent se coller dessus. Le troisième souffle de la vapeur brûlante.
          </p>
          <p>
            <strong>Les mots.</strong> De gauche à droite, on lit « pousse », « porte » et « retient ». Les personnages peuvent les lire s’ils ont regardé l’établi du Veilleur, ou s’ils réussissent un jet de Savoir (Dwemers) DD 12. Dites-leur bien que « porte » veut dire ici « soutient », comme quand on porte un sac.
          </p>
          <p>
            <strong>La solution.</strong> Chaque mot dit ce que fait le bon cube. À gauche, on met le cube à vapeur, parce que la vapeur pousse. Au milieu, on met le cube lourd, parce qu’il appuie sur un pilier et que ce pilier soutient la porte. À droite, on met l’aimant, parce qu’il retient le métal. On entend un déclic chaque fois qu’un cube est à sa place. Au troisième, la porte se lève et reste ouverte.
          </p>
          <p>
            <strong>S’ils se trompent.</strong> La porte recrache le cube. La personne qui est devant reçoit 1d6 dégâts et le Bruit monte de 1. Un bras de métal descend du plafond, ramasse le cube et le repose sur son socle. Ils peuvent recommencer.
          </p>
          <p>
            <strong>S’ils regardent au fond des trous.</strong> S’ils n’y pensent pas, proposez-le-leur. À gauche, on voit le bout d’un tuyau. Au milieu, on voit le haut d’un pilier. À droite, il y a de la poussière de fer, collée là par l’aimant.
          </p>
          <p>
            <strong>S’ils ne trouvent toujours pas.</strong> Rappelez-leur la brûlure du mort. Il avait mis le cube à vapeur dans le trou du milieu, donc ce n’était pas le bon.
          </p>
        </RuleBox>
        <Plan id="act-ii/the-hollow-brass" cle="cubes" />
        <p>
          Demandez aux joueurs comment ils portent les cubes, parce que chacun pose un problème. Le cube à vapeur brûle les mains et inflige 2 dégâts, sauf si on le tient avec un tissu mouillé. Il faut être deux pour soulever le cube lourd. L’aimant attrape l’arme de celui qui le porte, et il ne la lâche plus tant qu’on ne l’a pas mis dans son trou.
        </p>
        <Choix
          titre="Si les joueurs en ont assez de chercher"
          options={[
            {
              quoi: 'Soulever la porte avec une barre',
              test: 'Athlétisme DD 15',
              prix: 'Bruit +1',
              suite: 'La porte monte juste assez pour qu’on se glisse dessous, et on la bloque avec ce qu’on a sous la main.',
              rate: 'la barre se tord et la porte retombe. Il faut trouver autre chose.'
            },
            {
              quoi: 'Faire le tour par le boyau',
              suite: 'Les personnages retournent au carrefour et ouvrent la porte de gauche. Le boyau évite complètement cette salle.'
            }
          ]}
        />
      </BookSection>

      <BookSection title="La galerie du géant de métal">
        <p>
          Cette galerie est la dernière salle avant l’atelier. Elle est très longue, et il faut deux tours pour la traverser en courant. Un centurion se tient dans un creux du mur, le premier à gauche. C’est un guerrier de métal haut comme deux hommes. Trois gros tuyaux le relient au mur et lui envoient la vapeur qui le fait bouger.
        </p>
        <p>
          Si les personnages viennent de la Garde, ils entrent par le sol. S’ils viennent du boyau, ils arrivent quatre mètres plus haut, sur une passerelle de métal qui longe tout le mur de gauche. Au bout, une échelle permet d’en descendre. Dans ce cas, la porte de la Garde est restée fermée derrière eux et ils devront repartir par le boyau.
        </p>
        <p>
          Au milieu de la salle, un lourd portail en fer pend au plafond. Il est retenu par une chaîne, accrochée au mur de droite juste après le portail. Si on décroche la chaîne, il tombe. La passerelle passe au-dessus.
        </p>
        <p>
          La porte de l’atelier est tout au fond, près de l’échelle. Elle ne fait qu’un mètre cinquante de haut et elle s’ouvre dès qu’on s’approche. Dites-le tout de suite aux joueurs. Ils doivent savoir que le géant est trop grand pour y passer.
        </p>
        <Plan id="act-ii/the-hollow-brass" cle="galerie" />
        <p>
          Regardez maintenant le Bruit. S’il est à 0 ou 1, le centurion dort. S’il est à 2, il est réveillé. S’il est à 3, il y en a deux.
        </p>

        <BookHeading>Si le centurion dort encore</BookHeading>
        <p>
          Le groupe peut passer devant lui en silence. Prévenez les joueurs que le géant se réveillera si quelqu’un court ou allume une lumière vive.
        </p>
        <Choix
          options={[
            {
              quoi: 'Passer tout doucement',
              test: 'Furtivité DD 13, tout le groupe',
              suite: 'C’est le même jet par le sol et par la passerelle. Chacun le fait, et il suffit que la moitié du groupe réussisse. La tête du géant tourne pour les suivre, puis elle revient à sa place. Il faudra refaire ce jet au retour.',
              rate: 'le centurion se réveille et sort de son creux. Les personnages qui avaient réussi leur jet agissent avant lui.'
            }
          ]}
        />

        <BookHeading>Si le centurion est réveillé</BookHeading>
        <p>
          On peut le battre, mais il est très solide. Il vaut mieux le ralentir et courir vers la petite porte. Il peut aussi attraper les gens sur la passerelle en levant le bras, mais seulement s’ils s’arrêtent.
        </p>
        <Choix
          options={[
            {
              quoi: 'Couper un de ses tuyaux',
              test: 'Crochetage ou Athlétisme DD 13',
              suite: 'La vapeur s’échappe, son bras retombe et il perd son prochain tour. Il a trois tuyaux, donc on peut le faire trois fois.',
              rate: 'le tuyau tient bon. Si le jet est raté de moins de 5 points, il est coupé quand même, mais la vapeur brûle le personnage et lui inflige 1d6 dégâts.'
            },
            {
              quoi: 'Lui faire tomber le portail dessus',
              prix: 'Le chemin du retour',
              suite: 'Il faut être deux. Un personnage attire le géant sous le portail, et l’autre décroche la chaîne au bon moment. Le centurion reçoit 2d6 dégâts et reste coincé pendant deux tours. Mais le portail coupe maintenant la salle en deux. Au retour, le groupe devra passer par la passerelle et le boyau.'
            },
            {
              quoi: 'Courir jusqu’à la petite porte',
              suite: 'Il faut deux tours. Par le sol, le géant attaque un personnage à chaque tour. Par la passerelle, il n’attrape que ceux qui s’arrêtent, et l’échelle est comprise dans les deux tours. Une fois dans l’atelier, plus rien ne peut suivre le groupe.'
            }
          ]}
        />
        <Autrement titre="Si le Bruit monte à 3 pendant qu’ils sont dans la galerie">
          <p>
            On entend des pas très lourds dans un tunnel, au fond à droite. C’est le second centurion. Le groupe a deux tours pour passer la petite porte avant qu’il arrive. Celui-là n’a pas de tuyaux à couper, et il est trop loin du portail pour qu’on le lui fasse tomber dessus.
          </p>
        </Autrement>
        <Autrement titre="Si le Bruit était déjà à 3 avant d’arriver ici">
          <p>
            Les deux centurions marchent dans la galerie et on les entend depuis la Garde. Conseillez aux joueurs de passer par le boyau.
          </p>
          <p>
            Une fois sur la passerelle, un personnage peut courir en faisant du bruit pour attirer les géants vers l’entrée de la galerie. Il ne risque rien tant qu’il ne s’arrête pas. Pendant ce temps, les autres descendent l’échelle et passent la petite porte. Il n’a plus qu’à les rejoindre en courant.
          </p>
        </Autrement>
      </BookSection>

      <BookSection title="Le navire dans l’atelier">
        <ALire>
          <p>
            Vous passez la petite porte pliés en deux. De l’autre côté, vous vous redressez et vous levez la tête. La salle est immense. Au milieu, un navire de métal est posé sur des tréteaux. Il n’a pas de mât et pas de voile.
          </p>
          <p>
            Au-dessus de lui, trois sphères sont accrochées à de grands bras de cuivre. Contre le mur du fond, un petit cristal bleu s’allume et s’éteint. Vous reconnaissez le rythme. C’est la chanson que vous entendez depuis le puits.
          </p>
        </ALire>
        <p>
          Aucune machine n’entre ici, et le groupe peut enfin souffler. S’il se repose dix minutes, chaque personnage récupère 1d6 de Santé et 2 de Magie.
        </p>
        <Plan id="act-ii/the-hollow-brass" cle="atelier" />

        <BookHeading>Le journal des constructeurs</BookHeading>
        <p>
          Devant la coque du navire, il y a un pupitre. Un livre aux pages de métal est ouvert dessus. C’est le journal des Dwemers qui construisaient le navire, et les personnages peuvent le prendre tout de suite.
        </p>
        <p>
          Il est rempli de dessins qu’on comprend sans savoir lire. Sur le premier, deux ronds sont l’un devant l’autre au-dessus d’un navire. Sur le deuxième, un petit cristal est enfoncé dans une serrure. Sur le troisième, un énorme cristal est installé au milieu de la coque.
        </p>
        <p>
          Trois phrases accompagnent ces dessins. Le groupe peut les lire sans jet si un personnage connaît les Dwemers, ou s’il a reçu la notice de Celinne ou le relevé de Nahla. Sinon, ce n’est pas grave : les dessins disent la même chose, et quelqu’un leur lira les phrases à la fin du scénario 7.
        </p>
        <p>« Départ quand les deux lunes n’en font qu’une. »</p>
        <p>« Le petit cristal est la clé de la vieille machine, là-haut. »</p>
        <p>« Pour soulever la coque, il faut une pierre beaucoup plus grosse, le cœur. »</p>
        <Choix
          titre="Regarder le navire de plus près"
          options={[
            {
              quoi: 'Étudier la coque et les dessins',
              test: 'Savoir (Dwemers ou étoiles) DD 13',
              suite: 'Le personnage comprend qu’il manque deux cristaux à ce navire : un petit pour la clé, et un énorme pour le faire voler. Au scénario 8, il aura +2 pour convaincre un savant d’aider le groupe.',
              rate: 'il emporte les bonnes pages, mais il a tout compris de travers. Un savant devra le corriger plus tard.'
            }
          ]}
        />

        <BookHeading>La tablette enfermée sous les sphères</BookHeading>
        <p>
          À côté du journal, une tablette de métal est enfermée dans un cadre. On y voit les plans du navire et la route à suivre pour aller sur Masser. C’est surtout elle que le Thalmor veut récupérer. Pour ouvrir le cadre, il faut se servir des trois sphères qui pendent au-dessus du navire.
        </p>
        <RuleBox title="Les trois sphères de cuivre" label="Énigme">
          <p>
            <strong>Ce que les joueurs voient.</strong> La grosse sphère du centre représente Nirn, le monde où vivent les personnages. Les deux autres sont les lunes. Chacune est montée sur un rail rond et tourne autour de Nirn. Secunda, la petite, est sur le rail le plus proche. Masser, la grande, est sur le plus éloigné. Dites clairement aux joueurs laquelle est laquelle.
          </p>
          <p>
            <strong>Comment ça marche.</strong> En montant sur les tréteaux, on peut pousser les lunes à la main le long de leur rail. Le cadre s’ouvre quand elles sont placées comme le jour du départ, l’une devant l’autre. C’est ce que Yara a montré aux personnages hier soir dans le ciel.
          </p>
          <p>
            <strong>La solution.</strong> On pousse Masser vers la droite, jusqu’à une petite butée qui l’arrête. On fait la même chose avec Secunda, du même côté. Secunda se trouve alors juste entre Nirn et Masser, sur une ligne droite.
          </p>
          <p>
            Le cadre s’ouvre et on peut prendre la tablette. Au même moment, une aiguille de cuivre s’arrête sur un point de Masser. C’est là que le navire devait se poser.
          </p>
          <p>
            <strong>S’ils se trompent.</strong> Il ne se passe rien, et ils peuvent essayer autant de fois qu’ils veulent. S’ils alignent bien les deux lunes, mais ailleurs que sur les butées, le cadre tremble sans s’ouvrir. Dites-leur qu’ils y sont presque.
          </p>
          <p>
            <strong>S’ils ne trouvent pas.</strong> Rappelez-leur le premier dessin du journal, avec les deux ronds l’un devant l’autre, et montrez-leur celui que vous avez fait la veille. Faites-leur aussi remarquer que chaque rail a une butée, et que les deux butées sont du même côté. Si l’un des personnages est un Khajiit, un homme-chat, il comprend tout de suite, parce que son peuple vit au rythme des lunes.
          </p>
        </RuleBox>
        <Plan id="act-ii/the-hollow-brass" cle="spheres" />
        <Choix
          titre="Si les joueurs en ont assez de chercher"
          options={[
            {
              quoi: 'Forcer le cadre',
              test: 'Crochetage DD 14',
              suite: 'La tablette sort en un seul morceau.',
              rate: 'la tablette sort, mais un coin casse et reste coincé dans le cadre. Une partie de la route de Masser était gravée dessus. Il faudra la compléter aux scénarios 10 et 11.'
            }
          ]}
        />
      </BookSection>

      <BookSection title="Prendre le cristal bleu">
        <p>
          Il reste le petit cristal, au fond de l’atelier. Il est posé dans un support de métal, un peu comme dans un berceau. Il n’est pas plus gros qu’un pouce. Quand on approche la main, il est froid et on le sent vibrer. Juste en dessous, il y a cinq petites barres de métal et un maillet, comme à l’entrée de la ruine. Dites-le bien aux joueurs.
        </p>
        <p>
          Prévenez les joueurs avant que quelqu’un l’attrape. C’est ce cristal qui fait marcher toute la ruine, et elle va réagir si on l’arrache. Conseillez-leur de prendre d’abord la tablette, car ils n’auront peut-être plus le temps après. Si quelqu’un veut poser un caillou à la place du cristal, la ruine ne s’y trompe pas. Ça revient à l’arracher.
        </p>
        <Choix
          titre="Ce que les joueurs peuvent faire du cristal"
          options={[
            {
              quoi: 'Éteindre la ruine avant de le prendre',
              suite: 'Il faut résoudre une dernière énigme, « La chanson à l’envers ». Le groupe prend ensuite le cristal sans danger. Mais les pièges s’arrêtent pour toujours, et il ne pourra plus s’en servir contre les mercenaires.'
            },
            {
              quoi: 'L’arracher et courir',
              prix: 'Bruit 3 tout de suite',
              suite: 'Les deux centurions se réveillent et il faut s’enfuir. Jouez « La fuite avec le cristal ». Les pièges continueront de marcher jusqu’à l’aube.'
            },
            {
              quoi: 'Le laisser là',
              suite: 'Le groupe repart avec la tablette et le journal, et la ruine continue de marcher. Mais les mercenaires viendront chercher le cristal, et il faudra le leur reprendre au scénario 7.'
            }
          ]}
        />

        <BookHeading>Comment éteindre la ruine</BookHeading>
        <RuleBox title="La chanson à l’envers" label="Énigme">
          <p>
            <strong>Ce que les joueurs voient.</strong> Les cinq petites barres sont sous le cristal. Dans le journal, une page montre deux suites de barres. La première, c’est la chanson de la porte : la longue, la courte, celle du milieu. Une porte est dessinée à côté. La deuxième est la même, écrite à l’envers. À côté, un géant de métal est couché par terre.
          </p>
          <p>
            <strong>Comment ça marche.</strong> À l’entrée, la chanson a mis la porte en marche. Si on la joue à l’envers, elle arrête les machines.
          </p>
          <p>
            <strong>La solution.</strong> On frappe la barre du milieu, puis la plus courte, puis la plus longue. Ensuite, on attend deux respirations sans rien toucher.
          </p>
          <p>
            <strong>S’ils se trompent.</strong> Un jet de vapeur inflige 2 dégâts à celui qui joue et le Bruit monte de 1. Ils peuvent recommencer.
          </p>
          <p>
            <strong>S’ils ne trouvent pas.</strong> Montrez-leur la page du journal, s’ils n’ont pas pensé à l’ouvrir. Rappelez-leur ensuite que la première chanson a mis la porte en marche, et demandez-leur ce qui a pu arriver au géant couché.
          </p>
        </RuleBox>
        <Plan id="act-ii/the-hollow-brass" cle="berceuse" />
        <p>
          Si les joueurs réussissent, les murs arrêtent de fredonner. L’araignée et les géants ne bougent plus, les lames non plus, et toutes les portes s’ouvrent. Laissez un petit silence autour de la table. Il n’y a plus un bruit sous la montagne, pour la première fois depuis des milliers d’années.
        </p>
        <Autrement titre="Si le groupe veut dormir dans la ruine éteinte">
          <p>
            C’est possible s’il lui reste au moins 1 point d’Avance. Il passe une nuit tranquille, mais il perd 1 point d’Avance.
          </p>
          <p>
            Les mercenaires arrivent le soir et campent dehors, sur le chemin, sans oser descendre. Regardez de nouveau combien ils sont, avec la nouvelle Avance. Le scénario 7 commencera au matin.
          </p>
          <p>
            Si l’Avance est à 0 ou moins, des éclaireurs surveillent déjà le puits. Les personnages entendent du monde là-haut et ils n’arrivent pas à dormir.
          </p>
        </Autrement>

        <BookHeading>La fuite avec le cristal</BookHeading>
        <p>
          Si quelqu’un arrache le cristal, les murs se mettent à trembler. Dans la galerie, les deux centurions sont debout. L’un d’eux s’est planté devant la petite porte et il a passé le bras dedans jusqu’à l’épaule. On ne peut plus sortir par là.
        </p>
        <p>
          Montrez tout de suite l’autre issue aux joueurs. Au-dessus de la petite porte, des échelons montent jusqu’à une trappe. Elle donne sur la passerelle de la galerie, celle qui longe le mur de gauche en hauteur.
        </p>
        <p>
          Il faut courir deux tours sur cette passerelle pour revenir au début de la galerie, pendant que les géants essaient d’attraper les personnages. À mi-chemin, un coup de poing tord la passerelle. Chacun fait un jet d’Athlétisme DD 12. Celui qui rate tombe à genoux et un centurion l’attaque une fois, puis il se relève et repart. Les autres passent sans être touchés.
        </p>
        <p>
          Au bout de la passerelle, tout le monde rampe dans le boyau pour rejoindre le carrefour. Ceux qui portent une armure lourde doivent l’abandonner.
        </p>
        <p>
          Au carrefour, la secousse a ouvert les trois portes et les a bloquées. L’araignée est réveillée, mais elle ne quitte pas sa salle. Le couloir aux dalles marche toujours, donc il faut encore enjamber les rangées 3, 6, 11 et 14.
        </p>
        <Autrement titre="Si un centurion les attend alors qu’ils n’ont pas pris le cristal">
          <p>
            Le Bruit l’a peut-être réveillé. Dans ce cas, les personnages peuvent eux aussi passer par la trappe, courir sur la passerelle et rentrer par le boyau. Ils ne font pas de jet, il suffit qu’ils ne s’arrêtent pas.
          </p>
        </Autrement>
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
            note: 'Armure 1. C’est le Veilleur. Elle ne quitte pas sa salle.'
          },
          {
            nom: 'Centurion dwemer',
            nombre: '1, et un second si le Bruit est à 3',
            sante: 36,
            garde: 13,
            attaque: 16,
            degats: '2d6',
            note: 'Armure 2. Le premier perd un tour chaque fois qu’on coupe un de ses tuyaux. Ils ne quittent pas la galerie.'
          }
        ]}
      />

      <BookSection title="Sortir de la ruine">
        <p>
          Le groupe est revenu au carrefour. S’il avait laissé le troisième berger sous son établi, c’est le moment d’aller le chercher.
        </p>
        <p>
          Même si les joueurs ont fait vite, les mercenaires sont arrivés entre-temps. Relisez l’Avance pour savoir combien ils sont. Ils ne se montrent pas encore. Ils sont à l’ouest, là où le seul sentier passe entre les deux murs de roche. Les joueurs doivent maintenant choisir par où ils sortent.
        </p>
        <Plan id="act-ii/the-hollow-brass" cle="plateau" />
        <Choix
          titre="Par où sortir"
          options={[
            {
              quoi: 'Remonter par le puits',
              suite: 'Parlez-leur de la corde bleue de Yara. S’ils l’ont payée pour monter la garde, la corde est par terre au fond du puits, et ils savent qu’on les attend là-haut. S’ils ne l’ont pas payée, la corde pend toujours, et ça ne veut rien dire du tout.'
            },
            {
              quoi: 'Prendre l’escalier caché du carrefour',
              suite: 'Si le troisième berger est avec eux, il leur montre la plaque qui tourne. Sinon, il faut la chercher pendant une heure. L’escalier monte à la grande porte de la falaise, et les mercenaires la croient condamnée, donc personne ne la surveille.'
            },
            {
              quoi: 'Attendre les mercenaires en bas',
              suite: 'C’est une bonne idée si la ruine marche encore, car les pièges peuvent servir. Le levier du couloir, par exemple, remet les lames en marche au bon moment.'
            }
          ]}
        />

        <BookHeading>Un berger cherche son frère</BookHeading>
        <p>
          Lisez ce texte quand les personnages sortent.
        </p>
        <ALire>
          <p>
            L’air froid vous prend au visage et vos yeux pleurent. Après toutes ces heures sous terre, le ciel paraît trop grand. Il n’y a personne en vue. Le vent fait rouler des cailloux.
          </p>
          <p>
            L’un d’eux tombe tout près de vous. Un homme en bonnet de laine est couché derrière un rocher et vous fait signe de vous baisser. Il vous compte, puis il vous recompte. Ensuite, il regarde derrière vous, comme si quelqu’un d’autre allait sortir.
          </p>
        </ALire>
        <p>
          Cet homme est un berger du col voisin, comme les trois autres. Depuis dix jours, il monte guetter ici tous les soirs, et il n’a jamais eu le courage de descendre. Il passe par une paroi que lui seul connaît, donc les mercenaires ne l’ont pas vu. L’homme à la veste verte, celui qui est mort dans le couloir, était son frère. Il ne sait pas encore qu’il est mort, et il a du mal à poser sa question.
        </p>
        <p>
          « Ils étaient trois à descendre. Il y en avait un avec une veste verte. C’est moi qui la lui ai prêtée. » Il s’essuie le nez. « C’est mon frère. Vous l’avez vu ? »
        </p>
        <Choix
          options={[
            {
              quoi: 'Lui dire la vérité',
              suite: 'Il baisse la tête et reste un moment sans parler. Il demande si son frère a souffert, puis il les remercie. « Il y a des gens armés, là où le chemin se resserre. Je crois que c’est vous qu’ils attendent. » Au scénario 7, le groupe est prévenu : le jet de Perception pour voir l’embuscade passe de DD 15 à DD 12. Le berger les suivra aussi depuis les hauteurs et il les aidera une fois.'
            },
            {
              quoi: 'Mentir ou ne rien dire',
              suite: 'Il comprend tout seul en voyant leurs visages. Il regarde un instant vers le sentier, où attendent les mercenaires, puis il s’en va dans les rochers sans rien leur expliquer. Au scénario 7, il fera tout pour gêner leur fuite.'
            }
          ]}
        />
        <p>
          Si le troisième berger est avec le groupe, il raconte tout lui-même et on ne peut plus mentir. Les deux hommes se serrent longtemps dans les bras. Le troisième berger est trop faible pour repartir par la paroi, et il reste avec les personnages jusqu’à la vallée.
        </p>
        <p>
          Les joueurs vont sûrement demander à passer eux aussi par cette paroi. Le berger au bonnet regarde leurs sacs et secoue la tête. On y tient par le bout des doigts, et un homme chargé tombe. Il ne reste que le sentier.
        </p>
        <Autrement titre="Si le groupe est resté en bas pour attendre les mercenaires">
          <p>
            Le berger au bonnet se penche au-dessus du puits et pose sa question tout bas. La suite ne change pas.
          </p>
        </Autrement>
        <Autrement titre="Si le troisième berger est resté sous son établi">
          <p>
            Si le groupe dit au berger au bonnet où il se trouve, les gens du col iront le chercher. Si personne n’en parle, il mourra de faim.
          </p>
        </Autrement>
        <Autrement titre="Si un berger est mort au col à cause du groupe">
          <p>
            Ça a pu arriver au scénario 5, et les gens du col leur en veulent. Dans ce cas, aucun berger ne les attend dehors et personne ne les prévient de l’embuscade. S’ils laissent le troisième berger en bas, personne n’ira le chercher.
          </p>
        </Autrement>

        <BookHeading>Ce que le Thalmor cherchait ici</BookHeading>
        <p>
          Avant de finir, il faut que les joueurs mettent des mots sur ce qu’ils ont trouvé. Un des deux bergers va leur poser la question à votre place.
        </p>
        <p>
          Si le troisième berger est là, il demande à voir la tablette, ou le journal s’ils n’ont pas la tablette. Il tient l’objet du bout des doigts, comme s’il allait le casser. Laissez les joueurs lui expliquer les dessins.
        </p>
        <p>
          « Alors ils voulaient aller sur la lune. Et les elfes aussi. » Il réfléchit. « On était trois, et ils nous ont fait descendre pour voir. » Il leur rend l’objet. « Ils ne vont pas vous laisser rentrer avec ça. »
        </p>
        <p>
          S’il n’est pas là, c’est le berger au bonnet qui montre leur sac du menton. « C’est pour ça que mon frère est mort ? Qu’est-ce qu’il y a dessus ? »
        </p>
        <p>
          Vérifiez que tout le monde a compris trois choses. Le Thalmor veut aller sur Masser. Le petit cristal est la clé d’une machine qui se trouve là-haut. Et pour faire voler un navire, il faudrait une pierre bien plus grosse.
        </p>
        <p>
          Les personnages doivent maintenant rapporter tout ça en ville, à la personne qui les aide depuis le scénario 4. S’ils sont dehors, ils commencent à marcher vers le sentier. S’ils sont restés en bas, ils éteignent leurs lampes et attendent dans le noir. Arrêtez la partie ici. Le scénario 7 reprend à cet instant.
        </p>
      </BookSection>

      <BookSection title="Ce qu’il faut noter pour la suite">
        <p>
          D’abord, la récompense : chaque personnage gagne +1 dans une compétence dont il s’est servi ce soir. Notez aussi l’Avance qui reste au groupe.
        </p>
        <p>
          Le groupe a toujours le journal. Même si la fuite s’est très mal passée, quelqu’un le retrouve au fond de son sac. Vous en aurez besoin à l’acte III.
        </p>
        <p>
          Cochez ensuite ce qui s’est passé à votre table. Le troisième berger y est appelé « le survivant ».
        </p>
        <Bilan
          lignes={[
            { fait: 'Le groupe a la tablette entière.', change: 'Il a les plans du navire et la route de Masser. Les mercenaires sont payés pour la lui prendre.', quand: 'Scénarios 7 à 10' },
            { fait: 'La tablette a perdu un coin.', change: 'Il manque un bout de la route. Un savant aura plus de mal à la calculer, et il faudra une carte du ciel pour la compléter.', quand: 'Scénarios 10 et 11' },
            { fait: 'Le groupe a éteint la ruine et pris le cristal.', change: 'Il a la clé de la machine de la lune. Les pièges ne marchent plus et ne serviront à personne.', quand: 'Scénario 7' },
            { fait: 'Le groupe a arraché le cristal.', change: 'Il a la clé de la machine de la lune. Les pièges marchent jusqu’à l’aube, et le levier du couloir peut remettre les lames en marche.', quand: 'Scénario 7' },
            { fait: 'Le groupe a laissé le cristal.', change: 'Les mercenaires descendent le chercher. Il faudra le leur reprendre.', quand: 'Scénario 7' },
            { fait: 'Une porte du carrefour a été forcée.', change: 'Elle ne se referme plus, et les mercenaires y passent sans effort.', quand: 'Scénario 7' },
            { fait: 'Yara a été payée pour monter la garde.', change: 'Sa corde coupée prévient le groupe. Si l’Avance était à 0 ou moins à l’arrivée au puits, les mercenaires ont attrapé Yara. Sinon, elle a eu le temps de se cacher en haut de l’éboulis, une pente de cailloux près du sentier.', quand: 'Scénario 7' },
            { fait: 'Le survivant, Tamsin ou Iddar, est sorti avec le groupe.', change: 'Il raconte au capitaine des mercenaires ce que le Thalmor fait des gens qu’il paie. +2 pour convaincre ce capitaine.', quand: 'Scénario 7' },
            { fait: 'Le groupe a dit la vérité au berger au bonnet.', change: 'Il les a prévenus de l’embuscade et il les suit par les hauteurs pour les aider. Au scénario 5, le groupe avait peut-être promis aux gens du col de chercher les trois bergers. Il a tenu parole.', quand: 'Scénario 7' },
            { fait: 'Le groupe a menti au berger au bonnet, ou un berger est mort au col au scénario 5.', change: 'Si les personnages s’enfuient par l’éboulis, on leur fera tomber des pierres dessus.', quand: 'Scénario 7' },
            { fait: 'Un personnage a compris qu’il manque deux cristaux au navire.', change: '+2 pour convaincre un savant d’aider le groupe.', quand: 'Scénario 8' }
          ]}
        />
      </BookSection>
    </ScenarioPage>
  )
}
