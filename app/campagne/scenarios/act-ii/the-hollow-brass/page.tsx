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

export const metadata: Metadata = { title: 'Au cœur de l’Airain creux' }

export default function Page() {
  return (
    <ScenarioPage id="act-ii/the-hollow-brass">
      <BookSection title="L’essentiel">
        <p>
          Les personnages arrivent devant l’Airain creux, une ruine enterrée dans la montagne. Elle a été construite par les
          Dwemers, un peuple d’ingénieurs disparu depuis des milliers d’années, et ses machines marchent encore. Le groupe est
          ici grâce au dossier qu’Ammar al-Rihad, le prisonnier de Fort Brisegrès, avait volé au Thalmor. La deuxième feuille donnait la position de la ruine à partir de la borne sept, une vieille borne de pierre que le groupe a localisée au scénario 5. Le Thalmor, c’est-à-dire les Hauts-Elfes qui le
          poursuivent depuis le début, veut piller cet endroit lui aussi, et ses mercenaires sont en route.
        </p>
        <p>
          Les joueurs doivent atteindre la dernière salle avant ces mercenaires et en rapporter trois choses : une tablette de
          métal où sont gravés les plans d’un vaisseau, le journal de ceux qui le construisaient et un petit cristal bleu
          appelé fragment d’éthérium. Pour y arriver, ils devront ouvrir des portes sans serrure, traverser un couloir piégé
          et passer devant un automate géant.
        </p>
        <p>
          Tout le scénario repose sur un choix qui revient dans chaque salle : les joueurs peuvent prendre le temps de comprendre le mécanisme et passer sans danger, ou forcer le passage en faisant du bruit. Ce bruit réveille peu à peu les machines que le
          groupe rencontrera au fond. À la fin, les personnages ressortent avec leur butin, et les mercenaires les attendent
          dehors. C’est ce que raconte le scénario 7.
        </p>
      </BookSection>

      <BookSection title="Le peuple disparu sous la montagne">
        <p>
          Il y a très longtemps, des ingénieurs dwemers se sont installés sous cette montagne pour y construire un vaisseau. Ils
          voulaient quitter Nirn, le monde où vivent les personnages, et rejoindre Masser, la plus grande de ses deux lunes.
          Ils savaient qu’une machine plus vieille qu’eux y dormait, et ils avaient taillé un cristal à la forme de sa serrure.
          Ce cristal est le fragment d’éthérium. L’éthérium est une pierre très rare, chargée de magie, et ce petit morceau suffit à chauffer l’eau et la vapeur qui font tourner toute la ruine. Un
          jour, les Dwemers ont disparu d’un seul coup, et tout est resté en place.
        </p>
        <p>
          Le Thalmor cherche la tablette parce qu’elle donne la route de Masser, et le cristal parce qu’il ouvre la machine qui
          se trouve là-haut. L’archimage Vaelion Sul, l’elfe qui a signé la troisième feuille du dossier, a besoin des deux.
          Vous seul le savez pour l’instant. Les joueurs comprendront ici que le Thalmor veut aller sur la lune, et ils n’apprendront pourquoi
          qu’à l’acte III.
        </p>
        <p>
          Comme il se méfiait des pièges, le Thalmor a d’abord envoyé trois bergers de la région, engagés comme guides contre la promesse d’une belle somme, pour voir ce qui leur arriverait. Ils sont descendus il y a une dizaine de jours et aucun n’est remonté. Depuis, le Thalmor attendait de leurs nouvelles et la date prévue pour l’expédition. Vaelor, l’agent qui l’organise, a refusé d’envoyer d’ici là d’autres hommes à la mort, et c’est pourquoi personne n’a touché à la ruine.
        </p>
        <p>
          Le premier des trois bergers est mort dans le couloir piégé. Le deuxième est mort devant une porte, un peu plus loin. Le troisième est
          encore vivant, enfermé dans une salle dont il ne peut pas ouvrir la porte. Les personnages vont trouver les trois l’un
          après l’autre, et ce que ces hommes ont laissé derrière eux les aidera à résoudre les énigmes.
        </p>
        <p>
          C’est le grand donjon de la campagne, alors prévoyez du papier pour que les joueurs puissent dessiner ce qu’ils voient. Vous trouverez aussi, un peu plus bas, une feuille qui représente les quatre premières énigmes, avec une version sans les solutions à poser sur la table. Aucune énigme ne peut bloquer la partie. Pour chacune, vous trouverez ce que l’on voit en entrant, la
          solution, les indices à donner si les joueurs hésitent, puis ce qui arrive quand on se trompe ou quand on force.
        </p>

        <BookHeading>La route des profondeurs</BookHeading>
        <p>
          Voici le trajet complet, que vous pouvez suivre sur le plan. L’entrée est au sud et l’atelier du vaisseau est au nord.
          On descend par un puits de trente mètres (1). En bas se trouve une petite salle ronde, le Seuil (2), fermée par la
          porte aux cinq barres. Derrière cette porte, un couloir piégé (3) file vers le nord et débouche sur un carrefour rond
          (4).
        </p>
        <p>
          Trois portes partent du carrefour. Celle de gauche, à l’ouest, donne sur un boyau d’entretien où l’on rampe (5). Celle
          de droite, à l’est, donne sur la salle du Veilleur (6), un cul-de-sac où se cache le guide survivant. Celle d’en face,
          au nord, mène à la salle de la Garde (7) et à la porte aux trois cubes.
        </p>
        <p>
          Au-delà de la Garde s’étend la galerie des géants (8), une longue salle où dort un automate. Le boyau contourne la
          Garde et arrive dans cette même galerie, mais en hauteur, sur une passerelle (9). Au bout de la galerie, une porte très
          basse ouvre sur l’atelier (10).
        </p>
        <p>
          Il existe enfin une seconde sortie, que les joueurs ne connaissent pas au départ. Un escalier caché (11) part du
          carrefour et monte jusqu’à la grande porte (12), une arche taillée dans la falaise au-dessus du plateau. Elle ne
          s’ouvre que de l’intérieur.
        </p>
      </BookSection>

      <BookSection title="Le dernier bivouac avant le puits">
        <p>
          La ruine est à deux jours de marche de la ville que le groupe vient de quitter, Haltevoie ou Sentinelle selon votre partie. Parti avant l’aube, le groupe a passé la borne sept vers midi. Il faut encore une bonne journée de montée depuis cette borne, et il en a fait la moitié quand il s’arrête pour la nuit, sur le vieux chemin des mines. Il atteindra le puits le lendemain vers midi. Commencez la séance autour de ce feu,
          parce que la soirée permet de présenter la guide, de faire le point sur les préparatifs et de glisser l’indice de la
          dernière énigme.
        </p>
        <p>
          La guide s’appelle <Pnj slug="guide-yara-stonepath">Yara Stonepath</Pnj>. C’est la personne que leur contact en ville
          leur a conseillée. Cette Rougegarde, c’est-à-dire une femme du peuple de Lenclume, a une cinquantaine d’années. Petite et sèche, elle fait passer des gens dans ces
          montagnes depuis qu’elle est adulte. Elle parle si peu que les joueurs croiront peut-être qu’elle leur en veut. En réalité, elle pense aux trois bergers que le Thalmor a envoyés dans la ruine et qui n’en sont jamais remontés. Le Thalmor lui avait proposé ce travail avant eux. Elle a refusé, parce que ces
          étrangers lui faisaient peur, puis elle a appris que d’autres avaient accepté et elle ne les a pas prévenus. Si on
          lui demande ce qui la tracasse, elle finit par le raconter.
        </p>
        <p>
          Cette nuit-là, les deux lunes de Nirn se lèvent ensemble. Masser est énorme et rouge, Secunda est petite et pâle, et la
          petite passe juste devant la grande. Yara les montre du menton. « Regardez ça. Secunda est pile devant Masser. On
          dirait qu’il n’y en a plus qu’une. Les bêtes dorment mal, ces nuits-là. » Si quelqu’un demande pourquoi, elle hausse
          les épaules. « Je n’en sais rien. Ma mère rentrait les chèvres, alors je les rentrais aussi. »
        </p>
        <p>
          Dessinez les deux ronds l’un devant l’autre sur une feuille et laissez-la sur la table. Dans l’atelier, au fond de la
          ruine, les joueurs auront à reproduire exactement ce ciel.
        </p>

        <BookHeading>Des traces au bord du plateau</BookHeading>
        <p>
          Avant d’arriver au puits, regardez où en est l’Avance. C’est le nombre de jours que le groupe a gagnés sur les gens du
          Thalmor, compté au scénario 5. Vous la lirez deux fois. Sa valeur à l’arrivée au puits dit ce que le groupe voit sur le plateau et ce qui arrivera à Yara. Sa valeur à la sortie, qui aura baissé si l’on a dormi dans la ruine, dit combien de mercenaires attendent dehors.
        </p>
        <p>
          À 2 ou plus, la montagne est vide. Mais l’agent Vaelor, qu’il ne faut pas confondre avec l’archimage Vaelion Sul, s’est aperçu que le
          groupe avait quitté la ville. Il a aussitôt envoyé derrière lui les mercenaires qui étaient prêts à partir. Ils ne sont que trois, et ils arriveront en fin de journée, pendant que les personnages explorent. À 1, le groupe voit déjà des feux de camp dans la
          vallée, et il y aura un adversaire de plus.
        </p>
        <p>
          À 0 ou moins, des cordes toutes neuves pendent au bord du puits. Des éclaireurs les ont posées, puis ils ont entendu
          venir le groupe et se sont cachés sur la crête. Ils le regardent descendre sans se montrer, car cela les arrange que
          d’autres prennent les risques à leur place. Il leur suffira de les attendre à la sortie. Un joueur qui examine les
          cordes comprend qu’elles sont là depuis moins d’une journée.
        </p>

        <BookHeading>Des cadeaux au fond des sacs</BookHeading>
        <p>
          Ressortez ensuite ce que les personnages ont obtenu au scénario 5. La tige d’airain que le fermier Odran avait trouvée
          dans un ravin sert de levier et donne +2 à un test sur un mécanisme. Leur contact leur a aussi fait un cadeau, et il
          dépend de la ville. À Haltevoie, l’archiviste Celinne Fairmont leur a traduit une notice dwemer, qui donne +2 à un test de Savoir. À Sentinelle, le courtier Salim Jarin leur a fourni des mules et des cordes, si bien que le voyage s’est fait sans aucun test. Si ce
          contact a été arrêté, la libraire Nahla l’a remplacé et leur a prêté un relevé de mines, qui donne lui aussi +2 à un
          test de Savoir. Chacun de ces bonus ne sert qu’une fois.
        </p>
        <p>
          Demandez-vous enfin s’ils savent par où entrer. S’ils ont entendu parler du « puits d’admission » en ville, au scénario
          4, ils ont emporté ce qu’il fallait et ils ont +2 au test de descente. S’ils n’en ont jamais entendu parler, Yara les
          conduit d’abord à la grande porte, dans la falaise au nord du plateau, parce que c’est la seule entrée que l’on voie de
          loin. Elle n’a ni poignée ni serrure et rien ne la fait bouger du dehors. Ils perdent une heure avant de remarquer le puits, en contrebas. Cette heure ne change pas l’Avance, qui se compte en jours, mais les joueurs auront vu la grande porte et ils la reconnaîtront s’ils ressortent par là. Dans ce cas, racontez ce détour entre les deux paragraphes du texte à lire qui ouvre la section suivante.
        </p>
        <RuleBox title="Le Bruit dans la ruine" label="Règle">
          <p>
          Le Bruit est un compteur qui mesure à quel point les machines ont remarqué les intrus. Posez un dé devant vous pour le tenir à jour et commencez à 0. Le Bruit augmente de 1 quand une énigme est ratée, quand on force une porte ou quand un combat dure
            plus de deux tours. Une même salle ne peut le faire monter qu’une seule fois : dans la suite du texte, chaque fois
            qu’il est écrit que le Bruit augmente, ignorez-le si la salle l’a déjà fait monter.
          </p>
          <p>
          À 1, l’araignée mécanique de la salle du Veilleur se réveille. À 2, le centurion, l’automate géant de la dernière galerie, est déjà debout quand le groupe y entre, ou bien il se lève si le groupe s’y trouve déjà. À 3, un second centurion arrive par un tunnel qui donne sur cette
            galerie. Si le groupe est déjà dans la galerie, il entend ses pas deux tours avant de le voir. Dites franchement aux
            joueurs qu’on ne combat pas celui-là et qu’il faut courir.
          </p>
          <p>
          Si le Bruit atteint 3 plus tôt, les deux centurions attendent le groupe debout dans la galerie. Ils ne la quittent
            jamais, parce qu’ils sont trop grands pour ses portes. On les entend marcher depuis la salle de la Garde, et le plus
            sage est de prendre le boyau d’entretien, qui arrive au-dessus d’eux.
          </p>
        </RuleBox>
        <RuleBox title="Des Dwemers si loin de Bordeciel" label="Canon">
          <p>
          Les Dwemers sont surtout connus pour leurs ruines de Bordeciel et de Morrowind. L’un de leurs clans, les Rourken,
            s’est pourtant installé en Lenclume, et l’on trouve aussi des ruines dwemers en Hauteroche. Ce peuple travaillait le
            son autant que le métal, et il a disparu d’un seul coup sans laisser de corps. La ruine de l’Airain creux et la
            présence d’éthérium hors de Bordeciel sont, elles, des inventions de campagne.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Trente mètres sous la corde bleue">
        <ALire>
          <p>
          Vous montez depuis le matin contre le vent. Il tombe d’un coup quand vous passez la crête. De l’autre côté s’étend
            un plateau de pierre grise où ne pousse pas un arbre, et une falaise le ferme au fond. À mesure que vous avancez, vos
            pas se mettent à sonner creux, comme sur le plancher d’un grenier. Yara marche moins vite et regarde souvent derrière
            elle.
          </p>
          <p>
          Le puits s’ouvre au milieu du plateau. Il est assez large pour y descendre un bœuf, et ses parois sont doublées d’un
            métal jaune qui n’a pas une trace de rouille. Des échelons s’enfoncent dans le noir. Quand vous vous penchez, un air
            tiède vous monte au visage avec une odeur d’huile et de poussière chaude. Tout en bas, on dirait que quelqu’un
            fredonne. Vous entendez trois notes, puis une pause, puis les trois mêmes notes.
          </p>
        </ALire>
        <p>
          Yara, la guide, a promis de conduire le groupe jusqu’ici, et elle ne descendra pas. Elle attache quand même une corde bleue à
          l’anneau du puits, pour assurer ceux qui prendront l’échelle, et elle vérifie son nœud deux fois. Puis elle leur
          propose de rester pour faire le guet, contre trente septims, la monnaie de l’Empire, ou contre une bonne arme.
        </p>
        <p>
          « Moi, je m’arrête là, dit-elle. On avait dit jusqu’au puits. Mais je peux rester en haut et surveiller le chemin, si
          vous me payez. Si je vois arriver du monde, je coupe la corde, je la laisse tomber au fond et je vais me cacher dans
          les éboulis. Quand vous reviendrez, regardez par terre. Si la corde est en bas, c’est qu’on vous attend là-haut. »
        </p>
        <p>
          Si on la paie, elle coupera sa corde à l’arrivée des mercenaires, et le groupe sera prévenu avant de choisir sa sortie.
          Les échelons resteront utilisables. Si on ne la paie pas, elle redescend se mettre à l’abri, plutôt soulagée. Personne
          ne coupera alors la corde, qui restera intacte même si des ennemis attendent en haut. Dites-le clairement aux joueurs
          avant qu’ils se décident.
        </p>
        <p>
          La descente fait une trentaine de mètres. Un échelon sur cinq est mal fixé et tourne quand on s’y accroche, donc chacun
          fait le test d’Athlétisme indiqué dans « En jeu ». Personne ne peut mourir ici, puisque la corde de Yara retient ceux
          qui tombent.
        </p>
      </BookSection>

      <BookSection title="La chanson de la porte sans poignée">
        <p>
          Au fond du puits, le groupe arrive au Seuil, une petite salle ronde de cinq ou six pas. L’échelle est au sud. En face,
          au nord, se trouve la seule porte : une plaque de métal lisse, qui n’a ni poignée ni serrure. Sur le mur, à droite de
          cette porte, cinq barres de métal sont fixées côte à côte, de la plus longue à la plus courte. Un petit maillet pend à
          côté, au bout d’une chaîne. Juste au-dessus des barres, à hauteur du visage, un trou grillagé laisse échapper un peu de
          vapeur.
        </p>
        <p>
          Les barres sont un instrument de musique, et la porte attend une mélodie. Quand on frappe une barre, elle sonne. La
          plus longue donne la note la plus grave, la plus courte donne la plus aiguë. Or, dans cette salle, on entend très bien
          le fredonnement qu’on percevait d’en haut. Il sort des murs et répète toujours la même chose : une note grave, une note
          aiguë, une note moyenne, puis une pause.
        </p>
        <p>
          Jouez ce motif sur la table, c’est bien plus amusant que de le décrire. Donnez un coup grave du poing, faites tinter un
          verre, frappez un coup moyen du plat de la main, laissez passer deux respirations, puis recommencez.
        </p>
        <p>
          Pour ouvrir, il faut répéter ce qu’on entend, pause comprise. On frappe d’abord la barre la plus longue, puis la plus
          courte, puis celle du milieu, la troisième. Ensuite, on ne touche plus à rien pendant deux respirations, et la porte
          glisse dans le mur. Elle se referme seule au bout de quelques minutes, mais il y a une simple poignée de l’autre côté.
          On pourra donc toujours ressortir.
        </p>
        <p>
          Deux indices peuvent aider. Si un joueur regarde les barres de près, dites-lui que la première, la troisième et la
          cinquième sont polies par l’usage, alors que les deux autres sont ternes. On n’en utilise donc que trois. Un test de
          Savoir (Dwemers) DD 10 apprend aussi que ce peuple comptait un silence comme une note. Cette pause est le vrai piège,
          car les joueurs qui ont trouvé les trois notes ne verront rien bouger tout de suite, et ils voudront recommencer trop
          tôt.
        </p>
        <p>
          Une fausse note, ou un coup donné pendant la pause, fait sortir un jet de vapeur du trou grillagé. Il inflige 2 dégâts à la personne la plus proche et le Bruit, le compteur qui mesure si les machines ont remarqué le groupe, augmente de 1. On peut ensuite réessayer autant de fois qu’on veut. Laissez d’abord passer un silence, pour que les joueurs sachent qu’ils repartent de la première note. Si la table
          s’agace, quelqu’un peut dévisser la grille avec un test de Crochetage DD 12 et se glisser dans le conduit, qui ressort
          derrière la porte. Il lui suffit alors de tirer la poignée pour faire entrer les autres. Cela prend un quart d’heure et
          brûle un peu les mains de celui qui rampe, soit 1 dégât.
        </p>
      </BookSection>

      <BookSection title="L’homme à la veste verte">
        <p>
          Derrière la porte, un couloir droit de trois pas de large part vers le nord. Son sol est fait de seize rangées de
          dalles, posées en travers comme les barreaux d’une échelle. La rangée 1 est juste devant les personnages et la 16
          touche la sortie. Dessinez-les sur une feuille et numérotez-les, car toute l’énigme tient à ces numéros.
        </p>
        <p>
          Montrez ensuite ce que l’on voit depuis l’entrée. Un morceau de craie est tombé sur la rangée 1. Une croix à la craie
          est tracée sur la 3, une autre sur la 6, une autre sur la 9. Entre la 8 et la 9, une bande de cuivre traverse le sol
          d’un mur à l’autre. Signalez-la dès maintenant, parce qu’elle est la clé de l’énigme. Enfin, un homme en veste verte
          est couché sur la rangée 11, dans une grande tache de sang séché.
        </p>
        <p>
          C’est le premier des trois bergers envoyés par le Thalmor. En tapant les dalles du bout de son bâton, il avait compris
          que la 3 et la 6 déclenchaient des lames cachées dans les murs. Il en a conclu qu’il fallait enjamber une rangée sur
          trois. Il a marqué la 3, la 6 et la 9 d’une croix pour ses deux compagnons, puis il leur a lancé la craie et il a
          continué. D’après son compte, le prochain danger était la 12, alors il a posé le pied sur la 11 sans la sonder. Les
          lames lui ont tranché les jambes. Les deux autres ont ensuite traversé en courant.
        </p>
        <p>
          Son erreur vient de la bande de cuivre, car elle remet le compte à zéro. Avant elle, les rangées piégées sont bien la 3
          et la 6. Après elle, on recommence à compter : la rangée 9 devient la première, la 10 la deuxième, et la 11 la
          troisième. La suivante est la 14. Il faut donc enjamber la 3, la 6, la 11 et la 14. La 9 ne présente aucun danger,
          malgré sa croix. Un groupe qui annonce ces quatre numéros passe sans aucun test, à l’aller comme au retour.
        </p>
        <p>
          Si les joueurs ne trouvent pas, demandez-leur pourquoi l’homme est mort sur la 11 alors que ses croix tombaient toutes les trois rangées. S’ils hésitent encore, faites-leur compter les rangées qui séparent la bande de cuivre du corps, et ils verront que la 11 est la troisième. Un test de Perception DD 12 leur montre aussi que les dalles piégées dépassent d’un ongle, qu’elles
          sonnent plus aigu quand on les tapote, et que de longues fentes s’ouvrent dans les murs juste en face d’elles.
        </p>
        <p>
          Celui qui marche sur une mauvaise rangée déclenche les lames à hauteur de tibia. Il subit 1d8 dégâts et le Bruit
          augmente de 1. Le piège se remet aussitôt en place. Ceux qui préfèrent courir sans comprendre font le test
          d’Athlétisme décrit dans « En jeu ».
        </p>
        <p>
          On peut enfin arrêter le mécanisme. Une petite trappe se trouve dans le mur de droite, à côté de la rangée 1, donc avant le premier piège. Avec un test de Crochetage DD 12, on l’ouvre et on trouve un levier qui bloque les lames. Le même levier les remet en marche.
          Dites-le aux joueurs, car ils pourront s’en servir au scénario 7 si des ennemis entrent dans la ruine derrière eux.
        </p>
        <p>
          Avant de repartir, laissez-leur un instant près du mort. On peut s’agenouiller à côté de lui sans danger, sur la rangée 10 ou sur la 12. Il a une trentaine d’années, des mains de berger, et sa veste
          est un peu trop grande pour lui. Décrivez-la bien, parce que le frère de cet homme attend dehors et demandera aux personnages s’ils ont vu une veste verte.
        </p>
      </BookSection>

      <BookSection title="Trois portes autour d’un tambour">
        <p>
          Le couloir débouche au sud d’une salle ronde d’une dizaine de pas, le carrefour. Le bourdonnement des machines y est si
          fort qu’on le sent dans les dents. Trois portes rondes sont fermées par des lamelles de métal qui se resserrent comme
          la pupille d’un œil. Chacune porte une marque, qui est un point sur celle de gauche, un cercle vide sur celle de droite et un cercle plein sur celle d’en face. Au centre se dresse un pupitre dont le dessus est tendu d’une peau de métal, comme un tambour.
        </p>
        <p>
          Quand les personnages tendent l’oreille, ils remarquent que le bourdonnement n’est pas régulier. Il enfle, il atteint
          son maximum, puis il retombe presque à rien, et tout recommence. Un cycle dure environ dix secondes. Sur le rebord du
          pupitre, quelqu’un a gravé une vague qui représente ce bruit. Le point est dessiné sur la pente qui monte, le cercle
          plein au sommet et le cercle vide dans le creux.
        </p>
        <p>
          Chaque marque dit donc à quel moment il faut frapper le tambour, une seule fois, pour ouvrir la porte qui la porte.
          Pour le point, à gauche, on frappe pendant que le son monte. Pour le cercle plein, en face, on frappe quand il est au
          plus fort. Pour le cercle vide, à droite, on frappe quand il est au plus bas.
        </p>
        <p>
          À la table, levez et baissez lentement la main pour figurer le son, et laissez un joueur taper quand il pense que c’est le moment. Ne soyez pas à une seconde près, car l’énigme consiste à comprendre la gravure et non à avoir de bons réflexes. S’il hésite sur le sens de la gravure, faites remarquer que la vague monte et descend en même temps que
          votre main.
        </p>
        <p>
          Une seule porte reste ouverte à la fois. Quand on en ouvre une, celle qui était ouverte se referme. Si personne ne touche au tambour, elle se referme d’elle-même au bout d’une journée, et c’est pourquoi le groupe les trouve toutes closes. Prévenez les
          joueurs s’ils se séparent, car la porte de droite ne peut pas s’ouvrir de l’intérieur : c’est ainsi que l’un des trois bergers envoyés par le Thalmor s’est retrouvé enfermé.
        </p>
        <p>
          Un coup donné au moment d’une autre marque ouvre simplement l’autre porte. Le seul mauvais moment est donc celui où le son redescend, car aucune marque n’est gravée sur cette pente. Si le coup tombe là, ou si l’on frappe plusieurs fois de suite, le pupitre claque, aucune porte ne bouge et le Bruit augmente de 1. On peut
          réessayer au cycle suivant. On peut aussi écarter les lamelles de force, avec un test d’Athlétisme DD 14. Cela fait
          également monter le Bruit de 1, si la salle ne l’a pas déjà fait. Une porte forcée ne se referme plus. C’est pratique
          pour ressortir, mais ceux qui suivraient le groupe en profiteront aussi.
        </p>

        <BookHeading>Derrière les trois portes</BookHeading>
        <p>
          La porte de droite, marquée d’un cercle vide, ouvre sur la salle du Veilleur. Quand le bourdonnement baisse, on entend
          quelqu’un taper faiblement sur un tuyau, derrière elle. C’est le berger survivant, le dernier des trois guides du Thalmor, qui a entendu des pas. Cette salle
          est un cul-de-sac et l’on peut finir le scénario sans y entrer, mais on y trouve cet homme, la sortie cachée qu’il
          connaît et un alphabet qui aide pour l’énigme des cubes.
        </p>
        <p>
          La porte d’en face, marquée d’un cercle plein, ouvre sur un passage large et haut. C’est le chemin normal vers la salle
          de la Garde et la porte aux trois cubes.
        </p>
        <p>
          La porte de gauche, marquée d’un point, ouvre sur un boyau d’entretien où l’on avance à plat ventre en poussant son sac
          devant soi. Il passe derrière la salle de la Garde et arrive directement sur la passerelle de la galerie des géants, ce
          qui évite la porte aux trois cubes. Il faut retirer son armure lourde pour y entrer. Les ouvriers devaient pouvoir en
          sortir seuls, donc un levier permet d’ouvrir cette porte depuis l’intérieur du boyau.
        </p>
        <p>
          La sortie cachée se trouve elle aussi au carrefour. Dans le mur sud, juste à l’ouest de l’arrivée du couloir, une
          plaque de métal pivote quand on la pousse. Derrière, un long escalier monte jusqu’à la grande porte de la falaise,
          tenue par deux verrous qu’on tire à la main. Un groupe qui ne sait rien doit chercher pendant une heure pour découvrir
          la plaque. Le berger survivant, lui, peut la montrer du doigt.
        </p>
      </BookSection>

      <BookSection title="Dix jours sous l’établi">
        <p>
          Les personnages ont ouvert la porte de droite et découvrent la salle du Veilleur. C’était l’atelier d’un réparateur,
          une pièce d’une dizaine de pas de long. On y entre par le petit côté, à l’ouest. Un grand établi occupe le mur du fond,
          avec un tabouret renversé et une pince encore refermée sur une vis. Il n’y a aucun ossement. Le Dwemer qui travaillait
          là a disparu avec tous les siens au milieu de son geste.
        </p>
        <p>
          Son automate est resté. C’est une araignée de métal, grosse comme un chien, que l’on appelle le Veilleur parce qu’elle
          continue de garder la pièce. Elle se tient dans le coin, tout de suite à gauche en entrant. Tant que le Bruit est à 0,
          elle dort. À partir de 1, elle est réveillée et elle attaque toute personne debout, qu’elle prend pour un intrus. En
          revanche, elle ne réagit pas à ceux qui avancent lentement et à quatre pattes, parce qu’elle les confond avec une autre
          machine.
        </p>
        <p>
          Le troisième berger envoyé par le Thalmor se cache sous l’établi. Il s’appelle Tamsin si vous jouez du côté de Haltevoie, Iddar du côté de
          Sentinelle. Il a une trentaine d’années et il avait accepté ce travail pour acheter des bêtes. Après la mort de
          l’homme à la veste verte, il est entré ici avec l’idée de fouiller la pièce. Pendant ce temps, son dernier compagnon a
          frappé le tambour du carrefour pour ouvrir la porte d’en face. Comme une seule porte peut rester ouverte, celle du
          Veilleur s’est refermée derrière lui. Il a fini les provisions de son sac, et depuis il lèche l’eau qui perle sur les
          tuyaux.
        </p>
        <p>
          Quand il voit les personnages, il agite les mains pour leur faire signe de se baisser, car il a compris comment
          fonctionne l’araignée. Si l’araignée dort encore, on peut le rejoindre debout, mais lui ne le sait pas. Ceux qui l’écoutent rampent jusqu’à lui sans aucun test. Ceux qui restent debout devant une
          araignée réveillée doivent la combattre, et le Bruit augmente de 1 si cela dure plus de deux tours.
        </p>
        <p>
          « Vous êtes avec les elfes ? souffle-t-il quand on arrive près de lui. Ceux qui nous ont engagés ? » Quand on lui répond que non, il pleure un peu en s’excusant. Il voudrait savoir ce qu’est devenu son dernier compagnon, celui qui a continué sans lui et que le groupe trouvera mort dans la salle de la Garde.
          « On était trois. Celui qui avait la veste verte, il est mort dans le couloir, ça, je le sais, j’étais derrière. Mais
          l’autre est parti par la porte d’en face. Je l’ai appelé longtemps. Vous l’avez vu ? » Il regarde leurs sacs. « Vous
          n’auriez pas quelque chose à manger ? Du pain, n’importe quoi, ça ira. »
        </p>
        <p>
          Pour les remercier, il leur parle de la sortie cachée, qu’il avait trouvée avant d’entrer ici. « Il y a une plaque qui tourne, dans la salle ronde. De ce
          côté-là, près du couloir. J’avais senti un courant d’air. Je suis monté jusqu’en haut, il n’y a que deux verrous à
          tirer. J’aurais dû sortir tout de suite. Mais on ne devait être payés que si on allait jusqu’au bout, alors je suis
          redescendu. »
        </p>
        <p>
          Le berger est trop faible pour marcher seul. Si le groupe l’emmène, quelqu’un devra le soutenir. S’il préfère le laisser
          là avec de l’eau et la promesse de revenir, l’homme accepte et demande à chacun son nom. Rappelez aux joueurs que sa porte se refermera dès qu’ils en ouvriront une autre. Quel que soit leur chemin de retour, ils repasseront par le carrefour et pourront lui rouvrir en frappant le tambour au plus bas du son.
        </p>
        <p>
          Avant que le groupe reparte, faites remarquer l’établi. Un alphabet pour apprentis y est gravé, avec des mots et de
          petits dessins. Un personnage qui le recopie saura lire les trois mots inscrits plus loin, sur la porte aux cubes :
          « pousse », « porte » et « retient ». Précisez que le deuxième veut dire « soutient », comme un pilier porte un toit, sinon les joueurs croiront qu’il désigne la porte elle-même.
        </p>
      </BookSection>

      <BookSection title="Le secret des trois cubes">
        <p>
          Par la porte du cercle plein, le groupe arrive à la Garde, une salle carrée d’une dizaine de pas de côté. On y entre par
          le sud. Au centre, trois cubes de métal, gros comme une tête et identiques à première vue, sont posés sur trois socles
          disposés en triangle. Au nord, une grande porte sans poignée barre le passage. Elle comporte trois trous carrés,
          alignés à hauteur de poitrine, juste assez grands pour recevoir un cube chacun. Un mot dwemer est gravé sous chaque
          trou.
        </p>
        <p>
          Le deuxième des bergers envoyés par le Thalmor, celui qui avait continué seul depuis le carrefour, est mort au pied de cette porte, devant le trou du milieu. Il a sur
          la poitrine une brûlure carrée, de la taille d’un cube. Il avait posé celui qui souffle de la vapeur à cet endroit. Ce
          n’était pas le bon, et la porte le lui a recraché dessus. Un bras articulé, caché dans le socle, a ensuite ramassé le
          cube et l’a remis à sa place.
        </p>
        <p>
          Les cubes se distinguent dès qu’on les prend en main. L’un souffle de la vapeur brûlante, un autre pèse le poids d’un
          homme, et le dernier est un aimant qui attire les lames et les boucles de ceinture. Sous les trous, de gauche à
          droite, les mots gravés signifient « pousse », « porte », au sens de soutenir, et « retient ».
        </p>
        <p>
          Pour ouvrir, on place chaque cube dans le trou dont le mot décrit ce qu’il fait. La vapeur pousse, donc le cube à
          vapeur va à gauche. Le cube lourd va au milieu, parce qu’il appuie sur le pilier qui porte la porte. L’aimant retient
          le métal et va à droite. Peu importe dans quel ordre on les pose. Un déclic annonce chaque bon emplacement, et quand
          les trois cubes sont en place, la porte se lève et reste ouverte.
        </p>
        <p>
          On lit les mots grâce à l’alphabet recopié sur l’établi du Veilleur ou avec un test de Savoir (Dwemers) DD 12. Un groupe
          qui n’a pas la traduction peut encore deviner en regardant dans les trous. Il y a un bout de tuyau au fond de celui de
          gauche, le haut d’un pilier sous celui du milieu et de la limaille de fer collée dans celui de droite. La brûlure du
          mort indique aussi que la vapeur ne va pas au milieu.
        </p>
        <p>
          Il reste à transporter les cubes. Celui à vapeur brûle les mains et inflige 2 dégâts, sauf si on les protège avec un
          tissu mouillé. Le lourd se porte à deux. L’aimant doit être confié à quelqu’un qui n’a pas de métal sur lui, sinon il
          arrache l’arme de son porteur et la garde collée.
        </p>
        <p>
          Un cube mis au mauvais endroit est aussitôt recraché avec violence. Il inflige 1d6 dégâts à la personne qui se trouve
          devant, le Bruit augmente de 1, et le bras du socle vient remettre le cube en place. On peut alors recommencer. Un
          groupe découragé a deux autres solutions. Il peut retourner au carrefour et prendre le boyau d’entretien, à gauche. Il
          peut aussi soulever la porte avec une barre, ce qui demande un test d’Athlétisme DD 15 et fait monter le Bruit de 1 si
          la salle ne l’a pas déjà fait.
        </p>
      </BookSection>

      <BookSection title="Le géant endormi">
        <p>
          La galerie des géants est la dernière salle avant l’atelier du vaisseau, et c’est ici que se paie le Bruit accumulé depuis l’entrée.
          Un groupe discret va passer devant une machine endormie. Un groupe bruyant va la trouver debout. Relisez votre compteur
          avant de décrire ce qui suit.
        </p>
        <p>
          C’est une salle tout en longueur, d’une quarantaine de pas, qui s’étend du sud au nord. En courant, il faut deux tours
          pour la traverser. Ceux qui ont ouvert la porte aux cubes entrent au sud, au niveau du sol. Ceux qui ont rampé dans le
          boyau arrivent aussi au sud, mais quatre mètres plus haut, sur une passerelle de métal fixée au mur de gauche. Elle
          longe toute la galerie, tourne au nord et passe au-dessus de la porte de l’atelier. Une échelle en redescend juste à
          côté de cette porte.
        </p>
        <p>
          Des niches sont creusées dans les murs, trois à gauche et trois à droite. Dans la première à gauche en entrant, sous la
          passerelle, se tient un centurion en état de marche. C’est un automate en forme de guerrier, haut comme deux hommes,
          relié au mur par trois longs tuyaux souples qui lui envoient de la vapeur et se déroulent derrière lui quand il avance.
          Les autres niches sont vides ou ne contiennent que des carcasses. La dernière à droite, tout au nord, n’a pas de fond
          et donne sur un tunnel obscur. C’est par là que viendra le second centurion si le Bruit atteint 3.
        </p>
        <p>
          Au milieu de la galerie, un lourd portail est suspendu au plafond par une chaîne. Cette chaîne est accrochée au mur de
          droite, juste au nord du portail. Quand on la lâche, le portail tombe et coupe la salle en deux.
        </p>
        <p>
          Au nord enfin, la porte de l’atelier ne mesure qu’un mètre cinquante de haut. Elle s’ouvre toute seule devant ceux qui
          s’approchent, et les centurions sont trop grands pour la franchir. Dites-le dès que les joueurs la voient, pour qu’ils
          sachent vers où courir.
        </p>

        <BookHeading>À pas de loup devant la niche</BookHeading>
        <p>
          Si le Bruit est à 0 ou à 1, le centurion dort. Il se réveille si quelqu’un court ou si on lui passe une lumière vive
          devant les yeux. Le plus simple est de marcher doucement jusqu’à l’atelier, par le sol ou par la passerelle, avec un
          test de groupe de Furtivité DD 13. Si la moitié du groupe réussit, tout le monde passe. Sinon, l’automate se lève. S’il dort toujours quand le groupe quittera l’atelier, il faudra repasser devant lui dans les mêmes conditions, avec le même test.
        </p>

        <BookHeading>Quand le géant se lève</BookHeading>
        <p>
          Le centurion est debout parce que le test a échoué, ou bien parce que le Bruit était déjà à 2 quand le groupe est
          entré. Dans ce second cas, il marche de long en large et se tourne vers les premiers qu’il voit. On peut le vaincre,
          mais il est très solide, et mieux vaut l’occuper le temps d’atteindre la porte basse. Sa main monte jusqu’à la
          passerelle. Il ne peut pourtant y frapper que ceux qui restent sur place, car ceux qui avancent sont trop rapides pour
          lui.
        </p>
        <p>
          Les joueurs peuvent d’abord couper ses tuyaux, au mur près de sa niche ou en se penchant de la passerelle. Chaque tuyau
          demande une action et un test, et le centurion perd alors un tour, le temps que la pression revienne. Comme il en a
          trois, on peut l’arrêter trois fois. Ensuite, il continue de marcher sur la vapeur qu’il a en réserve.
        </p>
        <p>
          Ils peuvent aussi lui faire tomber le portail dessus. Un personnage se place au nord, près de la chaîne. Un autre se
          fait poursuivre depuis le sud. Quand le centurion passe sous le portail, le premier lâche la chaîne. L’automate
          encaisse 2d6 dégâts et reste coincé deux tours, ce qui suffit pour atteindre l’atelier. Quand il se dégage, il se
          retrouve du côté sud, et le portail est retombé entre lui et le groupe. La galerie est alors bouchée au niveau du sol.
          Pour revenir, il faudra marcher sur la passerelle, au-dessus de lui, puis rentrer au carrefour par le boyau d’entretien.
        </p>
        <p>
          Si le Bruit atteint 3, le second centurion sort du tunnel au nord-est, tout près de la porte basse. Le portail et les
          tuyaux ne peuvent rien contre lui, puisqu’il arrive de l’autre côté et que ses propres tuyaux sont restés au fond du
          tunnel. Il faut donc que le groupe franchisse la porte pendant les deux tours où l’on entend ses pas. Si les deux géants étaient déjà debout à l’arrivée du groupe, quelqu’un doit les attirer vers le sud depuis la passerelle, en restant en
          mouvement, pendant que les autres descendent l’échelle. Le dernier peut les rejoindre en courant dès que les géants lui
          tournent le dos.
        </p>
      </BookSection>

      <BookSection title="Un navire pour la lune rouge">
        <p>
          Les personnages ont franchi la porte basse et ils sont à l’abri. C’est la récompense du donjon, et c’est ici que la
          campagne change d’échelle : ils croyaient chercher une ruine à piller, et ils découvrent que l’on a voulu voyager
          jusqu’à la lune.
        </p>
        <ALire>
          <p>
          Vous entrez en vous courbant. De l’autre côté, vous pouvez vous redresser, et vous levez la tête, parce que la salle
            est immense. Au milieu, une carcasse de métal est posée sur des tréteaux. Elle est courbée comme la coque d’un navire
            et assez longue pour quarante rameurs, mais elle n’a ni mât ni quille. Des outils sont restés rangés le long du
            bordage.
          </p>
          <p>
          Au-dessus de la coque, trois sphères tournent lentement au bout de bras de cuivre. La plus grosse est au centre, les
            deux autres lui tournent autour, et leur ombre passe sur vos visages. La seule lumière de la salle vient d’un berceau
            de métal, contre le mur du fond, où un cristal bleu pas plus gros qu’un pouce s’allume et s’éteint. Vous reconnaissez
            le rythme. Ce sont les trois notes que vous entendez depuis le bord du puits.
          </p>
        </ALire>
        <p>
          Aucune machine n’entre ici et rien ne presse. Proposez aux joueurs de souffler dix minutes s’ils viennent de se battre,
          ce qui rend 1d6 de Santé et 2 de Magie, puis laissez-les faire le tour. La porte basse est au sud, la coque au centre.
          Au pied de la coque, juste sous les sphères, un pupitre tient la tablette serrée dans un cadre de métal. Un journal aux
          pages de métal est ouvert à côté, et on peut le prendre tout de suite. Le berceau du cristal est contre le mur nord. La
          coque est bien trop grande pour sortir d’ici, et elle n’a jamais été terminée.
        </p>
        <p>
          La tablette montre les plans du vaisseau et la route à suivre. Le journal raconte sa construction. Celui qui étudie la coque et ces plans peut faire le test de Savoir décrit dans « En jeu », car un savant sera plus facile à convaincre s’il a bien compris ce qu’il a vu. Un personnage qui
          possède un Savoir sur les Dwemers, la notice de Celinne ou le relevé de Nahla en lit trois passages sans test. Le
          premier dit : « Départ quand les deux lunes n’en font qu’une. » Le deuxième explique que le petit cristal est une clé,
          taillée pour une machine très ancienne qui dort sur Masser. Le troisième précise qu’il faut une pierre d’éthérium
          beaucoup plus grosse, le cœur, pour faire voler la coque.
        </p>
        <p>
          Si personne ne sait lire ces pages, les dessins suffisent. On y voit deux ronds posés l’un devant l’autre au-dessus
          d’un navire, un petit cristal glissé dans une serrure et un gros cristal au centre de la coque.
        </p>

        <BookHeading>Le ciel de Yara en miniature</BookHeading>
        <p>
          Le cadre qui tient la tablette s’ouvre quand on met les trois sphères dans la bonne position. La grosse sphère du
          centre représente Nirn et ne bouge pas de sa place. La moyenne est Masser, la grande lune, montée sur le rail le plus
          éloigné. La petite est Secunda, montée sur le rail le plus proche de Nirn. On les atteint en montant sur les tréteaux de la coque. Les deux lunes tournent lentement d’elles-mêmes, mais on peut les arrêter et les faire glisser à la main le long de leur rail. Dites tout de suite aux joueurs laquelle est la grande lune et laquelle est la petite, car l’énigme est de trouver où les placer.
        </p>
        <p>
          La solution est de reproduire le ciel que Yara, la guide, a montré la veille au bivouac, quand la petite lune passait devant la
          grande. On pousse d’abord Masser du côté est, à droite du pupitre, jusqu’à ce qu’elle se cale contre une butée. On amène ensuite Secunda du
          même côté, sur la même ligne, entre Nirn et Masser. Vues depuis Nirn, les deux lunes n’en font alors plus qu’une. Le
          cadre s’ouvre, la tablette se détache, et une aiguille de cuivre se pose sur un point de Masser. C’est là que le
          vaisseau devait se rendre.
        </p>
        <p>
          Si les joueurs hésitent, relisez-leur la phrase du journal sur les deux lunes qui n’en font qu’une et montrez-leur votre
          dessin du bivouac. Faites aussi remarquer que chaque rail porte une butée usée, qui retient la sphère quand on la pousse contre elle, et que les deux butées sont du même côté.
          Un personnage khajiit, dont le peuple vit au rythme des lunes, comprend tout de suite. Une mauvaise position ne
          déclenche rien, et l’on peut essayer aussi longtemps qu’on veut.
        </p>
        <p>
          On peut également forcer le cadre avec un test de Crochetage DD 14. En cas d’échec, la tablette vient quand même, mais
          il en manque un coin, celui où la route était gravée. Au scénario 10, le savant qui voudra calculer cette route aura
          plus de mal à le faire. Le groupe retrouvera ce qui manque sur une carte du ciel, au scénario 11.
        </p>

        <BookHeading>Le petit cristal bleu dans son berceau</BookHeading>
        <p>
          Il reste à décider ce qu’on fait du fragment d’éthérium, ce petit cristal bleu que le Thalmor veut parce qu’il est la clé de la machine endormie sur Masser. Le cristal est froid et vibre dans la paume. Comme toute la ruine tire son
          énergie de lui, le retirer aura des conséquences. Dites-le clairement avant que quelqu’un tende la main, et conseillez
          de libérer la tablette d’abord, car c’est la grande décision du scénario. Trois possibilités s’offrent aux joueurs.
        </p>

        <BookHeading>Une berceuse pour éteindre les machines</BookHeading>
        <p>
          On peut endormir la ruine avant de prendre le cristal. Le berceau porte cinq petites barres, pareilles à celles de
          l’entrée. Le journal montre le motif de la porte (longue, courte, milieu) et, juste au-dessous, le même écrit à
          l’envers. Montrez-leur les deux motifs dès qu’ils ouvrent le journal près du berceau. S’ils ne voient pas à quoi sert le second, dites-leur que le premier met la porte en mouvement et que son contraire doit donc arrêter les machines. Il faut frapper la barre du milieu, puis la plus courte, puis la plus longue, et attendre deux respirations. Si on se trompe, un jet de vapeur inflige 2 dégâts, le Bruit augmente de 1, et on peut recommencer.
        </p>
        <p>
          Quand le motif est juste, tout s’arrête. Les lames, l’araignée et les centurions ne bougent plus, toutes les portes
          s’ouvrent et restent ouvertes, et le groupe prend le cristal sans danger. L’inconvénient apparaîtra au scénario 7 : les
          pièges seront morts, et on ne pourra plus s’en servir contre les mercenaires.
        </p>
        <p>
          Les personnages peuvent alors dormir sur place, si l’Avance est encore d’au moins 1. Cela compte comme une nuit sûre et coûte 1 point d’Avance. Les mercenaires arrivent quand même en fin de journée. Comme ils n’osent pas descendre, ils campent dans le goulet, le passage étroit par où l’on quitte le plateau, et ils attendent le groupe au matin. Si le point dépensé fait passer l’Avance de 2 à 1, ou de 1 à 0, un homme de plus les a rejoints pendant la nuit. À 0 ou moins, des éclaireurs guettent déjà en haut, et le groupe n’a pas le temps de dormir.
        </p>

        <BookHeading>Une course sur la passerelle</BookHeading>
        <p>
          On peut aussi arracher le cristal et courir, par exemple si personne n’a compris le motif ou si l’on veut garder les
          pièges en état. La ruine réagit comme un animal blessé. Le Bruit passe aussitôt à 3, quel que soit son niveau, et les deux centurions sont debout dans la galerie, sauf si le premier a été détruit. Le second se plante devant la porte basse. Il ne peut pas entrer, mais on
          ne peut plus sortir par là.
        </p>
        <p>
          Heureusement, il y a une autre issue. Dans le mur sud de l’atelier, au-dessus de la porte basse, des échelons montent
          jusqu’à une trappe. Elle se déverrouille seulement de l’intérieur et donne sur la passerelle. Montrez-la aux joueurs
          dès que le géant bloque la porte. De là, ils courent vers le sud pendant deux tours, au-dessus des automates qui lèvent
          les bras vers eux. Celui qui avance ne risque rien. Celui qui s’arrête, pour aider quelqu’un ou pour regarder, devient
          une cible.
        </p>
        <p>
          Au bout de la passerelle, on se jette dans le boyau d’entretien, où les centurions sont trop gros pour entrer. Ceux qui
          portent une armure lourde devront l’abandonner. Le boyau ramène au carrefour. Quand le cristal a quitté son berceau, le
          choc a ouvert les trois portes rondes et les a bloquées ainsi, même si le groupe était arrivé par un autre chemin. Les
          lames du couloir et l’araignée, elles, garderont assez de pression pour fonctionner jusqu’à l’aube. Rappelez-le à ceux
          qui veulent aller chercher le berger ou ressortir par le puits.
        </p>

        <BookHeading>Un trésor laissé à sa place</BookHeading>
        <p>
          Les joueurs peuvent enfin laisser le fragment où il est, par prudence ou par respect. Ils repartent avec la tablette et
          le journal, et la ruine reste comme elle était. Si un centurion les attend dans la galerie, une trappe qui se déverrouille de l’intérieur, au-dessus de la porte basse, les ramène sur la passerelle, et ils rentrent par le boyau d’entretien. Mais les mercenaires du Thalmor n’auront pas ces scrupules. Ils viendront prendre
          le cristal, et il faudra le leur enlever au scénario 7.
        </p>
      </BookSection>

      <EnJeu
        tests={[
          {
            situation: 'Descendre le puits',
            competence: 'Athlétisme',
            dd: 10,
            reussite: 'Le personnage repère les échelons qui tournent et les signale à ceux qui le suivent.',
            echec: 'Il tombe et la corde le retient. Il subit 1d6 dégâts, et un objet de son sac disparaît au fond.'
          },
          {
            situation: 'Traverser le couloir aux lames sans avoir compris',
            competence: 'Athlétisme',
            dd: 14,
            reussite: 'Le personnage court et passe entre deux mouvements des lames.',
            echec: 'Il subit 1d8 dégâts et le Bruit augmente de 1. S’il a raté de 1 à 4 points, il est tout de même de l’autre côté ; au-delà, il a dû revenir au départ.'
          },
          {
            situation: 'Passer devant le centurion endormi',
            competence: 'Furtivité (test de groupe)',
            dd: 13,
            reussite: 'La tête du géant pivote sur leur passage, puis reprend sa place.',
            echec: 'Il descend de sa niche et attaque. Ceux qui ont réussi leur propre test agissent avant lui.'
          },
          {
            situation: 'Couper un tuyau du centurion',
            competence: 'Crochetage ou Athlétisme',
            dd: 13,
            reussite: 'Le bras du centurion retombe et il perd son prochain tour.',
            echec: 'De 1 à 4 points, l’effet est le même mais la vapeur inflige 1d6 dégâts. Au-delà, le tuyau résiste.'
          },
          {
            situation: 'Comprendre la coque et les plans',
            competence: 'Savoir (Dwemers, ciel et étoiles)',
            dd: 13,
            reussite: 'Le personnage repère que le vaisseau a deux emplacements pour l’éthérium, un petit pour la clé et un énorme pour le cœur. Il aura +2 pour convaincre un savant à l’acte III.',
            echec: 'Il emporte les bonnes planches mais se trompe sur ce qu’elles montrent, et un savant devra le corriger.'
          }
        ]}
      />

      <Adversaires
        liste={[
          {
            nom: 'Araignée dwemer',
            nombre: '1, ou 2 à cinq joueurs et plus',
            sante: 10,
            garde: 13,
            attaque: 13,
            degats: '1d6',
            note: 'Armure 1. Elle ne quitte pas la salle du Veilleur. On récupère dans sa carcasse une fiole d’huile qui donne +2 à un test sur un mécanisme.'
          },
          {
            nom: 'Centurion dwemer',
            nombre: '1, un second à Bruit 3',
            sante: 36,
            garde: 13,
            attaque: 16,
            degats: '2d6',
            note: 'Armure 2. Il perd un tour quand on coupe l’un de ses trois tuyaux. Il est trop grand pour la porte de l’atelier et pour le boyau d’entretien.'
          }
        ]}
      />

      <BookSection title="Retour vers la lumière">
        <p>
          Le groupe a fini d’explorer et il se retrouve au carrefour, d’où partent tous les chemins de sortie. C’est le moment
          d’aller chercher le berger survivant, si on l’avait laissé sous son établi. Les joueurs doivent ensuite décider par où
          ils quittent la ruine. Leur choix compte beaucoup, parce que les mercenaires du Thalmor surveillent maintenant le chemin qui part du puits, à l’ouest du plateau. Ils sont arrivés pendant l’exploration, ou bien ils guettaient déjà le groupe à sa descente si l’Avance était à 0 ou moins. Relisez l’Avance maintenant, car c’est sa valeur à la sortie qui donne leur nombre.
        </p>
        <p>
          La première sortie est le puits, celle qu’ils connaissent. En revenant au Seuil, ils regardent la corde bleue. Si Yara, leur guide, faisait le guet, elle l’a coupée à cause des mercenaires, et la corde est par terre. Elle s’est ensuite cachée dans les éboulis, sauf si l’Avance était à 0 ou moins quand le groupe est arrivé au puits, car ils étaient trop près et l’ont capturée. Si elle n’avait pas été
          payée, la corde pend toujours, et cela ne prouve rien. Rappelez aux joueurs ce qu’ils avaient convenu avec elle.
        </p>
        <p>
          La deuxième sortie est la grande porte de la falaise, au bout de l’escalier caché. Il faut que le berger ait montré la
          plaque qui pivote, ou que le groupe passe une heure à la chercher. On tire les deux verrous, et on débouche en hauteur,
          à un endroit que les mercenaires ne surveillent pas.
        </p>
        <p>
          Les personnages peuvent enfin rester à l’intérieur et y attendre les mercenaires. C’est un bon plan si la ruine est
          encore sous pression, puisqu’ils savent où marcher dans le couloir aux lames et que leurs poursuivants l’ignorent. S’ils ont trouvé le levier près de la rangée 1, ils peuvent même arrêter les lames et les remettre en marche quand ils le veulent.
        </p>

        <BookHeading>Le berger au bord du plateau</BookHeading>
        <p>
          Avant les mercenaires, quelqu’un d’autre attend le groupe. Sautez cette rencontre si un berger a été tué au col, au scénario 5, par la faute des personnages. Dans ce cas, personne ne vient les prévenir, les gens du col leur sont hostiles, et il faut emmener le survivant, puisque les siens ne sauront pas qu’il est resté en bas.
        </p>
        <p>
          Le texte qui suit décrit la sortie à l’air libre, donc ne le lisez pas à ceux qui restent sous terre. Si la ruine est éteinte, dites que le fredonnement s’est tu. L’homme qui les attend est l’un des gens du col voisin, le village d’où venaient les trois guides. Si les personnages ont escorté la caravane de Ra’zzir au scénario 5, ils connaissent ces
          bergers : ce sont eux qui bloquaient la route pour savoir ce qu’étaient devenus leurs hommes. Celui-ci en a eu assez
          d’attendre. Il a grimpé par une paroi que lui seul connaît et il s’est couché derrière un rocher. Les mercenaires l’ont aperçu de loin, mais ils l’ont pris pour un simple curieux et l’ont laissé tranquille.
        </p>
        <ALire>
          <p>
          L’air froid vous prend au visage et vos yeux se mettent à pleurer. Après toutes ces heures sous la terre, le ciel
            vous paraît trop grand. Il n’y a personne en vue. Le vent fait rouler des cailloux sur la pierre grise, et derrière
            vous, on n’entend presque plus le fredonnement de la ruine.
          </p>
          <p>
          Un caillou tombe tout près de vous. Un homme est couché derrière un rocher et vous fait signe de vous baisser. Il a un
            bonnet de laine et le visage brûlé par le vent. Il compte vos silhouettes, puis il les recompte. Il attend encore un
            peu, au cas où quelqu’un sortirait derrière vous.
          </p>
        </ALire>
        <p>
          Il se trouve au bord du plateau si le groupe remonte par le puits, ou en haut de la falaise s’il sort par la grande
          porte. Si les personnages sont restés à l’intérieur, il se penche au-dessus du puits et les appelle à voix basse. Il
          est venu pour une seule question, et il a du mal à la poser. « Ils étaient trois à descendre, dit-il. Il y en avait un
          avec une veste verte. C’est moi qui la lui avais prêtée. C’est mon frère. Vous l’avez vu ? »
        </p>
        <p>
          Les joueurs connaissent la réponse. Son frère est l’homme mort dans le couloir aux lames. Le deuxième guide est mort
          devant la porte aux cubes, si le groupe est passé par là. Le troisième est vivant, qu’on l’ait ramené ou laissé.
        </p>

        <BookHeading>Dire la vérité au berger</BookHeading>
        <p>
          S’ils lui disent ce qui s’est passé, il baisse la tête et reste un moment sans parler. Il demande si son frère a
          souffert. Puis il les remercie d’avoir répondu. Si le groupe avait promis à la meneuse du col, au scénario 5, de lui dire ce que sont devenus ses trois hommes, cette promesse est tenue du même coup.
        </p>
        <p>
          En échange, il les prévient de ce qu’il a vu en montant. « Il y a des gens armés en bas, là où le chemin se resserre. Ils
          ne sont pas d’ici. Je crois que c’est vous qu’ils attendent. » Le groupe ne pourra donc pas être surpris au scénario 7,
          et le test de Perception pour agir en premier y sera à DD 12 au lieu de 15. Le berger ne peut pas les emmener par son
          propre chemin, parce que c’est une paroi où l’on grimpe à mains nues et que personne n’y passerait avec des sacs. Il les
          suivra par les hauteurs et les aidera une fois.
        </p>
        <p>
          Si le berger survivant, Tamsin ou Iddar, est avec eux, les deux hommes se serrent longtemps dans les bras. Le survivant est trop faible pour
          grimper. Il reste avec le groupe jusqu’à la vallée, où les siens viendront le chercher. Si on l’a laissé dans la
          ruine, dites au berger où il est : les gens du col descendront le chercher dès que la voie sera libre. Si on oublie d’en
          parler, il mourra de faim sous son établi.
        </p>

        <BookHeading>La colère d’un frère</BookHeading>
        <p>
          Si les personnages mentent au berger sur la mort de son frère, ou s’ils refusent de répondre, il le comprend à leurs visages. Il ne leur dit pas qu’il a vu
          des hommes armés, mais son regard glisse malgré lui vers le chemin, à l’ouest, et un joueur attentif peut le remarquer.
          Puis il s’éloigne dans les rochers. Il restera sur les hauteurs, furieux, et il fera tout pour gêner leur fuite au
          scénario 7. Ce cas ne peut pas arriver si le survivant est avec eux, car il raconte tout lui-même.
        </p>

        <BookHeading>Un butin que le Thalmor convoite</BookHeading>
        <p>
          Terminez la séance par un résumé à voix haute, pour que tous les joueurs repartent avec la même histoire en tête. Si le berger survivant, Tamsin ou Iddar, est là, c’est lui qui parle, parce qu’il vient de comprendre pour quoi on l’avait envoyé mourir. Il demande à tenir la tablette, ou le journal si elle est restée en bas, et on lui explique ce que montrent les dessins.
        </p>
        <p>
          « Alors c’était pour ça, dit-il. Les gens qui vivaient là-dessous voulaient aller sur la lune rouge. Et les elfes qui nous ont engagés veulent y aller aussi. Ils nous ont fait descendre pour voir ce que les pièges faisaient à trois
          bergers. » Il rend l’objet, parce qu’il a peur de l’abîmer. « Maintenant c’est vous qui avez leur chemin. Ils ne vont pas vous
          laisser rentrer avec ça. Il faut redescendre dans la vallée cette nuit et le montrer à quelqu’un qui sait lire ces
          choses-là. »
        </p>
        <p>
          Si le survivant n’est pas là, le berger au bonnet peut poser la question à sa place : « C’est pour ce bout de métal que
          mon frère est mort ? Qu’est-ce qu’il y a dessus ? » Laissez alors les joueurs lui expliquer ce qu’ils ont compris, et
          complétez s’ils oublient quelque chose. Si le berger est parti fâché ou s’il n’est pas venu, dites-leur vous-même les trois phrases du
          paragraphe suivant.
        </p>
        <p>
          Les Dwemers préparaient un voyage vers Masser, et le Thalmor veut faire ce voyage à son tour. Le petit cristal est la
          clé d’une machine qui se trouve là-haut, mais il faudrait une pierre bien plus grosse pour faire voler un navire. Le
          groupe doit maintenant rapporter ce qu’il a trouvé à son contact en ville, et des mercenaires lui barrent la route.
        </p>
        <p>
          Le scénario 7 commence ici, à la sortie que les joueurs ont choisie, au moment où ils font leurs premiers pas vers le
          chemin de la vallée ou, s’ils sont restés sous terre, au moment où ils se préparent à recevoir leurs visiteurs. Si le
          groupe a dormi dans la ruine éteinte, tout se passe un matin plus tard, et le survivant dira « aujourd’hui » au lieu
          de « cette nuit ».
        </p>
      </BookSection>

      <BookSection title="Ce que la montagne a rendu">
        <p>
          Relisez cette liste et gardez les lignes qui correspondent à votre partie. Notez aussi l’Avance qui reste, car elle
          donnera le nombre de mercenaires au scénario 7. Chaque personnage gagne +1 dans une compétence qu’il a utilisée quand
          quelque chose était en jeu.
        </p>
        <p>
          Quoi qu’il soit arrivé, faites en sorte que le groupe ait au moins le journal. S’il n’a rien pris d’autre dans sa
          fuite, un personnage le retrouve au fond de son sac. Il suffira à intéresser les puissants de la Cité impériale, au
          début de l’acte III.
        </p>
        <Bilan
          lignes={[
            {
              fait: 'Le groupe a la tablette entière.',
              change: 'Il possède les plans du vaisseau et la route de Masser. Les mercenaires sont payés pour lui prendre cette tablette.',
              quand: 'Scénarios 7 à 10'
            },
            {
              fait: 'La tablette est cassée et il lui manque un coin.',
              change: 'La route était gravée sur ce morceau. Le savant qui calculera le voyage aura plus de mal, et il faudra une carte du ciel pour la compléter.',
              quand: 'Scénarios 10 et 11'
            },
            {
              fait: 'Le groupe a éteint la ruine avant de prendre le fragment.',
              change: 'Il a la clé de la machine lunaire et il a pu dormir s’il avait de l’avance. Les pièges ne marchent plus, donc il ne pourra pas les retourner contre les mercenaires.',
              quand: 'Scénario 7'
            },
            {
              fait: 'Le groupe a arraché le fragment.',
              change: 'Il a la clé de la machine lunaire. Les pièges fonctionnent encore jusqu’à l’aube et peuvent servir contre ceux qui descendraient.',
              quand: 'Scénario 7'
            },
            {
              fait: 'Le groupe a laissé le fragment dans son berceau.',
              change: 'Les mercenaires descendent le chercher. Les personnages devront le leur reprendre quand ils remonteront.',
              quand: 'Scénario 7'
            },
            {
              fait: 'Le groupe a forcé une porte du carrefour.',
              change: 'Elle ne se referme plus. Si les mercenaires entrent dans la ruine, ils passeront par là eux aussi sans rien avoir à comprendre.',
              quand: 'Scénario 7'
            },
            {
              fait: 'Yara a été payée pour faire le guet.',
              change: 'Sa corde coupée prévient le groupe. Elle se cache ensuite près des éboulis, sauf si l’Avance était à 0 ou moins à l’arrivée au puits, car les mercenaires sont alors trop près et la capturent.',
              quand: 'Scénario 7'
            },
            {
              fait: 'Le survivant, Tamsin ou Iddar, est sorti vivant avec le groupe.',
              change: 'Il peut raconter au capitaine des mercenaires comment le Thalmor l’a envoyé dans les pièges. Cela donnera +2 pour le convaincre que son client se débarrassera de lui aussi.',
              quand: 'Scénario 7'
            },
            {
              fait: 'Le groupe a dit la vérité au berger.',
              change: 'Il a signalé les hommes armés, et il suit les personnages par les hauteurs pour les aider.',
              quand: 'Scénario 7'
            },
            {
              fait: 'Le groupe a menti au berger, a refusé de répondre, ou a causé la mort d’un des siens au col.',
              change: 'Les gens du col sont en colère. Du haut de la montagne, ils feront rouler des pierres sur les personnages s’ils s’enfuient par la pente d’éboulis.',
              quand: 'Scénario 7'
            },
            {
              fait: 'Un personnage a compris les plans de la coque.',
              change: 'Il sait qu’il faut deux morceaux d’éthérium, un petit et un énorme. Il aura +2 pour convaincre un savant de les aider.',
              quand: 'Scénario 8'
            }
          ]}
        />
      </BookSection>
    </ScenarioPage>
  )
}
