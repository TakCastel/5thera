import type { Metadata } from 'next'
import { Adversaires } from '@/components/Adversaires'
import { ALire } from '@/components/ALire'
import { BookHeading } from '@/components/BookHeading'
import { BookSection } from '@/components/BookSection'
import { EnJeu } from '@/components/EnJeu'
import { Pnj } from '@/components/Pnj'
import { RuleBox } from '@/components/RuleBox'
import { ScenarioPage } from '@/components/ScenarioPage'

export const metadata: Metadata = { title: 'L’Airain creux' }

export default function Page() {
  return (
    <ScenarioPage id="act-ii/the-hollow-brass">
      <BookSection title="Ce qui dort sous la montagne">
        <p>
          À une demi-journée de marche au nord de la borne sept, un puits s’enfonce dans la roche jusqu’à une ruine
          dwemer. Le peuple qui l’a construite a disparu depuis des milliers d’années, mais la machinerie tourne encore,
          la vapeur circule dans les tuyaux et les portes s’ouvrent à qui sait le leur demander. Tout au fond se trouve un
          atelier. Des ingénieurs y ont dessiné un vaisseau capable de quitter Nirn, et ils ont laissé les plans sur place
          avec un fragment d’éthérium, le cristal qui alimente toute la ruine.
        </p>
        <p>
          Le Thalmor a organisé une expédition pour rapporter les deux. Il ne connaît pas bien les lieux et il s’en méfie,
          alors il a commencé par y envoyer trois guides de la région, il y a neuf jours, afin de voir ce qui leur
          arriverait. Aucun n’est remonté. Les personnages descendent à leur tour, en espérant se servir et ressortir avant
          l’arrivée du gros de la troupe.
        </p>
        <p>
          C’est l’exploration de la campagne. On y avance de salle en salle en cherchant à comprendre comment pensaient
          ceux qui ont bâti l’endroit, et vous aurez besoin de papier pour que les joueurs puissent dessiner. Aucune énigme ne peut bloquer la partie, puisque chacune se contourne si l’on accepte de faire du
          bruit ou de se brûler un peu.
        </p>
      </BookSection>

      <BookSection title="Avant de descendre">
        <p>
          Regardez d’abord où en est l’Avance. À 2 ou plus, le groupe est seul dans la montagne et il aura le temps de
          préparer sa sortie. À 1, on aperçoit des feux de camp dans la vallée. À 0 ou moins, des cordes toutes neuves
          pendent déjà au bord du puits et leurs propriétaires surveillent la crête, bien cachés. Ils laisseront descendre
          les personnages sans se montrer, car cela les arrange que d’autres fassent le travail à leur place.
        </p>
        <p>
          Ressortez aussi ce que le groupe a gagné au scénario 5. La tige d’Odran donne +2 à un test sur un mécanisme et la
          notice de Celinne +2 à un test de Savoir, une seule fois chacune. Avec les mules et les cordes de Salim, le voyage
          se fait sans aucun test. Enfin, si les joueurs n’ont jamais appris qu’on entrait par le puits, ils commenceront
          par la grande porte, une arche taillée dans la falaise et condamnée de l’extérieur. Ils y perdront une heure avant
          de trouver l’autre passage.
        </p>
        <RuleBox title="La ruine entend" label="Règle">
          <p>
            Notez le Bruit, qui commence à 0. Il augmente de 1 quand une énigme est ratée, quand on force une porte ou quand
            un combat dure plus de deux tours. Une même salle ne peut l’augmenter qu’une seule fois.
          </p>
          <p>
            À 1, l’araignée mécanique qui entretient la salle du Veilleur est réveillée. À 2, le centurion est déjà debout
            quand le groupe entre dans sa galerie. À 3, un second centurion se met en marche, et on entend ses pas deux tours
            avant de le voir. Dites franchement aux joueurs qu’on ne combat pas celui-là et qu’il faut courir.
          </p>
        </RuleBox>
        <RuleBox title="Des Dwemers si loin de Bordeciel ?" label="Canon">
          <p>
            Le clan Rourken s’est installé en Lenclume, et l’on trouve aussi des ruines dwemers en Hauteroche. Ce peuple
            travaillait le son autant que le métal, et il a disparu d’un seul coup sans laisser de corps. La ruine de
            l’Airain creux et la présence d’éthérium hors de Bordeciel sont, elles, des inventions de campagne.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="La corde de Yara">
        <p>
          C’est <Pnj slug="guide-yara-stonepath">Yara Stonepath</Pnj> qui conduit le groupe jusqu’à la ruine. Cette Rougegarde
          d’une cinquantaine d’années fait passer des gens dans ces montagnes depuis qu’elle est adulte, et elle parle si peu
          que les joueurs croiront peut-être qu’elle leur en veut. En réalité, elle pense aux trois guides. On lui avait
          proposé le même travail qu’à eux, elle l’a refusé, et elle n’a prévenu personne.
        </p>
        <p>
          Jouez d’abord la soirée qui précède, au bivouac, parce qu’elle contient un indice dont les joueurs auront besoin au
          fond. Les deux lunes sont si proches qu’elles se touchent presque, Secunda contre Masser. Yara les
          montre du menton.
        </p>
        <p>
          « Regardez-les, ce soir. On dirait qu’il n’y en a qu’une, dit-elle. Les bêtes dorment mal, ces nuits-là. » Si
          quelqu’un demande pourquoi, elle hausse les épaules. « Je n’en sais rien. Ma mère rentrait les chèvres, alors je les
          rentrais aussi. »
        </p>
        <ALire>
          <p>
            Le lendemain, vous montez toute la matinée contre le vent. Il tombe d’un coup quand vous passez la crête. De
            l’autre côté, il y a un plateau de pierre grise, sans un arbre, et à mesure que vous avancez vos pas se mettent à
            sonner creux, comme sur le plancher d’un grenier. Yara marche moins vite. Elle regarde souvent derrière elle.
          </p>
          <p>
            Le puits s’ouvre au milieu du plateau. Il est assez large pour y descendre un bœuf, et ses parois sont doublées
            d’un métal jaune qui n’a pas une trace de rouille. Des échelons s’enfoncent dans le noir. Quand vous vous penchez,
            un air tiède vous monte au visage, avec une odeur d’huile et de poussière chaude, et vous entendez quelque chose
            tout en bas. Cela ressemble à quelqu’un qui fredonne. Trois notes, une pause, puis les trois mêmes notes.
          </p>
        </ALire>
        <p>
          Yara a noué une corde bleue à l’anneau du puits, et elle vérifie son nœud deux fois. « Moi, je m’arrête là, dit-elle.
          On avait dit jusqu’au puits. » Puis, comme on la regarde, elle ajoute : « Je peux rester en haut et surveiller, si
          vous voulez. Mais il faudra me payer. Si je vois arriver du monde, je coupe la corde et je m’en vais. Vous la
          trouverez par terre, et vous saurez qu’il ne faut pas sortir par ici. »
        </p>
        <p>
          Elle demande trente septims ou une bonne arme. Payée, elle guettera et coupera sa corde à l’arrivée des
          mercenaires. Le groupe peut aussi la renvoyer à l’abri, ce qui la soulage. Dans ce cas la corde restera intacte et
          ne préviendra personne, ce qu’il est honnête de rappeler aux joueurs au moment où ils décident. La descente fait une
          trentaine de mètres, et un échelon sur cinq tourne sous la main.
        </p>
      </BookSection>

      <BookSection title="Trois notes et une pause">
        <p>
          En bas, on arrive dans une petite salle ronde qu’on peut appeler le Seuil. Elle n’a qu’une porte, lisse, sans
          serrure. À côté, cinq barres de métal sont fixées au mur, de la plus longue à la plus courte, et un petit maillet
          pend au bout d’une chaîne. Une bouche à vapeur s’ouvre juste au-dessus, à la hauteur du visage. C’est ici qu’on
          entend le mieux le fredonnement, qui sort des murs eux-mêmes.
        </p>
        <p>
          Jouez le motif sur la table, c’est bien plus amusant que de le décrire. Donnez un coup grave du poing, faites tinter
          un verre, frappez un coup moyen du plat de la main, puis laissez passer deux respirations avant de recommencer.
        </p>
        <p>
          La solution consiste à répéter ce qu’on entend. Il faut frapper la barre la plus longue, puis la plus courte, puis
          celle du milieu, et ensuite ne plus toucher à rien pendant deux respirations. La porte s’ouvre à la fin de la
          pause. Un joueur attentif demandera à regarder les barres et remarquera que ces trois-là sont polies par l’usage,
          alors que les deux autres sont ternes. La pause est le vrai piège, car tout le monde a envie de recommencer aussitôt.
          Un test de Savoir (Dwemers) DD 10 rappelle que ce peuple comptait un silence comme une note.
        </p>
        <p>
          Une fausse note, ou une main impatiente pendant la pause, libère un jet de vapeur qui inflige 2 dégâts à la personne
          la plus proche et augmente le Bruit de 1. Si la table s’agace, la grille de la bouche à vapeur peut se dévisser avec
          un test de Crochetage DD 12. Elle donne sur le même couloir, au prix d’un quart d’heure de travail et de mains
          brûlées, soit 1 dégât.
        </p>

        <BookHeading>Le couloir aux croix de craie</BookHeading>
        <p>
          Derrière la porte, un long couloir est pavé de seize rangées de dalles. Quelqu’un est passé avant le groupe. Un
          morceau de craie est resté sur la première rangée, et trois croix ont été tracées sur la troisième, la sixième et la
          neuvième. Un peu plus loin, un homme en veste verte est couché sur la onzième rangée. C’est le premier des trois guides. Des lames
          sorties des murs lui ont tranché les jambes, et il a perdu tout son sang là, à cinq rangées de la sortie.
        </p>
        <p>
          Décrivez bien le sol, car tout y est. Une bande de cuivre le traverse entre la huitième et la neuvième rangée. Le
          guide avait compris qu’une rangée sur trois était piégée, et il marquait à la craie celles qu’il fallait enjamber.
          Seulement, il n’a pas vu que la bande de cuivre remettait le compte à zéro. La solution est donc d’éviter la 3 et la
          6, puis de recommencer à compter après la bande, ce qui donne la 11 et la 14. Un groupe qui annonce le bon compte
          traverse sans aucun test.
        </p>
        <p>
          Pour aider les joueurs, un test de Perception DD 12 montre que les dalles piégées dépassent d’un ongle, qu’elles
          sonnent plus aigu et que les fentes des murs leur font face. Une erreur fait jaillir les lames à hauteur de tibia,
          pour 1d8 dégâts et un Bruit augmenté de 1. On peut aussi chercher un moyen d’arrêter tout cela. Il y a une trappe
          dans le mur et un levier derrière, à condition de réussir un test de Crochetage DD 12. Ce levier peut également
          réarmer les lames, ce qui servira si l’on est poursuivi au retour.
        </p>
      </BookSection>

      <BookSection title="Trois portes rondes">
        <p>
          Le couloir débouche sur un carrefour où le bourdonnement est si fort qu’on le sent dans les dents. Trois portes
          rondes, faites de lamelles qui se resserrent comme un iris, portent chacune une marque. La première a un point, la
          deuxième un cercle vide, la troisième un cercle plein. Au milieu se dresse un pupitre dont le dessus est tendu comme
          une peau de tambour. Une vague est gravée sur son rebord, avec le point sur la pente qui monte, le cercle vide dans
          le creux et le cercle plein au sommet.
        </p>
        <p>
          Précisez que le bourdonnement enfle, culmine, puis s’éteint toutes les dix secondes environ. La gravure représente
          cette respiration. Pour ouvrir une porte, il suffit donc de frapper le pupitre une seule fois, au moment du cycle que
          montre sa marque. On frappe pendant que le son monte pour le point, quand il est au plus bas pour le cercle vide, et
          quand il est au plus fort pour le cercle plein. À la table, levez et baissez lentement la main et laissez un joueur
          taper quand il pense que c’est bon. Une seule porte reste ouverte à la fois.
        </p>
        <p>
          Si le coup tombe à côté, le pupitre claque, le Bruit augmente de 1 et il faut attendre le cycle suivant. On peut
          aussi forcer les lamelles, avec un test d’Athlétisme DD 14 et un Bruit augmenté de 1. Une porte forcée ne se referme
          plus, ce qui arrange les personnages autant que ceux qui viendront derrière eux.
        </p>
        <p>
          Le point ouvre sur une galerie d’entretien où l’on avance à plat ventre en poussant son sac devant soi. Elle évite la
          porte aux trois cubes et rejoint directement une passerelle au-dessus des centurions, mais il faut retirer son
          armure lourde pour y entrer. Le cercle vide mène à la salle du Veilleur, une impasse où quelqu’un est encore en vie.
          Le cercle plein est la voie normale, large et haute, qui conduit à la porte aux cubes.
        </p>

        <BookHeading>Neuf jours sous un établi</BookHeading>
        <p>
          La salle du Veilleur était l’atelier d’un réparateur. On y voit un établi, un tabouret renversé et une pince encore
          refermée sur une vis, sans le moindre ossement. Le Dwemer qui travaillait là s’est volatilisé avec tous les siens au
          milieu de son geste. Son araignée mécanique, elle, continue de ranger la pièce. Tant que le Bruit est à 0, elle
          somnole dans un coin. Une fois réveillée, elle prend toute personne debout pour un intrus et l’attaque.
        </p>
        <p>
          Le troisième guide se cache sous l’établi. Il s’appelle Tamsin si vous jouez du côté de Haltevoie, Iddar du côté de
          Sentinelle. C’est un berger d’une trentaine d’années, qui avait accepté ce travail pour acheter des bêtes. Depuis
          neuf jours, il se nourrit de miettes et lèche l’eau qui perle sur les tuyaux. Quand il voit les personnages, il se
          met à agiter les mains pour leur faire signe de se baisser. En effet, l’araignée ne réagit pas à ceux qui entrent
          lentement et à quatre pattes. On peut suivre ce conseil ou détruire la machine.
        </p>
        <p>
          « Vous êtes avec eux ? souffle-t-il quand on arrive jusqu’à lui. Les elfes ? » On le rassure, et il pleure un peu,
          en s’excusant. « Les deux autres, vous les avez vus ? Moi, je suis resté coincé ici, la porte s’est refermée. Je les
          ai appelés longtemps. Vous n’auriez pas quelque chose à manger ? N’importe quoi, du pain, ça ira. »
        </p>
        <p>
          Il a eu le temps d’observer les environs avant de se retrouver enfermé. Il sait que la grande porte de la falaise
          n’est tenue que par deux verrous et qu’on peut l’ouvrir de l’intérieur, depuis le carrefour. Il tient mal sur ses jambes et il faudra décider qui l’aide à marcher. Si le groupe préfère le laisser là avec de l’eau et la
          promesse de revenir, il accepte et demande à chacun son nom.
        </p>
        <p>
          Avant de repartir, faites remarquer l’établi. Un alphabet pour apprentis y est gravé, avec des petits dessins, et il
          permet de traduire trois mots dwemers qui serviront à la porte suivante : pousser, porter et retenir.
        </p>

        <BookHeading>La porte aux trois cubes</BookHeading>
        <p>
          La voie du cercle plein s’arrête devant une grande porte sans poignée, dans une salle que les plans nomment la Garde.
          Trois cubes de métal sont posés sur trois socles. Le premier crache de la vapeur quand on le soulève, le deuxième
          pèse le poids d’un homme et le troisième attire les lames et les boucles de ceinture. La porte comporte trois
          logements de la même taille, avec un mot dwemer sous chacun. Le deuxième guide est mort devant celui du milieu, un
          cube fumant contre la poitrine. Il s’était trompé d’emplacement.
        </p>
        <p>
          Chaque cube va dans le logement qui décrit ce qu’il fait. La vapeur va dans « pousse », le cube lourd dans « porte »
          et l’aimant dans « retient ». L’alphabet de l’établi permet de lire les mots, tout comme un test de Savoir (Dwemers)
          DD 12. Même sans traduction, on peut deviner en regardant au fond des logements, où l’on voit un tuyau dans le
          premier, un pilier sous le deuxième et de la limaille collée dans le troisième.
        </p>
        <p>
          Il reste à transporter les cubes. Celui à vapeur brûle les mains (2 dégâts) à moins de les protéger avec un tissu
          mouillé. Le lourd se porte à deux. L’aimant doit être confié à quelqu’un qui n’a pas de métal sur lui, sans quoi il
          arrachera l’arme de son porteur. Un cube mal placé est recraché par la porte, ce qui inflige 1d6 dégâts à qui se
          trouve devant et augmente le Bruit de 1. Un groupe découragé peut toujours revenir au carrefour et prendre la galerie
          du point, ou soulever la porte à la barre avec un test d’Athlétisme DD 15 et un Bruit augmenté de 1.
        </p>
      </BookSection>

      <BookSection title="La galerie des géants">
        <p>
          Les deux chemins se rejoignent ici, l’un au sol et l’autre sur la passerelle. Six centurions de métal, hauts comme
          deux hommes, sont debout dans des niches, et des conduits les relient au mur. Cinq d’entre eux sont vides ou hors
          d’usage. Le dernier fonctionne. À mi-longueur, un lourd portail à contrepoids peut couper la galerie en deux, et sa
          chaîne pend à portée de main.
        </p>
        <p>
          Si le Bruit est à 0 ou à 1, le centurion dort encore. Il se réveillera si quelqu’un court, si on lui passe une
          lumière vive devant les yeux ou si le groupe manque de discrétion. La solution la plus simple est donc de se glisser
          devant lui, avec un test de groupe de Furtivité DD 13. Une fois qu’il est debout, mieux vaut ruser que frapper. On
          peut couper l’un de ses trois conduits, au mur ou depuis la passerelle, ce qui prend une action et un test et lui
          fait perdre un tour. Chaque conduit ne sert qu’une fois. On peut aussi l’attirer sous le portail et lâcher la chaîne.
          Il encaisse 2d6 dégâts et reste coincé deux tours, mais la galerie est alors bouchée pour le retour.
        </p>
        <p>
          La porte de l’atelier, à l’autre bout, ne mesure qu’un mètre cinquante de haut. Les centurions ne peuvent pas la
          franchir, et cela doit se voir du premier coup d’œil, pour que les joueurs sachent vers quoi courir.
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
          Rien ne presse dans cette salle, aucune machine n’y entre, et les joueurs peuvent en faire le tour. La tablette du vaisseau, que les
          savants appelleront éthernautique, est serrée dans un cadre sous les sphères. Un journal aux feuilles de métal est
          ouvert à côté. Un personnage qui a le bon Savoir, ou la notice de Celinne, en déchiffre deux passages sans test.
          « Départ quand les deux lunes n’en font qu’une », dit le premier. Le second précise qu’un fragment ouvre la route,
          et qu’il faut un cœur pour porter la coque.
        </p>
        <p>
          Le cadre s’ouvre quand on met les sphères dans la bonne position. La grosse représente Nirn et les deux petites sont
          les lunes, qu’il faut faire glisser sur leurs rails jusqu’à ce qu’elles soient alignées, Secunda contre Masser,
          exactement telles que Yara les a montrées la veille. Le cadre lâche alors la tablette, et une aiguille se fixe sur un
          point de Masser. Si les joueurs ne font pas le rapprochement, le journal les y conduit, et l’on voit sur les rails
          deux butées usées au même endroit. Un Khajiit, qui a grandi avec les lunes, comprend tout de suite.
        </p>
        <p>
          On peut également forcer le cadre avec un test de Crochetage DD 14. En cas d’échec, la tablette vient quand même,
          mais il lui manque le coin où figurait la route. Le schéma céleste du scénario 11 comblera ce trou. D’ici là, les
          calculs d’Irius Quill seront moins sûrs.
        </p>
        <p>
          Assurez-vous ici que tout le monde a compris ce qui vient d’être découvert. Les Dwemers préparaient un voyage dans le
          Vide. Ils avaient prévu les étapes, les rations et un port d’attache sur Masser. Rien ne dit s’ils sont partis. Le
          fragment du berceau est une clé, bien trop petite pour faire bouger un navire pareil, et il faudra trouver ailleurs
          une seconde source d’éthérium.
        </p>

        <BookHeading>Prendre le fragment, et comment</BookHeading>
        <p>
          Le cristal est froid et vibre dans la paume. Toute la ruine tire son énergie de lui, et vous devez le dire aux joueurs avant que l’un d’eux tende la main. C’est la grande décision du scénario.
        </p>
        <p>
          La méthode prudente consiste à éteindre la ruine. Le berceau porte cinq petites barres semblables à celles de
          l’entrée, et le journal montre le motif connu avec, juste au-dessous, le même écrit à l’envers. Il faut donc
          frapper celle du milieu, la plus courte, la plus longue, et attendre. Tout s’arrête alors, les pièges comme les
          machines. Le groupe peut même dormir sur place, ce qui compte comme une nuit sûre et coûte 1 point d’Avance. En
          revanche, personne ne pourra plus se servir de la ruine contre les mercenaires.
        </p>
        <p>
          La méthode rapide consiste à arracher le cristal et à courir. Le Bruit passe aussitôt à 3 et le second centurion
          arrive par la galerie. Une trappe de l’atelier permet de rejoindre la passerelle, puis le carrefour. Les pièges, eux,
          garderont leur pression jusqu’à l’aube. Certains groupes choisiront enfin de laisser le fragment où il est, par
          prudence ou par respect. L’expédition viendra le prendre le lendemain, et il faudra le lui enlever au scénario
          suivant.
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
            situation: 'Traverser les lames sans avoir compris',
            competence: 'Athlétisme',
            dd: 14,
            reussite: 'Le personnage passe entre deux battements.',
            echec: 'Il subit 1d8 dégâts et le Bruit augmente de 1. S’il a raté de 1 à 4 points, il est tout de même de l’autre côté ; au-delà, il a dû revenir au départ.'
          },
          {
            situation: 'Passer devant le centurion endormi',
            competence: 'Furtivité (test de groupe)',
            dd: 13,
            reussite: 'La tête du géant pivote sur leur passage, puis reprend sa place.',
            echec: 'Il descend de sa niche. Ceux qui ont réussi leur propre test agissent avant lui.'
          },
          {
            situation: 'Couper un conduit',
            competence: 'Crochetage ou Athlétisme',
            dd: 13,
            reussite: 'Le bras du centurion retombe et il perd son prochain tour.',
            echec: 'De 1 à 4 points, l’effet est le même mais la vapeur inflige 1d6 dégâts. Au-delà, le conduit résiste.'
          },
          {
            situation: 'Comprendre la coque et les plans',
            competence: 'Savoir (Dwemers, ciel et étoiles)',
            dd: 13,
            reussite: 'Le personnage repère que le vaisseau a deux berceaux, un petit et un énorme. Il aura +2 pour convaincre un savant à l’acte III.',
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
            note: 'Armure 2. Il perd un tour quand on coupe l’un de ses conduits. Il ne peut passer ni la porte de l’atelier, ni la galerie d’entretien.'
          }
        ]}
      />

      <BookSection title="Revoir le jour">
        <p>
          Le groupe a trois manières de quitter les lieux. Il peut remonter par le puits, où la corde bleue sera intacte ou
          coupée. Il peut sortir par la grande porte, à condition d’avoir entendu parler des verrous ou de passer une heure à
          les chercher. Il peut enfin rester à l’intérieur et y attendre l’ennemi. Le scénario 7 commence au moment où il a choisi.
        </p>
        <p>
          Ceux qui emportent la tablette, le journal et le fragment ont désormais une route et une clé, et ils savent qu’il
          leur manque un cœur. Si la fuite a été trop précipitée pour tout sauver, faites en sorte qu’il leur reste au moins
          le journal, qui suffit à ouvrir les portes de la Cité impériale.
        </p>
        <p>
          Restent les familles des guides. Un berger du col attend au bord du plateau, son bonnet à la main. Il se lève dès qu’il voit du monde, il compte les silhouettes, puis il les recompte.</p> <p>« Il y en avait un avec une veste verte, dit-il. C’est moi qui la lui avais prêtée. » Il n’arrive pas à poser la question. « C’est mon frère. Vous l’avez vu ? »</p> <p> Le premier homme, celui à la veste verte, est mort dans le couloir, le deuxième
          devant la porte aux cubes, et le dernier est vivant si on l’a sorti de sa cachette. La vérité tient la promesse
          faite au scénario 5, même si elle est mauvaise. Si les personnages ramènent Tamsin ou Iddar, les gens du col
          s’estimeront en dette envers eux. S’ils mentent ou se dérobent, le col se fermera derrière eux. Les conséquences
          sont données au scénario 7.
        </p>
        <p>
          Notez l’Avance, l’état de la ruine (éteinte ou sous pression), les portes forcées, la route complète ou non, ce
          qu’on a répondu au berger et ce que Yara a décidé. Chaque personnage gagne +1 dans une compétence qu’il a utilisée
          quand quelque chose était en jeu.
        </p>
      </BookSection>
    </ScenarioPage>
  )
}
