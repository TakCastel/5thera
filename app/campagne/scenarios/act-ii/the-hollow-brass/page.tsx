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
          Les Dwemers étaient un peuple d’ingénieurs, et ils ont tous disparu le même jour, il y a des milliers d’années. Ils ont laissé sous les montagnes de Tamriel des villes et des ateliers où les machines continuent de travailler. Ce soir, vos joueurs descendent dans l’un de ces ateliers, l’Airain creux, la ruine dessinée sur la carte volée au Thalmor. Les lampes s’y allument encore quand quelqu’un entre, et ses murs fredonnent une chanson de trois notes.
        </p>
        <p>
          Tout au fond, dans un atelier, un navire attend de partir pour la lune. Il ne peut pas voler, mais le groupe peut emporter ses plans, gravés sur une tablette de métal, avec le journal de ceux qui l’ont construit et un cristal bleu gros comme un pouce. On a parlé de la tablette aux personnages. Les deux autres seront une surprise.
        </p>
        <p>
          Pour arriver jusque-là, il faut traverser des salles fermées par des énigmes. Un groupe qui observe et qui réfléchit passe sans une égratignure. Un groupe pressé peut forcer le passage, mais il fait du bruit, et le bruit réveille un géant de métal qui dort juste devant l’atelier. Rappelez-leur ce danger souvent, et laissez-les choisir entre la patience et la barre de fer.
        </p>
        <p>
          Pendant qu’ils sont sous terre, des mercenaires payés par le Thalmor prennent position dehors pour leur reprendre ce qu’ils auront trouvé. Le groupe les rencontrera au scénario 7.
        </p>
      </BookSection>

      <BookSection title="Ce que les joueurs ne savent pas">
        <p>
          Les Dwemers travaillaient le métal avec des sons autant qu’avec des marteaux. Ils pensaient que le monde entier repose sur quelques notes, et qu’en jouant les bonnes on pouvait lui donner des ordres. C’est pour cela qu’on entre dans cette ruine en jouant une chanson, et qu’on peut l’éteindre en la jouant à l’envers.
        </p>
        <p>
          Ceux de l’Airain creux voulaient aller sur Masser, la plus grande des deux lunes, parce qu’il y a là-haut une machine plus vieille qu’eux, le Pylône d’Aetherius, qui commande les lunes. Ils construisaient un navire pour le voyage. Ils avaient aussi taillé la clé de cette machine dans de l’éthérium, une pierre magique très rare, et c’est le petit cristal bleu. La suite de la campagne l’appelle « le fragment ».
        </p>
        <p>
          Ils ont disparu avant le départ, en pleine journée de travail, et personne n’a jamais su pourquoi. Le cristal est resté dans son support. Depuis ce jour, c’est lui qui donne leur force à toutes les machines de la ruine, et la chanson qu’on entend dans les murs vient de lui.
        </p>
        <p>
          Le Thalmor, le parti qui gouverne les Hauts-Elfes, veut la tablette et le cristal. Son archimage, Vaelion Sul, possède déjà un navire volant, et il lui manque la route et la clé. Il compte se servir du Pylône pour donner au monde une autre histoire, où l’Empire n’aurait jamais existé. En lisant le journal, les joueurs comprendront que le Thalmor veut aller sur la lune. S’ils demandent ce qu’il veut y faire, répondez que le journal n’en dit rien. Ils l’apprendront à l’acte III.
        </p>

        <BookHeading>Trois bergers sont descendus avant eux</BookHeading>
        <p>
          Le Thalmor se doutait que la ruine était piégée. Il y a dix jours, il a payé trois bergers des environs pour descendre les premiers et voir ce qui leur arriverait. Aucun n’est remonté.
        </p>
        <p>
          La première porte ne leur a posé aucun problème. Elle s’ouvre quand on joue la chanson des murs, et les bergers du plateau l’entendent sous leurs pieds depuis qu’ils sont petits. Le premier est mort plus loin, dans un couloir, et le deuxième devant une porte. Le troisième est vivant, enfermé dans une salle, et il tape sur un tuyau pour qu’on vienne le chercher. Le groupe va les trouver l’un après l’autre, et chacun l’aidera à passer un piège ou à trouver son chemin.
        </p>

        <BookHeading>Par où on passe</BookHeading>
        <p>
          Le groupe descend par un grand puits, ouvre une porte avec une chanson, traverse un couloir piégé et arrive dans une salle ronde à trois portes, le carrefour.
        </p>
        <p>
          La porte d’en face mène à la Garde, une salle fermée par une énigme, puis à la galerie où dort le géant. Celle de gauche rejoint la même galerie par le boyau, un tunnel où il faut ramper. Celle de droite donne sur la salle où le troisième berger est enfermé, et cette salle n’a pas d’autre issue. L’atelier du navire se trouve au bout de la galerie.
        </p>
        <Plan id="act-ii/the-hollow-brass" cle="ruine" />
      </BookSection>

      <BookSection title="Yara n’a presque rien dit aujourd’hui">
        <p>
          La partie commence la veille au soir. Le groupe a passé à midi la borne sept, la vieille pierre qu’il cherchait au scénario 5, et il campe au bord du chemin des mines. Il atteindra le puits demain à midi.
        </p>
        <p>
          <Pnj slug="guide-yara-stonepath">Yara Stonepath</Pnj>, la guide engagée pour les conduire, s’occupe du feu. C’est une petite femme sèche d’une cinquantaine d’années, qui marche dans cette montagne depuis l’enfance. Elle parle peu d’habitude, et aujourd’hui elle a à peine ouvert la bouche. Si un personnage lui demande ce qui ne va pas, elle remet d’abord du bois sur le feu, alors qu’il n’en a pas besoin.
        </p>
        <p>
          « Le travail des bergers, c’est à moi qu’on l’avait proposé. Des elfes, très polis. Beaucoup trop d’argent. J’ai eu peur et j’ai dit non. » Elle regarde ses mains. « Après, j’ai su qu’ils en avaient trouvé trois autres. Je n’ai prévenu personne. »
        </p>
        <p>
          Pendant la soirée, les deux lunes se lèvent ensemble. Secunda, la petite, est toute pâle, et elle vient se placer juste devant Masser, la grande lune rouge. Yara les montre du menton.
        </p>
        <p>
          « Regardez ça. La petite est pile devant la grande. Ces nuits-là, ma mère rentrait les chèvres. » Si on lui demande pourquoi, elle hausse les épaules. « Je n’ai jamais su. Je les rentre aussi. »
        </p>
        <p>
          Prenez une feuille, dessinez les deux ronds l’un devant l’autre et laissez-la sur la table sans rien ajouter. Ce dessin est la solution d’une énigme qui les attend tout au fond, dans l’atelier, et ils seront ravis d’y penser tout seuls.
        </p>
        <RuleBox title="La montagne qui a sifflé" label="Une histoire à raconter">
          <p>
            Si un joueur siffle, chante ou demande des histoires, Yara lui fait signe de baisser la voix. Ici, les enfants apprennent très tôt qu’on ne siffle pas sur le plateau.
          </p>
          <p>
            « Mon grand-père l’a fait, à six ans, pour appeler son chien. Trois notes. La montagne a sifflé la suite. » Elle se frotte les bras. « Le chien est rentré tout seul. Mon grand-père, on l’a retrouvé le soir, l’oreille collée par terre. Il attendait que ça recommence. »
          </p>
        </RuleBox>

        <BookHeading>Ce qu’on leur a donné pour la route</BookHeading>
        <p>
          Au scénario 5, plusieurs personnes ont pu offrir un objet au groupe. Regardez dans vos notes ce qu’il a reçu, et rappelez-le aux joueurs. Chaque cadeau sert une seule fois.
        </p>
        <ul>
          <li>
            <strong>La tige d’airain</strong> est un outil dwemer donné par Odran, un fermier que le groupe a pu aider. Elle donne +2 à un jet pour ouvrir ou bloquer une machine.
          </li>
          <li>
            <strong>La notice dwemer</strong> a été traduite par Celinne, l’archiviste de la ville de Haltevoie. Elle donne +2 à un jet de Savoir.
          </li>
          <li>
            <strong>Le relevé de mines</strong> est un vieux plan annoté, prêté par la libraire Nahla si elle a remplacé leur contact en ville. Il donne aussi +2 à un jet de Savoir.
          </li>
        </ul>
        <Autrement titre="Si le groupe est venu sans repasser par la ville">
          <p>
            Il n’a ni la notice ni le relevé, et personne ne lui a dit ce qu’il y a au fond. C’est Yara qui le lui apprend ce soir. Les hommes du Thalmor lui avaient parlé d’une tablette de métal où sont gravés les plans d’un navire, et ils étaient prêts à payer très cher pour l’avoir.
          </p>
        </Autrement>

        <BookHeading>Qui est arrivé le premier</BookHeading>
        <p>
          Le groupe fait la course avec le Thalmor. À la fin du scénario 5, vous avez noté combien de jours il a gagnés sur lui, et c’est ce qu’on appelle l’Avance. Elle décide de ce qu’il trouvera demain en arrivant au puits, et du nombre de mercenaires qui l’attendront à la sortie.
        </p>
        <RuleBox title="Ce que change l’Avance" label="Règle">
          <p>
            <strong>2 ou plus.</strong> La montagne est vide. Trois mercenaires arriveront en fin de journée, quand le groupe sera sous terre.
          </p>
          <p>
            <strong>1.</strong> Les personnages voient des feux de camp au loin, dans la vallée. Il y aura quatre mercenaires.
          </p>
          <p>
            <strong>0.</strong> Des cordes toutes neuves pendent déjà au bord du puits. Les éclaireurs qui les ont posées regardent le groupe descendre, cachés dans les rochers. Si un personnage les repère avec un jet de Perception DD 15, ils s’enfuient vers la vallée et on ne peut pas les rattraper. Il y aura cinq mercenaires.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Quelqu’un fredonne au fond du puits">
        <p>
          Le lendemain à midi, le chemin s’arrête au-dessus de la ruine. Lisez ce texte.
        </p>
        <ALire>
          <p>
            Vous montez contre le vent depuis ce matin. Le sentier se glisse entre deux murs de roche, si serrés que vous marchez deux par deux, et il débouche sur un plateau de pierre nue, au pied d’une falaise. Le vent est tombé. Sous vos bottes, la pierre sonne creux.
          </p>
          <p>
            Au milieu du plateau s’ouvre un puits assez large pour y descendre un bœuf. Ses parois sont en métal jaune, sans une tache de rouille, et des échelons s’enfoncent dans le noir. Un air tiède en sort, avec une odeur d’huile. Et tout en bas, quelqu’un fredonne. Vous entendez trois notes, puis un silence, puis les trois mêmes notes.
          </p>
        </ALire>
        <p>
          Il n’y a personne au fond. Ce sont les murs de la ruine qui chantent, et cette chanson ouvrira la première porte, alors rappelez-la aux joueurs pendant toute la descente. Retenez aussi le passage étroit entre les deux murs de roche. C’est le seul chemin pour redescendre, et les mercenaires s’y posteront au scénario 7.
        </p>
        <p>
          Le puits fait trente mètres de profondeur. Yara attache sa corde bleue à l’anneau du bord pour retenir ceux qui glisseraient, vérifie son nœud, puis le vérifie encore. Elle, elle ne descend pas, et elle a une offre à leur faire.
        </p>
        <p>
          « On avait dit jusqu’au puits, on y est. Maintenant, si vous me payez, je reste et je surveille le chemin. S’il vient du monde, je coupe la corde et je file me cacher. Si vous la trouvez par terre en revenant, vous saurez qu’on vous attend là-haut. »
        </p>
        <p>
          Si on lui demande pourquoi elle ne vient pas avec eux, elle s’écarte du bord. « Il y en a trois qui sont descendus. Vous en voyez un ici, vous ? »
        </p>
        <Choix
          options={[
            {
              quoi: 'Payer Yara pour qu’elle monte la garde',
              prix: '30 septims ou une bonne arme',
              suite: 'Les septims sont les pièces d’or de l’Empire. Quand les mercenaires arriveront, Yara coupera sa corde et le groupe sera prévenu. Il pourra quand même remonter par les échelons.'
            },
            {
              quoi: 'Laisser partir Yara',
              suite: 'Elle rentre chez elle, plutôt soulagée. Prévenez les joueurs que la corde restera accrochée quoi qu’il arrive, même si dix ennemis les attendent là-haut.'
            },
            {
              quoi: 'Descendre les échelons',
              test: 'Athlétisme DD 10',
              suite: 'Un échelon sur cinq tourne quand on s’y accroche. Le personnage repère les mauvais et il prévient les suivants.',
              rate: 'il tombe et la corde le retient d’un coup sec. Il reçoit 1d6 dégâts, et un objet de son sac va se casser tout en bas.'
            }
          ]}
        />
        <Autrement titre="Si le groupe avait entendu parler du puits au scénario 4">
          <p>
            Il savait qu’il faudrait descendre et il a apporté ses propres cordes. Chacun a +2 à son jet de descente.
          </p>
        </Autrement>

        <BookHeading>Le bruit réveille les machines</BookHeading>
        <p>
          Pendant la descente, un échelon se décroche et rebondit longtemps contre le métal. Très loin sous les personnages, quelque chose cliquette, puis se tait. Profitez-en pour expliquer cette règle aux joueurs.
        </p>
        <RuleBox title="Comment on compte le Bruit" label="Règle">
          <p>
            Le Bruit commence à 0 et ne dépasse jamais 3. Posez un dé au milieu de la table quand il passe à 1, et tournez-le chaque fois qu’il monte.
          </p>
          <p>
            Le Bruit monte de 1 quand le groupe se trompe dans une énigme, quand il force une porte, ou quand un combat dure plus de deux tours. Une même salle ne peut le faire monter qu’une fois.
          </p>
          <p>
            Dans les choix, « Raté » veut dire qu’il manque 5 points ou plus. S’il manque de 1 à 4 points, le personnage y arrive quand même, avec un petit ennui comme une égratignure ou un outil cassé.
          </p>
          <p>
            Dites aux joueurs que le bruit réveille des choses. Ce qui suit est seulement pour vous.
          </p>
          <p>
            <strong>À 1,</strong> une araignée de métal se réveille dans la salle où est enfermé le troisième berger.
          </p>
          <p>
            <strong>À 2,</strong> le géant de métal de la galerie se réveille aussi. On appelle ces géants des centurions.
          </p>
          <p>
            <strong>À 3,</strong> un second centurion entre dans la galerie, et toute la ruine entend ses pas. Dites franchement aux joueurs qu’ils ne gagneront pas contre deux géants et qu’il faudra courir. Les centurions ne sortent jamais de la galerie.
          </p>
        </RuleBox>
        <p>
          Chaque énigme est suivie de quelques indices, à donner un par un et dans l’ordre quand les joueurs piétinent. S’ils sont toujours bloqués après le dernier, un personnage finit par trouver à force d’essayer, le Bruit monte de 1, et la soirée continue.
        </p>
      </BookSection>

      <BookSection title="La porte qui attend sa chanson">
        <p>
          Au pied des échelons, le groupe se tient dans une petite salle ronde, le Seuil. Il y fait aussi chaud que dans une boulangerie, et on entend maintenant que la chanson sort des murs. Une seule porte mène plus loin, bien trop épaisse pour qu’on l’enfonce.
        </p>
        <p>
          Les Dwemers accueillaient leurs visiteurs avec une chanson, et le visiteur devait la rejouer pour qu’on lui ouvre.
        </p>
        <RuleBox title="Les cinq barres de métal" label="Énigme">
          <p>
            <strong>Ce que les joueurs voient.</strong> La porte est lisse, sans poignée ni serrure. À sa droite, cinq barres de métal sont accrochées au mur, de la plus longue à la plus courte, et un petit maillet pend au bout d’une chaîne. Au-dessus des barres, un peu de vapeur sort d’un trou grillagé.
          </p>
          <p>
            <strong>Ce qu’ils entendent.</strong> Les murs jouent une note grave, une note aiguë, une note moyenne, puis se taisent un moment et recommencent. Jouez-le sur la table, avec un coup de poing, un verre qui tinte et le plat de la main. Attendez le temps de deux respirations, puis refaites-le.
          </p>
          <p>
            <strong>Comment ça marche.</strong> Chaque barre fait une note quand on la frappe. La plus longue est la plus grave, la plus courte est la plus aiguë. Il faut rejouer la chanson des murs, en respectant le silence de la fin.
          </p>
          <p>
            <strong>La solution.</strong> On frappe la barre la plus longue, puis la plus courte, puis celle du milieu. Ensuite, on ne touche plus à rien pendant deux respirations, et la porte glisse dans le mur.
          </p>
          <p>
            <strong>S’ils se trompent.</strong> Une mauvaise note, ou un coup pendant le silence, et un jet de vapeur sort de la grille. La personne la plus proche reçoit 2 dégâts et le Bruit monte de 1. Ils peuvent recommencer dès que la chanson repart.
          </p>
          <p>
            <strong>S’ils ne trouvent pas.</strong> Faites-leur remarquer que trois barres brillent plus que les autres, parce qu’on les a souvent frappées. Ce sont la première, la troisième et la cinquième. Ensuite, un personnage qui réussit un jet de Savoir (Dwemers) DD 10 se rappelle que pour ce peuple, un silence compte comme une note.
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
              suite: 'On dévisse la grille, et un personnage rampe dans le tuyau brûlant. Il ressort derrière la porte et il ouvre aux autres.',
              rate: 'les vis cassent et la vapeur siffle dans toute la salle. Le Bruit monte de 1.'
            }
          ]}
        />
        <p>
          De l’autre côté, la porte a une poignée toute simple, et on pourra ressortir sans rejouer la chanson.
        </p>
      </BookSection>

      <BookSection title="Le couloir où la craie se trompe">
        <ALire>
          <p>
            La porte s’ouvre sur un couloir droit. Une petite lampe s’allume près de vous, puis une autre un peu plus loin, et la lumière avance ainsi de mur en mur jusqu’au bout. Le sol est fait de grandes dalles, en rangées bien régulières. Quelqu’un a tracé des croix à la craie sur certaines d’entre elles.
          </p>
          <p>
            La dernière lampe éclaire un homme en veste verte, couché en travers du passage, le bras tendu vers la sortie. Autour de lui, le sang a séché. À côté de sa main, il y a un morceau de craie.
          </p>
        </ALire>
        <p>
          Le couloir compte seize rangées de dalles, et quatre sont piégées. Des lames sortent des murs quand on marche dessus. Montrez le dessin aux joueurs. La rangée 1 est devant eux et la rangée 16 touche la sortie.
        </p>
        <Plan id="act-ii/the-hollow-brass" cle="dalles" />
        <RuleBox title="Quelles dalles sont piégées" label="Énigme">
          <p>
            <strong>Ce que les joueurs voient.</strong> Il y a une croix à la craie sur les rangées 3, 6 et 9. Une bande de cuivre traverse le sol entre la 8 et la 9. Le mort est couché sur la 11. Dans le mur de droite, à côté de la rangée 1, il y a une petite trappe en métal. Parlez de la bande de cuivre dès le début, parce que tout dépend d’elle.
          </p>
          <p>
            <strong>Comment ça marche.</strong> On avance en comptant « un, deux, trois », puis on recommence. À chaque « trois », la rangée est piégée. Mais la bande de cuivre remet le compte à zéro, et la rangée qui la suit est de nouveau un « un ».
          </p>
          <p>
            <strong>La solution.</strong> Les rangées piégées sont la 3, la 6, la 11 et la 14, et il suffit de les enjamber. La 9 porte une croix, mais elle n’est pas dangereuse.
          </p>
          <p>
            <strong>S’ils se trompent.</strong> Celui qui marche sur une rangée piégée reçoit un coup de lame dans les jambes. Il subit 1d8 dégâts et le Bruit monte de 1. Les lames rentrent aussitôt dans les murs, prêtes à ressortir.
          </p>
          <p>
            <strong>S’ils tapent les dalles avec un bâton.</strong> C’est une bonne idée et elle marche. Les lames ne touchent que le bâton, mais le premier claquement fait monter le Bruit de 1.
          </p>
          <p>
            <strong>S’ils ne trouvent pas.</strong> Demandez-leur pourquoi l’homme est mort sur la 11, alors qu’il avait marqué une rangée sur trois. Si ça ne suffit pas, faites-leur compter les rangées depuis la bande de cuivre, et ils verront que la 11 est la troisième. Enfin, avec un jet de Perception DD 12, un personnage remarque que les dalles piégées dépassent un tout petit peu.
          </p>
        </RuleBox>
        <p>
          Quand les joueurs ont les quatre bons numéros, ils traversent sans lancer de dé, à l’aller comme au retour.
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
              suite: 'Derrière la trappe, un levier arrête les lames ou les remet en marche. Le groupe pourra s’en servir contre les mercenaires au scénario 7.',
              rate: 'le levier reste coincé et grince très fort. Le Bruit monte de 1.'
            }
          ]}
        />

        <BookHeading>L’homme à la veste verte</BookHeading>
        <p>
          C’est le premier des trois bergers. Il ouvrait la marche et tapait chaque dalle avec son bâton. La 3 a bougé, puis la 6. Il a pensé qu’il fallait se méfier d’une rangée sur trois, et il a tracé ses croix jusqu’à la 9 pour que ses deux amis puissent le suivre. Sûr de son calcul, il a rangé son bâton et il a continué sans regarder la bande de cuivre, jusqu’à la 11.
        </p>
        <p>
          Il avait une trentaine d’années et les mains abîmées de ceux qui travaillent dehors. Sa veste est trop grande pour lui, avec les manches retournées deux fois. Décrivez-la bien aux joueurs, car un homme leur demandera, à la sortie, s’ils l’ont vue.
        </p>
      </BookSection>

      <BookSection title="Quelqu’un tape derrière la porte de droite">
        <p>
          Le couloir débouche dans une salle ronde, le carrefour. Un bourdonnement y couvre presque la chanson. Il enfle jusqu’à faire vibrer les dents, redescend presque à rien, puis repart, et chaque vague dure une dizaine de secondes. Quand il est au plus bas, on entend des coups sur un tuyau, derrière la porte de droite. Quelqu’un frappe trois fois, s’arrête, et recommence.
        </p>
        <p>
          Il y a trois portes rondes, à gauche, en face et à droite. Elles sont fermées par des lamelles de métal qui se resserrent comme la pupille d’un œil. Au milieu de la salle, un tambour de métal est posé sur un pupitre, et c’est lui qui ouvre les portes.
        </p>
        <Plan id="act-ii/the-hollow-brass" cle="carrefour" />
        <RuleBox title="Le tambour qui ouvre les portes" label="Énigme">
          <p>
            <strong>Ce que les joueurs voient.</strong> Une marque est gravée à côté de chaque porte. La porte de gauche a un point, celle d’en face un rond plein, celle de droite un rond vide. Sur le bord du pupitre, on a gravé une vague avec les mêmes marques. Le point est sur la pente qui monte, le rond plein est tout en haut, et le rond vide tout en bas.
          </p>
          <p>
            <strong>Comment ça marche.</strong> La vague représente le bourdonnement, qui monte et qui descend. On frappe le tambour une seule fois, au moment indiqué par la marque de la porte qu’on veut ouvrir.
          </p>
          <p>
            <strong>La solution.</strong> Pour ouvrir à gauche, on frappe pendant que le son monte. Pour ouvrir en face, on frappe quand il est au plus fort. Pour ouvrir à droite, on attend qu’il soit au plus bas.
          </p>
          <p>
            <strong>Comment le jouer.</strong> Levez et baissez lentement la main pour montrer le bourdonnement. Un joueur tape sur la table quand il pense que c’est le bon moment. Soyez généreux, à une seconde près, ça passe.
          </p>
          <p>
            <strong>S’ils se trompent.</strong> S’ils frappent plusieurs fois, ou pendant que le son redescend, le pupitre claque, rien ne s’ouvre et le Bruit monte de 1. S’ils frappent au moment d’une autre marque, c’est une autre porte qui s’ouvre, sans danger.
          </p>
          <p>
            <strong>S’ils ne trouvent pas.</strong> Suivez la vague du doigt sur le dessin, au même rythme que votre main qui monte et qui descend.
          </p>
        </RuleBox>
        <Plan id="act-ii/the-hollow-brass" cle="tambour" />
        <p>
          Une seule porte peut rester ouverte, et quand on en ouvre une, celle d’avant se referme. À gauche et en face, un levier permet de rouvrir de l’autre côté. À droite, il n’y en a pas, et c’est ainsi que le troisième berger s’est retrouvé enfermé. Prévenez les joueurs, pour qu’ils pensent à laisser quelqu’un près du tambour.
        </p>
        <Choix
          titre="Où les joueurs peuvent aller"
          options={[
            {
              quoi: 'Prendre la porte de gauche',
              suite: 'Elle donne sur le boyau, un tunnel où il faut ramper. Celui qui porte une armure lourde doit l’enlever et la traîner derrière lui. Le boyau évite la Garde et son énigme, et il débouche sur une passerelle, en haut de la galerie du géant. Continuez avec « Le géant qui dort dans le mur ».'
            },
            {
              quoi: 'Prendre la porte d’en face',
              suite: 'C’est le chemin normal, et il mène à la Garde. Continuez avec « Trois cubes devant une porte ».'
            },
            {
              quoi: 'Prendre la porte de droite',
              suite: 'C’est là que le troisième berger est enfermé, et c’est lui qui tape sur le tuyau. Continuez avec « Un homme caché sous l’établi ».'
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
              suite: 'Près du couloir par où ils sont arrivés, les personnages trouvent une plaque qui tourne. Derrière, un escalier caché monte jusqu’à une grande porte, dans la falaise, au-dessus du passage étroit. Deux verrous la ferment de l’intérieur et on les tire à la main. C’est une deuxième sortie, et personne dehors ne la surveille.'
            }
          ]}
        />
      </BookSection>

      <BookSection title="Un homme caché sous l’établi">
        <p>
          La porte de droite s’ouvre sur l’atelier d’un réparateur dwemer. Un tabouret est renversé. Au fond, sur l’établi, une pince tient encore une vis, à l’endroit où son propriétaire l’a lâchée le jour où tout son peuple a disparu. Juste à côté, trois mots sont gravés dans le métal, chacun avec un petit dessin.
        </p>
        <p>
          Le réparateur a laissé une machine derrière lui, une araignée de métal grosse comme un chien, tapie dans le coin à gauche de l’entrée. On l’appelle le Veilleur. Si vous avez cinq joueurs ou plus, une deuxième est accrochée au plafond, juste au-dessus.
        </p>
        <p>
          Regardez le Bruit. S’il est à 0, l’araignée dort. S’il est à 1 ou plus, elle est réveillée et elle attaque tous ceux qui se tiennent debout. Elle laisse tranquilles ceux qui marchent à quatre pattes, parce qu’elle les prend pour des machines comme elle.
        </p>
        <p>
          Sous l’établi, un homme a cessé de taper sur son tuyau. Il a eu dix jours pour comprendre comment l’araignée choisit ses proies, et il fait de grands gestes vers le sol pour que les personnages se baissent.
        </p>
        <Plan id="act-ii/the-hollow-brass" cle="veilleur" />
        <Choix
          options={[
            {
              quoi: 'Avancer à quatre pattes jusqu’à lui',
              suite: 'Il n’y a pas de jet à faire. Si l’araignée est réveillée, elle s’approche, tâte un personnage du bout d’une patte, puis retourne dans son coin.'
            },
            {
              quoi: 'Se battre contre l’araignée',
              suite: 'Si le combat dure plus de deux tours, le Bruit monte de 1. Une fois l’araignée détruite, on trouve dedans une petite bouteille d’huile. Elle donne +2 à un jet pour ouvrir ou bloquer une machine.'
            },
            {
              quoi: 'Regarder les mots gravés sur l’établi',
              suite: 'Un apprenti dwemer s’y entraînait à écrire. Grâce aux dessins, les personnages apprennent à lire « pousse », « porte » et « retient ». Ces trois mots servent à ouvrir la porte de la Garde.'
            }
          ]}
        />

        <BookHeading>Le troisième berger veut savoir où est son ami</BookHeading>
        <p>
          Il s’appelle Tamsin si votre groupe est passé par la ville de Haltevoie, et Iddar s’il est passé par celle de Sentinelle. Avec l’argent du Thalmor, il voulait s’acheter ses propres bêtes. Il commence par regarder les oreilles des personnages, pour voir s’il y a des elfes parmi eux.
        </p>
        <p>
          « Vous êtes avec eux ? Ceux qui paient ? » Quand on lui dit que non, il se met à pleurer, et il s’excuse de pleurer. « Celui à la veste verte, je sais. J’étais derrière lui. Mais l’autre ? Il est parti par la porte d’en face. Je l’ai appelé pendant deux jours. Vous l’avez vu ? »
        </p>
        <p>
          Cet autre ami est mort dans la Garde, et le groupe l’a peut-être déjà trouvé. Laissez les joueurs décider de ce qu’ils répondent. Ensuite, le berger regarde leurs sacs et demande s’ils ont du pain.
        </p>
        <p>
          Il raconte la suite en mangeant. Après la mort du premier, ils ont fini le couloir en courant. Il fouillait cette salle pendant que son ami essayait le tambour. La porte d’en face s’est ouverte, et celle-ci s’est refermée sur lui. Depuis, il boit les gouttes qui se forment sur les tuyaux.
        </p>
        <p>
          Il connaît aussi l’escalier caché du carrefour, et il en parle dès qu’on lui demande comment sortir. « Il y a une plaque qui tourne dans la salle ronde, près du couloir. J’étais monté jusqu’en haut. Deux verrous à tirer, et j’étais dehors. » Il s’arrête de mâcher. « Mais on n’était payés qu’à la fin. Alors je suis redescendu. »
        </p>
        <Choix
          options={[
            {
              quoi: 'L’emmener avec eux',
              suite: 'Il est très faible et quelqu’un doit le soutenir pour marcher. Si les joueurs ont peur pour lui, il peut les attendre au carrefour. Au scénario 7, il racontera aux mercenaires ce que le Thalmor lui a fait.'
            },
            {
              quoi: 'Le laisser ici et promettre de revenir',
              suite: 'Il accepte si on lui laisse de l’eau, et il demande son nom à chacun pour savoir qui appeler. Sa porte se refermera dès que le groupe en ouvrira une autre. Pour revenir le chercher, il suffira de frapper le tambour au bon moment.'
            }
          ]}
        />
      </BookSection>

      <BookSection title="Trois cubes devant une porte">
        <p>
          La porte d’en face mène à la Garde, une grande salle carrée. Trois cubes de métal y sont posés sur trois socles. Au fond, une grande porte sans poignée est percée de trois trous carrés, juste à la taille des cubes.
        </p>
        <p>
          Un homme est mort au pied de cette porte, devant le trou du milieu. C’est le deuxième berger, celui que son ami a appelé pendant deux jours. Il a sur la poitrine une brûlure carrée, large comme une tête.
        </p>
        <Plan id="act-ii/the-hollow-brass" cle="garde" />
        <RuleBox title="Quel cube va dans quel trou" label="Énigme">
          <p>
            <strong>Ce que les joueurs voient.</strong> Les trois trous sont à hauteur de poitrine, et sous chacun d’eux, un mot est gravé en dwemer. Les cubes se ressemblent, et il faut les toucher pour voir la différence.
          </p>
          <p>
            <strong>Les cubes.</strong> Le premier est aussi lourd qu’un homme. Le deuxième est un aimant, et les épées viennent se coller dessus. Le troisième souffle de la vapeur brûlante.
          </p>
          <p>
            <strong>Les mots.</strong> De gauche à droite, on lit « pousse », « porte » et « retient ». Les personnages peuvent les lire s’ils ont regardé l’établi du Veilleur, ou s’ils réussissent un jet de Savoir (Dwemers) DD 12. Précisez que « porte » veut dire ici « soutient », comme quand on porte un sac.
          </p>
          <p>
            <strong>Comment ça marche.</strong> Chaque mot dit ce que le cube doit faire une fois dans le trou.
          </p>
          <p>
            <strong>La solution.</strong> À gauche va le cube à vapeur, parce que la vapeur pousse. Au milieu va le cube lourd, qui appuie sur un pilier et soutient la porte. À droite va l’aimant, parce qu’il retient le métal. On entend un déclic chaque fois qu’un cube est à sa place, et au troisième, la porte se lève et reste ouverte.
          </p>
          <p>
            <strong>S’ils se trompent.</strong> La porte recrache le cube. La personne qui est devant reçoit 1d6 dégâts et le Bruit monte de 1. Un bras de métal descend du plafond, ramasse le cube et le repose sur son socle, et ils peuvent recommencer.
          </p>
          <p>
            <strong>S’ils ne trouvent pas.</strong> Proposez-leur de regarder au fond des trous. À gauche, on voit le bout d’un tuyau. Au milieu, on voit le haut d’un pilier. À droite, de la poussière de fer est restée collée. S’ils hésitent encore, rappelez-leur la brûlure du mort. Il avait mis le cube à vapeur dans le trou du milieu, et la porte le lui a renvoyé.
          </p>
        </RuleBox>
        <Plan id="act-ii/the-hollow-brass" cle="cubes" />
        <p>
          Demandez aux joueurs comment ils portent les cubes. Celui à vapeur brûle les mains et inflige 2 dégâts, sauf si on le tient avec un tissu mouillé. Il faut être deux pour soulever le cube lourd. L’aimant attrape l’arme de celui qui le porte, et il ne la lâche plus tant qu’on ne l’a pas mis dans son trou.
        </p>
        <Choix
          titre="Si les joueurs en ont assez de chercher"
          options={[
            {
              quoi: 'Soulever la porte avec une barre',
              test: 'Athlétisme DD 15',
              prix: 'Bruit +1',
              suite: 'La porte monte juste assez pour qu’on se glisse dessous, et on la cale avec ce qu’on trouve.',
              rate: 'la barre se tord et la porte retombe.'
            },
            {
              quoi: 'Faire le tour par le boyau',
              suite: 'Les personnages retournent au carrefour et prennent la porte de gauche.'
            }
          ]}
        />
      </BookSection>

      <BookSection title="Le géant qui dort dans le mur">
        <p>
          Il ne reste plus qu’une salle avant l’atelier, une galerie si longue qu’il faut deux tours pour la traverser en courant. Les Dwemers y ont laissé un gardien. C’est un centurion, un guerrier de métal haut comme deux hommes, debout dans un creux du mur, le premier à gauche. Trois gros tuyaux lui envoient la vapeur qui le fait bouger.
        </p>
        <p>
          Si les personnages viennent de la Garde, ils entrent par le sol. S’ils viennent du boyau, ils arrivent quatre mètres plus haut, sur une passerelle de métal qui longe tout le mur de gauche. Une échelle permet d’en descendre à l’autre bout.
        </p>
        <p>
          Au milieu de la salle, un lourd portail en fer pend au plafond, sous le niveau de la passerelle. Une chaîne le retient, accrochée au mur de droite juste après lui. Si on la décroche, il tombe.
        </p>
        <p>
          La porte de l’atelier est tout au fond, près de l’échelle. Elle ne fait qu’un mètre cinquante de haut et elle s’ouvre dès qu’on s’approche. Dites tout de suite aux joueurs que le géant est trop grand pour y passer, afin qu’ils sachent où courir.
        </p>
        <Plan id="act-ii/the-hollow-brass" cle="galerie" />
        <p>
          Regardez maintenant le Bruit. À 0 ou 1, le centurion dort. À 2, il est réveillé. À 3, ils sont deux.
        </p>

        <BookHeading>Si le centurion dort encore</BookHeading>
        <p>
          Un filet de vapeur sort de son casque à intervalles réguliers, et tout le reste est immobile. Le groupe peut passer devant lui en silence. Prévenez les joueurs qu’il se réveillera si quelqu’un court ou allume une lumière vive.
        </p>
        <Choix
          options={[
            {
              quoi: 'Passer tout doucement',
              test: 'Furtivité DD 13, tout le groupe',
              suite: 'Le jet est le même par le sol et par la passerelle, et il suffit que la moitié du groupe réussisse. La tête du géant tourne pour les suivre, puis elle revient à sa place. Il faudra refaire ce jet au retour.',
              rate: 'le centurion se réveille et sort de son creux. Les personnages qui avaient réussi leur jet agissent avant lui.'
            }
          ]}
        />

        <BookHeading>Si le centurion est réveillé</BookHeading>
        <p>
          Il chasse tous ceux qu’il voit, sans colère et sans se presser. On peut le battre, mais il est très solide, et il vaut mieux le ralentir et courir vers la petite porte. En levant le bras, il attrape aussi ceux qui s’arrêtent sur la passerelle.
        </p>
        <Choix
          options={[
            {
              quoi: 'Couper un de ses tuyaux',
              test: 'Crochetage ou Athlétisme DD 13',
              suite: 'La vapeur s’échappe et il perd son prochain tour. Il a trois tuyaux, donc on peut le faire trois fois.',
              rate: 'le tuyau tient bon. Si le jet est raté de moins de 5 points, il est coupé quand même, mais la vapeur brûle le personnage et lui inflige 1d6 dégâts.'
            },
            {
              quoi: 'Lui faire tomber le portail dessus',
              prix: 'Le chemin du retour',
              suite: 'Il faut être deux. Un personnage attire le géant sous le portail, et l’autre décroche la chaîne au bon moment. Le centurion reçoit 2d6 dégâts et reste coincé pendant deux tours. Mais le portail coupe la salle en deux, et le groupe devra rentrer par la passerelle et le boyau.'
            },
            {
              quoi: 'Courir jusqu’à la petite porte',
              suite: 'Il faut deux tours. Par le sol, le géant attaque un personnage à chaque tour. Par la passerelle, il n’attrape que ceux qui s’arrêtent. Une fois dans l’atelier, plus rien ne peut suivre le groupe.'
            }
          ]}
        />
        <Autrement titre="Si le Bruit monte à 3 pendant qu’ils sont dans la galerie">
          <p>
            Des pas très lourds résonnent dans un tunnel, au fond à droite. Le second centurion arrive, et le groupe a deux tours pour passer la petite porte avant qu’il soit là. Celui-là n’a pas de tuyaux à couper, et il est trop loin du portail.
          </p>
        </Autrement>
        <Autrement titre="Si le Bruit était déjà à 3 avant d’arriver ici">
          <p>
            Depuis la Garde, on entend déjà les deux centurions qui vont et viennent derrière la porte. Conseillez aux joueurs de passer par le boyau. Sur la passerelle, un personnage peut courir en faisant du bruit pour attirer les géants à l’autre bout. Tant qu’il ne s’arrête pas, il ne risque rien. Les autres en profitent pour passer la petite porte, et il les rejoint en courant.
          </p>
        </Autrement>
      </BookSection>

      <BookSection title="Un navire sans mât ni voile">
        <p>
          Voici la salle pour laquelle ils ont fait tout ce chemin. Lisez lentement.
        </p>
        <ALire>
          <p>
            Vous passez la petite porte pliés en deux, et quand vous vous redressez, le plafond a disparu dans le noir. Devant vous, sur des tréteaux, il y a un navire de métal grand comme une auberge. Il n’a ni mât, ni voile. Autour de lui, les outils sont rangés par taille. Sur un établi, quelqu’un a laissé une tasse.
          </p>
          <p>
            Trois sphères pendent au-dessus de la coque, au bout de grands bras de cuivre. Et contre le mur du fond, un petit cristal bleu s’allume, s’éteint et s’allume encore. Trois éclats, puis le noir. C’est le rythme de la chanson que vous entendez depuis le puits.
          </p>
        </ALire>
        <p>
          Laissez les joueurs se promener. Ils voudront toucher la coque et regarder dans la tasse, où il reste un rond brun et sec, comme du vieux thé. Aucune machine n’entre ici, et si le groupe se repose dix minutes, chaque personnage récupère 1d6 de Santé et 2 de Magie.
        </p>
        <Plan id="act-ii/the-hollow-brass" cle="atelier" />

        <BookHeading>Le journal des constructeurs</BookHeading>
        <p>
          Devant la coque, un livre aux pages de métal est ouvert sur un pupitre. Les Dwemers qui construisaient le navire y notaient leur travail, et les personnages peuvent le prendre tout de suite.
        </p>
        <p>
          On comprend ses dessins sans savoir lire. Le premier montre deux ronds l’un devant l’autre, au-dessus d’un navire. Sur le deuxième, un petit cristal est enfoncé dans une serrure. Sur le troisième, un énorme cristal est installé au milieu de la coque.
        </p>
        <p>
          Une phrase accompagne chaque dessin. Le groupe peut les lire sans jet si un personnage connaît les Dwemers, ou s’il a reçu la notice de Celinne ou le relevé de Nahla. Sinon, les dessins disent la même chose, et quelqu’un leur lira les phrases à la fin du scénario 7.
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
              suite: 'Le personnage comprend qu’il manque deux cristaux à ce navire, un petit pour la clé et un énorme pour le faire voler. Au scénario 8, il aura +2 pour convaincre un savant d’aider le groupe.',
              rate: 'il emporte les bonnes pages, mais il a tout compris de travers. Un savant le corrigera plus tard.'
            }
          ]}
        />

        <BookHeading>La tablette enfermée sous les sphères</BookHeading>
        <p>
          À côté du journal, une tablette de métal est enfermée dans un cadre. Les plans du navire y sont gravés, avec la route à suivre pour rejoindre Masser, et c’est surtout elle que le Thalmor veut récupérer. Pour ouvrir le cadre, il faut se servir des trois sphères qui pendent au-dessus du navire.
        </p>
        <RuleBox title="Les trois sphères de cuivre" label="Énigme">
          <p>
            <strong>Ce que les joueurs voient.</strong> La grosse sphère du centre représente Nirn, le monde où vivent les personnages. Les deux autres sont les lunes, et chacune tourne autour de Nirn sur un rail rond. Secunda, la petite, est sur le rail le plus proche. Masser, la grande, est sur le plus éloigné. Dites clairement aux joueurs laquelle est laquelle.
          </p>
          <p>
            <strong>Comment ça marche.</strong> En montant sur les tréteaux, on peut pousser les lunes à la main. Le cadre s’ouvre quand elles sont placées comme le jour du départ, l’une devant l’autre. C’est ce que Yara a montré aux personnages dans le ciel, la veille au soir.
          </p>
          <p>
            <strong>La solution.</strong> On pousse Masser vers la droite, jusqu’à une petite butée qui l’arrête. On fait la même chose avec Secunda, du même côté. Secunda se trouve alors juste entre Nirn et Masser, sur une ligne droite. Le cadre s’ouvre, et une aiguille de cuivre s’arrête sur un point de Masser, là où le navire devait se poser.
          </p>
          <p>
            <strong>S’ils se trompent.</strong> Il ne se passe rien, et ils peuvent essayer autant de fois qu’ils veulent. S’ils alignent bien les deux lunes, mais ailleurs que sur les butées, le cadre tremble sans s’ouvrir. Dites-leur qu’ils y sont presque.
          </p>
          <p>
            <strong>S’ils ne trouvent pas.</strong> Rappelez-leur le premier dessin du journal, et posez à côté celui que vous avez fait la veille. Faites-leur ensuite remarquer que chaque rail a une butée, et que les deux sont du même côté.
          </p>
          <p>
            <strong>Si l’un d’eux est un Khajiit.</strong> Les Khajiits sont un peuple d’hommes-chats, et l’apparence qu’ils auront une fois adultes dépend des lunes sous lesquelles ils sont nés. Ce personnage lit la position des sphères au premier coup d’œil. Donnez-lui la solution et laissez-le l’expliquer aux autres.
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

      <BookSection title="Le cristal qui fait vivre la ruine">
        <p>
          Il reste le petit cristal, au fond de l’atelier, posé dans un support de métal à sa mesure. Il est froid quand on approche la main, et il vibre. Juste en dessous, il y a cinq petites barres de métal et un maillet, comme à l’entrée de la ruine. Montrez-les bien aux joueurs.
        </p>
        <p>
          Prévenez-les aussi avant que quelqu’un l’attrape. C’est ce cristal qui fait marcher toute la ruine, et elle réagira si on l’arrache, même si on pose un caillou à la place. Conseillez-leur de prendre d’abord la tablette, car ils n’auront peut-être plus le temps après. Puis laissez-les discuter.
        </p>
        <Choix
          titre="Ce que les joueurs peuvent faire du cristal"
          options={[
            {
              quoi: 'Éteindre la ruine avant de le prendre',
              suite: 'Il faut résoudre une dernière énigme, « La chanson à l’envers ». Le groupe prend ensuite le cristal sans danger. Mais les pièges s’arrêtent pour toujours, et ils ne serviront plus contre les mercenaires.'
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
            <strong>Ce que les joueurs voient.</strong> Dans le journal, une page montre deux suites de barres. La première est la chanson de l’entrée, la longue, la courte, puis celle du milieu, avec une porte dessinée à côté. La deuxième est la même, écrite à l’envers, et à côté, un géant de métal est couché par terre.
          </p>
          <p>
            <strong>Comment ça marche.</strong> À l’entrée, la chanson a mis la porte en marche. Jouée à l’envers sur les petites barres, sous le cristal, elle arrête les machines.
          </p>
          <p>
            <strong>La solution.</strong> On frappe la barre du milieu, puis la plus courte, puis la plus longue. Ensuite, on attend deux respirations sans rien toucher.
          </p>
          <p>
            <strong>S’ils se trompent.</strong> Un jet de vapeur inflige 2 dégâts à celui qui joue et le Bruit monte de 1. Ils peuvent recommencer.
          </p>
          <p>
            <strong>S’ils ne trouvent pas.</strong> Montrez-leur la page du journal. Demandez-leur ensuite ce qui a pu arriver au géant couché.
          </p>
        </RuleBox>
        <Plan id="act-ii/the-hollow-brass" cle="berceuse" />
        <p>
          Si les joueurs réussissent, les murs cessent de fredonner. L’araignée, les géants et les lames s’arrêtent, et toutes les portes s’ouvrent. Décrivez ce silence, le premier sous cette montagne depuis la disparition des Dwemers, et attendez qu’un joueur parle avant de reprendre.
        </p>
        <Autrement titre="Si le groupe veut dormir dans la ruine éteinte">
          <p>
            C’est possible s’il lui reste au moins 1 point d’Avance. La nuit est tranquille, mais elle coûte 1 point d’Avance, et il y aura peut-être un mercenaire de plus. Les mercenaires arrivent le soir et campent sur le chemin sans oser descendre, et le scénario 7 commencera au matin. Si l’Avance est à 0, les personnages entendent déjà du monde là-haut et ils n’arrivent pas à dormir.
          </p>
        </Autrement>

        <BookHeading>La fuite avec le cristal</BookHeading>
        <p>
          Dès que quelqu’un arrache le cristal, la chanson devient un hurlement et les outils tombent des établis. Dans la galerie, les deux centurions sont debout. L’un d’eux s’est agenouillé devant la petite porte et il y a passé le bras jusqu’à l’épaule, si bien qu’on ne peut plus sortir par là.
        </p>
        <p>
          Les joueurs vont croire qu’ils sont coincés, alors montrez-leur tout de suite les échelons fixés au-dessus de la petite porte. Ils montent jusqu’à une trappe qui s’ouvre sur la passerelle de la galerie.
        </p>
        <p>
          La course dure deux tours, avec les géants qui marchent juste en dessous et lèvent les bras pour attraper les personnages. À mi-chemin, un poing de métal frappe la passerelle par-dessous et la tord. Chacun fait un jet d’Athlétisme DD 12. Celui qui rate tombe à genoux et un centurion l’attaque une fois, puis il se relève et repart.
        </p>
        <p>
          Au bout, il reste à ramper dans le boyau jusqu’au carrefour. Cette fois, on n’a plus le temps de traîner une armure lourde derrière soi, et ceux qui en portent une doivent l’abandonner.
        </p>
        <p>
          La secousse a ouvert les trois portes du carrefour, et elles ne se refermeront plus. L’araignée est réveillée, mais elle reste dans sa salle. Si le groupe repart par le couloir aux dalles, il devra encore enjamber les rangées 3, 6, 11 et 14.
        </p>
        <Autrement titre="Si le groupe avait détruit le premier centurion">
          <p>
            Seul le second se réveille. Jouez la même fuite, c’est lui qui bloque la petite porte et qui frappe la passerelle.
          </p>
        </Autrement>
        <Autrement titre="Si un centurion les attend alors qu’ils n’ont pas pris le cristal">
          <p>
            Il s’est réveillé à cause du Bruit, et il garde la galerie. Les personnages peuvent passer eux aussi par la trappe, la passerelle et le boyau. Il n’y a pas de jet à faire tant que personne ne s’arrête en route.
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

      <BookSection title="Un frère attend à la sortie">
        <p>
          Voilà le groupe de retour au carrefour. S’il avait promis au troisième berger de revenir, rappelez-le aux joueurs avant qu’ils s’en aillent.
        </p>
        <p>
          Pendant ce temps, les mercenaires sont arrivés. Ils se sont postés à l’ouest du plateau, là où le seul sentier passe entre les deux murs de roche, et ils ne se montrent pas encore. Demandez aux joueurs par où ils veulent sortir.
        </p>
        <Plan id="act-ii/the-hollow-brass" cle="plateau" />
        <Choix
          titre="Par où sortir"
          options={[
            {
              quoi: 'Remonter par le puits',
              suite: 'Parlez-leur de la corde bleue de Yara. S’ils l’ont payée pour monter la garde, la corde est par terre au fond du puits, et ils savent qu’on les attend là-haut. S’ils ne l’ont pas payée, la corde pend toujours, et ça ne prouve rien.'
            },
            {
              quoi: 'Prendre l’escalier caché du carrefour',
              suite: 'Si le troisième berger est avec eux, il leur montre la plaque qui tourne. Sinon, il faut la chercher pendant une heure. L’escalier monte à la grande porte de la falaise. Les mercenaires la croient condamnée, donc personne ne la surveille.'
            },
            {
              quoi: 'Attendre les mercenaires en bas',
              suite: 'C’est une bonne idée si la ruine marche encore. Le levier du couloir, par exemple, remet les lames en marche au bon moment.'
            }
          ]}
        />
        <p>
          Lisez ce texte quand le groupe sort.
        </p>
        <ALire>
          <p>
            L’air froid vous pique les yeux et le ciel paraît immense après toutes ces heures sous terre. Le plateau est vide. Le vent est revenu, et il pousse quelques cailloux devant lui.
          </p>
          <p>
            L’un d’eux vous touche la botte. Il ne venait pas du vent. Un homme en bonnet de laine est couché derrière un rocher, et il vous fait signe de vous baisser. Il vous compte du doigt, il recommence, puis il se penche pour regarder derrière vous s’il ne vient pas encore quelqu’un.
          </p>
        </ALire>
        <p>
          Cet homme est un berger du col voisin. Depuis dix jours, il grimpe jusqu’ici tous les soirs par une paroi que lui seul connaît, il se couche derrière ce rocher et il regarde le puits, sans trouver le courage d’y descendre. L’homme à la veste verte était son frère, et il ne sait pas encore qu’il est mort.
        </p>
        <p>
          « Il y en avait un avec une veste verte. Trop grande. C’est la mienne, je la lui ai prêtée parce qu’il aurait froid, là-dessous. » Il s’essuie le nez. « C’est mon frère. Vous l’avez vu ? »
        </p>
        <Choix
          options={[
            {
              quoi: 'Lui dire la vérité',
              suite: 'Il demande si son frère a souffert, et il écoute la réponse jusqu’au bout. Puis il les remercie. « Il y a des gens armés, là où le chemin se resserre. Je crois que c’est vous qu’ils attendent. » Au scénario 7, le groupe est prévenu, et le jet de Perception pour voir l’embuscade passe de DD 15 à DD 12. Le berger les suivra aussi depuis les hauteurs et il les aidera une fois.'
            },
            {
              quoi: 'Mentir ou ne rien dire',
              suite: 'Il comprend en voyant leurs visages. Il jette un coup d’œil vers le sentier, où attendent les mercenaires, puis il s’en va dans les rochers sans rien leur dire. Au scénario 7, il fera tout pour gêner leur fuite.'
            }
          ]}
        />
        <p>
          Si le troisième berger est avec le groupe, il raconte tout lui-même et on ne peut plus mentir. Les deux hommes se serrent longtemps dans les bras. Le rescapé est trop faible pour repartir par la paroi, alors il reste avec les personnages jusqu’à la vallée.
        </p>
        <p>
          S’il est encore sous son établi, le groupe doit le dire, et les gens du col iront le chercher. Si personne n’en parle, il mourra de faim.
        </p>
        <p>
          Les joueurs demanderont sûrement à passer eux aussi par la paroi. Le berger au bonnet regarde leurs sacs et secoue la tête. « On s’y tient par le bout des doigts. Avec ça sur le dos, vous tombez. »
        </p>
        <Autrement titre="Si le groupe est resté en bas pour attendre les mercenaires">
          <p>
            Le berger au bonnet se penche au-dessus du puits et pose sa question tout bas. La suite ne change pas.
          </p>
        </Autrement>
        <Autrement titre="Si un berger est mort au col à cause du groupe">
          <p>
            Ça a pu arriver au scénario 5, et les gens du col leur en veulent. Personne ne les attend dehors et personne ne les prévient de l’embuscade. S’ils laissent le troisième berger en bas, on n’ira pas le chercher.
          </p>
        </Autrement>

        <BookHeading>À quoi servait ce navire</BookHeading>
        <p>
          Avant de finir la séance, il faut que les joueurs disent eux-mêmes ce qu’ils ont découvert, et l’un des deux bergers va le leur demander.
        </p>
        <p>
          Si le troisième berger est là, il veut voir pour quoi on l’a envoyé en bas. On lui montre la tablette, ou le journal si le groupe n’a pas la tablette, et il tient l’objet du bout des doigts, de peur de l’abîmer. Laissez les joueurs lui expliquer les dessins.
        </p>
        <p>
          « Alors ils voulaient aller sur la lune. Et les elfes aussi. » Il leur rend l’objet. « Nous, ils nous ont envoyés en bas juste pour voir où étaient les pièges. Vous croyez qu’ils vont vous laisser rentrer avec ça ? »
        </p>
        <p>
          S’il n’est pas là, c’est le berger au bonnet qui montre leur sac du menton. « C’est pour ça que mon frère est mort ? Qu’est-ce qu’il y a dessus ? »
        </p>
        <p>
          À la fin de cette conversation, tout le monde doit savoir que le Thalmor veut aller sur Masser, et que le petit cristal est la clé d’une machine qui se trouve là-haut. Il faut aussi qu’ils aient retenu qu’un navire comme celui-là ne vole pas sans une pierre bien plus grosse, car ils la chercheront à l’acte III.
        </p>
        <p>
          Les personnages doivent maintenant rapporter tout cela à la personne qui les aide en ville depuis le scénario 4. S’ils sont dehors, ils se mettent en marche vers le sentier. S’ils sont restés en bas, ils éteignent leurs lampes et attendent dans le noir. Arrêtez la partie ici. Le scénario 7 reprend à cet instant.
        </p>
      </BookSection>

      <BookSection title="Ce qu’il faut noter pour la suite">
        <p>
          Chaque personnage gagne +1 dans une compétence dont il s’est servi ce soir. Notez aussi l’Avance qui reste au groupe.
        </p>
        <p>
          Le groupe a toujours le journal. Même si la fuite s’est très mal passée, quelqu’un le retrouve au fond de son sac, et il servira à l’acte III.
        </p>
        <p>
          Cochez ensuite ce qui s’est passé à votre table. Le troisième berger y est appelé « le survivant ».
        </p>
        <Bilan
          lignes={[
            { fait: 'Le groupe a la tablette entière.', change: 'Il a les plans du navire et la route de Masser. Les mercenaires sont payés pour la lui prendre.', quand: 'Scénarios 7 à 10' },
            { fait: 'La tablette a perdu un coin.', change: 'Il manque un bout de la route. Un savant aura plus de mal à la calculer, et il faudra une carte du ciel.', quand: 'Scénarios 10 et 11' },
            { fait: 'Le groupe a éteint la ruine et pris le cristal.', change: 'Il a la clé de la machine de la lune. Les pièges ne marchent plus.', quand: 'Scénario 7' },
            { fait: 'Le groupe a arraché le cristal.', change: 'Il a la clé de la machine de la lune. Les pièges marchent jusqu’à l’aube, et le levier du couloir peut remettre les lames en marche.', quand: 'Scénario 7' },
            { fait: 'Le groupe a laissé le cristal.', change: 'Les mercenaires descendent le chercher. Il faudra le leur reprendre.', quand: 'Scénario 7' },
            { fait: 'Une porte du carrefour a été forcée.', change: 'Elle ne se referme plus, et les mercenaires y passent sans effort.', quand: 'Scénario 7' },
            { fait: 'Yara a été payée pour monter la garde.', change: 'Sa corde coupée prévient le groupe. Si l’Avance était à 0 à l’arrivée au puits, les mercenaires ont attrapé Yara. Sinon, elle a eu le temps de se cacher en haut de l’éboulis, une pente de cailloux près du sentier.', quand: 'Scénario 7' },
            { fait: 'Le survivant, Tamsin ou Iddar, est sorti avec le groupe.', change: 'Il raconte au capitaine des mercenaires ce que le Thalmor fait des gens qu’il paie. +2 pour convaincre ce capitaine.', quand: 'Scénario 7' },
            { fait: 'Le groupe a dit la vérité au berger au bonnet.', change: 'Il les suit par les hauteurs pour les aider. Si le groupe avait promis aux gens du col, au scénario 5, de chercher les trois bergers, il a tenu parole.', quand: 'Scénario 7' },
            { fait: 'Le groupe a menti au berger au bonnet, ou un berger est mort au col au scénario 5.', change: 'Si les personnages s’enfuient par l’éboulis, on leur fera tomber des pierres dessus.', quand: 'Scénario 7' },
            { fait: 'Un personnage a compris qu’il manque deux cristaux au navire.', change: '+2 pour convaincre un savant d’aider le groupe.', quand: 'Scénario 8' }
          ]}
        />
      </BookSection>
    </ScenarioPage>
  )
}
