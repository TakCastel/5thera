import type { Metadata } from 'next'
import { Adversaires } from '@/components/Adversaires'
import { ALire } from '@/components/ALire'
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
          Dwemers, un peuple d’ingénieurs disparu depuis des milliers d’années, et ses machines marchent encore. Au scénario
          précédent, le groupe a appris où elle se trouve. Le Thalmor, c’est-à-dire les Hauts-Elfes qui les poursuivent depuis
          le début, veut la piller lui aussi. Il a payé des mercenaires qui sont déjà en route.
        </p>
        <p>
          Le but des joueurs est d’arriver au fond avant eux et d’en rapporter trois choses, qui sont dans la même salle : une
          tablette de métal où sont gravés les plans d’un vaisseau, le journal de ceux qui le construisaient et un petit
          cristal bleu appelé fragment d’éthérium. Entre l’entrée et cette salle, il y a quatre mécanismes à comprendre et un
          automate géant à éviter. À la fin, le groupe ressort avec tout ou partie du butin, et les mercenaires l’attendent
          dehors. C’est le début du scénario 7.
        </p>
      </BookSection>

      <BookSection title="Ce qui dort sous la montagne">
        <p>
          On accède à la ruine par un puits, à une demi-journée de marche au nord de la borne sept, une vieille borne de pierre
          que le groupe a localisée au scénario 5. En bas, la vapeur circule toujours dans les tuyaux et les portes s’ouvrent à
          ceux qui comprennent leur mécanisme. Tout au fond se trouve un atelier. Des ingénieurs dwemers y construisaient un
          vaisseau capable de quitter Nirn, le monde où vivent les personnages, pour rejoindre Masser, la plus grande de ses
          deux lunes. Ils ont disparu avant de le terminer. Leurs plans sont restés sur place, avec le fragment d’éthérium. L’éthérium est
          un cristal très rare, chargé de magie, et c’est ce petit morceau qui fait tourner toute la ruine.
        </p>
        <p>
          Le Thalmor veut la tablette et le cristal. Comme il se méfie des pièges, il a d’abord envoyé trois bergers de la région,
          engagés comme guides, pour voir ce qui leur arriverait. C’était il y a neuf jours et aucun n’est remonté. Deux sont
          morts, et le troisième est enfermé dans une salle, encore vivant. Les personnages vont trouver les trois au fil de
          leur exploration.
        </p>
        <p>
          C’est le grand donjon de la campagne. On y avance de salle en salle en cherchant à comprendre comment pensaient
          ceux qui l’ont bâti, alors prévoyez du papier pour que les joueurs puissent dessiner. Aucune énigme ne peut bloquer la
          partie. Pour chacune, vous trouverez ci-dessous ce que les joueurs voient, les indices, la solution, puis une façon de
          passer en force, qui fait du bruit ou qui blesse un peu.
        </p>

        <BookHeading>Le chemin en quelques mots</BookHeading>
        <p>
          Gardez ce trajet en tête, ou suivez-le sur le plan. L’entrée est au sud et l’atelier est au nord. Au pied du puits, il
          y a une petite salle ronde, le Seuil, fermée par la porte aux cinq barres. Derrière elle, un couloir piégé file vers
          le nord et débouche sur un carrefour rond.
        </p>
        <p>
          Au carrefour, trois portes. Celle de gauche, à l’ouest, donne sur un boyau d’entretien. Celle de droite, à l’est, donne
          sur la salle du Veilleur, un cul-de-sac où se cache le guide survivant. Celle d’en face, au nord, mène à la salle de la
          Garde, qui se termine par la porte aux trois cubes.
        </p>
        <p>
          Au-delà de la Garde s’étend la galerie des géants, une longue salle où dort un automate. Le boyau d’entretien contourne
          la Garde et arrive dans cette même galerie, mais en hauteur, sur une passerelle. Au bout de la galerie, une porte très
          basse ouvre sur l’atelier.
        </p>
        <p>
          Il existe enfin une seconde sortie. Un escalier caché part du carrefour et monte jusqu’à la grande porte, une arche
          taillée dans la falaise au-dessus du plateau. Elle ne s’ouvre que de l’intérieur.
        </p>
      </BookSection>

      <BookSection title="Avant de descendre">
        <p>
          Regardez d’abord où en est l’Avance. C’est le nombre de jours que le groupe a gagnés sur les éclaireurs du Thalmor,
          compté au scénario 5. À 2 ou plus, il est seul dans la montagne. Les mercenaires arriveront pendant qu’il explore, et ils ne seront que trois. À 1, on aperçoit des feux de camp dans la vallée. À 0 ou moins, des cordes toutes neuves pendent déjà au bord du puits. Les
          éclaireurs qui les ont posées sont cachés sur la crête et regardent les personnages descendre sans se montrer. Cela
          les arrange que d’autres aillent prendre les risques à leur place, puisqu’il suffira de les attendre à la sortie.
        </p>
        <p>
          Ressortez aussi ce que le groupe a obtenu au scénario 5. La tige d’airain du fermier Odran donne +2 à un test sur un
          mécanisme. La notice dwemer traduite par l’archiviste Celinne Fairmont donne +2 à un test de Savoir. Chacune ne sert
          qu’une fois. Avec les mules et les cordes du courtier Salim Jarin, le voyage se fait sans aucun test.
        </p>
        <p>
          Il se peut que les joueurs n’aient jamais appris qu’on entrait par le puits. Dans ce cas, Yara les conduit d’abord à la
          grande porte de la falaise, la seule entrée que l’on voie de loin. Elle n’a ni poignée ni serrure et rien ne la fait
          bouger du dehors. Ils y perdent une heure avant de découvrir le puits, juste en dessous.
        </p>
        <RuleBox title="Le Bruit" label="Règle">
          <p>
            Le Bruit est un compteur qui mesure à quel point les machines ont remarqué les intrus. Il commence à 0. Il augmente
            de 1 quand une énigme est ratée, quand on force une porte ou quand un combat dure plus de deux tours. Une même salle
            ne peut l’augmenter qu’une seule fois.
          </p>
          <p>
            À 1, l’araignée mécanique de la salle du Veilleur se réveille. À 2, le centurion, l’automate géant de la dernière
            galerie, est déjà debout quand le groupe y entre. À 3, un second centurion se met en marche dans un tunnel qui donne
            sur cette galerie, et on entend ses pas deux tours avant de le voir arriver. Dites franchement aux joueurs qu’on ne
            combat pas celui-là et qu’il faut courir.
          </p>
        </RuleBox>
        <RuleBox title="Des Dwemers si loin de Bordeciel ?" label="Canon">
          <p>
            Les Dwemers sont surtout connus pour leurs ruines de Bordeciel et de Morrowind. L’un de leurs clans, les Rourken,
            s’est pourtant installé en Lenclume, et l’on trouve aussi des ruines dwemers en Hauteroche. Ce peuple travaillait le
            son autant que le métal, et il a disparu d’un seul coup sans laisser de corps. La ruine de l’Airain creux et la
            présence d’éthérium hors de Bordeciel sont, elles, des inventions de campagne.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="La corde de Yara">
        <p>
          C’est <Pnj slug="guide-yara-stonepath">Yara Stonepath</Pnj>, la guide conseillée par leur contact en ville, qui
          conduit le groupe jusqu’à la ruine. Cette Rougegarde d’une cinquantaine d’années fait passer des gens dans ces
          montagnes depuis qu’elle est adulte, et elle parle si peu que les joueurs croiront peut-être qu’elle leur en veut. En
          réalité, elle pense aux trois bergers disparus. Le Thalmor lui avait proposé ce travail avant eux. Elle a refusé parce
          que ces étrangers lui faisaient peur, puis elle a appris que d’autres avaient accepté et elle ne les a pas prévenus.
        </p>
        <p>
          Jouez d’abord la soirée qui précède, au bivouac, parce qu’elle contient l’indice de la dernière énigme. Les deux lunes
          de Nirn se lèvent. Masser est énorme et rouge, Secunda est petite et pâle. Cette nuit, la petite passe exactement
          devant la grande, si bien qu’on croirait n’en voir qu’une. Yara les montre du menton.
        </p>
        <p>
          « Regardez les lunes, ce soir. Secunda est pile devant Masser. On dirait qu’il n’y en a qu’une, dit-elle. Les bêtes
          dorment mal, ces nuits-là. » Si quelqu’un demande pourquoi, elle hausse les épaules. « Je n’en sais rien. Ma mère
          rentrait les chèvres, alors je les rentrais aussi. »
        </p>
        <ALire>
          <p>
            Le lendemain, vous montez toute la matinée contre le vent. Il tombe d’un coup quand vous passez la crête. De
            l’autre côté, il y a un plateau de pierre grise, sans un arbre, fermé au fond par une falaise. À mesure que vous
            avancez, vos pas se mettent à sonner creux, comme sur le plancher d’un grenier. Yara marche moins vite. Elle regarde
            souvent derrière elle.
          </p>
          <p>
            Le puits s’ouvre au milieu du plateau. Il est assez large pour y descendre un bœuf, et ses parois sont doublées
            d’un métal jaune qui n’a pas une trace de rouille. Des échelons s’enfoncent dans le noir. Quand vous vous penchez,
            un air tiède vous monte au visage, avec une odeur d’huile et de poussière chaude, et vous entendez quelque chose
            tout en bas. Cela ressemble à quelqu’un qui fredonne. Trois notes, une pause, puis les trois mêmes notes.
          </p>
        </ALire>
        <p>
          Yara attache une corde bleue à l’anneau du puits, pour assurer ceux qui descendent, et elle vérifie son nœud deux fois.
          « Moi, je m’arrête là, dit-elle. On avait dit jusqu’au puits. » Puis, comme on la regarde, elle ajoute : « Je peux
          rester en haut et surveiller, si vous voulez. Mais il faudra me payer. Si je vois arriver du monde, je coupe la corde,
          je la laisse tomber au fond et je m’en vais. Si vous la trouvez par terre en revenant, c’est qu’on vous attend là-haut. »
        </p>
        <p>
          Elle demande trente septims, la monnaie de l’Empire, ou une bonne arme. Si on la paie, elle monte la garde et coupe sa
          corde à l’arrivée des mercenaires. Le groupe sera donc prévenu, et il pourra encore remonter par les échelons ou
          choisir l’autre sortie.
        </p>
        <p>
          Le groupe peut aussi la renvoyer à l’abri, ce qui la soulage. Personne ne coupera alors la corde. Elle sera intacte au
          retour, même si des mercenaires attendent en haut. Rappelez-le aux joueurs au moment où ils décident.
        </p>
        <p>
          La descente fait une trentaine de mètres. Un échelon sur cinq est mal fixé et tourne quand on s’y accroche, d’où le
          test d’Athlétisme indiqué dans « En jeu ».
        </p>
      </BookSection>

      <BookSection title="La porte aux cinq barres">
        <p>
          Au fond du puits, on arrive dans une petite salle ronde de cinq ou six pas, le Seuil. En face de l’échelle, au nord, se
          trouve la seule porte : une plaque de métal lisse, sans poignée ni serrure. Sur le mur, à droite de cette porte, cinq
          barres de métal sont fixées côte à côte, de la plus longue à la plus courte. Un petit maillet pend à côté, au bout
          d’une chaîne. Juste au-dessus des barres, à hauteur du visage, un trou grillagé laisse échapper un peu de vapeur.
        </p>
        <p>
          Quand on frappe une barre, elle sonne. La plus longue donne la note la plus grave, la plus courte donne la plus aiguë.
          Dans cette salle, on entend très bien le fredonnement du puits. Il sort des murs et répète toujours la même chose :
          une note grave, une note aiguë, une note moyenne, puis une pause. C’est la réponse que la porte attend.
        </p>
        <p>
          Jouez ce motif sur la table, c’est bien plus amusant que de le décrire. Donnez un coup grave du poing, faites tinter un
          verre, frappez un coup moyen du plat de la main, laissez passer deux respirations, puis recommencez.
        </p>
        <p>
          Pour ouvrir, il faut répéter ce qu’on entend, pause comprise. On frappe d’abord la barre la plus longue, puis la plus
          courte, puis celle du milieu, la troisième. Ensuite, on ne touche plus à rien pendant deux respirations, et la porte
          glisse dans le mur.
        </p>
        <p>
          Deux indices peuvent aider. Si un joueur demande à regarder les barres, dites-lui que la première, la troisième et la
          cinquième sont polies par l’usage, alors que les deux autres sont ternes. On n’en utilise donc que trois. Un test de
          Savoir (Dwemers) DD 10 apprend aussi que ce peuple comptait un silence comme une note. La pause est le vrai piège, car
          les joueurs qui trouvent les trois notes voudront recommencer aussitôt en ne voyant rien bouger.
        </p>
        <p>
          Une fausse note, ou un coup donné pendant la pause, fait sortir un jet de vapeur du trou grillagé. Il inflige 2 dégâts à
          la personne la plus proche et le Bruit augmente de 1. On peut ensuite réessayer. Si la table s’agace, il est possible
          de dévisser la grille avec un test de Crochetage DD 12 et de se glisser dans le conduit, qui ressort de l’autre côté de
          la porte. Cela prend un quart d’heure et brûle un peu les mains, soit 1 dégât.
        </p>
      </BookSection>

      <BookSection title="Le couloir aux croix de craie">
        <p>
          Derrière la porte, un couloir droit part vers le nord. Son sol est fait de seize rangées de dalles, posées en travers
          comme les barreaux d’une échelle. La rangée 1 est juste devant les personnages et la 16 touche la sortie. Dessinez-les
          sur une feuille et numérotez-les, car toute l’énigme tient à ces numéros.
        </p>
        <p>
          Voici ce que l’on voit depuis l’entrée. Un morceau de craie est posé sur la rangée 1. Une croix à la craie est tracée
          sur la 3, une autre sur la 6, une autre sur la 9. Entre la 8 et la 9, une bande de cuivre traverse le sol d’un mur à
          l’autre. Enfin, un homme en veste verte est couché sur la rangée 11, dans une grande tache de sang séché.
        </p>
        <p>
          C’est le premier des trois guides. Il avait compris qu’une rangée sur trois déclenchait des lames cachées dans les
          murs, et il marquait d’une croix celles qu’il fallait enjamber. Il a enjambé la 3, la 6 et la 9. Il croyait que la
          suivante serait la 12, alors il a posé le pied sur la 11. Les lames lui ont tranché les jambes, et il est mort là, à
          cinq rangées de la sortie.
        </p>
        <p>
          Son erreur vient de la bande de cuivre. Elle remet le compte à zéro. Avant elle, les rangées piégées sont bien la 3 et
          la 6. Après elle, on recommence à compter un, deux, trois à partir de la rangée 9, et la troisième est donc la 11. La
          suivante est la 14. La 9, malgré sa croix, ne présente aucun danger. Pour traverser, il faut enjamber la 3, la 6, la 11
          et la 14. Un groupe qui annonce ces quatre numéros passe sans aucun test.
        </p>
        <p>
          Si les joueurs sèchent, un test de Perception DD 12 leur montre que les dalles piégées dépassent d’un ongle, qu’elles
          sonnent plus aigu quand on les tapote, et que de longues fentes s’ouvrent dans les murs juste en face d’elles.
        </p>
        <p>
          Celui qui marche sur une mauvaise rangée déclenche les lames à hauteur de tibia. Il subit 1d8 dégâts et le Bruit
          augmente de 1. Ceux qui préfèrent courir sans comprendre font le test d’Athlétisme décrit dans « En jeu ».
        </p>
        <p>
          On peut enfin arrêter le piège. Une petite trappe se trouve dans le mur, à l’entrée du couloir. Avec un test de
          Crochetage DD 12, on l’ouvre et on trouve un levier qui bloque les lames. Le même levier les remet en marche. Dites-le
          aux joueurs, car ils pourront s’en servir au retour ou au scénario 7, si des ennemis entrent derrière eux.
        </p>
      </BookSection>

      <BookSection title="Le carrefour aux trois portes">
        <p>
          Le couloir débouche au sud d’une salle ronde où le bourdonnement des machines est si fort qu’on le sent dans les dents.
          Trois portes sont fermées par des lamelles de métal qui se resserrent en rond, comme la pupille d’un œil. Chacune porte
          une marque. À gauche, c’est un point. À droite, un cercle vide. En face, un cercle plein. Au centre se dresse un
          pupitre dont le dessus est tendu d’une peau de métal, comme un tambour.
        </p>
        <p>
          Le bourdonnement n’est pas régulier. Il enfle, il atteint son maximum, puis il retombe presque à rien, et tout
          recommence. Un cycle dure environ dix secondes. Sur le rebord du pupitre, quelqu’un a gravé une vague : le point est
          dessiné sur la pente qui monte, le cercle plein au sommet, le cercle vide dans le creux. La vague représente le bruit de
          la salle.
        </p>
        <p>
          Chaque marque indique donc à quel moment il faut frapper le tambour, une seule fois, pour ouvrir la porte qui la porte.
          Pour le point, à gauche, on frappe pendant que le son monte. Pour le cercle plein, en face, on frappe quand il est au
          plus fort. Pour le cercle vide, à droite, on frappe quand il est au plus bas.
        </p>
        <p>
          À la table, levez et baissez lentement la main pour figurer le son, et laissez un joueur taper quand il pense que c’est
          le moment. Une seule porte reste ouverte à la fois : quand on en ouvre une, celle qui était ouverte se referme.
        </p>
        <p>
          Si le coup tombe au mauvais moment, le pupitre claque, aucune porte ne bouge et le Bruit augmente de 1. On peut
          réessayer au cycle suivant. On peut aussi écarter les lamelles de force, avec un test d’Athlétisme DD 14 et un Bruit
          augmenté de 1. Une porte forcée ne se referme plus. C’est pratique pour ressortir, mais ceux qui suivraient le groupe
          en profiteront aussi.
        </p>

        <BookHeading>Ce qu’il y a derrière chaque porte</BookHeading>
        <p>
          La porte de gauche, marquée d’un point, ouvre sur un boyau d’entretien où l’on avance à plat ventre en poussant son sac
          devant soi. Il passe derrière la salle de la Garde et arrive directement sur la passerelle de la galerie des géants. On
          évite ainsi la porte aux trois cubes. Il faut retirer son armure lourde pour y entrer.
        </p>
        <p>
          La porte de droite, marquée d’un cercle vide, ouvre sur la salle du Veilleur. C’est un cul-de-sac, mais on y trouve le
          guide survivant et un alphabet qui aide pour l’énigme suivante.
        </p>
        <p>
          La porte d’en face, marquée d’un cercle plein, ouvre sur un passage large et haut. C’est le chemin normal vers la salle
          de la Garde et la porte aux trois cubes.
        </p>
        <p>
          La sortie cachée se trouve de ce côté-ci. Dans le mur sud, à gauche de l’arrivée du couloir, une plaque de métal pivote
          quand on la pousse. Derrière, un long escalier monte jusqu’à la grande porte de la falaise, tenue par deux verrous
          qu’on tire à la main. Sans indication, il faut une heure de recherches pour découvrir la plaque.
        </p>
      </BookSection>

      <BookSection title="La salle du Veilleur">
        <p>
          On y entre par l’ouest, depuis le carrefour. C’était l’atelier d’un réparateur, une pièce d’une dizaine de pas de long.
          Un grand établi occupe le mur du fond, avec un tabouret renversé et une pince encore refermée sur une vis. Il n’y a
          aucun ossement. Le Dwemer qui travaillait là a disparu avec tous les siens, d’un seul coup, au milieu de son geste.
        </p>
        <p>
          Son automate est resté. C’est une araignée de métal, grosse comme un chien, que les joueurs peuvent appeler le Veilleur
          et qui continue de ranger la pièce. Tant que le Bruit est à 0, elle est en sommeil dans un coin. À partir de 1, elle est
          réveillée, elle prend toute personne debout pour un intrus et elle l’attaque. En revanche, elle ne réagit pas à ceux
          qui entrent lentement et à quatre pattes.
        </p>
        <p>
          Le troisième guide se cache sous l’établi. Il s’appelle Tamsin si vous jouez du côté de Haltevoie, Iddar du côté de
          Sentinelle. C’est un berger d’une trentaine d’années, qui avait accepté ce travail pour acheter des bêtes. Il est entré
          ici il y a neuf jours. Pendant ce temps, son dernier compagnon a ouvert la porte d’en face, ce qui a refermé celle-ci
          derrière lui, et elle ne s’ouvre que depuis le carrefour. Depuis, il se nourrit de miettes et lèche l’eau qui perle sur
          les tuyaux.
        </p>
        <p>
          Quand il voit les personnages, il agite les mains pour leur faire signe de se baisser, car il a compris comment fonctionne
          l’araignée. On peut suivre son conseil et ramper jusqu’à lui, ou bien détruire la machine.
        </p>
        <p>
          « Vous êtes avec les elfes ? souffle-t-il quand on arrive jusqu’à lui. Ceux qui nous ont payés ? » On le rassure, et il
          pleure un peu, en s’excusant. « Les deux autres, vous les avez vus ? Moi, je suis resté coincé ici, la porte s’est
          refermée. Je les ai appelés longtemps. Vous n’auriez pas quelque chose à manger ? N’importe quoi, du pain, ça ira. »
        </p>
        <p>
          Il connaît la sortie cachée, qu’il avait repérée avant d’être enfermé. Il explique où se trouve la plaque qui pivote
          dans le carrefour et précise qu’il n’y a que deux verrous à tirer en haut de l’escalier.
        </p>
        <p>
          Il est trop faible pour marcher seul. Si le groupe l’emmène, quelqu’un devra le soutenir. S’il préfère le laisser là
          avec de l’eau et la promesse de revenir, le berger accepte et demande à chacun son nom. Pensez alors à revenir le
          chercher, parce que sa famille l’attend dehors.
        </p>
        <p>
          Avant que le groupe reparte, faites remarquer l’établi. Un alphabet pour apprentis y est gravé, avec des mots et de
          petits dessins. Un personnage qui le recopie saura lire les trois mots inscrits sur la porte aux cubes : « pousse »,
          « porte » (au sens de soutenir) et « retient ».
        </p>
      </BookSection>

      <BookSection title="La porte aux trois cubes">
        <p>
          Le passage du cercle plein conduit à la Garde, une salle carrée d’une dizaine de pas de côté. On y entre par le sud. Au
          centre, trois cubes de métal, gros comme une tête et identiques à première vue, attendent sur trois socles disposés en triangle.
          Au nord, une grande porte sans poignée barre le passage. Elle comporte trois trous carrés, alignés à hauteur de
          poitrine, juste assez grands pour recevoir un cube chacun. Un mot dwemer est gravé sous chaque trou.
        </p>
        <p>
          Le deuxième guide est mort au pied de cette porte, devant le trou du milieu, un cube fumant contre la poitrine. Il
          avait essayé de l’y mettre et ce n’était pas le bon emplacement, alors la porte le lui a recraché dessus.
        </p>
        <p>
          Les cubes se distinguent dès qu’on les prend en main. L’un souffle de la vapeur brûlante, un autre pèse le poids d’un
          homme, et le dernier est un aimant qui attire les lames et les boucles de ceinture. De gauche à droite, les mots gravés
          sous les trous signifient « pousse », « porte » et « retient ».
        </p>
        <p>
          Pour ouvrir, on place chaque cube dans le trou dont le mot décrit ce qu’il fait. La vapeur pousse, donc le cube à vapeur
          va à gauche. Le cube lourd va au milieu, parce qu’il appuie sur le pilier qui porte la porte. L’aimant retient le métal
          et va à droite. Quand les trois sont en place, la porte se lève.
        </p>
        <p>
          On lit les mots grâce à l’alphabet de la salle du Veilleur ou avec un test de Savoir (Dwemers) DD 12. Sans traduction, on
          peut encore deviner en regardant dans les trous. Il y a un bout de tuyau au fond de celui de gauche, le haut d’un pilier
          sous celui du milieu et de la limaille de fer collée dans celui de droite.
        </p>
        <p>
          Il reste à transporter les cubes. Celui à vapeur brûle les mains (2 dégâts), sauf si on les protège avec un tissu
          mouillé. Le lourd se porte à deux. L’aimant doit être confié à quelqu’un qui n’a pas de métal sur lui, sinon il arrache
          l’arme de son porteur.
        </p>
        <p>
          Un cube mis au mauvais endroit est recraché avec violence. Il inflige 1d6 dégâts à la personne qui se trouve devant et
          le Bruit augmente de 1. Un groupe découragé peut toujours retourner au carrefour et prendre le boyau d’entretien, à
          gauche, ou bien soulever la porte avec une barre, ce qui demande un test d’Athlétisme DD 15 et augmente le Bruit de 1.
        </p>
      </BookSection>

      <BookSection title="La galerie des géants">
        <p>
          C’est une salle tout en longueur, d’une quarantaine de pas, qui s’étend du sud au nord. Ceux qui ont ouvert la porte aux
          cubes entrent par le bas, au sud. Ceux qui ont rampé dans le boyau arrivent aussi au sud, mais quatre mètres plus haut, sur
          une passerelle de métal fixée au mur de gauche. Elle longe toute la galerie, tourne au nord et passe au-dessus de la
          porte de l’atelier. Une échelle en redescend juste à côté de cette porte.
        </p>
        <p>
          Des niches sont creusées dans les murs, trois à gauche et trois à droite. Cinq d’entre elles contiennent des carcasses
          hors d’usage ou ne contiennent rien. Dans la sixième, la première à gauche en entrant, dort un centurion en état de
          marche. C’est un automate en forme de guerrier, haut comme deux hommes, relié au mur par trois longs tuyaux souples qui
          lui envoient de la vapeur et se déroulent derrière lui quand il avance. La dernière niche à droite, tout au nord, n’a pas
          de fond et donne sur un tunnel obscur. C’est par là que viendra le second centurion si le Bruit atteint 3.
        </p>
        <p>
          Au milieu de la galerie, un lourd portail est suspendu au plafond par une chaîne. Quand on lâche cette chaîne, accrochée
          au mur du côté nord, il tombe et coupe la salle en deux.
        </p>
        <p>
          Au nord enfin, la porte de l’atelier ne mesure qu’un mètre cinquante de haut. Les centurions sont trop grands pour la
          franchir. Dites-le dès que les joueurs la voient, pour qu’ils sachent vers où courir.
        </p>

        <BookHeading>Passer devant le centurion</BookHeading>
        <p>
          Si le Bruit est à 0 ou à 1, il dort. Il se réveille si quelqu’un court ou si on lui passe une lumière vive devant les
          yeux. Le plus simple est de marcher doucement jusqu’à l’atelier, par le sol ou par la passerelle, avec un test de groupe
          de Furtivité DD 13. S’il est raté, le centurion se lève.
        </p>
        <p>
          Une fois qu’il est debout, mieux vaut ruser que frapper. On peut couper ses tuyaux, au mur près de sa niche ou en se penchant de la
          passerelle. Chaque tuyau demande une action et un test, et le centurion perd alors un tour, le temps que la pression
          revienne. Comme il en a trois, on peut l’arrêter trois fois.
        </p>
        <p>
          On peut aussi lui faire tomber le portail dessus. Un personnage se place au nord, près de la chaîne. Un autre se fait
          poursuivre depuis le sud. Quand le centurion passe sous le portail, le premier lâche la chaîne. L’automate encaisse 2d6
          dégâts et reste coincé deux tours, ce qui suffit pour atteindre l’atelier. En contrepartie, la galerie est désormais
          bouchée au niveau du sol, et il faudra revenir par la passerelle.
        </p>
      </BookSection>

      <BookSection title="Le vaisseau que personne n’a fini">
        <ALire>
          <p>
            La porte basse s’écarte avant que vous l’ayez touchée, et vous entrez en vous courbant. De l’autre côté, vous
            pouvez vous redresser, puis lever la tête, puis la lever encore. La salle est immense. Au milieu, posée sur des
            tréteaux, il y a une carcasse de métal courbée comme la coque d’un navire, assez longue pour quarante rameurs. Elle
            n’a pas de mât et pas de quille non plus. Des outils sont restés rangés le long du bordage.
          </p>
          <p>
            Au-dessus de la coque, trois sphères tournent lentement au bout de bras de cuivre, une très grosse et deux plus
            petites. Leur ombre passe sur vos visages. La seule lumière de la salle vient d’un berceau de métal, contre le mur
            du fond, où un cristal bleu pas plus gros qu’un pouce s’allume et s’éteint. Vous reconnaissez le rythme. Ce sont
            les trois notes que vous entendez depuis ce matin.
          </p>
        </ALire>
        <p>
          Aucune machine n’entre ici et rien ne presse. Laissez les joueurs faire le tour. La porte basse est au sud, la coque au
          centre. Au pied de la coque, juste sous les sphères, un pupitre tient la tablette serrée dans un cadre de métal. Un
          journal aux pages de métal est ouvert à côté. Le berceau du cristal est contre le mur nord.
        </p>
        <p>
          La tablette montre les plans du vaisseau et la route à suivre. Les savants diront plus tard « éthernautique », ce qui
          veut dire capable de voyager dans le Vide, l’espace entre les mondes. Le journal raconte la construction. Un personnage
          qui possède un Savoir sur les Dwemers, ou la notice de Celinne, en lit deux passages sans test. « Départ quand les deux
          lunes n’en font qu’une », dit le premier. Le second précise qu’un petit fragment d’éthérium sert à ouvrir la route, et
          qu’il en faut un beaucoup plus gros, le cœur, pour faire voler la coque.
        </p>

        <BookHeading>Libérer la tablette</BookHeading>
        <p>
          Le cadre qui tient la tablette s’ouvre quand on met les trois sphères dans la bonne position. La grosse représente Nirn
          et reste au centre. Les deux petites sont les lunes, Masser et Secunda, un peu plus petite. Elles sont montées sur des
          rails courbes et l’on peut les faire glisser à la main.
        </p>
        <p>
          La solution est de reproduire le ciel que Yara a montré la veille, au bivouac. On amène les deux lunes du même côté, sur une seule ligne, avec Secunda
          entre Nirn et Masser. Vues depuis Nirn, elles n’en font alors plus qu’une. Le cadre s’ouvre, la tablette se détache,
          et une aiguille de cuivre se pose sur un point de Masser. C’est là que le vaisseau devait se rendre.
        </p>
        <p>
          Si les joueurs ne pensent pas à Yara, relisez-leur la phrase du journal, « quand les deux lunes n’en font qu’une ».
          Montrez-leur aussi que chaque rail a une butée usée, et que les deux butées sont du même côté. Un personnage khajiit, dont le peuple vit au rythme des lunes, comprend tout de suite.
        </p>
        <p>
          On peut également forcer le cadre avec un test de Crochetage DD 14. En cas d’échec, la tablette vient quand même, mais
          il en manque un coin, celui où la route était gravée. Le groupe retrouvera cette information sur une carte du ciel, au
          scénario 11. D’ici là, Irius Quill, le savant qui les aidera à l’acte III, aura plus de mal à faire ses calculs.
        </p>
        <p>
          Assurez-vous ici que tout le monde a compris ce qui vient d’être découvert. Les Dwemers préparaient un voyage vers
          Masser, avec des étapes, des rations et un port d’attache sur place. Rien ne dit s’ils sont partis. Le fragment bleu est
          la clé de ce voyage, mais il est bien trop petit pour faire bouger un navire. Il faudra trouver ailleurs une seconde
          source d’éthérium, plus grosse, qui servira de cœur.
        </p>

        <BookHeading>Prendre le fragment, et comment</BookHeading>
        <p>
          Le cristal est froid et vibre dans la paume. Comme toute la ruine tire son énergie de lui, le retirer aura des
          conséquences. Dites-le clairement aux joueurs avant que l’un d’eux tende la main, car c’est la grande décision du
          scénario. Ils ont trois possibilités.
        </p>
        <p>
          La première est d’éteindre la ruine avant de prendre le cristal. Le berceau porte cinq petites barres, pareilles à
          celles de l’entrée. Le journal montre le motif d’ouverture (longue, courte, milieu) et, juste au-dessous, le même écrit
          à l’envers. Il faut donc frapper celle du milieu, puis la plus courte, puis la plus longue, et attendre deux
          respirations. Tout s’arrête, les pièges comme les machines, et les portes mécaniques restent ouvertes. Le groupe peut
          alors dormir sur place. Cela compte comme une nuit sûre et coûte 1 point d’Avance. L’inconvénient apparaîtra au
          scénario 7 : les pièges seront morts, et on ne pourra plus s’en servir contre les mercenaires.
        </p>
        <p>
          La deuxième est d’arracher le cristal et de courir. Le Bruit passe aussitôt à 3 et le second centurion sort de son
          tunnel, juste devant la porte basse. Heureusement, une trappe s’ouvre dans le mur sud de l’atelier, au-dessus de cette
          porte. Elle se déverrouille seulement de l’intérieur et donne sur la passerelle. De là, on repart par le boyau jusqu’au carrefour, et le centurion est trop gros pour s’y glisser. La porte du boyau s’est bloquée en position ouverte au moment où le cristal a quitté son berceau, même si le groupe était arrivé par un autre chemin. Ceux qui portent une armure lourde devront l’abandonner. Les
          pièges garderont assez de pression pour fonctionner jusqu’à l’aube.
        </p>
        <p>
          La troisième est de laisser le fragment où il est, par prudence ou par respect. Les mercenaires viendront le prendre, et
          il faudra le leur enlever au scénario suivant.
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

      <BookSection title="Revoir le jour">
        <p>
          Le groupe a trois manières de finir. Il peut remonter par le puits, où il trouvera la corde bleue intacte, ou coupée si
          Yara montait la garde et a vu venir quelqu’un. Il peut sortir par la grande porte de la falaise, si le berger lui a
          montré l’escalier caché ou s’il passe une heure à le chercher. Il peut enfin rester à l’intérieur et y attendre les
          mercenaires. Le scénario 7 commence au moment où il a choisi.
        </p>
        <p>
          Ceux qui emportent la tablette, le journal et le fragment ont désormais une route et une clé, et ils savent qu’il leur
          manque un cœur. Si la fuite a été trop précipitée pour tout sauver, faites en sorte qu’il leur reste au moins le
          journal. Il suffira à intéresser les puissants de la Cité impériale, au début de l’acte III.
        </p>

        <BookHeading>Le frère du berger</BookHeading>
        <p>
          Les trois guides venaient du col voisin, celui que leur famille gardait fermé au scénario 5. L’un de ces bergers est venu par un sentier de chèvres et attend au bord du plateau, son bonnet à la main. Il se lève dès qu’il voit du monde, il compte les silhouettes, puis il les
          recompte. Si le groupe est sorti ailleurs, il le rejoint sur le chemin.
        </p>
        <p>
          « Ils étaient trois à descendre. Il y en avait un avec une veste verte, dit-il. C’est moi qui la lui avais prêtée. » Il
          n’arrive pas à poser la question. « C’est mon frère. Vous l’avez vu ? »
        </p>
        <p>
          Son frère est le mort du couloir aux lames. Le deuxième guide est mort devant la porte aux cubes. Tamsin, ou Iddar, est
          vivant si on l’a sorti de la salle du Veilleur. Les personnages peuvent dire tout cela, même si la nouvelle est
          mauvaise. Ils tiennent alors la promesse qu’ils ont peut-être faite à la meneuse du col, et un berger leur viendra en
          aide au scénario 7. S’ils ramènent le survivant, les gens du col se sentiront en dette envers eux.
        </p>
        <p>
          S’ils mentent ou refusent de répondre, le berger le comprend et s’en va le dire aux siens. Au scénario 7, aucun d’eux n’aidera le groupe, et le raccourci par lequel on peut s’enfuir aura été barré.
        </p>
        <p>
          Notez l’Avance, l’état de la ruine (éteinte ou encore sous pression), les portes forcées, la tablette entière ou privée
          de sa route, ce qu’on a répondu au berger et si Yara a été payée pour guetter. Chaque personnage gagne +1 dans une
          compétence qu’il a utilisée quand quelque chose était en jeu.
        </p>
      </BookSection>
    </ScenarioPage>
  )
}
